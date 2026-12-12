-- Hub de la cuisine : rien n'est figé (2026-12-12, demande de Julien).
-- Modifier une commande (articles, prénom, offert, prix), en ajouter une à la main, la supprimer pour de bon.

alter table public.borne_commandes add column if not exists source text not null default 'borne';

-- Une commande ajoutée à la main depuis le hub n'envoie pas de notification (on est déjà dessus)
drop trigger if exists borne_nouvelle on public.borne_commandes;
create trigger borne_nouvelle after insert on public.borne_commandes for each row
  when (new.source = 'borne') execute function public._borne_nouvelle();

-- Revenir à « Prête » depuis « Récupérée » garde l'heure où elle était prête
create or replace function public.hub_statut(p_code text, p_id uuid, p_statut text) returns void language plpgsql security definer set search_path to 'public' as $$
begin
  if not public._ok(p_code) then raise exception 'code invalide' using errcode = '28000'; end if;
  if p_statut not in ('nouvelle','prete','finie','annulee') then raise exception 'statut invalide'; end if;
  update borne_commandes set statut = p_statut,
    prete_le = case when p_statut = 'prete' then coalesce(prete_le, now()) when p_statut = 'nouvelle' then null else prete_le end,
    fini_le = case when p_statut in ('finie','annulee') then now() else null end
  where id = p_id;
end $$;

create or replace function public._hub_verif(p_prenom text, p_lignes jsonb, p_total numeric) returns void language plpgsql immutable as $$
begin
  if length(btrim(coalesce(p_prenom, ''))) < 1 or length(btrim(p_prenom)) > 24 then raise exception 'prénom invalide'; end if;
  if jsonb_typeof(p_lignes) <> 'array' or jsonb_array_length(p_lignes) < 1 or jsonb_array_length(p_lignes) > 60
     or length(p_lignes::text) > 30000 then raise exception 'commande invalide'; end if;
  if p_total is null or p_total < 0 or p_total > 2000 then raise exception 'total invalide'; end if;
end $$;

create or replace function public.hub_modifier(p_code text, p_id uuid, p_prenom text, p_lignes jsonb, p_total numeric) returns void language plpgsql security definer set search_path to 'public' as $$
begin
  if not public._ok(p_code) then raise exception 'code invalide' using errcode = '28000'; end if;
  perform public._hub_verif(p_prenom, p_lignes, p_total);
  update borne_commandes set prenom = btrim(p_prenom), lignes = p_lignes, total = round(p_total, 2) where id = p_id;
  if not found then raise exception 'commande introuvable'; end if;
end $$;

-- Commande prise au comptoir ou au téléphone : même file que la borne, même si la borne est fermée
create or replace function public.hub_ajouter(p_code text, p_prenom text, p_lignes jsonb, p_total numeric, p_ref text default null) returns json language plpgsql security definer set search_path to 'public' as $$
declare n int; j date := (now() at time zone 'Europe/Paris')::date; nid uuid; ex record; rf text := nullif(left(btrim(coalesce(p_ref, '')), 64), '');
begin
  if not public._ok(p_code) then raise exception 'code invalide' using errcode = '28000'; end if;
  if rf is not null then
    select id, num into ex from borne_commandes where ref = rf;
    if found then return json_build_object('id', ex.id, 'num', ex.num, 'deja', true); end if;
  end if;
  perform public._hub_verif(p_prenom, p_lignes, p_total);
  perform pg_advisory_xact_lock(hashtext('borne_num'));
  select coalesce(max(num), 0) + 1 into n from borne_commandes where jour = j;
  insert into borne_commandes (jour, num, prenom, lignes, total, ref, source)
    values (j, n, btrim(p_prenom), p_lignes, round(p_total, 2), rf, 'hub') returning id into nid;
  return json_build_object('id', nid, 'num', n);
end $$;

-- Supprimer pour de bon (commande d'essai, doublon) : demandé par Julien
create or replace function public.hub_supprimer(p_code text, p_id uuid) returns void language plpgsql security definer set search_path to 'public' as $$
begin
  if not public._ok(p_code) then raise exception 'code invalide' using errcode = '28000'; end if;
  delete from borne_commandes where id = p_id;
end $$;

revoke all on function public._hub_verif(text, jsonb, numeric) from public, anon, authenticated;
revoke all on function public.hub_modifier(text, uuid, text, jsonb, numeric), public.hub_ajouter(text, text, jsonb, numeric, text),
  public.hub_supprimer(text, uuid), public.hub_statut(text, uuid, text) from public;
grant execute on function public.hub_modifier(text, uuid, text, jsonb, numeric), public.hub_ajouter(text, text, jsonb, numeric, text),
  public.hub_supprimer(text, uuid), public.hub_statut(text, uuid, text) to anon, authenticated;
