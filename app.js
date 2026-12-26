const root = document.documentElement, $ = s => document.querySelectorAll(s);
let lang = 'en';
try { lang = localStorage.getItem('lang') || 'en'; } catch (e) {}
if (/[?&]lang=hi/.test(location.search)) lang = 'hi';
const say = (en, hi) => lang === 'hi' ? hi : en;
function setLang() {
  root.lang = root.dataset.lang = lang;
  document.getElementById('lang').textContent = say('हिन्दी', 'English');
  total();
}
document.getElementById('lang').onclick = () => {
  lang = lang === 'en' ? 'hi' : 'en';
  try { localStorage.setItem('lang', lang); } catch (e) {}
  setLang();
};
function press(list, on) { list.forEach(b => b.setAttribute('aria-pressed', b === on)); }
$('.step').forEach(b => b.onclick = () => {
  press($('.step'), b);
  $('.panel').forEach(p => p.hidden = p.dataset.i !== b.dataset.i);
});
$('[data-mode]').forEach(b => b.onclick = () => {
  press($('[data-mode]'), b);
  document.querySelector('.ring').classList.toggle('once', b.dataset.mode === 'once');
});
const give = document.getElementById('give');
function amount() {
  const other = document.getElementById('other').value;
  return other !== '' ? Number(other) : Number((give.querySelector('[name=amt]:checked') || {}).value || 0);
}
function total() {
  if (!give) return;
  const a = amount(), m = give.freq.value === 'month', ok = Number.isInteger(a) && a > 0;
  document.getElementById('sum').textContent = ok
    ? '₹' + a.toLocaleString('en-IN') + (m ? say(' every month', ' हर महीने') : say(' once', ' एक बार'))
    : say('Enter a whole amount above zero.', 'शून्य से बड़ी पूरी राशि लिखें।');
  document.getElementById('done').textContent = '';
  return ok;
}
if (give) {
  give.addEventListener('input', e => {
    if (e.target.name === 'amt') document.getElementById('other').value = '';
    if (e.target.id === 'other') give.querySelectorAll('[name=amt]').forEach(r => r.checked = false);
    total();
  });
  give.onsubmit = e => {
    e.preventDefault();
    if (total()) document.getElementById('done').textContent =
      say('This is a demo. Nothing was charged.', 'यह डेमो है। कोई पैसा नहीं कटा।');
  };
}
$('form.demo').forEach(f => f.onsubmit = e => {
  e.preventDefault();
  if (f.reportValidity()) f.querySelector('[role=status]').textContent =
    say('This is a demo. Nothing was sent.', 'यह डेमो है। कुछ नहीं भेजा गया।');
});
setLang();
