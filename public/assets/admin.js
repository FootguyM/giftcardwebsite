import { t, apply, initLangSwitch, api, errText, money, cents, fmtDate, esc, copyText } from './i18n.js';

const $ = (s) => document.querySelector(s);
let key = '';
let codes = [];
let reds = [];
let wallets = [];
let lastNew = [];

// ---- Schlüssel: aus dem Admin-Link (#key=...) oder aus der Sitzung ----
function readKey() {
  const m = location.hash.match(/key=([^&]+)/);
  if (m) {
    const k = decodeURIComponent(m[1]);
    history.replaceState(null, '', location.pathname); // Schlüssel aus der Adresszeile entfernen
    return k;
  }
  try { return sessionStorage.getItem('adminKey') || ''; } catch { return ''; }
}
function saveKey(k) {
  key = k;
  try { k ? sessionStorage.setItem('adminKey', k) : sessionStorage.removeItem('adminKey'); } catch {}
}

async function login(k) {
  saveKey(k);
  try {
    await loadAll();
    $('#login').hidden = true;
    $('#dash').hidden = false;
    $('#logout').hidden = false;
    $('#copyAdmin').hidden = false;
  } catch (e) {
    saveKey('');
    $('#login').hidden = false;
    $('#dash').hidden = true;
    $('#loginErr').textContent = errText(e);
  }
}

async function loadAll() {
  const [c, r, w] = await Promise.all([
    api('/api/admin/codes', { key }),
    api('/api/admin/redemptions', { key }),
    api('/api/admin/wallets', { key }),
  ]);
  codes = c.codes;
  reds = r.redemptions;
  wallets = w.wallets;
  render();
}

// ---- Rendering ----
function render() {
  renderStats();
  renderReds();
  renderCodes();
  renderWallets();
  if (lastNew.length) $('#newCount').textContent = t('admin.newCodes', { n: lastNew.length });
}

function renderStats() {
  const now = Date.now();
  const pending = reds.filter((r) => r.status === 'pending');
  const overdue = pending.filter((r) => r.dueAt < now).length;
  const open = wallets.reduce((a, w) => a + w.balance, 0);
  $('#stats').textContent = t('admin.stats', {
    pending: pending.length,
    overdue,
    done: reds.filter((r) => r.status === 'delivered').length,
    balance: cents(open),
  });
}

function renderReds() {
  const now = Date.now();
  const sorted = [...reds].sort((a, b) => {
    if (a.status !== b.status) return a.status === 'pending' ? -1 : b.status === 'pending' ? 1 : 0;
    return a.status === 'pending' ? a.dueAt - b.dueAt : b.createdAt - a.createdAt;
  });
  if (!sorted.length) {
    $('#reds').innerHTML = `<div class="panel empty">${esc(t('admin.empty'))}</div>`;
    return;
  }
  $('#reds').innerHTML = sorted
    .map((r) => {
      const overdue = r.status === 'pending' && r.dueAt < now;
      const pill = r.status === 'delivered'
        ? `<span class="pill delivered">${esc(t('status.delivered'))}</span>`
        : r.status === 'canceled'
          ? `<span class="pill canceled">${esc(t('status.canceled'))}</span>`
        : overdue
          ? `<span class="pill overdue">${esc(t('admin.overdue'))}</span>`
          : `<span class="pill pending">${esc(t('admin.pending'))}</span>`;
      const dt = (ts) => fmtDate(ts, { dateStyle: 'medium', timeStyle: 'short' });
      const when = r.status === 'delivered'
        ? t('admin.deliveredOn', { date: dt(r.delivery.deliveredAt) })
        : r.status === 'canceled'
          ? t('admin.canceledOn', { date: dt(r.canceledAt) })
          : t('admin.dueOn', { date: dt(r.dueAt) });
      const body = r.status === 'canceled'
        ? ''
        : r.status === 'delivered'
        ? `<div class="delivered-info"><span><b>${esc(r.delivery.voucher)}</b>${r.delivery.pin ? ` · PIN ${esc(r.delivery.pin)}` : ''}${r.delivery.note ? ` · ${esc(r.delivery.note)}` : ''}</span>
             <button class="linkbtn" data-undo="${r.id}">${esc(t('admin.undo'))}</button></div>`
        : `<form data-deliver="${r.id}">
             <input name="voucher" required placeholder="${esc(t(r.payout ? 'admin.voucherPayout' : 'admin.voucher'))}">
             <input name="pin" placeholder="${esc(t('admin.pin'))}">
             <input name="note" placeholder="${esc(t('admin.dNote'))}">
             <button class="btn small accent" type="submit">${esc(t('admin.send'))}</button>
           </form>
           <div style="margin-top:8px;text-align:right"><button class="linkbtn" data-cancel="${r.id}" data-value="${esc(money(r.value, r.currency))}">${esc(t('admin.cancel'))}</button></div>`;
      return `<div class="red${overdue ? ' overdue' : ''}">
        <div class="red-head">
          <div>
            <div class="red-title">${esc(r.shopName)} · ${esc(money(r.value, r.currency))}</div>
            ${r.payoutTo ? `<div class="payout-to">${esc(t(`po.${r.payout}.to`))}: <b>${esc(r.payoutTo)}</b> <button class="linkbtn" type="button" data-copyto="${esc(r.payoutTo)}">${esc(t('copy'))}</button></div>` : ''}
            <div class="red-sub">${r.name ? `${esc(r.name)} · ` : ''}<a href="mailto:${esc(r.email)}">${esc(r.email)}</a> · ${esc(r.lang.toUpperCase())}${r.walletId ? ` · ${esc(t('admin.wallet'))} <a class="code" href="/wallet?id=${r.walletId}&view=1#key=${encodeURIComponent(key)}" target="_blank" rel="noopener">${r.walletId.slice(0, 8)}</a>` : r.code ? ` · <span class="code">${esc(r.code)}</span>` : ''}</div>
            <div class="red-sub">${esc(when)} · <a href="/status?id=${r.id}" target="_blank">${esc(t('admin.statusPage'))}</a></div>
          </div>
          ${pill}
        </div>
        ${body}
      </div>`;
    })
    .join('');
}

function renderCodes() {
  const f = $('#filter').value;
  const list = codes.filter((c) => !f || c.status === f);
  if (!list.length) {
    $('#codes').innerHTML = `<tr><td colspan="6" class="empty">${esc(t('admin.empty'))}</td></tr>`;
    return;
  }
  $('#codes').innerHTML = list
    .map(
      (c) => `<tr>
        <td class="code">${esc(c.code)}</td>
        <td>${esc(money(c.value, c.currency))}</td>
        <td><span class="pill ${c.status}">${esc(t(`admin.${c.status}`))}</span></td>
        <td>${esc(c.note || '')}</td>
        <td style="white-space:nowrap">${esc(fmtDate(c.createdAt, { dateStyle: 'short' }))}</td>
        <td style="white-space:nowrap;text-align:right">
          <button class="btn small ghost" data-copy="${esc(c.code)}">${esc(t('admin.copyCode'))}</button>
          ${c.status === 'open'
            ? `<button class="btn small ghost" data-copylink="${esc(c.code)}">${esc(t('admin.copyRedeemLink'))}</button>
               <button class="btn small ghost" data-revoke="${esc(c.code)}">${esc(t('admin.revoke'))}</button>`
            : ''}
        </td>
      </tr>`,
    )
    .join('');
}

function renderWallets() {
  const waiting = wallets.filter((w) => !w.verified).length;
  $('#reviewCount').hidden = !waiting;
  $('#reviewCount').textContent = waiting;
  if (!wallets.length) {
    $('#wallets').innerHTML = `<tr><td colspan="5" class="empty">${esc(t('admin.empty'))}</td></tr>`;
    return;
  }
  $('#wallets').innerHTML = [...wallets]
    // Konten, die auf Prüfung warten, zuerst
    .sort((a, b) => (a.verified - b.verified) || (b.balance - a.balance))
    .map(
      (w) => `<tr>
        <td class="code">${esc(w.id.slice(0, 8))}…${w.verified ? '' : `<br><span class="pill pending">${esc(t('admin.review'))}</span>`}</td>
        <td>${w.owner ? `${esc(w.owner.name)}<br><a href="mailto:${esc(w.owner.email)}" class="meta">${esc(w.owner.email)}</a>` : `<span class="meta">${esc(t('admin.noOwner'))}</span>`}</td>
        <td><b>${esc(cents(w.balance))}</b></td>
        <td style="white-space:nowrap">${esc(fmtDate(w.createdAt, { dateStyle: 'short' }))}</td>
        <td style="text-align:right;white-space:nowrap">
          ${w.verified
            ? `<button class="btn small ghost" data-verify="${w.id}" data-v="0">${esc(t('admin.unverify'))}</button>`
            : `<button class="btn small accent" data-verify="${w.id}" data-v="1">${esc(t('admin.verify'))}</button>`}
          ${w.owner ? `<button class="btn small ghost" data-reset="${w.owner.id}" data-email="${esc(w.owner.email)}">${esc(t('admin.resetPw'))}</button>` : ''}
          <a class="btn small ghost" href="/wallet?id=${w.id}&view=1#key=${encodeURIComponent(key)}" target="_blank" rel="noopener">${esc(t('admin.openWallet'))}</a>
        </td>
      </tr>`,
    )
    .join('');
}

$('#wallets').addEventListener('click', async (e) => {
  const v = e.target.closest('[data-verify]');
  if (v) {
    const verified = v.dataset.v === '1';
    if (!verified && !confirm(t('admin.unverifyConfirm'))) return;
    v.disabled = true;
    try {
      await api('/api/admin/wallets', { method: 'POST', key, body: { action: 'verify', walletId: v.dataset.verify, verified } });
      const w = wallets.find((x) => x.id === v.dataset.verify);
      if (w) w.verified = verified;
      renderWallets();
    } catch (err) {
      v.disabled = false;
      alert(errText(err));
    }
    return;
  }
  const b = e.target.closest('[data-reset]');
  if (!b) return;
  if (!confirm(t('admin.resetConfirm', { email: b.dataset.email }))) return;
  try {
    const r = await api('/api/admin/wallets', { method: 'POST', key, body: { action: 'resetPassword', userId: b.dataset.reset } });
    alert(t('admin.resetDone', { email: r.email, password: r.password }));
  } catch (err) {
    alert(errText(err));
  }
});

// ---- Events ----

$('#logout').addEventListener('click', () => {
  saveKey('');
  location.reload();
});

$('#copyAdmin').addEventListener('click', (e) => copyText(`${location.origin}/admin#key=${encodeURIComponent(key)}`, e.target));

document.querySelectorAll('.tabs button').forEach((b) =>
  b.addEventListener('click', () => {
    document.querySelectorAll('.tabs button').forEach((x) => x.classList.toggle('active', x === b));
    ['reds', 'codes', 'wallets'].forEach((n) => ($(`#tab-${n}`).hidden = b.dataset.tab !== n));
  }),
);

$('#gen').addEventListener('submit', async (e) => {
  e.preventDefault();
  $('#genErr').textContent = '';
  const btn = e.target.querySelector('button[type=submit]');
  btn.disabled = true;
  try {
    const r = await api('/api/admin/codes', {
      method: 'POST',
      key,
      body: { action: 'generate', count: $('#gCount').value, value: $('#gValue').value, note: $('#gNote').value },
    });
    lastNew = r.codes;
    $('#newList').value = lastNew.map((c) => `${c.code}  ${location.origin}/?code=${c.code}`).join('\n');
    $('#newcodes').hidden = false;
    codes = [...r.codes, ...codes];
    render();
  } catch (err) {
    $('#genErr').textContent = err.code === 'count' || err.code === 'value' ? '1–200 / 1–10000 €' : errText(err);
  } finally {
    btn.disabled = false;
  }
});

$('#copyNew').addEventListener('click', (e) => copyText($('#newList').value, e.target));
$('#filter').addEventListener('change', renderCodes);

$('#codes').addEventListener('click', async (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.dataset.copy) return copyText(b.dataset.copy, b);
  if (b.dataset.copylink) return copyText(`${location.origin}/?code=${b.dataset.copylink}`, b);
  if (b.dataset.revoke) {
    if (!confirm(t('admin.revokeConfirm', { code: b.dataset.revoke }))) return;
    try {
      const r = await api('/api/admin/codes', { method: 'POST', key, body: { action: 'revoke', code: b.dataset.revoke } });
      codes = codes.map((c) => (c.code === r.code.code ? r.code : c));
      render();
    } catch (err) {
      alert(errText(err));
      loadAll().catch(() => {});
    }
  }
});

$('#reds').addEventListener('submit', async (e) => {
  const form = e.target.closest('form[data-deliver]');
  if (!form) return;
  e.preventDefault();
  const btn = form.querySelector('button');
  btn.disabled = true;
  try {
    const fd = new FormData(form);
    const r = await api('/api/admin/redemptions', {
      method: 'POST',
      key,
      body: { action: 'deliver', id: form.dataset.deliver, voucher: fd.get('voucher'), pin: fd.get('pin'), note: fd.get('note') },
    });
    reds = reds.map((x) => (x.id === r.redemption.id ? r.redemption : x));
    render();
  } catch (err) {
    alert(errText(err));
    btn.disabled = false;
  }
});

$('#reds').addEventListener('click', async (e) => {
  const cp = e.target.closest('[data-copyto]');
  if (cp) return copyText(cp.dataset.copyto, cp);
  const b = e.target.closest('[data-undo],[data-cancel]');
  if (!b) return;
  const action = b.dataset.cancel ? 'cancel' : 'undo';
  if (action === 'cancel' && !confirm(t('admin.cancelConfirm', { value: b.dataset.value }))) return;
  try {
    const r = await api('/api/admin/redemptions', { method: 'POST', key, body: { action, id: b.dataset.cancel || b.dataset.undo } });
    if (action === 'cancel') return loadAll();
    reds = reds.map((x) => (x.id === r.redemption.id ? r.redemption : x));
    render();
  } catch (err) {
    alert(errText(err));
  }
});

$('#csv').addEventListener('click', () => {
  const rows = [['code', 'value', 'currency', 'status', 'note', 'created', 'redeem_link']].concat(
    codes.map((c) => [c.code, c.value, c.currency, c.status, c.note || '', new Date(c.createdAt).toISOString(), `${location.origin}/?code=${c.code}`]),
  );
  const csv = rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(';')).join('\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob(['﻿' + csv], { type: 'text/csv;charset=utf-8' }));
  a.download = `codes-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
});

window.addEventListener('langchange', render);

// ---- Handy: Tabellen als Karten, jede Zelle bekommt ihre Spaltenüberschrift ----
function labelCells() {
  document.querySelectorAll('.tablewrap table').forEach((tb) => {
    const heads = [...tb.querySelectorAll('thead th')].map((th) => th.textContent.trim());
    tb.querySelectorAll('tbody tr').forEach((tr) => {
      const cells = [...tr.children];
      if (cells.length !== heads.length) return;
      cells.forEach((td, i) => {
        if (td.dataset.l !== heads[i]) td.dataset.l = heads[i] || '';
      });
    });
  });
}
new MutationObserver(labelCells).observe(document.body, { childList: true, subtree: true });

// ---- Start ----
initLangSwitch();
api('/api/config')
  .then((c) => document.querySelectorAll('.site-name').forEach((el) => (el.textContent = c.name)))
  .catch(() => {});
const k = readKey();
if (k) login(k);
else {
  $('#login').hidden = false;
  apply();
}
