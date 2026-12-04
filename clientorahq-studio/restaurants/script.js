// Applies config.js and the link (?name=&city=&phone=) to the page, then builds the menu, order slip, deals and booking.
// data-field="name|tagline|city|address|phone|email" fills text; data-link="whatsapp|call|email" sets links;
// data-img="hero|deals|booking|interior" takes its photo from SITE.images.
(function () {
  document.documentElement.classList.add('js');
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

  // A different city in the link: the sample street address and delivery areas belong to the config city, so drop them.
  if ((q.get('city') || '').trim() && site.city.toLowerCase() !== String(window.SITE.city).toLowerCase()) {
    site.address = site.city;
    site.delivery = Object.assign({}, site.delivery, { areas: [] });
  }

  document.title = `${site.name}, ${site.city}`;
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
  if (map) map.href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(`${site.name} ${site.address || site.city}`);

  const $ = (id) => document.getElementById(id);
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };
  const rs = (n) => 'Rs ' + Number(n).toLocaleString('en-US');
  const num = (n) => Number(n).toLocaleString('en-US');
  const icon = (id) => {
    const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s.setAttribute('class', 'ic');
    s.setAttribute('aria-hidden', 'true');
    const u = document.createElementNS('http://www.w3.org/2000/svg', 'use');
    u.setAttribute('href', '#' + id);
    s.appendChild(u);
    return s;
  };

  // ---- Photos (all from config.js) ----
  const sized = (src, w) => `${src}${src.includes('?') ? '&' : '?'}w=${w}&q=70&auto=format&fit=crop`;
  function setImg(img, src, alt) {
    if (!img || !src) return;
    img.src = sized(src, 1000);
    img.srcset = [600, 1000, 1600].map((w) => `${sized(src, w)} ${w}w`).join(', ');
    img.alt = alt || '';
  }
  const imgs = site.images || {};
  document.querySelectorAll('img[data-img]').forEach((img) => {
    const it = imgs[img.dataset.img];
    if (!it) return;
    if (img.dataset.img === 'hero' && img.getAttribute('src') === sized(it.src, 1000)) { img.alt = it.alt || ''; return; }
    setImg(img, it.src, it.alt);
  });

  // ---- Hero trust strip: today's hours plus the facts in config.trust ----
  const today = new Date().getDay();
  const todayHours = (site.hours || []).find((h) => (h.days || []).includes(today));
  const trust = $('trust');
  const openLi = el('li', 'open');
  const dot = el('span', 'dot' + (todayHours ? '' : ' closed'));
  dot.setAttribute('aria-hidden', 'true');
  openLi.append(dot, document.createTextNode(todayHours ? `Open today till ${todayHours.close}` : 'Closed today'));
  trust.appendChild(openLi);
  const trustIcons = ['i-scooter', 'i-table', 'i-cal', 'i-flame'];
  (site.trust || []).forEach((t, i) => {
    const li = el('li');
    li.append(icon(trustIcons[i % trustIcons.length]), document.createTextNode(t));
    trust.appendChild(li);
  });

  // ---- Hours, delivery areas ----
  (site.hours || []).forEach((h) => {
    const isToday = (h.days || []).includes(today);
    const dt = el('dt', isToday ? 'today' : '', h.label + (isToday ? ' (today)' : ''));
    const dd = el('dd', '', `${h.open} to ${h.close}`);
    $('hours').append(dt, dd);
  });
  const D = site.delivery;
  (D.areas.length ? D.areas : [`Across ${site.city}`]).forEach((a) => $('areas').appendChild(el('li', '', a)));
  $('feeNote').textContent = `Delivery ${rs(D.fee)}, free on food orders of ${rs(D.freeAbove)} or more. Minimum delivery order ${rs(D.minOrder)}. Other areas: ask on WhatsApp.`;
  $('waysDelivery').textContent = `${D.areas.length ? `To ${D.areas.length} areas of` : 'Across'} ${site.city}. Free on food orders of ${rs(D.freeAbove)} or more.`;

  // ---- Feature 1: the printed menu, one section at a time ----
  const cat = {};   // key -> {name, portion, price}
  const cart = {};  // key -> qty
  const addButtons = {}; // key -> [buttons]
  const announce = (t) => { $('announce').textContent = ''; setTimeout(() => { $('announce').textContent = t; }, 30); };

  function addBtn(key, label) {
    const it = cat[key];
    const b = el('button', 'add');
    b.type = 'button';
    const plus = icon('i-plus');
    const txt = el('span', '', label);
    const badge = el('span', 'badge');
    badge.setAttribute('aria-hidden', 'true');
    b.append(plus, txt, badge);
    b.setAttribute('aria-label', `Add ${it.name}${it.portion && it.portion !== 'Deal' ? ' (' + it.portion + ')' : ''}, ${rs(it.price)}`);
    b.addEventListener('click', () => {
      cart[key] = (cart[key] || 0) + 1;
      renderCart(true);
      b.classList.add('added');
      txt.textContent = 'Added';
      plus.firstChild.setAttribute('href', '#i-check');
      clearTimeout(b._t);
      b._t = setTimeout(() => { b.classList.remove('added'); txt.textContent = label; plus.firstChild.setAttribute('href', '#i-plus'); }, 1100);
      announce(`${it.name} added. ${cart[key]} in your order.`);
    });
    (addButtons[key] = addButtons[key] || []).push(b);
    return b;
  }

  const tabsBox = $('tabs');
  const panels = $('panels');
  const tabEls = [];
  site.menu.forEach((c, ci) => {
    const t = el('button', 'tab', c.name);
    t.type = 'button';
    t.id = 'tab-' + c.id;
    t.setAttribute('role', 'tab');
    t.setAttribute('aria-controls', 'panel-' + c.id);
    t.setAttribute('aria-selected', ci === 0 ? 'true' : 'false');
    t.tabIndex = ci === 0 ? 0 : -1;
    tabsBox.appendChild(t);
    tabEls.push(t);

    const p = el('div', 'panel');
    p.id = 'panel-' + c.id;
    p.setAttribute('role', 'tabpanel');
    p.setAttribute('aria-labelledby', t.id);
    p.hidden = ci !== 0;
    if (c.photo) {
      const fig = el('figure', 'panel-photo');
      const img = el('img');
      img.width = 800; img.height = 1000;
      img.loading = 'lazy'; img.decoding = 'async';
      img.sizes = '(min-width: 860px) 36vw, 100vw';
      setImg(img, c.photo, c.alt || c.name);
      const cap = el('figcaption', '', c.name);
      cap.setAttribute('aria-hidden', 'true');
      fig.append(img, cap);
      p.appendChild(fig);
    }
    const body = el('div', 'panel-body');
    body.appendChild(el('h3', 'panel-title', c.name));
    const ul = el('ul', 'dishes');
    c.items.forEach((it, i) => {
      const li = el('li', 'dish');
      const top = el('div', 'dish-top');
      const price = el('span', 'dish-price');
      const base = `${c.id}-${i}`;
      const buy = el('div', 'buy');
      if (it.price != null) {
        cat[base] = { name: it.n, portion: '', price: it.price };
        price.textContent = num(it.price);
        buy.appendChild(addBtn(base, 'Add'));
      } else {
        cat[base + '-h'] = { name: it.n, portion: 'Half', price: it.half };
        cat[base + '-f'] = { name: it.n, portion: 'Full', price: it.full };
        price.append(el('small', '', 'half'), document.createTextNode(num(it.half)), el('small', '', 'full'), document.createTextNode(num(it.full)));
        buy.append(addBtn(base + '-h', 'Half'), addBtn(base + '-f', 'Full'));
      }
      const leader = el('span', 'leader');
      leader.setAttribute('aria-hidden', 'true');
      top.append(el('h4', 'dish-name', it.n), leader, price);
      li.append(top, el('p', 'dish-desc', it.d), buy);
      ul.appendChild(li);
    });
    body.appendChild(ul);
    p.appendChild(body);
    panels.appendChild(p);
  });

  function selectTab(t, focus) {
    tabEls.forEach((x) => {
      const on = x === t;
      x.setAttribute('aria-selected', on ? 'true' : 'false');
      x.tabIndex = on ? 0 : -1;
      const p = $(x.getAttribute('aria-controls'));
      if (on && p.hidden) { p.hidden = false; p.classList.remove('enter'); void p.offsetWidth; p.classList.add('enter'); }
      else if (!on) p.hidden = true;
    });
    if (focus) t.focus();
    if (tabsBox.scrollWidth > tabsBox.clientWidth) tabsBox.scrollTo({ left: t.offsetLeft - 24, behavior: 'smooth' });
    // If the reader is already deep in the menu, bring the top of the new section into view.
    const r = panels.getBoundingClientRect();
    if (r.top < 0) panels.scrollIntoView({ block: 'start' });
  }
  tabEls.forEach((t, i) => {
    t.addEventListener('click', () => selectTab(t));
    t.addEventListener('keydown', (e) => {
      let n = null;
      if (e.key === 'ArrowRight') n = tabEls[(i + 1) % tabEls.length];
      if (e.key === 'ArrowLeft') n = tabEls[(i - 1 + tabEls.length) % tabEls.length];
      if (e.key === 'Home') n = tabEls[0];
      if (e.key === 'End') n = tabEls[tabEls.length - 1];
      if (n) { e.preventDefault(); selectTab(n, true); }
    });
  });

  // ---- Deals ----
  site.deals.forEach((d, i) => {
    const key = 'deal-' + i;
    cat[key] = { name: d.name, portion: 'Deal', price: d.price };
    const c = el('article', 'deal reveal');
    c.append(el('h3', '', d.name), el('div', 'deal-price', rs(d.price)));
    const ul = el('ul');
    d.items.forEach((x) => ul.appendChild(el('li', '', x)));
    c.appendChild(ul);
    if (d.note) c.appendChild(el('small', '', d.note));
    c.appendChild(addBtn(key, 'Add this deal'));
    $('dealList').appendChild(c);
  });

  // ---- Feature 2: order slip and the bottom dock ----
  const form = $('orderForm');
  const areaSel = $('areaSel');
  D.areas.forEach((a) => areaSel.appendChild(new Option(a, a)));
  areaSel.appendChild(new Option('Other area (ask first)', 'Other area'));
  if (!D.areas.length) areaSel.closest('label').hidden = true;
  const mode = () => form.elements.mode.value;
  const foodTotal = () => Object.keys(cart).reduce((s, k) => s + cat[k].price * cart[k], 0);
  const feeNow = (food) => (mode() === 'Delivery' && food > 0 && food < D.freeAbove ? D.fee : 0);

  function renderCart(bump) {
    Object.keys(cart).forEach((k) => { if (!(cart[k] > 0)) delete cart[k]; });
    const keys = Object.keys(cart);
    const lines = $('cartLines');
    lines.textContent = '';
    keys.forEach((k) => {
      const it = cat[k];
      const li = el('li');
      const nm = el('div', 'nm');
      nm.append(el('b', '', it.name), el('small', '', `${it.portion ? it.portion + ', ' : ''}${rs(it.price)} each`));
      const qd = el('div', 'qty');
      const minus = el('button');
      const plus = el('button');
      minus.type = plus.type = 'button';
      minus.appendChild(icon('i-minus'));
      plus.appendChild(icon('i-plus'));
      minus.setAttribute('aria-label', 'One less ' + it.name);
      plus.setAttribute('aria-label', 'One more ' + it.name);
      minus.addEventListener('click', () => { cart[k]--; renderCart(); });
      plus.addEventListener('click', () => { cart[k]++; renderCart(); });
      qd.append(minus, el('span', '', String(cart[k])), plus);
      li.append(nm, el('div', 'line', rs(it.price * cart[k])), qd);
      lines.appendChild(li);
    });
    const food = foodTotal();
    const count = keys.reduce((s, k) => s + cart[k], 0);
    $('cartEmpty').hidden = count > 0;
    form.hidden = count === 0;
    $('addrBox').hidden = mode() !== 'Delivery';
    const fee = feeNow(food);
    const t = $('totals');
    t.textContent = '';
    const row = (a, b, cls) => { const d = el('div', cls); d.append(el('span', '', a), el('span', '', b)); t.appendChild(d); };
    row('Food', rs(food));
    if (mode() === 'Delivery') row('Delivery', fee ? rs(fee) : 'Free');
    row('Total', rs(food + fee), 'gt');
    // Badges on the menu buttons show how many of each are in the order.
    Object.keys(addButtons).forEach((k) => addButtons[k].forEach((b) => { b.querySelector('.badge').textContent = cart[k] ? String(cart[k]) : ''; }));
    // Dock: contact buttons when empty, order summary when not. Never both, so nothing floats over the menu.
    $('cartCount').textContent = count;
    $('cartSum').textContent = rs(food + fee);
    $('dockCart').setAttribute('aria-label', `View your order: ${count} item${count === 1 ? '' : 's'}, ${rs(food + fee)}`);
    $('dockCart').hidden = count === 0;
    $('dockContact').hidden = count > 0;
    $('dock').classList.toggle('dock-away', count > 0 && orderInView);
    document.body.classList.toggle('has-cart', count > 0);
    if (bump) { const c = document.querySelector('.dock-count'); c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump'); }
  }
  // While the order slip itself is on screen, the order bar steps aside so it covers none of the slip's buttons.
  let orderInView = false;
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([en]) => {
      orderInView = en.isIntersecting;
      $('dock').classList.toggle('dock-away', orderInView && !$('dockCart').hidden);
    }, { rootMargin: '0px 0px -30% 0px' }).observe($('ticket'));
  }
  form.addEventListener('change', () => renderCart());
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const f = form.elements;
    const food = foodTotal();
    const err = $('orderErr');
    err.textContent = '';
    if (!food) { err.textContent = 'Add at least one dish first.'; return; }
    if (!f.name.value.trim()) { err.textContent = 'Enter your name so the restaurant knows who ordered.'; f.name.focus(); return; }
    if (mode() === 'Delivery') {
      if (food < D.minOrder) { err.textContent = `Minimum delivery order is ${rs(D.minOrder)}. Add more or choose takeaway.`; return; }
      if (!f.phone.value.trim()) { err.textContent = 'Enter your phone number for the rider.'; f.phone.focus(); return; }
      if (!f.address.value.trim()) { err.textContent = 'Enter your delivery address.'; f.address.focus(); return; }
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
      f.phone.value.trim() ? `Phone: ${f.phone.value.trim()}` : null,
      `Type: ${mode()}`,
      mode() === 'Delivery' ? `${D.areas.length ? `Area: ${f.area.value}\n` : ''}Address: ${f.address.value.trim()}` : null,
      f.note.value.trim() ? `Note: ${f.note.value.trim()}` : null,
    ].filter((l) => l !== null).filter((l, i, a) => l !== '' || (i > 0 && a[i - 1] !== '')).join('\n').trim();
    window.open(wa(msg), '_blank', 'noopener');
  });
  renderCart();

  // ---- Feature 3: table / event booking ----
  const rf = $('resForm');
  site.times.forEach((t) => $('timeSel').appendChild(new Option(t, t)));
  site.occasions.forEach((o) => $('occSel').appendChild(new Option(o, o)));
  const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  rf.elements.date.min = iso(new Date());
  rf.elements.date.value = iso(new Date());
  rf.elements.guests.max = site.maxGuests;
  const g = rf.elements.guests;
  const stepG = (d) => { const v = Math.min(site.maxGuests, Math.max(1, (parseInt(g.value, 10) || 0) + d)); g.value = v; };
  $('gMinus').addEventListener('click', () => stepG(-1));
  $('gPlus').addEventListener('click', () => stepG(1));
  rf.addEventListener('submit', (e) => {
    e.preventDefault();
    const f = rf.elements;
    const err = $('resErr');
    err.textContent = '';
    const guests = parseInt(f.guests.value, 10);
    if (!f.name.value.trim()) { err.textContent = 'Enter your name for the booking.'; f.name.focus(); return; }
    if (!f.date.value || f.date.value < iso(new Date())) { err.textContent = 'Choose a date from today onwards.'; f.date.focus(); return; }
    if (!(guests >= 1) || guests > site.maxGuests) { err.textContent = `Guests must be between 1 and ${site.maxGuests}. For bigger events, message us directly.`; f.guests.focus(); return; }
    const [y, m, d] = f.date.value.split('-').map(Number);
    const nice = new Date(y, m - 1, d).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    const msg = [
      `Table booking request for ${site.name}`,
      `Name: ${f.name.value.trim()}`,
      f.phone.value.trim() ? `Phone: ${f.phone.value.trim()}` : null,
      `Date: ${nice}`,
      `Time: ${f.time.value}`,
      `Guests: ${guests}`,
      `Occasion: ${f.occasion.value}`,
      f.note.value.trim() ? `Note: ${f.note.value.trim()}` : null,
      '',
      'Please confirm if a table is available.',
    ].filter((l) => l !== null).filter((l, i, a) => l !== '' || (i > 0 && a[i - 1] !== '')).join('\n');
    window.open(wa(msg), '_blank', 'noopener');
  });

  // ---- Reviews carousel (sample reviews, clearly marked) ----
  const track = $('reviewList');
  site.reviews.forEach((r) => {
    const c = el('figure', 'rev');
    const st = el('div', 'stars');
    st.setAttribute('role', 'img');
    st.setAttribute('aria-label', '5 out of 5 stars');
    for (let i = 0; i < 5; i++) st.appendChild(icon('i-star'));
    const cap = el('figcaption');
    cap.append(el('b', '', r.who), document.createTextNode('Sample review: replace with a real one.'));
    c.append(st, el('blockquote', '', r.text), cap);
    track.appendChild(c);
  });
  const step = (dir) => {
    const card = track.firstElementChild;
    const w = card ? card.getBoundingClientRect().width + 16 : 300;
    track.scrollBy({ left: dir * w, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };
  $('revPrev').addEventListener('click', () => step(-1));
  $('revNext').addEventListener('click', () => step(1));

  // ---- Top bar appears once the hero is scrolled past ----
  const topbar = $('topbar');
  const hero = document.querySelector('.hero');
  const onScroll = () => topbar.classList.toggle('show', scrollY > hero.offsetHeight * 0.55);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ---- Reveal on scroll ----
  const rev = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    }), { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    rev.forEach((r) => io.observe(r));
  } else rev.forEach((r) => r.classList.add('in'));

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
