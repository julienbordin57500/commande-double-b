-- Cellule : corriger le nom d'un produit sans toucher au relevé d'origine (verrouillé par _hyg_fige).
-- Chaque correction s'ajoute, signée et horodatée ; hyg_etat affiche le dernier nom et garde « produit_origine ».
create table public.hyg_refroid_noms (
  id bigint generated always as identity primary key,
  refroid uuid not null references public.hyg_refroid(id),
  produit text not null,
  par text,
  le timestamptz not null default now()
);
create index on public.hyg_refroid_noms (refroid, id desc);
alter table public.hyg_refroid_noms enable row level security;
revoke all on public.hyg_refroid_noms from public, anon, authenticated;
create trigger fige_refroid_noms before delete or update on public.hyg_refroid_noms for each row execute function public._hyg_fige();

create function public.hyg_refroid_renommer(p_code text, p_id uuid, p_produit text, p_par text)
 returns void language plpgsql security definer set search_path to 'public'
as $function$
begin
  if not public._ok(p_code) then raise exception 'code invalide' using errcode = '28000'; end if;
  if nullif(trim(p_produit),'') is null then raise exception 'produit obligatoire'; end if;
  insert into hyg_refroid_noms(refroid, produit, par) values (p_id, left(trim(p_produit),80), left(p_par,30));
end $function$;
revoke all on function public.hyg_refroid_renommer(text,uuid,text,text) from public, authenticated;
grant execute on function public.hyg_refroid_renommer(text,uuid,text,text) to anon, service_role;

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
    'refroid', coalesce((select json_agg(case when n.produit is null then to_jsonb(c)
          else to_jsonb(c) || jsonb_build_object('produit', n.produit, 'produit_origine', c.produit, 'renomme_par', n.par, 'renomme_le', n.le) end order by c.debut desc)
        from hyg_refroid c
        left join lateral (select x.produit, x.par, x.le from hyg_refroid_noms x where x.refroid = c.id order by x.id desc limit 1) n on true
        where c.fin is null or (c.debut at time zone 'Europe/Paris')::date between p_debut and p_fin), '[]'::json),
    'nettoyage', coalesce((select json_agg(row_to_json(n) order by n.le desc) from (
        select * from hyg_nettoyage where (le at time zone 'Europe/Paris')::date between p_debut and p_fin
        union select * from (select distinct on (appareil) * from hyg_nettoyage order by appareil, le desc) d) n), '[]'::json));
end $function$;
