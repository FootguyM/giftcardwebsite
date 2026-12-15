import { t, apply, initLangSwitch, setGlobals, api, errText, money, cents, approxText, getWalletId, setWalletId, initCurrency } from './i18n.js';

const $ = (s) => document.querySelector(s);
let config = null;
let walletBalance = null;

function renderChip() {
  if (walletBalance === null) return;
  $('#chipBalance').textContent = cents(walletBalance, 'EUR', { approx: false });
  $('#chipApprox').textContent = approxText(walletBalance / 100);
}

function formatCodeInput(el) {
  const raw = el.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 12);
  el.value = raw.match(/.{1,4}/g)?.join('-') ?? '';
}

async function showWallet() {
  const id = getWalletId();
  $('#newHint').hidden = Boolean(id);
  if (!id) return;
  try {
    const w = await api(`/api/wallet?id=${id}`);
    walletBalance = w.balance;
    renderChip();
    $('#walletChip').href = `/wallet?id=${id}`;
    $('#walletChip').hidden = false;
  } catch (e) {
    if (e.code === 'nowallet') setWalletId('');
    $('#newHint').hidden = e.code !== 'nowallet';
  }
}

async function init() {
  initLangSwitch();
  try { config = await api('/api/config'); } catch { config = { name: 'Freiwahl', deliveryDays: 3, currency: 'EUR' }; }
  setGlobals({ days: config.deliveryDays });
  document.querySelectorAll('.site-name').forEach((el) => (el.textContent = config.name));
  document.title = config.name;
  $('#artValue').textContent = money(50, config.currency, { approx: false }).replace(/[.,]00/, '');
  initCurrency(config.rates);
  apply();
  const pre = new URLSearchParams(location.search).get('code');
  if (pre) { $('#code').value = pre; formatCodeInput($('#code')); }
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
    const r = await api('/api/topup', { method: 'POST', body: { code, walletId: getWalletId() || undefined } });
    setWalletId(r.walletId);
    location.href = `/wallet?id=${r.walletId}&added=${r.added}${r.isNew ? '&new=1' : ''}`;
  } catch (err) {
    $('#err').textContent = errText(err);
    btn.disabled = false;
  }
});

window.addEventListener('langchange', () => {
  apply();
  renderChip();
});
init();
