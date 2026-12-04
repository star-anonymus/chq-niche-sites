// Applies config.js and the link (?name=&city=&phone=) to the page, then builds the cafe features.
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

  document.title = `${site.name} | Cafe and bakery in ${site.city}`;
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
    if (kind === 'whatsapp') { a.href = wa(`Hello ${site.name}, ${a.dataset.waMsg || 'I found you on your website.'}`); a.target = '_blank'; a.rel = 'noopener'; }
    if (kind === 'call') a.href = `tel:${phoneDigits}`;
    if (kind === 'email' && site.email) a.href = `mailto:${site.email}`;
  });

  const map = document.getElementById('map-link');
  if (map) map.href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(`${site.name} ${site.city}`);

  const c = site.colors || {};
  const root = document.documentElement.style;
  if (c.primary) root.setProperty('--primary', c.primary);
  if (c.primaryInk) root.setProperty('--primary-ink', c.primaryInk);
  if (c.dark) root.setProperty('--dark', c.dark);
  if (c.light) root.setProperty('--light', c.light);

  // ---------- helpers ----------
  const rs = (n) => 'Rs ' + Number(n).toLocaleString('en-US');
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
    s.appendChild(svgEl('use', { href: '#i-' + id }));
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
  setImg(document.getElementById('hero-img'), imgs.hero, 1600, '(min-width: 960px) 54vw, 100vw');
  document.querySelectorAll('img[data-img]').forEach((img) => {
    if (img.id === 'hero-img') return;
    const w = Number(img.dataset.w) || 1000;
    setImg(img, imgs[img.dataset.img], w, w > 600 ? '(min-width: 960px) 40vw, 100vw' : undefined);
  });
  const photoBox = (data, max, sizes) => {
    const f = el('div', 'ph');
    const i = el('img');
    i.width = 1000; i.height = 750; i.loading = 'lazy'; i.decoding = 'async';
    setImg(i, data, max, sizes);
    f.appendChild(i);
    return f;
  };

  // ---------- background videos ----------
  // Muted, looping clips over the photo. Phones get the small file, bigger screens the HD one.
  // No video at all when the person asked for less motion or to save data: the photo stays.
  const vids = site.videos || {};
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const saveData = !!(navigator.connection && navigator.connection.saveData);
  document.querySelectorAll('[data-video]').forEach((box) => {
    const v = box.querySelector('video');
    const clip = vids[box.dataset.video];
    const src = clip && (window.matchMedia('(max-width: 767px)').matches ? (clip.sd || clip.hd) : (clip.hd || clip.sd));
    if (!v) return;
    if (!src || reduceMotion || saveData || !('IntersectionObserver' in window)) { v.remove(); return; }
    const poster = box.querySelector('img');
    v.muted = true;
    v.addEventListener('playing', () => box.classList.add('playing'));
    v.addEventListener('error', () => { box.classList.remove('playing'); v.remove(); }); // the photo shows instead
    let loaded = false;
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        if (!loaded) {
          if (poster) v.poster = poster.currentSrc || poster.src; // the same photo, already loading
          v.src = src;
          loaded = true;
        }
        const p = v.play();
        if (p && p.catch) p.catch(() => {}); // autoplay refused: the photo stays
      } else if (loaded) v.pause();
    }, { rootMargin: '200px 0px' }).observe(box);
  });

  // ---------- section videos (played by video-kit.js) ----------
  // Each <video data-vk data-clip="name"> takes its files from SITE.videos.sections[name] and the photo
  // beside it as poster. video-kit.js loads it near the screen and pauses it when it leaves.
  const secClips = vids.sections || {};
  // The menu band is full width: ask for a big enough photo
  document.querySelectorAll('.vband > img').forEach((i) => { if (i.sizes) i.sizes = '(min-width: 1232px) 1200px, 100vw'; });
  document.querySelectorAll('video[data-vk][data-clip]').forEach((v) => {
    const c = secClips[v.dataset.clip];
    if (!c || !(c.sd || c.hd)) { v.remove(); return; } // no clip set: the photo stays
    v.dataset.sd = c.sd || c.hd;
    v.dataset.hd = c.hd || c.sd;
    const photo = v.parentNode.querySelector('img');
    if (photo && (photo.currentSrc || photo.src)) v.dataset.poster = photo.currentSrc || photo.src;
  });

  // ---------- proof row: rating from the reviews and open now from the hours ----------
  const DAYS = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
  const toMin = (t) => {
    const m = String(t).toLowerCase().match(/(\d{1,2})(?::(\d{2}))?\s*(am|pm|noon|midnight)?/);
    if (!m) return null;
    let h = Number(m[1]) % 12;
    if (m[3] === 'pm' || m[3] === 'noon') h += 12;
    if (m[3] === 'midnight') h = 24;
    return h * 60 + Number(m[2] || 0);
  };
  const daysOf = (label) => {
    const l = String(label).toLowerCase();
    if (/daily|every day|all week/.test(l)) return [0, 1, 2, 3, 4, 5, 6];
    const found = DAYS.map((d, i) => [l.indexOf(d), i]).filter(([at]) => at >= 0).sort((a, b) => a[0] - b[0]).map(([, i]) => i);
    if (found.length === 2 && / to /.test(l)) {
      const out = [];
      for (let d = found[0]; ; d = (d + 1) % 7) { out.push(d); if (d === found[1]) break; }
      return out;
    }
    return found;
  };
  function openNow(hoursList, now) {
    const t = now.getDay() * 1440 + now.getHours() * 60 + now.getMinutes();
    for (const [label, times] of hoursList || []) {
      const parts = String(times).split(/\s+to\s+/i);
      const a = toMin(parts[0]), b = toMin(parts[1]);
      if (a == null || b == null) continue;
      for (const d of daysOf(label)) {
        const start = d * 1440 + a, end = d * 1440 + (b <= a ? b + 1440 : b);
        if ((t >= start && t < end) || (t + 10080 >= start && t + 10080 < end)) return { open: true, till: parts[1].trim() };
      }
    }
    return { open: false };
  }
  const proof = document.getElementById('proof');
  if (proof) {
    const rated = (site.reviews || []).map((r) => Number(r.rating)).filter((n) => n > 0);
    if (rated.length) {
      const avg = rated.reduce((a, b) => a + b, 0) / rated.length;
      const r = el('a', 'proof-item proof-rate');
      r.href = '#reviews';
      const st = el('span', 'mini-stars');
      st.setAttribute('aria-hidden', 'true');
      st.style.setProperty('--rate', String(avg / 5));
      r.append(st, el('strong', null, avg.toFixed(1)), document.createTextNode(` from ${rated.length} sample reviews`));
      proof.appendChild(r);
    }
    const o = openNow(site.hours, new Date());
    const s = el('span', 'proof-item proof-open' + (o.open ? ' is-open' : ''));
    s.append(el('i', 'dot'), document.createTextNode(o.open ? `Open now, till ${o.till}` : 'Closed now, order ahead on WhatsApp'));
    proof.appendChild(s);
  }

  // Trust strip
  const trust = document.getElementById('trust');
  const trustIcons = ['clock', 'cake', 'bag', 'wifi'];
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

  // Inline validation: a short message under each empty required field, cleared as the person types.
  let errN = 0;
  function checkFields(form) {
    let first = null;
    form.querySelectorAll('[required]').forEach((f) => {
      const box = f.closest('.fld');
      let msg = box && box.querySelector('.fld-err');
      const bad = !String(f.value).trim();
      f.setAttribute('aria-invalid', String(bad));
      if (bad && box) {
        if (!msg) {
          msg = el('span', 'fld-err');
          msg.id = `fld-err-${++errN}`;
          box.appendChild(msg);
          f.setAttribute('aria-describedby', msg.id);
        }
        msg.textContent = `Please add ${f.dataset.err || 'this'}.`;
        first = first || f;
      } else if (msg) msg.remove();
    });
    if (first) first.focus();
    return !first;
  }
  document.addEventListener('input', (e) => {
    const f = e.target;
    if (f.getAttribute && f.getAttribute('aria-invalid') === 'true' && String(f.value).trim()) {
      f.setAttribute('aria-invalid', 'false');
      const m = f.closest('.fld') && f.closest('.fld').querySelector('.fld-err');
      if (m) m.remove();
    }
  });
  // After WhatsApp opens, the form says so and offers a way to open it again.
  function sentState(form, again) {
    let s = form.querySelector('.sent');
    if (!s) { s = el('div', 'sent'); s.setAttribute('role', 'status'); form.appendChild(s); }
    s.textContent = '';
    const t = el('p');
    t.append(el('strong', null, 'WhatsApp is open with your message.'), document.createTextNode(' Press send there and we reply in WhatsApp.'));
    const b = el('button', 'link', 'WhatsApp did not open? Try again');
    b.type = 'button';
    b.onclick = again;
    s.append(icon('check'), t, b);
  }
  const openWa = (text) => window.open(wa(text), '_blank', 'noopener');

  // Forms with data-whatsapp send every filled field as one WhatsApp message.
  document.querySelectorAll('form[data-whatsapp]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!checkFields(form)) return;
      const lines = [...new FormData(form)].filter(([, v]) => String(v).trim()).map(([k, v]) => `${k}: ${v}`);
      const text = `${form.dataset.whatsapp}\n${lines.join('\n')}`;
      openWa(text);
      sentState(form, () => openWa(text));
    });
  });

  window.SITE_LIVE = site;

  // Numbers that change count to their new value instead of jumping.
  function countTo(node, to) {
    const from = Number(node.dataset.n || 0);
    node.dataset.n = to;
    if (reduceMotion || from === to || !from) { node.textContent = rs(to); return; }
    const t0 = performance.now(), dur = 420;
    const tick = (t) => {
      const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      node.textContent = rs(Math.round(from + (to - from) * e));
      if (k < 1 && node.dataset.n == to) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  // ---------- order basket ----------
  const menu = site.menu || [];
  const specials = site.specials || [];
  const byId = {};
  menu.forEach((m) => { byId[m.id] = m; });
  specials.forEach((m) => { byId[m.id] = m; });
  const cart = {}; // id -> qty

  const cartBox = document.getElementById('cart');
  const cartBody = document.getElementById('cart-body');
  const cartLines = document.getElementById('cart-lines');
  const cartTotal = document.getElementById('cart-total');
  const cartCount = document.getElementById('cart-count');
  const cartToggle = document.getElementById('cart-toggle');

  function renderCart() {
    cartLines.textContent = '';
    let total = 0, count = 0;
    Object.keys(cart).forEach((id) => {
      const it = byId[id], n = cart[id];
      if (!it || n < 1) return;
      total += it.price * n;
      count += n;
      const li = el('li');
      li.append(el('span', null, `${n} x ${it.name}`), el('strong', null, rs(it.price * n)));
      cartLines.appendChild(li);
    });
    cartTotal.textContent = rs(total);
    cartCount.textContent = `${count} item${count === 1 ? '' : 's'}`;
    cartBox.hidden = count === 0;
    if (!count) { cartBody.hidden = true; cartToggle.setAttribute('aria-expanded', 'false'); }
    document.body.classList.toggle('has-cart', count > 0);
    document.querySelectorAll('[data-qty]').forEach((s) => {
      const n = cart[s.dataset.qty] || 0;
      s.textContent = n;
      s.previousSibling.disabled = n === 0;
    });
  }
  function change(id, d) {
    cart[id] = Math.max(0, (cart[id] || 0) + d);
    if (!cart[id]) delete cart[id];
    renderCart();
  }
  function stepper(id, name) {
    const w = el('span', 'step');
    const minus = el('button', null, '−');
    minus.type = 'button';
    minus.disabled = !cart[id];
    minus.setAttribute('aria-label', `Remove one ${name}`);
    minus.onclick = () => change(id, -1);
    const n = el('span', 'qty', String(cart[id] || 0));
    n.dataset.qty = id;
    n.setAttribute('aria-live', 'polite');
    const plus = el('button', 'plus', '+');
    plus.type = 'button';
    plus.setAttribute('aria-label', `Add one ${name}`);
    plus.onclick = () => change(id, 1);
    w.append(minus, n, plus);
    return w;
  }
  cartToggle.onclick = () => {
    const open = cartBody.hidden;
    cartBody.hidden = !open;
    cartToggle.setAttribute('aria-expanded', String(open));
  };
  document.getElementById('cart-clear').onclick = () => {
    Object.keys(cart).forEach((k) => delete cart[k]);
    renderCart();
  };
  document.getElementById('cart-send').onclick = () => {
    let total = 0;
    const lines = Object.keys(cart).filter((id) => byId[id]).map((id) => {
      total += byId[id].price * cart[id];
      return `- ${cart[id]} x ${byId[id].name} (${rs(byId[id].price * cart[id])})`;
    });
    if (!lines.length) return;
    window.open(wa(`Hello ${site.name}, I would like to order:\n${lines.join('\n')}\nTotal: ${rs(total)}\nPlease confirm pickup or delivery time.`), '_blank', 'noopener');
  };

  // ---------- specials ----------
  const sp = document.getElementById('specials-list');
  if (sp) {
    if (!specials.length) sp.closest('section').hidden = true;
    specials.forEach((s) => {
      const card = el('article', 'sp reveal');
      const ph = photoBox(s.img, 1000, '(min-width: 960px) 380px, 82vw');
      ph.appendChild(el('span', 'sp-tag', 'Today only'));
      const body = el('div', 'sp-body');
      body.append(el('h3', null, s.name), el('p', null, s.desc));
      const foot = el('div', 'sp-foot');
      foot.append(el('span', 'price', rs(s.price)), stepper(s.id, s.name));
      body.appendChild(foot);
      card.append(ph, body);
      sp.appendChild(card);
    });
  }

  // ---------- menu with category tabs ----------
  const tabs = document.getElementById('filters');
  const list = document.getElementById('menu-list');
  const mPhoto = document.getElementById('menu-photo');
  const mImg = document.getElementById('menu-img');
  const catImgs = site.categoryImages || {};
  let current = window.innerWidth < 960 && (site.categories || []).length ? site.categories[0] : 'All';
  function menuItem(m) {
    const row = el('div', 'mi');
    const top = el('div', 'mi-top');
    top.append(el('span', 'mi-name', m.name), el('span', 'mi-lead'), el('span', 'mi-price', rs(m.price)));
    row.append(top, stepper(m.id, m.name), el('p', 'mi-desc', m.desc));
    return row;
  }
  function renderMenu(animate) {
    list.textContent = '';
    const cats = current === 'All' ? (site.categories || []) : [current];
    cats.forEach((cat) => {
      const items = menu.filter((m) => m.cat === cat);
      if (!items.length) return;
      if (current === 'All') list.appendChild(el('h3', 'menu-cat', cat));
      items.forEach((m) => list.appendChild(menuItem(m)));
    });
    if (animate) { list.classList.remove('fade'); void list.offsetWidth; list.classList.add('fade'); }
    const data = current === 'All' ? imgs.cappuccino : catImgs[current];
    if (data && mImg) {
      if (!animate) setImg(mImg, data, 1000, '(min-width: 960px) 40vw, 100vw');
      else {
        mPhoto.classList.add('swap');
        setTimeout(() => {
          setImg(mImg, data, 1000, '(min-width: 960px) 40vw, 100vw');
          const done = () => mPhoto.classList.remove('swap');
          if (mImg.complete) done(); else { mImg.onload = done; mImg.onerror = done; }
        }, 200);
      }
    }
  }
  if (tabs) {
    ['All'].concat(site.categories || []).forEach((cat) => {
      const b = el('button', 'tab', cat);
      b.type = 'button';
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-selected', cat === current ? 'true' : 'false');
      b.onclick = () => {
        if (current === cat) return;
        current = cat;
        tabs.querySelectorAll('button').forEach((x) => x.setAttribute('aria-selected', x === b ? 'true' : 'false'));
        // Smooth change: View Transitions where the browser has them, the fade otherwise.
        if (document.startViewTransition && !reduceMotion) document.startViewTransition(() => renderMenu(false));
        else renderMenu(true);
      };
      tabs.appendChild(b);
    });
    renderMenu(false);
  }
  renderCart();

  // ---------- cake builder with a live picture ----------
  const cake = site.cake || { sizes: [1], flavours: [], deliveryFee: 0, leadDays: 1 };
  const flavours = cake.flavours || [];
  const from = document.getElementById('cake-from');
  if (from && flavours.length) from.textContent = `from ${rs(Math.min(...flavours.map((f) => f.pricePerLb)))} per lb`;

  const form = document.getElementById('cake-form');
  const svg = document.getElementById('cake-svg');
  if (form && svg) {
    const sizesBox = document.getElementById('cake-sizes');
    const flBox = document.getElementById('cake-flavours');
    const price = document.getElementById('cake-price');
    const brk = document.getElementById('cake-break');
    const note = document.getElementById('cake-note');
    const date = document.getElementById('cake-date');
    const msgIn = document.getElementById('cake-msg');
    const err = document.getElementById('cake-err');

    cake.sizes.forEach((s, i) => {
      const l = el('label', 'opt-c');
      const r = document.createElement('input');
      r.type = 'radio'; r.name = 'size'; r.value = s; r.checked = i === 0;
      const sp2 = el('span');
      sp2.append(document.createTextNode(`${s} lb`), el('span', 'opt-sub', `${Math.min(i + 1, 3)} tier${i ? 's' : ''}`));
      l.append(r, sp2);
      sizesBox.appendChild(l);
    });
    flavours.forEach((f, i) => {
      const l = el('label', 'opt-c');
      const r = document.createElement('input');
      r.type = 'radio'; r.name = 'flavour'; r.value = f.name; r.checked = i === 0;
      const s = el('span');
      const sw = el('i', 'swatch');
      sw.style.setProperty('--sp', f.sponge || '#E9D3B0');
      sw.style.setProperty('--fr', f.frosting || '#FFF7E8');
      const t = el('span', 'fl-txt');
      t.append(document.createTextNode(f.name), el('span', 'opt-sub', `${rs(f.pricePerLb)} / lb`));
      s.append(sw, t);
      l.append(r, s);
      flBox.appendChild(l);
    });

    // Draw the stand and three tiers once; changes only recolour, show or hide them.
    const W = [230, 176, 124], H = [72, 62, 54];
    const tops = []; let y = 262;
    for (let i = 0; i < 3; i++) { y -= H[i]; tops.push(y); }
    svg.appendChild(svgEl('ellipse', { cx: 160, cy: 292, rx: 110, ry: 6, fill: 'rgba(0,0,0,.35)' }));
    svg.appendChild(svgEl('path', { d: 'M138 270h44l10 20h-64z', fill: '#E4D3B8' }));
    svg.appendChild(svgEl('ellipse', { cx: 160, cy: 268, rx: 140, ry: 11, fill: '#F4E8D6' }));
    svg.appendChild(svgEl('ellipse', { cx: 160, cy: 265, rx: 132, ry: 7, fill: '#FFF9F0' }));
    const tiers = [];
    for (let i = 0; i < 3; i++) {
      const g = svgEl('g', { class: 'tier' });
      const x = 160 - W[i] / 2, t = tops[i];
      const sponge = svgEl('rect', { x, y: t, width: W[i], height: H[i], rx: 7 });
      const fill1 = svgEl('rect', { x, y: t + H[i] * 0.4, width: W[i], height: 5 });
      const fill2 = svgEl('rect', { x, y: t + H[i] * 0.7, width: W[i], height: 5 });
      const shade = svgEl('rect', { x: x + W[i] - 22, y: t, width: 22, height: H[i], rx: 7, fill: 'rgba(0,0,0,.12)' });
      const cap = svgEl('rect', { x: x - 3, y: t - 5, width: W[i] + 6, height: 14, rx: 7 });
      g.append(sponge, fill1, fill2, shade, cap);
      const drips = [];
      const n = Math.floor(W[i] / 19);
      for (let k = 0; k < n; k++) {
        const len = 8 + ((k * 7 + i * 5) % 5) * 4;
        const d = svgEl('rect', { x: x + 6 + k * (W[i] - 12) / n, y: t + 4, width: 8, height: len, rx: 4 });
        drips.push(d); g.appendChild(d);
      }
      // little sugar pearls along the base of each tier
      const pearls = [];
      for (let k = 0; k < Math.floor(W[i] / 14); k++) {
        const p = svgEl('circle', { cx: x + 7 + k * 14, cy: t + H[i] - 3, r: 3.2, fill: '#F3C98F' });
        pearls.push(p); g.appendChild(p);
      }
      svg.appendChild(g);
      tiers.push({ g, sponge, fill1, fill2, cap, drips });
    }
    // Topper: berries and the message plaque. It moves to the top of the highest tier.
    const topper = svgEl('g', { class: 'plaque' });
    [[118, -4], [128, -9], [202, -4], [192, -9]].forEach(([cx, cy]) => topper.appendChild(svgEl('circle', { cx, cy, r: 6, fill: '#A3222C' })));
    const plaque = svgEl('g', {});
    plaque.append(
      svgEl('rect', { x: 92, y: -44, width: 136, height: 30, rx: 8, fill: '#FFF9F0', stroke: '#D0924A', 'stroke-width': 1.5 }),
      svgEl('path', { d: 'M160 -14v14', stroke: '#D0924A', 'stroke-width': 2 })
    );
    const plaqueText = svgEl('text', { x: 160, y: -24, 'text-anchor': 'middle', 'font-family': 'Young Serif, Georgia, serif', fill: '#2A1810' });
    plaque.appendChild(plaqueText);
    topper.appendChild(plaque);
    svg.appendChild(topper);

    const min = new Date();
    min.setDate(min.getDate() + (cake.leadDays || 0));
    const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    date.min = iso(min);
    note.textContent = `Order at least ${cake.leadDays} day${cake.leadDays === 1 ? '' : 's'} ahead. Delivery adds ${rs(cake.deliveryFee)}. We confirm the final price on WhatsApp.`;

    let lastTotal = null;
    const calc = () => {
      const lb = Number((form.querySelector('input[name=size]:checked') || {}).value) || 0;
      const fname = (form.querySelector('input[name=flavour]:checked') || {}).value;
      const f = flavours.find((x) => x.name === fname) || { name: '', pricePerLb: 0 };
      const mode = form.querySelector('input[name=mode]:checked').value;
      const fee = mode === 'Delivery' ? cake.deliveryFee : 0;
      const total = lb * f.pricePerLb + fee;
      countTo(price, total);
      brk.textContent = `${lb} lb ${f.name} x ${rs(f.pricePerLb)}${fee ? ` + delivery ${rs(fee)}` : ''}`;
      if (lastTotal !== null && lastTotal !== total) { price.classList.remove('pop'); void price.offsetWidth; price.classList.add('pop'); }
      lastTotal = total;

      // picture: one tier per size step, coloured by flavour
      const count = Math.max(1, Math.min(3, cake.sizes.indexOf(lb) + 1));
      tiers.forEach((t, i) => {
        t.g.classList.toggle('off', i >= count);
        t.sponge.setAttribute('fill', f.sponge || '#E9D3B0');
        [t.fill1, t.fill2, t.cap].concat(t.drips).forEach((p) => p.setAttribute('fill', f.frosting || '#FFF7E8'));
      });
      topper.style.transform = `translateY(${tops[count - 1] - 4}px)`;
      const msg = msgIn.value.trim();
      plaque.style.opacity = msg ? '1' : '0';
      plaqueText.textContent = msg;
      plaqueText.setAttribute('font-size', msg.length > 18 ? 9 : msg.length > 12 ? 11 : 13);
      svg.setAttribute('aria-label', `${count}-tier ${f.name} cake${msg ? `, message: ${msg}` : ''}`);
      return { lb, f, mode, total };
    };
    form.addEventListener('input', calc);
    form.addEventListener('change', calc);
    calc();
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('cake-name').value.trim();
      const problems = [];
      if (!name) problems.push('your name');
      if (!date.value) problems.push('the date you need it');
      else if (date.value < date.min) problems.push(`a date from ${date.min} onwards`);
      if (problems.length) {
        err.textContent = `Please add ${problems.join(' and ')}, then send again.`;
        err.hidden = false;
        (name ? date : document.getElementById('cake-name')).focus();
        return;
      }
      err.hidden = true;
      document.getElementById('cake-name').setAttribute('aria-invalid', 'false');
      const c2 = calc();
      const msg = msgIn.value.trim();
      const lines = [
        `Hello ${site.name}, I would like to order a custom cake:`,
        `Size: ${c2.lb} lb`,
        `Flavour: ${c2.f.name}`,
        `Message on cake: ${msg || 'none'}`,
        `${c2.mode}`,
        `Date needed: ${date.value}`,
        `Name: ${name}`,
        `Estimated price: ${rs(c2.total)}`,
      ];
      const text = lines.join('\n');
      openWa(text);
      sentState(form, () => openWa(text));
    });
  }

  // ---------- about and reviews ----------
  const ab = document.getElementById('about-list');
  if (ab) (site.about || []).forEach((t) => { const li = el('li'); li.append(icon('check'), el('span', null, t)); ab.appendChild(li); });

  const STAR = 'M12 2.8l2.8 5.8 6.300.9-4.600 4.400 1.100 6.300L12 17.200 6.400 20.200l1.100-6.300L2.900 9.500l6.300-.9z';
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

  // ---------- photos fade in when loaded (the warm gradient shows until then) ----------
  document.querySelectorAll('.ph img').forEach((img) => {
    const ok = () => img.classList.add('ok');
    if (img.complete && img.naturalWidth) ok(); else img.addEventListener('load', ok);
  });

  // ---------- sticky header and reveal on scroll ----------
  const bar = document.getElementById('bar');
  const hero = document.querySelector('.hero');
  const reduce = reduceMotion;
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => bar.classList.toggle('show', !e.isIntersecting), { rootMargin: '-80px 0px 0px 0px' }).observe(hero);
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.reveal').forEach((r, i) => {
      if (reduce) r.classList.add('in');
      else { r.style.transitionDelay = `${(i % 3) * 70}ms`; io.observe(r); }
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
