-- Borne : fiabilité (2026-12-11)
-- 1) L'ouverture ne vaut que pour le jour où on l'a faite (ouvert_jour) : la borne ne se rouvre plus toute seule le lendemain.
-- 2) Chaque envoi porte une référence (p_ref) : un envoi répété après une coupure renvoie la même commande au lieu d'en créer une deuxième.

alter table borne_commandes add column if not exists ref text;
create unique index if not exists borne_commandes_ref on borne_commandes (ref) where ref is not null;

-- La borne ouverte aujourd'hui le reste aujourd'hui
update borne_reglages set reg = reg || jsonb_build_object('ouvert_jour', ((now() at time zone 'Europe/Paris')::date)::text)
where id = 1 and coalesce((reg->>'ouvert')::boolean, false);

create or replace function public._borne_reg()
 returns jsonb language plpgsql stable security definer set search_path to 'public'
as $function$
declare r jsonb; m text[]; fin time; t time := (now() at time zone 'Europe/Paris')::time;
  j text := ((now() at time zone 'Europe/Paris')::date)::text;
begin
  select reg into r from borne_reglages where id = 1;
  r := coalesce(r, '{}'::jsonb);
  if coalesce(r->>'epuises_jour', '') <> j then
    r := jsonb_set(r, '{epuises}', '[]'::jsonb);
  end if;
  -- ouverte un autre jour = fermée (on la rouvre chaque soir depuis le hub)
  if coalesce((r->>'ouvert')::boolean, false) and coalesce(r->>'ouvert_jour', '') <> j then
    r := r || jsonb_build_object('ouvert', false, 'pas_ouverte', true);
  end if;
  m := regexp_match(coalesce(r->>'fin', ''), '(\d{1,2})\s*[hH:]\s*(\d{0,2})');
  if m is not null and m[1]::int < 24 then
    fin := make_time(m[1]::int, coalesce(nullif(m[2], '')::int, 0), 0);
    if coalesce((r->>'ouvert')::boolean, false) and (t >= fin or t < time '05:00') then
      r := r || jsonb_build_object('ouvert', false, 'ferme_auto', true,
        'msg', 'Les commandes à la borne sont terminées pour ce soir. Merci, et à très vite !');
    end if;
  end if;
  return r;
end $function$;

drop function if exists public.borne_commander(text, text, jsonb, numeric);
create or replace function public.borne_commander(p_cle text, p_prenom text, p_lignes jsonb, p_total numeric, p_ref text default null)
 returns json language plpgsql security definer set search_path to 'public'
as $function$
declare r jsonb; n int; j date := (now() at time zone 'Europe/Paris')::date; nid uuid; p text := btrim(coalesce(p_prenom, ''));
  ex record; rf text := nullif(left(btrim(coalesce(p_ref, '')), 64), '');
begin
  if p_cle is null or p_cle <> (select valeur from secrets where cle = 'borne') then
    raise exception 'borne inconnue' using errcode = '28000';
  end if;
  -- même envoi déjà reçu (réponse perdue en route) : on renvoie la même commande
  if rf is not null then
    select id, num into ex from borne_commandes where ref = rf;
    if found then
      return json_build_object('id', ex.id, 'num', ex.num, 'deja', true,
        'en_cours', (select count(*) from borne_commandes where jour = j and statut = 'nouvelle'));
    end if;
  end if;
  r := public._borne_reg();
  if not coalesce((r->>'ouvert')::boolean, false) then raise exception 'borne fermée' using errcode = 'P0001'; end if;
  if length(p) < 1 or length(p) > 24 then raise exception 'prénom invalide'; end if;
  if jsonb_typeof(p_lignes) <> 'array' or jsonb_array_length(p_lignes) < 1 or jsonb_array_length(p_lignes) > 40
     or length(p_lignes::text) > 20000 then raise exception 'commande invalide'; end if;
  if p_total is null or p_total < 0 or p_total > 1000 then raise exception 'total invalide'; end if;
  if (select count(*) from borne_commandes where cree_le > now() - interval '2 minutes') >= 15 then
    raise exception 'trop de commandes' using errcode = 'P0001';
  end if;
  perform pg_advisory_xact_lock(hashtext('borne_num'));
  select coalesce(max(num), 0) + 1 into n from borne_commandes where jour = j;
  insert into borne_commandes (jour, num, prenom, lignes, total, ref) values (j, n, p, p_lignes, round(p_total, 2), rf) returning id into nid;
  return json_build_object('id', nid, 'num', n,
    'en_cours', (select count(*) from borne_commandes where jour = j and statut = 'nouvelle'));
end $function$;

revoke all on function public.borne_commander(text, text, jsonb, numeric, text) from public;
grant execute on function public.borne_commander(text, text, jsonb, numeric, text) to anon, authenticated;
