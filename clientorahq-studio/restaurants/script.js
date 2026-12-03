// Applies config.js and the link (?name=&city=&phone=) to the page, then builds the menu, cart, deals and booking.
// data-field="name|tagline|city|address|phone|email" fills text; data-link="whatsapp|call|email" sets links.
(function () {
  const site = Object.assign({}, window.SITE);
  const q = new URLSearchParams(location.search);
  for (const key of ['name', 'city', 'phone']) {
    const v = (q.get(key) || '').trim().slice(0, 80);
    if (v) site[key] = v;
  }
  if ((q.get('phone') || '').trim()) {
    // A Pakistani number like 03001234567 (or 0300-1234567) becomes 923001234567 for WhatsApp.
    const digits = site.phone.replace(/\D/g, '');
    if (digits) site.whatsapp = digits.startsWith('0') ? '92' + digits.slice(1) : digits;
  }

  document.title = `${site.name} · ${site.city}`;
  document.querySelectorAll('[data-field]').forEach((el) => {
    const v = site[el.dataset.field];
    if (v != null) el.textContent = v; // textContent: link values can never inject HTML
  });
  // A link with a name means the demo email is not theirs: hide it.
  if ((q.get('name') || '').trim()) {
    const e = document.getElementById('emailLine');
    if (e) e.hidden = true;
  }

  const wa = (text) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
  document.querySelectorAll('[data-link]').forEach((a) => {
    const kind = a.dataset.link;
    if (kind === 'whatsapp') a.href = wa(`Hello ${site.name}, I found you on your website.`);
    if (kind === 'call') a.href = `tel:${site.phone.replace(/[^\d+]/g, '')}`;
    if (kind === 'email') a.href = `mailto:${site.email}`;
  });
  const map = document.getElementById('mapLink');
  if (map) map.href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(`${site.name} ${site.city}`);

  const root = document.documentElement.style;
  root.setProperty('--primary', site.colors.primary);
  root.setProperty('--dark', site.colors.dark);
  root.setProperty('--light', site.colors.light);
  if (site.colors.accent) root.setProperty('--accent', site.colors.accent);

  const $ = (id) => document.getElementById(id);
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };
  const rs = (n) => 'Rs ' + Number(n).toLocaleString('en-US');
  const icon = (id) => {
    const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s.setAttribute('class', 'ic');
    s.setAttribute('aria-hidden', 'true');
    const u = document.createElementNS('http://www.w3.org/2000/svg', 'use');
    u.setAttribute('href', '#' + id);
    s.appendChild(u);
    return s;
  };

  // Hours, services, delivery areas.
  site.hours.forEach(([d, t]) => $('hours').appendChild(el('li', '', `${d}: ${t}`)));
  (site.services || []).forEach((s) => $('services').appendChild(el('li', '', s)));
  const D = site.delivery;
  D.areas.forEach((a) => $('areas').appendChild(el('li', '', a)));
  $('feeNote').textContent = `Delivery ${rs(D.fee)}, free on food orders of ${rs(D.freeAbove)} or more. Minimum delivery order ${rs(D.minOrder)}.`;

  // ---- Feature 1: menu with sticky tabs ----
  // Catalogue of everything orderable: key -> {name, portion, price}
  const cat = {};
  const cart = {}; // key -> qty
  function addBtn(key, label, price) {
    const b = el('button', 'add');
    b.type = 'button';
    b.append(icon('i-cart'), document.createTextNode(` ${label ? label + ' ' : ''}${rs(price)} +`));
    b.setAttribute('aria-label', `Add ${cat[key].name}${cat[key].portion ? ' (' + cat[key].portion + ')' : ''} to order, ${rs(price)}`);
    b.addEventListener('click', () => { cart[key] = (cart[key] || 0) + 1; renderCart(); b.blur(); });
    return b;
  }
  const list = $('menuList');
  const tabrow = $('tabrow');
  site.menu.forEach((c) => {
    const t = el('a', 'tab', c.name);
    t.href = '#cat-' + c.id;
    t.dataset.cat = c.id;
    tabrow.appendChild(t);
    const sec = el('div', 'cat');
    sec.id = 'cat-' + c.id;
    sec.appendChild(el('h3', '', c.name));
    c.items.forEach((it, i) => {
      const row = el('div', 'dish');
      const info = el('div');
      info.append(el('b', '', it.n), el('small', '', it.d));
      const buy = el('div', 'buy');
      const base = `${c.id}-${i}`;
      if (it.price != null) {
        cat[base] = { name: it.n, portion: '', price: it.price };
        buy.appendChild(addBtn(base, '', it.price));
      } else {
        cat[base + '-h'] = { name: it.n, portion: 'Half', price: it.half };
        cat[base + '-f'] = { name: it.n, portion: 'Full', price: it.full };
        buy.append(addBtn(base + '-h', 'Half', it.half), addBtn(base + '-f', 'Full', it.full));
      }
      row.append(info, buy);
      sec.appendChild(row);
    });
    list.appendChild(sec);
  });
  // Highlight the tab of the section being read.
  const tabs = [...tabrow.children];
  let lastOn = null;
  function setOn(id) {
    if (id === lastOn) return;
    lastOn = id;
    tabs.forEach((t) => {
      const on = t.dataset.cat === id;
      t.classList.toggle('on', on);
      if (on) t.setAttribute('aria-current', 'true'); else t.removeAttribute('aria-current');
      if (on && t.scrollIntoView && tabrow.scrollWidth > tabrow.clientWidth) {
        tabrow.scrollTo({ left: t.offsetLeft - 16, behavior: 'smooth' });
      }
    });
  }
  function onScroll() {
    let cur = null;
    site.menu.forEach((c) => {
      const r = $('cat-' + c.id).getBoundingClientRect();
      if (r.top < 140 && r.bottom > 100) cur = c.id;
    });
    setOn(cur);
  }
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ---- Deals ----
  site.deals.forEach((d, i) => {
    const key = 'deal-' + i;
    cat[key] = { name: d.name, portion: 'Deal', price: d.price };
    const c = el('div', 'card deal');
    c.append(el('span', 'tag', 'Deal'), el('h3', '', d.name), el('div', 'price', rs(d.price)));
    const ul = el('ul');
    d.items.forEach((x) => ul.appendChild(el('li', '', x)));
    c.appendChild(ul);
    if (d.note) c.appendChild(el('small', '', d.note));
    c.appendChild(addBtn(key, 'Add deal', d.price));
    $('dealList').appendChild(c);
  });

  // ---- Feature 2: WhatsApp cart ----
  const form = $('orderForm');
  const areaSel = $('areaSel');
  D.areas.forEach((a) => areaSel.appendChild(new Option(a, a)));
  areaSel.appendChild(new Option('Other area (ask first)', 'Other area'));
  const mode = () => form.elements.mode.value;
  const foodTotal = () => Object.keys(cart).reduce((s, k) => s + cat[k].price * cart[k], 0);
  const feeNow = (food) => (mode() === 'Delivery' && food > 0 && food < D.freeAbove ? D.fee : 0);

  function renderCart() {
    const keys = Object.keys(cart).filter((k) => cart[k] > 0);
    keys.forEach((k) => { if (!cart[k]) delete cart[k]; });
    const lines = $('cartLines');
    lines.innerHTML = '';
    keys.forEach((k) => {
      const it = cat[k];
      const li = el('li');
      const nm = el('div', 'nm');
      nm.append(el('b', '', it.name), el('small', '', `${it.portion ? it.portion + ' · ' : ''}${rs(it.price)} each`));
      const q = el('div', 'qty');
      const minus = el('button', '', '−');
      const plus = el('button', '', '+');
      minus.type = plus.type = 'button';
      minus.setAttribute('aria-label', 'Remove one ' + it.name);
      plus.setAttribute('aria-label', 'Add one ' + it.name);
      minus.addEventListener('click', () => { cart[k]--; if (cart[k] <= 0) delete cart[k]; renderCart(); });
      plus.addEventListener('click', () => { cart[k]++; renderCart(); });
      q.append(minus, el('span', '', String(cart[k])), plus);
      li.append(nm, q, el('div', 'line', rs(it.price * cart[k])));
      lines.appendChild(li);
    });
    const food = foodTotal();
    const count = keys.reduce((s, k) => s + cart[k], 0);
    $('cartEmpty').hidden = count > 0;
    form.hidden = count === 0;
    $('addrBox').hidden = mode() !== 'Delivery';
    const fee = feeNow(food);
    const t = $('totals');
    t.innerHTML = '';
    const row = (a, b, cls) => { const d = el('div', cls); d.append(el('span', '', a), el('span', '', b)); t.appendChild(d); };
    row('Food', rs(food));
    if (mode() === 'Delivery') row('Delivery', fee ? rs(fee) : 'Free');
    row('Total', rs(food + fee), 'gt');
    $('cartCount').textContent = count;
    $('cartSum').textContent = rs(food + fee);
    $('cartBar').hidden = count === 0;
  }
  form.addEventListener('change', renderCart);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const f = form.elements;
    const food = foodTotal();
    const err = $('orderErr');
    err.textContent = '';
    if (!food) { err.textContent = 'Add at least one dish first.'; return; }
    if (!f.name.value.trim()) { err.textContent = 'Please enter your name.'; f.name.focus(); return; }
    if (mode() === 'Delivery') {
      if (food < D.minOrder) { err.textContent = `Minimum delivery order is ${rs(D.minOrder)}. Add more or choose takeaway.`; return; }
      if (!f.address.value.trim()) { err.textContent = 'Please enter your delivery address.'; f.address.focus(); return; }
      if (!f.phone.value.trim()) { err.textContent = 'Please enter your phone number for the rider.'; f.phone.focus(); return; }
    }
    const fee = feeNow(food);
    const lines = Object.keys(cart).map((k) => {
      const it = cat[k];
      return `- ${cart[k]} x ${it.name}${it.portion ? ' (' + it.portion + ')' : ''} = ${rs(it.price * cart[k])}`;
    });
    const msg = [
      `New order for ${site.name}`,
      '',
      ...lines,
      '',
      `Food: ${rs(food)}`,
      mode() === 'Delivery' ? `Delivery: ${fee ? rs(fee) : 'Free'}` : 'Takeaway: pick up at the restaurant',
      `Total: ${rs(food + fee)}`,
      '',
      `Name: ${f.name.value.trim()}`,
      f.phone.value.trim() ? `Phone: ${f.phone.value.trim()}` : '',
      `Type: ${mode()}`,
      mode() === 'Delivery' ? `Area: ${f.area.value}\nAddress: ${f.address.value.trim()}` : '',
      f.note.value.trim() ? `Note: ${f.note.value.trim()}` : '',
    ].filter((l, i, a) => l !== '' || (a[i - 1] !== '' && i > 0)).join('\n').trim();
    window.open(wa(msg), '_blank', 'noopener');
  });
  renderCart();

  // ---- Feature 3: table / event booking ----
  const rf = $('resForm');
  site.times.forEach((t) => $('timeSel').appendChild(new Option(t, t)));
  site.occasions.forEach((o) => $('occSel').appendChild(new Option(o, o)));
  const today = new Date();
  const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  rf.elements.date.min = iso(today);
  rf.elements.date.value = iso(today);
  rf.elements.guests.max = site.maxGuests;
  rf.addEventListener('submit', (e) => {
    e.preventDefault();
    const f = rf.elements;
    const err = $('resErr');
    err.textContent = '';
    const guests = parseInt(f.guests.value, 10);
    if (!f.name.value.trim()) { err.textContent = 'Please enter your name.'; f.name.focus(); return; }
    if (!f.date.value || f.date.value < iso(new Date())) { err.textContent = 'Please choose a date from today onwards.'; f.date.focus(); return; }
    if (!(guests >= 1) || guests > site.maxGuests) { err.textContent = `Guests must be between 1 and ${site.maxGuests}. For bigger events, message us directly.`; f.guests.focus(); return; }
    const [y, m, d] = f.date.value.split('-').map(Number);
    const nice = new Date(y, m - 1, d).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    const msg = [
      `Table booking request for ${site.name}`,
      `Name: ${f.name.value.trim()}`,
      f.phone.value.trim() ? `Phone: ${f.phone.value.trim()}` : '',
      `Date: ${nice}`,
      `Time: ${f.time.value}`,
      `Guests: ${guests}`,
      `Occasion: ${f.occasion.value}`,
      f.note.value.trim() ? `Note: ${f.note.value.trim()}` : '',
      '',
      'Please confirm if a table is available.',
    ].filter((l, i, a) => l !== '' || (i > 0 && a[i - 1] !== '')).join('\n');
    window.open(wa(msg), '_blank', 'noopener');
  });

  // ---- Reviews ----
  site.reviews.forEach((r) => {
    const c = el('div', 'card rev');
    const st = el('div', 'stars');
    st.setAttribute('role', 'img');
    st.setAttribute('aria-label', '5 stars');
    for (let i = 0; i < 5; i++) st.appendChild(icon('i-star'));
    c.append(st, el('p', '', '"' + r.text + '"'), el('small', '', `${r.who}. Sample review: replace with a real one.`));
    $('reviewList').appendChild(c);
  });

  window.SITE_LIVE = site;
})();
