// Applies config.js and the link (?name=&city=&phone=) to the page.
// data-field="name|tagline|city|address|phone|email" fills text; data-link="whatsapp|call|email|map" sets links.
(function () {
  const site = Object.assign({}, window.SITE);
  const q = new URLSearchParams(location.search);
  for (const key of ['name', 'city', 'phone']) {
    const v = (q.get(key) || '').trim().slice(0, 80);
    if (v) site[key] = v;
  }
  const phoneGiven = (q.get('phone') || '').trim();
  if (phoneGiven) {
    // 03001234567, 0300-1234567, +92 300 1234567 all become 923001234567.
    let d = site.phone.replace(/\D/g, '');
    if (d.startsWith('00')) d = d.slice(2);
    site.whatsapp = d.startsWith('0') ? '92' + d.slice(1) : d;
  }
  const nameGiven = (q.get('name') || '').trim();

  document.title = `${site.name} · ${site.city}`;
  document.querySelectorAll('[data-field]').forEach((el) => {
    const v = site[el.dataset.field];
    if (v != null) el.textContent = v; // textContent: link values can never inject HTML
  });
  // A name from the link means the demo email is not theirs: hide it.
  if (nameGiven) document.querySelectorAll('[data-hide-if-named]').forEach((el) => { el.hidden = true; });

  const wa = (text) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
  const money = (n) => 'Rs ' + Number(n).toLocaleString('en-US');
  document.querySelectorAll('[data-link]').forEach((a) => {
    const kind = a.dataset.link;
    if (kind === 'whatsapp') a.href = wa(`Hello ${site.name}, I found you on your website.`);
    if (kind === 'call') a.href = `tel:${site.phone.replace(/[^\d+]/g, '')}`;
    if (kind === 'email') a.href = `mailto:${site.email}`;
    if (kind === 'map') a.href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(`${site.name} ${site.city}`);
  });

  const hours = document.getElementById('hours');
  if (hours) {
    hours.innerHTML = '';
    site.hours.forEach(([d, t]) => {
      const li = document.createElement('li');
      const b = document.createElement('span');
      b.textContent = d;
      const s = document.createElement('strong');
      s.textContent = t;
      li.append(b, s);
      hours.appendChild(li);
    });
  }

  const root = document.documentElement.style;
  root.setProperty('--primary', site.colors.primary);
  root.setProperty('--dark', site.colors.dark);
  root.setProperty('--light', site.colors.light);

  const el = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  };

  // Feature 1: service menu with tabs
  const tabs = document.getElementById('menu-tabs');
  const panel = document.getElementById('menu-panel');
  if (tabs && panel) {
    const show = (i) => {
      [...tabs.children].forEach((b, j) => {
        b.setAttribute('aria-selected', String(i === j));
        b.tabIndex = i === j ? 0 : -1;
      });
      const cat = site.menu[i];
      panel.setAttribute('aria-labelledby', 'tab-' + cat.id);
      panel.innerHTML = '';
      cat.items.forEach(([name, price, note]) => {
        const li = el('li', 'menu-item');
        const left = el('div');
        left.appendChild(el('span', 'mi-name', name));
        if (note) left.appendChild(el('span', 'mi-note', note));
        li.append(left, el('span', 'mi-price', money(price)));
        panel.appendChild(li);
      });
    };
    site.menu.forEach((cat, i) => {
      const b = el('button', 'tab', cat.title);
      b.type = 'button';
      b.id = 'tab-' + cat.id;
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-controls', 'menu-panel');
      b.addEventListener('click', () => show(i));
      b.addEventListener('keydown', (e) => {
        const n = site.menu.length;
        let j = null;
        if (e.key === 'ArrowRight') j = (i + 1) % n;
        if (e.key === 'ArrowLeft') j = (i + n - 1) % n;
        if (j != null) { e.preventDefault(); show(j); tabs.children[j].focus(); }
      });
      tabs.appendChild(b);
    });
    show(0);
  }

  // Feature 2: bridal and party packages
  const pk = document.getElementById('packages');
  if (pk) {
    site.packages.forEach((p) => {
      const card = el('article', 'pkg' + (p.featured ? ' featured' : ''));
      if (p.featured) card.appendChild(el('span', 'ribbon', 'Most booked'));
      card.appendChild(el('p', 'pkg-tag', p.tag));
      card.appendChild(el('h3', '', p.name));
      card.appendChild(el('p', 'pkg-price', money(p.price)));
      const ul = el('ul', 'pkg-list');
      p.includes.forEach((t) => ul.appendChild(el('li', '', t)));
      card.appendChild(ul);
      const a = el('a', 'btn', 'Book this package');
      a.href = wa(`Hello ${site.name}, I would like to book the ${p.name} (${money(p.price)}). Please share available dates.`);
      a.target = '_blank';
      a.rel = 'noopener';
      card.appendChild(a);
      pk.appendChild(card);
    });
  }

  // Why us and reviews
  const why = document.getElementById('why-list');
  if (why) site.promises.forEach(([h, t]) => {
    const c = el('div', 'why-card');
    c.append(el('h3', '', h), el('p', '', t));
    why.appendChild(c);
  });
  const rv = document.getElementById('reviews');
  if (rv) site.reviews.forEach(([flag, text, who]) => {
    const f = el('figure', 'review');
    f.append(el('span', 'sample', flag), el('blockquote', '', text), el('figcaption', '', who));
    rv.appendChild(f);
  });

  // Feature 3: appointment request form
  const form = document.getElementById('appt');
  if (form) {
    const sel = form.elements.service;
    const group = (label, opts) => {
      const g = document.createElement('optgroup');
      g.label = label;
      opts.forEach((o) => {
        const op = document.createElement('option');
        op.value = o;
        op.textContent = o;
        g.appendChild(op);
      });
      sel.appendChild(g);
    };
    group('Bridal and party packages', site.packages.map((p) => p.name));
    site.menu.forEach((c) => group(c.title, c.items.map((i) => i[0])));
    site.slots.forEach((s) => {
      const op = document.createElement('option');
      op.value = op.textContent = s;
      form.elements.slot.appendChild(op);
    });
    const t = new Date();
    form.elements.date.min = `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const f = form.elements;
      const d = f.date.value ? new Date(f.date.value + 'T00:00:00').toDateString() : '';
      const msg = [
        `Hello ${site.name}, I would like to request an appointment.`,
        `Service: ${f.service.value}`,
        `Preferred date: ${d}`,
        `Time slot: ${f.slot.value}`,
        `Name: ${f.cname.value.trim()}`,
        `Phone: ${f.cphone.value.trim()}`,
        f.notes.value.trim() ? `Notes: ${f.notes.value.trim()}` : '',
      ].filter(Boolean).join('\n');
      window.open(wa(msg), '_blank', 'noopener');
    });
  }

  window.SITE_LIVE = site;
})();
