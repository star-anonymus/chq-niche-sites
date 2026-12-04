// Applies config.js and the link (?name=&city=&phone=) to the page, then builds the catalogue,
// the tile and paint calculator and the quotation form.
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
  const addr = document.getElementById('addr');
  if (addr) addr.textContent = [site.address, site.city].filter(Boolean).join(', ');

  const wa = (text) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
  const openWa = (text) => window.open(wa(text), '_blank', 'noopener');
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
  if (c.dark) root.setProperty('--dark', c.dark);
  if (c.accent) root.setProperty('--accent', c.accent);
  if (c.light) root.setProperty('--light', c.light);

  // ---------- helpers ----------
  const rs = (n) => 'Rs ' + Math.round(Number(n)).toLocaleString('en-US');
  const el = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  };
  const NS = 'http://www.w3.org/2000/svg';
  const svgEl = (tag, attrs, text) => {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (text != null) e.textContent = text;
    return e;
  };
  const icon = (id) => {
    const s = svgEl('svg', { class: 'ic', 'aria-hidden': 'true' });
    s.appendChild(svgEl('use', { href: '#i-' + id }));
    return s;
  };
  // Unsplash photos get a size; other URLs (the shop's own photos) are used as they are.
  const isU = (src) => /^https:\/\/images\.unsplash\.com\//.test(src);
  const sized = (src, w) => (isU(src) ? `${src}?w=${w}&q=70&auto=format&fit=crop` : src);
  // Photos fade in over a soft placeholder once loaded (the hero photo shows at once: it is the first paint).
  const loaded = (img) => {
    const done = () => img.classList.add('ok');
    if (img.complete && img.naturalWidth) done();
    else { img.addEventListener('load', done, { once: true }); img.addEventListener('error', done, { once: true }); }
  };
  function setImg(img, data, max, sizes) {
    if (!img || !data || !data.src) return;
    if (img.id !== 'hero-img') { img.classList.add('fade-img'); img.classList.remove('ok'); }
    img.alt = data.alt || '';
    if (isU(data.src)) {
      if (max <= 600) {
        img.srcset = `${sized(data.src, max)} 1x, ${sized(data.src, max * 2)} 2x`;
      } else {
        img.srcset = [600, 1000, 1600].map((w) => `${sized(data.src, w)} ${w}w`).join(', ');
        img.sizes = sizes || '100vw';
      }
    } else img.removeAttribute('srcset');
    img.src = sized(data.src, max);
    if (img.id !== 'hero-img') loaded(img);
  }
  const imgs = site.images || {};
  setImg(document.getElementById('hero-img'), imgs.hero, 1600, '100vw');
  document.querySelectorAll('img[data-img]').forEach((img) => {
    const w = Number(img.dataset.w) || 1000;
    setImg(img, imgs[img.dataset.img], w, '(min-width: 960px) 45vw, 100vw');
  });

  // ---------- hero video (and one in "Why buy here") ----------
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
      if (show) { const pr = v.play(); if (pr && pr.catch) pr.catch(() => {}); } else if (started) v.pause();
    };
    if ('IntersectionObserver' in window) new IntersectionObserver(([e]) => run(e.isIntersecting), { rootMargin: '120px 0px' }).observe(v.parentNode);
    else run(true);
  }
  startVideo(document.getElementById('hero-vid'), vids.hero, imgs.hero && sized(imgs.hero.src, 1600));
  startVideo(document.getElementById('sofa-vid'), vids.sofa, imgs.marble && sized(imgs.marble.src, 600));
  // Section videos: the URLs come from config.js (videos.sections); video-kit.js plays them only when they are
  // near the screen and never under reduced motion or data saving. Without a clip the photo underneath stays.
  const secVids = vids.sections || {};
  document.querySelectorAll('video[data-vk-key]').forEach((v) => {
    const key = v.dataset.vkKey;
    const c = secVids[key];
    if (!c || !(c.sd || c.hd)) { v.remove(); return; }
    v.dataset.sd = c.sd || '';
    v.dataset.hd = c.hd || '';
    if (imgs[key] && imgs[key].src) v.dataset.poster = sized(imgs[key].src, 1000);
  });

  // ---------- at-a-glance row: sample rating and open now ----------
  const proof = document.getElementById('proof');
  const revList = site.reviews || [];
  const STAR_D = 'M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2 6.4 20.2l1.1-6.3L2.9 9.5l6.3-.9z';
  if (proof && revList.length) {
    const avg = revList.reduce((a, r) => a + Math.max(1, Math.min(5, Number(r.rating) || 5)), 0) / revList.length;
    const li = el('li', 'pf-rate');
    const st = el('span', 'pf-stars');
    st.setAttribute('aria-hidden', 'true');
    for (let i = 1; i <= 5; i++) {
      const sv = svgEl('svg', { viewBox: '0 0 24 24' });
      sv.appendChild(svgEl('path', { d: STAR_D, fill: i <= Math.round(avg) ? 'currentColor' : 'none', stroke: 'currentColor', 'stroke-width': 1.5, 'stroke-linejoin': 'round' }));
      st.appendChild(sv);
    }
    li.append(st, el('strong', null, (Math.round(avg * 10) / 10).toFixed(1)), el('span', null, `from ${revList.length} sample reviews`));
    proof.appendChild(li);
  }
  // Open now, worked out in Pakistan time from the hours in config.js ("Saturday to Thursday", "11:00 am to 9:00 pm").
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
      const get = (k) => (parts.find((x) => x.type === k) || {}).value;
      now = { day: DAYS.indexOf(String(get('weekday')).toLowerCase()), min: +get('hour') * 60 + +get('minute') };
    } catch (e) { return null; }
    for (const [d, t] of site.hours || []) {
      const ds = String(d).toLowerCase().split(/\s+to\s+/).map((x) => DAYS.indexOf(x.trim()));
      if (ds.some((x) => x < 0)) continue;
      const [a, b = a] = ds;
      const today = a <= b ? now.day >= a && now.day <= b : now.day >= a || now.day <= b;
      if (!today) continue;
      const span = String(t).split(/\s+to\s+/);
      const o = toMin(span[0]), c = toMin(span[1] || '');
      if (o == null || c == null) return { open: false, text: `${t} today` };
      if (now.min >= o && now.min < c) return { open: true, text: `Open now, till ${span[1]}` };
      if (now.min < o) return { open: false, text: `Opens today at ${span[0]}` };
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

  // Trust strip
  const trust = document.getElementById('trust');
  const trustIcons = ['ruler', 'truck', 'doc'];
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

  // Inline checks: each required field shows its own message under it (text from data-err).
  const showErr = (f, on, text) => {
    const box = f.closest('.fld') || f.parentNode;
    let m = box.querySelector('.msg');
    if (on && !m) {
      m = el('span', 'msg');
      m.id = `err-${(f.name || f.id).replace(/\W+/g, '-').toLowerCase()}`;
      box.appendChild(m);
    }
    if (m) { m.textContent = on ? text || f.dataset.err || 'Fill in this field.' : ''; m.hidden = !on; }
    box.classList.toggle('bad', on);
    if (on) { f.setAttribute('aria-invalid', 'true'); f.setAttribute('aria-describedby', m.id); }
    else { f.removeAttribute('aria-invalid'); f.removeAttribute('aria-describedby'); }
  };
  // After WhatsApp opens, the form says so and offers to send again.
  const showSent = (form) => {
    let ok = form.querySelector('.sent');
    if (!ok) { ok = el('p', 'sent'); ok.setAttribute('role', 'status'); form.appendChild(ok); }
    ok.textContent = 'WhatsApp opened with your details. If it did not open, tap the button again.';
    ok.hidden = false;
  };
  // Forms with data-whatsapp send every filled field as one WhatsApp message.
  document.querySelectorAll('form[data-whatsapp]').forEach((form) => {
    const req = [...form.querySelectorAll('[required]')];
    req.forEach((f) => {
      f.addEventListener('blur', () => { if (f.value.trim() || f.getAttribute('aria-invalid')) showErr(f, !f.value.trim()); });
      f.addEventListener('input', () => { if (f.getAttribute('aria-invalid') && f.value.trim()) showErr(f, false); });
    });
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const bad = req.filter((f) => !f.value.trim());
      req.forEach((f) => showErr(f, bad.includes(f)));
      if (bad.length) { bad[0].focus(); return; }
      const lines = [...new FormData(form)].filter(([, v]) => String(v).trim()).map(([k, v]) => `${k}: ${v}`);
      openWa(`${form.dataset.whatsapp}\n${lines.join('\n')}`);
      showSent(form);
    });
  });

  window.SITE_LIVE = site;

  // ---------- catalogue ----------
  const depts = site.departments || [];
  const products = site.products || [];
  const tabs = document.getElementById('dept-tabs');
  const list = document.getElementById('items');
  const dPhoto = document.getElementById('dept-photo');
  const dImg = document.getElementById('dept-img');
  const dNote = document.getElementById('dept-note');
  let current = depts.length ? depts[0].name : '';

  function itemRow(p) {
    const li = el('li', 'item');
    const chip = el('span', 'chip');
    chip.style.setProperty('--finish', p.finish || '#B4894A');
    chip.setAttribute('aria-hidden', 'true');
    const txt = el('div', 'item-txt');
    txt.append(el('h3', null, p.name), el('p', null, p.spec || ''));
    const price = el('p', 'item-price');
    price.append(el('span', 'from', 'from'), el('strong', null, rs(p.price)), el('span', 'per', p.unit || ''));
    const ask = el('a', 'ask');
    ask.href = wa(`Hello ${site.name}, I would like to ask about: ${p.name} (from ${rs(p.price)} ${p.unit || ''}). Is it available, and what is the final price?`);
    ask.target = '_blank'; ask.rel = 'noopener';
    ask.setAttribute('aria-label', `Ask about ${p.name} on WhatsApp`);
    const lbl = el('span', null, 'Ask');
    lbl.appendChild(el('span', 'ask-more', ' on WhatsApp'));
    ask.append(icon('chat'), lbl);
    li.append(chip, txt, price, ask);
    return li;
  }
  function renderDept(animate) {
    const d = depts.find((x) => x.name === current);
    if (!d) return;
    list.textContent = '';
    products.filter((p) => p.dept === current).forEach((p) => list.appendChild(itemRow(p)));
    dNote.textContent = d.note || '';
    if (animate) { list.classList.remove('fade'); void list.offsetWidth; list.classList.add('fade'); }
    if (!animate) setImg(dImg, d.img, 1000, '(min-width: 960px) 40vw, 100vw');
    else {
      dPhoto.classList.add('swap');
      setTimeout(() => {
        setImg(dImg, d.img, 1000, '(min-width: 960px) 40vw, 100vw');
        const done = () => dPhoto.classList.remove('swap');
        if (dImg.complete) done(); else { dImg.onload = done; dImg.onerror = done; }
      }, 180);
    }
  }
  function choose(name, animate) {
    if (!depts.some((d) => d.name === name)) return;
    const changed = current !== name;
    current = name;
    tabs.querySelectorAll('button').forEach((b) => b.setAttribute('aria-selected', b.dataset.dept === name ? 'true' : 'false'));
    if (changed || !animate) renderDept(animate);
  }
  if (tabs && depts.length) {
    depts.forEach((d) => {
      const b = el('button', 'tab', d.name);
      b.type = 'button';
      b.dataset.dept = d.name;
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-selected', d.name === current ? 'true' : 'false');
      // View Transitions where the browser has them; the fade and photo swap otherwise.
      b.onclick = () => {
        if (document.startViewTransition && !calm && current !== d.name) document.startViewTransition(() => choose(d.name, false));
        else choose(d.name, true);
      };
      tabs.appendChild(b);
    });
    renderDept(false);
    // Warm the other department photos once the page is idle, so tab changes are instant.
    const warm = () => depts.forEach((d) => { if (d.img && isU(d.img.src)) { const i = new Image(); i.src = sized(d.img.src, 1000); } });
    window.addEventListener('load', () => (window.requestIdleCallback ? requestIdleCallback(warm, { timeout: 4000 }) : setTimeout(warm, 2500)));
  }

  // Hero legend: each department jumps to its catalogue tab.
  const legend = document.getElementById('legend');
  if (legend) depts.forEach((d) => {
    const li = el('li');
    const a = el('a');
    a.href = '#catalogue';
    const n = products.filter((p) => p.dept === d.name).length;
    a.append(el('span', 'lg-name', d.name), el('span', 'lg-n', `${n} item${n === 1 ? '' : 's'}`));
    a.onclick = () => choose(d.name, false);
    li.appendChild(a);
    legend.appendChild(li);
  });

  // ---------- quotation ----------
  const qBox = document.getElementById('q-depts');
  if (qBox) depts.forEach((d) => {
    const l = el('label', 'opt');
    const cb = document.createElement('input');
    cb.type = 'checkbox'; cb.name = 'need'; cb.value = d.name;
    l.append(cb, el('span', null, d.name));
    qBox.appendChild(l);
  });
  const qForm = document.getElementById('quote-form');
  const qName = document.getElementById('q-name');
  if (qName) qName.addEventListener('input', () => { if (qName.value.trim()) showErr(qName, false); });
  if (qForm) qForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = (id) => document.getElementById(id).value.trim();
    const needs = [...qForm.querySelectorAll('input[name=need]:checked')].map((x) => x.value);
    const err = document.getElementById('q-err');
    const problems = [];
    if (!needs.length && !val('q-items')) problems.push('what you need (tick a box or list the items)');
    if (!val('q-name')) problems.push('your name');
    showErr(document.getElementById('q-name'), !val('q-name'), 'Add your name.');
    if (problems.length) {
      err.textContent = `Please add ${problems.join(' and ')}, then send again.`;
      err.hidden = false;
      (val('q-name') ? qForm.querySelector('input[name=need]') : document.getElementById('q-name')).focus();
      return;
    }
    err.hidden = true;
    const lines = [`Hello ${site.name}, I would like a quotation.`];
    if (needs.length) lines.push(`Need: ${needs.join(', ')}`);
    if (val('q-rooms')) lines.push(`Rooms: ${val('q-rooms')}`);
    if (val('q-area')) lines.push(`Area: ${val('q-area')} sq ft`);
    if (val('q-items')) lines.push(`Items: ${val('q-items')}`);
    if (val('q-budget')) lines.push(`Budget: ${val('q-budget')}`);
    lines.push(`Site visit: ${qForm.querySelector('input[name=visit]:checked').value}`);
    lines.push(`Name: ${val('q-name')}`);
    if (val('q-loc')) lines.push(`Location: ${val('q-loc')}, ${site.city}`);
    openWa(lines.join('\n'));
    showSent(qForm);
  });

  // ---------- tile and paint calculator with a live room plan ----------
  const calc = site.calculator || {};
  const tiles = calc.tiles || [];
  const shades = calc.shades || [];
  const cForm = document.getElementById('calc-form');
  const plan = document.getElementById('plan');
  if (cForm && plan) {
    let mode = 'tiles';
    const $ = (id) => document.getElementById(id);
    const sizeBox = $('tile-sizes');
    tiles.forEach((t, i) => {
      const l = el('label', 'opt');
      const r = document.createElement('input');
      r.type = 'radio'; r.name = 'tile'; r.value = String(i); r.checked = i === 2 || (tiles.length < 3 && i === 0);
      l.append(r, el('span', null, t.label));
      sizeBox.appendChild(l);
    });
    const shadeBox = $('shades');
    shades.forEach((s, i) => {
      const l = el('label', 'shade');
      const r = document.createElement('input');
      r.type = 'radio'; r.name = 'shade'; r.value = String(i); r.checked = i === 0;
      r.setAttribute('aria-label', s.name);
      const sw = el('span');
      sw.style.background = s.hex;
      l.append(r, sw);
      shadeBox.appendChild(l);
    });

    const num = (id) => parseFloat($(id).value);
    const fmt = (n) => (Math.round(n * 10) / 10).toLocaleString('en-US');
    const wastage = (calc.wastagePercent || 0) / 100;

    function draw(L, W, s) {
      plan.textContent = '';
      const ox = 56, oy = 34, aw = 262, ah = 190;
      const k = Math.min(aw / L, ah / W);
      const w = L * k, h = W * k;
      const x = ox + (aw - w) / 2, y = oy + (ah - h) / 2;
      const wall = 7;
      const defs = svgEl('defs', {});
      const clip = svgEl('clipPath', { id: 'room-clip' });
      clip.appendChild(svgEl('rect', { x, y, width: w, height: h }));
      defs.appendChild(clip);
      plan.appendChild(defs);
      // floor
      const floorFill = s.mode === 'paint' && s.ceiling ? s.shade : '#E9E4DB';
      plan.appendChild(svgEl('rect', { x, y, width: w, height: h, fill: floorFill, class: 'p-floor' }));
      // tile grid
      if (s.mode === 'tiles' && s.tile && s.surface !== 'Walls') {
        const g = svgEl('g', { 'clip-path': 'url(#room-clip)', class: 'p-grid' });
        const tw = (s.tile.w / 12) * k, th = (s.tile.h / 12) * k;
        if (L / (s.tile.w / 12) < 120 && W / (s.tile.h / 12) < 120) {
          for (let gx = x + tw; gx < x + w - 0.5; gx += tw) g.appendChild(svgEl('line', { x1: gx, y1: y, x2: gx, y2: y + h }));
          for (let gy = y + th; gy < y + h - 0.5; gy += th) g.appendChild(svgEl('line', { x1: x, y1: gy, x2: x + w, y2: gy }));
        }
        plan.appendChild(g);
      }
      // walls
      let wallColour = '#3B2C23';
      if (s.mode === 'paint') wallColour = s.shade;
      if (s.mode === 'tiles' && s.surface !== 'Floor') wallColour = '#B4894A';
      plan.appendChild(svgEl('rect', { x: x - wall / 2, y: y - wall / 2, width: w + wall, height: h + wall, fill: 'none', stroke: wallColour, 'stroke-width': wall, class: 'p-wall' }));
      plan.appendChild(svgEl('rect', { x: x - wall, y: y - wall, width: w + wall * 2, height: h + wall * 2, fill: 'none', stroke: 'rgba(236,233,227,.55)', 'stroke-width': 1 }));
      // a door on the bottom wall and windows on the top wall
      const doors = s.mode === 'paint' ? s.doors : 1;
      const wins = s.mode === 'paint' ? s.wins : 0;
      const dw = Math.min(3 * k, w / 4);
      for (let i = 0; i < Math.min(doors, 4); i++) {
        const dx = x + w - (i + 1) * (dw + 10);
        if (dx < x + 4) break;
        plan.appendChild(svgEl('rect', { x: dx, y: y + h - wall / 2 - 1, width: dw, height: wall + 2, fill: '#2E211A' }));
        plan.appendChild(svgEl('path', { d: `M${dx} ${y + h} A${dw} ${dw} 0 0 1 ${dx + dw} ${y + h - dw}`, class: 'p-door' }));
        plan.appendChild(svgEl('line', { x1: dx + dw, y1: y + h, x2: dx + dw, y2: y + h - dw, class: 'p-door' }));
      }
      const ww = Math.min(4 * k, w / (Math.min(wins, 4) * 1.6 || 1));
      for (let i = 0; i < Math.min(wins, 4); i++) {
        const wx = x + (w / (Math.min(wins, 4) + 1)) * (i + 1) - ww / 2;
        plan.appendChild(svgEl('rect', { x: wx, y: y - wall / 2 - 1, width: ww, height: wall + 2, fill: '#ECE9E3' }));
        plan.appendChild(svgEl('line', { x1: wx, y1: y, x2: wx + ww, y2: y, stroke: '#2E211A', 'stroke-width': 1 }));
      }
      // dimension lines
      const dim = svgEl('g', { class: 'p-dim' });
      const ty = y - wall - 12, lx = x - wall - 14;
      dim.append(
        svgEl('line', { x1: x, y1: ty, x2: x + w, y2: ty }),
        svgEl('line', { x1: x, y1: ty - 5, x2: x, y2: ty + 5 }),
        svgEl('line', { x1: x + w, y1: ty - 5, x2: x + w, y2: ty + 5 }),
        svgEl('line', { x1: lx, y1: y, x2: lx, y2: y + h }),
        svgEl('line', { x1: lx - 5, y1: y, x2: lx + 5, y2: y }),
        svgEl('line', { x1: lx - 5, y1: y + h, x2: lx + 5, y2: y + h })
      );
      plan.appendChild(dim);
      const t1 = svgEl('text', { x: x + w / 2, y: ty - 6, 'text-anchor': 'middle', class: 'p-label' }, `${fmt(L)} ft`);
      const t2 = svgEl('text', { x: lx - 7, y: y + h / 2, 'text-anchor': 'middle', class: 'p-label', transform: `rotate(-90 ${lx - 7} ${y + h / 2})` }, `${fmt(W)} ft`);
      const t3 = svgEl('text', { x: x + w / 2, y: y + h / 2 + 5, 'text-anchor': 'middle', class: 'p-area' }, `${fmt(L * W)} sq ft`);
      plan.append(t1, t2, t3);
      plan.setAttribute('aria-label', `Room plan, ${fmt(L)} by ${fmt(W)} feet`);
    }

    let last = null;
    function update() {
      const err = $('calc-err');
      const L = num('c-len'), W = num('c-wid'), H = num('c-hei');
      const bad = !(L >= 1 && L <= 200 && W >= 1 && W <= 200);
      const needH = mode === 'paint' || (cForm.querySelector('input[name=surface]:checked') || {}).value !== 'Floor';
      const badH = needH && !(H >= 6 && H <= 30);
      if (bad || badH) {
        err.textContent = bad ? 'Enter a length and width between 1 and 200 ft.' : 'Enter a wall height between 6 and 30 ft.';
        err.hidden = false;
        last = null;
        return null;
      }
      err.hidden = true;
      $('f-hei').classList.toggle('dim', !needH);
      const main = $('res-main'), sub = $('res-sub'), cost = $('res-cost');
      let out;
      if (mode === 'tiles') {
        const tile = tiles[Number((cForm.querySelector('input[name=tile]:checked') || {}).value) || 0];
        const surface = cForm.querySelector('input[name=surface]:checked').value;
        let area = 0;
        if (surface !== 'Walls') area += L * W;
        if (surface !== 'Floor') area += 2 * (L + W) * H;
        const withExtra = area * (1 + wastage);
        const tileSqft = (tile.w * tile.h) / 144;
        const count = Math.ceil(withExtra / tileSqft);
        const boxes = Math.ceil(count / (tile.perBox || 1));
        main.textContent = `${boxes} box${boxes === 1 ? '' : 'es'}`;
        sub.textContent = `${count} tiles of ${tile.label} for ${fmt(area)} sq ft, with ${calc.wastagePercent || 0}% extra for cutting`;
        cost.textContent = tile.pricePerBox ? `About ${rs(boxes * tile.pricePerBox)} at ${rs(tile.pricePerBox)} a box` : '';
        draw(L, W, { mode, tile, surface });
        out = [`Tiles: ${tile.label}, ${surface.toLowerCase()}`, `Room: ${fmt(L)} x ${fmt(W)} ft${surface !== 'Floor' ? `, walls ${fmt(H)} ft high` : ''}`, `Area: ${fmt(area)} sq ft`, `Estimate: ${boxes} boxes (${count} tiles, ${calc.wastagePercent || 0}% extra)`];
        if (tile.pricePerBox) out.push(`Estimated cost: ${rs(boxes * tile.pricePerBox)}`);
      } else {
        const doors = Math.max(0, Math.floor(num('c-doors')) || 0);
        const wins = Math.max(0, Math.floor(num('c-wins')) || 0);
        const coats = Number($('c-coats').value) || 2;
        const ceiling = $('c-ceil').checked;
        const shade = shades[Number((cForm.querySelector('input[name=shade]:checked') || {}).value) || 0] || { name: 'Any', hex: '#D6CBBB' };
        $('shade-name').textContent = shade.name;
        const area = Math.max(0, 2 * (L + W) * H - doors * (calc.doorSqft || 21) - wins * (calc.windowSqft || 15)) + (ceiling ? L * W : 0);
        const litres = Math.ceil(((area * coats) / (calc.sqftPerLitrePerCoat || 110)) * 2) / 2;
        const gallons = Math.ceil(litres / (calc.gallonLitres || 3.64));
        main.textContent = `${fmt(litres)} litres`;
        sub.textContent = `About ${gallons} gallon${gallons === 1 ? '' : 's'} for ${fmt(area)} sq ft, ${coats} coat${coats === 1 ? '' : 's'}${ceiling ? ', ceiling included' : ''}`;
        cost.textContent = calc.pricePerGallon ? `About ${rs(gallons * calc.pricePerGallon)} for matt emulsion` : '';
        draw(L, W, { mode, doors, wins, ceiling, shade: shade.hex });
        out = [`Paint: ${shade.name}, ${coats} coats${ceiling ? ', ceiling too' : ''}`, `Room: ${fmt(L)} x ${fmt(W)} ft, walls ${fmt(H)} ft high, ${doors} door(s), ${wins} window(s)`, `Area: ${fmt(area)} sq ft`, `Estimate: ${fmt(litres)} litres, about ${gallons} gallons`];
        if (calc.pricePerGallon) out.push(`Estimated cost: ${rs(gallons * calc.pricePerGallon)}`);
      }
      const key = main.textContent;
      if (last !== null && last !== key) { main.classList.remove('pop'); void main.offsetWidth; main.classList.add('pop'); }
      last = key;
      return out;
    }
    const setMode = (m) => {
      mode = m;
      $('mode-tiles').setAttribute('aria-selected', String(m === 'tiles'));
      $('mode-paint').setAttribute('aria-selected', String(m === 'paint'));
      cForm.querySelectorAll('[data-only]').forEach((d) => { d.hidden = d.dataset.only !== m; });
      $('calc-note').textContent = m === 'tiles'
        ? 'Box counts differ by brand. We check the exact box size before you buy.'
        : `Based on ${calc.sqftPerLitrePerCoat || 110} sq ft per litre per coat, less for rough or fresh plaster.`;
      update();
    };
    $('mode-tiles').onclick = () => setMode('tiles');
    $('mode-paint').onclick = () => setMode('paint');
    cForm.addEventListener('input', update);
    cForm.addEventListener('change', update);
    setMode('tiles');
    cForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const out = update();
      if (!out) { $('c-len').focus(); return; }
      openWa([`Hello ${site.name}, I used the calculator on your website.`].concat(out, ['This is an estimate. Please confirm the quantity and price.']).join('\n'));
      showSent(cForm);
    });
  }

  // ---------- about and reviews ----------
  const ab = document.getElementById('about-list');
  if (ab) (site.about || []).forEach((t) => { const li = el('li'); li.append(icon('check'), el('span', null, t)); ab.appendChild(li); });

  const STAR = 'M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2 6.4 20.2l1.1-6.3L2.9 9.5l6.3-.9z';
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
    const card = rv.querySelector('.review');
    if (card) rv.scrollBy({ left: dir * (card.offsetWidth + 16), behavior: 'smooth' });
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
