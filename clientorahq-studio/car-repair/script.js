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

  document.title = `${site.name} · ${site.city}`;
  document.querySelectorAll('[data-field]').forEach((el) => {
    const v = site[el.dataset.field];
    if (v != null) el.textContent = v; // textContent: link values can never inject HTML
  });
  const emailRow = document.getElementById('email-row');
  if (emailRow && (fromLinkName || !site.email)) emailRow.hidden = true;

  const wa = (text) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
  document.querySelectorAll('[data-link]').forEach((a) => {
    const kind = a.dataset.link;
    if (kind === 'whatsapp') a.href = wa(`Hello ${site.name}, I found you on your website.`);
    if (kind === 'call') a.href = `tel:${site.phone.replace(/[^\d+]/g, '')}`;
    if (kind === 'email') a.href = `mailto:${site.email}`;
  });
  const map = document.getElementById('map-link');
  if (map) map.href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(`${site.name} ${site.city}`);

  const root = document.documentElement.style;
  root.setProperty('--primary', site.colors.primary);
  root.setProperty('--dark', site.colors.dark);
  root.setProperty('--light', site.colors.light);

  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  const money = (n) => 'Rs ' + Number(n).toLocaleString('en-US');

  // Hours
  const hours = document.getElementById('hours');
  if (hours) (site.hours || []).forEach(([d, t]) => hours.appendChild(el('li', '', `${d}: ${t}`)));

  // Feature 1: services with starting prices
  const ICONS = {
    oil: '<path d="M6 30h22l8-8h6M14 30v8h20v-8M20 10l-4 8h10z"/>',
    engine: '<path d="M8 18h8v-4h14v4h6v6h4v8h-4v4H14l-6-6zM18 24h12"/>',
    brake: '<circle cx="24" cy="24" r="14"/><circle cx="24" cy="24" r="5"/><path d="M24 10v4M24 34v4M10 24h4M34 24h4"/>',
    ac: '<path d="M24 6v36M8 15l32 18M8 33l32-18"/>',
    paint: '<path d="M10 8h24v10H10zM34 13h4v12H22v6M20 31h4v10h-4z"/>',
    scan: '<rect x="6" y="12" width="36" height="24" rx="3"/><path d="M12 28l6-6 5 5 7-9 6 8"/>',
  };
  const svc = site.services || [];
  const list = document.getElementById('service-list');
  svc.forEach((s) => {
    const c = el('article', 'card svc');
    const icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    icon.setAttribute('viewBox', '0 0 48 48');
    icon.setAttribute('aria-hidden', 'true');
    icon.setAttribute('fill', 'none');
    icon.setAttribute('stroke', 'currentColor');
    icon.setAttribute('stroke-width', '2.5');
    icon.setAttribute('stroke-linecap', 'round');
    icon.setAttribute('stroke-linejoin', 'round');
    icon.innerHTML = ICONS[s.icon] || ICONS.engine; // fixed strings written in this file, not link data
    const body = el('div');
    body.appendChild(el('h3', '', s.name));
    body.appendChild(el('p', '', s.note));
    const p = el('div', 'price');
    p.appendChild(document.createTextNode('From '));
    p.appendChild(el('b', '', money(s.from)));
    if (s.unit) p.appendChild(document.createTextNode(' ' + s.unit));
    body.appendChild(p);
    c.append(icon, body);
    list.appendChild(c);
  });

  // Feature 2: booking form
  const makeSel = document.querySelector('#book-form select[name="Car make"]');
  (site.makes || []).forEach((m) => { const o = el('option', '', m); o.value = m; makeSel.appendChild(o); });
  const checks = document.getElementById('service-checks');
  svc.forEach((s) => {
    const l = el('label', 'chk');
    const i = document.createElement('input');
    i.type = 'checkbox'; i.name = 'svc'; i.value = s.id;
    l.append(i, document.createTextNode(' ' + s.name));
    checks.appendChild(l);
  });
  const day = document.querySelector('#book-form input[type="date"]');
  const t = new Date();
  day.min = `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`;
  document.getElementById('book-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = e.target;
    const picked = [...f.querySelectorAll('input[name="svc"]:checked')].map((i) => i.value);
    const err = document.getElementById('book-err');
    err.hidden = picked.length > 0;
    if (!picked.length) return;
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
  });

  // Feature 3: oil change reminder
  const interval = Number(site.oilIntervalKm) || 5000;
  const num = (id) => Number(document.getElementById(id).value.replace(/[^\d]/g, ''));
  document.getElementById('oil-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const last = num('oil-last'), now = num('oil-now');
    const out = document.getElementById('oil-result'), txt = document.getElementById('oil-text');
    const bar = document.getElementById('oil-bar'), btn = document.getElementById('oil-book');
    out.hidden = false;
    if (!(now >= last)) {
      bar.style.width = '0'; btn.hidden = true;
      txt.textContent = 'The current km must be the same as or higher than the km at the last oil change.';
      return;
    }
    const used = now - last, left = interval - used;
    bar.className = left <= 0 ? 'bad' : left <= 500 ? 'warn' : '';
    bar.style.width = Math.min(100, Math.round((used / interval) * 100)) + '%';
    txt.textContent = left > 0
      ? `${left.toLocaleString('en-US')} km left until your next oil change (due at ${(last + interval).toLocaleString('en-US')} km). Interval: every ${interval.toLocaleString('en-US')} km.`
      : `Your oil change is overdue by ${(-left).toLocaleString('en-US')} km. Please book it soon.`;
    btn.hidden = false;
    btn.href = wa(`Hello ${site.name}, I would like to book an oil change. My last change was at ${last} km and the car is now at ${now} km.`);
  });

  // Promises and reviews
  const pl = document.getElementById('promise-list');
  (site.promises || []).forEach((p) => { const c = el('div', 'card promise'); c.append(el('h3', '', p.title), el('p', '', p.text)); pl.appendChild(c); });
  const rl = document.getElementById('review-list');
  (site.reviews || []).forEach((r) => { const c = el('blockquote', 'card review'); c.style.margin = '0'; c.append(el('p', '', '"' + r.text + '"'), el('span', '', r.name + ' (sample review: replace with a real one)')); rl.appendChild(c); });

  // Forms with data-whatsapp send every filled field as one WhatsApp message.
  document.querySelectorAll('form[data-whatsapp]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const lines = [...new FormData(form)].filter(([, v]) => String(v).trim()).map(([k, v]) => `${k}: ${v}`);
      window.open(wa(`${form.dataset.whatsapp}\n${lines.join('\n')}`), '_blank', 'noopener');
    });
  });

  window.SITE_LIVE = site;
})();
