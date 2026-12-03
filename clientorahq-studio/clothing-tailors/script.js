// Applies config.js and the link (?name=&city=&phone=) to the page, then builds the niche features.
(function () {
  const site = Object.assign({}, window.SITE);
  const q = new URLSearchParams(location.search);
  for (const key of ['name', 'city', 'phone']) {
    const v = (q.get(key) || '').trim().slice(0, 80);
    if (v) site[key] = v;
  }
  if ((q.get('phone') || '').trim()) {
    // A Pakistani number like 03001234567 becomes 923001234567 for WhatsApp.
    const digits = site.phone.replace(/\D/g, '');
    site.whatsapp = digits.startsWith('0') ? '92' + digits.slice(1) : digits.startsWith('92') ? digits : digits;
  }
  const nameFromLink = !!(q.get('name') || '').trim();

  document.title = `${site.name} · ${site.city}`;
  document.querySelectorAll('[data-field]').forEach((el) => {
    const v = site[el.dataset.field];
    if (v != null) el.textContent = v; // textContent: link values can never inject HTML
  });
  if (nameFromLink) { const e = document.getElementById('emailline'); if (e) e.hidden = true; }

  const wa = (text) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
  document.querySelectorAll('[data-link]').forEach((a) => {
    const kind = a.dataset.link;
    if (kind === 'whatsapp') a.href = wa(`Hello ${site.name}, I found you on your website.`);
    if (kind === 'call') a.href = `tel:${site.phone.replace(/[^\d+]/g, '')}`;
    if (kind === 'email') a.href = `mailto:${site.email}`;
  });
  const map = document.getElementById('maplink');
  if (map) map.href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(site.name + ' ' + site.city);

  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  const pkr = (n) => 'Rs ' + Number(n).toLocaleString('en-US');

  const hours = document.getElementById('hours');
  if (hours) site.hours.forEach(([d, t]) => hours.appendChild(el('li', '', `${d}: ${t}`)));
  const en = document.getElementById('eidnote'); if (en) en.textContent = site.eidNote || '';

  const root = document.documentElement.style;
  root.setProperty('--primary', site.colors.primary);
  root.setProperty('--dark', site.colors.dark);
  root.setProperty('--light', site.colors.light);

  // Generic forms: every filled field becomes one WhatsApp message.
  document.querySelectorAll('form[data-whatsapp]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const lines = [...new FormData(form)].filter(([, v]) => String(v).trim()).map(([k, v]) => `${k}: ${v}`);
      window.open(wa(`${form.dataset.whatsapp}\n${lines.join('\n')}`), '_blank', 'noopener');
    });
  });

  // ---- Feature 1: catalogue with category filter ----
  const SVGNS = 'http://www.w3.org/2000/svg';
  function garment(cat) {
    const s = document.createElementNS(SVGNS, 'svg');
    s.setAttribute('viewBox', '0 0 100 125'); s.setAttribute('aria-hidden', 'true');
    const p = document.createElementNS(SVGNS, 'path');
    const gown = cat === 'Bridal';
    p.setAttribute('d', gown
      ? 'M38 6 L50 14 L62 6 L68 40 L60 46 L88 120 L12 120 L40 46 L32 40 Z'
      : cat === 'Gents'
        ? 'M36 6 L50 14 L64 6 L96 34 L86 52 L74 42 L74 118 L26 118 L26 42 L14 52 L4 34 Z'
        : 'M36 6 L50 16 L64 6 L96 30 L88 50 L74 40 L80 118 L20 118 L26 40 L12 50 L4 30 Z');
    p.setAttribute('fill', 'rgba(255,255,255,.82)'); p.setAttribute('stroke', 'rgba(0,0,0,.35)'); p.setAttribute('stroke-width', '1.5');
    s.appendChild(p);
    return s;
  }
  function pattern(i) {
    const a = i.c1, b = i.c2;
    switch (i.pattern) {
      case 'stripe': return `repeating-linear-gradient(90deg,${a} 0 14px,${b} 14px 18px)`;
      case 'dots': return `radial-gradient(circle,${b} 3px,transparent 4px) 0 0/18px 18px,${a}`;
      case 'check': return `repeating-linear-gradient(0deg,${b}88 0 10px,transparent 10px 20px),repeating-linear-gradient(90deg,${b}88 0 10px,transparent 10px 20px),${a}`;
      case 'floral': return `radial-gradient(circle at 50% 50%,${b} 5px,transparent 6px) 0 0/28px 28px,radial-gradient(circle at 50% 50%,${a} 9px,transparent 10px) 14px 14px/28px 28px,${a}55`;
      case 'border': return `linear-gradient(${b},${b}) 0 0/100% 10px no-repeat,linear-gradient(${b},${b}) 0 100%/100% 10px no-repeat,repeating-linear-gradient(45deg,${b}55 0 6px,transparent 6px 12px),${a}`;
      case 'zigzag': return `linear-gradient(135deg,${b} 25%,transparent 25%) -10px 0/20px 20px,linear-gradient(225deg,${b} 25%,transparent 25%) -10px 0/20px 20px,${a}`;
      default: return a;
    }
  }
  const catEl = document.getElementById('catalogue'), filtEl = document.getElementById('filters');
  let activeCat = 'All';
  function drawCatalogue() {
    if (!catEl) return;
    catEl.textContent = '';
    (site.items || []).filter((i) => activeCat === 'All' || i.cat === activeCat).forEach((i) => {
      const card = el('article', 'item');
      const sw = el('div', 'swatch'); sw.style.background = pattern(i);
      sw.appendChild(el('span', 'tag', i.cat)); sw.appendChild(garment(i.cat));
      const body = el('div', 'body');
      body.appendChild(el('h3', '', i.name)); body.appendChild(el('p', 'price', pkr(i.price)));
      const a = el('a', 'btn', 'Order on WhatsApp');
      a.href = wa(`Hello ${site.name}, I would like to order: ${i.name} (${i.cat}), ${pkr(i.price)}. Is it available?`);
      a.target = '_blank'; a.rel = 'noopener'; a.setAttribute('aria-label', `Order ${i.name} on WhatsApp`);
      body.appendChild(a); card.append(sw, body); catEl.appendChild(card);
    });
  }
  if (filtEl) {
    ['All'].concat(site.categories || []).forEach((c) => {
      const b = el('button', '', c); b.type = 'button'; b.setAttribute('aria-pressed', c === 'All');
      b.addEventListener('click', () => {
        activeCat = c; filtEl.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', x === b));
        drawCatalogue();
      });
      filtEl.appendChild(b);
    });
  }
  drawCatalogue();

  // ---- Feature 3: rates table ----
  const garments = site.garments || [];
  const surcharge = Number(site.urgentSurchargePercent) || 0;
  const rb = document.getElementById('ratebody');
  if (rb) garments.forEach((g) => g.styles.forEach(([s, p]) => {
    const tr = el('tr');
    [g.name, s, pkr(p), g.normal + ' days', g.urgent + (g.urgent === 1 ? ' day' : ' days')].forEach((t) => tr.appendChild(el('td', '', t)));
    rb.appendChild(tr);
  }));
  const rn = document.getElementById('ratesnote');
  if (rn) rn.textContent = `Rates are for stitching only (fabric extra). Urgent orders add ${surcharge}% to the rate. Days are working days.`;

  // ---- Feature 2 + 3: stitching form with live estimate ----
  const form = document.getElementById('stitch');
  if (form) {
    const gSel = document.getElementById('garment'), sSel = document.getElementById('style'), fSel = document.getElementById('fabric');
    const speed = document.getElementById('speed'), need = document.getElementById('needby');
    const est = document.getElementById('estimate'), eid = document.getElementById('eid'), mEl = document.getElementById('measure');
    garments.forEach((g, i) => { const o = el('option', '', g.name); o.value = i; gSel.appendChild(o); });
    (site.fabricOptions || []).forEach((f) => fSel.appendChild(el('option', '', f)));
    const tl = document.getElementById('tips'); (site.tips || []).forEach((t) => tl.appendChild(el('li', '', t)));
    const fmtDate = (d) => d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
    const iso = (d) => { const z = new Date(d.getTime() - d.getTimezoneOffset() * 60000); return z.toISOString().slice(0, 10); };
    // Add working days, skipping Sundays.
    function addDays(n) { const d = new Date(); while (n > 0) { d.setDate(d.getDate() + 1); if (d.getDay() !== 0) n--; } return d; }
    need.min = iso(new Date());
    let state = {};

    function drawMeasure() {
      const g = garments[gSel.value];
      const keep = {}; mEl.querySelectorAll('input').forEach((i) => { keep[i.name] = i.value; });
      mEl.textContent = '';
      g.fields.forEach((f) => {
        const l = el('label', '', f + ' (in)'); const i = el('input');
        i.name = f; i.type = 'number'; i.min = '0'; i.max = '120'; i.step = '0.25'; i.inputMode = 'decimal'; i.value = keep[f] || '';
        l.appendChild(i); mEl.appendChild(l);
      });
      sSel.textContent = '';
      g.styles.forEach(([s, p], i) => { const o = el('option', '', `${s} (${pkr(p)})`); o.value = i; sSel.appendChild(o); });
    }
    function update() {
      const g = garments[gSel.value], st = g.styles[sSel.value] || g.styles[0];
      const urgent = speed.value === 'urgent';
      const price = Math.round(st[1] * (urgent ? 1 + surcharge / 100 : 1) / 10) * 10;
      const days = urgent ? g.urgent : g.normal;
      const ready = addDays(days);
      state = { price, days, ready, urgent, style: st[0], g };
      est.textContent = '';
      const b = (t) => { const x = el('b', '', t); return x; };
      est.append('Stitching: ', b(pkr(price)), urgent ? ` (includes ${surcharge}% urgent charge)` : '', '. Ready in about ', b(days + (days === 1 ? ' working day' : ' working days')), ', around ', b(fmtDate(ready)), '.');
      const d = need.value ? new Date(need.value + 'T00:00:00') : null;
      let msg = '';
      if (d && d < new Date(iso(ready) + 'T00:00:00')) msg = `Your date is earlier than our ${urgent ? 'urgent' : 'normal'} time. ${urgent ? 'Please message us first.' : 'Try Urgent, or choose a later date.'}`;
      eid.hidden = !msg; eid.textContent = msg;
    }
    gSel.addEventListener('change', () => { drawMeasure(); update(); });
    [sSel, speed, need].forEach((x) => x.addEventListener('change', update));
    drawMeasure(); update();

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const nm = document.getElementById('cname');
      if (!nm.value.trim()) { nm.focus(); nm.reportValidity && nm.reportValidity(); return; }
      update();
      const lines = [`New stitching order for ${site.name}`, `Name: ${nm.value.trim()}`, `Garment: ${state.g.name}`, `Style: ${state.style}`, `Fabric: ${fSel.value}`,
        `Speed: ${state.urgent ? 'Urgent' : 'Normal'}`, `Estimate: ${pkr(state.price)}, ready about ${fmtDate(state.ready)}`];
      if (need.value) lines.push(`Needed by: ${need.value}`);
      const m = [...mEl.querySelectorAll('input')].filter((i) => i.value.trim()).map((i) => `${i.name} ${i.value}"`);
      lines.push('Measurements (inches): ' + (m.length ? m.join(', ') : 'will send later'));
      const notes = form.elements['Notes'].value.trim(); if (notes) lines.push('Notes: ' + notes);
      window.open(wa(lines.join('\n')), '_blank', 'noopener');
    });
  }

  window.SITE_LIVE = site;
})();
