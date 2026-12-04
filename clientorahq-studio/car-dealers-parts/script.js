// Applies config.js and the link (?name=&city=&phone=) to the page, then builds the niche features.
(function () {
  const site = Object.assign({}, window.SITE);
  const q = new URLSearchParams(location.search);
  for (const key of ['name', 'city', 'phone']) {
    const v = (q.get(key) || '').trim().slice(0, 80);
    if (v) site[key] = v;
  }
  const nameFromLink = !!(q.get('name') || '').trim();
  if ((q.get('phone') || '').trim()) {
    // A Pakistani number like 0300-1234567 becomes 923001234567 for WhatsApp.
    const digits = site.phone.replace(/\D/g, '');
    if (digits) site.whatsapp = digits.startsWith('0') ? '92' + digits.slice(1) : digits;
  }
  site.fullAddress = site.address ? `${site.address}, ${site.city}` : site.city;

  document.title = `${site.name}: ${(site.kind || 'cars and parts').toLowerCase()} in ${site.city}`;
  document.querySelectorAll('[data-field]').forEach((el) => {
    const v = site[el.dataset.field];
    if (v != null) el.textContent = v; // textContent: link values can never inject HTML
  });

  const wa = (text) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
  const tel = `tel:${site.phone.replace(/[^\d+]/g, '')}`;
  document.querySelectorAll('[data-link]').forEach((a) => {
    const kind = a.dataset.link;
    if (kind === 'whatsapp') a.href = wa(`Hello ${site.name}, I found you on your website.`);
    if (kind === 'whatsapp-ask') a.href = wa(`Hello ${site.name}, I am looking for something that is not on your website: `);
    if (kind === 'call') a.href = tel;
    if (kind === 'email') a.href = `mailto:${site.email}`;
    if (kind === 'map') a.href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(`${site.name} ${site.city}`);
  });
  // The demo email is not the shop's own: hide it when the link gives a name.
  const em = document.getElementById('email-line');
  if (em && nameFromLink) em.hidden = true;

  const c = site.colors || {};
  const root = document.documentElement.style;
  if (c.accent) root.setProperty('--accent', c.accent);
  if (c.accentText) root.setProperty('--accent-text', c.accentText);
  if (c.base) root.setProperty('--base', c.base);
  if (c.light) root.setProperty('--light', c.light);

  // Inline validation: the message sits under the field and clears as soon as the field is fixed.
  const MSG = { Name: 'Enter your name.', Phone: 'Enter a phone number we can call back.', Model: 'Enter the model and engine.', Part: 'Tell us which part you need.', Message: 'Write what you are looking for.' };
  const fieldMsg = (inp) => {
    const v = inp.value.trim();
    if (!v) return MSG[inp.name] || `Fill in ${inp.name.toLowerCase()}.`;
    if (inp.type === 'tel' && v.replace(/\D/g, '').length < 10) return 'Enter the full number, e.g. 0300 1234567.';
    return '';
  };
  let feId = 0;
  const markField = (inp, msg) => {
    const wrap = inp.closest('.fld') || inp.parentNode;
    let m = wrap.querySelector('.field-err');
    if (!m) { m = document.createElement('span'); m.className = 'field-err'; m.id = `fe-${++feId}`; wrap.appendChild(m); }
    m.textContent = msg; m.hidden = !msg;
    if (msg) { inp.setAttribute('aria-invalid', 'true'); inp.setAttribute('aria-describedby', m.id); } else { inp.removeAttribute('aria-invalid'); inp.removeAttribute('aria-describedby'); }
  };
  const checkForm = (form) => {
    let first = null;
    form.querySelectorAll('input[required], textarea[required], select[required]').forEach((inp) => {
      if (inp.closest('[hidden]')) { markField(inp, ''); return; }
      const msg = fieldMsg(inp);
      markField(inp, msg);
      if (msg && !first) first = inp;
      if (!inp.dataset.watch) { inp.dataset.watch = '1'; inp.addEventListener('input', () => { if (inp.hasAttribute('aria-invalid')) markField(inp, fieldMsg(inp)); }); }
    });
    return first;
  };

  // Forms with data-whatsapp send every filled field as one WhatsApp message, then show a sent note.
  document.querySelectorAll('form[data-whatsapp]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const ok = form.querySelector('.sent');
      if (ok) ok.hidden = true;
      const bad = checkForm(form);
      if (bad) { bad.focus(); return; }
      const lines = [...new FormData(form)].filter(([, v]) => String(v).trim()).map(([k, v]) => `${k}: ${v}`);
      window.open(wa(`${form.dataset.whatsapp}\n${lines.join('\n')}`), '_blank', 'noopener');
      if (ok) { ok.hidden = false; ok.classList.remove('pop'); void ok.offsetWidth; ok.classList.add('pop'); }
    });
  });

  window.SITE_LIVE = site;

  // ---------- helpers ----------
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };
  const NS = 'http://www.w3.org/2000/svg';
  const icon = (name, cls) => {
    const s = document.createElementNS(NS, 'svg');
    s.setAttribute('class', 'ic' + (cls ? ' ' + cls : ''));
    s.setAttribute('aria-hidden', 'true');
    const u = document.createElementNS(NS, 'use');
    u.setAttribute('href', '#i-' + name);
    s.appendChild(u);
    return s;
  };
  const num = (v) => (Number.isFinite(+v) ? +v : 0);
  const fmt = (n, d = 0) => num(n).toLocaleString('en-PK', { maximumFractionDigits: d });
  const rs = (n) => `Rs ${fmt(n)}`;
  // Unsplash URLs resize with the w= parameter; other image links are used as they are.
  const isUns = (url) => /images\.unsplash\.com/.test(url);
  const sized = (url, w) => {
    if (!isUns(url)) return url;
    if (/[?&]w=\d+/.test(url)) return url.replace(/([?&])w=\d+/, `$1w=${w}`);
    return url + (url.includes('?') ? '&' : '?') + `w=${w}&q=70&auto=format&fit=crop`;
  };
  const setImg = (img, src, alt, sizes) => {
    if (!img || !src) return;
    img.src = sized(src, 1000);
    if (isUns(src)) {
      img.srcset = [600, 1000, 1600].map((w) => `${sized(src, w)} ${w}w`).join(', ');
      img.sizes = sizes;
    }
    img.alt = alt || '';
  };

  // Photos from config.js (the hero is also in the HTML so it starts loading at once).
  const im = site.images || {};
  const hero = document.getElementById('hero-img');
  if (hero && im.hero) {
    if (sized(im.hero.src, 1600) !== hero.getAttribute('src')) setImg(hero, im.hero.src, im.hero.alt, '100vw');
    else hero.alt = im.hero.alt || '';
  }
  if (im.lot) setImg(document.getElementById('img-lot'), im.lot.src, im.lot.alt, '100vw');

  // Background videos: SD under 768 px, HD above. No video at all (the photo stays) with reduced motion
  // or data saver; paused while off screen; removed if it fails, so the photo always shows.
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const saveData = !!(navigator.connection && navigator.connection.saveData);
  const bgVideo = (v, cfg, poster, lazy) => {
    if (!v) return;
    if (!cfg || !(cfg.sd || cfg.hd) || reduced || saveData || !('IntersectionObserver' in window)) { v.remove(); return; }
    const src = window.innerWidth < 768 ? cfg.sd || cfg.hd : cfg.hd || cfg.sd;
    v.muted = true; v.defaultMuted = true; v.playsInline = true; v.loop = true;
    // The poster reuses the size of the photo the browser already picked, so nothing loads twice.
    const setPoster = () => { const src = (poster && poster.currentSrc) || ''; if (src) v.poster = src; };
    v.addEventListener('playing', () => v.classList.add('on'));
    v.addEventListener('error', () => v.remove());
    let loaded = false;
    const load = () => { if (!loaded) { loaded = true; setPoster(); v.src = src; } };
    if (!lazy) load();
    new IntersectionObserver(([en]) => {
      if (en.isIntersecting) { load(); const p = v.play(); if (p && p.catch) p.catch(() => {}); } else if (loaded) v.pause();
    }, { rootMargin: lazy ? '200px 0px' : '0px' }).observe(v.parentNode);
  };
  const vids = site.videos || {};
  bgVideo(document.getElementById('hero-video'), vids.hero, hero, false);
  bgVideo(document.getElementById('band-video'), vids.services, document.getElementById('img-lot'), true);

  // Count a number up when it first shows (used for the stock counts and the instalment).
  const countTo = (node, to, render, ms = 700) => {
    if (reduced || !node.isConnected) { node.textContent = render(to); return; }
    const from = Number(node.dataset.val || 0);
    node.dataset.val = to;
    const t0 = performance.now();
    const step = (t) => {
      const k = Math.min(1, (t - t0) / ms);
      const e = 1 - Math.pow(1 - k, 3);
      node.textContent = render(from + (to - from) * e);
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  if (im.sell) setImg(document.getElementById('img-sell'), im.sell.src, im.sell.alt, '(min-width: 900px) 45vw, 92vw');

  // Section videos (config videos.sections): video-kit.js loads each one only when it nears the screen.
  // The photo underneath is the poster and stays when the video is off (reduced motion, data saver, error).
  const secs = vids.sections || {};
  const sellVid = document.getElementById('sell-video');
  if (sellVid) {
    const c = secs.sell;
    if (!c || !(c.sd || c.hd)) sellVid.remove();
    else {
      sellVid.dataset.sd = c.sd || ''; sellVid.dataset.hd = c.hd || '';
      const p = document.getElementById('img-sell');
      if (p && p.getAttribute('src')) sellVid.dataset.poster = sized(p.getAttribute('src'), 1000);
    }
  }

  // Trust strip under the hero buttons.
  const trust = document.getElementById('trust');
  (site.trust || []).forEach((t) => {
    const li = el('li');
    li.append(icon('check'), document.createTextNode(t));
    trust.appendChild(li);
  });

  // Proof row: average stars from the reviews, and the reply time.
  const proof = document.getElementById('proof');
  const rv = site.reviews || [];
  if (rv.length) {
    const avg = rv.reduce((a, r) => a + (Number(r.stars) || 5), 0) / rv.length;
    const rate = el('span', 'rate');
    const st = el('span', 'stars');
    st.setAttribute('role', 'img');
    st.setAttribute('aria-label', `${avg.toFixed(1)} out of 5 stars`);
    for (let i = 0; i < 5; i++) st.appendChild(icon('star', i < Math.round(avg) ? 'on' : ''));
    rate.append(st, el('b', '', avg.toFixed(1)), el('span', '', `from ${rv.length} sample reviews`));
    proof.appendChild(rate);
  }
  if (site.replyTime) { const r = el('span', 'reply'); r.append(el('i', 'live'), el('span', '', site.replyTime)); proof.appendChild(r); }

  // Showroom hours.
  const hours = document.getElementById('hours');
  (site.hours || []).forEach(([d, t]) => {
    const row = el('div');
    row.append(el('dt', '', d), el('dd', '', t));
    hours.appendChild(row);
  });

  // ---------- feature 1: stock listings with filters ----------
  const TYPES = { car: ['Car', 'Cars', 'car'], bike: ['Bike', 'Bikes', 'bike'], part: ['Part', 'Parts & tyres', 'tyre'] };
  const listings = (site.listings || []).filter((l) => TYPES[l.type]);
  const rupees = (l) => (l.type === 'part' ? num(l.priceRs) : num(l.price) * 100000);
  const cards = document.getElementById('cards');
  const count = document.getElementById('count');
  const sortSel = document.getElementById('sort');
  const tabs = [...document.querySelectorAll('.tab')];
  let filter = '';

  function card(l, i) {
    const vehicle = l.type !== 'part';
    const a = el('article', 'lot');
    a.style.animationDelay = `${Math.min(i, 6) * 55}ms`;
    const ph = el('div', 'ph');
    if (l.img) {
      const img = el('img');
      img.width = 1000;
      img.height = 667;
      img.loading = 'lazy';
      img.decoding = 'async';
      setImg(img, l.img, l.alt || l.title, '(min-width: 1200px) 380px, (min-width: 700px) 45vw, 92vw');
      img.addEventListener('load', () => { img.dataset.in = '1'; });
      if (img.complete && img.naturalWidth) img.dataset.in = '1';
      ph.appendChild(img);
    }
    const kt = el('span', 'ktag');
    kt.append(icon(TYPES[l.type][2]), document.createTextNode(TYPES[l.type][0]));
    ph.append(kt, el('span', 'sample', 'Sample listing'));

    // The price sits on a windscreen-style sticker.
    const st = el('div', 'sticker');
    if (vehicle) st.append(el('span', '', 'Demand'), el('strong', '', `Rs ${fmt(l.price, 2)}`), el('small', '', 'lakh'));
    else st.append(el('span', '', l.priceNote || 'Price'), el('strong', '', rs(l.priceRs)));
    ph.appendChild(st);

    const b = el('div', 'lb');
    const h = el('h3');
    h.append(document.createTextNode(l.title));
    if (vehicle && l.year) h.append(' ', el('span', 'yr', String(l.year)));
    b.appendChild(h);
    if (l.note) b.appendChild(el('p', 'lnote', l.note));
    const specs = el('dl', 'specs');
    const spec = (ic, k, v) => {
      if (v == null || v === '') return;
      const d = el('div');
      const dt = el('dt');
      dt.append(icon(ic), el('span', '', k));
      d.append(dt, el('dd', '', String(v)));
      specs.appendChild(d);
    };
    if (vehicle) {
      spec('gauge', 'Driven', l.km != null ? `${fmt(l.km)} km` : '');
      spec('fuel', 'Fuel', l.fuel);
      spec('gear', 'Gearbox', l.gear);
    } else {
      spec('tag', 'Condition', l.condition);
      spec('car', 'Fits', l.fits);
    }
    b.appendChild(specs);

    const pa = el('div', 'pa');
    const ask = el('a', 'btn btn-wa');
    ask.append(icon('wa'), document.createTextNode('Ask on WhatsApp'));
    const what = vehicle ? `${l.title} ${l.year || ''} (${fmt(l.km)} km, Rs ${fmt(l.price, 2)} lakh)` : `${l.title} (${rs(l.priceRs)} ${l.priceNote || ''})`;
    ask.href = wa(`Hello ${site.name}, I saw the ${what.replace(/\s+/g, ' ').trim()} on your website. Is it still available?`);
    ask.target = '_blank';
    ask.rel = 'noopener';
    ask.setAttribute('aria-label', `Ask on WhatsApp about the ${l.title}${l.year ? ' ' + l.year : ''}`);
    pa.appendChild(ask);
    if (l.type === 'car') {
      const lo = el('button', 'round');
      lo.type = 'button';
      lo.title = 'Estimate the instalment';
      lo.setAttribute('aria-label', `Estimate the monthly instalment for the ${l.title} ${l.year || ''}`);
      lo.appendChild(icon('calc'));
      lo.addEventListener('click', () => {
        lPrice.value = Math.round(rupees(l));
        loan();
        document.getElementById('loan').scrollIntoView({ block: 'start' });
        lPrice.focus({ preventScroll: true });
      });
      pa.appendChild(lo);
    }
    b.appendChild(pa);
    a.append(ph, b);
    return a;
  }

  function render() {
    let list = listings.filter((l) => !filter || l.type === filter);
    const s = sortSel.value;
    list = list.slice().sort((x, y) => {
      if (s === 'low') return rupees(x) - rupees(y);
      if (s === 'high') return rupees(y) - rupees(x);
      if (s === 'new') return num(y.year) - num(x.year);
      return 0;
    });
    cards.innerHTML = '';
    list.forEach((l, i) => cards.appendChild(card(l, i)));
    count.textContent = `${list.length} ${list.length === 1 ? 'listing' : 'listings'}.`;
  }
  function setFilter(t) {
    filter = t;
    tabs.forEach((b) => {
      const on = b.dataset.type === t;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', String(on));
    });
    render();
  }
  // Smooth change between tabs: View Transitions where the browser has them, the cards' fade-in otherwise.
  const swap = (t) => {
    if (document.startViewTransition && !reduced) { cards.classList.add('vt'); document.startViewTransition(() => setFilter(t)).finished.finally(() => cards.classList.remove('vt')); }
    else setFilter(t);
  };
  tabs.forEach((b) => b.addEventListener('click', () => swap(b.dataset.type)));
  sortSel.addEventListener('change', render);

  // Hero quick tiles: one per kind of stock, with a live count.
  const quick = document.getElementById('quick');
  Object.keys(TYPES).forEach((t) => {
    const n = listings.filter((l) => l.type === t).length;
    if (!n) return;
    const b = el('button', 'qt');
    b.type = 'button';
    const tx = el('span', 'qt-tx');
    const cnt = el('small');
    const nEl = el('b', 'cnt', '0');
    cnt.append(nEl, document.createTextNode(' on the lot'));
    tx.append(el('strong', '', TYPES[t][1]), cnt);
    setTimeout(() => countTo(nEl, n, (v) => String(Math.round(v)), 900), 500);
    b.append(icon(TYPES[t][2], 'qt-ic'), tx, icon('right', 'qt-go'));
    b.addEventListener('click', () => {
      swap(t);
      document.getElementById('stock').scrollIntoView();
    });
    quick.appendChild(b);
  });
  render();

  // ---------- services over the lot photo ----------
  const svcs = document.getElementById('svcs');
  (site.services || []).forEach(([t, d]) => {
    const li = el('li', 'reveal');
    li.append(el('strong', '', t), el('span', '', d));
    svcs.appendChild(li);
  });

  // ---------- feature 3a: car loan instalment estimate ----------
  const L = site.loan || {};
  const lPrice = document.getElementById('l-price');
  const lDown = document.getElementById('l-down');
  const lDownOut = document.getElementById('l-down-out');
  const lYears = document.getElementById('l-years');
  const lRate = document.getElementById('l-rate');
  const lMonth = document.getElementById('l-month');
  const lShare = document.getElementById('l-share');
  const lOut = document.getElementById('l-out');
  const dial = document.getElementById('dial-fill');
  lPrice.value = L.price || 3000000;
  lDown.value = L.downPct || 30;
  lYears.value = String(Math.min(5, Math.max(1, Math.round(L.years || 5))));
  lRate.value = L.ratePct != null ? L.ratePct : 16;
  const row = (dl, k, v) => {
    const d = el('div');
    d.append(el('dt', '', k), el('dd', '', v));
    dl.appendChild(d);
  };
  function loan() {
    const price = Math.max(0, num(lPrice.value));
    const dp = Math.min(100, Math.max(0, num(lDown.value)));
    const n = Math.round(num(lYears.value)) * 12;
    const r = Math.max(0, num(lRate.value)) / 100 / 12;
    lDownOut.textContent = `${dp}%`;
    dial.style.strokeDasharray = `${100 - dp} 100`;
    lOut.innerHTML = '';
    if (!price || n < 1) {
      lMonth.textContent = 'Enter a price';
      lMonth.dataset.val = 0;
      lShare.textContent = '';
      return;
    }
    const downAmt = (price * dp) / 100;
    const fin = price - downAmt;
    const monthly = r ? (fin * r) / (1 - Math.pow(1 + r, -n)) : fin / n;
    countTo(lMonth, Math.round(monthly), (v) => rs(Math.round(v)), 450);
    lShare.textContent = `for ${n} months, ${100 - dp}% financed`;
    row(lOut, 'Down payment', rs(downAmt));
    row(lOut, 'Loan amount', rs(fin));
    row(lOut, 'Total of instalments', rs(Math.round(monthly * n)));
  }
  [lPrice, lDown, lYears, lRate].forEach((n) => n.addEventListener('input', loan));
  loan();

  // ---------- feature 3b: tyre size finder ----------
  const sizes = site.tyreSizes || [];
  const levels = site.tyreLevels || ['Economy', 'Mid-range', 'Premium'];
  const tSel = document.getElementById('t-size');
  const tCode = document.getElementById('t-code');
  const tAlt = document.getElementById('t-alt');
  const tOpts = document.getElementById('t-opts');
  const tAsk = document.getElementById('t-ask');
  let level = 1;
  sizes.forEach((s, i) => tSel.appendChild(new Option(s.label, String(i))));
  if (sizes.length > 1) tSel.value = '1';
  function tyres() {
    const s = sizes[num(tSel.value)];
    if (!s) return;
    tCode.textContent = s.size;
    tAlt.textContent = s.alt ? `Also common: ${s.alt}` : '';
    tOpts.innerHTML = '';
    const per = s.per || 4;
    (s.prices || []).forEach((p, i) => {
      const li = el('li');
      const lab = el('label', 'topt');
      const inp = el('input');
      inp.type = 'radio';
      inp.name = 'tyre-level';
      inp.value = String(i);
      inp.checked = i === Math.min(level, s.prices.length - 1);
      inp.addEventListener('change', () => {
        level = i;
        askLink();
      });
      const tx = el('span', 'topt-in');
      tx.append(el('b', '', levels[i] || `Option ${i + 1}`), el('span', 'topt-each', `${rs(p)} each`), el('span', 'topt-set', `${rs(p * per)} for ${per}`));
      lab.append(inp, tx);
      li.appendChild(lab);
      tOpts.appendChild(li);
    });
    askLink();
  }
  function askLink() {
    const s = sizes[num(tSel.value)];
    const i = Math.min(level, (s.prices || []).length - 1);
    const per = s.per || 4;
    tAsk.href = wa(`Hello ${site.name}, I need tyres for my ${s.label.toLowerCase()}. Size ${s.size}, ${levels[i] || ''} level (about ${rs(s.prices[i])} each, ${per} tyres). Please confirm the price and stock.`);
  }
  tSel.addEventListener('change', tyres);
  tyres();

  // ---------- feature 2: sell your car / bike, or find a part ----------
  const sf = document.getElementById('sell-form');
  const veh = document.getElementById('sf-veh');
  const part = document.getElementById('sf-part');
  const demand = document.getElementById('sf-demand');
  const modelT = document.getElementById('sf-model-t');
  function sellMode() {
    const v = (sf.querySelector('input[type=radio]:checked') || {}).value || '';
    const isPart = /part/i.test(v);
    veh.hidden = isPart;
    demand.hidden = isPart;
    part.hidden = !isPart;
    part.querySelector('input').required = isPart;
    modelT.textContent = isPart ? 'Your car or bike (e.g. 1300cc sedan 2016)' : /bike/i.test(v) ? 'Model and engine (e.g. 125cc motorcycle)' : 'Model and engine (e.g. 1300cc sedan)';
    // Fields that do not apply are cleared so they do not go into the message.
    if (isPart) [...veh.querySelectorAll('input'), demand.querySelector('input')].forEach((n) => (n.value = ''));
    else part.querySelector('input').value = '';
  }
  sf.querySelectorAll('input[type=radio]').forEach((r) => r.addEventListener('change', sellMode));
  sellMode();

  // ---------- steps and reviews ----------
  const steps = document.getElementById('steps');
  (site.steps || []).forEach(([t, d]) => {
    const li = el('li', 'reveal');
    li.append(el('strong', '', t), el('span', '', d));
    steps.appendChild(li);
  });

  const revs = document.getElementById('revs');
  (site.reviews || []).forEach((r) => {
    const q2 = el('blockquote', 'rev');
    const stars = el('div', 'stars');
    const n = Math.max(0, Math.min(5, Math.round(r.stars || 5)));
    stars.setAttribute('role', 'img');
    stars.setAttribute('aria-label', `${n} out of 5 stars`);
    for (let i = 0; i < 5; i++) stars.appendChild(icon('star', i < n ? 'on' : ''));
    const f = el('footer');
    const who = el('span', 'who');
    who.append(el('b', '', r.who), el('span', '', r.what || ''));
    f.append(who, el('small', '', 'Sample review: replace with a real one.'));
    q2.append(stars, el('p', '', `“${r.text}”`), f);
    revs.appendChild(q2);
  });
  const stepRev = (dir) => {
    const first = revs.firstElementChild;
    if (first) revs.scrollBy({ left: dir * (first.getBoundingClientRect().width + 16), behavior: 'smooth' });
  };
  document.getElementById('rv-prev').addEventListener('click', () => stepRev(-1));
  document.getElementById('rv-next').addEventListener('click', () => stepRev(1));

  // ---------- header on scroll and reveal on scroll ----------
  const bars = [document.getElementById('bar'), document.getElementById('mbar')];
  const heroSec = document.getElementById('top');
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => bars.forEach((b) => b.classList.toggle('show', !e.isIntersecting)), { rootMargin: '-120px 0px 0px 0px' }).observe(heroSec);
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    }), { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach((n) => io.observe(n));
  } else {
    bars.forEach((b) => b.classList.add('show'));
    document.querySelectorAll('.reveal').forEach((n) => n.classList.add('in'));
  }
})();

// When the link names another city (?city=Karachi), the demo's own sample places (an address or a review
// "from Rawalpindi") must not show the demo city: they read as the link's city instead (4 Dec 2026).
(function () {
  var city = (new URLSearchParams(location.search).get('city') || '').trim();
  if (!city || /^(rawalpindi|islamabad)$/i.test(city)) return;
  var rx = /\b(Rawalpindi|Islamabad)(\s*(\/|and|&|,)\s*(Rawalpindi|Islamabad))?\b/g;
  function fix(root) {
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var node;
    while ((node = walker.nextNode())) {
      if (node.parentNode && /^(SCRIPT|STYLE|NOSCRIPT)$/.test(node.parentNode.nodeName)) continue;
      if (rx.test(node.nodeValue)) { rx.lastIndex = 0; node.nodeValue = node.nodeValue.replace(rx, city); }
      rx.lastIndex = 0;
    }
    var t = document.title.replace(rx, city);
    if (t !== document.title) document.title = t;
  }
  function start() {
    fix(document.body);
    // Tabs, carousels and forms render text later: fix what they add too
    new MutationObserver(function (list) {
      list.forEach(function (m) { m.addedNodes.forEach(function (n) { if (n.nodeType === 1) fix(n); else if (n.nodeType === 3 && n.parentNode) fix(n.parentNode); }); });
    }).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
