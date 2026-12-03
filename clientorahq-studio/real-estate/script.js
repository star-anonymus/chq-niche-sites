// Applies config.js and the link (?name=&city=&phone=) to the page, then builds the niche features.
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

  document.title = `${site.name} · ${site.city}`;
  document.querySelectorAll('[data-field]').forEach((el) => {
    const v = site[el.dataset.field];
    if (v != null) el.textContent = v; // textContent: link values can never inject HTML
  });

  const wa = (text) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
  document.querySelectorAll('[data-link]').forEach((a) => {
    const kind = a.dataset.link;
    if (kind === 'whatsapp') a.href = wa(`Hello ${site.name}, I found you on your website.`);
    if (kind === 'call') a.href = `tel:${site.phone.replace(/[^\d+]/g, '')}`;
    if (kind === 'email') a.href = `mailto:${site.email}`;
    if (kind === 'map') a.href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(`${site.name} ${site.city}`);
  });
  // The demo email is not the shop's own: hide it when the link gives a name.
  const em = document.getElementById('email-line');
  if (em && nameFromLink) em.hidden = true;

  const hours = document.getElementById('hours');
  if (hours) site.hours.forEach(([d, t]) => {
    const li = document.createElement('li');
    li.textContent = `${d}: ${t}`;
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

  // ---------- helpers ----------
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };
  const num = (v) => (Number.isFinite(+v) ? +v : 0);
  const fmt = (n, d = 0) => num(n).toLocaleString('en-PK', { maximumFractionDigits: d });
  const money = (lakh) => (lakh >= 100 ? `Rs ${fmt(lakh / 100, 2)} crore` : `Rs ${fmt(lakh, 2)} lakh`);

  // ---------- feature 1: listings ----------
  const listings = site.listings || [];
  let mode = 'buy';
  const fType = document.getElementById('f-type');
  const fSoc = document.getElementById('f-soc');
  const cards = document.getElementById('cards');
  const none = document.getElementById('none');
  const fill = (sel, vals) => [...new Set(vals)].forEach((v) => sel.appendChild(new Option(v, v)));
  fill(fType, listings.map((l) => l.type));
  fill(fSoc, (site.societies || []).map((s) => s.name));

  const ICONS = {
    House: 'M3 11l9-7 9 7v9H3zM9 20v-6h6v6',
    Plot: 'M3 6l7-2 11 4-2 12-12 1zM3 6l8 5 8-3M11 11v10',
    Apartment: 'M5 21V4h9v17M14 9h5v12M8 8h3M8 12h3M8 16h3',
  };
  function icon(type) {
    const ns = 'http://www.w3.org/2000/svg';
    const s = document.createElementNS(ns, 'svg');
    s.setAttribute('viewBox', '0 0 24 24');
    s.setAttribute('aria-hidden', 'true');
    const p = document.createElementNS(ns, 'path');
    p.setAttribute('d', ICONS[type] || ICONS.House);
    p.setAttribute('fill', 'none');
    p.setAttribute('stroke', 'currentColor');
    p.setAttribute('stroke-width', '1.6');
    p.setAttribute('stroke-linejoin', 'round');
    s.appendChild(p);
    return s;
  }

  function render() {
    cards.innerHTML = '';
    const list = listings.filter((l) => l.mode === mode && (!fType.value || l.type === fType.value) && (!fSoc.value || l.society === fSoc.value));
    none.hidden = list.length > 0;
    list.forEach((l) => {
      const c = el('article', 'card prop');
      const art = el('div', 'art');
      art.appendChild(icon(l.type));
      art.appendChild(el('span', 'tag', l.mode === 'rent' ? 'For rent' : 'For sale'));
      const b = el('div', 'prop-b');
      b.appendChild(el('h3', '', l.name));
      b.appendChild(el('div', 'price', l.mode === 'rent' ? `Rs ${fmt(l.price)} per month` : money(l.price)));
      const m = el('ul', 'meta');
      [l.type, l.society, `${fmt(l.size, 2)} ${l.unit}`].forEach((t) => m.appendChild(el('li', '', t)));
      if (l.beds) m.appendChild(el('li', '', `${l.beds} beds`));
      if (l.baths) m.appendChild(el('li', '', `${l.baths} baths`));
      b.appendChild(m);
      b.appendChild(el('p', 'sample', 'Sample listing'));
      const a = el('a', 'btn sm', 'Ask on WhatsApp');
      a.href = wa(`Hello ${site.name}, I am interested in: ${l.name}. Is it still available?`);
      a.target = '_blank';
      a.rel = 'noopener';
      a.setAttribute('aria-label', `Ask on WhatsApp about ${l.name}`);
      b.appendChild(a);
      c.append(art, b);
      cards.appendChild(c);
    });
  }
  document.querySelectorAll('.seg-btn').forEach((btn) => btn.addEventListener('click', () => {
    mode = btn.dataset.mode;
    document.querySelectorAll('.seg-btn').forEach((o) => {
      const on = o === btn;
      o.classList.toggle('on', on);
      o.setAttribute('aria-pressed', String(on));
    });
    render();
  }));
  fType.addEventListener('change', render);
  fSoc.addEventListener('change', render);
  render();

  // ---------- feature 2: converter and instalment ----------
  const SQFT = { marla: 272.25, kanal: 5445, sqft: 1 };
  const row = (dl, k, v) => {
    const d = el('div');
    d.append(el('dt', '', k), el('dd', '', v));
    dl.appendChild(d);
  };
  const cVal = document.getElementById('c-val');
  const cUnit = document.getElementById('c-unit');
  const cOut = document.getElementById('c-out');
  function convert() {
    const sq = Math.max(0, num(cVal.value)) * SQFT[cUnit.value];
    cOut.innerHTML = '';
    row(cOut, 'Marla', fmt(sq / SQFT.marla, 2));
    row(cOut, 'Kanal', fmt(sq / SQFT.kanal, 3));
    row(cOut, 'Square feet', fmt(sq, 0));
  }
  [cVal, cUnit].forEach((n) => n.addEventListener('input', convert));
  convert();

  const iIds = ['i-price', 'i-down', 'i-years', 'i-rate'].map((i) => document.getElementById(i));
  const iOut = document.getElementById('i-out');
  function instalment() {
    const [price, down, years, rate] = iIds.map((n) => Math.max(0, num(n.value)));
    iOut.innerHTML = '';
    const dp = Math.min(down, 100);
    const n = Math.round(years) * 12;
    if (!price || n < 1) {
      row(iOut, 'Monthly instalment', 'Enter price and years');
      return;
    }
    const downAmt = (price * dp) / 100;
    const loan = price - downAmt;
    const r = rate / 100 / 12;
    const monthly = r ? (loan * r) / (1 - Math.pow(1 + r, -n)) : loan / n;
    row(iOut, 'Down payment', `Rs ${fmt(downAmt)}`);
    row(iOut, 'Remaining amount', `Rs ${fmt(loan)}`);
    row(iOut, 'Monthly instalment (estimate)', `Rs ${fmt(monthly)}`);
    row(iOut, `Total over ${n} months`, `Rs ${fmt(downAmt + monthly * n)}`);
  }
  iIds.forEach((n) => n.addEventListener('input', instalment));
  instalment();

  // ---------- feature 3: list-your-property form ----------
  const lSoc = document.getElementById('l-soc');
  (site.societies || []).forEach((s) => lSoc.appendChild(new Option(s.name, s.name)));
  lSoc.appendChild(new Option('Other', 'Other'));

  // ---------- societies, steps, reviews ----------
  const socs = document.getElementById('socs');
  (site.societies || []).forEach((s) => {
    const li = el('li');
    li.append(el('strong', '', s.name), el('span', 'small', s.note));
    socs.appendChild(li);
  });
  const steps = document.getElementById('steps');
  (site.steps || []).forEach(([t, d]) => {
    const li = el('li');
    li.append(el('strong', '', t), el('span', 'small', d));
    steps.appendChild(li);
  });
  const revs = document.getElementById('revs');
  (site.reviews || []).forEach((r) => {
    const c = el('blockquote', 'card rev');
    c.style.margin = '0';
    c.append(el('p', '', `"${r.text}"`), el('span', '', r.who));
    revs.appendChild(c);
  });
})();
