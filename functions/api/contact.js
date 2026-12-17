// Cloudflare Pages Function : reçoit le formulaire de contact et l'envoie par e-mail via Resend.
// Variables à définir dans Cloudflare (Settings → Environment variables) :
//   RESEND_API_KEY  clé API Resend (secrète)
//   CONTACT_TO      adresse qui reçoit les messages
//   CONTACT_FROM    (facultatif) expéditeur, par défaut « Portfolio <onboarding@resend.dev> »

const json = (corps, status = 200) =>
  new Response(JSON.stringify(corps), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });

const echapper = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const TYPES = ['Menu digital', 'Site vitrine', 'Boutique en ligne', 'Logiciel de gestion', 'Opportunité professionnelle', 'Autre'];

export async function onRequestPost({ request, env }) {
  // même origine uniquement
  const origine = request.headers.get('origin');
  if (origine && new URL(origine).host !== new URL(request.url).host) return json({ erreur: 'Origine refusée' }, 403);

  let d;
  try { d = await request.json(); } catch { return json({ erreur: 'Requête invalide' }, 400); }

  // pièges à robots : champ caché rempli ou formulaire envoyé en moins de 3 secondes
  if (d.site_web || Number(d.duree) < 3000) return json({ ok: true });

  const nom = String(d.nom || '').trim().slice(0, 120);
  const email = String(d.email || '').trim().slice(0, 160);
  const type = TYPES.includes(d.type) ? d.type : 'Autre';
  const message = String(d.message || '').trim().slice(0, 4000);
  if (!nom || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || message.length < 10) {
    return json({ erreur: 'Merci de vérifier votre nom, votre e-mail et votre message' }, 422);
  }
  if (!env.RESEND_API_KEY || !env.CONTACT_TO) return json({ erreur: 'Le formulaire n’est pas encore configuré' }, 503);

  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;color:#14130f">
    <p style="margin:0 0 6px"><strong>Nom :</strong> ${echapper(nom)}</p>
    <p style="margin:0 0 6px"><strong>E-mail :</strong> ${echapper(email)}</p>
    <p style="margin:0 0 16px"><strong>Type de projet :</strong> ${echapper(type)}</p>
    <p style="white-space:pre-wrap;margin:0;padding:14px;background:#f3ecdd;border-radius:8px">${echapper(message)}</p>
  </div>`;

  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: env.CONTACT_FROM || 'Portfolio <onboarding@resend.dev>',
      to: [env.CONTACT_TO],
      reply_to: email,
      subject: `Portfolio — ${type} — ${nom}`,
      html,
      text: `Nom : ${nom}\nE-mail : ${email}\nType : ${type}\n\n${message}`,
    }),
  });
  if (!r.ok) return json({ erreur: 'Le message n’a pas pu être envoyé' }, 502);
  return json({ ok: true });
}

export const onRequest = () => json({ erreur: 'Méthode non autorisée' }, 405);
