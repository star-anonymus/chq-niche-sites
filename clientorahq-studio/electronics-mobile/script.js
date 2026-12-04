// Applies config.js and the link (?name=&city=&phone=) to the page, then builds the shop features:
// the catalogue, the repair request and the instalment / trade-in estimator.
(function () {
  document.documentElement.classList.add('js');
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
  if (nameFromLink) site.email = ''; // the demo's email is not theirs
  site.addressFull = [site.address, site.city].filter(Boolean).join(', ');
  const phoneDigits = site.phone.replace(/[^\d+]/g, '');

  document.title = `${site.name} | ${site.kind} in ${site.city}`;
  document.querySelectorAll('[data-field]').forEach((el) => {
    const v = site[el.dataset.field];
    if (v != null) el.textContent = v; // textContent: link values can never inject HTML
  });
  if (!site.email) {
    const el = document.getElementById('email-line');
    if (el) el.hidden = true;
  }

  const wa = (text) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
  document.querySelectorAll('[data-link]').forEach((a) => {
    const kind = a.dataset.link;
    if (kind === 'whatsapp') { a.href = wa(`Hello ${site.name}, I found you on your website.`); a.target = '_blank'; a.rel = 'noopener'; }
    if (kind === 'call') a.href = `tel:${phoneDigits}`;
    if (kind === 'email' && site.email) a.href = `mailto:${site.email}`;
  });

  const map = document.getElementById('map-link');
  if (map) map.href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(`${site.name} ${site.city}`);

  const c = site.colors || {};
  const root = document.documentElement.style;
  if (c.primary) root.setProperty('--primary', c.primary);
  if (c.dark) root.setProperty('--dark', c.dark);
  if (c.light) root.setProperty('--light', c.light);

  // ---------- helpers ----------
  const rs = (n) => 'Rs ' + Math.round(Number(n) || 0).toLocaleString('en-US');
  const el = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  };
  const NS = 'http://www.w3.org/2000/svg';
  const svgEl = (tag, attrs) => {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    return e;
  };
  const icon = (id, cls) => {
    const s = svgEl('svg', { class: cls || 'ic', 'aria-hidden': 'true' });
    s.appendChild(svgEl('use', { href: '#' + id }));
    return s;
  };
  // Unsplash photos get a size; other URLs (the shop's own photos) are used as they are.
  const isU = (src) => /^https:\/\/images\.unsplash\.com\//.test(src);
  const sized = (src, w) => (isU(src) ? `${src}?w=${w}&q=70&auto=format&fit=crop` : src);
  function setImg(img, data, max, sizes) {
    if (!img || !data || !data.src) return;
    img.alt = data.alt || '';
    if (isU(data.src)) {
      if (max <= 600) {
        img.srcset = `${sized(data.src, max)} 1x, ${sized(data.src, max * 2)} 2x`;
      } else {
        img.srcset = [600, 1000, 1600].map((w) => `${sized(data.src, w)} ${w}w`).join(', ');
        img.sizes = sizes || '100vw';
      }
    }
    img.src = sized(data.src, max);
  }
  const imgs = site.images || {};
  setImg(document.getElementById('hero-img'), imgs.hero, 1600, '(min-width: 960px) 70vw, 100vw');
  // Phones get the portrait photo in the hero; a shop's own URL is used as it is.
  const heroSrc = document.getElementById('hero-src');
  if (heroSrc && imgs.heroPhone && imgs.heroPhone.src) {
    const s = imgs.heroPhone.src;
    heroSrc.srcset = isU(s) ? [600, 1000, 1400].map((w) => `${sized(s, w)} ${w}w`).join(', ') : s;
    heroSrc.sizes = '100vw';
  }
  document.querySelectorAll('img[data-img]').forEach((img) => {
    if (img.id === 'hero-img') return;
    const w = Number(img.dataset.w) || 1000;
    setImg(img, imgs[img.dataset.img], w, w > 600 ? '(min-width: 960px) 45vw, 100vw' : undefined);
  });
  // Section videos: video-kit.js plays them when they come on screen. The URLs come from config.js.
  const secVids = (site.videos || {}).sections || {};
  document.querySelectorAll('video[data-sec]').forEach((v) => {
    const c = secVids[v.dataset.sec];
    if (!c || !(c.sd || c.hd)) { v.remove(); return; }
    if (c.sd) v.dataset.sd = c.sd;
    if (c.hd) v.dataset.hd = c.hd;
    const photo = v.parentNode.querySelector('img');
    if (photo && (photo.currentSrc || photo.src)) v.dataset.poster = photo.currentSrc || photo.src;
  });

  // Choice chips and segmented buttons are radio / checkbox inputs inside labels.
  function choice(box, type, name, value, label, checked) {
    const l = el('label');
    const i = document.createElement('input');
    i.type = type; i.name = name; i.value = value; i.checked = !!checked;
    l.append(i, el('span', null, label));
    box.appendChild(l);
    return i;
  }
  const picked = (form, name) => (form.querySelector(`input[name="${name}"]:checked`) || {}).value;

  // ---------- hero trust strip, hours ----------
  const trust = document.getElementById('trust');
  const trustIcons = ['i-box', 'i-wrench', 'i-calc', 'i-truck'];
  (site.trust || []).forEach((t, i) => {
    const li = el('li');
    li.append(icon(trustIcons[i % trustIcons.length]), document.createTextNode(t));
    trust.appendChild(li);
  });

  const hours = document.getElementById('hours');
  if (hours) (site.hours || []).forEach(([d, t]) => {
    const li = el('li');
    li.append(el('span', null, d), el('span', null, t));
    hours.appendChild(li);
  });

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- hero video: SD on phones, HD above; none when motion is off or data is saved ----------
  const vid = document.getElementById('hero-video');
  const hv = (site.video || {}).hero || {};
  const saveData = !!(navigator.connection && navigator.connection.saveData);
  if (vid && (hv.sd || hv.hd) && !reduceMotion && !saveData) {
    const heroI = document.getElementById('hero-img');
    vid.poster = (heroI && (heroI.currentSrc || heroI.src)) || '';
    vid.muted = true;
    vid.addEventListener('playing', () => vid.classList.add('on'));
    vid.addEventListener('error', () => vid.remove()); // the photo underneath stays: never an empty hero
    vid.src = window.innerWidth < 768 ? (hv.sd || hv.hd) : (hv.hd || hv.sd);
    const tryPlay = () => { const p = vid.play(); if (p && p.catch) p.catch(() => {}); };
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([e]) => { if (e.isIntersecting) tryPlay(); else vid.pause(); }).observe(vid.parentNode);
    } else tryPlay();
  } else if (vid) vid.remove();

  // ---------- proof row: rating from the reviews and open / closed from the hours (Pakistan time) ----------
  const DAYS = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
  const daysOf = (label) => {
    const l = String(label).toLowerCase();
    if (/every ?day|daily|all week/.test(l)) return [0, 1, 2, 3, 4, 5, 6];
    const f = DAYS.map((d, i) => [l.indexOf(d), i]).filter(([p]) => p >= 0).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
    if (f.length === 2 && /\bto\b|-/.test(l)) { const r = []; for (let d = f[0]; ; d = (d + 1) % 7) { r.push(d); if (d === f[1]) break; } return r; }
    return f;
  };
  const minsOf = (t) => {
    const m = String(t).trim().toLowerCase().match(/^(\d{1,2})(?::(\d{2}))?\s*(am|pm)?/);
    if (!m) return /midnight/.test(t) ? 1440 : /noon/.test(t) ? 720 : null;
    let h = Number(m[1]) % 12;
    if (m[3] === 'pm') h += 12;
    return h * 60 + Number(m[2] || 0);
  };
  function openState() {
    const now = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Karachi' }));
    const day = now.getDay();
    const m = now.getHours() * 60 + now.getMinutes();
    for (const [label, time] of site.hours || []) {
      if (!daysOf(label).includes(day)) continue;
      const parts = String(time).split(/\s+to\s+|\s*-\s*/i);
      const a = minsOf(parts[0]);
      const b = minsOf(parts[1] || '');
      if (a == null || b == null) continue;
      if (m >= a && m < (b <= a ? b + 1440 : b)) return { open: true, text: 'Open now', tail: `, till ${parts[1].trim()}` };
      if (m < a) return { open: false, text: 'Closed now', tail: `, opens ${parts[0].trim()}` };
    }
    return { open: false, text: 'Closed now', tail: '' };
  }
  const STAR = 'M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3-4.6-4.4 6.3-.9z';
  const starRow = (n) => {
    const w = el('span', 'stars');
    for (let i = 1; i <= 5; i++) {
      const s = svgEl('svg', { viewBox: '0 0 24 24', 'aria-hidden': 'true' });
      s.appendChild(svgEl('path', { d: STAR, fill: i <= Math.round(n) ? 'currentColor' : 'none', stroke: 'currentColor', 'stroke-width': 1.5, 'stroke-linejoin': 'round' }));
      w.appendChild(s);
    }
    return w;
  };
  // Counts a number up from zero once it is on screen.
  function countUp(node, to, dec) {
    const show = (v) => { node.textContent = v.toFixed(dec); };
    if (reduceMotion || !('IntersectionObserver' in window)) { show(to); return; }
    show(0);
    const io2 = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io2.disconnect();
      const t0 = performance.now();
      const tick = (t) => { const k = Math.min(1, (t - t0) / 900); show(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    });
    io2.observe(node);
  }
  const proof = document.getElementById('proof');
  if (proof) {
    const rated = (site.reviews || []).map((r) => Number(r.rating)).filter((n) => n > 0);
    if (rated.length) {
      const avg = Math.round((rated.reduce((a, b) => a + b, 0) / rated.length) * 10) / 10;
      const a = el('a', 'pill');
      a.href = '#reviews';
      a.setAttribute('aria-label', `Rated ${avg} out of 5 in ${rated.length} sample reviews`);
      const num = el('strong', 'num', String(avg));
      a.append(starRow(avg), num, el('span', null, 'sample reviews'));
      proof.appendChild(a);
      countUp(num, avg, 1);
    }
    const st = openState();
    const o = el('a', 'pill' + (st.open ? ' is-open' : ''));
    o.href = '#visit';
    const t = el('span', null, st.text);
    t.appendChild(el('span', 'tail', st.tail));
    o.append(el('i', 'dot'), t);
    proof.appendChild(o);
  }

  // After WhatsApp opens: a clear success note with a way to send again.
  function sent(form, url) {
    let n = form.querySelector('.sent');
    if (!n) {
      n = el('div', 'sent');
      n.setAttribute('role', 'status');
      n.append(icon('i-check'), el('p'));
      const again = el('button', 'linkish', 'Open WhatsApp again');
      again.type = 'button';
      n.appendChild(again);
      form.appendChild(n);
    }
    n.querySelector('p').textContent = 'WhatsApp opened with your message. Press send there and the shop replies in the chat.';
    n.querySelector('button').onclick = () => window.open(n.dataset.url, '_blank', 'noopener');
    n.dataset.url = url;
    n.classList.remove('show'); void n.offsetWidth; n.classList.add('show');
  }
  const sendWa = (form, text) => { const u = wa(text); window.open(u, '_blank', 'noopener'); sent(form, u); };

  // Inline messages under fields that are required but empty.
  function fieldError(input, msg) {
    const wrap = input.closest('.fld') || input.parentNode;
    let m = wrap.querySelector('.fld-err');
    if (!msg) { input.removeAttribute('aria-invalid'); if (m) m.remove(); return; }
    if (!m) { m = el('span', 'fld-err'); m.id = (input.id || input.name || 'f') + '-err'; wrap.appendChild(m); }
    m.textContent = msg;
    input.setAttribute('aria-invalid', 'true');
    input.setAttribute('aria-describedby', m.id);
  }
  document.addEventListener('input', (e) => { if (e.target.getAttribute && e.target.getAttribute('aria-invalid') && String(e.target.value).trim()) fieldError(e.target, ''); });

  // Forms with data-whatsapp send every filled field as one WhatsApp message.
  document.querySelectorAll('form[data-whatsapp]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let first = null;
      form.querySelectorAll('[required]').forEach((f) => {
        const empty = !String(f.value).trim();
        fieldError(f, empty ? (f.dataset.msg || 'Please fill this in.') : '');
        if (empty && !first) first = f;
      });
      if (first) { first.focus(); return; }
      const lines = [...new FormData(form)].filter(([, v]) => String(v).trim()).map(([k, v]) => `${k}: ${v}`);
      sendWa(form, `${form.dataset.whatsapp}\n${lines.join('\n')}`);
    });
  });

  // Photos fade in over a soft shimmer once loaded.
  const markLoaded = (img) => {
    const done = () => img.classList.add('ld');
    if (img.complete && img.naturalWidth) done();
    img.addEventListener('load', done);
    img.addEventListener('error', done);
  };
  document.querySelectorAll('.ph img').forEach(markLoaded);

  window.SITE_LIVE = site;

  // ---------- catalogue ----------
  const cats = site.categories || [];
  const products = site.products || [];
  const catIcon = { Phones: 'phone', Laptops: 'laptop', Accessories: 'buds', Appliances: 'ac' };
  const tabs = document.getElementById('tabs');
  const grid = document.getElementById('grid');
  const banner = document.getElementById('cat-banner');
  let current = cats.length ? cats[0].name : '';
  let goEstimate = () => {};

  function card(p) {
    const a = el('article', 'item');
    const top = el('div', 'item-top');
    top.append(icon('d-' + (p.icon || catIcon[p.cat] || 'phone'), 'glyph'), el('span', 'tag' + (p.condition === 'Used' ? ' tag-used' : ''), p.condition || 'New'));
    const body = el('div', 'item-body');
    body.append(el('h3', null, p.name), el('p', 'spec', p.spec || ''));
    const price = el('p', 'item-price', rs(p.price));
    const acts = el('div', 'item-acts');
    const ask = el('a', 'btn btn-primary btn-sm');
    ask.href = wa(`Hello ${site.name}, is this available?\n${p.name} (${p.spec || p.cat})\nPrice on your website: ${rs(p.price)}`);
    ask.target = '_blank'; ask.rel = 'noopener';
    ask.append(icon('i-chat'), el('span', null, 'Ask on WhatsApp'));
    const inst = el('button', 'btn btn-line btn-sm');
    inst.type = 'button';
    inst.setAttribute('aria-label', `Instalment estimate for ${p.name}`);
    inst.append(icon('i-calc'), el('span', null, 'Instalments'));
    inst.onclick = () => goEstimate(p);
    acts.append(ask, inst);
    a.append(top, body, price, acts);
    return a;
  }
  function renderCat(animate) {
    const cat = cats.find((x) => x.name === current) || {};
    grid.textContent = '';
    products.filter((p) => p.cat === current).forEach((p) => grid.appendChild(card(p)));
    document.getElementById('cat-name').textContent = cat.name || '';
    document.getElementById('cat-blurb').textContent = cat.blurb || '';
    const img = document.getElementById('cat-img');
    if (!animate) { setImg(img, cat.img, 1000, '(min-width: 960px) 34vw, 100vw'); return; }
    grid.classList.remove('fade'); void grid.offsetWidth; grid.classList.add('fade');
    banner.classList.add('swap');
    setTimeout(() => {
      setImg(img, cat.img, 1000, '(min-width: 960px) 34vw, 100vw');
      const done = () => banner.classList.remove('swap');
      if (img.complete) done(); else { img.onload = done; img.onerror = done; }
    }, 180);
  }
  function selectCat(name, animate) {
    if (!cats.some((x) => x.name === name)) return;
    const changed = name !== current;
    current = name;
    tabs.querySelectorAll('button').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.cat === name)));
    if (!changed && animate) return;
    // Smooth swap with the View Transitions API where the browser has it; a fade otherwise.
    if (animate && document.startViewTransition && !reduceMotion) document.startViewTransition(() => renderCat(false));
    else renderCat(animate);
  }
  if (tabs && grid) {
    cats.forEach((cat) => {
      const b = el('button', 'tab');
      b.type = 'button';
      b.dataset.cat = cat.name;
      b.setAttribute('role', 'tab');
      b.append(icon('d-' + (catIcon[cat.name] || 'phone'), 'ic'), el('span', null, cat.name));
      b.onclick = () => selectCat(cat.name, true);
      tabs.appendChild(b);
    });
    selectCat(current, false);
  }

  // Hero category strip: count and the lowest price in each category.
  const strip = document.getElementById('cat-strip');
  if (strip) cats.forEach((cat) => {
    const items = products.filter((p) => p.cat === cat.name);
    const a = el('a', 'cs');
    a.href = '#catalogue';
    a.append(icon('d-' + (catIcon[cat.name] || 'phone'), 'glyph'));
    const t = el('span', 'cs-txt');
    t.append(el('strong', null, cat.name), el('span', null, items.length ? `from ${rs(Math.min(...items.map((p) => p.price)))}` : 'Ask us'));
    a.appendChild(t);
    a.onclick = () => selectCat(cat.name, true);
    strip.appendChild(a);
  });

  // ---------- repair request ----------
  const rp = site.repair || {};
  const rForm = document.getElementById('repair-form');
  const rPrices = document.getElementById('repair-prices');
  if (rPrices) (rp.prices || []).forEach(([label, from]) => {
    const li = el('li');
    li.append(el('span', null, label), el('span', 'lead'), el('strong', null, 'from ' + rs(from)));
    rPrices.appendChild(li);
  });
  if (rForm) {
    const dBox = document.getElementById('rp-devices');
    const pBox = document.getElementById('rp-problems');
    (rp.devices || []).forEach((d, i) => choice(dBox, 'radio', 'device', d, d, i === 0));
    (rp.problems || []).forEach((p) => choice(pBox, 'checkbox', 'problem', p, p, false));
    const areaWrap = document.getElementById('rp-area-wrap');
    const err = document.getElementById('rp-err');
    document.getElementById('rp-note').textContent = rp.pickupNote || '';
    rForm.addEventListener('change', () => {
      areaWrap.hidden = !/^Yes/.test(picked(rForm, 'pickup'));
    });
    rForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('rp-name').value.trim();
      const probs = [...rForm.querySelectorAll('input[name="problem"]:checked')].map((x) => x.value);
      const detail = document.getElementById('rp-detail').value.trim();
      const pickup = picked(rForm, 'pickup');
      const area = document.getElementById('rp-area').value.trim();
      const miss = [];
      if (!probs.length && !detail) miss.push('what is wrong');
      if (/^Yes/.test(pickup) && !area) miss.push('the pickup area');
      if (!name) miss.push('your name');
      if (miss.length) {
        err.textContent = `Please add ${miss.join(', ')}, then send again.`;
        err.hidden = false;
        return;
      }
      err.hidden = true;
      const lines = [
        `Hello ${site.name}, I need a repair:`,
        `Device: ${picked(rForm, 'device')}`,
        `Problem: ${probs.join(', ') || 'see note'}`,
      ];
      if (detail) lines.push(`Details: ${detail}`);
      lines.push(`Pickup: ${pickup}${area ? ` (${area}, ${site.city})` : ''}`, `Name: ${name}`);
      sendWa(rForm, lines.join('\n'));
    });
  }

  // ---------- instalment and trade-in estimator ----------
  const ins = site.instalments || { plans: [], downPayments: [] };
  const tr = site.tradeIn || { ages: [], conditions: [] };
  const tInst = document.getElementById('t-inst');
  const tTrade = document.getElementById('t-trade');
  const pInst = document.getElementById('p-inst');
  const pTrade = document.getElementById('p-trade');
  function showTab(which) {
    const inst = which === 'inst';
    tInst.setAttribute('aria-selected', String(inst));
    tTrade.setAttribute('aria-selected', String(!inst));
    pInst.hidden = !inst;
    pTrade.hidden = inst;
  }
  const swapTab = (w) => { if (document.startViewTransition && !reduceMotion) document.startViewTransition(() => showTab(w)); else showTab(w); };
  tInst.onclick = () => swapTab('inst');
  tTrade.onclick = () => swapTab('trade');

  const iForm = document.getElementById('inst-form');
  const iItem = document.getElementById('in-item');
  const iPrice = document.getElementById('in-price');
  const fillItems = (sel, firstLabel) => {
    sel.appendChild(new Option(firstLabel, ''));
    cats.forEach((cat) => {
      const g = document.createElement('optgroup');
      g.label = cat.name;
      products.forEach((p, i) => { if (p.cat === cat.name) g.appendChild(new Option(`${p.name}, ${rs(p.price)}`, String(i))); });
      sel.appendChild(g);
    });
  };
  if (iForm) {
    fillItems(iItem, 'Type a price instead');
    const start = products.findIndex((p) => p.price >= 50000);
    iItem.value = String(start >= 0 ? start : '');
    iPrice.value = start >= 0 ? products[start].price : 50000;
    const downs = document.getElementById('in-downs');
    (ins.downPayments || []).forEach((d, i) => choice(downs, 'radio', 'down', d, `${d}%`, i === 1 || (ins.downPayments.length < 2 && i === 0)));
    const months = document.getElementById('in-months');
    (ins.plans || []).forEach((p, i) => choice(months, 'radio', 'months', p.months, `${p.months}`, i === 1 || (ins.plans.length < 2 && i === 0)));
    document.getElementById('in-note').textContent = ins.note || '';
    const out = (id, v) => { document.getElementById(id).textContent = v; };
    const big = document.getElementById('in-monthly');
    let last = null;
    const calc = () => {
      const price = Math.max(0, Number(iPrice.value) || 0);
      const downPct = Number(picked(iForm, 'down')) || 0;
      const m = Number(picked(iForm, 'months')) || 1;
      const plan = (ins.plans || []).find((p) => p.months === m) || { markup: 0 };
      const down = price * downPct / 100;
      const rest = price - down;
      const extra = rest * plan.markup / 100;
      const monthly = (rest + extra) / m;
      big.textContent = rs(monthly);
      if (last !== null && last !== Math.round(monthly)) { big.classList.remove('pop'); void big.offsetWidth; big.classList.add('pop'); }
      last = Math.round(monthly);
      out('in-down', rs(down)); out('in-rest', rs(rest)); out('in-extra', `${rs(extra)} (${plan.markup}%)`);
      out('in-total', rs(price + extra)); out('in-m', String(m));
      const total = price + extra || 1;
      document.getElementById('in-bar-down').style.width = `${(down / total) * 100}%`;
      document.getElementById('in-bar-rest').style.width = `${(rest / total) * 100}%`;
      document.getElementById('in-bar-extra').style.width = `${(extra / total) * 100}%`;
      return { price, downPct, down, m, plan, extra, monthly };
    };
    iItem.addEventListener('change', () => {
      const p = products[Number(iItem.value)];
      if (iItem.value !== '' && p) iPrice.value = p.price;
      calc();
    });
    iPrice.addEventListener('input', () => {
      const p = products[Number(iItem.value)];
      if (iItem.value !== '' && p && Number(iPrice.value) !== p.price) iItem.value = '';
    });
    iForm.addEventListener('input', calc);
    iForm.addEventListener('change', calc);
    calc();
    iForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const r = calc();
      if (!r.price) { iPrice.focus(); return; }
      const p = iItem.value !== '' ? products[Number(iItem.value)] : null;
      const name = document.getElementById('in-name').value.trim();
      const lines = [
        `Hello ${site.name}, I would like to buy on instalments:`,
        `Item: ${p ? `${p.name} (${p.spec || p.cat})` : 'price I entered'}`,
        `Price: ${rs(r.price)}`,
        `Down payment: ${r.downPct}% (${rs(r.down)})`,
        `Plan: ${r.m} months, about ${rs(r.monthly)} a month (website estimate)`,
      ];
      if (name) lines.push(`Name: ${name}`);
      lines.push('Please confirm the plan and the documents needed.');
      sendWa(iForm, lines.join('\n'));
    });
    goEstimate = (p) => {
      showTab('inst');
      iItem.value = String(products.indexOf(p));
      iPrice.value = p.price;
      calc();
      document.getElementById('estimate').scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    };
  }

  const tForm = document.getElementById('trade-form');
  if (tForm) {
    const types = document.getElementById('tr-types');
    ['Phone', 'Laptop', 'Tablet', 'Watch'].forEach((t, i) => choice(types, 'radio', 'type', t, t, i === 0));
    const age = document.getElementById('tr-age');
    const cond = document.getElementById('tr-cond');
    (tr.ages || []).forEach(([l, f], i) => age.appendChild(new Option(l, String(f), i === 1, i === 1)));
    (tr.conditions || []).forEach(([l, f], i) => cond.appendChild(new Option(l, String(f), i === 1, i === 1)));
    const target = document.getElementById('tr-target');
    fillItems(target, 'Not sure yet');
    const newIn = document.getElementById('tr-new');
    const box = document.getElementById('tr-box');
    const calcT = () => {
      const base = Math.max(0, Number(newIn.value) || 0);
      const v = base * (Number(age.value) || 0) * (Number(cond.value) || 0) * (1 + (box.checked ? tr.boxBonus || 0 : 0));
      const lo = Math.floor(v * (1 - (tr.spread || 0)) / 500) * 500;
      const hi = Math.ceil(v * (1 + (tr.spread || 0)) / 500) * 500;
      document.getElementById('tr-range').textContent = v ? `${rs(lo)} to ${rs(hi).replace('Rs ', '')}` : 'Rs 0';
      document.getElementById('tr-mid').textContent = rs(Math.round(v / 500) * 500);
      const p = target.value !== '' ? products[Number(target.value)] : null;
      const row = document.getElementById('tr-diff-row');
      row.hidden = !p;
      if (p) document.getElementById('tr-diff').textContent = `${rs(Math.max(0, p.price - hi))} to ${rs(Math.max(0, p.price - lo)).replace('Rs ', '')}`;
      return { v, lo, hi, p };
    };
    tForm.addEventListener('input', calcT);
    tForm.addEventListener('change', calcT);
    calcT();
    tForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const r = calcT();
      if (!r.v) { newIn.focus(); return; }
      const name = document.getElementById('tr-name').value.trim();
      const lines = [
        `Hello ${site.name}, I would like a trade-in offer:`,
        `Old device: ${picked(tForm, 'type')}`,
        `Age: ${age.options[age.selectedIndex].text}`,
        `Condition: ${cond.options[cond.selectedIndex].text}`,
        `Box and charger: ${box.checked ? 'yes' : 'no'}`,
        `Website estimate: ${rs(r.lo)} to ${rs(r.hi)}`,
      ];
      if (r.p) lines.push(`I want to upgrade to: ${r.p.name} (${rs(r.p.price)})`);
      if (name) lines.push(`Name: ${name}`);
      sendWa(tForm, lines.join('\n'));
    });
  }

  // ---------- about and reviews ----------
  const ab = document.getElementById('about-list');
  if (ab) (site.about || []).forEach((t) => { const li = el('li'); li.append(icon('i-check'), el('span', null, t)); ab.appendChild(li); });

  const stars = (n) => {
    const w = el('div', 'stars');
    w.setAttribute('role', 'img');
    w.setAttribute('aria-label', `${n} out of 5 stars`);
    for (let i = 1; i <= 5; i++) {
      const s = svgEl('svg', { viewBox: '0 0 24 24', 'aria-hidden': 'true' });
      s.appendChild(svgEl('path', { d: STAR, fill: i <= n ? 'currentColor' : 'none', stroke: 'currentColor', 'stroke-width': 1.5, 'stroke-linejoin': 'round' }));
      w.appendChild(s);
    }
    return w;
  };
  const rv = document.getElementById('review-list');
  if (rv) (site.reviews || []).forEach((r) => {
    const f = el('figure', 'review');
    const cap = el('figcaption');
    cap.append(el('strong', null, r.name), document.createTextNode('Sample review: replace with a real one'));
    f.append(stars(Math.max(1, Math.min(5, Number(r.rating) || 5))), el('blockquote', null, r.text), cap);
    rv.appendChild(f);
  });
  const step = (dir) => () => {
    const cardEl = rv.querySelector('.review');
    if (cardEl) rv.scrollBy({ left: dir * (cardEl.offsetWidth + 16), behavior: 'smooth' });
  };
  document.getElementById('rv-prev').onclick = step(-1);
  document.getElementById('rv-next').onclick = step(1);

  // ---------- sticky header and reveal on scroll ----------
  const bar = document.getElementById('bar');
  const hero = document.querySelector('.hero');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => bar.classList.toggle('show', !e.isIntersecting), { rootMargin: '-80px 0px 0px 0px' }).observe(hero);
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.reveal').forEach((r) => {
      if (reduce) r.classList.add('in'); else io.observe(r);
    });
  } else {
    bar.classList.add('show');
    document.querySelectorAll('.reveal').forEach((r) => r.classList.add('in'));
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
