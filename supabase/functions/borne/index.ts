// Borne de commande (Double B) : fonction appelée
//  - par la base à chaque nouvelle commande (en-tête x-cle = secrets.cron) : notification aux téléphones du hub (table borne_push) ;
//  - par le hub (code d'équipe) pour envoyer la photo du burger du mois dans le dossier public `borne`.
import webpush from "npm:web-push@3.6.7";
import { createClient } from "npm:@supabase/supabase-js@2.45.4";

const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const CORS = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "content-type, apikey, authorization, x-cle", "Access-Control-Allow-Methods": "POST, OPTIONS" };
let cles: Record<string, string> | null = null;
async function secrets() {
  if (!cles) {
    const { data, error } = await sb.from("secrets").select("cle,valeur").in("cle", ["cron", "vapid_public", "vapid_prive"]);
    if (error) throw error;
    cles = Object.fromEntries((data || []).map((r: any) => [r.cle, r.valeur]));
    webpush.setVapidDetails("https://julienbordin57500.github.io/commande-double-b/", cles.vapid_public, cles.vapid_prive);
  }
  return cles;
}
const eur = (n: number) => (Math.round(n * 100) / 100).toFixed(2).replace(".", ",") + " €";

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: CORS });
  const j = (o: unknown, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { ...CORS, "Content-Type": "application/json" } });
  try {
    const c = await secrets();
    const body = await req.json().catch(() => ({}));

    if (body.action === "photo") {
      const { error: e1 } = await sb.rpc("hub_cle_borne", { p_code: String(body.code || "") });
      if (e1) return j({ ok: false }, 403);
      const b64 = String(body.data || "").replace(/^data:image\/\w+;base64,/, "");
      const bin = Uint8Array.from(atob(b64), (ch) => ch.charCodeAt(0));
      if (bin.length < 1000 || bin.length > 3_000_000) return j({ ok: false, raison: "taille" }, 400);
      const nom = `mois-${Date.now()}.jpg`;
      const { error } = await sb.storage.from("borne").upload(nom, bin, { contentType: "image/jpeg", upsert: false });
      if (error) throw error;
      return j({ ok: true, url: sb.storage.from("borne").getPublicUrl(nom).data.publicUrl });
    }

    if (req.headers.get("x-cle") !== c.cron) return j({ ok: false }, 401);
    if (body.action === "push") {
      const { data: cmd } = await sb.from("borne_commandes").select("num,prenom,lignes,total").eq("id", String(body.id)).maybeSingle();
      if (!cmd) return j({ ok: false, raison: "inconnue" }, 404);
      const n = (cmd.lignes || []).reduce((s: number, l: any) => s + (+l.q || 1), 0);
      const msg = { titre: `Commande n° ${cmd.num} : ${cmd.prenom}`, texte: `${n} article${n > 1 ? "s" : ""} · ${eur(+cmd.total)}`, cle: "borne-" + cmd.num, url: "./" };
      const { data: abos } = await sb.from("borne_push").select("endpoint,p256dh,auth");
      const res = await Promise.all((abos || []).map(async (a: any) => {
        try {
          await webpush.sendNotification({ endpoint: a.endpoint, keys: { p256dh: a.p256dh, auth: a.auth } }, JSON.stringify(msg), { TTL: 1800, urgency: "high" });
          return "ok";
        } catch (e: any) {
          const s = e?.statusCode;
          if (s === 404 || s === 410) { await sb.from("borne_push").delete().eq("endpoint", a.endpoint); return "oublie"; }
          return "erreur " + (s || e?.message);
        }
      }));
      return j({ ok: true, res });
    }
    return j({ ok: false }, 400);
  } catch (e: any) {
    return j({ ok: false, err: String(e?.message || e) }, 500);
  }
});
