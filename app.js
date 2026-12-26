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

  /* "More" dropdown: tap to open; closes on a second tap, an outside tap, Escape or tabbing away */
  const moreBtn = document.getElementById('more-toggle');
  const moreMenu = document.getElementById('more-menu');
  if (moreBtn && moreMenu) {
    moreBtn.dataset.bound = '1';
    const setMore = open => {
      moreBtn.setAttribute('aria-expanded', String(open));
      moreMenu.hidden = !open;
    };
    const box = moreBtn.parentElement;
    moreBtn.addEventListener('click', () => setMore(moreMenu.hidden));
    document.addEventListener('click', e => { if (!box.contains(e.target)) setMore(false); });
    box.addEventListener('focusout', e => { if (e.relatedTarget && !box.contains(e.relatedTarget)) setMore(false); });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && !moreMenu.hidden) {
        setMore(false);
        moreBtn.focus();
      }
    });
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

/* Animations only: scroll entrance, counting numbers, soft language switch */
(() => {
  const main = document.querySelector('main');
  if (!main || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const langBtn = document.getElementById('lang');
  if (langBtn) langBtn.addEventListener('click', () => {
    main.classList.remove('swap');
    void main.offsetWidth;
    main.classList.add('swap');
  });

  const counting = new WeakMap();
  const finals = new WeakMap();
  const count = el => {
    if (!finals.has(el)) finals.set(el, el.textContent);
    const full = finals.get(el);
    const m = full.match(/^(\d[\d,]*)(\D*)$/);
    if (!m) return;
    const end = Number(m[1].replace(/,/g, ''));
    const start = performance.now();
    const step = now => {
      const k = Math.min(1, Math.max(0, (now - start) / 1200));
      el.textContent = k < 1 ? Math.round(end * (1 - Math.pow(1 - k, 3))).toLocaleString('en-IN') + m[2] : full;
      if (k < 1) counting.set(el, requestAnimationFrame(step));
    };
    cancelAnimationFrame(counting.get(el));
    counting.set(el, requestAnimationFrame(step));
  };

  /* Play when an element scrolls into view; re-arm once it has fully left, so it plays again from either direction */
  const replay = (els, play, reset) => {
    const enter = new IntersectionObserver(entries => entries.filter(e => e.isIntersecting).forEach((e, i) => play(e.target, i)),
      { rootMargin: '-40px 0px -40px 0px' });
    const leave = new IntersectionObserver(entries => entries.forEach(e => { if (!e.isIntersecting) reset(e.target); }));
    els.forEach(el => { enter.observe(el); leave.observe(el); });
  };

  const parts = '.section-head, .card, .stat-item, .partner-tile, .gallery-item, details, .form-card, .media-frame, .letter-box, .table-wrap, .bars-card, .qr-card, .location-card';
  const items = [];
  main.querySelectorAll(`section:not(:first-child) :is(${parts}), .cta-strip > *`).forEach(el => {
    if (el.parentElement.closest('.reveal')) return;
    el.classList.add('reveal');
    el.addEventListener('animationend', ev => {
      if (ev.target !== el) return;
      el.classList.remove('reveal', 'in');
      el.style.animationDelay = '';
    });
    items.push(el);
  });

  const armed = new WeakSet(items);
  replay(items, (el, i) => {
    if (!armed.has(el)) return;
    armed.delete(el);
    el.style.animationDelay = i * 80 + 'ms';
    el.classList.add('reveal', 'in');
    el.querySelectorAll('.stat-num').forEach(count);
  }, el => {
    armed.add(el);
    el.style.animationDelay = '';
    el.classList.remove('in');
    el.classList.add('reveal');
  });

  /* Top banner of each page */
  replay(main.querySelectorAll(':scope > :first-child'),
    el => el.classList.remove('away'),
    el => el.classList.add('away'));
})();
/* Top section of each page: zooms smoothly with scrolling, in going down and back out going up */
(() => {
  const top = document.querySelector('main > :first-child');
  if (!top || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let now = 0, frame = 0;
  const step = () => {
    const target = Math.min(1, Math.max(0, window.scrollY / (top.offsetHeight || 1)));
    now += (target - now) * 0.12;
    if (Math.abs(target - now) < 0.002) now = target;
    top.style.setProperty('--zoom', now.toFixed(4));
    frame = now === target ? 0 : requestAnimationFrame(step);
  };
  const wake = () => { if (!frame) frame = requestAnimationFrame(step); };
  window.addEventListener('scroll', wake, { passive: true });
  window.addEventListener('resize', wake);
  wake();
})();
