-- Cellule : noter la vraie heure de sortie quand on a oublié de la valider (demandé par Julien le 23/12/2026).
-- Même principe que les noms : le relevé d'origine reste verrouillé, la correction s'ajoute, signée et horodatée.
-- hyg_etat montre l'heure corrigée et garde « fin_origine » (affichée dans l'historique et le PDF).
create table public.hyg_refroid_sorties (
  id bigint generated always as identity primary key,
  refroid uuid not null references public.hyg_refroid(id),
  fin timestamptz not null,
  par text,
  le timestamptz not null default now()
);
create index on public.hyg_refroid_sorties (refroid, id desc);
alter table public.hyg_refroid_sorties enable row level security;
revoke all on public.hyg_refroid_sorties from public, anon, authenticated;
create trigger fige_refroid_sorties before delete or update on public.hyg_refroid_sorties for each row execute function public._hyg_fige();

-- Le travail (sans accès direct) : si le produit est encore en cellule, la sortie est notée maintenant, puis la vraie heure s'ajoute.
create function public._hyg_sortie_corriger(p_id uuid, p_fin timestamptz, p_temp numeric, p_action text, p_par text)
 returns void language plpgsql security definer set search_path to 'public'
as $function$
declare c hyg_refroid;
begin
  select * into c from hyg_refroid where id = p_id for update;
  if not found then raise exception 'relevé introuvable'; end if;
  if p_fin is null or p_fin <= c.debut or p_fin > now() + interval '1 minute' then raise exception 'heure de sortie impossible'; end if;
  if c.fin is null then
    if p_temp is null then raise exception 'température obligatoire'; end if;
    update hyg_refroid set fin = now(), t_fin = p_temp, par_fin = left(p_par,30),
      ok = p_temp <= 10 and now() - debut <= interval '2 hours', action = left(nullif(trim(p_action),''),300) where id = p_id;
  end if;
  insert into hyg_refroid_sorties(refroid, fin, par) values (p_id, p_fin, left(p_par,30));
end $function$;
revoke all on function public._hyg_sortie_corriger(uuid,timestamptz,numeric,text,text) from public, anon, authenticated;

create function public.hyg_refroid_sortie_corriger(p_code text, p_id uuid, p_fin timestamptz, p_temp numeric, p_action text, p_par text)
 returns void language plpgsql security definer set search_path to 'public'
as $function$
begin
  if not public._ok(p_code) then raise exception 'code invalide' using errcode = '28000'; end if;
  perform public._hyg_sortie_corriger(p_id, p_fin, p_temp, p_action, p_par);
end $function$;
revoke all on function public.hyg_refroid_sortie_corriger(text,uuid,timestamptz,numeric,text,text) from public, authenticated;
grant execute on function public.hyg_refroid_sortie_corriger(text,uuid,timestamptz,numeric,text,text) to anon, service_role;

create or replace function public.hyg_etat(p_code text, p_debut date, p_fin date)
 returns json language plpgsql stable security definer set search_path to 'public'
as $function$
begin
  if not public._ok(p_code) then raise exception 'code invalide' using errcode = '28000'; end if;
  return json_build_object(
    'releves', coalesce((select json_agg(row_to_json(r) order by r.le) from hyg_releves r where r.jour between p_debut and p_fin), '[]'::json),
    'huile', coalesce((select json_agg(row_to_json(h) order by h.le desc) from (
        select * from hyg_huile where le::date between p_debut and p_fin
        union select * from (select distinct on (friteuse) * from hyg_huile order by friteuse, le desc) d) h), '[]'::json),
    'refroid', coalesce((select json_agg(to_jsonb(c)
          || case when n.produit is null then '{}'::jsonb else jsonb_build_object('produit', n.produit, 'produit_origine', c.produit, 'renomme_par', n.par, 'renomme_le', n.le) end
          || case when s.fin is null then '{}'::jsonb else jsonb_build_object('fin', s.fin, 'fin_origine', c.fin, 'sortie_par', s.par, 'sortie_le', s.le,
               'ok', c.t_fin <= 10 and s.fin - c.debut <= interval '2 hours') end order by c.debut desc)
        from hyg_refroid c
        left join lateral (select x.produit, x.par, x.le from hyg_refroid_noms x where x.refroid = c.id order by x.id desc limit 1) n on true
        left join lateral (select x.fin, x.par, x.le from hyg_refroid_sorties x where x.refroid = c.id order by x.id desc limit 1) s on true
        where c.fin is null or (c.debut at time zone 'Europe/Paris')::date between p_debut and p_fin), '[]'::json),
    'nettoyage', coalesce((select json_agg(row_to_json(n) order by n.le desc) from (
        select * from hyg_nettoyage where (le at time zone 'Europe/Paris')::date between p_debut and p_fin
        union select * from (select distinct on (appareil) * from hyg_nettoyage order by appareil, le desc) d) n), '[]'::json));
end $function$;
