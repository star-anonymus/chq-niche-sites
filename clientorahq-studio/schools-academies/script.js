// Applies config.js and the link (?name=&city=&phone=) to the page, then builds the academy sections.
(function () {
  const site = Object.assign({}, window.SITE);
  const q = new URLSearchParams(location.search);
  for (const key of ['name', 'city', 'phone']) {
    const v = (q.get(key) || '').trim().slice(0, 80);
    if (v) site[key] = v;
  }
  if (q.get('phone')) {
    // A Pakistani number like 03001234567 becomes 923001234567 for WhatsApp.
    const digits = site.phone.replace(/\D/g, '');
    site.whatsapp = digits.startsWith('0') ? '92' + digits.slice(1) : digits.startsWith('92') ? digits : digits;
  }

  document.title = `${site.name} · ${site.city}`;
  document.querySelectorAll('[data-field]').forEach((el) => {
    const v = site[el.dataset.field];
    if (v != null) el.textContent = v; // textContent: link values can never inject HTML
  });
  if ((q.get('name') || '').trim()) { // the demo email is not theirs
    const e = document.getElementById('emailLine');
    if (e) e.hidden = true;
  }

  const wa = (text) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
  document.querySelectorAll('[data-link]').forEach((a) => {
    const kind = a.dataset.link;
    if (kind === 'whatsapp') a.href = wa(`Hello ${site.name}, I found you on your website and want to ask about admission.`);
    if (kind === 'call') a.href = `tel:${site.phone.replace(/[^\d+]/g, '')}`;
    if (kind === 'email') a.href = `mailto:${site.email}`;
  });
  const map = document.getElementById('mapLink');
  if (map) map.href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(`${site.name} ${site.city}`);

  const hours = document.getElementById('hours');
  if (hours) { hours.innerHTML = ''; site.hours.forEach(([d, t]) => {
    const li = document.createElement('li');
    li.textContent = `${d}: ${t}`;
    hours.appendChild(li);
  }); }

  const root = document.documentElement.style;
  root.setProperty('--primary', site.colors.primary);
  root.setProperty('--dark', site.colors.dark);
  root.setProperty('--light', site.colors.light);

  // Small DOM helper: text is always set with textContent.
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  const money = (n) => 'Rs ' + Number(n).toLocaleString('en-US');
  const $ = (id) => document.getElementById(id);

  // Feature 1: programs with level filter
  const list = $('programList'), filters = $('filters');
  function showPrograms(level) {
    list.innerHTML = '';
    site.programs.filter((p) => level === 'All' || p.level === level).forEach((p) => {
      const c = el('article', 'card');
      c.appendChild(el('h3', '', p.name));
      const fee = el('p', 'fee', money(p.fee)); fee.appendChild(el('small', '', ' per month'));
      c.appendChild(fee);
      const t = el('ul', 'tags');
      p.batches.forEach((b) => t.appendChild(el('li', 'b', b)));
      p.subjects.forEach((s) => t.appendChild(el('li', '', s)));
      c.appendChild(t);
      const b = el('a', 'btn alt', 'Ask about this program');
      b.style.borderColor = 'var(--dark)';
      b.href = wa(`Hello ${site.name}, I want details about ${p.name} (${money(p.fee)} per month).`);
      b.target = '_blank'; b.rel = 'noopener';
      c.appendChild(b);
      list.appendChild(c);
    });
  }
  ['All'].concat(site.levels).forEach((lv, i) => {
    const b = el('button', 'chip', lv); b.type = 'button';
    b.setAttribute('aria-pressed', i === 0 ? 'true' : 'false');
    b.addEventListener('click', () => {
      filters.querySelectorAll('.chip').forEach((x) => x.setAttribute('aria-pressed', x === b ? 'true' : 'false'));
      showPrograms(lv);
    });
    filters.appendChild(b);
  });
  showPrograms('All');

  // Feature 3: weekly timetable tabs
  const tabs = $('dayTabs'), panel = $('dayPanel');
  const days = Object.keys(site.timetable);
  function showDay(day) {
    tabs.querySelectorAll('.chip').forEach((x) => x.setAttribute('aria-selected', x.textContent === day ? 'true' : 'false'));
    panel.innerHTML = '';
    panel.setAttribute('aria-label', day + ' timetable');
    site.timetable[day].forEach(([time, cls, subj, teacher]) => {
      const r = el('div', 'slot');
      r.appendChild(el('b', '', time));
      const d = el('div');
      d.appendChild(el('b', '', `${cls}: ${subj}`));
      d.appendChild(document.createElement('br'));
      d.appendChild(el('span', '', teacher));
      r.appendChild(d);
      panel.appendChild(r);
    });
  }
  const todayIdx = (new Date().getDay() + 6) % 7; // Monday = 0
  days.forEach((d) => {
    const b = el('button', 'chip', d); b.type = 'button'; b.setAttribute('role', 'tab');
    b.addEventListener('click', () => showDay(d));
    tabs.appendChild(b);
  });
  showDay(days[todayIdx] || days[0]);

  // Feature 3b: free demo class button
  const demoSel = $('demoProgram');
  site.programs.forEach((p) => { const o = el('option', '', p.name); o.value = p.name; demoSel.appendChild(o); });
  $('demoBtn').addEventListener('click', () => {
    window.open(wa(`Hello ${site.name}, I would like to book a free demo class for: ${demoSel.value}. Please tell me the available time.`), '_blank', 'noopener');
  });

  // Teachers, facilities, results, reviews
  site.teachers.forEach((t) => {
    const c = el('article', 'card');
    c.appendChild(el('div', 'avatar', t.name.split(' ').slice(-1)[0].charAt(0)));
    c.appendChild(el('h3', '', t.name));
    c.appendChild(el('p', '', t.role));
    c.appendChild(el('p', '', t.note));
    $('teacherList').appendChild(c);
  });
  site.facilities.forEach((f) => {
    const c = el('article', 'card');
    c.appendChild(el('h3', '', f.title));
    c.appendChild(el('p', '', f.text));
    $('facilityList').appendChild(c);
  });
  site.results.forEach((r) => $('resultList').appendChild(el('li', '', r)));
  site.reviews.forEach((r) => {
    const c = el('article', 'card review');
    c.appendChild(el('p', '', '"' + r.text + '"'));
    c.appendChild(el('p', '', r.who));
    c.appendChild(el('p', 'flag', 'Sample review: replace with a real one'));
    $('reviewList').appendChild(c);
  });

  // Feature 2: admission inquiry form (opens WhatsApp)
  const addOpts = (id, arr) => arr.forEach((v) => { const o = el('option', '', v); o.value = v; $(id).appendChild(o); });
  addOpts('admLevel', site.programs.map((p) => p.name));
  addOpts('admBatch', site.batches);
  site.subjects.forEach((s) => {
    const l = el('label'); const i = document.createElement('input');
    i.type = 'checkbox'; i.name = 'subject'; i.value = s;
    l.appendChild(i); l.appendChild(document.createTextNode(s));
    $('admSubjects').appendChild(l);
  });
  $('admForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = e.target, v = (n) => f.elements[n].value.trim();
    const subs = [...f.querySelectorAll('input[name=subject]:checked')].map((i) => i.value);
    const msg = `Admission inquiry for ${site.name}\nStudent name: ${v('student')}\nClass / level: ${v('level')}\nSubjects: ${subs.length ? subs.join(', ') : 'Not selected'}\nParent phone: ${v('parent')}\nPreferred batch: ${v('batch')}`;
    window.open(wa(msg), '_blank', 'noopener');
  });

  window.SITE_LIVE = site;
})();
