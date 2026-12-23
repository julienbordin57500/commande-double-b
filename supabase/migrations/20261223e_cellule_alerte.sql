-- Alerte téléphone pour la cellule de refroidissement (23/12/2026, demande de Julien) :
-- un produit entré et pas encore noté sorti → une notification à 1 h 45, puis une dernière à 2 h 15.
-- La tâche « rappels-telephone » passe toutes les 5 minutes ; push_envois évite tout doublon (une clé par produit et par alerte).
create or replace function public._push_cellule()
returns table(cle text, endpoint text, p256dh text, auth text, titre text, texte text, url text)
language sql stable security definer set search_path to 'public' as $f$
  select 'cell-'||case when c.mins >= 135 then 'retard' else 'bientot' end||'-'||c.id, a.endpoint, a.p256dh, a.auth,
    case when c.mins >= 135 then '❄️ Toujours en cellule' else '❄️ Cellule : pense à la sortie' end,
    c.nom||' : en cellule depuis '||(c.mins / 60)||' h '||lpad((c.mins % 60)::text, 2, '0')
      ||case when c.mins >= 135 then '. Déjà sorti ? Note la vraie heure de sortie.' else '. À sortir avant 2 h, et à noter.' end,
    'hygiene.html#t=cell'
  from (select r.id, left(coalesce(n.produit, r.produit), 80) as nom, floor(extract(epoch from now() - r.debut) / 60)::int as mins
        from hyg_refroid r
        left join lateral (select x.produit from hyg_refroid_noms x where x.refroid = r.id order by x.id desc limit 1) n on true
        where r.fin is null and r.debut between now() - interval '4 hours' and now() - interval '105 minutes') c
  cross join push_abos a where a.hygiene
$f$;
revoke all on function public._push_cellule() from public, anon, authenticated;

-- push_a_envoyer : une ligne en plus, juste avant le tri des notifications déjà parties
do $m$
declare d text; repere text := '  delete from _pe p using push_envois s where';
begin
  select pg_get_functiondef('public.push_a_envoyer()'::regprocedure) into d;
  if position('_push_cellule' in d) > 0 then return; end if;
  if (length(d) - length(replace(d, repere, ''))) / length(repere) <> 1 then raise exception 'repère introuvable'; end if;
  execute replace(d, repere, E'  -- Cellule de refroidissement : 1 h 45 puis 2 h 15 (voir _push_cellule)\n  insert into _pe select * from public._push_cellule();\n'||repere);
end $m$;
