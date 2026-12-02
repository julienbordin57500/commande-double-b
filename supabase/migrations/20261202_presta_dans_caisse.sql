-- Prestation (privatisation / traiteur) déjà comprise dans la caisse du jour (2026-12-02)
-- L'équipe recopie le ticket Z tel quel. Pour chaque prestation du jour, la fiche demande si elle est dedans :
--   pi_<8 premiers caractères de l'id de l'événement> = 0 (à part), 1 (dans le midi), 2 (dans le soir)
--   presta_midi / presta_soir = total en € des prestations comprises dans le CA midi / soir, retiré de la caisse
-- pour que la prestation ne soit comptée qu'une fois (elle reste comptée sur sa propre ligne).

create or replace function public._caisse_jour(d jsonb) returns numeric
language sql immutable set search_path to 'public' as $$
  select case when public._n(d,'ca_jour') is not null
              then greatest(0, public._n(d,'ca_jour') - coalesce(public._n(d,'presta_midi'),0) - coalesce(public._n(d,'presta_soir'),0))
              else nullif(greatest(0, coalesce(public._n(d,'ca_midi'),0) - coalesce(public._n(d,'presta_midi'),0))
                        + greatest(0, coalesce(public._n(d,'ca_soir'),0) - coalesce(public._n(d,'presta_soir'),0)), 0) end $$;

create or replace function public.suivi_maj(p_code text, p_jour date, p_champs jsonb, p_par text DEFAULT NULL::text)
 RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
declare k text; v jsonb; ancien numeric; neuf numeric; h record; qui text := left(nullif(p_par,''),30);
begin
  if not public._ok(p_code) then raise exception 'code invalide' using errcode = '28000'; end if;
  for k, v in select * from jsonb_each(p_champs) loop
    if k not in ('clients_midi','clients_midi_sp','clients_midi_emp','ca_midi','burgers_midi','clients_soir','clients_soir_sp','clients_soir_emp','ca_soir','ca_jour','burgers_soir','mamie','refuses','theme_pers','ca_theme',
                 'plats_midi','plats_soir','bb_boeuf_midi','bb_poulet_midi','bb_vege_midi','bb_pulled_midi','bb_boeuf_soir','bb_poulet_soir','bb_vege_soir','bb_pulled_soir',
                 'presta_midi','presta_soir')
       and k !~ '^pc_(curry|escalope|salade|focaccia|enfant|poutine|frites|popcorn|smash1|smash2)_(midi|soir)$' and k !~ '^bb_smash[12]_(midi|soir)$'
       and k !~ '^pi_[0-9a-f]{8}$' then
      raise exception 'champ inconnu %', k; end if;
    if jsonb_typeof(v) not in ('null','number') or (jsonb_typeof(v) = 'number' and (v::numeric < 0 or v::numeric > 10000000)) then
      raise exception 'valeur invalide pour %', k; end if;
  end loop;
  for k, v in select * from jsonb_each(p_champs) loop
    select (donnees->k #>> '{}')::numeric into ancien from suivi where jour = p_jour;
    neuf := (v #>> '{}')::numeric;
    continue when ancien is not distinct from neuf;
    select id, par, le into h from suivi_historique where jour = p_jour and champ = k order by id desc limit 1;
    if h.id is not null and h.par is not distinct from qui and h.le > now() - interval '10 minutes' then
      perform set_config('suivi.fusion', 'oui', true);
      update suivi_historique set valeur = neuf, le = now() where id = h.id;
      perform set_config('suivi.fusion', 'non', true);
    else
      insert into suivi_historique(jour, champ, valeur, par) values (p_jour, k, neuf, qui);
    end if;
  end loop;
  insert into suivi(jour, donnees) values (p_jour, jsonb_strip_nulls(p_champs))
  on conflict (jour) do update set donnees = jsonb_strip_nulls(suivi.donnees || p_champs), maj = now();
end $function$;

create or replace function public._ca_jours(p_du date, p_au date)
 RETURNS numeric LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $function$
  select coalesce((select sum(public._caisse_jour(s.donnees)) from suivi s where s.jour between p_du and p_au), 0)
       + coalesce((select sum(e.budget) from evenements e where e.jour between p_du and least(p_au, (now() at time zone 'Europe/Paris')::date)
                   and e.type in ('privatisation','traiteur') and e.statut <> 'annule' and e.budget is not null), 0) $function$;

create or replace function public._bilan_semaine(p_lundi date)
 RETURNS json LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $function$
declare r json; auj date := (now() at time zone 'Europe/Paris')::date;
begin
  with j as (
    select g::date jour,
      (select public._caisse_jour(s.donnees) from suivi s where s.jour = g::date) caisse,
      (select nullif(coalesce(public._n(s.donnees,'clients_midi_sp'),0)+coalesce(public._n(s.donnees,'clients_midi_emp'),0)+coalesce(public._n(s.donnees,'clients_midi'),0)
                   +coalesce(public._n(s.donnees,'clients_soir_sp'),0)+coalesce(public._n(s.donnees,'clients_soir_emp'),0)+coalesce(public._n(s.donnees,'clients_soir'),0),0) from suivi s where s.jour = g::date) clients,
      (select sum(e.budget) from evenements e where e.jour = g::date and g::date <= auj and e.type in ('privatisation','traiteur') and e.statut <> 'annule' and e.budget is not null) presta
    from generate_series(p_lundi, p_lundi + 6, interval '1 day') g)
  select json_build_object(
    'du', p_lundi, 'au', p_lundi + 6,
    'caisse', sum(caisse), 'presta', sum(presta), 'ca', sum(coalesce(caisse,0) + coalesce(presta,0)),
    'clients', sum(clients), 'jours_notes', count(caisse),
    'jours', json_agg(json_build_object('jour', jour, 'caisse', caisse, 'presta', presta, 'clients', clients) order by jour),
    'best', (select json_build_object('jour', jour, 'ca', caisse) from j where caisse is not null order by caisse desc limit 1))
  into r from j;
  return r;
end $function$;
