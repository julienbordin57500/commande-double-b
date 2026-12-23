-- Liste de courses : on la prépare dans l'onglet Courses, « Valider » l'envoie dans « À commander » (valide_le).
alter table public.courses add column valide_le timestamptz;

create or replace function public.courses_liste(p_code text)
 returns json language plpgsql stable security definer set search_path to 'public'
as $function$
begin
  if not public._ok(p_code) then raise exception 'code invalide' using errcode = '28000'; end if;
  return coalesce((select json_agg(json_build_object('id',id,'nom',nom,'par',par,'v',valide_le is not null) order by cree_le, nom) from courses where fait_le is null), '[]'::json);
end $function$;

create function public.course_modifier(p_code text, p_id uuid, p_nom text)
 returns void language plpgsql security definer set search_path to 'public'
as $function$
declare n text := left(btrim(regexp_replace(coalesce(p_nom,''), '\s+', ' ', 'g')), 80);
begin
  if not public._ok(p_code) then raise exception 'code invalide' using errcode = '28000'; end if;
  if n = '' then raise exception 'nom obligatoire'; end if;
  update courses set nom = n where id = p_id;
end $function$;

create function public.courses_valider(p_code text, p_ids uuid[])
 returns void language plpgsql security definer set search_path to 'public'
as $function$
begin
  if not public._ok(p_code) then raise exception 'code invalide' using errcode = '28000'; end if;
  update courses set valide_le = now() where id = any(p_ids) and valide_le is null;
end $function$;

revoke all on function public.course_modifier(text,uuid,text), public.courses_valider(text,uuid[]) from public, authenticated;
grant execute on function public.course_modifier(text,uuid,text), public.courses_valider(text,uuid[]) to anon, service_role;
