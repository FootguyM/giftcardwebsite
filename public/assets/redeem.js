import { t, apply, initLangSwitch, setGlobals, getLang, api, errText, money, fmtDate, copyText, esc, shopHue } from './i18n.js';

const $ = (s) => document.querySelector(s);
const state = { config: null, code: null, value: 0, currency: 'EUR', shop: null, result: null };

function show(n) {
  for (let i = 1; i <= 4; i++) $(`#step${i}`).hidden = i !== n;
  const first = $(`#step${n}`).querySelector('input:not([readonly])');
  if (first && n !== 4) first.focus({ preventScroll: true });
}

function busy(form, on) {
  form.querySelectorAll('button[type=submit]').forEach((b) => (b.disabled = on));
}

function formatCodeInput(el) {
  const raw = el.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 12);
  el.value = raw.match(/.{1,4}/g)?.join('-') ?? '';
}

function renderShops() {
  const q = $('#search').value.trim().toLowerCase();
  const list = state.config.shops.filter(
    (s) => !q || s.name.toLowerCase().includes(q) || t(`cat.${s.cat}`).toLowerCase().includes(q),
  );
  $('#shops').innerHTML = list
    .map(
      (s) => `<button type="button" class="shop${state.shop?.id === s.id ? ' sel' : ''}" data-id="${esc(s.id)}" role="option">
        <span class="mono" style="background:hsl(${shopHue(s.id)} 55% 42%)">${esc(s.name[0])}</span>
        <span class="sname">${esc(s.name)}</span>
        <span class="scat">${esc(t(`cat.${s.cat}`))}</span>
      </button>`,
    )
    .join('');
  $('#noShops').hidden = list.length > 0;
}

function renderDynamic() {
  if (state.code) {
    $('#balance').textContent = money(state.value, state.currency);
  }
  if (state.shop) {
    $('#summary').textContent = t('step3.summary', { value: money(state.value, state.currency), shop: state.shop.name });
  }
  if (state.result) {
    const r = state.result;
    $('#doneText').innerHTML = t('done.text', {
      shop: esc(r.shopName),
      value: money(r.value, r.currency),
      date: fmtDate(r.dueAt),
    });
  }
  if (state.config) renderShops();
}

async function init() {
  initLangSwitch();
  try {
    state.config = await api('/api/config');
  } catch {
    state.config = { name: 'Freiwahl', deliveryDays: 3, currency: 'EUR', shops: [] };
  }
  setGlobals({ days: state.config.deliveryDays });
  document.querySelectorAll('.site-name').forEach((el) => (el.textContent = state.config.name));
  document.title = `${state.config.name} – ${t('nav.redeem')}`;
  $('#artValue').textContent = money(50, state.config.currency).replace(/[.,]00/, '');
  apply();
  renderShops();

  const pre = new URLSearchParams(location.search).get('code');
  if (pre) {
    $('#code').value = pre;
    formatCodeInput($('#code'));
  }
  show(1);
}

$('#code').addEventListener('input', (e) => formatCodeInput(e.target));

$('#step1').addEventListener('submit', async (e) => {
  e.preventDefault();
  $('#err1').textContent = '';
  const code = $('#code').value;
  if (code.replace(/-/g, '').length !== 12) {
    $('#err1').textContent = t('err.invalid');
    return;
  }
  busy(e.target, true);
  try {
    const r = await api('/api/check', { method: 'POST', body: { code } });
    Object.assign(state, { code: r.code, value: r.value, currency: r.currency });
    renderDynamic();
    show(2);
  } catch (err) {
    $('#err1').textContent = errText(err);
  } finally {
    busy(e.target, false);
  }
});

$('#search').addEventListener('input', renderShops);

$('#shops').addEventListener('click', (e) => {
  const b = e.target.closest('.shop');
  if (!b) return;
  state.shop = state.config.shops.find((s) => s.id === b.dataset.id);
  renderDynamic();
  show(3);
});

document.querySelectorAll('[data-back]').forEach((b) => b.addEventListener('click', () => show(Number(b.dataset.back))));

$('#step3').addEventListener('submit', async (e) => {
  e.preventDefault();
  $('#err3').textContent = '';
  const name = $('#name').value.trim();
  const email = $('#email').value.trim();
  if (!name) return ($('#err3').textContent = t('err.name'));
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return ($('#err3').textContent = t('err.email'));
  busy(e.target, true);
  try {
    const r = await api('/api/redeem', {
      method: 'POST',
      body: { code: state.code, shop: state.shop.id, name, email, lang: getLang() },
    });
    state.result = r;
    const url = `${location.origin}/status?id=${r.id}`;
    $('#statusUrl').value = url;
    $('#openStatus').href = url;
    $('#doneMailed').hidden = !r.mailed;
    renderDynamic();
    show(4);
    history.replaceState(null, '', '/');
  } catch (err) {
    $('#err3').textContent = errText(err);
    if (err.code === 'redeemed' || err.code === 'invalid') setTimeout(() => show(1), 1800);
  } finally {
    busy(e.target, false);
  }
});

$('#copyStatus').addEventListener('click', (e) => copyText($('#statusUrl').value, e.target));

$('#again').addEventListener('click', () => {
  Object.assign(state, { code: null, value: 0, shop: null, result: null });
  $('#code').value = '';
  $('#search').value = '';
  $('#step3').reset();
  renderShops();
  show(1);
});

window.addEventListener('langchange', () => {
  document.title = `${state.config?.name || ''} – ${t('nav.redeem')}`;
  renderDynamic();
});

init();
