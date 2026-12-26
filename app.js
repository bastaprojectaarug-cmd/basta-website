/* Basta Education and Help Foundation — Interactive behaviour (site-real) */
(() => {
  const root = document.documentElement;
  const langBtn = document.getElementById('lang');
  const menuBtn = document.getElementById('menu-toggle');
  const drawer = document.getElementById('mobile-drawer');

  let lang = 'en';
  try { lang = localStorage.getItem('basta_lang') || 'en'; } catch (e) {}
  if (/[?&]lang=hi\b/.test(location.search)) lang = 'hi';

  const say = (en, hi) => (lang === 'hi' ? hi : en);

  function setLang() {
    root.lang = root.dataset.lang = lang;
    if (langBtn) langBtn.textContent = say('हिन्दी', 'English');
    updateDonateSummary();
  }

  if (langBtn) {
    langBtn.addEventListener('click', () => {
      lang = lang === 'en' ? 'hi' : 'en';
      try { localStorage.setItem('basta_lang', lang); } catch (e) {}
      setLang();
    });
  }

  /* Accessible Mobile Menu Drawer */
  function setMenu(open) {
    if (!menuBtn || !drawer) return;
    menuBtn.setAttribute('aria-expanded', String(open));
    drawer.hidden = !open;
  }

  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', () => {
      const open = menuBtn.getAttribute('aria-expanded') === 'true';
      setMenu(!open);
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && menuBtn.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        menuBtn.focus();
      }
    });
    drawer.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  }

  /* Donate demo calculator */
  const give = document.getElementById('give');
  function getAmount() {
    if (!give) return 0;
    const other = document.getElementById('other');
    if (other && other.value.trim() !== '') return Number(other.value);
    const checked = give.querySelector('[name=amt]:checked');
    return checked ? Number(checked.value) : 0;
  }

  function updateDonateSummary() {
    if (!give) return false;
    const a = getAmount();
    const monthly = give.freq && give.freq.value === 'month';
    const ok = Number.isInteger(a) && a > 0;
    const sum = document.getElementById('sum');
    const done = document.getElementById('done');
    if (sum) {
      sum.textContent = ok
        ? '₹' + a.toLocaleString('en-IN') + (monthly ? say(' every month (demo)', ' हर महीने (डेमो)') : say(' once (demo)', ' एक बार (डेमो)'))
        : say('Enter a whole amount above zero.', 'शून्य से बड़ी पूरी राशि लिखें।');
    }
    if (done) done.textContent = '';
    return ok;
  }

  if (give) {
    give.addEventListener('input', e => {
      if (e.target.name === 'amt') {
        const other = document.getElementById('other');
        if (other) other.value = '';
      }
      if (e.target.id === 'other') {
        give.querySelectorAll('[name=amt]').forEach(r => { r.checked = false; });
      }
      updateDonateSummary();
    });
    give.addEventListener('submit', e => {
      e.preventDefault();
      const done = document.getElementById('done');
      if (updateDonateSummary() && done) {
        done.textContent = say('This is a demo preview. No payment was processed.', 'यह केवल डेमो पूर्वावलोकन है। कोई भुगतान नहीं हुआ।');
      }
    });
  }

  /* Demo forms */
  document.querySelectorAll('form.demo').forEach(f => {
    f.addEventListener('submit', e => {
      e.preventDefault();
      if (f.reportValidity()) {
        const status = f.querySelector('[role="status"]');
        if (status) {
          status.textContent = say('This is a demo preview. Nothing was sent.', 'यह केवल डेमो पूर्वावलोकन है। कुछ भी भेजा नहीं गया।');
        }
      }
    });
  });

  /* Printable request letter button */
  document.querySelectorAll('[data-print]').forEach(btn => {
    btn.addEventListener('click', () => window.print());
  });

  setLang();
})();
