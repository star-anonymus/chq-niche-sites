// Applies config.js and the link (?name=&city=&phone=) to the page, then builds the niche sections.
// data-field="name|tagline|city|address|phone|email|kind" fills text; data-link="whatsapp|call|email" sets links;
// data-photo="hero|reception|..." takes its photo from SITE.photos.
(function () {
  document.documentElement.classList.add('js');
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
  // The sample street address belongs to the demo city: with another city, show only the city.
  if (fromLink.city && !site.address.toLowerCase().includes(site.city.toLowerCase())) site.address = site.city;

  document.title = `${site.name} | ${site.city}`;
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

  const root = document.documentElement.style;
  if (site.colors) {
    if (site.colors.primary) root.setProperty('--teal', site.colors.primary);
    if (site.colors.dark) root.setProperty('--ink', site.colors.dark);
    if (site.colors.mint) root.setProperty('--mint', site.colors.mint);
  }

  // Photos: responsive Unsplash URLs (or any URL the clinic puts in config.js).
  const photos = site.photos || {};
  const sized = (url, w) => (/images\.unsplash\.com/.test(url) ? `${url}?w=${w}&q=70&auto=format&fit=crop` : url);
  document.querySelectorAll('img[data-photo]').forEach((img) => {
    const url = photos[img.dataset.photo];
    if (!url) { img.parentElement.hidden = true; return; }
    if (/images\.unsplash\.com/.test(url)) {
      img.srcset = [600, 1000, 1600].map((w) => `${sized(url, w)} ${w}w`).join(', ');
      img.sizes = img.dataset.sizes || '100vw';
    }
    img.src = sized(url, 1000);
  });

  const el = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  };
  const NS = 'http://www.w3.org/2000/svg';
  const icon = (id) => {
    const s = document.createElementNS(NS, 'svg');
    s.setAttribute('class', 'ico'); s.setAttribute('aria-hidden', 'true');
    const u = document.createElementNS(NS, 'use');
    u.setAttribute('href', '#i-' + id);
    s.appendChild(u);
    return s;
  };
  const rs = (n) => 'Rs ' + Number(n).toLocaleString('en-US');
  const fill = (id, items, build) => {
    const box = document.getElementById(id);
    if (!box) return null;
    box.textContent = '';
    (items || []).forEach((it, i) => box.appendChild(build(it, i)));
    return box;
  };

  // Dates and times used by the hero card, the hours table and the booking form.
  const names = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const closed = site.closedDays || [];
  const now = new Date();
  const toMin = (t) => {
    const m = /(\d+):(\d+)\s*(am|pm)/i.exec(t || '');
    if (!m) return 0;
    return ((+m[1] % 12) + (m[3].toLowerCase() === 'pm' ? 12 : 0)) * 60 + +m[2];
  };
  const nowMin = now.getHours() * 60 + now.getMinutes();
  const allTimes = (site.slots || []).flatMap((g) => g.times);
  const days = [];
  for (let n = 0; n < 8; n++) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + n);
    const shut = closed.includes(d.getDay());
    const open = shut ? [] : allTimes.filter((t) => n > 0 || toMin(t) > nowMin + 30);
    days.push({
      n, d, shut, open,
      short: n === 0 ? 'Today' : n === 1 ? 'Tmrw' : names[d.getDay()].slice(0, 3),
      long: n === 0 ? 'Today' : n === 1 ? 'Tomorrow' : names[d.getDay()],
      value: `${names[d.getDay()]} ${d.getDate()} ${months[d.getMonth()]}`,
    });
  }
  const firstOpen = days.find((x) => x.open.length);

  // Hero: trust strip and the earliest time a patient can request.
  const trust = [];
  if (closed.includes(now.getDay())) trust.push('Closed today');
  else if (site.closingTime && nowMin < toMin(site.closingTime)) trust.push(`Open today till ${site.closingTime}`);
  fill('trust', trust.concat(site.trust || []), (t, i) => {
    const li = el('li');
    li.appendChild(icon(i === 0 && trust.length ? 'clock' : 'check'));
    li.appendChild(el('span', null, t));
    return li;
  });
  const ns = document.getElementById('nextslot');
  if (ns && firstOpen) ns.textContent = `${firstOpen.long}, ${firstOpen.open[0]}`;
  else if (ns) ns.parentElement.parentElement.hidden = true;

  // Opening hours, with today's row marked.
  const hours = document.getElementById('hours');
  if (hours) {
    const todayName = names[now.getDay()].toLowerCase();
    fill('hours', site.hours, ([d, t]) => {
      const tr = el('tr');
      const th = el('th', null, d); th.scope = 'row';
      tr.appendChild(th); tr.appendChild(el('td', null, t));
      const dl = d.toLowerCase();
      const isToday = dl.includes(todayName) || (/monday to saturday/.test(dl) && now.getDay() >= 1 && now.getDay() <= 6);
      if (isToday) tr.className = 'today';
      return tr;
    });
  }

  // Clinic notes.
  const noteIcons = ['shield', 'tooth', 'user'];
  fill('notes', site.clinicNotes, ([h, p], i) => {
    const li = el('li');
    const ic = el('span', 'n-ico'); ic.appendChild(icon(noteIcons[i % 3]));
    const b = el('div');
    b.appendChild(el('h3', null, h)); b.appendChild(el('p', null, p));
    li.appendChild(ic); li.appendChild(b);
    return li;
  });

  // Feature 1: treatments with "starting from" prices, each with a shortcut into booking.
  const bookBtn = (label, onClick) => {
    const b = el('button', 't-book'); b.type = 'button';
    b.appendChild(el('span', null, label)); b.appendChild(icon('arrow'));
    b.addEventListener('click', onClick);
    return b;
  };
  const goBook = () => document.getElementById('book').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  fill('tlist', site.treatments, (t) => {
    const li = el('li', 't-row');
    const ic = el('span', 't-ico'); ic.appendChild(icon('tooth'));
    const body = el('div', 't-body');
    const top = el('div', 't-top');
    top.appendChild(el('h3', null, t.name));
    const pr = el('p', 't-price'); pr.style.margin = '0';
    pr.appendChild(el('small', null, 'from')); pr.appendChild(document.createTextNode(rs(t.from)));
    top.appendChild(pr);
    body.appendChild(top);
    body.appendChild(el('p', null, t.text));
    const meta = el('div', 't-meta');
    if (t.time) { const tm = el('span', 't-time'); tm.appendChild(icon('clock')); tm.appendChild(el('span', null, t.time)); meta.appendChild(tm); }
    meta.appendChild(bookBtn('Book this', () => { pick('treat', t.name); goBook(); }));
    body.appendChild(meta);
    li.appendChild(ic); li.appendChild(body);
    return li;
  });
  const tn = document.getElementById('tnote');
  if (tn) tn.textContent = site.treatmentNote || '';

  // Feature 2: the booking flow. Day chips, time chips and a live summary card.
  const form = document.getElementById('bookform');
  const chip = (group, value, label, checked, disabled) => {
    const l = el('label', 'chip');
    const i = document.createElement('input');
    i.type = 'radio'; i.name = group; i.value = value; i.checked = !!checked; i.disabled = !!disabled;
    l.appendChild(i); l.appendChild(el('span', null, label));
    return l;
  };
  const pick = (group, value) => {
    const i = form && [...form.querySelectorAll(`input[name="${group}"]`)].find((x) => x.value === value);
    if (i && !i.disabled) { i.checked = true; i.dispatchEvent(new Event('change', { bubbles: true })); }
  };
  if (form) {
    const treatBox = document.getElementById('f-treat');
    treatBox.appendChild(chip('treat', 'Not sure: need a checkup', 'Not sure yet', true));
    site.treatments.forEach((t) => treatBox.appendChild(chip('treat', t.name, t.name)));

    const dayBox = document.getElementById('f-days');
    days.forEach((x) => {
      const l = el('label', 'day');
      const i = document.createElement('input');
      i.type = 'radio'; i.name = 'day'; i.value = x.value; i.disabled = !x.open.length; i.checked = x === firstOpen;
      i.dataset.n = x.n;
      const s = el('span');
      s.appendChild(el('small', null, x.short));
      s.appendChild(el('b', null, String(x.d.getDate())));
      s.appendChild(el('small', null, x.shut ? 'Closed' : x.open.length ? months[x.d.getMonth()] : 'Full'));
      s.setAttribute('aria-label', `${x.long} ${x.d.getDate()} ${months[x.d.getMonth()]}${x.shut ? ', closed' : ''}`);
      l.appendChild(i); l.appendChild(s);
      dayBox.appendChild(l);
    });

    const slotBox = document.getElementById('f-slots');
    const drawSlots = () => {
      const di = form.querySelector('input[name="day"]:checked');
      const day = di ? days[+di.dataset.n] : null;
      const prev = (form.querySelector('input[name="slot"]:checked') || {}).value;
      slotBox.textContent = '';
      if (!day) { slotBox.appendChild(el('p', 'slot-none', 'Choose a day first.')); return; }
      let any = false;
      (site.slots || []).forEach((g) => {
        const grp = el('div', 'slot-group');
        const lab = el('p', 'slot-label'); lab.appendChild(icon('clock')); lab.appendChild(el('span', null, g.label));
        const box = el('div', 'chips');
        g.times.forEach((t) => {
          const ok = day.open.includes(t);
          box.appendChild(chip('slot', t, t, ok && (t === prev || (!any && prev == null)), !ok));
          if (ok && !any && prev == null) any = true;
        });
        grp.appendChild(lab); grp.appendChild(box);
        slotBox.appendChild(grp);
      });
      if (!form.querySelector('input[name="slot"]:checked')) {
        const f = form.querySelector('input[name="slot"]:not(:disabled)');
        if (f) f.checked = true;
      }
    };

    const docBox = document.getElementById('f-doc');
    docBox.appendChild(chip('doctor', 'Any available doctor', 'Any doctor', true));
    (site.doctors || []).forEach((d) => docBox.appendChild(chip('doctor', d.name, d.name)));

    const out = (id, v, empty) => {
      const dd = document.getElementById(id);
      const text = v || empty;
      if (dd.textContent !== text) {
        dd.textContent = text;
        dd.classList.toggle('empty', !v);
        dd.classList.remove('pop'); void dd.offsetWidth; dd.classList.add('pop');
      }
    };
    const summary = () => {
      const fd = new FormData(form);
      const treat = fd.get('treat');
      const di = form.querySelector('input[name="day"]:checked');
      out('s-treat', treat === 'Not sure: need a checkup' ? 'Checkup first' : treat, 'Not chosen');
      out('s-day', di ? days[+di.dataset.n].long + ', ' + di.value.split(' ').slice(1).join(' ') : '', 'Not chosen');
      out('s-time', fd.get('slot'), 'Not chosen');
      out('s-name', String(fd.get('Name') || '').trim(), 'Add your name');
      const t = site.treatments.find((x) => x.name === treat) || site.treatments[0];
      const p = document.getElementById('s-price');
      p.textContent = t ? `${t.name} starts from ${rs(t.from)}. The exact price is explained before treatment.` : '';
    };
    form.addEventListener('change', (e) => { if (e.target.name === 'day') drawSlots(); summary(); });
    form.addEventListener('input', summary);
    drawSlots(); summary();

    const err = document.getElementById('f-err');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const name = String(fd.get('Name') || '').trim();
      const phone = String(fd.get('Phone') || '').trim();
      const digits = phone.replace(/\D/g, '');
      let msg = '', field = null;
      if (!fd.get('day')) msg = 'Choose a day in step 2.';
      else if (!fd.get('slot')) msg = 'Choose a time in step 3.';
      else if (!name) { msg = 'Add the patient name in step 4.'; field = 'f-name'; }
      else if (digits.length < 10 || digits.length > 13) { msg = 'Add a phone number in step 4, for example 0300 1234567.'; field = 'f-phone'; }
      err.hidden = !msg; err.textContent = msg;
      if (msg) { if (field) document.getElementById(field).focus(); return; }
      const text = [
        `Hello ${site.name}, I would like to request an appointment.`,
        `Treatment: ${fd.get('treat')}`,
        `Preferred day: ${fd.get('day')}`,
        `Preferred time: ${fd.get('slot')}`,
        `Doctor: ${fd.get('doctor')}`,
        `Patient name: ${name}`,
        `Phone: ${phone}`,
        `First visit: ${fd.get('first')}`,
        'Please confirm the time.',
      ].join('\n');
      window.open(wa(text), '_blank', 'noopener');
    });
  }
  const go = document.getElementById('nextslot-go');
  if (go) go.addEventListener('click', () => { if (firstOpen) { pick('day', firstOpen.value); pick('slot', firstOpen.open[0]); } });

  // Feature 3: doctors and the questions accordion.
  fill('dlist', site.doctors, (d) => {
    const c = el('article', 'doc reveal');
    const initials = d.name.replace(/^Dr\.?\s*/i, '').split(/\s+/).map((w) => w[0]).slice(0, 2).join('').toUpperCase();
    const av = el('div', 'avatar', initials); av.setAttribute('aria-hidden', 'true');
    const b = el('div');
    b.appendChild(el('h3', null, d.name));
    if (d.role) b.appendChild(el('p', 'role', d.role));
    b.appendChild(el('p', null, d.qualification));
    const tm = el('p', 't-time'); tm.appendChild(icon('clock')); tm.appendChild(el('span', null, d.timings)); b.appendChild(tm);
    b.appendChild(bookBtn('Book with ' + d.name.split(' ').slice(0, 2).join(' '), () => { pick('doctor', d.name); goBook(); }));
    c.appendChild(av); c.appendChild(b);
    return c;
  });
  fill('faqlist', site.faq, ([qs, a]) => {
    const d = el('details', 'qa');
    const s = el('summary'); s.appendChild(el('span', null, qs)); s.appendChild(icon('plus'));
    const ans = el('div', 'ans'); ans.appendChild(el('p', null, a));
    d.appendChild(s); d.appendChild(ans);
    return d;
  });

  // Sample reviews, in a carousel with SVG stars.
  const track = fill('rlist', site.reviews, ([who, what, text]) => {
    const f = el('figure', 'rev');
    const st = el('div', 'stars'); st.setAttribute('role', 'img'); st.setAttribute('aria-label', '5 out of 5 stars');
    for (let i = 0; i < 5; i++) st.appendChild(icon('star'));
    const bq = el('blockquote', null, '“' + text + '”');
    const cap = el('figcaption');
    cap.appendChild(el('b', null, who));
    if (what) cap.appendChild(el('span', null, what));
    cap.appendChild(el('span', 'sample', 'Sample review: replace with a real one'));
    f.appendChild(st); f.appendChild(bq); f.appendChild(cap);
    return f;
  });
  const slide = (dir) => {
    if (!track || !track.firstElementChild) return;
    const step = track.firstElementChild.getBoundingClientRect().width + 14;
    const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
    if (dir > 0 && atEnd) track.scrollTo({ left: 0 });
    else if (dir < 0 && track.scrollLeft <= 4) track.scrollTo({ left: track.scrollWidth });
    else track.scrollBy({ left: dir * step });
  };
  const prevB = document.getElementById('rev-prev'), nextB = document.getElementById('rev-next');
  if (prevB) prevB.addEventListener('click', () => slide(-1));
  if (nextB) nextB.addEventListener('click', () => slide(1));

  // Forms with data-whatsapp send every filled field as one WhatsApp message.
  document.querySelectorAll('form[data-whatsapp]').forEach((f) => {
    f.addEventListener('submit', (e) => {
      e.preventDefault();
      const er = f.querySelector('.err');
      const lines = [...new FormData(f)].filter(([, v]) => String(v).trim()).map(([k, v]) => `${k}: ${String(v).trim()}`);
      const missing = [...f.querySelectorAll('[required]')].find((x) => !x.value.trim());
      if (er) { er.hidden = !missing; er.textContent = missing ? 'Fill in your name and message, then send.' : ''; }
      if (missing) { missing.focus(); return; }
      window.open(wa(`${f.dataset.whatsapp}\n${lines.join('\n')}`), '_blank', 'noopener');
    });
  });

  // Glassy header after the hero; the mobile bottom bar shows after the hero and hides near the booking form.
  const bar = document.getElementById('topbar');
  const bottom = document.getElementById('bottombar');
  const hero = document.getElementById('top');
  const book = document.getElementById('book');
  const foot = document.querySelector('.foot');
  let bookVisible = false, footVisible = false;
  const onScroll = () => {
    const past = window.scrollY > Math.max(40, hero.offsetHeight - 80);
    bar.classList.toggle('on', window.scrollY > 40);
    bottom.classList.toggle('on', past && !bookVisible && !footVisible);
  };
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((es) => { es.forEach((e) => { if (e.target === book) bookVisible = e.isIntersecting; else footVisible = e.isIntersecting; }); onScroll(); }).observe(book);
    new IntersectionObserver((es) => { footVisible = es[0].isIntersecting; onScroll(); }).observe(foot);
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.reveal').forEach((r) => io.observe(r));
  } else {
    document.querySelectorAll('.reveal').forEach((r) => r.classList.add('in'));
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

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
