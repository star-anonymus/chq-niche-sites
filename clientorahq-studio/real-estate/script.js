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

  document.title = `${site.name}, property dealers in ${site.city}`;
  document.querySelectorAll('[data-field]').forEach((el) => {
    const v = site[el.dataset.field];
    if (v != null) el.textContent = v; // textContent: link values can never inject HTML
  });

  const wa = (text) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
  const tel = `tel:${site.phone.replace(/[^\d+]/g, '')}`;
  document.querySelectorAll('[data-link]').forEach((a) => {
    const kind = a.dataset.link;
    if (kind === 'whatsapp') a.href = wa(`Hello ${site.name}, I found you on your website.`);
    if (kind === 'call') a.href = tel;
    if (kind === 'email') a.href = `mailto:${site.email}`;
    if (kind === 'map') a.href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(`${site.name} ${site.city}`);
  });
  // The demo email is not the shop's own: hide it when the link gives a name.
  const em = document.getElementById('email-line');
  if (em && nameFromLink) em.hidden = true;

  const root = document.documentElement.style;
  root.setProperty('--primary', site.colors.primary);
  root.setProperty('--dark', site.colors.dark);
  root.setProperty('--light', site.colors.light);

  // Inline checks: each required field shows its own message under it (text from data-err).
  const fieldOk = (f) => {
    const v = String(f.value || '').trim();
    if (!v) return false;
    if (f.dataset.kind === 'phone') return v.replace(/\D/g, '').length >= 10;
    return true;
  };
  const showErr = (f, on) => {
    const box = f.closest('.fld') || f.parentNode;
    let m = box.querySelector('.msg');
    if (on && !m) {
      m = document.createElement('span');
      m.className = 'msg';
      m.id = `err-${f.name.replace(/\W+/g, '-').toLowerCase()}-${Math.random().toString(36).slice(2, 6)}`;
      box.appendChild(m);
    }
    if (m) {
      m.textContent = on ? f.dataset.err || 'Fill in this field.' : '';
      m.hidden = !on;
    }
    box.classList.toggle('bad', on);
    if (on) { f.setAttribute('aria-invalid', 'true'); f.setAttribute('aria-describedby', m.id); }
    else { f.removeAttribute('aria-invalid'); f.removeAttribute('aria-describedby'); }
  };
  // After WhatsApp opens, the form says so and offers to send again.
  const showSent = (form) => {
    let ok = form.querySelector('.sent');
    if (!ok) {
      ok = document.createElement('p');
      ok.className = 'sent';
      ok.setAttribute('role', 'status');
      form.appendChild(ok);
    }
    ok.textContent = 'WhatsApp opened with your details. If it did not open, tap the button again.';
    ok.hidden = false;
  };
  // Forms with data-whatsapp send every filled field as one WhatsApp message.
  document.querySelectorAll('form[data-whatsapp]').forEach((form) => {
    const req = [...form.querySelectorAll('[required]')];
    req.forEach((f) => {
      f.addEventListener('blur', () => { if (f.value.trim() || f.getAttribute('aria-invalid')) showErr(f, !fieldOk(f)); });
      f.addEventListener('input', () => { if (f.getAttribute('aria-invalid') && fieldOk(f)) showErr(f, false); });
    });
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const bad = req.filter((f) => !fieldOk(f));
      req.forEach((f) => showErr(f, bad.includes(f)));
      if (bad.length) { bad[0].focus(); return; }
      const lines = [...new FormData(form)].filter(([, v]) => String(v).trim()).map(([k, v]) => `${k}: ${v}`);
      window.open(wa(`${form.dataset.whatsapp}\n${lines.join('\n')}`), '_blank', 'noopener');
      showSent(form);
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
  const money = (lakh) => (lakh >= 100 ? [`Rs ${fmt(lakh / 100, 2)}`, 'crore'] : [`Rs ${fmt(lakh, 2)}`, 'lakh']);
  // Unsplash URLs resize with the w= parameter; other image links are used as they are.
  const sized = (url, w) => (/images\.unsplash\.com/.test(url) ? url.replace(/([?&])w=\d+/, `$1w=${w}`) : url);
  // Photos fade in over a soft placeholder once loaded (no layout shift: every box has a fixed ratio).
  const loaded = (img) => {
    const done = () => img.classList.add('ok');
    if (img.complete && img.naturalWidth) done();
    else { img.addEventListener('load', done, { once: true }); img.addEventListener('error', done, { once: true }); }
  };
  const setImg = (img, url, alt, sizes) => {
    if (!img || !url) return;
    img.classList.add('fade-img');
    loaded(img);
    img.src = sized(url, 1000);
    if (/images\.unsplash\.com/.test(url)) {
      img.srcset = [600, 1000, 1600].map((w) => `${sized(url, w)} ${w}w`).join(', ');
      img.sizes = sizes;
    }
    img.alt = alt || '';
  };

  // Photos from config.js (the hero is also in the HTML so it starts loading at once).
  const im = site.images || {};
  const hero = document.getElementById('hero-img');
  if (hero && im.hero && hero.getAttribute('src') !== im.hero) setImg(hero, im.hero, im.heroAlt, '100vw');
  else if (hero && im.heroAlt) hero.alt = im.heroAlt;
  setImg(document.getElementById('img-aerial'), im.aerial, '', '100vw');
  setImg(document.getElementById('img-interior'), im.interior, im.interiorAlt, '(min-width: 900px) 45vw, 90vw');
  setImg(document.getElementById('img-poolside'), im.poolside, im.poolsideAlt, '(min-width: 900px) 25vw, 50vw');
  setImg(document.getElementById('img-exterior'), im.exterior, im.exteriorAlt, '(min-width: 900px) 1170px, 100vw');

  // Trust strip under the hero buttons.
  const trust = document.getElementById('trust');
  (site.trust || []).forEach((t) => {
    const li = el('li');
    li.append(icon('check'), document.createTextNode(t));
    trust.appendChild(li);
  });

  // ---------- hero video (and one in the sell section) ----------
  // Phones get the small file, wider screens the HD one. No video at all when the visitor asks for
  // reduced motion or data saving: the photo underneath stays. It pauses whenever it is off screen.
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches || !!(navigator.connection && navigator.connection.saveData);
  const vids = site.videos || {};
  function startVideo(v, clip, poster) {
    if (!v) return;
    if (calm || !clip || !(clip.sd || clip.hd)) { v.remove(); return; }
    const src = innerWidth < 768 ? clip.sd || clip.hd : clip.hd || clip.sd;
    if (poster) v.poster = poster;
    v.muted = true;
    v.addEventListener('playing', () => v.classList.add('on'));
    v.addEventListener('error', () => v.remove());
    let started = false;
    const run = (show) => {
      if (show && !started) { started = true; v.src = src; }
      if (show) { const p = v.play(); if (p && p.catch) p.catch(() => {}); } else if (started) v.pause();
    };
    if ('IntersectionObserver' in window) new IntersectionObserver(([e]) => run(e.isIntersecting), { rootMargin: '120px 0px' }).observe(v.parentNode);
    else run(true);
  }
  startVideo(document.getElementById('hero-vid'), vids.hero, im.hero);
  startVideo(document.getElementById('interior-vid'), vids.interior, im.interior && sized(im.interior, 1000));
  // Section videos: the URLs come from config.js (videos.sections); video-kit.js plays them only when they are
  // near the screen and never under reduced motion or data saving. Without a clip the photo underneath stays.
  const secVids = vids.sections || {};
  const secPoster = { societies: im.aerial && sized(im.aerial, 1000), how: im.exterior && sized(im.exterior, 1000) };
  document.querySelectorAll('video[data-vk-key]').forEach((v) => {
    const c = secVids[v.dataset.vkKey];
    if (!c || !(c.sd || c.hd)) { v.remove(); return; }
    v.dataset.sd = c.sd || '';
    v.dataset.hd = c.hd || '';
    if (secPoster[v.dataset.vkKey]) v.dataset.poster = secPoster[v.dataset.vkKey];
  });

  // ---------- at-a-glance row: sample rating and open now ----------
  const proof = document.getElementById('proof');
  const revList = site.reviews || [];
  if (proof && revList.length) {
    const avg = revList.reduce((a, r) => a + Math.max(0, Math.min(5, num(r.stars) || 5)), 0) / revList.length;
    const li = el('li', 'pf-rate');
    const st = el('span', 'pf-stars');
    st.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < 5; i++) st.appendChild(icon('star', i < Math.round(avg) ? 'on' : ''));
    li.append(st, el('strong', '', fmt(avg, 1)), el('span', '', `from ${revList.length} sample reviews`));
    proof.appendChild(li);
  }
  // Open now, worked out in Pakistan time from the hours in config.js ("Monday to Saturday", "10:00 am to 8:00 pm").
  const DAYS = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
  const toMin = (t) => {
    const m = /(\d{1,2})(?::(\d{2}))?\s*(am|pm)/i.exec(t);
    if (!m) return null;
    let h = +m[1] % 12;
    if (m[3].toLowerCase() === 'pm') h += 12;
    return h * 60 + (+m[2] || 0);
  };
  function openState() {
    let now;
    try {
      const parts = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Karachi', weekday: 'long', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date());
      const get = (k) => (parts.find((p) => p.type === k) || {}).value;
      now = { day: DAYS.indexOf(String(get('weekday')).toLowerCase()), min: +get('hour') * 60 + +get('minute') };
    } catch (e) { return null; }
    for (const [d, t] of site.hours || []) {
      const ds = String(d).toLowerCase().split(/\s+to\s+/).map((x) => DAYS.indexOf(x.trim()));
      if (ds.some((x) => x < 0)) continue;
      const [a, b = a] = ds;
      const today = a <= b ? now.day >= a && now.day <= b : now.day >= a || now.day <= b;
      if (!today) continue;
      const [o, c] = String(t).split(/\s+to\s+/).map(toMin);
      if (o == null || c == null) return { open: false, text: `${t} today` };
      if (now.min >= o && now.min < c) return { open: true, text: `Open now, till ${String(t).split(/\s+to\s+/)[1]}` };
      if (now.min < o) return { open: false, text: `Opens today at ${String(t).split(/\s+to\s+/)[0]}` };
      return { open: false, text: 'Closed now, message us on WhatsApp' };
    }
    return null;
  }
  const os = openState();
  if (proof && os) {
    const li = el('li', 'pf-open' + (os.open ? ' is-open' : ''));
    li.append(el('span', 'dot'), document.createTextNode(os.text));
    proof.appendChild(li);
  }

  // Office hours.
  const hours = document.getElementById('hours');
  (site.hours || []).forEach(([d, t]) => {
    const row = el('div');
    row.append(el('dt', '', d), el('dd', '', t));
    hours.appendChild(row);
  });

  // ---------- feature 1: property search and listing cards ----------
  const listings = site.listings || [];
  let mode = 'buy';
  const fType = document.getElementById('f-type');
  const fSoc = document.getElementById('f-soc');
  const fBud = document.getElementById('f-budget');
  const cards = document.getElementById('cards');
  const none = document.getElementById('none');
  const count = document.getElementById('count');
  const fill = (sel, vals) => [...new Set(vals)].forEach((v) => sel.appendChild(new Option(v, v)));
  fill(fType, listings.map((l) => l.type));
  fill(fSoc, (site.societies || []).map((s) => s.name).filter((n) => listings.some((l) => l.society === n)));

  // Budget bands: sale prices in lakh, rent in rupees per month.
  const BUDGETS = {
    buy: [['Any budget', ''], ['Up to 2.5 crore', '0-250'], ['2.5 to 5 crore', '250-500'], ['5 crore and above', '500-']],
    rent: [['Any budget', ''], ['Up to 75,000 a month', '0-75000'], ['75,000 to 1.5 lakh', '75000-150000'], ['1.5 lakh and above', '150000-']],
  };
  function fillBudget() {
    fBud.innerHTML = '';
    BUDGETS[mode].forEach(([t, v]) => fBud.appendChild(new Option(t, v)));
  }
  const inBudget = (p) => {
    if (!fBud.value) return true;
    const [lo, hi] = fBud.value.split('-');
    return p >= num(lo) && (hi === '' || p <= num(hi));
  };

  function card(l, i) {
    const c = el('article', 'prop');
    c.style.animationDelay = `${Math.min(i, 6) * 60}ms`;
    const ph = el('div', 'ph');
    if (l.img) {
      const img = el('img');
      img.width = 1000;
      img.height = 750;
      img.loading = 'lazy';
      img.decoding = 'async';
      setImg(img, l.img, l.alt || l.name, '(min-width: 1200px) 380px, (min-width: 700px) 45vw, 92vw');
      ph.appendChild(img);
    }
    const rent = l.mode === 'rent';
    ph.appendChild(el('span', 'tag' + (rent ? ' rent' : ''), rent ? 'For rent' : 'For sale'));
    ph.appendChild(el('span', 'sample', 'Sample listing'));
    const price = el('span', 'price');
    if (rent) price.append(document.createTextNode(`Rs ${fmt(l.price)}`), el('small', '', 'a month'));
    else {
      const [amt, unit] = money(l.price);
      price.append(document.createTextNode(amt), el('small', '', unit));
    }
    ph.appendChild(price);

    const b = el('div', 'pb');
    b.appendChild(el('h3', '', l.name));
    const loc = el('p', 'loc');
    loc.append(icon('pin'), document.createTextNode(`${l.society}, ${site.city}`));
    b.appendChild(loc);
    const specs = el('ul', 'specs');
    const spec = (ic, strong, label) => {
      const li = el('li');
      li.append(icon(ic), document.createTextNode(strong + ' '), el('span', '', label));
      specs.appendChild(li);
    };
    spec('area', fmt(l.size, 2), l.unit);
    if (l.beds) spec('bed', l.beds, l.beds === 1 ? 'bed' : 'beds');
    if (l.baths) spec('bath', l.baths, l.baths === 1 ? 'bath' : 'baths');
    if (!l.beds && l.type === 'Plot') spec('home', '', 'Plot');
    b.appendChild(specs);

    const pa = el('div', 'pa');
    const a = el('a', 'btn');
    a.append(icon('wa'), document.createTextNode('Ask on WhatsApp'));
    a.href = wa(`Hello ${site.name}, I am interested in the ${l.name} in ${l.society} (${rent ? 'for rent' : 'for sale'}). Is it still available?`);
    a.target = '_blank';
    a.rel = 'noopener';
    a.setAttribute('aria-label', `Ask on WhatsApp about the ${l.name} in ${l.society}`);
    const call = el('a', 'round');
    call.href = tel;
    call.setAttribute('aria-label', `Call about the ${l.name}`);
    call.appendChild(icon('call'));
    pa.append(a, call);
    b.appendChild(pa);
    c.append(ph, b);
    return c;
  }

  function render() {
    cards.innerHTML = '';
    const list = listings.filter((l) => l.mode === mode && (!fType.value || l.type === fType.value) && (!fSoc.value || l.society === fSoc.value) && inBudget(l.price));
    none.hidden = list.length > 0;
    const word = list.length === 1 ? 'sample listing' : 'sample listings';
    count.textContent = `${list.length} ${word} ${mode === 'rent' ? 'for rent' : 'for sale'}`;
    list.forEach((l, i) => cards.appendChild(card(l, i)));
  }
  // Smooth swap of the cards: View Transitions where the browser has them, the card fade-in otherwise.
  const swap = (fn) => (document.startViewTransition && !calm ? document.startViewTransition(fn) : fn());
  document.querySelectorAll('.seg-btn').forEach((btn) => btn.addEventListener('click', () => swap(() => {
    mode = btn.dataset.mode;
    document.querySelectorAll('.seg-btn').forEach((o) => {
      const on = o === btn;
      o.classList.toggle('on', on);
      o.setAttribute('aria-pressed', String(on));
    });
    fillBudget();
    render();
  })));
  [fType, fSoc, fBud].forEach((s) => s.addEventListener('change', () => swap(render)));
  document.getElementById('finder').addEventListener('submit', (e) => {
    e.preventDefault();
    render();
    document.getElementById('listings').scrollIntoView();
  });
  document.getElementById('reset').addEventListener('click', () => {
    fType.value = '';
    fSoc.value = '';
    fBud.value = '';
    render();
  });
  fillBudget();
  render();

  // ---------- feature 2: area converter and instalment estimate ----------
  const SQFT = { marla: 272.25, kanal: 5445, sqft: 1 };
  const row = (dl, k, v) => {
    const d = el('div');
    d.append(el('dt', '', k), el('dd', '', v));
    dl.appendChild(d);
  };
  const cVal = document.getElementById('c-val');
  const cUnit = document.getElementById('c-unit');
  const cOut = document.getElementById('c-out');
  function convert() {
    const sq = Math.max(0, num(cVal.value)) * SQFT[cUnit.value];
    cOut.innerHTML = '';
    row(cOut, 'Marla', fmt(sq / SQFT.marla, 2));
    row(cOut, 'Kanal', fmt(sq / SQFT.kanal, 3));
    row(cOut, 'Square feet', fmt(sq, 0));
  }
  [cVal, cUnit].forEach((n) => n.addEventListener('input', convert));
  convert();

  const iIds = ['i-price', 'i-down', 'i-years', 'i-rate'].map((i) => document.getElementById(i));
  const iOut = document.getElementById('i-out');
  const iBig = document.getElementById('i-big');
  // The monthly figure counts up to its new value, so a change is easy to see.
  let shown = 0;
  let raf = 0;
  function countTo(node, to) {
    cancelAnimationFrame(raf);
    const from = shown;
    shown = to;
    if (calm || !Number.isFinite(from) || Math.abs(to - from) < 1) return;
    const t0 = performance.now();
    const tick = (t) => {
      const k = Math.min(1, (t - t0) / 450);
      node.textContent = `Rs ${fmt(from + (to - from) * (1 - Math.pow(1 - k, 3)))}`;
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
  }
  function instalment() {
    const [price, down, years, rate] = iIds.map((n) => Math.max(0, num(n.value)));
    iOut.innerHTML = '';
    iBig.innerHTML = '';
    const dp = Math.min(down, 100);
    const n = Math.round(years) * 12;
    iBig.appendChild(el('span', '', 'Monthly instalment (estimate)'));
    if (!price || n < 1) {
      iBig.appendChild(el('strong', '', 'Enter price and years'));
      return;
    }
    const downAmt = (price * dp) / 100;
    const loan = price - downAmt;
    const r = rate / 100 / 12;
    const monthly = r ? (loan * r) / (1 - Math.pow(1 + r, -n)) : loan / n;
    const big = el('strong', '', `Rs ${fmt(monthly)}`);
    iBig.appendChild(big);
    countTo(big, monthly);
    row(iOut, 'Down payment', `Rs ${fmt(downAmt)}`);
    row(iOut, 'Remaining amount', `Rs ${fmt(loan)}`);
    row(iOut, `Total over ${n} months`, `Rs ${fmt(downAmt + monthly * n)}`);
  }
  iIds.forEach((n) => n.addEventListener('input', instalment));
  instalment();

  // ---------- feature 3: list-your-property form ----------
  const lSoc = document.getElementById('l-soc');
  (site.societies || []).forEach((s) => lSoc.appendChild(new Option(s.name, s.name)));
  if (![...lSoc.options].some((o) => o.value === 'Other' || o.value === 'Other societies')) lSoc.appendChild(new Option('Other', 'Other'));

  // ---------- societies, steps, reviews ----------
  const socs = document.getElementById('socs');
  (site.societies || []).forEach((s) => {
    const li = el('li');
    li.append(el('strong', '', s.name), el('span', '', s.note));
    socs.appendChild(li);
  });
  const steps = document.getElementById('steps');
  (site.steps || []).forEach(([t, d]) => {
    const li = el('li', 'reveal');
    li.append(el('strong', '', t), el('span', '', d));
    steps.appendChild(li);
  });

  const revs = document.getElementById('revs');
  (site.reviews || []).forEach((r) => {
    const c = el('blockquote', 'rev');
    const stars = el('div', 'stars');
    const n = Math.max(0, Math.min(5, Math.round(r.stars || 5)));
    stars.setAttribute('role', 'img');
    stars.setAttribute('aria-label', `${n} out of 5 stars`);
    for (let i = 0; i < 5; i++) stars.appendChild(icon('star', i < n ? 'on' : ''));
    const f = el('footer');
    f.append(el('b', '', r.who), document.createTextNode('Sample review: replace with a real one.'));
    c.append(stars, el('p', '', `“${r.text}”`), f);
    revs.appendChild(c);
  });
  const step = (dir) => {
    const first = revs.firstElementChild;
    if (first) revs.scrollBy({ left: dir * (first.getBoundingClientRect().width + 18), behavior: 'smooth' });
  };
  document.getElementById('rv-prev').addEventListener('click', () => step(-1));
  document.getElementById('rv-next').addEventListener('click', () => step(1));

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
