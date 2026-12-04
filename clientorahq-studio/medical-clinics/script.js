// Applies config.js and the link (?name=&city=&phone=) to the page, then builds the clinic features:
// services with prices, doctors on duty, the lab test finder and the booking form (all open WhatsApp).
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
  site.kind = site.kind || 'Clinic and laboratory';

  document.title = `${site.name} | ${site.kind} in ${site.city}`;
  document.querySelectorAll('[data-field]').forEach((el) => {
    const v = site[el.dataset.field];
    if (v != null) el.textContent = v; // textContent: link values can never inject HTML
  });
  const addr = document.getElementById('addr');
  if (addr) addr.textContent = [site.address, site.city].filter(Boolean).join(', ');
  if (!site.email) {
    const e = document.getElementById('email-line');
    if (e) e.hidden = true;
  }

  const wa = (text) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
  document.querySelectorAll('[data-link]').forEach((a) => {
    const kind = a.dataset.link;
    if (kind === 'whatsapp') { a.href = wa(`Hello ${site.name}, I found you on your website.`); a.target = '_blank'; a.rel = 'noopener'; }
    if (kind === 'call') a.href = `tel:${phoneDigits}`;
    if (kind === 'email' && site.email) a.href = `mailto:${site.email}`;
  });
  const sos = String(site.emergency || '1122');
  document.querySelectorAll('.sos-a').forEach((a) => { a.href = 'tel:' + sos.replace(/[^\d+]/g, ''); });
  document.querySelectorAll('.sos-n').forEach((s) => { s.textContent = sos; });

  const map = document.getElementById('map-link');
  if (map) map.href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(`${site.name} ${site.city}`);

  const c = site.colors || {};
  const root = document.documentElement.style;
  if (c.primary) root.setProperty('--primary', c.primary);
  if (c.dark) root.setProperty('--dark', c.dark);
  if (c.accent) root.setProperty('--accent', c.accent);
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
  const icon = (id, cls) => {
    const s = svgEl('svg', { class: cls || 'ic', 'aria-hidden': 'true' });
    s.appendChild(svgEl('use', { href: '#i-' + id }));
    return s;
  };
  // Unsplash photos get a size; other URLs (the clinic's own photos) are used as they are.
  const isU = (src) => /^https:\/\/images\.unsplash\.com\//.test(src);
  const sized = (src, w) => (isU(src) ? `${src}?w=${w}&q=70&auto=format&fit=crop` : src);
  function setImg(img, data, max, sizes) {
    if (!img || !data || !data.src) return;
    img.alt = data.alt || '';
    if (isU(data.src)) {
      if (max <= 600) img.srcset = `${sized(data.src, max)} 1x, ${sized(data.src, max * 2)} 2x`;
      else {
        img.srcset = [600, 1000, 1600].map((w) => `${sized(data.src, w)} ${w}w`).join(', ');
        img.sizes = sizes || '100vw';
      }
    }
    const ph = img.closest('.ph');
    if (ph) {
      const done = () => ph.classList.add('ok');
      img.addEventListener('load', done, { once: true });
      img.addEventListener('error', done, { once: true });
    }
    img.src = sized(data.src, max);
    if (ph && img.complete && img.naturalWidth) ph.classList.add('ok');
  }
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Smooth content swaps: the View Transitions API where the browser has it, a short fade otherwise.
  const swap = (box, render) => {
    if (document.startViewTransition && !reduce) { document.startViewTransition(render); return; }
    render();
    box.classList.remove('fade'); void box.offsetWidth; box.classList.add('fade');
  };
  const imgs = site.images || {};
  setImg(document.getElementById('hero-img'), imgs.hero, 1600, '(min-width: 960px) 52vw, 100vw');
  document.querySelectorAll('img[data-img]').forEach((img) => {
    if (img.id === 'hero-img') return;
    const w = Number(img.dataset.w) || 1000;
    setImg(img, imgs[img.dataset.img], w, w > 600 ? '(min-width: 960px) 45vw, 100vw' : undefined);
  });

  // Time helpers. Times in config are 24-hour 'HH:MM'.
  const mins = (t) => { const [h, m] = String(t).split(':').map(Number); return (h || 0) * 60 + (m || 0); };
  const t12 = (m) => {
    const h = Math.floor(m / 60) % 24, mm = m % 60;
    if (h === 12 && mm === 0) return '12 noon';
    return `${h % 12 || 12}:${String(mm).padStart(2, '0')} ${h < 12 ? 'am' : 'pm'}`;
  };
  const parse12 = (s) => {
    const m = /^(\d{1,2})(?::(\d{2}))?\s*(am|pm)/i.exec(String(s).trim());
    if (!m) return null;
    let h = Number(m[1]) % 12;
    if (/pm/i.test(m[3])) h += 12;
    return h * 60 + Number(m[2] || 0);
  };
  const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const now = new Date();
  const nowMin = now.getHours() * 60 + now.getMinutes();
  const week = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
    week.push({
      i, d, dow: d.getDay(),
      short: i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : DAYS[d.getDay()].slice(0, 3),
      sub: `${d.getDate()} ${MONTHS[d.getMonth()].slice(0, 3)}`,
      long: `${DAYS[d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()]}`,
    });
  }

  // Trust strip
  const trust = document.getElementById('trust');
  const trustIcons = ['female', 'flask', 'home', 'doc'];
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

  // Forms with data-whatsapp send every filled field as one WhatsApp message.
  // Empty required fields get a message under them; after sending, a success note shows.
  document.querySelectorAll('form[data-whatsapp]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const req = [...form.querySelectorAll('[required]')];
      req.forEach((x) => {
        const bad = !x.value.trim();
        x.setAttribute('aria-invalid', bad ? 'true' : 'false');
        const m = x.parentElement.querySelector('.f-msg');
        if (m) m.textContent = bad ? `Add your ${x.name === 'Name' ? 'name' : 'question'}.` : '';
      });
      const missing = req.find((x) => !x.value.trim());
      const ok = form.querySelector('.sent');
      if (missing) { if (ok) ok.hidden = true; missing.focus(); return; }
      const lines = [...new FormData(form)].filter(([, v]) => String(v).trim()).map(([k, v]) => `${k}: ${v}`);
      window.open(wa(`${form.dataset.whatsapp}\n${lines.join('\n')}`), '_blank', 'noopener');
      if (ok) ok.hidden = false;
    });
    form.addEventListener('input', (e) => {
      if (e.target.getAttribute('aria-invalid') === 'true' && e.target.value.trim()) {
        e.target.setAttribute('aria-invalid', 'false');
        const m = e.target.parentElement.querySelector('.f-msg');
        if (m) m.textContent = '';
      }
    });
  });

  window.SITE_LIVE = site;

  // ---------- 1. services and prices ----------
  const consultIcons = ['steth', 'child', 'female', 'heart'];
  const svList = document.getElementById('sv-list');
  (site.services || []).forEach((s) => {
    const li = el('li', 'sv reveal');
    const ic = el('span', 'sv-ic');
    ic.appendChild(icon(s.icon || 'steth'));
    const body = el('div', 'sv-body');
    body.append(el('h3', null, s.name), el('p', null, s.desc));
    const price = el('p', 'sv-price');
    price.append(document.createTextNode(consultIcons.includes(s.icon) ? 'Consultation from ' : 'From '), el('strong', null, rs(s.from)));
    body.appendChild(price);
    li.append(ic, body);
    svList.appendChild(li);
  });

  const lab = site.lab || { tests: [], slots: [], homeFee: 0 };
  const tests = (lab.tests || []).map((t, i) => Object.assign({ id: 't' + i }, t));
  const pcList = document.getElementById('pc-list');
  tests.filter((t) => t.popular).slice(0, 7).forEach((t) => {
    const li = el('li');
    li.append(el('span', 'pc-name', t.name), el('span', 'pc-lead'), el('strong', null, rs(t.price)));
    pcList.appendChild(li);
  });

  // ---------- 2. doctors on duty ----------
  const doctors = (site.doctors || []).map((d, i) => Object.assign({ id: 'd' + i, a: mins(d.from), b: mins(d.to) }, d));
  const onDay = (dow) => doctors.filter((d) => (d.days || []).includes(dow)).sort((x, y) => x.a - y.a);
  const initials = (n) => n.replace(/^Dr\.?\s*/i, '').split(/\s+/).map((w) => w[0] || '').join('').slice(0, 2).toUpperCase();
  const todayDocs = onDay(now.getDay());
  const inNow = todayDocs.filter((d) => nowMin >= d.a && nowMin < d.b);
  const nextUp = todayDocs.find((d) => nowMin < d.a);

  const dpMain = document.getElementById('dp-main');
  const dpSub = document.getElementById('dp-sub');
  const pill = document.getElementById('duty-pill');
  if (inNow.length) {
    dpMain.textContent = `${inNow.length} doctor${inNow.length === 1 ? '' : 's'} in now`;
    dpSub.textContent = inNow.map((d) => d.name).join(', ');
    pill.classList.add('live');
  } else if (nextUp) {
    dpMain.textContent = `Next doctor at ${t12(nextUp.a)}`;
    dpSub.textContent = `${nextUp.name}, ${nextUp.role}`;
  } else {
    dpMain.textContent = 'See this week’s doctors';
    dpSub.textContent = 'Timings for every day';
  }

  const dtNow = document.getElementById('dt-now');
  dtNow.textContent = `It is ${t12(nowMin)} on ${DAYS[now.getDay()]}. Pick a day to see who is in, then book in one tap.`;

  const board = document.getElementById('board');
  const dayBox = document.getElementById('duty-days');
  let dutyDay = 0;
  function renderBoard() {
    board.textContent = '';
    const w = week[dutyDay];
    const list = onDay(w.dow);
    if (!list.length) {
      const p = el('p', 'board-empty');
      p.append(document.createTextNode('No doctor is on duty on this day. '));
      const a = el('a', null, 'Ask on WhatsApp');
      a.href = wa(`Hello ${site.name}, is any doctor available on ${w.long}?`);
      a.target = '_blank'; a.rel = 'noopener';
      p.appendChild(a);
      board.appendChild(p);
      return;
    }
    list.forEach((d) => {
      const row = el('article', 'doc');
      let state = 'later', label = 'On duty';
      if (dutyDay === 0) {
        if (nowMin >= d.a && nowMin < d.b) { state = 'now'; label = 'In now'; }
        else if (nowMin < d.a) label = `From ${t12(d.a)}`;
        else { state = 'done'; label = 'Finished today'; }
      }
      row.classList.add('is-' + state);
      const av = el('span', 'doc-av' + (d.female ? ' f' : ''), initials(d.name));
      av.setAttribute('aria-hidden', 'true');
      const who = el('div', 'doc-who');
      who.append(el('h3', null, d.name), el('p', null, d.role + (d.female ? ', lady doctor' : '')));
      const when = el('div', 'doc-when');
      const st = el('span', 'doc-state');
      st.append(el('i', null), document.createTextNode(label));
      when.append(st, el('span', 'doc-time', `${t12(d.a)} to ${t12(d.b)}`), el('span', 'doc-fee', `Fee ${rs(d.fee)}`));
      const b = el('button', 'btn btn-sm btn-green doc-book', null);
      b.type = 'button';
      b.append(icon('cal'), el('span', null, 'Book'));
      b.setAttribute('aria-label', `Book ${d.name} on ${w.long}`);
      b.disabled = state === 'done';
      b.onclick = () => bookDoctor(d.id, dutyDay);
      row.append(av, who, when, b);
      board.appendChild(row);
    });
  }
  week.forEach((w) => {
    const b = el('button', 'chip');
    b.type = 'button';
    b.setAttribute('role', 'tab');
    b.setAttribute('aria-selected', w.i === 0 ? 'true' : 'false');
    const n = onDay(w.dow).length;
    b.append(el('strong', null, w.short), el('span', null, n ? `${n} doctor${n === 1 ? '' : 's'}` : 'Closed'));
    b.onclick = () => {
      dutyDay = w.i;
      dayBox.querySelectorAll('.chip').forEach((x) => x.setAttribute('aria-selected', x === b ? 'true' : 'false'));
      swap(board, renderBoard);
    };
    dayBox.appendChild(b);
  });
  renderBoard();

  // ---------- 3. lab test finder ----------
  const picked = new Set();
  const tq = document.getElementById('t-q');
  const tCats = document.getElementById('t-cats');
  const tList = document.getElementById('t-list');
  const tCount = document.getElementById('t-count');
  const tPicked = document.getElementById('t-picked');
  let cat = 'All';
  const cats = ['All'].concat([...new Set(tests.map((t) => t.cat))]);
  cats.forEach((cname) => {
    const b = el('button', 'chip chip-s', cname);
    b.type = 'button';
    b.setAttribute('aria-pressed', cname === cat ? 'true' : 'false');
    b.onclick = () => {
      cat = cname;
      tCats.querySelectorAll('.chip').forEach((x) => x.setAttribute('aria-pressed', x === b ? 'true' : 'false'));
      swap(tList, () => renderTests());
    };
    tCats.appendChild(b);
  });
  function togglePick(id) {
    if (picked.has(id)) picked.delete(id); else picked.add(id);
    renderTests(true);
    renderPicked();
  }
  function renderTests(keepScroll) {
    const words = tq.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const found = tests.filter((t) => (cat === 'All' || t.cat === cat) &&
      words.every((w) => `${t.name} ${t.cat} ${t.sample}`.toLowerCase().includes(w)));
    tList.textContent = '';
    tCount.textContent = found.length ? `${found.length} test${found.length === 1 ? '' : 's'}` : '';
    if (!found.length) {
      const li = el('li', 't-empty');
      li.append(document.createTextNode(`No test matches “${tq.value.trim()}” here. Most tests can still be arranged: `));
      const a = el('a', null, 'ask on WhatsApp');
      a.href = wa(`Hello ${site.name}, do you do this test: ${tq.value.trim()}? What is the price and report time?`);
      a.target = '_blank'; a.rel = 'noopener';
      li.appendChild(a);
      tList.appendChild(li);
      return;
    }
    found.forEach((t) => {
      const li = el('li', 'tt' + (picked.has(t.id) ? ' on' : ''));
      const main = el('div', 'tt-main');
      main.appendChild(el('h3', null, t.name));
      const meta = el('p', 'tt-meta');
      const rep = el('span', 'tt-rep');
      rep.append(icon('clock'), document.createTextNode(`Report: ${t.report}`));
      meta.append(rep, el('span', null, t.sample));
      if (t.fasting) meta.appendChild(el('span', 'tt-fast', 'Fasting 10 to 12 hours'));
      main.appendChild(meta);
      const side = el('div', 'tt-side');
      side.appendChild(el('strong', 'tt-price', rs(t.price)));
      const b = el('button', 'tt-add');
      b.type = 'button';
      b.setAttribute('aria-pressed', picked.has(t.id) ? 'true' : 'false');
      b.setAttribute('aria-label', `${picked.has(t.id) ? 'Remove' : 'Add'} ${t.name}`);
      b.append(icon(picked.has(t.id) ? 'check' : 'plus'), el('span', null, picked.has(t.id) ? 'Added' : 'Add'));
      b.onclick = () => togglePick(t.id);
      side.appendChild(b);
      li.append(main, side);
      tList.appendChild(li);
    });
  }
  tq.addEventListener('input', () => renderTests());
  renderTests();

  // ---------- booking form ----------
  const form = document.getElementById('book-form');
  const docSel = document.getElementById('b-doc');
  const fDoc = document.getElementById('f-doc');
  const fTests = document.getElementById('f-tests');
  const fAddr = document.getElementById('f-addr');
  const bTests = document.getElementById('b-tests');
  const bTestsEmpty = document.getElementById('b-tests-empty');
  const bDays = document.getElementById('b-days');
  const bSlots = document.getElementById('b-slots');
  const slotNote = document.getElementById('b-slot-note');
  const sum = document.getElementById('b-sum');
  const err = document.getElementById('b-err');
  const sent = document.getElementById('b-sent');
  let bDay = 0, bSlot = null;

  doctors.forEach((d) => {
    const o = document.createElement('option');
    o.value = d.id;
    o.textContent = `${d.name}, ${d.role} (${rs(d.fee)})`;
    docSel.appendChild(o);
  });
  const type = () => (form.querySelector('input[name=type]:checked') || {}).value || 'doctor';
  const curDoc = () => doctors.find((d) => d.id === docSel.value);
  const pickedTests = () => tests.filter((t) => picked.has(t.id));

  function renderPicked() {
    const list = pickedTests();
    const total = list.reduce((s, t) => s + t.price, 0);
    tPicked.hidden = !list.length;
    document.getElementById('tp-n').textContent = `${list.length} test${list.length === 1 ? '' : 's'} added`;
    document.getElementById('tp-sum').textContent = rs(total);
    bTests.textContent = '';
    list.forEach((t) => {
      const li = el('li');
      const x = el('button', 'x');
      x.type = 'button';
      x.setAttribute('aria-label', `Remove ${t.name}`);
      x.appendChild(icon('x'));
      x.onclick = () => togglePick(t.id);
      li.append(el('span', null, t.name), el('strong', null, rs(t.price)), x);
      bTests.appendChild(li);
    });
    bTestsEmpty.hidden = list.length > 0;
    renderForm();
  }

  // Slots for the chosen day: a doctor's timing in 30-minute steps, or the lab's slots.
  function slotsFor(dayIdx) {
    let list;
    if (type() === 'doctor') {
      const d = curDoc();
      if (!d || !(d.days || []).includes(week[dayIdx].dow)) return [];
      list = [];
      for (let m = d.a; m <= d.b - 30; m += 30) list.push(m);
    } else {
      list = (lab.slots || []).map(parse12).filter((m) => m != null);
    }
    if (dayIdx === 0) list = list.filter((m) => m >= nowMin + 30);
    return list;
  }
  function renderForm() {
    const t = type();
    fDoc.hidden = t !== 'doctor';
    fTests.hidden = t === 'doctor';
    fAddr.hidden = t !== 'home';
    // days
    bDays.textContent = '';
    week.forEach((w) => {
      const open = slotsFor(w.i).length > 0;
      const l = el('label', 'chip');
      const r = document.createElement('input');
      r.type = 'radio'; r.name = 'day'; r.value = w.i; r.disabled = !open; r.checked = w.i === bDay && open;
      r.onchange = () => { bDay = w.i; bSlot = null; renderForm(); };
      const s = el('span');
      s.append(el('strong', null, w.short), el('span', null, open ? w.sub : 'Not available'));
      l.append(r, s);
      bDays.appendChild(l);
    });
    if (!slotsFor(bDay).length) {
      const firstOpen = week.find((w) => slotsFor(w.i).length);
      if (firstOpen) {
        bDay = firstOpen.i;
        const r = bDays.querySelector(`input[value="${bDay}"]`);
        if (r) r.checked = true;
      }
    }
    // slots
    bSlots.textContent = '';
    const sl = slotsFor(bDay);
    if (bSlot != null && !sl.includes(bSlot)) bSlot = null;
    sl.forEach((m) => {
      const l = el('label', 'chip chip-s');
      const r = document.createElement('input');
      r.type = 'radio'; r.name = 'slot'; r.value = m; r.checked = m === bSlot;
      r.onchange = () => { bSlot = m; renderSum(); };
      l.append(r, el('span', null, t12(m)));
      bSlots.appendChild(l);
    });
    slotNote.textContent = !sl.length ? 'No times left on the days shown. Ask on WhatsApp for the next opening.'
      : t === 'home' ? `A collection person reaches you around this time. Home collection adds ${rs(lab.homeFee || 0)}.`
      : t === 'lab' ? 'Walk in at this time. For fasting tests, come in the morning before eating.' : 'The time is a request: the front desk confirms the exact slot.';
    renderSum();
  }
  function cost() {
    const t = type();
    if (t === 'doctor') { const d = curDoc(); return { lines: d ? [[`Consultation, ${d.name}`, d.fee]] : [], total: d ? d.fee : 0 }; }
    const lines = pickedTests().map((x) => [x.name, x.price]);
    if (t === 'home') lines.push(['Home sample collection', lab.homeFee || 0]);
    return { lines, total: lines.reduce((s, l) => s + l[1], 0) };
  }
  function renderSum() {
    const { lines, total } = cost();
    sum.textContent = '';
    if (!lines.length) return;
    const head = el('p', 'sum-head');
    const w = week[bDay];
    head.append(el('span', null, `${w.long}${bSlot != null ? ', ' + t12(bSlot) : ''}`), el('strong', null, rs(total)));
    sum.appendChild(head);
    const ul = el('ul');
    lines.forEach(([n, p]) => { const li = el('li'); li.append(el('span', null, n), el('span', null, rs(p))); ul.appendChild(li); });
    sum.appendChild(ul);
  }
  function bookDoctor(id, dayIdx) {
    form.querySelector('input[name=type][value=doctor]').checked = true;
    docSel.value = id;
    bDay = dayIdx; bSlot = null;
    renderForm();
    document.getElementById('book').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    setTimeout(() => docSel.focus({ preventScroll: true }), reduce ? 0 : 600);
  }
  form.querySelectorAll('input[name=type]').forEach((r) => r.addEventListener('change', () => { bSlot = null; renderForm(); }));
  docSel.addEventListener('change', () => { bSlot = null; renderForm(); });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const t = type();
    const name = document.getElementById('b-name');
    const phone = document.getElementById('b-phone');
    const addrIn = document.getElementById('b-addr');
    const testsNote = document.getElementById('b-tests-note').value.trim();
    const note = document.getElementById('b-note').value.trim();
    const problems = [];
    let focus = null;
    const need = (ok, msg, f) => { if (!ok) { problems.push(msg); focus = focus || f; } };
    const mark = (inp, ok, msg) => {
      inp.setAttribute('aria-invalid', ok ? 'false' : 'true');
      const m = document.getElementById('m-' + inp.id);
      if (m) m.textContent = ok ? '' : msg;
    };
    need(t !== 'doctor' || curDoc(), 'a doctor', docSel);
    need(t === 'doctor' || pickedTests().length || testsNote, 'at least one test', document.getElementById('b-tests-note'));
    need(bSlot != null, 'a time', bSlots.querySelector('input'));
    need(name.value.trim(), 'the patient’s name', name);
    const pd = phone.value.replace(/\D/g, '');
    need(pd.length >= 10 && pd.length <= 13, 'a phone number like 0300 1234567', phone);
    need(t !== 'home' || addrIn.value.trim(), 'your home address', addrIn);
    mark(name, !!name.value.trim(), 'Add the patient’s name.');
    mark(phone, pd.length >= 10 && pd.length <= 13, 'Add a phone number, for example 0300 1234567.');
    mark(addrIn, t !== 'home' || !!addrIn.value.trim(), 'Add the house, street and area.');
    if (problems.length) {
      err.textContent = `Please add ${problems.join(', ')}, then send again.`;
      err.hidden = false;
      sent.hidden = true;
      if (focus) focus.focus();
      return;
    }
    err.hidden = true;
    const w = week[bDay];
    const { lines: cl, total } = cost();
    const what = t === 'doctor' ? 'an appointment' : t === 'home' ? 'a home sample collection' : 'lab tests at the clinic';
    const msg = [`Hello ${site.name}, I would like to book ${what}.`];
    if (t === 'doctor') msg.push(`Doctor: ${curDoc().name} (${curDoc().role})`);
    else {
      if (pickedTests().length) msg.push('Tests:', ...pickedTests().map((x) => `- ${x.name} (${rs(x.price)})`));
      if (testsNote) msg.push(`Other tests: ${testsNote}`);
    }
    msg.push(`Day: ${w.long}`, `Time: ${t12(bSlot)}`, `Patient: ${name.value.trim()}`, `Phone: ${phone.value.trim()}`);
    if (t === 'home') msg.push(`Address: ${addrIn.value.trim()}`);
    if (note) msg.push(`Note: ${note}`);
    if (cl.length) msg.push(`Estimated total: ${rs(total)}`);
    msg.push('Please confirm. Thank you.');
    window.open(wa(msg.join('\n')), '_blank', 'noopener');
    document.getElementById('b-again').href = wa(msg.join('\n'));
    sent.hidden = false;
  });
  ['b-name', 'b-phone', 'b-addr'].forEach((id) => document.getElementById(id).addEventListener('input', (e) => {
    if (e.target.getAttribute('aria-invalid') !== 'true') return;
    e.target.setAttribute('aria-invalid', 'false');
    document.getElementById('m-' + id).textContent = '';
  }));
  document.getElementById('b-phone').addEventListener('blur', (e) => {
    const d = e.target.value.replace(/\D/g, '');
    if (d && (d.length < 10 || d.length > 13)) {
      e.target.setAttribute('aria-invalid', 'true');
      document.getElementById('m-b-phone').textContent = 'Check the number: for example 0300 1234567.';
    }
  });

  // ---------- about and reviews ----------
  const ab = document.getElementById('about-list');
  if (ab) (site.about || []).forEach((tx) => { const li = el('li'); li.append(icon('check'), el('span', null, tx)); ab.appendChild(li); });

  const STAR = 'M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2 6.4 20.2l1.1-6.3L2.9 9.5l6.3-.9z';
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
  (site.reviews || []).forEach((r) => {
    const f = el('figure', 'review');
    const cap = el('figcaption');
    cap.append(el('strong', null, r.name), document.createTextNode('Sample review: replace with a real one'));
    f.append(stars(Math.max(1, Math.min(5, Number(r.rating) || 5))), el('blockquote', null, r.text), cap);
    rv.appendChild(f);
  });
  // Hero proof row: the average of the sample reviews.
  const ratings = (site.reviews || []).map((r) => Math.max(1, Math.min(5, Number(r.rating) || 5)));
  const proof = document.getElementById('proof');
  if (proof && ratings.length) {
    const avg = ratings.reduce((a, b) => a + b, 0) / ratings.length;
    const ps = document.getElementById('proof-stars');
    ps.appendChild(stars(Math.round(avg)));
    ps.setAttribute('aria-label', `Rated ${avg.toFixed(1)} out of 5`);
    ps.firstChild.removeAttribute('role'); ps.firstChild.removeAttribute('aria-label');
    document.getElementById('proof-score').textContent = avg.toFixed(1);
    document.getElementById('proof-count').textContent = `from ${ratings.length} sample reviews`;
  } else if (proof) proof.hidden = true;
  const step = (dir) => () => {
    const card = rv.querySelector('.review');
    if (card) rv.scrollBy({ left: dir * (card.offsetWidth + 16), behavior: reduce ? 'auto' : 'smooth' });
  };
  document.getElementById('rv-prev').onclick = step(-1);
  document.getElementById('rv-next').onclick = step(1);

  // ---------- sticky header and reveal on scroll ----------

  renderPicked();
  const bar = document.getElementById('bar');
  const hero = document.querySelector('.hero');
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => bar.classList.toggle('show', !e.isIntersecting), { rootMargin: '-80px 0px 0px 0px' }).observe(hero);
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.reveal').forEach((r, i) => {
      if (reduce) r.classList.add('in');
      else { r.style.transitionDelay = `${(i % 3) * 60}ms`; io.observe(r); }
    });
  } else {
    bar.classList.add('show');
    document.querySelectorAll('.reveal').forEach((r) => r.classList.add('in'));
  }
})();

// Background videos (config.js: videos.<key> = { sd, hd }). The photo in the same frame stays underneath as the
// poster, so a slow, failed or skipped video never leaves an empty frame. No video at all for reduced motion
// or data saver. Videos pause when off screen; the hero video starts at once, others when they come near.
(function () {
  var vids = (window.SITE && window.SITE.videos) || {};
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var save = navigator.connection && navigator.connection.saveData;
  document.querySelectorAll('video[data-video]').forEach(function (v) {
    var src = vids[v.dataset.video];
    if (!src || !(src.sd || src.hd) || reduce || save || !v.canPlayType('video/mp4')) { v.remove(); return; }
    var url = window.innerWidth < 768 ? (src.sd || src.hd) : (src.hd || src.sd);
    var img = v.parentElement.querySelector('img');
    if (img && (img.currentSrc || img.src)) v.poster = img.currentSrc || img.src;
    v.muted = true; v.defaultMuted = true; v.playsInline = true; v.loop = true;
    v.addEventListener('playing', function () { v.classList.add('on'); });
    v.addEventListener('error', function () { v.remove(); });
    var isHero = !!v.closest('.hero');
    var play = function () { var p = v.play(); if (p && p.catch) p.catch(function () {}); };
    if (isHero) v.src = url;
    if (!('IntersectionObserver' in window)) { if (!isHero) v.src = url; play(); return; }
    new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { if (!v.src) { v.preload = 'auto'; v.src = url; } play(); } else if (v.src) v.pause();
      });
    }, { rootMargin: isHero ? '0px' : '200px 0px' }).observe(v);
  });
})();

// Section videos (video-kit.js plays any <video data-vk>). config.js videos.sections.<data-key> wins over the
// URLs written in index.html; a key removed from config.js leaves only the photo (4 Dec 2026).
(function () {
  var secs = (window.SITE && window.SITE.videos && window.SITE.videos.sections) || null;
  if (!secs) return;
  document.querySelectorAll('video[data-vk][data-key]').forEach(function (v) {
    var c = secs[v.dataset.key];
    if (!c || !(c.sd || c.hd)) { v.remove(); return; }
    if (c.sd) v.dataset.sd = c.sd;
    if (c.hd) v.dataset.hd = c.hd;
  });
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
