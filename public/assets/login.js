import { t, apply, initLangSwitch, api, errText, getWalletId, setWalletId } from './i18n.js';

const $ = (s) => document.querySelector(s);
const params = new URLSearchParams(location.search);
let mode = params.get('mode') === 'register' ? 'register' : 'login';
const next = (params.get('next') || '/wallet').startsWith('/') ? params.get('next') || '/wallet' : '/wallet';

function render() {
  document.querySelectorAll('.tabs button').forEach((b) => b.classList.toggle('active', b.dataset.mode === mode));
  const reg = mode === 'register';
  $('#nameField').hidden = !reg;
  $('#pwHint').hidden = !reg;
  $('#forgot').hidden = reg;
  $('#password').autocomplete = reg ? 'new-password' : 'current-password';
  $('#submit').textContent = t(reg ? 'auth.registerBtn' : 'auth.loginBtn');
  $('#intro').textContent = t(reg ? 'auth.registerIntro' : 'auth.loginIntro');
  document.title = `${t(reg ? 'auth.register' : 'auth.login')} – Wahlkarte Vercel`;
}

document.querySelectorAll('.tabs button').forEach((b) =>
  b.addEventListener('click', () => {
    mode = b.dataset.mode;
    $('#err').textContent = '';
    render();
  }),
);

$('#authForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  $('#err').textContent = '';
  const body = {
    action: mode,
    name: $('#name').value.trim(),
    email: $('#email').value.trim(),
    password: $('#password').value,
    walletId: getWalletId() || undefined,
  };
  if (mode === 'register' && !body.name) return ($('#err').textContent = t('err.name'));
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(body.email)) return ($('#err').textContent = t('err.email'));
  if (body.password.length < 8) return ($('#err').textContent = t('err.password'));
  $('#submit').disabled = true;
  try {
    const r = await api('/api/auth', { method: 'POST', body });
    setWalletId(r.user.walletId);
    const extra = r.merged ? `&merged=${r.merged}` : '';
    location.href = next.startsWith('/wallet') ? `/wallet?welcome=${mode}${extra}` : next;
  } catch (err) {
    $('#err').textContent = errText(err);
    $('#submit').disabled = false;
  }
});

window.addEventListener('langchange', () => {
  apply();
  render();
});

initLangSwitch();
api('/api/auth')
  .then((r) => {
    if (r.user) location.replace(next);
  })
  .catch(() => {});
render();
