// Applies config.js and the link (?name=&city=&phone=) to the page, then builds the niche sections.
// data-field="name|tagline|city|address|phone|email|kind" fills text; data-link="whatsapp|call|email" sets links.
(function () {
  const site = Object.assign({}, window.SITE);
  const q = new URLSearchParams(location.search);
  const fromLink = {};
  for (const key of ['name', 'city', 'phone']) {
    const v = (q.get(key) || '').trim().slice(0, 80);
    if (v) { site[key] = v; fromLink[key] = true; }
  }
  if (fromLink.phone) {
    // A Pakistani number like 0300-1234567 becomes 923001234567 for WhatsApp.
    const digits = site.phone.replace(/\D/g, '');
    site.whatsapp = digits.startsWith('0') ? '92' + digits.slice(1) : digits.startsWith('92') ? digits : '92' + digits;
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
  });
  // The demo's email is not the real business's email: hide it when the link gives a name.
  const emailLine = document.getElementById('emailline');
  if (emailLine && fromLink.name) emailLine.hidden = true;

  const map = document.getElementById('maplink');
  if (map) map.href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(`${site.name} ${site.city}`);

  const hours = document.getElementById('hours');
  if (hours) {
    hours.innerHTML = '';
    site.hours.forEach(([d, t]) => {
      const li = document.createElement('li');
      li.textContent = `${d}: ${t}`;
      hours.appendChild(li);
    });
  }

  const root = document.documentElement.style;
  root.setProperty('--primary', site.colors.primary);
  root.setProperty('--dark', site.colors.dark);
  root.setProperty('--light', site.colors.light);

  // Small element helper: text always goes in via textContent.
  const el = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  };
  const rs = (n) => 'Rs ' + Number(n).toLocaleString('en-US');
  const NS = 'http://www.w3.org/2000/svg';
  const toothIcon = () => {
    const s = document.createElementNS(NS, 'svg');
    s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('class', 'ico'); s.setAttribute('aria-hidden', 'true');
    const p = document.createElementNS(NS, 'path');
    p.setAttribute('fill', 'currentColor');
    p.setAttribute('d', 'M7 3C4.5 3 3 5 3 7.5c0 2 1 3.5 1.5 5.5C5 15.5 5.5 21 7.5 21c1.6 0 1.5-4 3-4h3c1.5 0 1.4 4 3 4 2 0 2.5-5.5 3-8 .5-2 1.5-3.5 1.5-5.5C21 5 19.5 3 17 3c-2 0-2.5 1-5 1S9 3 7 3z');
    s.appendChild(p);
    return s;
  };
  const fill = (id, items, build) => {
    const box = document.getElementById(id);
    if (!box) return null;
    box.innerHTML = '';
    (items || []).forEach((it, i) => box.appendChild(build(it, i)));
    return box;
  };

  // Feature 1: treatments with "starting from" prices.
  fill('tlist', site.treatments, (t) => {
    const c = el('article', 'card t');
    c.appendChild(toothIcon());
    c.appendChild(el('h3', null, t.name));
    c.appendChild(el('p', null, t.text));
    const pr = el('p', 'price');
    pr.appendChild(el('small', null, 'Starting from '));
    pr.appendChild(document.createTextNode(rs(t.from)));
    c.appendChild(pr);
    return c;
  });
  const tn = document.getElementById('tnote');
  if (tn) tn.textContent = site.treatmentNote || '';

  // Feature 2: appointment booking.
  const form = document.getElementById('bookform');
  if (form) {
    const sel = document.getElementById('f-treat');
    sel.innerHTML = '';
    sel.appendChild(el('option', null, 'Not sure: need a checkup'));
    site.treatments.forEach((t) => sel.appendChild(el('option', null, t.name)));

    const closed = site.closedDays || [];
    const names = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const chip = (group, value, label, checked, disabled) => {
      const l = el('label', 'chip' + (disabled ? ' dis' : ''));
      const i = document.createElement('input');
      i.type = 'radio'; i.name = group; i.value = value; i.checked = !!checked; i.disabled = !!disabled;
      l.appendChild(i); l.appendChild(el('span', null, label));
      return l;
    };
    const days = document.getElementById('f-days');
    let first = true;
    const today = new Date();
    for (let n = 0; n < 7; n++) {
      const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + n);
      const shut = closed.includes(d.getDay());
      const label = (n === 0 ? 'Today' : n === 1 ? 'Tomorrow' : names[d.getDay()].slice(0, 3)) + ` ${d.getDate()} ${months[d.getMonth()]}` + (shut ? ' (closed)' : '');
      const value = `${names[d.getDay()]} ${d.getDate()} ${months[d.getMonth()]}`;
      days.appendChild(chip('day', value, label, first && !shut, shut));
      if (!shut) first = false;
    }
    const slots = document.getElementById('f-slots');
    site.slots.forEach(([n, t], i) => slots.appendChild(chip('slot', `${n} (${t})`, `${n}, ${t}`, i === 0)));

    const err = document.getElementById('f-err');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const name = String(fd.get('Name') || '').trim();
      const phone = String(fd.get('Phone') || '').trim();
      const digits = phone.replace(/\D/g, '');
      let msg = '';
      if (!name) msg = 'Please enter the patient name.';
      else if (digits.length < 10 || digits.length > 13) msg = 'Please enter a valid phone number, for example 0300 1234567.';
      else if (!fd.get('day')) msg = 'Please choose a day.';
      err.hidden = !msg; err.textContent = msg;
      if (msg) return;
      const text = [
        `Hello ${site.name}, I would like to request an appointment.`,
        `Treatment: ${fd.get('Treatment')}`,
        `Preferred day: ${fd.get('day')}`,
        `Preferred time: ${fd.get('slot')}`,
        `Patient name: ${name}`,
        `Phone: ${phone}`,
        `First visit: ${fd.get('first')}`,
        'Please confirm the time.',
      ].join('\n');
      window.open(wa(text), '_blank', 'noopener');
    });
  }

  // Feature 3: doctors and FAQ accordion.
  fill('dlist', site.doctors, (d) => {
    const c = el('article', 'card doc');
    const initials = d.name.replace(/^Dr\.?\s*/i, '').split(/\s+/).map((w) => w[0]).slice(0, 2).join('').toUpperCase();
    const av = el('div', 'avatar', initials); av.setAttribute('aria-hidden', 'true');
    c.appendChild(av);
    const b = el('div');
    b.appendChild(el('h3', null, d.name));
    if (d.role) b.appendChild(el('p', 'role', d.role));
    b.appendChild(el('p', null, d.qualification));
    b.appendChild(el('p', null, 'Timings: ' + d.timings));
    c.appendChild(b);
    return c;
  });
  fill('faqlist', site.faq, ([qs, a]) => {
    const d = el('details');
    d.appendChild(el('summary', null, qs));
    d.appendChild(el('p', null, a));
    return d;
  });
  fill('rlist', site.reviews, ([who, text]) => {
    const c = el('figure', 'card rev'); c.style.margin = '0';
    const st = el('div', 'stars', '★★★★★'); st.setAttribute('aria-hidden', 'true');
    c.appendChild(st);
    c.appendChild(el('p', null, '“' + text + '”'));
    c.appendChild(el('p', 'by', who + '. Sample review: replace with a real one'));
    return c;
  });

  // Forms with data-whatsapp send every filled field as one WhatsApp message.
  document.querySelectorAll('form[data-whatsapp]').forEach((f) => {
    f.addEventListener('submit', (e) => {
      e.preventDefault();
      const lines = [...new FormData(f)].filter(([, v]) => String(v).trim()).map(([k, v]) => `${k}: ${v}`);
      window.open(wa(`${f.dataset.whatsapp}\n${lines.join('\n')}`), '_blank', 'noopener');
    });
  });

  window.SITE_LIVE = site;
})();
