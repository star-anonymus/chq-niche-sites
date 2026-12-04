// Applies config.js and the link (?name=&city=&phone=) to the page, then builds the academy sections.
(function () {
  document.documentElement.classList.add('js');
  const site = Object.assign({}, window.SITE);
  const q = new URLSearchParams(location.search);
  for (const key of ['name', 'city', 'phone']) {
    const v = (q.get(key) || '').trim().slice(0, 80);
    if (v) site[key] = v;
  }
  if ((q.get('phone') || '').trim()) {
    // A Pakistani number like 03001234567 becomes 923001234567 for WhatsApp.
    const d = site.phone.replace(/\D/g, '');
    site.whatsapp = d.startsWith('0') ? '92' + d.slice(1) : (d.length === 10 && d.startsWith('3')) ? '92' + d : d;
  }

  document.title = `${site.name}, ${site.city}`;
  document.querySelectorAll('[data-field]').forEach((n) => {
    const v = site[n.dataset.field];
    if (v != null) n.textContent = v; // textContent: link values can never inject HTML
  });
  if ((q.get('name') || '').trim()) { // the demo email is not theirs
    const e = document.getElementById('emailLine');
    if (e) e.hidden = true;
  }

  const wa = (text) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
  const openWa = (text) => window.open(wa(text), '_blank', 'noopener');
  document.querySelectorAll('[data-link]').forEach((a) => {
    const kind = a.dataset.link;
    if (kind === 'whatsapp') a.href = wa(`Hello ${site.name}, I found you on your website and want to ask about admission.`);
    if (kind === 'call') a.href = `tel:${site.phone.replace(/[^\d+]/g, '')}`;
    if (kind === 'email') a.href = `mailto:${site.email}`;
  });
  const map = document.getElementById('mapLink');
  if (map) map.href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(`${site.name} ${site.address || site.city}`);

  const root = document.documentElement.style;
  if (site.colors) {
    root.setProperty('--primary', site.colors.primary);
    root.setProperty('--dark', site.colors.dark);
    root.setProperty('--light', site.colors.light);
  }

  // Helpers: text is always set with textContent.
  const $ = (id) => document.getElementById(id);
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  const NS = 'http://www.w3.org/2000/svg';
  const icon = (name, cls) => {
    const s = document.createElementNS(NS, 'svg'); s.setAttribute('class', cls || 'ic'); s.setAttribute('aria-hidden', 'true');
    const u = document.createElementNS(NS, 'use'); u.setAttribute('href', '#i-' + name); s.appendChild(u); return s;
  };
  const money = (n) => 'Rs ' + Number(n).toLocaleString('en-US');
  const photos = site.photos || {};
  const img = (base, w) => `${base}?w=${w}&q=70&auto=format&fit=crop`;
  const srcset = (base) => [600, 1000, 1600].map((w) => `${img(base, w)} ${w}w`).join(', ');
  function setPhoto(node, base, sizes) {
    if (!base) return;
    node.src = img(base, 1000);
    node.srcset = srcset(base);
    node.sizes = sizes || '100vw';
  }
  // Hero: the HTML already loads the default photo early; swap only if config.js names another one.
  const hero = $('heroImg');
  if (hero && photos.hero && !hero.currentSrc.startsWith(photos.hero) && !hero.src.startsWith(photos.hero)) setPhoto(hero, photos.hero, '(min-width: 960px) 56vw, 100vw');
  document.querySelectorAll('img[data-photo]:not(#heroImg)').forEach((n) => setPhoto(n, photos[n.dataset.photo], n.closest('.teach-photo') ? '(min-width: 960px) 40vw, 100vw' : '100vw'));
  // Blur-up: photos fade in over their tinted placeholder once loaded.
  const trackLoad = (n) => {
    if (n.complete && n.naturalWidth) n.classList.add('is-loaded');
    else { n.addEventListener('load', () => n.classList.add('is-loaded'), { once: true }); n.addEventListener('error', () => n.classList.add('is-failed'), { once: true }); }
  };
  document.querySelectorAll('img').forEach(trackLoad);

  // Background videos (Pexels clips from config.js). None for reduced motion or data saver; a failed
  // video leaves the photo showing. A clip loads when its section reaches the screen and pauses when it leaves.
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const saveData = !!(navigator.connection && navigator.connection.saveData);
  function mountVideo(v, clip, posterImg) {
    if (!v) return;
    if (!clip || !(clip.sd || clip.hd) || reduce || saveData) { v.remove(); return; }
    const src = matchMedia('(max-width: 767px)').matches ? (clip.sd || clip.hd) : (clip.hd || clip.sd);
    if (posterImg) v.poster = posterImg.currentSrc || posterImg.src;
    v.muted = true; v.defaultMuted = true;
    v.addEventListener('playing', () => v.classList.add('on'));
    v.addEventListener('error', () => v.remove());
    const play = () => { if (!v.src) v.src = src; const p = v.play(); if (p && p.catch) p.catch(() => {}); };
    if ('IntersectionObserver' in window) new IntersectionObserver(([e]) => { if (e.isIntersecting) play(); else if (v.src) v.pause(); }, { threshold: 0 }).observe(v.parentNode);
    else play();
  }
  const vids = site.videos || {};
  mountVideo($('heroVideo'), vids.hero, hero);
  mountVideo($('teacherVideo'), vids.teacher, $('teacherImg'));
  // Section videos (config.js videos.sections): video-kit.js loads each one when it nears the screen.
  // The photo next to it is the poster; no clip, reduced motion or data saver leaves the photo alone.
  const secClips = vids.sections || {};
  document.querySelectorAll('video[data-vk][data-clip]').forEach((v) => {
    const clip = secClips[v.dataset.clip];
    if (!clip || !(clip.sd || clip.hd) || reduce || saveData) { v.remove(); return; }
    v.dataset.sd = clip.sd || clip.hd;
    v.dataset.hd = clip.hd || clip.sd;
    const photo = v.parentNode.querySelector('img');
    if (photo) v.dataset.poster = photo.currentSrc || photo.src;
  });

  // Time helpers for the timetable ("9:00 to 10:00 am", "11:00 am to 12:00 pm").
  const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  function toMin(t, mer) {
    const m = t.trim().match(/(\d{1,2}):(\d{2})\s*(am|pm)?/i);
    if (!m) return null;
    let h = +m[1] % 12; const ap = (m[3] || mer || '').toLowerCase();
    if (ap === 'pm') h += 12;
    return h * 60 + +m[2];
  }
  function range(str) {
    const [a, b = ''] = str.split(/\s+to\s+/i);
    const endMer = (b.match(/am|pm/i) || [''])[0];
    let s = toMin(a, endMer); const e = toMin(b, endMer);
    if (s != null && e != null && s > e && !/am|pm/i.test(a)) s -= 12 * 60; // "11:00 to 12:00 pm"
    return { s, e, a: a.trim() + (/am|pm/i.test(a) ? '' : ' ' + endMer), b: b.trim() };
  }
  const now = new Date();
  const todayName = DAYS[now.getDay()];
  const nowMin = now.getHours() * 60 + now.getMinutes();
  const tt = site.timetable || {};

  // Trust strip: open today + config items
  const trust = $('trust');
  if (trust) {
    const items = [];
    const rated = (site.reviews || []).map((r) => Math.max(1, Math.min(5, r.stars || 5)));
    if (rated.length) {
      const li = el('li', 'trust-rate'); li.appendChild(icon('star'));
      li.appendChild(el('b', '', (rated.reduce((a, b) => a + b, 0) / rated.length).toFixed(1)));
      li.appendChild(document.createTextNode(` from ${rated.length} sample parent reviews`));
      trust.appendChild(li);
    }
    const ow = (site.openWeek || [])[now.getDay()];
    if (ow) items.push(nowMin < ow[1] * 60 ? `Open today till ${ow[1] > 12 ? ow[1] - 12 : ow[1]}:00 ${ow[1] >= 12 ? 'pm' : 'am'}` : 'Closed for today, open tomorrow');
    else if (site.openWeek) items.push(`Closed today (${todayName})`);
    (site.trust || []).forEach((t) => items.push(t));
    items.forEach((t, i) => { const li = el('li', i === 0 && site.openWeek ? 'trust-open' : ''); li.appendChild(icon(i === 0 && site.openWeek ? 'clock' : 'check')); li.appendChild(document.createTextNode(t)); trust.appendChild(li); });
  }

  // Hero "next class" card from the timetable
  (function nextClass() {
    const card = $('nextCard'); if (!card) return;
    const rows = (tt[todayName] || []).map((r) => ({ r, t: range(r[0]) }));
    let label = '', pick = null;
    const live = rows.find((x) => x.t.s <= nowMin && nowMin < x.t.e);
    const next = rows.find((x) => x.t.s > nowMin);
    if (live) { label = 'Class on right now'; pick = live; }
    else if (next) { label = 'Next class today'; pick = next; }
    else {
      for (let i = 1; i <= 7 && !pick; i++) {
        const dn = DAYS[(now.getDay() + i) % 7];
        if (tt[dn] && tt[dn].length) { pick = { r: tt[dn][0], t: range(tt[dn][0][0]) }; label = `Next class on ${dn}`; }
      }
    }
    if (!pick) return;
    $('nextLabel').textContent = label;
    $('nextTitle').textContent = `${pick.r[1]}: ${pick.r[2]}`;
    $('nextTime').textContent = `${pick.r[0]}, ${pick.r[3]}`;
    card.hidden = false;
  })();

  // Feature 1: programs as course cards with a level filter
  const list = $('programList'), filters = $('filters'), demoSel = $('demoProgram');
  function bookDemo(name) {
    if (demoSel) demoSel.value = name;
    const box = $('demo');
    box.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' });
    setTimeout(() => demoSel.focus({ preventScroll: true }), 450);
  }
  function showPrograms(level) {
    list.replaceChildren();
    site.programs.filter((p) => level === 'All' || p.level === level).forEach((p, i) => {
      const c = el('article', 'course');
      c.style.animationDelay = (i * 60) + 'ms';
      const media = el('div', 'course-media');
      const im = document.createElement('img');
      im.alt = ''; im.width = 600; im.height = 375; im.loading = 'lazy'; im.decoding = 'async';
      if (photos[p.photo]) { im.src = img(photos[p.photo], 600); im.srcset = `${img(photos[p.photo], 600)} 600w, ${img(photos[p.photo], 1000)} 1000w`; im.sizes = '(min-width: 960px) 380px, (min-width: 760px) 50vw, 84vw'; }
      media.appendChild(im); trackLoad(im);
      media.appendChild(el('span', 'lvl', p.level));
      const bt = el('div', 'batches');
      p.batches.forEach((b) => { const s = el('span'); s.appendChild(icon(/morning/i.test(b) ? 'sun' : 'moon')); s.appendChild(document.createTextNode(b)); bt.appendChild(s); });
      media.appendChild(bt);
      c.appendChild(media);
      const body = el('div', 'course-body');
      body.appendChild(el('h3', '', p.name));
      const subs = el('ul', 'subs'); subs.setAttribute('aria-label', 'Subjects');
      p.subjects.forEach((s) => subs.appendChild(el('li', '', s)));
      body.appendChild(subs);
      const fee = el('p', 'fee-row'); fee.appendChild(el('span', 'fee', money(p.fee))); fee.appendChild(el('small', '', 'per month'));
      body.appendChild(fee);
      const acts = el('div', 'course-acts');
      const a = el('a', 'btn btn-navy'); a.appendChild(icon('wa')); a.appendChild(document.createTextNode('Ask about it'));
      a.href = wa(`Hello ${site.name}, I want details about ${p.name} (${money(p.fee)} per month).`);
      a.target = '_blank'; a.rel = 'noopener';
      const d = el('button', 'link-btn', 'Free demo'); d.type = 'button';
      d.setAttribute('aria-label', `Book a free demo class for ${p.name}`);
      d.addEventListener('click', () => bookDemo(p.name));
      acts.appendChild(a); acts.appendChild(d);
      body.appendChild(acts);
      c.appendChild(body);
      list.appendChild(c);
    });
    list.scrollLeft = 0;
  }
  ['All'].concat(site.levels).forEach((lv, i) => {
    const b = el('button', '', lv === 'All' ? 'All programs' : lv); b.type = 'button';
    b.setAttribute('aria-pressed', i === 0 ? 'true' : 'false');
    b.addEventListener('click', () => {
      filters.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', x === b ? 'true' : 'false'));
      if (document.startViewTransition && !reduce) { list.classList.add('no-anim'); document.startViewTransition(() => showPrograms(lv)); }
      else { list.classList.remove('no-anim'); showPrograms(lv); }
    });
    filters.appendChild(b);
  });
  showPrograms('All');

  // Feature 3: weekly timetable as an app (day strip, live and next badges, sit in free)
  const tabs = $('dayTabs'), panel = $('dayPanel');
  const days = Object.keys(tt);
  const badge = $('todayBadge');
  if (badge) badge.textContent = tt[todayName] ? `Today is ${todayName}` : `${todayName}: closed`;
  function showDay(day, focus) {
    tabs.querySelectorAll('.day').forEach((x) => {
      const on = x.dataset.day === day;
      x.setAttribute('aria-selected', on ? 'true' : 'false'); x.tabIndex = on ? 0 : -1;
      if (on && focus) x.focus();
    });
    panel.replaceChildren();
    panel.setAttribute('aria-label', day + ' classes');
    const isToday = day === todayName;
    let nextMarked = false;
    tt[day].forEach(([time, cls, subj, teacher]) => {
      const t = range(time);
      const r = el('div', 'slot');
      const tm = el('div', 'slot-time', t.a); tm.appendChild(el('small', '', 'to ' + t.b)); r.appendChild(tm);
      const c = el('div', 'slot-card');
      c.style.setProperty('--sub', subjectColor(subj + ' ' + cls));
      const top = el('div', 'slot-sub'); top.appendChild(el('b', '', subj));
      if (isToday && t.s != null) {
        let st = null;
        if (t.e <= nowMin) { st = el('span', 'state', 'Done'); r.classList.add('done'); }
        else if (t.s <= nowMin) st = el('span', 'state live', 'Live now');
        else if (!nextMarked) { st = el('span', 'state next', 'Up next'); nextMarked = true; }
        if (st) top.appendChild(st);
      }
      c.appendChild(top);
      c.appendChild(el('span', 'slot-meta', `${cls} with ${teacher}`));
      if (!/test|meeting|all classes/i.test(cls + ' ' + subj)) {
        const f = el('div', 'slot-foot');
        const s = el('button', 'sit'); s.type = 'button'; s.appendChild(icon('seat')); s.appendChild(document.createTextNode('Sit in free'));
        s.setAttribute('aria-label', `Sit in free: ${cls} ${subj}, ${day} ${time}`);
        s.addEventListener('click', () => openWa(`Hello ${site.name}, I would like to sit in a free demo class: ${cls} (${subj}) on ${day}, ${time}. Please confirm a seat.`));
        f.appendChild(s); c.appendChild(f);
      }
      r.appendChild(c);
      panel.appendChild(r);
    });
    panel.classList.remove('swap'); void panel.offsetWidth; panel.classList.add('swap');
  }
  function subjectColor(s) {
    const m = [[/biolog|mdcat/i, '#2f9e63'], [/chem/i, '#13a3a3'], [/physic/i, '#3b6fd8'], [/math|ecat/i, '#e08a00'], [/english|speak|grammar/i, '#d04a72'], [/comput|office/i, '#7a55d6']];
    const hit = m.find(([re]) => re.test(s)); return hit ? hit[1] : '#8b93a7';
  }
  days.forEach((d, i) => {
    const b = el('button', 'day'); b.type = 'button'; b.dataset.day = d;
    b.setAttribute('role', 'tab'); b.setAttribute('aria-label', d);
    b.appendChild(document.createTextNode(d.slice(0, 3))); b.appendChild(el('i'));
    if (d === todayName) b.classList.add('is-today');
    b.addEventListener('click', () => { if (document.startViewTransition && !reduce) document.startViewTransition(() => showDay(d)); else showDay(d); });
    b.addEventListener('keydown', (e) => {
      const k = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (k) { e.preventDefault(); showDay(days[(i + k + days.length) % days.length], true); }
    });
    tabs.appendChild(b);
  });
  showDay(tt[todayName] ? todayName : days[0]);

  // Free demo class selector
  site.programs.forEach((p) => { const o = el('option', '', p.name); o.value = p.name; demoSel.appendChild(o); });
  $('demoBtn').addEventListener('click', () => openWa(`Hello ${site.name}, I would like to book a free demo class for: ${demoSel.value}. Please tell me the available time.`));

  // Teachers, facilities, results, reviews
  site.teachers.forEach((t) => {
    const li = el('li', 'teacher');
    const parts = t.name.split(' ');
    li.appendChild(el('span', 'mono', parts[parts.length - 1].charAt(0)));
    const d = el('div'); d.appendChild(el('b', '', t.name)); d.appendChild(el('span', '', t.note)); li.appendChild(d);
    li.appendChild(el('span', 'subject-tag', t.role));
    $('teacherList').appendChild(li);
  });
  site.facilities.forEach((f) => {
    const li = el('li', 'facility reveal');
    const ic = el('span', 'fac-ic'); ic.appendChild(icon(f.icon || 'check', '')); li.appendChild(ic);
    const d = el('div'); d.appendChild(el('h3', '', f.title)); d.appendChild(el('p', '', f.text)); li.appendChild(d);
    $('facilityList').appendChild(li);
  });
  site.results.forEach((r) => { const li = el('li'); li.appendChild(icon('check')); li.appendChild(el('span', '', r)); $('resultList').appendChild(li); });
  const revList = $('reviewList');
  site.reviews.forEach((r) => {
    const c = el('article', 'review');
    const st = el('div', 'stars'); const n = Math.max(0, Math.min(5, r.stars || 5));
    st.setAttribute('role', 'img'); st.setAttribute('aria-label', `${n} out of 5 stars`);
    for (let i = 0; i < 5; i++) st.appendChild(icon('star', i < n ? '' : 'off'));
    c.appendChild(st);
    c.appendChild(el('q', '', r.text));
    c.appendChild(el('p', 'who', r.who));
    c.appendChild(el('p', 'flag', 'Sample review: replace with a real one'));
    revList.appendChild(c);
  });
  const step = () => (revList.firstElementChild ? revList.firstElementChild.getBoundingClientRect().width + 16 : 300);
  $('revPrev').addEventListener('click', () => revList.scrollBy({ left: -step() }));
  $('revNext').addEventListener('click', () => revList.scrollBy({ left: step() }));

  // Opening hours, with today's row marked
  const hours = $('hours');
  if (hours) {
    const di = DAYS.indexOf(todayName);
    site.hours.forEach(([d, t]) => {
      const li = el('li'); li.appendChild(el('span', '', d)); li.appendChild(el('span', '', t));
      const m = d.match(/(\w+day)\s+to\s+(\w+day)/i);
      const hit = m ? (() => { const a = DAYS.indexOf(m[1]), b = DAYS.indexOf(m[2]); return a > -1 && b > -1 && di >= a && di <= b; })() : d.toLowerCase() === todayName.toLowerCase();
      if (hit) li.classList.add('today');
      hours.appendChild(li);
    });
  }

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
  function flag(input, msg) {
    const wrap = input.closest('label');
    let m = wrap.querySelector('.fld-err');
    if (!msg) { if (m) m.remove(); input.removeAttribute('aria-invalid'); return; }
    if (!m) { m = el('span', 'fld-err'); m.id = input.name + 'Msg'; wrap.appendChild(m); }
    m.textContent = msg;
    input.setAttribute('aria-invalid', 'true');
    input.setAttribute('aria-describedby', m.id);
  }
  $('admForm').addEventListener('input', (e) => { if (e.target.getAttribute('aria-invalid')) flag(e.target, ''); });
  $('admForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = e.target, v = (n) => f.elements[n].value.trim();
    const nameOk = v('student').length > 1;
    const phoneOk = v('parent').replace(/\D/g, '').length >= 10;
    flag(f.elements.student, nameOk ? '' : 'Write the student\'s name.');
    flag(f.elements.parent, phoneOk ? '' : (v('parent') ? 'Check the number: it needs at least 10 digits, like 0300 1234567.' : 'Add a parent phone number so we can reply.'));
    if (!nameOk || !phoneOk) { (nameOk ? f.elements.parent : f.elements.student).focus(); $('formNote').textContent = ''; return; }
    const subs = [...f.querySelectorAll('input[name=subject]:checked')].map((i) => i.value);
    const msg = `Admission inquiry for ${site.name}\nStudent name: ${v('student')}\nClass / program: ${v('level')}\nSubjects: ${subs.length ? subs.join(', ') : 'Not selected'}\nParent phone: ${v('parent')}\nPreferred batch: ${v('batch')}`;
    openWa(msg);
    $('formNote').textContent = 'WhatsApp opened with your inquiry. Press send there to reach the academy.';
    let box = f.querySelector('.sent');
    if (!box) {
      box = el('div', 'sent'); box.setAttribute('role', 'status');
      const ic = el('span', 'sent-ic'); ic.appendChild(icon('check'));
      const back = el('button', 'btn btn-navy btn-sm', 'Edit the inquiry'); back.type = 'button';
      back.addEventListener('click', () => { box.hidden = true; f.elements.student.focus(); });
      box.append(ic, el('b', '', 'WhatsApp opened with your inquiry'), el('p'), back);
      f.appendChild(box);
    }
    box.querySelector('p').textContent = `Press send in WhatsApp to reach ${site.name}. We reply with the batch, timing and fee for ${v('student')}.`;
    box.hidden = false;
    box.querySelector('button').focus({ preventScroll: true });
    box.querySelector('.sent-ic').scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' });
  });

  // At a glance: numbers from config.js, counted up once when they come into view
  const glance = $('glance');
  if (glance) {
    const rated = (site.reviews || []).map((r) => Math.max(1, Math.min(5, r.stars || 5)));
    const fees = site.programs.map((p) => p.fee).filter(Boolean);
    const tiles = [
      { n: site.programs.length, t: 'Programs, from Matric to entry tests', ic: 'cap', cls: 'g-main' },
      { n: site.teachers.length, t: 'Subject teachers', ic: 'group' },
      fees.length ? { n: Math.min(...fees), pre: 'Rs ', t: 'Lowest monthly fee', ic: 'notes' } : null,
      rated.length ? { n: rated.reduce((a, b) => a + b, 0) / rated.length, dec: 1, suf: ' / 5', t: 'Average of sample parent reviews', ic: 'star' } : null,
    ].filter(Boolean);
    const fmt = (x, v) => (x.pre || '') + (x.dec ? v.toFixed(x.dec) : Math.round(v).toLocaleString('en-US')) + (x.suf || '');
    tiles.forEach((x) => {
      const d = el('div', 'g-tile' + (x.cls ? ' ' + x.cls : ''));
      const ic = el('span', 'g-ic'); ic.appendChild(icon(x.ic, x.ic === 'star' ? 'ic g-star' : 'ic'));
      const num = el('p', 'g-num', fmt(x, x.n)); num._x = x;
      d.append(ic, num, el('p', 'g-label', x.t));
      glance.appendChild(d);
    });
    if (!reduce && 'IntersectionObserver' in window) {
      const co = new IntersectionObserver((es) => es.forEach((en) => {
        if (!en.isIntersecting) return;
        co.disconnect();
        glance.querySelectorAll('.g-num').forEach((node) => {
          const x = node._x, t0 = performance.now();
          const tick = (t) => { const k = Math.min(1, (t - t0) / 900); node.textContent = fmt(x, x.n * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(tick); };
          requestAnimationFrame(tick);
        });
      }), { threshold: 0.4 });
      co.observe(glance);
    }
  }

  // Sticky header and floating WhatsApp appear after the hero; the button hides over the form and footer.
  const bar = $('bar'), fl = $('waFloat');
  if ('IntersectionObserver' in window) {
    let pastHero = false; const covering = new Set();
    const dock = $('dock');
    const sync = () => { bar.classList.toggle('show', pastHero); fl.classList.toggle('show', pastHero && covering.size === 0); if (dock) dock.classList.toggle('show', pastHero); };
    new IntersectionObserver(([en]) => { pastHero = !en.isIntersecting; sync(); }, { rootMargin: '-80px 0px 0px 0px' }).observe(document.querySelector('.hero'));
    const io = new IntersectionObserver((ens) => { ens.forEach((en) => (en.isIntersecting ? covering.add(en.target) : covering.delete(en.target))); sync(); });
    ['admForm', 'demo'].forEach((id) => io.observe($(id)));
    io.observe(document.querySelector('.foot'));
    document.querySelectorAll('#contact .actions').forEach((n) => io.observe(n));

    // Reveal on scroll
    const rv = new IntersectionObserver((ens) => ens.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); rv.unobserve(en.target); } }), { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.reveal').forEach((n) => rv.observe(n));
  } else {
    bar.classList.add('show'); fl.classList.add('show'); if ($('dock')) $('dock').classList.add('show');
    document.querySelectorAll('.reveal').forEach((n) => n.classList.add('in'));
  }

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
