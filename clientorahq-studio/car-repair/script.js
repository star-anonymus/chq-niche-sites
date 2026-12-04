// Applies config.js and the link (?name=&city=&phone=) to the page, then builds the niche features.
(function () {
  const site = Object.assign({}, window.SITE);
  const q = new URLSearchParams(location.search);
  for (const key of ['name', 'city', 'phone']) {
    const v = (q.get(key) || '').trim().slice(0, 80);
    if (v) site[key] = v;
  }
  const fromLinkName = !!(q.get('name') || '').trim();
  if ((q.get('phone') || '').trim()) {
    // 03001234567, 0300-123 4567, +92 300 1234567 and 923001234567 all become 923001234567.
    let d = site.phone.replace(/\D/g, '');
    if (d.startsWith('00')) d = d.slice(2);
    d = d.startsWith('0') ? '92' + d.slice(1) : d;
    site.whatsapp = d;
  }

  const $ = (id) => document.getElementById(id);
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  const SVG = 'http://www.w3.org/2000/svg';
  const icon = (name) => { const s = document.createElementNS(SVG, 'svg'); s.setAttribute('class', 'ico'); s.setAttribute('aria-hidden', 'true'); const u = document.createElementNS(SVG, 'use'); u.setAttribute('href', '#i-' + name); s.appendChild(u); return s; };
  const fmt = (n) => Number(n).toLocaleString('en-US');
  const money = (n) => 'Rs ' + fmt(n);
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Photos: Unsplash URLs get width options; any other URL is used as it is.
  const sized = (src, w) => (/images\.unsplash\.com/.test(src) ? `${src}${src.includes('?') ? '&' : '?'}w=${w}&q=70&auto=format&fit=crop` : src);
  const photo = (o, widths, sizes, opts = {}) => {
    const img = document.createElement('img');
    img.src = sized(o.src, widths[1] || widths[0]);
    if (/images\.unsplash\.com/.test(o.src)) img.srcset = widths.map((w) => `${sized(o.src, w)} ${w}w`).join(', ');
    img.sizes = sizes;
    img.alt = o.alt || '';
    img.width = opts.w || 1600; img.height = opts.h || 1067;
    img.decoding = 'async';
    if (opts.eager) { img.loading = 'eager'; img.setAttribute('fetchpriority', 'high'); } else img.loading = 'lazy';
    img.addEventListener('load', () => img.classList.add('in'));
    if (img.complete) img.classList.add('in');
    return img;
  };
  const imgs = site.images || {};
  // The hero photo is in the HTML so it starts loading at once (it is the LCP image and the video poster).
  const heroImg = $('hero-img');
  if (imgs.hero && heroImg) {
    if (sized(imgs.hero.src, 1000) !== heroImg.getAttribute('src')) {
      const fresh = photo(imgs.hero, [600, 1000, 1600], '100vw', { eager: true });
      fresh.id = 'hero-img';
      heroImg.replaceWith(fresh);
    } else heroImg.alt = imgs.hero.alt || '';
  }

  // Background videos: SD under 768 px, HD above. No video at all (the photo stays) with reduced motion
  // or data saver; paused while off screen; removed if it fails, so the photo always shows.
  const saveData = !!(navigator.connection && navigator.connection.saveData);
  const bgVideo = (v, cfg, poster, lazy) => {
    if (!v) return;
    if (!cfg || !(cfg.sd || cfg.hd) || reduced || saveData || !('IntersectionObserver' in window)) { v.remove(); return; }
    const src = (window.innerWidth < 768 ? cfg.sd || cfg.hd : cfg.hd || cfg.sd);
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
  bgVideo($('hero-video'), vids.hero, $('hero-img'), false);
  if (imgs.workshop) $('workshop-media').prepend(photo(imgs.workshop, [600, 1000, 1600], '(min-width: 900px) 50vw, 100vw', { w: 1000, h: 1500 }));
  bgVideo($('why-video'), vids.why, $('workshop-media').querySelector('img'), true);
  if (imgs.tools) $('tools-media').prepend(photo(imgs.tools, [600, 1000], '(min-width: 900px) 40vw, 100vw', { w: 1000, h: 667 }));

  // Section videos (config videos.sections): video-kit.js loads each one only when it nears the screen.
  // The photo underneath is the poster and stays when the video is off (reduced motion, data saver, error).
  const secVid = (v, cfg, holder, posterCfg, widths, sizes) => {
    if (!v) return;
    if (!cfg || !(cfg.sd || cfg.hd)) { v.remove(); return; }
    if (posterCfg && posterCfg.src && holder && !holder.querySelector('img')) holder.prepend(photo(posterCfg, widths, sizes, { w: 1600, h: 900 }));
    const img = holder && holder.querySelector('img');
    v.dataset.sd = cfg.sd || ''; v.dataset.hd = cfg.hd || '';
    if (img) v.dataset.poster = img.currentSrc || img.src;
  };
  const secs = vids.sections || {};
  secVid($('svc-video'), secs.services, $('svc-film'), secs.services && secs.services.poster, [600, 1000, 1600], '(min-width: 900px) 45vw, 100vw');
  if (!$('svc-video') && $('svc-film') && !$('svc-film').querySelector('img')) $('svc-film').remove();
  secVid($('book-video'), secs.book, $('tools-media'));

  // Text and links
  document.title = `${site.name}, ${site.city}`;
  document.querySelectorAll('[data-field]').forEach((n) => {
    const v = site[n.dataset.field];
    if (v != null) n.textContent = v; // textContent: link values can never inject HTML
  });
  const emailRow = $('email-row');
  if (emailRow && (fromLinkName || !site.email)) emailRow.hidden = true;

  const wa = (text) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
  document.querySelectorAll('[data-link]').forEach((a) => {
    const kind = a.dataset.link;
    if (kind === 'whatsapp') a.href = wa(`Hello ${site.name}, I found you on your website.`);
    if (kind === 'call') a.href = `tel:${site.phone.replace(/[^\d+]/g, '')}`;
    if (kind === 'email') a.href = `mailto:${site.email}`;
  });
  $('map-link').href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(`${site.name} ${site.city}`);
  if (site.colors && site.colors.signal) document.documentElement.style.setProperty('--signal', site.colors.signal);

  // Hours, and the "open today" line for the hero
  const today = new Date().getDay();
  const hoursList = $('hours');
  let todayLine = null;
  (site.hours || []).forEach((h) => {
    const isToday = (h.on || []).includes(today);
    if (isToday) todayLine = h;
    const li = el('li', isToday ? 'today' : '');
    li.append(el('span', '', h.days), el('span', '', h.time));
    if (isToday) li.appendChild(el('em', '', 'Today'));
    hoursList.appendChild(li);
  });

  // Hero trust strip
  const trust = $('trust');
  const trustItems = [];
  if (todayLine) trustItems.push({ icon: 'clock', text: todayLine.closes ? `Open today till ${todayLine.closes}` : 'Closed today, book for tomorrow' });
  (site.trust || []).forEach((t) => trustItems.push(t));
  trustItems.forEach((t) => { const li = el('li'); li.append(icon(t.icon || 'check'), el('span', '', t.text)); trust.appendChild(li); });
  // Proof row: average stars from the reviews, and the reply time
  const revs = site.reviews || [];
  const proof = $('proof');
  if (revs.length) {
    const avg = revs.reduce((a, r) => a + (Number(r.stars) || 5), 0) / revs.length;
    const rate = el('span', 'rate');
    rate.append(starRow(Math.round(avg)), el('b', '', avg.toFixed(1)), el('span', '', `from ${revs.length} sample reviews`));
    proof.appendChild(rate);
  }
  if (site.replyTime) { const r = el('span', 'reply'); r.append(el('i', 'live'), el('span', '', site.replyTime)); proof.appendChild(r); }
  const makes = (site.makes || []).filter((m) => m !== 'Other');
  if (makes.length) $('makes').textContent = makes.length > 1 ? `${makes.slice(0, -1).join(', ')} and ${makes[makes.length - 1]}` : makes[0];

  // Feature 1: services as photo cards. "Add to job card" ticks the service in the booking form.
  const svc = site.services || [];
  const list = $('service-list');
  const checks = $('service-checks');
  const boxes = {};
  const addBtns = {};
  svc.forEach((s, i) => {
    const c = el('article', 'svc reveal');
    const fig = el('figure', 'svc-media media');
    if (s.img) fig.appendChild(photo({ src: s.img, alt: s.alt }, [600, 1000], i === 0 ? '(min-width: 900px) 66vw, 100vw' : '(min-width: 900px) 33vw, (min-width: 640px) 50vw, 100vw', { w: 1000, h: 700 }));
    const body = el('div', 'svc-body');
    const price = el('p', 'price');
    price.append(el('span', '', 'From'), el('b', '', money(s.from)));
    if (s.unit) price.appendChild(el('span', '', s.unit));
    body.append(price, el('h3', '', s.name), el('p', 'svc-note', s.note));
    const add = el('button', 'svc-add');
    add.type = 'button';
    add.setAttribute('aria-pressed', 'false');
    add.append(icon('plus'), el('span', '', 'Add to job card'));
    add.addEventListener('click', () => { const b = boxes[s.id]; b.checked = !b.checked; b.dispatchEvent(new Event('change')); });
    addBtns[s.id] = add;
    body.appendChild(add);
    c.append(fig, body);
    list.appendChild(c);

    // the matching chip in the job card
    const l = el('label', 'chip');
    const inp = document.createElement('input');
    inp.type = 'checkbox'; inp.name = 'svc'; inp.value = s.id;
    inp.addEventListener('change', () => {
      const on = inp.checked;
      add.setAttribute('aria-pressed', String(on));
      add.lastChild.textContent = on ? 'On your job card' : 'Add to job card';
      add.firstChild.firstChild.setAttribute('href', on ? '#i-check' : '#i-plus');
      if (on) $('book-err').hidden = true;
    });
    boxes[s.id] = inp;
    l.append(inp, el('span', '', s.name));
    checks.appendChild(l);
  });

  // Feature 2: booking form (job card) that opens WhatsApp
  const makeSel = document.querySelector('#book-form select[name="Car make"]');
  (site.makes || []).forEach((m) => { const o = el('option', '', m); o.value = m; makeSel.appendChild(o); });
  const day = document.querySelector('#book-form input[type="date"]');
  const t = new Date();
  day.min = `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`;
  $('jc-date').textContent = t.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  const showErr = (box, msg, field) => { box.textContent = msg; box.hidden = false; if (field) field.focus(); };
  // Inline validation: the message sits under the field and clears as soon as the field is fixed.
  const fieldMsg = (inp) => {
    const name = inp.name.toLowerCase();
    if (!inp.value.trim()) return inp.tagName === 'SELECT' ? `Choose your ${name}.` : `Enter your ${name.replace(/^your /, '')}.`;
    if (inp.pattern && !inp.checkValidity()) return `Enter the ${name} as four digits, e.g. 2016.`;
    return inp.checkValidity() ? '' : `Check the ${name}.`;
  };
  const markField = (inp, msg) => {
    const wrap = inp.closest('.field') || inp.parentNode;
    let m = wrap.querySelector('.field-err');
    if (!m) { m = el('span', 'field-err'); m.id = `fe-${Math.random().toString(36).slice(2, 8)}`; wrap.appendChild(m); }
    m.textContent = msg; m.hidden = !msg;
    if (msg) { inp.setAttribute('aria-invalid', 'true'); inp.setAttribute('aria-describedby', m.id); } else { inp.removeAttribute('aria-invalid'); inp.removeAttribute('aria-describedby'); }
  };
  const checkForm = (form) => {
    let first = null;
    form.querySelectorAll('input[required]:not([type=radio]):not([type=checkbox]), select[required], textarea[required]').forEach((inp) => {
      const msg = fieldMsg(inp);
      markField(inp, msg);
      if (msg && !first) first = inp;
      if (!inp.dataset.watch) { inp.dataset.watch = '1'; inp.addEventListener('input', () => { if (inp.hasAttribute('aria-invalid')) markField(inp, fieldMsg(inp)); }); inp.addEventListener('change', () => { if (inp.hasAttribute('aria-invalid')) markField(inp, fieldMsg(inp)); }); }
    });
    return first;
  };
  const sentState = (form) => {
    const ok = form.querySelector('.sent');
    if (!ok) return;
    ok.hidden = false;
    ok.classList.remove('pop'); void ok.offsetWidth; ok.classList.add('pop');
  };
  $('book-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = e.target;
    const err = $('book-err');
    f.querySelector('.sent').hidden = true;
    const bad = checkForm(f);
    if (bad) { err.hidden = true; bad.focus(); return; }
    const picked = [...f.querySelectorAll('input[name="svc"]:checked')].map((i) => i.value);
    if (!picked.length) return showErr(err, 'Please choose at least one service.', f.querySelector('input[name="svc"]'));
    err.hidden = true;
    const g = (n) => (new FormData(f).get(n) || '').toString().trim();
    const text = [
      `Booking request for ${site.name}`,
      `Name: ${g('Name')}`,
      `Car: ${g('Car make')} ${g('Model')} ${g('Year')}`,
      `Service: ${picked.join(', ')}`,
      `Pickup and drop: ${g('Pickup and drop')}`,
      `Preferred day: ${g('Preferred day')}`,
    ].join('\n');
    window.open(wa(text), '_blank', 'noopener');
    sentState(f);
  });

  // Feature 3: oil change reminder as a dashboard gauge
  const interval = Number(site.oilIntervalKm) || 5000;
  const max = interval * 1.2;
  $('oil-interval').textContent = fmt(interval);
  const CX = 160, CY = 160, R = 122, A0 = -120, SWEEP = 240;
  const ang = (v) => A0 + SWEEP * Math.min(Math.max(v / max, 0), 1);
  const pt = (a, r) => { const rad = (a * Math.PI) / 180; return [CX + r * Math.sin(rad), CY - r * Math.cos(rad)]; };
  const arc = (v1, v2, r = R) => {
    const a1 = ang(v1), a2 = ang(v2);
    if (a2 - a1 < 0.01) return '';
    const [x1, y1] = pt(a1, r), [x2, y2] = pt(a2, r);
    return `M${x1.toFixed(1)} ${y1.toFixed(1)} A${r} ${r} 0 ${a2 - a1 > 180 ? 1 : 0} 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`;
  };
  $('g-track').setAttribute('d', arc(0, max));
  $('g-warn').setAttribute('d', arc(interval - interval * 0.1, interval));
  $('g-bad').setAttribute('d', arc(interval, max));
  const ticks = $('g-ticks');
  const step = interval / 10;
  for (let v = 0; v <= max + 0.1; v += step) {
    const major = Math.round(v / step) % 2 === 0;
    const a = ang(v);
    const [x1, y1] = pt(a, R - (major ? 22 : 14)), [x2, y2] = pt(a, R - 8);
    const ln = document.createElementNS(SVG, 'line');
    ln.setAttribute('x1', x1.toFixed(1)); ln.setAttribute('y1', y1.toFixed(1));
    ln.setAttribute('x2', x2.toFixed(1)); ln.setAttribute('y2', y2.toFixed(1));
    ln.setAttribute('class', major ? 'g-tick major' : 'g-tick');
    ticks.appendChild(ln);
    if (major) {
      const [tx, ty] = pt(a, R - 38);
      const tx2 = document.createElementNS(SVG, 'text');
      tx2.setAttribute('x', tx.toFixed(1)); tx2.setAttribute('y', (ty + 6).toFixed(1));
      tx2.setAttribute('text-anchor', 'middle'); tx2.setAttribute('class', 'g-num');
      tx2.textContent = String(Math.round(v / 100) / 10).replace(/\.0$/, '');
      ticks.appendChild(tx2);
    }
  }
  const needle = $('g-needle'), fill = $('g-fill'), gauge = $('gauge');
  const setNeedle = (v) => { needle.style.transform = `rotate(${ang(v)}deg)`; };
  setNeedle(0);
  const num = (id) => { const s = $(id).value.replace(/[^\d]/g, ''); return s === '' ? null : Number(s); };
  const oilText = $('oil-text'), oilBook = $('oil-book'), read = $('g-read'), unit = $('g-unit');
  const updateOil = () => {
    const last = num('oil-last'), now = num('oil-now');
    gauge.classList.remove('is-warn', 'is-bad');
    if (last == null || now == null) {
      setNeedle(0); fill.setAttribute('d', ''); read.textContent = '- - -'; unit.textContent = 'km left';
      oilText.textContent = 'Enter both readings and the needle moves.'; oilBook.hidden = true; return;
    }
    if (now < last) {
      setNeedle(0); fill.setAttribute('d', ''); read.textContent = 'Check'; unit.textContent = 'the readings';
      oilText.textContent = 'The km now must be the same as or higher than the km at the last oil change.'; oilBook.hidden = true; return;
    }
    const used = now - last, left = interval - used;
    setNeedle(used);
    fill.setAttribute('d', arc(0, Math.min(used, max)));
    if (left <= 0) gauge.classList.add('is-bad'); else if (left <= interval * 0.1) gauge.classList.add('is-warn');
    read.textContent = fmt(Math.abs(left));
    unit.textContent = left > 0 ? 'km left' : 'km overdue';
    oilText.textContent = left > 0
      ? `${fmt(left)} km to go. Next oil change due at ${fmt(last + interval)} km on your meter.`
      : `Your oil change is overdue by ${fmt(-left)} km. Book it soon to protect the engine.`;
    oilBook.hidden = false;
    oilBook.href = wa(`Hello ${site.name}, I would like to book an oil change. My last change was at ${fmt(last)} km and the car is now at ${fmt(now)} km.`);
  };
  ['oil-last', 'oil-now'].forEach((id) => $(id).addEventListener('input', updateOil));
  $('oil-form').addEventListener('submit', (e) => { e.preventDefault(); updateOil(); });

  // Promises and reviews
  const pl = $('promise-list');
  (site.promises || []).forEach((p) => {
    const li = el('li', 'promise');
    const ic = el('span', 'promise-ico'); ic.appendChild(icon(p.icon || 'check'));
    const tx = el('div'); tx.append(el('h3', '', p.title), el('p', '', p.text));
    li.append(ic, tx); pl.appendChild(li);
  });
  function starRow(n) {
    const s = document.createElementNS(SVG, 'svg');
    s.setAttribute('viewBox', '0 0 120 22'); s.setAttribute('class', 'stars'); s.setAttribute('role', 'img'); s.setAttribute('aria-label', `${n} out of 5 stars`);
    for (let i = 0; i < 5; i++) {
      const p = document.createElementNS(SVG, 'path');
      p.setAttribute('d', 'M11 1.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L11 16.4l-5.9 3.1 1.2-6.5L1.5 8.4l6.6-.9z');
      p.setAttribute('transform', `translate(${i * 24} 0)`);
      p.setAttribute('class', i < n ? 'on' : 'off');
      s.appendChild(p);
    }
    return s;
  }
  const rl = $('review-list');
  (site.reviews || []).forEach((r) => {
    const c = el('figure', 'review');
    const bq = el('blockquote', '', r.text);
    const cap = el('figcaption');
    cap.append(el('strong', '', r.name), el('span', '', r.car || ''), el('small', '', 'Sample review: replace with a real one'));
    c.append(starRow(Math.max(0, Math.min(5, Number(r.stars) || 5))), bq, cap);
    rl.appendChild(c);
  });
  const slide = (dir) => {
    const card = rl.querySelector('.review');
    const by = card ? card.getBoundingClientRect().width + 16 : rl.clientWidth;
    rl.scrollBy({ left: dir * by, behavior: reduced ? 'auto' : 'smooth' });
  };
  $('rev-prev').addEventListener('click', () => slide(-1));
  $('rev-next').addEventListener('click', () => slide(1));

  // Forms with data-whatsapp send every filled field as one WhatsApp message.
  document.querySelectorAll('form[data-whatsapp]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const err = form.querySelector('.err');
      form.querySelector('.sent').hidden = true;
      const bad = checkForm(form);
      err.hidden = true;
      if (bad) { bad.focus(); return; }
      const lines = [...new FormData(form)].filter(([, v]) => String(v).trim()).map(([k, v]) => `${k}: ${v}`);
      window.open(wa(`${form.dataset.whatsapp}\n${lines.join('\n')}`), '_blank', 'noopener');
      sentState(form);
    });
  });

  // Sticky header and floating button appear after the hero
  const bar = $('bar'), fab = $('fab'), hero = $('top');
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([en]) => {
      const past = !en.isIntersecting;
      bar.classList.toggle('show', past);
      fab.classList.toggle('show', past);
    }, { rootMargin: '-35% 0px 0px 0px' }).observe(hero);
  } else { bar.classList.add('show'); fab.classList.add('show'); }

  // Reveal on scroll; the gauge does a start-up sweep the first time it is seen
  const revealEls = document.querySelectorAll('.reveal');
  if (!reduced && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('js-reveal');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    revealEls.forEach((n) => io.observe(n));
    let swept = false;
    new IntersectionObserver(([en], obs) => {
      if (!en.isIntersecting || swept) return;
      swept = true; obs.disconnect();
      if (num('oil-last') != null) return;
      gauge.classList.add('sweep');
      setNeedle(max);
      setTimeout(() => { if (num('oil-last') == null && num('oil-now') == null) setNeedle(0); gauge.classList.remove('sweep'); }, 900);
    }, { threshold: 0.6 }).observe(gauge);
  }

  window.SITE_LIVE = site;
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
