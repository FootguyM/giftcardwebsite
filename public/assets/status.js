import { t, initLangSwitch, api, errText, money, fmtDate, esc, copyText, getWalletId, initCurrency, initAccountNav } from './i18n.js';

const box = document.querySelector('#box');
const id = new URLSearchParams(location.search).get('id') || '';
let data = null;
let error = null;

const isUrl = (s) => /^https?:\/\/\S+$/i.test(s);

function render() {
  if (error) {
    box.innerHTML = `<h2 style="font:700 26px var(--sans);letter-spacing:-.02em;margin:0 0 8px">${esc(t('status.title'))}</h2><p class="msg err">${esc(errText(error))}</p>`;
    return;
  }
  if (!data) return;
  const delivered = data.status === 'delivered';
  const canceled = data.status === 'canceled';
  const walletId = data.walletId || getWalletId();
  const walletLink = walletId ? `<p style="margin:20px 0 0"><a class="btn ghost small" href="/wallet?id=${esc(walletId)}">${esc(t('w.toWallet'))}</a></p>` : '';
  const steps = [t('status.received'), t('status.processing'), canceled ? t('status.canceled') : t('status.delivered')];
  const active = delivered || canceled ? 3 : 2;
  const d = data.delivery || {};

  const rows = [
    [data.payout ? 'status.voucherPayout' : 'status.voucher', d.voucher],
    ['status.pin', d.pin],
    ['status.note', d.note],
  ]
    .filter(([, v]) => v)
    .map(([k, v]) => {
      const val = isUrl(v) ? `<a href="${esc(v)}" target="_blank" rel="noopener">${esc(v)}</a>` : esc(v);
      return `<div class="k">${esc(t(k))}</div><div class="v">${val}</div>`;
    })
    .join('');

  box.innerHTML = `
    <p class="kicker">${esc(t(data.payout ? 'status.titlePayout' : 'status.title'))}</p>
    <h2 style="font:700 32px/1.1 var(--sans);letter-spacing:-.02em;margin:0 0 4px">${esc(data.shopName)} · ${esc(money(data.value, data.currency))}</h2>
    <p class="meta" style="margin:0 0 24px">${esc(t('status.redeemedOn', { date: fmtDate(data.createdAt) }))}</p>
    <div class="timeline">
      <div class="bar" style="width:${active === 3 ? 'calc(100% - 28px)' : 'calc(50% - 14px)'}"></div>
      ${steps.map((s, i) => `<div class="pt${i < active ? ' on' : ''}"><span class="dot">${i < active ? '✓' : i + 1}</span>${esc(s)}</div>`).join('')}
    </div>
    ${
      canceled
        ? `<p>${esc(t('status.canceledText'))}</p>`
        : delivered
        ? `<div class="voucher-box">${rows}</div>
           <div class="row" style="justify-content:space-between"><p class="meta" style="margin:0">${esc(t(data.payout ? 'status.deliveredPayout' : 'status.deliveredText'))}</p>
           <button class="btn small ghost" id="cp">${esc(t('copy'))}</button></div>`
        : `<p><span class="status-note">${esc(t('status.pendingNote'))}</span></p><p>${t(data.payout ? 'status.pendingPayout' : 'status.pendingText', { date: esc(fmtDate(data.dueAt)) })}</p>
           <p class="meta">${esc(t('status.bookmark'))}</p>`
    }${walletLink}`;
  const cp = box.querySelector('#cp');
  if (cp) cp.addEventListener('click', () => copyText(d.voucher, cp));
}

async function load() {
  try {
    data = await api(`/api/status?id=${encodeURIComponent(id)}`);
    error = null;
  } catch (e) {
    error = e;
  }
  render();
}

initLangSwitch();
initAccountNav();
api('/api/config')
  .then((c) => {
    document.querySelectorAll('.site-name').forEach((el) => (el.textContent = c.name));
    initCurrency(c.rates);
    render();
  })
  .catch(() => {});
window.addEventListener('langchange', render);
load();
// Solange noch nicht zugestellt: jede Minute neu laden
setInterval(() => {
  if (data && data.status === 'pending' && !document.hidden) load();
}, 60_000);
