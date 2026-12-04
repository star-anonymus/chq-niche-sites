// Applies config.js and the link (?name=&city=&phone=) to the page, then builds the fast food features:
// deal of the day, menu with sizes, combo builder and a WhatsApp order cart with delivery or pickup.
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

  document.title = `${site.name} | ${site.kind || 'Fast food'} in ${site.city}`;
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
  if (c.red) root.setProperty('--red', c.red);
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
  const icon = (id) => {
    const s = svgEl('svg', { class: 'ic', 'aria-hidden': 'true' });
    s.appendChild(svgEl('use', { href: '#i-' + id }));
    return s;
  };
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
  setImg(document.getElementById('hero-img'), imgs.hero, 1600, '100vw');
  document.querySelectorAll('img[data-img]').forEach((img) => {
    const w = Number(img.dataset.w) || 1000;
    setImg(img, imgs[img.dataset.img], w, w > 600 ? '(min-width: 960px) 45vw, 100vw' : undefined);
  });

  const toastEl = document.getElementById('toast');
  let toastT;
  const toast = (t) => {
    toastEl.textContent = t;
    toastEl.classList.add('show');
    clearTimeout(toastT);
    toastT = setTimeout(() => toastEl.classList.remove('show'), 1800);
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
    const dl = (site.delivery || {}).time;
    if (dl) {
      const d = el('span', 'proof-item');
      d.append(icon('scooter'), document.createTextNode(`Delivery in ${dl}`));
      proof.appendChild(d);
    }
  }

  // Trust strip
  const trust = document.getElementById('trust');
  const trustIcons = ['clock', 'scooter', 'flame', 'cash'];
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
      const text = `Hello ${site.name}. ${form.dataset.whatsapp}\n${lines.join('\n')}`;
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

  // ---------- cart ----------
  const menu = site.menu || [];
  const byId = {};
  menu.forEach((m) => { byId[m.id] = m; });
  const del = Object.assign({ fee: 0, freeOver: 0, time: '' }, site.delivery || {});
  const cart = new Map(); // key -> { label, price, qty }

  const cartbar = document.getElementById('cartbar');
  const dock = document.getElementById('dock');
  const openBtn = document.getElementById('cart-open');
  const wrap = document.getElementById('sheet-wrap');
  const linesEl = document.getElementById('lines');
  const form = document.getElementById('order-form');
  const addrFld = document.getElementById('addr-fld');
  const addrIn = document.getElementById('o-addr');
  const nameIn = document.getElementById('o-name');
  const err = document.getElementById('o-err');

  const mode = () => form.querySelector('input[name=mode]:checked').value;
  function totals() {
    let food = 0, count = 0;
    cart.forEach((it) => { food += it.price * it.qty; count += it.qty; });
    const fee = mode() === 'Delivery' && !(del.freeOver && food >= del.freeOver) ? del.fee : 0;
    return { food, count, fee, total: food + fee };
  }
  function add(key, label, price, n) {
    const it = cart.get(key) || { label, price, qty: 0 };
    it.qty += n || 1;
    cart.set(key, it);
    renderCart();
    toast(`Added ${label}`);
    openBtn.classList.remove('bump'); void openBtn.offsetWidth; openBtn.classList.add('bump');
  }
  function change(key, d) {
    const it = cart.get(key);
    if (!it) return;
    it.qty += d;
    if (it.qty < 1) cart.delete(key);
    renderCart();
  }
  function renderCart() {
    const t = totals();
    document.getElementById('cart-count').textContent = `${t.count} item${t.count === 1 ? '' : 's'}`;
    document.getElementById('cart-total').textContent = rs(t.total);
    cartbar.hidden = t.count === 0;
    dock.hidden = t.count > 0;
    document.body.classList.toggle('has-cart', t.count > 0);
    if (!t.count && !wrap.hidden) closeSheet();

    linesEl.textContent = '';
    cart.forEach((it, key) => {
      const li = el('li');
      const txt = el('span', 'l-name', it.label);
      const st = el('span', 'step');
      const minus = el('button', null, '−');
      minus.type = 'button'; minus.setAttribute('aria-label', `Remove one ${it.label}`);
      minus.onclick = () => change(key, -1);
      const plus = el('button', null, '+');
      plus.type = 'button'; plus.setAttribute('aria-label', `Add one more ${it.label}`);
      plus.onclick = () => change(key, 1);
      st.append(minus, el('span', 'qty', String(it.qty)), plus);
      li.append(txt, st, el('strong', 'l-price', rs(it.price * it.qty)));
      linesEl.appendChild(li);
    });

    const isDel = mode() === 'Delivery';
    addrFld.hidden = !isDel;
    document.getElementById('s-food').textContent = rs(t.food);
    document.getElementById('s-del-row').hidden = !isDel;
    document.getElementById('s-del').textContent = t.fee ? rs(t.fee) : 'Free';
    document.getElementById('s-total').textContent = rs(t.total);
    const free = document.getElementById('free');
    free.hidden = !isDel || !del.freeOver || !del.fee;
    if (!free.hidden) {
      const left = del.freeOver - t.food;
      document.getElementById('free-txt').textContent = left > 0
        ? `Add ${rs(left)} more for free delivery`
        : 'Free delivery unlocked';
      document.getElementById('free-fill').style.width = Math.min(100, (t.food / del.freeOver) * 100) + '%';
      free.classList.toggle('done', left <= 0);
    }
  }

  let lastFocus = null;
  function openSheet() {
    lastFocus = document.activeElement;
    wrap.hidden = false;
    openBtn.setAttribute('aria-expanded', 'true');
    document.body.classList.add('sheet-open');
    requestAnimationFrame(() => wrap.classList.add('open'));
    document.getElementById('sheet-close').focus();
  }
  function closeSheet() {
    wrap.classList.remove('open');
    openBtn.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('sheet-open');
    setTimeout(() => { wrap.hidden = true; }, 220);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  openBtn.onclick = openSheet;
  document.getElementById('sheet-close').onclick = closeSheet;
  document.getElementById('sheet-bg').onclick = closeSheet;
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !wrap.hidden) closeSheet(); });
  document.getElementById('cart-clear').onclick = () => { cart.clear(); renderCart(); };
  form.addEventListener('change', renderCart);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const t = totals();
    if (!t.count) return;
    const isDel = mode() === 'Delivery';
    const missing = [];
    if (!nameIn.value.trim()) missing.push('your name');
    if (isDel && addrIn.value.trim().length < 6) missing.push('the delivery address');
    if (missing.length) {
      err.textContent = `Please add ${missing.join(' and ')}, then send again.`;
      err.hidden = false;
      (isDel && addrIn.value.trim().length < 6 ? addrIn : nameIn).focus();
      return;
    }
    err.hidden = true;
    const lines = [];
    cart.forEach((it) => lines.push(`- ${it.qty} x ${it.label} (${rs(it.price * it.qty)})`));
    const note = document.getElementById('o-note').value.trim();
    const msg = [
      `Hello ${site.name}, I would like to order:`,
      ...lines,
      `Food: ${rs(t.food)}`,
      isDel ? `Delivery: ${t.fee ? rs(t.fee) : 'free'}` : 'Pickup from the shop',
      `Total: ${rs(t.total)}`,
      `Name: ${nameIn.value.trim()}`,
      isDel ? `Address: ${addrIn.value.trim()}` : '',
      note ? `Note: ${note}` : '',
    ].filter(Boolean);
    const text = msg.join('\n');
    openWa(text);
    sentState(form, () => openWa(text));
  });

  const addBtn = (label, onClick) => {
    const b = el('button', 'add');
    b.type = 'button';
    b.append(icon('plus'), el('span', null, 'Add'));
    b.setAttribute('aria-label', `Add ${label} to order`);
    b.onclick = onClick;
    return b;
  };

  // ---------- deal of the day ----------
  const dod = site.dealOfDay;
  const dodBox = document.getElementById('dod');
  if (!dod) dodBox.hidden = true;
  else {
    setImg(document.getElementById('dod-img'), dod.img, 800, '(min-width: 960px) 420px, 92vw');
    document.getElementById('dod-h').textContent = dod.name;
    document.getElementById('dod-desc').textContent = dod.desc;
    document.getElementById('dod-was').textContent = dod.was ? rs(dod.was) : '';
    document.getElementById('dod-price').textContent = rs(dod.price);
    document.getElementById('dod-add').onclick = () => add('dod', `${dod.name} (deal of the day)`, dod.price);
    const ends = document.getElementById('dod-ends');
    const [eh, em] = String(dod.endsAt || '23:59').split(':').map(Number);
    const tick = () => {
      const now = new Date();
      const end = new Date(now);
      end.setHours(eh || 0, em || 0, 59, 0);
      const mins = Math.round((end - now) / 60000);
      ends.textContent = mins > 0
        ? `Today only. Ends in ${Math.floor(mins / 60)}h ${String(mins % 60).padStart(2, '0')}m`
        : 'Today only';
    };
    tick();
    setInterval(tick, 30000);
  }

  // ---------- menu with category tabs and pizza sizes ----------
  const cats = site.categories || [];
  const catImgs = site.categoryImages || {};
  const tabs = document.getElementById('tabs');
  const list = document.getElementById('menu-list');
  const mPhoto = document.getElementById('menu-photo');
  const mImg = document.getElementById('menu-img');
  const mCap = document.getElementById('menu-cap');
  let current = cats.includes('Burgers') ? 'Burgers' : cats[0];

  function menuItem(m) {
    const row = el('article', 'mi');
    const top = el('div', 'mi-top');
    const priceEl = el('span', 'mi-price');
    top.append(el('h3', 'mi-name', m.name), priceEl);
    row.appendChild(top);
    const foot = el('div', 'mi-foot');
    const desc = el('p', 'mi-desc', m.desc || '');
    if (m.sizes && m.sizes.length) {
      if (m.desc) row.appendChild(desc);
      let pick = Math.min(1, m.sizes.length - 1);
      const seg = el('div', 'sizes');
      seg.setAttribute('role', 'radiogroup');
      seg.setAttribute('aria-label', `${m.name} size`);
      const show = () => {
        priceEl.textContent = rs(m.sizes[pick][1]);
        seg.querySelectorAll('button').forEach((b, i) => b.setAttribute('aria-checked', String(i === pick)));
      };
      m.sizes.forEach(([label], i) => {
        const b = el('button', null, label);
        b.type = 'button';
        b.setAttribute('role', 'radio');
        b.onclick = () => { pick = i; show(); };
        seg.appendChild(b);
      });
      show();
      foot.append(seg, addBtn(m.name, () => {
        const [label, price] = m.sizes[pick];
        add(`${m.id}|${label}`, `${m.name} pizza, ${label}`, price);
      }));
    } else {
      priceEl.textContent = rs(m.price);
      foot.append(desc, addBtn(m.name, () => add(m.id, m.name, m.price)));
    }
    row.appendChild(foot);
    return row;
  }
  function renderMenu(animate) {
    list.textContent = '';
    menu.filter((m) => m.cat === current).forEach((m) => list.appendChild(menuItem(m)));
    mCap.textContent = current;
    const data = catImgs[current];
    if (!data) return;
    if (!animate) { setImg(mImg, data, 1000, '(min-width: 960px) 40vw, 100vw'); return; }
    list.classList.remove('fade'); void list.offsetWidth; list.classList.add('fade');
    mPhoto.classList.add('swap');
    setTimeout(() => {
      setImg(mImg, data, 1000, '(min-width: 960px) 40vw, 100vw');
      const done = () => mPhoto.classList.remove('swap');
      if (mImg.complete) done(); else { mImg.onload = done; mImg.onerror = done; }
    }, 160);
  }
  function selectCat(cat, animate) {
    if (!cats.includes(cat)) return;
    current = cat;
    tabs.querySelectorAll('button').forEach((x) => {
      const on = x.textContent === cat;
      x.setAttribute('aria-selected', String(on));
      x.tabIndex = on ? 0 : -1;
      if (on && animate) x.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
    });
    // Smooth change: View Transitions where the browser has them, the fade otherwise.
    if (animate && document.startViewTransition && !reduceMotion) document.startViewTransition(() => renderMenu(false));
    else renderMenu(animate);
  }
  cats.forEach((cat) => {
    const b = el('button', 'tab', cat);
    b.type = 'button';
    b.setAttribute('role', 'tab');
    b.onclick = () => { if (current !== cat) selectCat(cat, true); };
    tabs.appendChild(b);
  });
  tabs.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const i = cats.indexOf(current) + (e.key === 'ArrowRight' ? 1 : -1);
    const next = cats[(i + cats.length) % cats.length];
    selectCat(next, true);
    tabs.querySelector('[aria-selected=true]').focus();
  });
  selectCat(current, false);

  // Category rail under the hero: photo chips that jump into the menu.
  const rail = document.getElementById('rail');
  cats.filter((cat) => cat !== 'Deals').forEach((cat) => {
    const a = el('a', 'rail-item');
    a.href = '#menu';
    const ph = el('span', 'ph');
    const i = el('img');
    i.width = 120; i.height = 120; i.decoding = 'async'; i.loading = 'lazy';
    setImg(i, Object.assign({}, catImgs[cat], { alt: '' }), 120);
    ph.appendChild(i);
    a.append(ph, el('span', null, cat));
    a.onclick = () => selectCat(cat, false);
    rail.appendChild(a);
  });

  // ---------- combo builder ----------
  const combo = site.combo;
  const comboSec = document.getElementById('combo');
  if (!combo) comboSec.hidden = true;
  else {
    const groups = { burger: combo.burgers || [], side: combo.sides || [], drink: combo.drinks || [] };
    const picked = {};
    document.querySelectorAll('img[data-combo]').forEach((img) => setImg(img, (combo.images || {})[img.dataset.combo], 400));
    Object.keys(groups).forEach((g) => {
      const box = document.getElementById('pick-' + g);
      groups[g].filter((id) => byId[id]).forEach((id, i) => {
        const m = byId[id];
        const l = el('label', 'chip');
        const r = document.createElement('input');
        r.type = 'radio'; r.name = g; r.value = id; r.checked = i === 0;
        const s = el('span');
        s.append(el('span', 'chip-name', m.name), el('span', 'chip-price', rs(m.price)));
        l.append(r, s);
        box.appendChild(l);
      });
    });
    const priceEl = document.getElementById('combo-price');
    let last = null;
    const calc = () => {
      let sum = 0;
      Object.keys(groups).forEach((g) => {
        const r = document.querySelector(`input[name=${g}]:checked`);
        picked[g] = r ? byId[r.value] : null;
        document.getElementById('slot-' + g).textContent = picked[g] ? picked[g].name : '';
        if (picked[g]) sum += picked[g].price;
      });
      const off = Math.min(combo.discount || 0, sum);
      const total = sum - off;
      countTo(priceEl, total);
      document.getElementById('combo-was').textContent = off ? rs(sum) : '';
      document.getElementById('combo-save').textContent = off ? `You save ${rs(off)} on this combo` : '';
      if (last !== null && last !== total) { priceEl.classList.remove('pop'); void priceEl.offsetWidth; priceEl.classList.add('pop'); }
      last = total;
      return total;
    };
    document.getElementById('combo-form').addEventListener('change', calc);
    calc();
    document.getElementById('combo-add').onclick = () => {
      const total = calc();
      const p = ['burger', 'side', 'drink'].map((g) => picked[g]).filter(Boolean);
      if (p.length < 3) return;
      add('combo|' + p.map((m) => m.id).join('|'), `Combo: ${p.map((m) => m.name).join(' + ')}`, total);
    };
  }

  renderCart();

  // ---------- delivery facts, kitchen list and reviews ----------
  const facts = document.getElementById('facts');
  if (facts) {
    const f = [];
    if (del.time) f.push(['scooter', `Delivery in about ${del.time}`]);
    if (del.fee) f.push(['cash', `Delivery ${rs(del.fee)}${del.freeOver ? `, free on orders over ${rs(del.freeOver)}` : ''}`]);
    else f.push(['cash', 'Free delivery']);
    f.push(['bag', 'Pickup ready when you arrive: order ahead on WhatsApp']);
    f.forEach(([ic, t]) => { const li = el('li'); li.append(icon(ic), el('span', null, t)); facts.appendChild(li); });
  }
  const ab = document.getElementById('about-list');
  if (ab) (site.about || []).forEach((t) => { const li = el('li'); li.append(icon('check'), el('span', null, t)); ab.appendChild(li); });

  const STAR = 'M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3-4.6-4.4 6.3-.9z';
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

  // ---------- sticky header ----------
  const bar = document.getElementById('bar');
  const hero = document.querySelector('.hero');
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => bar.classList.toggle('show', !e.isIntersecting), { rootMargin: '-120px 0px 0px 0px' }).observe(hero);
  } else bar.classList.add('show');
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
