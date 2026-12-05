-- Factures et avoirs (page Devis & menus, onglet Factures). 2026-12-05.
-- Règles de la loi : n° qui se suivent sans trou (F-AAAA-NNN pour les factures, A-AAAA-NNN pour les avoirs),
-- donnés seulement à la validation ; une facture validée ne se modifie plus et ne se supprime pas (on fait un avoir).
create table if not exists public.factures (
  id uuid primary key default gen_random_uuid(),
  kind text not null default 'facture' check (kind in ('facture','avoir')),
  num text,                    -- donné à la validation
  statut text not null default 'brouillon' check (statut in ('brouillon','emise','payee')),
  client text,
  jour date,                   -- date de la prestation
  emise_le date,               -- date de la facture
  echeance date,
  montant numeric,             -- total TTC
  reste numeric,               -- reste à payer (TTC - acompte)
  data jsonb not null default '{}'::jsonb,   -- tout le contenu (client, lignes, acompte, mentions)
  dossier_id uuid references public.propositions(id) on delete set null,
  avoir_de uuid references public.factures(id) on delete restrict,
  contact text,
  envoye_le timestamptz,
  payee_le date,
  moyen text,
  cree_par text,
  cree_le timestamptz not null default now(),
  maj timestamptz not null default now()
);
create unique index if not exists factures_num on public.factures(num) where num is not null;
create index if not exists factures_dossier on public.factures(dossier_id);
alter table public.factures enable row level security;

create or replace function public.factures_liste(p_code text) returns json language plpgsql stable security definer set search_path to 'public' as $$
begin
  if not public._ok(p_code) then raise exception 'code invalide' using errcode = '28000'; end if;
  return coalesce((select json_agg(json_build_object('id',id,'kind',kind,'num',num,'statut',statut,'client',client,'jour',jour,'emise_le',emise_le,
      'echeance',echeance,'montant',montant,'reste',reste,'dossier_id',dossier_id,'avoir_de',avoir_de,'envoye_le',envoye_le,'payee_le',payee_le,'moyen',moyen,'maj',maj)
      order by coalesce(emise_le, cree_le::date) desc, num desc nulls first)
    from (select * from factures order by cree_le desc limit 500) x), '[]'::json);
end $$;

create or replace function public.facture_lire(p_code text, p_id uuid) returns json language plpgsql stable security definer set search_path to 'public' as $$
begin
  if not public._ok(p_code) then raise exception 'code invalide' using errcode = '28000'; end if;
  return (select row_to_json(f) from factures f where id = p_id);
end $$;

-- Créer (p_id null) ou mettre à jour un BROUILLON. Renvoie {id}.
create or replace function public.facture_enregistrer(p_code text, p_id uuid, p_champs jsonb) returns json language plpgsql security definer set search_path to 'public' as $$
declare v_id uuid := p_id; v_st text;
begin
  if not public._ok(p_code) then raise exception 'code invalide' using errcode = '28000'; end if;
  select statut into v_st from factures where id = v_id;
  if v_st is not null and v_st <> 'brouillon' then raise exception 'facture deja validee' using errcode = 'P0001'; end if;
  if v_st is null then
    insert into factures(id, kind, client, jour, echeance, montant, reste, data, dossier_id, avoir_de, cree_par)
    values (coalesce(v_id, gen_random_uuid()), coalesce(nullif(p_champs->>'kind',''),'facture'), p_champs->>'client', nullif(p_champs->>'jour','')::date,
      nullif(p_champs->>'echeance','')::date, nullif(p_champs->>'montant','')::numeric, nullif(p_champs->>'reste','')::numeric,
      coalesce(p_champs->'data','{}'::jsonb), (select id from propositions where id = nullif(p_champs->>'dossier_id','')::uuid),
      (select id from factures where id = nullif(p_champs->>'avoir_de','')::uuid and statut <> 'brouillon'), p_champs->>'par')
    returning id into v_id;
  else
    update factures set client = p_champs->>'client', jour = nullif(p_champs->>'jour','')::date, echeance = nullif(p_champs->>'echeance','')::date,
      montant = nullif(p_champs->>'montant','')::numeric, reste = nullif(p_champs->>'reste','')::numeric,
      data = coalesce(p_champs->'data', data), maj = now()
    where id = v_id;
  end if;
  return json_build_object('id', v_id);
end $$;

-- Valider : donne le n° suivant de la série (sans trou), la date du jour, et verrouille. Renvoie la facture.
create or replace function public.facture_valider(p_code text, p_id uuid, p_champs jsonb) returns json language plpgsql security definer set search_path to 'public' as $$
declare v_kind text; v_st text; v_pre text; v_an text := to_char(now() at time zone 'Europe/Paris','YYYY'); v_num text; v_jour date := (now() at time zone 'Europe/Paris')::date;
begin
  if not public._ok(p_code) then raise exception 'code invalide' using errcode = '28000'; end if;
  perform public.facture_enregistrer(p_code, p_id, p_champs);
  perform pg_advisory_xact_lock(hashtext('factures_numero'));
  select kind, statut into v_kind, v_st from factures where id = p_id for update;
  if v_st <> 'brouillon' then raise exception 'facture deja validee' using errcode = 'P0001'; end if;
  v_pre := case when v_kind = 'avoir' then 'A' else 'F' end;
  select v_pre||'-'||v_an||'-'||lpad((coalesce(max(split_part(num,'-',3)::int),0)+1)::text,3,'0') into v_num
    from factures where num ~ ('^'||v_pre||'-'||v_an||'-\d+$');
  update factures set num = v_num, statut = 'emise', emise_le = v_jour,
    echeance = coalesce(echeance, v_jour + coalesce(nullif(data->>'delai','')::int, 0)), maj = now()
  where id = p_id;
  return (select row_to_json(f) from factures f where id = p_id);
end $$;

-- Suivi d'une facture validée : 'envoye' (avec l'adresse), 'payee' (date + moyen), 'impayee' (annule « payée »)
create or replace function public.facture_suivi(p_code text, p_id uuid, p_action text, p_contact text default null, p_moyen text default null, p_date date default null)
returns void language plpgsql security definer set search_path to 'public' as $$
begin
  if not public._ok(p_code) then raise exception 'code invalide' using errcode = '28000'; end if;
  if p_action = 'envoye' then update factures set envoye_le = now(), contact = coalesce(nullif(p_contact,''), contact), maj = now() where id = p_id and statut <> 'brouillon';
  elsif p_action = 'payee' then update factures set statut = 'payee', payee_le = coalesce(p_date, (now() at time zone 'Europe/Paris')::date), moyen = p_moyen, maj = now() where id = p_id and statut <> 'brouillon';
  elsif p_action = 'impayee' then update factures set statut = 'emise', payee_le = null, moyen = null, maj = now() where id = p_id and statut = 'payee';
  end if;
end $$;

-- Seuls les brouillons se suppriment
create or replace function public.facture_supprimer(p_code text, p_id uuid) returns void language plpgsql security definer set search_path to 'public' as $$
begin
  if not public._ok(p_code) then raise exception 'code invalide' using errcode = '28000'; end if;
  if exists (select 1 from factures where id = p_id and statut <> 'brouillon') then raise exception 'facture validee : faire un avoir' using errcode = 'P0001'; end if;
  delete from factures where id = p_id;
end $$;

-- Coordonnées bancaires imprimées sur les factures (jamais dans le code de l'appli)
create or replace function public.facture_reglages(p_code text, p_iban text default null, p_bic text default null, p_banque text default null) returns json language plpgsql security definer set search_path to 'public' as $$
begin
  if not public._ok(p_code) then raise exception 'code invalide' using errcode = '28000'; end if;
  if p_iban is not null then
    delete from config where cle in ('facture_iban','facture_bic','facture_banque');
    insert into config(cle, valeur) values ('facture_iban', trim(p_iban)), ('facture_bic', trim(coalesce(p_bic,''))), ('facture_banque', trim(coalesce(p_banque,'')));
  end if;
  return json_build_object('iban', (select valeur from config where cle = 'facture_iban' limit 1),
    'bic', (select valeur from config where cle = 'facture_bic' limit 1), 'banque', (select valeur from config where cle = 'facture_banque' limit 1));
end $$;

revoke all on function public.factures_liste(text), public.facture_lire(text,uuid), public.facture_enregistrer(text,uuid,jsonb),
  public.facture_valider(text,uuid,jsonb), public.facture_suivi(text,uuid,text,text,text,date), public.facture_supprimer(text,uuid),
  public.facture_reglages(text,text,text,text) from public, authenticated;
grant execute on function public.factures_liste(text), public.facture_lire(text,uuid), public.facture_enregistrer(text,uuid,jsonb),
  public.facture_valider(text,uuid,jsonb), public.facture_suivi(text,uuid,text,text,text,date), public.facture_supprimer(text,uuid),
  public.facture_reglages(text,text,text,text) to anon;
