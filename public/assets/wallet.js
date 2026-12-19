import {
  t, apply, initLangSwitch, setGlobals, getLang, api, errText, money, cents, fmtDate, copyText, esc,
  getWalletId, setWalletId, shopTile, approxText, initCurrency, getDisplayCur, initAccountNav, logout,
} from './i18n.js';

const REGION_GUESS = { DE: 'de', AT: 'at', CH: 'ch', US: 'us', GB: 'uk', FR: 'fr', ES: 'es', IT: 'it', NL: 'nl', PL: 'pl', TR: 'tr' };

const $ = (s) => document.querySelector(s);
const params = new URLSearchParams(location.search);
const viewMode = Boolean(params.get('view'));
// Admin-Ansicht: Schlüssel kommt im Hash mit (#key=...), wird nie an den Server-Log geschickt
const adminKey = viewMode ? decodeURIComponent((location.hash.match(/key=([^&]+)/) || [])[1] || '') : '';
let id = params.get('id') || getWalletId();
const state = { config: null, wallet: null, shop: null, amount: 0, cat: '', region: '', user: null };

// ---------- Laden & Anzeigen ----------
async function load() {
  state.wallet = await api(`/api/wallet?id=${encodeURIComponent(id)}`, { key: adminKey || undefined });
  if (!viewMode) setWalletId(id); // Admin-Ansicht merkt sich das Konto nicht
  render();
}

function minCents() {
  return (state.wallet?.minAmount ?? 5) * 100;
}

// Neue Konten: erst nach manueller Freigabe auszahlen
const inReview = () => state.wallet?.verified === false;
const canRedeem = () => !inReview() && state.wallet && state.wallet.balance >= minCents();

function render() {
  const w = state.wallet;
  if (!w) return;
  $('#balance').textContent = cents(w.balance, w.currency, { approx: false });
  $('#balanceApprox').textContent = approxText(w.balance / 100);
  const showNote = getDisplayCur() !== 'EUR' && state.config?.ratesDate;
  $('#curNote').hidden = !showNote;
  if (showNote) $('#curNote').textContent = t('cur.note', { date: fmtDate(state.config.ratesDate) });
  updateAmountApprox();
  $('#walletUrl').value = `${location.origin}/wallet?id=${w.id}`;
  setGlobals({ min: money(w.minAmount, w.currency) });

  const tooLow = w.balance < minCents();
  const review = inReview();
  $('#review').hidden = !review;
  $('#reviewPill').hidden = !review;
  $('#r-empty').hidden = !tooLow || review;
  $('#r-emptyText').textContent = w.balance <= 0 ? t('w.empty') : t('w.tooLow');
  const steps = ['r1', 'r2', 'r3'];
  if (review) {
    [...steps, 'r4'].forEach((x) => ($(`#${x}`).hidden = true));
  } else if (tooLow) {
    steps.forEach((x) => ($(`#${x}`).hidden = true));
  } else if ([...steps, 'r4'].every((x) => $(`#${x}`).hidden)) {
    go(1);
  }

  renderShops();
  renderChips();
  renderSummary();
  renderHistory();
}

function renderFilters() {
  const c = state.config;
  if (!c) return;
  const few = c.shops.length <= 12;
  $('#search').closest('.filters').hidden = few;
  $('#cats').hidden = few;
  $('#shops').classList.toggle('all', few);
  const regions = c.regions || [];
  $('#region').innerHTML =
    `<option value="">${esc(t('f.allRegions'))}</option>` +
    regions.map((r) => `<option value="${r}"${r === state.region ? ' selected' : ''}>${esc(t(`reg.${r}`))}</option>`).join('');
  const cats = [...new Set(c.shops.map((s) => s.cat))];
  $('#cats').innerHTML = ['', ...cats]
    .map((k) => `<button type="button" class="chip${k === state.cat ? ' on' : ''}" data-cat="${k}">${esc(k ? t(`cat.${k}`) : t('f.allCats'))}</button>`)
    .join('');
}

function renderShops() {
  if (!state.config) return;
  const q = $('#search').value.trim().toLowerCase();
  const few = state.config.shops.length <= 12;
  const list = state.config.shops.filter((s) => {
    const regs = s.regions || ['global'];
    if (!few && state.region && !regs.includes(state.region) && !regs.includes('global')) return false;
    if (state.cat && s.cat !== state.cat) return false;
    return !q || s.name.toLowerCase().includes(q) || t(`cat.${s.cat}`).toLowerCase().includes(q);
  });
  // Shops speziell für das gewählte Land zuerst, dann weltweite
  if (!few && state.region) list.sort((a, b) => (a.regions || []).includes('global') - (b.regions || []).includes('global'));
  $('#shops').innerHTML = list.map((s) => shopTile(s, state.shop?.id === s.id)).join('');
  $('#noShops').hidden = list.length > 0;
}

function renderChips() {
  const w = state.wallet;
  const opts = [10, 25, 50, 100].map((v) => v * 100).filter((c) => c >= minCents() && c < w.balance);
  $('#chips').innerHTML =
    opts.map((c) => `<button type="button" class="chip" data-c="${c}">${esc(cents(c, w.currency, { approx: false }))}</button>`).join('') +
    `<button type="button" class="chip" data-c="${w.balance}">${esc(t('w.all'))} · ${esc(cents(w.balance, w.currency, { approx: false }))}</button>`;
  $('#minHint').textContent = t('w.minHint');
}

function renderSummary() {
  if (state.shop) $('#shopSel').textContent = state.shop.name;
  if (state.shop && state.amount)
    $('#summary').textContent = t('w.summary', { value: cents(state.amount, state.wallet.currency), shop: state.shop.name });
}

function renderHistory() {
  const w = state.wallet;
  if (!w.events.length) {
    $('#history').innerHTML = `<li class="empty">${esc(t('w.noHistory'))}</li>`;
    return;
  }
  $('#history').innerHTML = w.events
    .map((e) => {
      const r = e.redemptionId ? w.redemptions[e.redemptionId] : null;
      let title, sign, extra = '';
      if (e.type === 'topup') {
        title = t('w.evTopup');
        sign = '+';
        extra = `<span class="mono-sm">${esc(e.code)}</span>`;
      } else if (e.type === 'transfer') {
        title = t('w.evTransfer');
        sign = '+';
      } else if (e.type === 'transferOut') {
        title = t('w.evTransferOut');
        sign = '−';
      } else if (e.type === 'refund') {
        title = t('w.evRefund', { shop: e.shopName });
        sign = '+';
      } else {
        title = t('w.evRedeem', { shop: e.shopName });
        sign = '−';
        if (r) {
          const st = r.status === 'pending' && r.dueAt < Date.now() ? 'pending' : r.status;
          const label = { pending: t('status.processing'), delivered: t('status.delivered'), canceled: t('status.canceled') }[st];
          extra = `<span class="pill ${st}">${esc(label)}</span> <a href="/status?id=${r.id}">${esc(t('w.open'))}</a>`;
        }
      }
      return `<li>
        <div><div class="h-title">${esc(title)}</div><div class="meta">${esc(fmtDate(e.at, { dateStyle: 'medium', timeStyle: 'short' }))} ${extra}</div></div>
        <div class="h-amount ${sign === '+' ? 'plus' : 'minus'}">${sign}${esc(cents(e.amount, w.currency, { approx: false }))}<small>${esc(approxText(e.amount / 100))}</small></div>
      </li>`;
    })
    .join('');
}

// ---------- Ablauf "Gutschein holen" ----------
function go(n) {
  if (n === 4) $('#flash').textContent = '';
  ['r1', 'r2', 'r3', 'r4'].forEach((s, i) => ($(`#${s}`).hidden = i + 1 !== n));
  if (n === 2) {
    $('#amount').value = state.amount ? (state.amount / 100).toFixed(2) : '';
    updateAmountApprox();
    $('#amount').focus({ preventScroll: true });
  }
  if (n === 3) {
    const po = state.shop?.payout;
    $('#payoutField').hidden = !po;
    $('#nameField').hidden = Boolean(po);
    $('#emailField').hidden = po === 'paypal';
    $('#redeemHint').textContent = t(po ? 'w.hintPayout' : 'w.hint');
    $('#r3 h2').textContent = t(po ? 'w.step3Payout' : 'w.step3');
    if (po) {
      $('#payoutLabel').textContent = t(`po.${po}.label`);
      $('#payoutTo').placeholder = t(`po.${po}.ph`);
      $('#payoutTo').type = po === 'paypal' ? 'email' : 'text';
      $('#payoutHint').textContent = t(`po.${po}.hint`);
      try { $('#payoutTo').value = localStorage.getItem(`payout_${po}`) || ''; } catch {}
    }
    try {
      $('#name').value ||= state.user?.name || localStorage.getItem('name') || '';
      $('#email').value ||= state.user?.email || localStorage.getItem('email') || '';
    } catch {}
  }
}

$('#shops').addEventListener('click', (e) => {
  const b = e.target.closest('.shop');
  if (!b) return;
  state.shop = state.config.shops.find((s) => s.id === b.dataset.id);
  renderShops();
  renderSummary();
  go(2);
});
$('#search').addEventListener('input', renderShops);
$('#region').addEventListener('change', (e) => {
  state.region = e.target.value;
  try { localStorage.setItem('shopRegion', state.region); } catch {}
  renderShops();
});
$('#cats').addEventListener('click', (e) => {
  const b = e.target.closest('[data-cat]');
  if (!b) return;
  state.cat = b.dataset.cat;
  renderFilters();
  renderShops();
});

function updateAmountApprox() {
  const v = Number(String($('#amount').value).replace(',', '.'));
  $('#amountApprox').textContent = v > 0 ? approxText(v) : '';
}
$('#amount').addEventListener('input', updateAmountApprox);

$('#chips').addEventListener('click', (e) => {
  const b = e.target.closest('.chip');
  if (b) $('#amount').value = (Number(b.dataset.c) / 100).toFixed(2);
  updateAmountApprox();
});

$('#r2').addEventListener('submit', (e) => {
  e.preventDefault();
  $('#err2').textContent = '';
  const c = Math.round(Number(String($('#amount').value).replace(',', '.')) * 100);
  if (!(c >= minCents())) return ($('#err2').textContent = t('err.amount'));
  if (c > state.wallet.balance) return ($('#err2').textContent = t('err.balance'));
  state.amount = c;
  renderSummary();
  go(3);
});

$('#r3').addEventListener('submit', async (e) => {
  e.preventDefault();
  $('#err3').textContent = '';
  const name = $('#name').value.trim();
  const email = $('#email').value.trim();
  const po = state.shop.payout;
  if (!name && !po) return ($('#err3').textContent = t('err.name'));
  if (po !== 'paypal' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return ($('#err3').textContent = t('err.email'));
  let payoutTo = $('#payoutTo').value.trim();
  if (po === 'paypal' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(payoutTo)) return ($('#err3').textContent = t('err.paypal'));
  if (po === 'cashapp') {
    if (payoutTo && !payoutTo.startsWith('$')) payoutTo = '$' + payoutTo;
    if (!/^\$(?=[A-Za-z0-9_]*[A-Za-z])[A-Za-z0-9_]{1,20}$/.test(payoutTo)) return ($('#err3').textContent = t('err.cashtag'));
  }
  const btn = e.target.querySelector('button[type=submit]');
  btn.disabled = true;
  try {
    const r = await api('/api/redeem', {
      method: 'POST',
      body: { walletId: id, shop: state.shop.id, amount: state.amount / 100, name: po ? '' : name, email: po === 'paypal' ? '' : email, payoutTo: po ? payoutTo : undefined, lang: getLang() },
    });
    try { if (!po) localStorage.setItem('name', name); if (po !== 'paypal') localStorage.setItem('email', email); if (po) localStorage.setItem(`payout_${po}`, payoutTo); } catch {}
    $('#doneText').innerHTML = t(r.payout ? 'w.doneTextPayout' : 'w.doneText', { shop: esc(r.shopName), value: money(r.value, r.currency), date: fmtDate(r.dueAt) });
    $('#doneStatus').href = `/status?id=${r.id}`;
    state.shop = null;
    state.amount = 0;
    go(4);
    await load();
  } catch (err) {
    $('#err3').textContent = errText(err);
  } finally {
    btn.disabled = false;
  }
});

document.querySelectorAll('[data-go]').forEach((b) => b.addEventListener('click', () => go(Number(b.dataset.go))));

// ---------- Tabs, Aufladen, Konto-Link ----------
function showTab(name) {
  $('#flash').textContent = '';
  document.querySelectorAll('.tabs button').forEach((x) => x.classList.toggle('active', x.dataset.tab === name));
  ['redeem', 'topup', 'history'].forEach((n) => ($(`#tab-${n}`).hidden = n !== name));
}
document.querySelectorAll('.tabs button').forEach((b) => b.addEventListener('click', () => showTab(b.dataset.tab)));

$('#code').addEventListener('input', (e) => {
  const raw = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 12);
  e.target.value = raw.match(/.{1,4}/g)?.join('-') ?? '';
});

$('#tab-topup').addEventListener('submit', async (e) => {
  e.preventDefault();
  $('#errTop').textContent = '';
  const code = $('#code').value;
  if (code.replace(/-/g, '').length !== 12) return ($('#errTop').textContent = t('err.invalid'));
  const btn = e.target.querySelector('button');
  btn.disabled = true;
  try {
    const r = await api('/api/topup', { method: 'POST', body: { code, walletId: id } });
    $('#code').value = '';
    flash(t('w.toppedUp', { amount: cents(r.added, r.currency) }));
    await load();
    showTab('redeem');
    flash(t('w.toppedUp', { amount: cents(r.added, r.currency) }));
  } catch (err) {
    $('#errTop').textContent = errText(err);
  } finally {
    btn.disabled = false;
  }
});

$('#copyWallet').addEventListener('click', (e) => copyText($('#walletUrl').value, e.target));
$('#logoutBtn').addEventListener('click', logout);
function openPayout() {
  showTab('redeem');
  if (canRedeem() && $('#r1').hidden && $('#r2').hidden && $('#r3').hidden) go(1);
  $('#tab-redeem').scrollIntoView({ behavior: 'smooth', block: 'start' });
}
document.querySelectorAll('.nav-payout').forEach((a) =>
  a.addEventListener('click', (e) => {
    if (!state.wallet) return;
    e.preventDefault();
    openPayout();
  }),
);
$('#payNow').addEventListener('click', openPayout);
$('#reviewTopup').addEventListener('click', () => {
  showTab('topup');
  $('#code').focus();
});
$('#forget').addEventListener('click', () => {
  if (!confirm(t('w.forgetConfirm'))) return;
  setWalletId('');
  location.href = '/';
});

function flash(text) {
  $('#flash').textContent = text;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderAccountBoxes() {
  const user = state.user;
  $('#accountBox').hidden = !user;
  $('#ctaBox').hidden = Boolean(user) || viewMode;
  $('#linkBox').hidden = Boolean(user);
  if (user) $('#loggedIn').textContent = t('auth.loggedIn', { name: user.name, email: user.email });
}

// ---------- Start ----------
async function init() {
  initLangSwitch();
  try { state.config = await api('/api/config'); } catch { state.config = { name: 'Wahlkarte Vercel', deliveryDays: 3, shops: [] }; }
  setGlobals({ days: state.config.deliveryDays });
  initCurrency(state.config.rates);
  // Land für die Shop-Auswahl: zuletzt gewählt, sonst nach Gerät, sonst alle
  let savedRegion = null;
  try { savedRegion = localStorage.getItem('shopRegion'); } catch {}
  const devRegion = REGION_GUESS[(navigator.language || '').split('-')[1]?.toUpperCase()] || '';
  state.region = savedRegion ?? devRegion;
  if (state.region && !(state.config.regions || []).includes(state.region)) state.region = '';
  renderFilters();
  document.querySelectorAll('.site-name').forEach((el) => (el.textContent = state.config.name));
  document.title = `${state.config.name} – ${t('w.title')}`;
  apply();

  const user = viewMode ? null : await initAccountNav();
  state.user = user;
  document.body.classList.toggle('logged-out', !user);
  if (user) id = user.walletId;

  if (!id) {
    $('#notFound').hidden = false;
    return;
  }
  try {
    await load();
    $('#app').hidden = false;
    renderAccountBoxes();
    document.body.classList.add('has-wallet');
    document.querySelectorAll('.nav-payout').forEach((a) => (a.hidden = false));
    const pre = state.config.shops.find((x) => x.id === params.get('shop'));
    if (pre && canRedeem()) {
      state.shop = pre;
      renderShops();
      renderSummary();
      go(2);
      setTimeout(() => $('#tab-redeem').scrollIntoView({ behavior: 'smooth', block: 'start' }), 150);
    } else if (location.hash === '#auszahlen') {
      setTimeout(() => $('#tab-redeem').scrollIntoView({ behavior: 'smooth', block: 'start' }), 150);
    }
    const welcome = params.get('welcome');
    if (welcome && user) {
      let msg = t(welcome === 'register' ? 'auth.welcomeRegister' : 'auth.welcomeLogin', { name: user.name });
      const merged = Number(params.get('merged'));
      if (merged) msg += ' ' + t('auth.merged', { amount: cents(merged, state.wallet.currency) });
      flash(msg);
    }
    // Adresszeile aufräumen, Konto-ID bleibt drin (zum Speichern als Lesezeichen)
    const added = Number(params.get('added'));
    if (added) {
      let msg = t('w.toppedUp', { amount: cents(added, state.wallet.currency) });
      if (params.get('new')) msg += ' ' + t('w.newWallet');
      flash(msg);
    }
    history.replaceState(null, '', user ? '/wallet' : `/wallet?id=${id}${viewMode ? '&view=1' : ''}`);
  } catch (e) {
    if (e.code === 'login') {
      location.href = '/login?next=/wallet';
      return;
    }
    if (e.code === 'nowallet' && getWalletId() === id) setWalletId('');
    $('#notFound').hidden = false;
    if (e.code !== 'nowallet') $('#notFound p').textContent = errText(e);
  }
}

window.addEventListener('langchange', () => {
  apply();
  renderFilters();
  render();
  if (state.wallet) renderAccountBoxes();
});

init();
