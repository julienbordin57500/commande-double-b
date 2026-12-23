-- Liste de courses provisoire (Commande › À commander) : sans fournisseur, hors de la liste des produits.
-- L'identifiant vient du téléphone : un envoi répété (réseau coupé) ne crée pas de doublon.
create table public.courses (
  id uuid primary key,
  nom text not null,
  par text,
  cree_le timestamptz not null default now(),
  fait_le timestamptz
);
create index on public.courses (cree_le) where fait_le is null;
alter table public.courses enable row level security;
revoke all on public.courses from public, anon, authenticated;

create function public.courses_liste(p_code text)
 returns json language plpgsql stable security definer set search_path to 'public'
as $function$
begin
  if not public._ok(p_code) then raise exception 'code invalide' using errcode = '28000'; end if;
  return coalesce((select json_agg(json_build_object('id',id,'nom',nom,'par',par) order by cree_le, nom) from courses where fait_le is null), '[]'::json);
end $function$;

create function public.course_ajouter(p_code text, p_id uuid, p_nom text, p_par text)
 returns void language plpgsql security definer set search_path to 'public'
as $function$
declare n text := left(btrim(regexp_replace(coalesce(p_nom,''), '\s+', ' ', 'g')), 80);
begin
  if not public._ok(p_code) then raise exception 'code invalide' using errcode = '28000'; end if;
  if n = '' then raise exception 'nom obligatoire'; end if;
  insert into courses(id, nom, par) values (p_id, n, left(nullif(p_par,''),30)) on conflict (id) do nothing;
end $function$;

create function public.course_faite(p_code text, p_id uuid, p_fait boolean)
 returns void language plpgsql security definer set search_path to 'public'
as $function$
begin
  if not public._ok(p_code) then raise exception 'code invalide' using errcode = '28000'; end if;
  update courses set fait_le = case when p_fait then now() end where id = p_id;
end $function$;

revoke all on function public.courses_liste(text), public.course_ajouter(text,uuid,text,text), public.course_faite(text,uuid,boolean) from public, authenticated;
grant execute on function public.courses_liste(text), public.course_ajouter(text,uuid,text,text), public.course_faite(text,uuid,boolean) to anon, service_role;
