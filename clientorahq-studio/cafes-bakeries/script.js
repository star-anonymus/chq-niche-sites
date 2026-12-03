// Applies config.js and the link (?name=&city=&phone=) to the page, then builds the cafe features.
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
  if (nameFromLink) site.email = ''; // the demo's email is not theirs
  const phoneDigits = site.phone.replace(/[^\d+]/g, '');

  document.title = `${site.name} · ${site.city}`;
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
    if (kind === 'whatsapp') a.href = wa(`Hello ${site.name}, I found you on your website.`);
    if (kind === 'call') a.href = `tel:${phoneDigits}`;
    if (kind === 'email' && site.email) a.href = `mailto:${site.email}`;
  });

  const map = document.getElementById('map-link');
  if (map) map.href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(`${site.name} ${site.city}`);

  const hours = document.getElementById('hours');
  if (hours) site.hours.forEach(([d, t]) => {
    const li = document.createElement('li');
    const b = document.createElement('span');
    b.textContent = d;
    const s = document.createElement('span');
    s.textContent = t;
    li.append(b, s);
    hours.appendChild(li);
  });

  const root = document.documentElement.style;
  root.setProperty('--primary', site.colors.primary);
  root.setProperty('--dark', site.colors.dark);
  root.setProperty('--light', site.colors.light);

  // Forms with data-whatsapp send every filled field as one WhatsApp message.
  document.querySelectorAll('form[data-whatsapp]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const lines = [...new FormData(form)].filter(([, v]) => String(v).trim()).map(([k, v]) => `${k}: ${v}`);
      window.open(wa(`${form.dataset.whatsapp}\n${lines.join('\n')}`), '_blank', 'noopener');
    });
  });

  window.SITE_LIVE = site;

  // ---------- niche code ----------
  const rs = (n) => 'Rs ' + Number(n).toLocaleString('en-US');
  const el = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  };
  // Simple icons, one per category (static SVG written for this demo).
  const P = {
    'Coffee & chai': '<path d="M5 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5zM16 10h2a2.500 2.500 0 0 1 0 5h-2M8 3c-1 1.500 1 2 0 4M12 3c-1 1.500 1 2 0 4"/>',
    'Cakes & pastries': '<path d="M4 20h16v-6H4zM6 14v-3h12v3M12 11V7M12 4c-1 1.200 0 2 0 3 .8-1 1-1.800 0-3"/>',
    'Bread & bakery': '<path d="M5 11a4 4 0 0 1 4-5h6a4 4 0 0 1 4 5v8H5zM10 12v3M14 12v3"/>',
    'Savoury': '<path d="M3 15c0-5 4-9 9-9s9 4 9 9zM3 18h18M9 11l1 1M14 10l1 1"/>',
    'Cold drinks': '<path d="M7 5h10l-1.500 15h-7zM8 10h8M13 5l2-3"/>',
  };
  const icon = (cat) => {
    const s = el('span', 'ico');
    s.innerHTML = `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[cat] || P['Savoury']}</svg>`;
    return s;
  };

  const menu = site.menu || [];
  const specials = site.specials || [];
  const byId = {};
  menu.forEach((m) => { byId[m.id] = m; });
  specials.forEach((m) => { byId[m.id] = Object.assign({ cat: 'Coffee & chai' }, m); });
  const cart = {}; // id -> qty

  const cartBox = document.getElementById('cart');
  const cartLines = document.getElementById('cart-lines');
  const cartTotal = document.getElementById('cart-total');

  function renderCart() {
    cartLines.innerHTML = '';
    let total = 0, count = 0;
    Object.keys(cart).forEach((id) => {
      const it = byId[id], n = cart[id];
      if (!it || n < 1) return;
      total += it.price * n;
      count += n;
      const li = el('li');
      li.appendChild(el('span', 'cl-name', `${n} x ${it.name}`));
      li.appendChild(el('span', 'cl-price', rs(it.price * n)));
      cartLines.appendChild(li);
    });
    cartTotal.textContent = rs(total);
    cartBox.hidden = count === 0;
    document.body.classList.toggle('has-cart', count > 0);
    document.querySelectorAll('[data-qty]').forEach((s) => { s.textContent = cart[s.dataset.qty] || 0; });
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
    minus.setAttribute('aria-label', `Remove one ${name}`);
    minus.onclick = () => change(id, -1);
    const n = el('span', 'qty', '0');
    n.dataset.qty = id;
    n.setAttribute('aria-live', 'polite');
    const plus = el('button', 'plus', '+');
    plus.type = 'button';
    plus.setAttribute('aria-label', `Add one ${name}`);
    plus.onclick = () => change(id, 1);
    w.append(minus, n, plus);
    return w;
  }

  // Specials strip
  const sp = document.getElementById('specials-list');
  if (sp) {
    if (!specials.length) sp.closest('section').hidden = true;
    specials.forEach((s) => {
      const c = el('div', 'special');
      c.appendChild(el('span', 'tag', 'Today'));
      c.appendChild(el('h3', null, s.name));
      c.appendChild(el('p', null, s.desc));
      const row = el('div', 'row');
      row.appendChild(el('strong', null, rs(s.price)));
      row.appendChild(stepper(s.id, s.name));
      c.appendChild(row);
      sp.appendChild(c);
    });
  }

  // Menu with category filter
  const filters = document.getElementById('filters');
  const list = document.getElementById('menu-list');
  let current = 'All';
  function renderMenu() {
    list.innerHTML = '';
    menu.filter((m) => current === 'All' || m.cat === current).forEach((m) => {
      const card = el('article', 'item');
      card.appendChild(icon(m.cat));
      const body = el('div', 'body');
      body.appendChild(el('h3', null, m.name));
      body.appendChild(el('p', null, m.desc));
      const row = el('div', 'row');
      row.appendChild(el('strong', null, rs(m.price)));
      row.appendChild(stepper(m.id, m.name));
      body.appendChild(row);
      card.appendChild(body);
      list.appendChild(card);
    });
    renderCart();
  }
  if (filters) {
    ['All'].concat(site.categories || []).forEach((c) => {
      const b = el('button', 'pill', c);
      b.type = 'button';
      b.setAttribute('aria-pressed', c === 'All' ? 'true' : 'false');
      b.onclick = () => {
        current = c;
        filters.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', x === b ? 'true' : 'false'));
        renderMenu();
      };
      filters.appendChild(b);
    });
    renderMenu();
  }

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

  // Cake builder
  const cake = site.cake || { sizes: [1], flavours: [], deliveryFee: 0, leadDays: 1 };
  const form = document.getElementById('cake-form');
  if (form) {
    const sizesBox = document.getElementById('cake-sizes');
    const flav = document.getElementById('cake-flavour');
    const price = document.getElementById('cake-price');
    const note = document.getElementById('cake-note');
    const date = document.getElementById('cake-date');
    cake.sizes.forEach((s, i) => {
      const l = el('label', 'chip');
      const r = document.createElement('input');
      r.type = 'radio'; r.name = 'size'; r.value = s; r.checked = i === 0;
      l.append(r, el('span', null, `${s} lb`));
      sizesBox.appendChild(l);
    });
    cake.flavours.forEach((f) => {
      const o = el('option', null, `${f.name} (${rs(f.pricePerLb)} per lb)`);
      o.value = f.name;
      flav.appendChild(o);
    });
    const min = new Date();
    min.setDate(min.getDate() + (cake.leadDays || 0));
    const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    date.min = iso(min);
    note.textContent = `Please order at least ${cake.leadDays} day${cake.leadDays === 1 ? '' : 's'} ahead. Delivery adds ${rs(cake.deliveryFee)}. The final price is confirmed on WhatsApp.`;

    const calc = () => {
      const lb = Number((form.querySelector('input[name=size]:checked') || {}).value) || 0;
      const f = cake.flavours.find((x) => x.name === flav.value) || { pricePerLb: 0 };
      const mode = form.querySelector('input[name=mode]:checked').value;
      const total = lb * f.pricePerLb + (mode === 'Delivery' ? cake.deliveryFee : 0);
      price.textContent = rs(total);
      return { lb, f, mode, total };
    };
    form.addEventListener('input', calc);
    form.addEventListener('change', calc);
    calc();
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const c = calc();
      const msg = document.getElementById('cake-msg').value.trim();
      const lines = [
        `Hello ${site.name}, I would like to order a custom cake:`,
        `Size: ${c.lb} lb`,
        `Flavour: ${c.f.name}`,
        `Message on cake: ${msg || 'none'}`,
        `${c.mode}`,
        `Date needed: ${date.value}`,
        `Name: ${document.getElementById('cake-name').value.trim()}`,
        `Estimated price: ${rs(c.total)}`,
      ];
      window.open(wa(lines.join('\n')), '_blank', 'noopener');
    });
  }

  // About and reviews
  const ab = document.getElementById('about-list');
  if (ab) (site.about || []).forEach((t) => ab.appendChild(el('li', null, t)));
  const rv = document.getElementById('review-list');
  if (rv) (site.reviews || []).forEach((r) => {
    const f = el('figure', 'review');
    f.appendChild(el('blockquote', null, r.text));
    f.appendChild(el('figcaption', null, `${r.name} · Sample review: replace with a real one`));
    rv.appendChild(f);
  });
})();
