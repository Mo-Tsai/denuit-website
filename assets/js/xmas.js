/* de nuit — 聖誕版內容（2026-12-18 至 2027-01-02）。
   只有在 head 裡那一小段判斷「台北日期在聖誕期間」時才會載入；到 2027-01-03 就不會載入，網站是原樣。
   所有聖誕文字都在這支，原本的頁面 HTML 完全沒動。換專案菜單：改下面 XM.menu。 */
const __xmasRun = () => {
  const root = document.documentElement;
  const zh = (root.lang || '').startsWith('zh');
  const L = o => (zh ? o.zh : o.en);
  const qs = (s, el) => (el || document).querySelector(s);

  /* ───── 內容（文案草稿：待 Kei／Amanda 確認，英文待 Amanda 校） ───── */
  const XM = {
    heroNote: { zh: '聖誕與跨年', en: 'Noël · Réveillon' },
    home: {
      label: { zh: '聖誕與跨年', en: 'Noël & Réveillon' },
      dates: { zh: '12.22 — 1.2', en: '22 December — 2 January' },
      body: { zh: ['聖誕與跨年的夜晚，de nuit 為您留一張餐桌。'], en: ['For Christmas and the new year, a table is waiting at de nuit.'] },
      btn: { zh: '線上訂位', en: 'Reservations' }
    },
    reservation: {
      label: { zh: '聖誕與跨年', en: 'Noël & Réveillon' },
      body: { zh: ['12 月 22 日至 1 月 2 日供應節日菜單，價格與平日不同。', '節日晚餐・每位 TWD 6,800<br>節日午餐・每位 TWD 4,800', '午餐僅 12 月 25 日、26 日與 1 月 2 日供應；1 月 1 日午餐不開放。營業日以下方訂位系統顯示為準。'],
              en: ['From 22 December to 2 January we serve the festive menus, priced differently from the regular menus.', 'Festive Dinner · TWD 6,800 per person<br>Festive Lunch · TWD 4,800 per person', 'Lunch is served on 25 and 26 December and 2 January only; there is no lunch on 1 January. Opening days are as shown in the booking system below.'] },
      btn: { zh: '看節日菜單', en: 'View the festive menus' }
    },
    cuisine: {
      label: { zh: '聖誕與跨年', en: 'Noël & Réveillon' },
      body: { zh: ['12 月 22 日至 1 月 2 日供應節日菜單。'], en: ['From 22 December to 2 January we serve the festive menus.'] }
    },
    news: {
      sub: { zh: '2026 年 12 月', en: 'December 2026' },
      title: { zh: '聖誕與跨年 2026', en: 'Noël & Réveillon 2026' },
      body: { zh: ['聖誕與跨年的夜晚，de nuit 為您留一張餐桌。'], en: ['For Christmas and the new year, a table is waiting at de nuit.'] },
      btn: { zh: '線上訂位', en: 'Reservations' }
    },
    /* 節日菜單（Mo 2026-12-16 給的 PDF：08_菜單\20261215_聖誕菜單）。照紙本順序與字面；紙本 Horseradise 是筆誤，網站寫 Horseradish。
       套餐價與供應日期照 inline 訂位頁（2026-12-23 讀取，Mo 定照 inline）。「or」＝二擇一那道，add＝加價。 */
    menus: (() => {
      const D = {
        shrimp: ['宜蘭甜蝦／魚子醬／菊芋', 'Shrimps / Caviar / Jerusalem artichoke'],
        tuna: ['鮪魚／米麴／大黃', 'Tuna / Koji / Rhubarb'],
        oyster: ['諾曼第生蠔／微藻物／茴香', 'Oyster / Plankton / Fennel'],
        foie: ['鴨肝／鮑魚／柴魚', 'Foie gras / Abalone / Katsuobushi'],
        truffle: ['冬季黑松露／牛肝菌／雞油菌菇', 'Winter truffle / Porcini / Girolles'],
        morel: ['羊肚菌／北海道干貝／鵪鶉', 'Morel / Scallop / Quail'],
        lobster: ['藍龍蝦／香草／南瓜', 'Blue lobster / Vanilla / Pumpkin'],
        lamb: ['羊鞍／辣根／手指檸檬', 'Lamb saddle / Horseradish / Finger lime'],
        duck: ['玫瑰鴨／無花果／野米', 'Duck / Fig / Wild rice'],
        wagyu: ['宮崎和牛／鯷魚／甜菜根', 'A5 Wagyu / Anchovy / Beetroot'],
        berry: ['草莓／杏仁／巴薩米可醋', 'Strawberry / Almond / Balsamic'],
        brioche: ['魚子醬／橄欖油／布里歐', 'Caviar / Olive oil / Brioche'],
        mign: ['茶點', 'Mignardises']
      };
      const c = (k, x) => Object.assign({ zh: D[k][0], en: D[k][1] }, x);
      const wagyu = c('wagyu', { or: true, add: 800 });
      const brioche = c('brioche', { note: { zh: '加點魚子醬 +TWD 380', en: 'Extra caviar +TWD 380' } });
      return [
        { title: { zh: '節日晚餐', en: 'Festive Dinner' }, price: '6,800',
          when: { zh: '12 月 22 日至 1 月 2 日', en: '22 December — 2 January' },
          courses: [c('shrimp'), c('tuna'), c('oyster'), c('foie'), c('truffle'), c('morel'), c('lobster'), c('lamb'), c('duck'), wagyu, c('berry'), brioche, c('mign')],
          pairing: [['wine', { zh: ['6 杯滿杯・TWD 3,000', '6 杯半杯・TWD 2,400'], en: ['6 full glasses · TWD 3,000', '6 half glasses · TWD 2,400'] }],
                    ['na', { zh: ['6 杯・TWD 1,800'], en: ['6 glasses · TWD 1,800'] }]] },
        { title: { zh: '節日午餐', en: 'Festive Lunch' }, price: '4,800',
          when: { zh: '12 月 25 日、26 日・1 月 2 日', en: '25, 26 December · 2 January' },
          courses: [c('shrimp'), c('tuna'), c('oyster'), c('truffle'), c('lobster'), c('lamb'), c('duck'), wagyu, c('berry'), brioche, c('mign')],
          pairing: [['wine', { zh: ['3 杯・TWD 1,800'], en: ['3 glasses · TWD 1,800'] }],
                    ['na', { zh: ['3 杯・TWD 1,200'], en: ['3 glasses · TWD 1,200'] }]] }
      ];
    })(),
    pairName: { wine: { zh: '侍酒師佐餐搭配', en: 'Sommelier Selection' }, na: { zh: '無酒精搭配', en: 'Non-Alcohol Creation' } },
    service: { zh: '價格另加 10% 服務費。', en: 'All prices are subject to a 10% service charge.' }
  };

  /* ───── 工具 ───── */
  const html = s => { const t = document.createElement('template'); t.innerHTML = s.trim(); return t.content.firstElementChild; };
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: 0.12 }) : null;
  const reveal = el => { el.classList.add('reveal'); if (io) io.observe(el); else el.classList.add('in'); };
  const path = location.pathname;
  /* 兩張菜單收合在首頁那一段裡，點了才展開；版型沿用料理頁（.courses／.menu-card） */
  const menuBlock = () => XM.menus.map(m => {
    const li = m.courses.map(c => (c.or ? `<li class="or" aria-hidden="true">${zh ? '或' : 'or'}</li>` : '') +
      `<li>${L(c)}${c.add ? ` <span class="add">+TWD ${c.add}</span>` : ''}${zh ? `<span class="en" lang="en">${c.en}</span>` : ''}${c.note ? `<span class="xm-extra">${L(c.note)}</span>` : ''}</li>`).join('');
    const pair = m.pairing.map(([k, rows]) => `<p><span class="k">${L(XM.pairName[k])}</span><br>${L(rows).join('<br>')}</p>`).join('');
    return `<details class="xm-menu menu-card"><summary>${L(m.title)}</summary><p class="xm-when">${L(m.when)}<br>${zh ? `每位・TWD ${m.price}` : `Per person · TWD ${m.price}`}</p><ol class="courses">${li}</ol>
      <div class="pair"><p class="label">Pairing</p>${pair}</div><p class="xm-fine">${L(XM.service)}</p></details>`;
  }).join('');

  /* ───── 雪（Mo 2026-12-16 挑「A 柔雪」）：每一頁，大小不一的柔焦雪點、有遠近；系統設「減少動態」就不下 ───── */
  if (!document.querySelector('.xm-snow') && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const cv = document.createElement('canvas'); cv.className = 'xm-snow'; cv.setAttribute('aria-hidden', 'true');
    document.body.appendChild(cv);
    const g = cv.getContext('2d'), dot = document.createElement('canvas'); dot.width = dot.height = 64;
    const d = dot.getContext('2d'), r = d.createRadialGradient(32, 32, 0, 32, 32, 32);
    r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.35, 'rgba(248,246,242,.75)'); r.addColorStop(1, 'rgba(248,246,242,0)');
    d.fillStyle = r; d.fillRect(0, 0, 64, 64);
    let W = 0, H = 0, flakes = [], last = 0;
    const make = () => ({ x: Math.random() * W, y: Math.random() * H, d: Math.random(), p: Math.random() * 6.3 });
    const size = () => {
      const k = Math.min(2, window.devicePixelRatio || 1); W = innerWidth; H = innerHeight;
      cv.width = W * k; cv.height = H * k; g.setTransform(k, 0, 0, k, 0, 0);
      const n = Math.round(Math.max(50, Math.min(160, W * H / 7000)));
      while (flakes.length < n) flakes.push(make());
      flakes.length = n;
    };
    size(); addEventListener('resize', size);
    const draw = now => {
      const dt = Math.min(.05, (now - last) / 1000 || 0); last = now; g.clearRect(0, 0, W, H);
      for (const f of flakes) {
        f.y += dt * (12 + f.d * 28); f.p += dt * .9;
        if (f.y > H + 20) { f.y = -20; f.x = Math.random() * W; }
        const s = 3 + f.d * f.d * 16;
        g.globalAlpha = f.d > .8 ? .5 : .4 + f.d * .5;
        g.drawImage(dot, f.x + Math.sin(f.p) * (6 + f.d * 10) - s / 2, f.y - s / 2, s, s);
      }
      requestAnimationFrame(draw);
    };
    requestAnimationFrame(draw);
  }

  /* ───── 全金松枝花圈（Mo 2026-12-16 挑「3」；只用在首頁「聖誕與跨年」那一段）：松針＋金果＋金蝴蝶結，鈴鐺另一張圖會輕輕擺 ───── */
  const wreath = () => {
    let seed = 11; const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const c = document.createElement('canvas'); c.width = c.height = 440;
    const g = c.getContext('2d'), cx = 220, cy = 190, R = 115, tones = ['#8E6C45', '#B98F60', '#D4B183'];
    g.lineCap = 'round';
    for (let i = 0; i < 950; i++) {
      const a = rand() * 6.283, rr = R + (rand() - .5) * 34, x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr, dir = a + 1.57 + (rand() - .5) * 1.7, l = 10 + rand() * 17;
      g.strokeStyle = tones[i % 3]; g.globalAlpha = .55 + rand() * .45; g.lineWidth = 1.8;
      g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(dir) * l, y + Math.sin(dir) * l); g.stroke();
    }
    g.globalAlpha = 1;
    const dot = (x, y, r, col) => { g.fillStyle = col; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
    for (const a of [-1.0, 0.35, 2.5, 3.7]) for (const [dx, dy] of [[0, 0], [11, 5], [3, 12]]) {
      const x = cx + Math.cos(a) * R + dx, y = cy + Math.sin(a) * R + dy; dot(x, y, 6.5, '#E3C595'); dot(x - 2, y - 2, 1.8, 'rgba(255,255,255,.5)');
    }
    const y = cy + R; g.fillStyle = '#C9A063';
    g.beginPath(); g.moveTo(cx, y); g.bezierCurveTo(cx - 62, y - 38, cx - 62, y + 32, cx, y); g.bezierCurveTo(cx + 62, y - 38, cx + 62, y + 32, cx, y); g.fill();
    for (const m of [-1, 1]) { g.beginPath(); g.moveTo(cx + 4 * m, y); g.lineTo(cx + 34 * m, y + 52); g.lineTo(cx + 18 * m, y + 48); g.lineTo(cx + 10 * m, y + 62); g.lineTo(cx - 2 * m, y + 4); g.fill(); }
    dot(cx, y, 9, '#C9A063');
    const b = document.createElement('canvas'); b.width = 80; b.height = 90;
    const h = b.getContext('2d'), u = 21; h.translate(40, 30); h.fillStyle = '#D4AE72';
    h.beginPath(); h.moveTo(-u, u * 1.5); h.bezierCurveTo(-u * .8, -u * .9, u * .8, -u * .9, u, u * 1.5); h.lineTo(u * 1.35, u * 1.9); h.lineTo(-u * 1.35, u * 1.9); h.closePath(); h.fill();
    h.beginPath(); h.arc(0, u * 2.25, u * .33, 0, 7); h.fill();
    h.fillStyle = 'rgba(255,240,210,.6)'; h.beginPath(); h.ellipse(-u * .4, u * .55, u * .14, u * .55, .2, 0, 7); h.fill();
    return `<span class="xm-wreath"><img src="${c.toDataURL()}" alt=""><img class="xm-bell" src="${b.toDataURL()}" alt=""></span>`;
  };

  /* ───── 首頁 ───── */
  if (document.body.classList.contains('home')) {
    const hero = qs('.hero');
    if (hero) {
      /* 幾點燈：位置固定（不用亂數，每次看到的一樣） */
      const dots = [[12,22,5.2,0],[24,12,6.1,.8],[80,16,5.6,1.4],[90,30,6.4,.3],[8,48,5.8,2.1],[93,52,5.3,1.1],[18,70,6.2,.6],[84,74,5.5,1.9],[34,86,6,.2],[66,88,5.7,1.6],[50,8,6.3,2.4],[6,88,5.4,.9],[95,90,6.1,1.3]];
      const lights = html('<div class="xm-lights" aria-hidden="true">' + dots.map(d => `<i style="left:${d[0]}%;top:${d[1]}%;--d:${d[2]}s;--t:${d[3]}s"></i>`).join('') + '</div>');
      hero.insertBefore(lights, hero.firstChild);
      const line = qs('.line', hero);
      if (line) line.insertAdjacentElement('afterend', html(`<p class="xm-note" aria-hidden="true">${L(XM.heroNote)}</p>`));
    }
    const H = XM.home;
    const sec = html(`<section class="mod xm">
      <div class="xm-ring">${wreath()}</div>
      <p class="label">${L(H.label)}</p>
      <p class="xm-dates">${L(H.dates)}</p>
      ${L(H.body).map(b => `<p>${b}</p>`).join('')}
      ${menuBlock()}
      <p class="btns"><a class="btn" href="reservation.html">${L(H.btn)}</a></p>
    </section>`);
    /* 放在「訂位」段之前（找標籤是訂位／Reservations 的那一段）；找不到就放獎項之前 */
    const target = [...document.querySelectorAll('main > .mod')].find(m => /^(訂位|Reservations)$/i.test((qs('.label', m) || {}).textContent || '')) || qs('main > .awards');
    if (target) { target.parentNode.insertBefore(sec, target); reveal(sec); }
  }

  /* ───── 訂位頁：營業時間那段之後加一小段提醒 ───── */
  if (/reservation(\.html)?\/?$/.test(path)) {
    const R = XM.reservation;
    const hours = [...document.querySelectorAll('main > .mod')].find(m => /^(營業時間|Hours)$/i.test((qs('.label', m) || {}).textContent || ''));
    const sec = html(`<section class="mod xm"><p class="label">${L(R.label)}</p>${L(R.body).map(b => `<p>${b}</p>`).join('')}<p class="btns"><a class="btn" href="cuisine.html">${L(R.btn)}</a></p></section>`);
    if (hours) { hours.insertAdjacentElement('afterend', sec); reveal(sec); }
  }

  /* ───── 料理頁：節日菜單放在平日菜單之前 ───── */
  if (/cuisine(\.html)?\/?$/.test(path)) {
    const C = XM.cuisine, head = qs('.page-head');
    const sec = html(`<section class="mod xm"><p class="label">${L(C.label)}</p>${L(C.body).map(b => `<p>${b}</p>`).join('')}${menuBlock()}</section>`);
    if (head) { head.insertAdjacentElement('afterend', sec); reveal(sec); }
  }

  /* ───── 消息頁：最新一則放在頁首之後 ───── */
  if (/news(\.html)?\/?$/.test(path)) {
    const N = XM.news;
    const sec = html(`<section class="mod news xm"><p class="sub">${L(N.sub)}</p><h2>${L(N.title)}</h2>
      ${L(N.body).map(b => `<p>${b}</p>`).join('')}<p class="btns"><a class="btn" href="reservation.html">${L(N.btn)}</a></p></section>`);
    const head = qs('.page-head');
    if (head) { head.insertAdjacentElement('afterend', sec); reveal(sec); }
  }
};
/* 載入時 DOM 可能還沒好（head 動態插入），等 DOMContentLoaded——那時 v5.js 也已經跑完 */
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', __xmasRun); else __xmasRun();
