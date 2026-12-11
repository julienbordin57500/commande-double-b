-- Borne (suite, 2026-12-11) : attente automatique selon les commandes en cours, bilan d'un soir pour le hub.
-- borne_commander renvoie aussi le nombre de commandes à préparer (celle-ci comprise) : la borne en déduit
-- « environ 10 à 15 min » (1), « environ 15 à 20 min » (2), « environ 25 min » (3 et plus) quand le réglage attente = « auto ».
create or replace function public.borne_commander(p_cle text, p_prenom text, p_lignes jsonb, p_total numeric) returns json
language plpgsql security definer set search_path to 'public' as $$
declare r jsonb; n int; j date := (now() at time zone 'Europe/Paris')::date; nid uuid; p text := btrim(coalesce(p_prenom, ''));
begin
  if p_cle is null or p_cle <> (select valeur from secrets where cle = 'borne') then
    raise exception 'borne inconnue' using errcode = '28000';
  end if;
  r := public._borne_reg();
  if not coalesce((r->>'ouvert')::boolean, false) then raise exception 'borne fermée' using errcode = 'P0001'; end if;
  if length(p) < 1 or length(p) > 24 then raise exception 'prénom invalide'; end if;
  if jsonb_typeof(p_lignes) <> 'array' or jsonb_array_length(p_lignes) < 1 or jsonb_array_length(p_lignes) > 40
     or length(p_lignes::text) > 20000 then raise exception 'commande invalide'; end if;
  if p_total is null or p_total < 0 or p_total > 1000 then raise exception 'total invalide'; end if;
  -- garde-fou contre un envoi en boucle
  if (select count(*) from borne_commandes where cree_le > now() - interval '2 minutes') >= 15 then
    raise exception 'trop de commandes' using errcode = 'P0001';
  end if;
  perform pg_advisory_xact_lock(hashtext('borne_num'));
  select coalesce(max(num), 0) + 1 into n from borne_commandes where jour = j;
  insert into borne_commandes (jour, num, prenom, lignes, total) values (j, n, p, p_lignes, round(p_total, 2)) returning id into nid;
  return json_build_object('id', nid, 'num', n,
    'en_cours', (select count(*) from borne_commandes where jour = j and statut = 'nouvelle'));
end $$;

create or replace function public.hub_bilan(p_code text, p_jour date) returns json
language plpgsql stable security definer set search_path to 'public' as $$
begin
  if not public._ok(p_code) then raise exception 'code invalide' using errcode = '28000'; end if;
  return coalesce((select json_agg(c order by c.num) from (
    select num, prenom, lignes, total, statut, cree_le, prete_le, fini_le from borne_commandes where jour = p_jour) c), '[]'::json);
end $$;
revoke all on function public.hub_bilan(text, date) from public;
grant execute on function public.hub_bilan(text, date) to anon, authenticated;

-- Attente automatique par défaut (choix de Julien)
update public.borne_reglages set reg = jsonb_set(reg, '{attente}', '"auto"');
