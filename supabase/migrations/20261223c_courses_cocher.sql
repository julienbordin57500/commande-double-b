-- Liste de courses à cocher : un article coché reste visible (barré) pour toute l'équipe ; quand tout est coché,
-- la liste se ferme chez tout le monde (fini_le). Retirer un article (retire_le) n'est plus la même chose que le cocher.
alter table public.courses add column fait_par text, add column fini_le timestamptz, add column retire_le timestamptz;
update public.courses set fini_le = fait_le where fait_le is not null;

create or replace function public.courses_liste(p_code text)
 returns json language plpgsql stable security definer set search_path to 'public'
as $function$
begin
  if not public._ok(p_code) then raise exception 'code invalide' using errcode = '28000'; end if;
  return coalesce((select json_agg(json_build_object('id',id,'nom',nom,'par',par,'v',valide_le is not null,'f',fait_le is not null,'fp',fait_par) order by cree_le, nom)
    from courses where fini_le is null and retire_le is null), '[]'::json);
end $function$;

-- Fonctions internes (sans code, jamais appelables depuis l'appli). Le verrou évite que deux derniers articles cochés
-- en même temps par deux personnes laissent la liste ouverte.
create function public._courses_clore() returns void language plpgsql security definer set search_path to 'public'
as $function$
begin
  if not exists (select 1 from courses where valide_le is not null and fait_le is null and fini_le is null and retire_le is null) then
    update courses set fini_le = now() where valide_le is not null and fait_le is not null and fini_le is null and retire_le is null;
  end if;
end $function$;

create function public._course_cocher(p_id uuid, p_fait boolean, p_par text) returns void language plpgsql security definer set search_path to 'public'
as $function$
declare f timestamptz;
begin
  perform pg_advisory_xact_lock(hashtext('courses'));
  if p_fait then
    update courses set fait_le = coalesce(fait_le, now()), fait_par = coalesce(fait_par, left(nullif(p_par,''),30))
      where id = p_id and valide_le is not null and fini_le is null and retire_le is null;
    perform public._courses_clore();
  else
    -- « Annuler » juste après la fin : toute la liste revient (10 minutes au plus)
    select fini_le into f from courses where id = p_id;
    if f is not null then
      if f < now() - interval '10 minutes' then return; end if;
      update courses set fini_le = null where fini_le = f;
    end if;
    update courses set fait_le = null, fait_par = null where id = p_id;
  end if;
end $function$;

create function public._course_retirer(p_id uuid) returns void language plpgsql security definer set search_path to 'public'
as $function$
begin
  perform pg_advisory_xact_lock(hashtext('courses'));
  update courses set retire_le = now() where id = p_id and fini_le is null and retire_le is null;
  perform public._courses_clore();
end $function$;

create function public._courses_terminer(p_garder boolean, p_ids uuid[]) returns void language plpgsql security definer set search_path to 'public'
as $function$
begin
  perform pg_advisory_xact_lock(hashtext('courses'));
  if p_garder then update courses set valide_le = null where id = any(p_ids) and fait_le is null and fini_le is null and retire_le is null;
  else update courses set retire_le = now() where id = any(p_ids) and fait_le is null and fini_le is null and retire_le is null; end if;
  update courses set fini_le = now() where valide_le is not null and fait_le is not null and fini_le is null and retire_le is null;
end $function$;

create function public._courses_ajouter(p_items jsonb, p_par text) returns void language plpgsql security definer set search_path to 'public'
as $function$
begin
  insert into courses(id, nom, par, cree_le)
    select (x->>'id')::uuid, n, left(nullif(p_par,''),30), now() + o * interval '1 millisecond'
    from jsonb_array_elements(p_items) with ordinality as t(x, o),
      lateral (select left(btrim(regexp_replace(coalesce(x->>'nom',''), '\s+', ' ', 'g')), 80) as n) s
    where n <> '' and o <= 60
  on conflict (id) do nothing;
end $function$;

create function public.courses_ajouter(p_code text, p_items jsonb, p_par text) returns void language plpgsql security definer set search_path to 'public'
as $function$ begin
  if not public._ok(p_code) then raise exception 'code invalide' using errcode = '28000'; end if;
  perform public._courses_ajouter(p_items, p_par);
end $function$;
create function public.course_cocher(p_code text, p_id uuid, p_fait boolean, p_par text) returns void language plpgsql security definer set search_path to 'public'
as $function$ begin
  if not public._ok(p_code) then raise exception 'code invalide' using errcode = '28000'; end if;
  perform public._course_cocher(p_id, p_fait, p_par);
end $function$;
create function public.course_retirer(p_code text, p_id uuid) returns void language plpgsql security definer set search_path to 'public'
as $function$ begin
  if not public._ok(p_code) then raise exception 'code invalide' using errcode = '28000'; end if;
  perform public._course_retirer(p_id);
end $function$;
create function public.courses_terminer(p_code text, p_garder boolean, p_ids uuid[]) returns void language plpgsql security definer set search_path to 'public'
as $function$ begin
  if not public._ok(p_code) then raise exception 'code invalide' using errcode = '28000'; end if;
  perform public._courses_terminer(p_garder, p_ids);
end $function$;

-- Téléphones restés sur la version d'avant (v126-v127) : « acheté » ou « retiré » = l'article s'en va, comme avant.
create or replace function public.course_faite(p_code text, p_id uuid, p_fait boolean) returns void language plpgsql security definer set search_path to 'public'
as $function$ begin
  if not public._ok(p_code) then raise exception 'code invalide' using errcode = '28000'; end if;
  if p_fait then perform public._course_retirer(p_id); end if;
end $function$;

revoke all on function public._courses_clore(), public._course_cocher(uuid,boolean,text), public._course_retirer(uuid), public._courses_terminer(boolean,uuid[]), public._courses_ajouter(jsonb,text) from public, anon, authenticated;
revoke all on function public.courses_ajouter(text,jsonb,text), public.course_cocher(text,uuid,boolean,text), public.course_retirer(text,uuid), public.courses_terminer(text,boolean,uuid[]) from public, authenticated;
grant execute on function public.courses_ajouter(text,jsonb,text), public.course_cocher(text,uuid,boolean,text), public.course_retirer(text,uuid), public.courses_terminer(text,boolean,uuid[]) to anon, service_role;
