import {
  t, apply, initLangSwitch, setGlobals, api, errText, money, cents, approxText, getWalletId, pendingWalletId, setWalletId, initCurrency,
  shopTile, shopHue, esc, initAccountNav,
} from './i18n.js';

const $ = (s) => document.querySelector(s);
const REGION_GUESS = { DE: 'de', AT: 'at', CH: 'ch', US: 'us', GB: 'uk', FR: 'fr', ES: 'es', IT: 'it', NL: 'nl', PL: 'pl', TR: 'tr' };
let config = null;
let walletBalance = null;
const filter = { cat: '', region: '' };

// ---------- Guthaben-Box ----------
function renderChip() {
  if (walletBalance === null) return;
  $('#chipBalance').textContent = cents(walletBalance, 'EUR', { approx: false });
  $('#chipApprox').textContent = approxText(walletBalance / 100);
}

async function showWallet() {
  const user = await initAccountNav();
  document.body.classList.toggle('logged-out', !user);
  if (user) {
    document.querySelector('.nav-wallet').hidden = true;
    setWalletId(user.walletId);
  }
  const id = user ? user.walletId : getWalletId();
  $('#newHint').hidden = Boolean(id);
  if (!id) return;
  try {
    const w = await api(`/api/wallet?id=${id}`);
    walletBalance = w.balance;
    renderChip();
    $('#walletChip').href = `/wallet?id=${id}#auszahlen`;
    $('#walletChip').hidden = false;
  } catch (e) {
    if (e.code === 'nowallet' || e.code === 'login' || e.code === 'forbidden') setWalletId('');
    $('#newHint').hidden = e.code !== 'nowallet';
  }
}

// ---------- Shop-Übersicht ----------
function renderFilters() {
  const few = config.shops.length <= 12;
  document.querySelector('#shops .filters').hidden = few;
  $('#cats').hidden = few;
  const regions = config.regions || [];
  $('#region').innerHTML =
    `<option value="">${esc(t('f.allRegions'))}</option>` +
    regions.map((r) => `<option value="${r}"${r === filter.region ? ' selected' : ''}>${esc(t(`reg.${r}`))}</option>`).join('');
  const cats = [...new Set(config.shops.map((s) => s.cat))];
  $('#cats').innerHTML = ['', ...cats]
    .map((k) => `<button type="button" class="chip${k === filter.cat ? ' on' : ''}" data-cat="${k}">${esc(k ? t(`cat.${k}`) : t('f.allCats'))}</button>`)
    .join('');
  $('#shopsSub').textContent = t('shops.sub', { n: config.shops.length });
}

function renderShops() {
  const q = $('#search').value.trim().toLowerCase();
  const few = config.shops.length <= 12;
  const list = config.shops.filter((s) => {
    const regs = s.regions || ['global'];
    if (!few && filter.region && !regs.includes(filter.region) && !regs.includes('global')) return false;
    if (filter.cat && s.cat !== filter.cat) return false;
    return !q || s.name.toLowerCase().includes(q) || t(`cat.${s.cat}`).toLowerCase().includes(q);
  });
  if (!few && filter.region) list.sort((a, b) => (a.regions || []).includes('global') - (b.regions || []).includes('global'));
  $('#shopGrid').innerHTML = list.map((s) => shopTile(s, false)).join('');
  $('#noShops').hidden = list.length > 0;
}

function renderBubbles() {
  if (!$('#bubbles')) return;
  const picks = ['steam', 'amazon', 'zalando', 'spotify', 'roblox', 'ikea'];
  $('#bubbles').innerHTML = picks
    .map((id) => config.shops.find((s) => s.id === id))
    .filter(Boolean)
    .map((s, i) => `<span class="bubble b${i}" style="--h:${shopHue(s.id)}"><i>${esc(s.name[0])}</i>${esc(s.name)}</span>`)
    .join('');
}

// ---------- Start ----------
function formatCodeInput(el) {
  const raw = el.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 12);
  el.value = raw.match(/.{1,4}/g)?.join('-') ?? '';
}

async function init() {
  initLangSwitch();
  try {
    config = await api('/api/config');
  } catch {
    config = { name: 'Wahlkarte', deliveryHours: 12, currency: 'EUR', shops: [], regions: [] };
  }
  setGlobals({ hours: config.deliveryHours, n: config.shops.length });
  document.querySelectorAll('.site-name').forEach((el) => (el.textContent = config.name));
  document.title = `${config.name} – ${t('hero.kicker')}`;
  $('#artValue').textContent = money(50, config.currency, { approx: false }).replace(/[.,]00/, '');
  initCurrency(config.rates);

  let saved = null;
  try { saved = localStorage.getItem('shopRegion'); } catch {}
  filter.region = saved ?? (REGION_GUESS[(navigator.language || '').split('-')[1]?.toUpperCase()] || '');
  if (filter.region && !(config.regions || []).includes(filter.region)) filter.region = '';

  apply();
  renderFilters();
  renderShops();
  renderBubbles();

  const pre = new URLSearchParams(location.search).get('code');
  if (pre) {
    $('#code').value = pre;
    formatCodeInput($('#code'));
  }
  showWallet();
}

$('#code').addEventListener('input', (e) => formatCodeInput(e.target));

$('#topup').addEventListener('submit', async (e) => {
  e.preventDefault();
  $('#err').textContent = '';
  const code = $('#code').value;
  if (code.replace(/-/g, '').length !== 12) return ($('#err').textContent = t('err.invalid'));
  const btn = e.target.querySelector('button');
  btn.disabled = true;
  try {
    const r = await api('/api/topup', { method: 'POST', body: { code, walletId: getWalletId() || pendingWalletId() } });
    setWalletId(r.walletId);
    location.href = `/wallet?id=${r.walletId}&added=${r.added}${r.isNew ? '&new=1' : ''}`;
  } catch (err) {
    if (err.code === 'login') {
      setWalletId('');
      location.href = '/login?next=/wallet';
      return;
    }
    $('#err').textContent = errText(err);
    btn.disabled = false;
  }
});

$('#search').addEventListener('input', renderShops);
$('#region').addEventListener('change', (e) => {
  filter.region = e.target.value;
  try { localStorage.setItem('shopRegion', filter.region); } catch {}
  renderShops();
});
$('#cats').addEventListener('click', (e) => {
  const b = e.target.closest('[data-cat]');
  if (!b) return;
  filter.cat = b.dataset.cat;
  renderFilters();
  renderShops();
});
// Klick auf einen Shop: zur Code-Eingabe
$('#shopGrid').addEventListener('click', (e) => {
  const tile = e.target.closest('.shop');
  if (!tile) return;
  if (walletBalance !== null) {
    location.href = `/wallet?shop=${encodeURIComponent(tile.dataset.id)}`;
    return;
  }
  $('#code').scrollIntoView({ behavior: 'smooth', block: 'center' });
  setTimeout(() => $('#code').focus({ preventScroll: true }), 400);
});

window.addEventListener('langchange', () => {
  apply();
  renderChip();
  if (!config) return;
  renderFilters();
  renderShops();
});

init();
