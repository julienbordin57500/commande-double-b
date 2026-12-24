-- Mode vacances (24/12/2026, demande de Julien) : fermer plusieurs jours d'un coup, du premier jour fermé au jour de reprise.
-- Ordre de décision d'un service (_ouvert) : 1) jour changé à la main, 2) événement du jour, 3) vacances = fermé, 4) semaine habituelle.
-- Rien n'est écrit jour par jour : à la date de reprise, les horaires habituels reviennent tout seuls.
create table if not exists public.vacances (
  id bigint generated always as identity primary key,
  debut date not null,
  reprise date not null,          -- le jour où l'on rouvre (premier jour qui n'est plus en vacances)
  par text,
  maj timestamptz not null default now(),
  check (reprise > debut)
);
alter table public.vacances enable row level security;
revoke all on public.vacances from public, anon, authenticated;

create or replace function public._ouvert(p_jour date, p_service text)
 returns boolean language sql stable security definer set search_path to 'public'
as $function$
  select coalesce(
    (select case when p_service = 'midi' then o.midi else o.soir end from ouvertures o where o.jour = p_jour),
    (select true from evenements e where e.jour = p_jour and e.type in ('privatisation','traiteur','theme') and e.statut <> 'annule'
       and case when e.type = 'theme' then p_service = 'soir'
                when coalesce(e.heure,'') !~ '^\s*\d' then p_service = 'midi'
                else ((substring(e.heure from '^\s*(\d{1,2})'))::int < 15) = (p_service = 'midi') end limit 1),
    (select false from vacances v where p_jour >= v.debut and p_jour < v.reprise limit 1),
    ((select valeur::jsonb from config where cle = 'horaires') -> extract(isodow from p_jour)::int::text ->> p_service)::boolean,
    true)
$function$;

-- Carte de fidélité : le prochain service annoncé au client saute les vacances (recherche sur 120 jours au lieu de 21)
create or replace function public._fid_public_ouvert(p_jour date, p_service text)
 returns boolean language sql stable security definer set search_path to 'public'
as $function$
  select coalesce((select case when p_service='midi' then o.midi else o.soir end from ouvertures o where o.jour=p_jour),
    (select false from vacances v where p_jour >= v.debut and p_jour < v.reprise limit 1),
    ((select valeur::jsonb from config where cle='horaires') -> extract(isodow from p_jour)::int::text ->> p_service)::boolean, true)
  and not exists(select 1 from evenements e where e.jour=p_jour and e.type='privatisation' and e.statut<>'annule'
    and (coalesce(e.heure,'') !~ '^\s*\d' or ((substring(e.heure from '^\s*(\d{1,2})'))::int < 15) = (p_service='midi'))) $function$;
do $$
declare d text := pg_get_functiondef('public.fid_carte'::regproc);
begin
  if position('generate_series(t+1, t+21,' in d) = 0 and position('generate_series(t+1, t+120,' in d) = 0 then raise exception 'fid_carte a changé'; end if;
  execute replace(d, 'generate_series(t+1, t+21,', 'generate_series(t+1, t+120,');
end $$;

create or replace function public.horaires_etat(p_code text)
 returns json language plpgsql stable security definer set search_path to 'public'
as $function$
declare auj date := (now() at time zone 'Europe/Paris')::date;
begin
  if not public._ok(p_code) then raise exception 'code invalide' using errcode = '28000'; end if;
  return json_build_object(
    'semaine', (select valeur::jsonb from config where cle = 'horaires'),
    'vacances', coalesce((select json_agg(json_build_object('id', v.id, 'debut', v.debut, 'reprise', v.reprise, 'par', v.par) order by v.debut)
        from vacances v where v.reprise > auj - 40), '[]'::json),
    'jours', (select json_agg(json_build_object('jour', d::date, 'midi', public._ouvert(d::date,'midi'), 'soir', public._ouvert(d::date,'soir'),
        'x_midi', o.midi, 'x_soir', o.soir,
        'ev', (select string_agg(coalesce(nullif(e.client,''), e.type), ', ') from evenements e where e.jour = d::date and e.type in ('privatisation','traiteur','theme') and e.statut <> 'annule'))
        order by d)
      from generate_series(auj - 40, auj + 60, interval '1 day') d left join ouvertures o on o.jour = d::date));
end $function$;

-- Poser des vacances, ou changer leurs dates (p_id). S'il y a des événements pendant ces dates et que p_fermer_ev est vide,
-- rien n'est enregistré : la liste revient et l'appli demande quoi faire.
create or replace function public._vacances_poser(p_debut date, p_reprise date, p_id bigint, p_fermer_ev boolean, p_par text)
 returns json language plpgsql security definer set search_path to 'public'
as $function$
declare auj date := (now() at time zone 'Europe/Paris')::date; a vacances; evs json; r record; v_id bigint := p_id;
begin
  if p_debut is null or p_reprise is null or p_reprise <= p_debut or p_reprise <= auj or p_reprise - p_debut > 120 then
    return json_build_object('erreur', 'dates'); end if;
  if p_id is not null then
    select * into a from vacances where id = p_id;
    if a.id is null then return json_build_object('erreur', 'introuvable'); end if;
  end if;
  if exists (select 1 from vacances v where v.id is distinct from p_id and v.reprise > auj and v.debut < p_reprise and v.reprise > p_debut) then
    return json_build_object('erreur', 'chevauche'); end if;
  select json_agg(json_build_object('jour', e.jour, 'type', e.type, 'client', e.client) order by e.jour) into evs
    from evenements e where e.jour >= greatest(p_debut, auj) and e.jour < p_reprise
      and e.type in ('privatisation','traiteur','theme') and e.statut <> 'annule';
  if evs is not null and p_fermer_ev is null then return json_build_object('evenements', evs); end if;

  -- d'anciennes vacances déjà finies que l'on prolonge : une seule période
  for r in select * from vacances v where v.id is distinct from p_id and v.debut < p_reprise and v.reprise > p_debut loop
    p_debut := least(p_debut, r.debut); delete from vacances where id = r.id; end loop;
  if p_id is null then insert into vacances(debut, reprise, par) values (p_debut, p_reprise, left(p_par,20)) returning id into v_id;
  else update vacances set debut = p_debut, reprise = p_reprise, par = left(p_par,20), maj = now() where id = p_id; end if;

  -- jours à venir : les réglages à la main d'avant ne comptent plus (sauf un jour rouvert exprès pendant ces mêmes vacances)
  delete from ouvertures o where o.jour >= auj and o.jour >= p_debut and o.jour < p_reprise
    and (a.id is null or o.jour < a.debut or o.jour >= a.reprise or not (o.midi or o.soir));
  -- dates raccourcies : les jours sortis des vacances reprennent l'habitude
  if a.id is not null then
    delete from ouvertures o where o.jour >= auj and o.jour >= a.debut and o.jour < a.reprise
      and (o.jour < p_debut or o.jour >= p_reprise) and not (o.midi or o.soir);
  end if;
  if p_fermer_ev then
    insert into ouvertures(jour, midi, soir, par, maj)
      select distinct e.jour, false, false, left(p_par,20), now() from evenements e
        where e.jour >= greatest(p_debut, auj) and e.jour < p_reprise and e.type in ('privatisation','traiteur','theme') and e.statut <> 'annule'
      on conflict (jour) do update set midi = false, soir = false, par = excluded.par, maj = now();
  end if;
  return json_build_object('ok', true, 'id', v_id);
end $function$;

-- Reprendre plus tôt (on rouvre aujourd'hui), ou annuler des vacances pas encore commencées
create or replace function public._vacances_arreter(p_id bigint)
 returns void language plpgsql security definer set search_path to 'public'
as $function$
declare auj date := (now() at time zone 'Europe/Paris')::date; a vacances;
begin
  select * into a from vacances where id = p_id;
  if a.id is null then return; end if;
  delete from ouvertures o where o.jour >= auj and o.jour >= a.debut and o.jour < a.reprise and not (o.midi or o.soir);
  if a.debut >= auj then delete from vacances where id = p_id;
  else update vacances set reprise = least(reprise, auj), maj = now() where id = p_id; end if;
end $function$;

create or replace function public.vacances_poser(p_code text, p_debut date, p_reprise date, p_id bigint default null, p_fermer_ev boolean default null, p_par text default null)
 returns json language plpgsql security definer set search_path to 'public'
as $function$
begin
  if not public._ok(p_code) then raise exception 'code invalide' using errcode = '28000'; end if;
  return public._vacances_poser(p_debut, p_reprise, p_id, p_fermer_ev, p_par);
end $function$;
create or replace function public.vacances_arreter(p_code text, p_id bigint)
 returns void language plpgsql security definer set search_path to 'public'
as $function$
begin
  if not public._ok(p_code) then raise exception 'code invalide' using errcode = '28000'; end if;
  perform public._vacances_arreter(p_id);
end $function$;

revoke all on function public._vacances_poser(date,date,bigint,boolean,text), public._vacances_arreter(bigint) from public, anon, authenticated;
revoke all on function public.vacances_poser(text,date,date,bigint,boolean,text), public.vacances_arreter(text,bigint) from public, authenticated;
grant execute on function public.vacances_poser(text,date,date,bigint,boolean,text), public.vacances_arreter(text,bigint) to anon;

-- Sauvegarde téléchargée depuis l'appli : les vacances en plus
do $$
declare d text := pg_get_functiondef('public.sauvegarde'::regproc);
begin
  if position('''vacances''' in d) > 0 then return; end if;
  if position('    ''fid_clients'',' in d) = 0 then raise exception 'sauvegarde a changé'; end if;
  execute replace(d, '    ''fid_clients'',', '    ''vacances'', coalesce((select json_agg(row_to_json(t) order by debut) from vacances t), ''[]''::json),' || chr(10) || '    ''fid_clients'',');
end $$;
