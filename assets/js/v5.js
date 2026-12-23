/* de nuit — site v5：一道光（捲動進度）／淡入／目錄／頁首捲動後加底／聲音／開場自動進站（v6.21）／GA4 事件（v6.4） */
(() => {
  const root = document.documentElement;
  const lang = (root.lang || '').startsWith('zh') ? 'zh' : 'en';
  /* GA4：產生器沒填 GA4_ID 就沒有 gtag，這裡什麼都不送。參數只有語言、有無聲音、連結種類，不收個資 */
  const track = (name, params) => { try { if (typeof window.gtag === 'function') window.gtag('event', name, Object.assign({ lang }, params)); } catch (e) {} };
  /* 開場：首頁開場還在播（.intro）的時候，後面的東西先不能用 Tab 進去；
     其他頁（或開場已經過了）就記一筆「這個分頁進過站」，回首頁不再播。
     v6.21：頁首不鎖——開場期間「訂位」要點得到（目錄／聲音／語言由 CSS visibility:hidden 藏著） */
  const gated = root.classList.contains('intro');
  const behind = () => document.querySelectorAll('.overlay, footer, main > :not(.hero)');
  if (gated) behind().forEach(el => el.setAttribute('inert', ''));
  else { try { sessionStorage.setItem('dn-entered', '1'); } catch (e) {} }

  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  const overlay = document.querySelector('.overlay');
  const menuBtn = document.querySelector('header.top .menu-btn'), closeBtn = overlay.querySelector('.close');
  const setMenu = open => {
    const was = document.body.classList.contains('menu-open');
    document.body.classList.toggle('menu-open', open);
    overlay.setAttribute('aria-hidden', !open);
    document.querySelectorAll('.menu-btn').forEach(x => x.setAttribute('aria-expanded', open));
    /* v6.21：開啟時焦點移到「關閉」，關閉時還給「目錄」（關著時 .overlay 是 visibility:hidden，Tab 進不去） */
    if (open && !was && closeBtn) closeBtn.focus({ preventScroll: true });
    if (!open && was && menuBtn && overlay.contains(document.activeElement)) menuBtn.focus({ preventScroll: true });
  };
  document.querySelectorAll('[data-menu]').forEach(b => b.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open'))));
  overlay.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  const progress = document.querySelector('.progress');
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
    document.body.classList.toggle('scrolled', scrollY > innerHeight * 0.5 || !document.body.classList.contains('home') && scrollY > 10);
  };
  /* 聲音：按了才播（瀏覽器不准自動出聲）；2.5 秒淡入；切到別的 App 暫停；記住客人的選擇 */
  const bgm = document.getElementById('bgm');
  if (bgm) {
    const btns = [...document.querySelectorAll('[data-sound]')];
    const render = on => { root.classList.toggle('sound-on', on); btns.forEach(b => b.setAttribute('aria-pressed', on)); };
    let timer = null;
    const fade = (to, ms, done) => {          // iOS 不給調音量，那邊會直接以原音量播／停
      clearInterval(timer); const from = bgm.volume, t0 = performance.now();
      timer = setInterval(() => { const k = Math.min(1, (performance.now() - t0) / ms); bgm.volume = from + (to - from) * k; if (k === 1) { clearInterval(timer); done && done(); } }, 40);
    };
    const save = v => { try { localStorage.setItem('dn-sound', v); } catch (e) {} };
    const play = () => { bgm.volume = 0; return bgm.play().then(() => { render(true); fade(.55, 2500); }).catch(() => render(false)); };
    const stop = () => { render(false); fade(0, 900, () => bgm.pause()); };
    btns.forEach(b => b.addEventListener('click', () => { if (root.classList.contains('sound-on')) { stop(); save('off'); } else { play(); save('on'); } }));
    document.addEventListener('visibilitychange', () => { if (!root.classList.contains('sound-on')) return; document.hidden ? bgm.pause() : bgm.play().catch(() => {}); });
    let want = false; try { want = localStorage.getItem('dn-sound') === 'on'; } catch (e) {}
    if (want && !gated) play();                 // 換頁後接著播；瀏覽器擋下就維持關閉；開場播的時候不播
    /* v6.21：開場播完自動進站，一律不開聲音（瀏覽器也不准沒手勢就出聲）；要聽的人按標語下方的「開啟聲音」或頁首聲音鍵。
       不改寫客人記住的選擇（dn-sound）：上次開著的人，換到內頁時照舊會試著接著播 */
    document.addEventListener('dn:enter', () => { if (!bgm.paused) stop(); else render(false); });
  }
  document.addEventListener('dn:enter', e => {
    behind().forEach(el => el.removeAttribute('inert'));
    const h1 = document.querySelector('.hero h1'), ae = document.activeElement;
    if (h1 && (!ae || ae === document.body)) h1.focus({ preventScroll: true });   // 焦點留在頁面開頭；客人已經 Tab 到頁首「訂位」就不搶
    track('enter_site', { sound: 'off', how: e.detail.how === 'skip' ? 'skip' : 'auto' });
  });
  /* 訂位點擊：頁首「訂位」、各段「線上訂位」、目錄裡的訂位，以及任何 inline 連結（訂位頁裡的 iframe 是別人的網域，點不到） */
  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[href]'); if (!a) return;
    const h = a.getAttribute('href');
    if (/(^|\/)reservation\.html([?#]|$)/.test(h)) track('reservation_click', { link_type: 'reservation_page' });
    else if (/inline\.app/.test(h)) track('reservation_click', { link_type: 'inline' });
  }, true);

  /* v6.5 酒單：類別篩選（沒有 JS 時按鈕不出現，全部酒款照樣列出）。選了類別就只留那一類，沒有酒的國家／產區整段藏起來 */
  const wl = document.querySelector('.wl');
  if (wl) {
    const bar = wl.querySelector('.wl-filter');
    if (bar) {
      bar.hidden = false;
      const apply = g => {
        bar.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.f === g));
        wl.querySelectorAll('.wl-cat').forEach(c => { c.hidden = !!g && c.dataset.g !== g; });
        wl.querySelectorAll('.wl-region').forEach(r => { r.hidden = !r.querySelector('.wl-cat:not([hidden])'); });
        wl.querySelectorAll('.wl-country').forEach(c => {
          const n = c.querySelectorAll('.wl-cat:not([hidden]) .w').length;
          c.hidden = n === 0; const ct = c.querySelector('.ct'); if (ct) ct.textContent = n;
        });
      };
      bar.addEventListener('click', e => { const b = e.target.closest('button'); if (b) apply(b.dataset.f); });
    }
    /* 從別處連到某一支酒（#w0123）：先把所在國家打開再捲過去 */
    const open = () => { const t = location.hash && wl.querySelector(location.hash); if (t) { const d = t.closest('details'); if (d) d.open = true; t.scrollIntoView({ block: 'center' }); } };
    if (/^#w\d{4}$/.test(location.hash)) open();
    addEventListener('hashchange', () => { if (/^#w\d{4}$/.test(location.hash)) open(); });
  }

  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  onScroll();
})();

/* Mo 2026-12-23：料理頁晚餐／午餐切換；網址帶 #menu-lunch 直接開午餐 */
(() => {
  const box = document.querySelector('.menu-tabs'); if (!box) return;
  const tabs = [...box.querySelectorAll('[data-menu-tab]')];
  const show = id => tabs.forEach(b => {
    const on = b.dataset.menuTab === id; b.setAttribute('aria-pressed', on);
    const c = document.getElementById(b.dataset.menuTab); c.classList.toggle('off', !on); if (on) c.classList.add('in');
  });
  box.hidden = false; tabs.forEach(b => b.addEventListener('click', () => show(b.dataset.menuTab)));
  const h = () => { const t = tabs.find(b => '#' + b.dataset.menuTab === location.hash); if (t) { show(t.dataset.menuTab); box.scrollIntoView(); } };
  show(tabs[0].dataset.menuTab); h(); addEventListener('hashchange', h);
})();

/* Mo 2026-12-23：料理頁手機橫滑「聚光」；900 以上三欄，不套用 */
(() => {
  const r = document.querySelector('.dishes'); if (!r) return;
  const f = [...r.querySelectorAll('figure')], im = f.map(e => e.querySelector('img')), u = document.querySelector('.dish-line u');
  if (f.length < 2) return;
  const small = matchMedia('(max-width:899px)'), still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  let t = 0;
  const step = () => f[1].offsetLeft - f[0].offsetLeft;
  const draw = () => {
    t = 0;
    if (!small.matches) { r.classList.remove('lit'); im.forEach(i => { i.style.opacity = i.style.transform = ''; }); return; }
    r.classList.add('lit');
    const p = r.scrollLeft / step(), n = Math.max(0, Math.min(f.length - 1, Math.round(p)));
    if (u) u.style.transform = `translateX(${Math.max(0, Math.min(f.length - 1, p)) * 100}%)`;
    f.forEach((e, i) => {
      const k = Math.min(1, Math.abs(i - p));
      im[i].style.opacity = 1 - .68 * k; if (!still) im[i].style.transform = `scale(${1 - .1 * k})`;
      e.classList.toggle('on', i === n);
    });
  };
  const go = n => r.scrollTo({ left: Math.max(0, Math.min(f.length - 1, n)) * step(), behavior: still ? 'auto' : 'smooth' });
  r.addEventListener('scroll', () => { t = t || requestAnimationFrame(draw); }, { passive: true });
  addEventListener('resize', draw);
  f.forEach((e, i) => e.addEventListener('click', () => { if (small.matches && !e.classList.contains('on')) go(i); }));
  r.addEventListener('keydown', e => {
    if (!small.matches || (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft')) return;
    e.preventDefault(); go(f.findIndex(x => x.classList.contains('on')) + (e.key === 'ArrowRight' ? 1 : -1));
  });
  draw();
})();
