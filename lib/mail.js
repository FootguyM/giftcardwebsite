// Optionaler E-Mail-Versand über Resend (https://resend.com).
// Nur aktiv, wenn RESEND_API_KEY und MAIL_FROM gesetzt sind. Sonst passiert nichts –
// der Status-Link funktioniert trotzdem.
import { SITE } from './config.js';

const esc = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

function money(value, currency, lang) {
  return new Intl.NumberFormat(lang === 'de' ? 'de-DE' : 'en-GB', { style: 'currency', currency }).format(value);
}
function date(ts, lang) {
  return new Intl.DateTimeFormat(lang === 'de' ? 'de-DE' : 'en-GB', { dateStyle: 'long' }).format(new Date(ts));
}

async function sendMail(to, subject, body) {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.MAIL_FROM;
  if (!key || !from || !to) return false;
  const html = `<div style="font-family:system-ui,sans-serif;max-width:520px;margin:auto;padding:24px;color:#1f1a17">${body}<p style="color:#8a7f76;font-size:13px;margin-top:32px">${esc(SITE.name)}</p></div>`;
  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from, to: [to], subject, html }),
    });
    if (!r.ok) console.error('Resend', r.status, await r.text());
    return r.ok;
  } catch (e) {
    console.error('Resend', e);
    return false;
  }
}

export function mailRedeemed(red, url) {
  const de = red.lang === 'de';
  const v = money(red.value, red.currency, red.lang);
  const subject = de ? `Dein ${red.shopName}-Gutschein ist unterwegs` : `Your ${red.shopName} voucher is on its way`;
  const body = de
    ? `<h2>Danke, ${esc(red.name)}!</h2><p>Du hast deinen Gutschein über <b>${esc(v)}</b> für <b>${esc(red.shopName)}</b> eingelöst.</p><p>Er kommt spätestens am <b>${esc(date(red.dueAt, 'de'))}</b>. Den Stand siehst du jederzeit hier:</p><p><a href="${esc(url)}">${esc(url)}</a></p>`
    : `<h2>Thanks, ${esc(red.name)}!</h2><p>You redeemed your <b>${esc(v)}</b> voucher for <b>${esc(red.shopName)}</b>.</p><p>It will arrive by <b>${esc(date(red.dueAt, 'en'))}</b> at the latest. Track it any time here:</p><p><a href="${esc(url)}">${esc(url)}</a></p>`;
  return sendMail(red.email, subject, body);
}

export function mailDelivered(red, url) {
  const de = red.lang === 'de';
  const d = red.delivery || {};
  const rows = [
    [de ? 'Gutscheincode' : 'Voucher code', d.voucher],
    ['PIN', d.pin],
    [de ? 'Hinweis' : 'Note', d.note],
  ]
    .filter(([, v]) => v)
    .map(([k, v]) => `<p><span style="color:#8a7f76">${esc(k)}</span><br><b style="font-size:18px">${esc(v)}</b></p>`)
    .join('');
  const subject = de ? `Dein ${red.shopName}-Gutschein ist da` : `Your ${red.shopName} voucher has arrived`;
  const body = de
    ? `<h2>Dein Gutschein ist da!</h2><p>${esc(red.shopName)} · ${esc(money(red.value, red.currency, 'de'))}</p>${rows}<p><a href="${esc(url)}">${esc(url)}</a></p>`
    : `<h2>Your voucher has arrived!</h2><p>${esc(red.shopName)} · ${esc(money(red.value, red.currency, 'en'))}</p>${rows}<p><a href="${esc(url)}">${esc(url)}</a></p>`;
  return sendMail(red.email, subject, body);
}
