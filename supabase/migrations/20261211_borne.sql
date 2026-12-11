-- Borne de commande à emporter (iPad) + hub de la cuisine (iPhone de Julien). 2026-12-11.
-- La borne est publique : elle lit les réglages du soir (borne_etat) et envoie une commande avec sa clé secrète
-- (secrets.borne, donnée par le hub, jamais dans GitHub). Le hub utilise le code d'équipe, comme les autres pages.
-- Chaque nouvelle commande appelle la fonction Edge `borne`, qui envoie une notification aux téléphones abonnés (borne_push).

create table if not exists public.borne_reglages (
  id int primary key default 1 check (id = 1),
  reg jsonb not null default '{}'::jsonb,
  maj timestamptz not null default now()
);
insert into public.borne_reglages (id, reg) values (1, jsonb_build_object(
  'ouvert', false, 'msg', '', 'fin', '21 h', 'attente', '15 min', 'epuises', '[]'::jsonb, 'epuises_jour', null,
  'mois', jsonb_build_object('recette', 'Brioche toastée au beurre, homard, mayonnaise à la sriracha, dés de mangue et oignon rouge.',
    'px', 19.9, 'photo', 'https://julienbordin57500.github.io/commande-double-b/borne/mois.jpg',
    'r', jsonb_build_array('Sauce sriracha','Dés de mangue','Oignon rouge'), 'al', jsonb_build_array('Crustacés','Gluten','Lait','Œufs')),
  'salade', jsonb_build_object('txt', 'Mesclun, chèvre chaud sur pain grillé, noix, pommes et miel.', 'al', jsonb_build_array('Gluten','Lait','Fruits à coque','Moutarde')),
  'focaccia', jsonb_build_object('txt', 'Jambon cru, roquette, tomates séchées et copeaux de parmesan.', 'al', jsonb_build_array('Gluten','Lait')),
  'dessert', jsonb_build_object('nom', '', 'al', '[]'::jsonb)
)) on conflict (id) do nothing;

create table if not exists public.borne_commandes (
  id uuid primary key default gen_random_uuid(),
  jour date not null default (now() at time zone 'Europe/Paris')::date,
  num int not null,
  prenom text not null,
  lignes jsonb not null,        -- [{q, nom, det:[…], sans:[…], px, cat}] : écrit tel quel par la borne
  total numeric not null,
  statut text not null default 'nouvelle' check (statut in ('nouvelle','prete','finie','annulee')),
  cree_le timestamptz not null default now(),
  prete_le timestamptz,
  fini_le timestamptz,
  unique (jour, num)
);
create index if not exists borne_commandes_jour on public.borne_commandes (jour);

create table if not exists public.borne_push (
  endpoint text primary key,
  p256dh text not null,
  auth text not null,
  cree timestamptz not null default now()
);
alter table public.borne_reglages enable row level security;
alter table public.borne_commandes enable row level security;
alter table public.borne_push enable row level security;

insert into public.secrets (cle, valeur) values ('borne', replace(gen_random_uuid()::text, '-', '')) on conflict (cle) do nothing;

-- Réglages tels que la borne doit les voir : ruptures d'un autre jour oubliées, fermeture automatique à l'heure de fin
-- (de l'heure de fin jusqu'à 5 h du matin).
create or replace function public._borne_reg() returns jsonb language plpgsql stable security definer set search_path to 'public' as $$
declare r jsonb; m text[]; fin time; t time := (now() at time zone 'Europe/Paris')::time;
begin
  select reg into r from borne_reglages where id = 1;
  r := coalesce(r, '{}'::jsonb);
  if coalesce(r->>'epuises_jour', '') <> ((now() at time zone 'Europe/Paris')::date)::text then
    r := jsonb_set(r, '{epuises}', '[]'::jsonb);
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
end $$;

create or replace function public.borne_etat() returns json language sql stable security definer set search_path to 'public' as $$
  select json_build_object('reg', public._borne_reg(), 'maintenant', now());
$$;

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
  return json_build_object('id', nid, 'num', n);
end $$;

-- Hub (code d'équipe)
create or replace function public.hub_etat(p_code text) returns json language plpgsql stable security definer set search_path to 'public' as $$
declare j date := (now() at time zone 'Europe/Paris')::date;
begin
  if not public._ok(p_code) then raise exception 'code invalide' using errcode = '28000'; end if;
  return json_build_object(
    'reg', (select reg from borne_reglages where id = 1),
    'vue', public._borne_reg(),
    'jour', j,
    'commandes', coalesce((select json_agg(c order by c.num desc) from (
        select id, num, prenom, lignes, total, statut, cree_le, prete_le, fini_le from borne_commandes where jour = j) c), '[]'::json),
    'maintenant', now());
end $$;

create or replace function public.hub_statut(p_code text, p_id uuid, p_statut text) returns void language plpgsql security definer set search_path to 'public' as $$
begin
  if not public._ok(p_code) then raise exception 'code invalide' using errcode = '28000'; end if;
  if p_statut not in ('nouvelle','prete','finie','annulee') then raise exception 'statut invalide'; end if;
  update borne_commandes set statut = p_statut,
    prete_le = case when p_statut = 'prete' then now() when p_statut = 'nouvelle' then null else prete_le end,
    fini_le = case when p_statut in ('finie','annulee') then now() else null end
  where id = p_id;
end $$;

create or replace function public.hub_reglages(p_code text, p_reg jsonb) returns json language plpgsql security definer set search_path to 'public' as $$
begin
  if not public._ok(p_code) then raise exception 'code invalide' using errcode = '28000'; end if;
  if jsonb_typeof(p_reg) <> 'object' or length(p_reg::text) > 20000 then raise exception 'réglages invalides'; end if;
  update borne_reglages set reg = p_reg, maj = now() where id = 1;
  return json_build_object('reg', p_reg, 'vue', public._borne_reg());
end $$;

create or replace function public.hub_cle_borne(p_code text) returns text language plpgsql stable security definer set search_path to 'public' as $$
begin
  if not public._ok(p_code) then raise exception 'code invalide' using errcode = '28000'; end if;
  return (select valeur from secrets where cle = 'borne');
end $$;

create or replace function public.hub_push(p_code text, p_abo jsonb, p_on boolean) returns void language plpgsql security definer set search_path to 'public' as $$
begin
  if not public._ok(p_code) then raise exception 'code invalide' using errcode = '28000'; end if;
  if p_on then
    insert into borne_push (endpoint, p256dh, auth) values (p_abo->>'endpoint', p_abo->'keys'->>'p256dh', p_abo->'keys'->>'auth')
    on conflict (endpoint) do update set p256dh = excluded.p256dh, auth = excluded.auth;
  else
    delete from borne_push where endpoint = p_abo->>'endpoint';
  end if;
end $$;

create or replace function public.hub_historique(p_code text, p_jours int default 30) returns json language plpgsql stable security definer set search_path to 'public' as $$
begin
  if not public._ok(p_code) then raise exception 'code invalide' using errcode = '28000'; end if;
  return coalesce((select json_agg(x order by x.jour desc) from (
    select jour, count(*) filter (where statut <> 'annulee') as n, coalesce(sum(total) filter (where statut <> 'annulee'), 0) as total
    from borne_commandes where jour > (now() at time zone 'Europe/Paris')::date - least(greatest(p_jours, 1), 365)
    group by jour) x), '[]'::json);
end $$;

-- Notification : chaque nouvelle commande appelle la fonction Edge `borne` (clé des tâches cron)
create or replace function public._borne_nouvelle() returns trigger language plpgsql security definer set search_path to 'public' as $$
begin
  perform net.http_post(url := 'https://kokjumjhpasxxxrpspng.supabase.co/functions/v1/borne',
    headers := jsonb_build_object('Content-Type', 'application/json', 'x-cle', (select valeur from secrets where cle = 'cron')),
    body := jsonb_build_object('action', 'push', 'id', new.id), timeout_milliseconds := 15000);
  return new;
exception when others then return new;   -- une notification ratée ne doit jamais bloquer la commande
end $$;
drop trigger if exists borne_nouvelle on public.borne_commandes;
create trigger borne_nouvelle after insert on public.borne_commandes for each row execute function public._borne_nouvelle();

revoke all on function public._borne_reg(), public._borne_nouvelle() from public, anon, authenticated;
revoke all on function public.borne_etat(), public.borne_commander(text,text,jsonb,numeric), public.hub_etat(text), public.hub_statut(text,uuid,text),
  public.hub_reglages(text,jsonb), public.hub_cle_borne(text), public.hub_push(text,jsonb,boolean), public.hub_historique(text,int) from public;
grant execute on function public.borne_etat(), public.borne_commander(text,text,jsonb,numeric), public.hub_etat(text), public.hub_statut(text,uuid,text),
  public.hub_reglages(text,jsonb), public.hub_cle_borne(text), public.hub_push(text,jsonb,boolean), public.hub_historique(text,int) to anon, authenticated;

-- Photos du burger du mois envoyées depuis le hub (dossier public)
insert into storage.buckets (id, name, public) values ('borne', 'borne', true) on conflict (id) do nothing;
