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

  document.title = `${site.name} | ${site.kind || 'Hotel, halls and travel'} in ${site.city}`;
  document.querySelectorAll('[data-field]').forEach((el) => {
    const v = site[el.dataset.field];
    if (v != null) el.textContent = v; // textContent: link values can never inject HTML
  });
  const addr = document.getElementById('addr');
  if (addr) addr.textContent = site.address ? `${site.address}, ${site.city}` : site.city;

  const wa = (text) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
  const tel = `tel:${site.phone.replace(/[^\d+]/g, '')}`;
  document.querySelectorAll('[data-link]').forEach((a) => {
    const kind = a.dataset.link;
    if (kind === 'whatsapp') a.href = wa(`Hello ${site.name}, I found you on your website.`);
    if (kind === 'call') a.href = tel;
    if (kind === 'email') a.href = `mailto:${site.email}`;
    if (kind === 'map') a.href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(`${site.name} ${site.city}`);
  });
  // The demo email is not the shop's own: hide it when the link gives a name.
  const em = document.getElementById('email-line');
  if (em && (nameFromLink || !site.email)) em.hidden = true;

  const root = document.documentElement.style;
  if (site.colors) {
    root.setProperty('--primary', site.colors.primary);
    root.setProperty('--dark', site.colors.dark);
    root.setProperty('--light', site.colors.light);
  }

  // Forms with data-whatsapp send every filled field as one WhatsApp message.
  // After a form opens WhatsApp: a visible confirmation with a link to open it again (covers a blocked tab).
  function sent(form, text) {
    const url = wa(text);
    window.open(url, '_blank', 'noopener');
    const box = form.querySelector('.sent');
    if (!box) return;
    box.querySelector('.sent-link').href = url;
    box.hidden = false;
    box.classList.remove('pop');
    void box.offsetWidth;
    box.classList.add('pop');
  }
  document.querySelectorAll('form[data-whatsapp]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      const lines = [...new FormData(form)].filter(([, v]) => String(v).trim()).map(([k, v]) => `${k}: ${v}`);
      sent(form, `${form.dataset.whatsapp}\n${lines.join('\n')}`);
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
  const NS = 'http://www.w3.org/2000/svg';
  const icon = (name, cls) => {
    const s = document.createElementNS(NS, 'svg');
    s.setAttribute('class', 'ic' + (cls ? ' ' + cls : ''));
    s.setAttribute('aria-hidden', 'true');
    const u = document.createElementNS(NS, 'use');
    u.setAttribute('href', '#i-' + name);
    s.appendChild(u);
    return s;
  };
  const num = (v) => (Number.isFinite(+v) ? +v : 0);
  const fmt = (n) => Math.round(num(n)).toLocaleString('en-PK');
  const rs = (n) => `Rs ${fmt(n)}`;
  // Unsplash URLs resize with the w= parameter; other image links are used as they are.
  const isUns = (url) => /images\.unsplash\.com/.test(url);
  const sized = (url, w) => (isUns(url) ? url.replace(/([?&])w=\d+/, `$1w=${w}`) : url);
  const setImg = (img, url, alt, sizes, widths) => {
    if (!img || !url) return;
    const ws = widths || [600, 1000, 1600];
    img.src = sized(url, ws[1] || ws[0]);
    if (isUns(url)) {
      img.srcset = ws.map((w) => `${sized(url, w)} ${w}w`).join(', ');
      img.sizes = sizes;
    }
    img.alt = alt || '';
  };
  const lazyImg = (url, alt, w, h, sizes, widths) => {
    const img = el('img');
    img.width = w;
    img.height = h;
    img.loading = 'lazy';
    img.decoding = 'async';
    setImg(img, url, alt, sizes, widths);
    return img;
  };

  // ---------- photos from config.js ----------
  const im = site.images || {};
  ['arch1', 'arch2', 'arch3'].forEach((k) => {
    const img = document.getElementById(k);
    if (!img || !im[k]) return;
    setImg(img, im[k], im[k + 'Alt'], '(min-width: 980px) 210px, 31vw', [400, 600, 900]);
  });
  setImg(document.getElementById('book-img'), im.booking, '', '100vw');

  // ---------- background videos: SD on phones, HD above 768 px ----------
  // No video with reduced motion or data saver; the photo under it shows until it really plays.
  const vids = site.videos || {};
  const heroPoster = document.getElementById('heroPoster');
  if (vids.hero && vids.hero.poster && heroPoster && !heroPoster.src.startsWith(vids.hero.poster.split('?')[0])) {
    setImg(heroPoster, vids.hero.poster, vids.hero.posterAlt || '', '100vw');
  }
  const toursPoster = document.getElementById('toursPoster');
  if (toursPoster && vids.tours && vids.tours.poster) setImg(toursPoster, vids.tours.poster, '', '100vw');
  else if (toursPoster) toursPoster.remove();
  const quietMode = matchMedia('(prefers-reduced-motion: reduce)').matches || !!(navigator.connection && navigator.connection.saveData);
  function bgVideo(video, clip, label) {
    if (!video) return;
    const toggle = document.querySelector(`.vid-toggle[data-video="${video.id}"]`);
    const drop = () => {
      video.removeAttribute('src');
      video.remove();
      if (toggle) toggle.remove();
    };
    if (quietMode || !clip || !clip.sd || !('IntersectionObserver' in window)) return drop();
    if (clip.poster) video.poster = clip.poster;
    let started = false;
    let userPaused = false;
    video.muted = true;
    video.addEventListener('playing', () => {
      video.classList.add('on');
      if (toggle) toggle.hidden = false;
    });
    video.addEventListener('error', drop);
    const play = () => {
      const pr = video.play();
      if (pr && pr.catch) pr.catch(() => {});
    };
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        if (!started) {
          started = true;
          video.src = matchMedia('(max-width: 767px)').matches ? clip.sd : clip.hd || clip.sd;
          video.load();
        }
        if (!userPaused) play();
      } else if (started) video.pause();
    }, { rootMargin: '120px 0px' }).observe(video);
    if (toggle) toggle.addEventListener('click', () => {
      // With a hero playlist (video-kit.js) another clip may be showing: the kit pauses/plays the right one
      if (video.vkToggle) userPaused = video.vkToggle();
      else {
        userPaused = !video.paused;
        if (userPaused) video.pause();
        else play();
      }
      toggle.setAttribute('aria-label', `${userPaused ? 'Play' : 'Pause'} the ${label}`);
      toggle.querySelector('use').setAttribute('href', userPaused ? '#i-play' : '#i-pause');
    });
  }
  bgVideo(document.getElementById('heroVideo'), vids.hero, 'background video');
  bgVideo(document.getElementById('toursVideo'), vids.tours, 'lake video');

  // Photos fade in over a soft placeholder once loaded.
  function markLoaded(img) {
    if (img.dataset.watch) return;
    img.dataset.watch = '1';
    const done = () => img.classList.add('ok');
    if (img.complete && img.naturalWidth) done();
    else {
      img.addEventListener('load', done);
      img.addEventListener('error', done);
    }
  }
  const watchImgs = (root) => root.querySelectorAll('img').forEach(markLoaded);

  // Trust strip under the hero buttons.
  const trust = document.getElementById('trust');
  const rated = (site.reviews || []).filter((r) => r.stars);
  if (rated.length) {
    const avg = rated.reduce((a, r) => a + Math.max(0, Math.min(5, r.stars)), 0) / rated.length;
    const li = el('li', 'trust-rating');
    li.append(icon('star'), document.createTextNode(`${avg.toFixed(1)} from ${rated.length} sample reviews`));
    trust.appendChild(li);
  }
  (site.trust || []).forEach((t) => {
    const li = el('li');
    li.append(icon('check'), document.createTextNode(t));
    trust.appendChild(li);
  });

  // Hours.
  const hours = document.getElementById('hours');
  (site.hours || []).forEach(([d, t]) => {
    const row = el('div');
    row.append(el('dt', '', d), el('dd', '', t));
    hours.appendChild(row);
  });

  // ---------- feature 1: rooms, halls and packages ----------
  const show = Object.assign({ rooms: true, halls: true, packages: true }, site.show);
  const CATS = [
    { key: 'rooms', label: 'Rooms', one: 'Room', icon: 'bed' },
    { key: 'halls', label: 'Halls', one: 'Hall or event', icon: 'stage' },
    { key: 'packages', label: 'Travel', one: 'Package', icon: 'plane' },
  ].filter((c) => show[c.key] !== false && (site[c.key] || []).length);
  const UNIT = { night: 'per night', head: 'per guest', event: 'per event', person: 'per person' };
  const priceText = (it) => (it.price ? rs(it.price) : 'Ask for price');

  let cat = CATS.length ? CATS[0].key : '';
  const tabs = document.getElementById('tabs');
  const cards = document.getElementById('cards');

  function card(it, c) {
    const a = el('article', 'card');
    const ph = el('div', 'ph');
    if (it.img) ph.appendChild(lazyImg(it.img, it.alt || it.name, 1000, 700, '(min-width: 1100px) 380px, (min-width: 700px) 45vw, 92vw'));
    const tag = el('p', 'price-tag');
    tag.append(el('strong', '', priceText(it)));
    if (it.price) tag.append(el('span', '', UNIT[it.unit] || ''));
    ph.appendChild(tag);
    const b = el('div', 'cb');
    b.appendChild(el('h3', '', it.name));
    const meta = el('p', 'meta');
    if (it.unit === 'night' && it.capacity) meta.append(icon('guests'), document.createTextNode(`Up to ${it.capacity} guests per room`));
    else if (it.unit === 'head' && it.capacity) meta.append(icon('guests'), document.createTextNode(`${fmt(it.minGuests || 1)} to ${fmt(it.capacity)} guests`));
    else if (it.unit === 'event') meta.append(icon('stage'), document.createTextNode('One price for the event'));
    else meta.append(icon('plane'), document.createTextNode('Planned for your group'));
    b.appendChild(meta);
    const ul = el('ul', 'feat');
    (it.features || []).forEach((f) => {
      const li = el('li');
      li.append(icon('check'), document.createTextNode(f));
      ul.appendChild(li);
    });
    b.appendChild(ul);
    const act = el('div', 'cact');
    const go = el('button', 'btn btn-navy');
    go.type = 'button';
    go.append(icon('cal'), document.createTextNode('Check dates'));
    go.setAttribute('aria-label', `Check dates for the ${it.name}`);
    go.addEventListener('click', () => {
      setCat(c.key, it.id);
      document.getElementById('book').scrollIntoView();
      setTimeout(() => (fDates.stay.hidden ? fDate : fIn).focus({ preventScroll: true }), 450);
    });
    const ask = el('a', 'round');
    ask.href = wa(`Hello ${site.name}, I would like to know more about the ${it.name}.`);
    ask.target = '_blank';
    ask.rel = 'noopener';
    ask.setAttribute('aria-label', `Ask on WhatsApp about the ${it.name}`);
    ask.appendChild(icon('wa'));
    act.append(go, ask);
    b.appendChild(act);
    a.append(ph, b);
    return a;
  }

  function renderCards() {
    cards.innerHTML = '';
    const c = CATS.find((x) => x.key === cat);
    if (!c) return;
    (site[c.key] || []).forEach((it) => cards.appendChild(card(it, c)));
    tabs.querySelectorAll('[role=tab]').forEach((t) => {
      const on = t.dataset.cat === cat;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
    });
  }
  CATS.forEach((c) => {
    const t = el('button', 'tab');
    t.type = 'button';
    t.setAttribute('role', 'tab');
    t.dataset.cat = c.key;
    t.append(icon(c.icon), document.createTextNode(c.label));
    t.addEventListener('click', () => showCat(c.key));
    tabs.appendChild(t);
  });
  // Tab change: View Transitions where the browser has them, a short fade otherwise.
  function showCat(key) {
    if (key === cat || !CATS.some((x) => x.key === key)) return;
    cat = key;
    const swap = () => {
      renderCards();
      watchImgs(cards);
    };
    if (document.startViewTransition && !quietMode) {
      cards.classList.remove('swap');
      document.startViewTransition(swap);
      return;
    }
    cards.classList.remove('swap');
    void cards.offsetWidth;
    cards.classList.add('swap');
    swap();
  }
  // The three hero arches open the matching tab.
  document.querySelectorAll('.arch[data-tab]').forEach((a) => a.addEventListener('click', () => showCat(a.dataset.tab)));
  tabs.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const list = [...tabs.querySelectorAll('[role=tab]')];
    const i = list.findIndex((t) => t.dataset.cat === cat);
    const next = list[(i + (e.key === 'ArrowRight' ? 1 : list.length - 1)) % list.length];
    next.click();
    next.focus();
  });
  if (CATS.length < 2) tabs.hidden = true;
  renderCards();
  watchImgs(document);

  // ---------- feature 2: booking request with a live estimate ----------
  const form = document.getElementById('bform');
  const segBox = document.getElementById('b-cat');
  const fItem = document.getElementById('b-item');
  const fIn = document.getElementById('b-in');
  const fOut = document.getElementById('b-out');
  const fDate = document.getElementById('b-date');
  const fDateLabel = document.getElementById('b-date-label');
  const fGuests = document.getElementById('b-guests');
  const fName = document.getElementById('b-name');
  const fPhone = document.getElementById('b-phone');
  const err = document.getElementById('b-err');
  const total = document.getElementById('b-total');
  const lines = document.getElementById('b-lines');
  const fDates = { stay: document.getElementById('b-dates-stay'), one: document.getElementById('b-date-one') };
  let bcat = cat;

  const pad = (n) => String(n).padStart(2, '0');
  const iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const parse = (s) => {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || '');
    return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null;
  };
  const nice = (s) => {
    const d = parse(s);
    return d ? d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }) : '';
  };
  const today = new Date();
  [fIn, fOut, fDate].forEach((f) => (f.min = iso(today)));
  // Start with tomorrow for one night so the estimate shows a real figure at once.
  const plus = (d) => iso(new Date(today.getFullYear(), today.getMonth(), today.getDate() + d));
  fIn.value = plus(1);
  fOut.value = plus(2);
  fOut.min = plus(2);

  CATS.forEach((c) => {
    const lab = el('label', 'seg-opt');
    const r = el('input');
    r.type = 'radio';
    r.name = 'b-cat';
    r.value = c.key;
    lab.append(r, icon(c.icon), el('span', '', c.one));
    segBox.appendChild(lab);
  });
  segBox.hidden = CATS.length < 2;

  const items = () => site[bcat] || [];
  const current = () => items().find((it) => it.id === fItem.value) || items()[0];

  function setCat(key, itemId) {
    bcat = key;
    segBox.querySelectorAll('input').forEach((r) => (r.checked = r.value === key));
    fItem.innerHTML = '';
    items().forEach((it) => fItem.appendChild(new Option(it.name, it.id)));
    if (itemId) fItem.value = itemId;
    const stay = key === 'rooms';
    fDates.stay.hidden = !stay;
    fDates.one.hidden = stay;
    fDateLabel.textContent = key === 'halls' ? 'Event date' : 'Travel date (about)';
    const it = current();
    if (key === 'halls' && it && it.minGuests && num(fGuests.value) < it.minGuests) fGuests.value = it.minGuests;
    if (key !== 'halls' && num(fGuests.value) > 50) fGuests.value = 2;
    estimate();
  }
  segBox.addEventListener('change', (e) => setCat(e.target.value));
  fItem.addEventListener('change', () => setCat(bcat, fItem.value));

  const line = (k, v) => {
    const d = el('div');
    d.append(el('dt', '', k), el('dd', '', v));
    lines.appendChild(d);
  };
  const nightsOf = () => {
    const a = parse(fIn.value);
    const b = parse(fOut.value);
    return a && b ? Math.round((b - a) / 864e5) : 0;
  };

  // The total counts from the old figure to the new one (skipped with reduced motion).
  let lastTotal = 0;
  let countRun = 0;
  function countTo(from, to) {
    if (!from || !to || from === to || quietMode) return;
    const run = ++countRun;
    const t0 = performance.now();
    const step = (t) => {
      if (run !== countRun) return;
      const k = Math.min(1, (t - t0) / 450);
      const e = 1 - Math.pow(1 - k, 3);
      total.textContent = rs(Math.round((from + (to - from) * e) / 10) * 10);
      if (k < 1) requestAnimationFrame(step);
      else total.textContent = rs(to);
    };
    requestAnimationFrame(step);
  }
  // Returns { amount, text } for the WhatsApp message; fills the stub on the page.
  function estimate() {
    lines.innerHTML = '';
    const it = current();
    const guests = Math.max(1, Math.round(num(fGuests.value)) || 1);
    let amount = 0;
    let summary = '';
    if (!it) {
      total.textContent = 'Rs 0';
      return { amount: 0, text: '' };
    }
    if (!it.price) {
      total.textContent = 'Price on request';
      line('Option', it.name);
      line('Travellers', fmt(guests));
      return { amount: 0, text: 'Price on request' };
    }
    if (it.unit === 'night') {
      const n = nightsOf();
      const rooms = Math.max(1, Math.ceil(guests / (it.capacity || 2)));
      line('Rate', `${rs(it.price)} a night`);
      line('Rooms for ' + fmt(guests) + (guests === 1 ? ' guest' : ' guests'), String(rooms));
      if (n > 0) {
        amount = it.price * n * rooms;
        line('Nights', String(n));
        summary = `${rs(amount)} (${n} ${n === 1 ? 'night' : 'nights'} x ${rooms} ${rooms === 1 ? 'room' : 'rooms'})`;
      } else {
        line('Nights', fIn.value && fOut.value ? 'Check-out must be after check-in' : 'Pick both dates');
      }
    } else if (it.unit === 'head') {
      const billed = Math.max(guests, it.minGuests || 0);
      amount = it.price * billed;
      line('Per guest', rs(it.price));
      line('Guests', fmt(billed) + (billed > guests ? ` (minimum ${fmt(it.minGuests)})` : ''));
      if (it.capacity && guests > it.capacity) line('Note', `This hall seats up to ${fmt(it.capacity)}`);
      summary = `${rs(amount)} for ${fmt(billed)} guests`;
    } else if (it.unit === 'event') {
      amount = it.price;
      line('Package', it.name);
      summary = `${rs(amount)} for the event`;
    } else {
      amount = it.price * guests;
      line('Per person', rs(it.price));
      line('Travellers', fmt(guests));
      summary = `${rs(amount)} for ${fmt(guests)} ${guests === 1 ? 'person' : 'people'}`;
    }
    total.textContent = amount ? rs(amount) : 'Rs 0';
    countTo(lastTotal, amount);
    lastTotal = amount;
    return { amount, text: summary };
  }
  [fIn, fOut, fDate, fGuests].forEach((f) => f.addEventListener('input', estimate));
  fIn.addEventListener('change', () => {
    const a = parse(fIn.value);
    if (!a) return;
    const next = new Date(a.getFullYear(), a.getMonth(), a.getDate() + 1);
    fOut.min = iso(next);
    if (!parse(fOut.value) || parse(fOut.value) <= a) fOut.value = iso(next);
    estimate();
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const it = current();
    let problem = '';
    let field = null;
    if (bcat === 'rooms' && nightsOf() < 1) [problem, field] = ['Pick a check-in date and a later check-out date.', fOut];
    else if (bcat === 'halls' && !fDate.value) [problem, field] = ['Pick the event date.', fDate];
    else if (!fName.value.trim()) [problem, field] = ['Add your name so we know who is asking.', fName];
    else if (fPhone.value.replace(/\D/g, '').length < 10) [problem, field] = ['Add a phone number we can call back, e.g. 0300 1234567.', fPhone];
    [fIn, fOut, fDate, fName, fPhone].forEach((f) => f.removeAttribute('aria-invalid'));
    err.hidden = !problem;
    err.textContent = problem;
    if (field) {
      field.setAttribute('aria-invalid', 'true');
      field.setAttribute('aria-describedby', 'b-err');
      field.focus();
    }
    if (problem || !it) return;
    const est = estimate();
    const c = CATS.find((x) => x.key === bcat);
    const msg = [`Hello ${site.name}, I would like to book.`, `Type: ${c ? c.one : bcat}`, `Option: ${it.name}`];
    if (bcat === 'rooms') msg.push(`Check-in: ${nice(fIn.value)}`, `Check-out: ${nice(fOut.value)}`);
    else if (fDate.value) msg.push(`${bcat === 'halls' ? 'Event date' : 'Travel date'}: ${nice(fDate.value)}`);
    msg.push(`Guests: ${fmt(Math.max(1, num(fGuests.value)))}`);
    if (est.text) msg.push(`Website estimate: ${est.text}`);
    msg.push(`Name: ${fName.value.trim()}`, `Phone: ${fPhone.value.trim()}`, 'Please confirm availability and the final price.');
    sent(form, msg.join('\n'));
  });
  // Clear a field's error as soon as it is fixed.
  [fIn, fOut, fDate, fName, fPhone].forEach((f) => f.addEventListener('input', () => {
    if (f.getAttribute('aria-invalid') !== 'true') return;
    const ok = f === fPhone ? f.value.replace(/\D/g, '').length >= 10 : f === fOut || f === fIn ? nightsOf() >= 1 : !!f.value.trim();
    if (ok) {
      f.removeAttribute('aria-invalid');
      err.hidden = true;
    }
  }));
  if (CATS.length) setCat(bcat);

  // ---------- feature 3: tours strip, amenities and gallery ----------
  const strip = document.getElementById('strip');
  (site.tours || []).forEach((t) => {
    const li = el('li', 'tour');
    const fig = el('div', 'tour-ph');
    if (t.img) fig.appendChild(lazyImg(t.img, t.alt || t.name, 600, 900, '(min-width: 900px) 260px, 62vw', [400, 600, 900]));
    const body = el('div', 'tour-b');
    body.append(el('p', 'tour-days', t.days || ''), el('h3', '', t.name));
    const pr = el('p', 'tour-price');
    if (t.from) pr.append(document.createTextNode('From '), el('strong', '', rs(t.from)), document.createTextNode(' per person'));
    else pr.textContent = 'Ask for price';
    const a = el('a', 'tour-ask');
    a.href = wa(`Hello ${site.name}, please share details of the ${t.name} package (${t.days || 'dates flexible'}).`);
    a.target = '_blank';
    a.rel = 'noopener';
    a.append(icon('wa'), document.createTextNode('Ask for dates'));
    a.setAttribute('aria-label', `Ask on WhatsApp for ${t.name} dates`);
    body.append(pr, a);
    li.append(fig, body);
    strip.appendChild(li);
  });
  const scroller = (box, dir) => {
    const first = box.firstElementChild;
    if (first) box.scrollBy({ left: dir * (first.getBoundingClientRect().width + 16), behavior: 'smooth' });
  };
  document.getElementById('t-prev').addEventListener('click', () => scroller(strip, -1));
  document.getElementById('t-next').addEventListener('click', () => scroller(strip, 1));
  if (!(site.tours || []).length) document.getElementById('tours').hidden = true;

  const amen = document.getElementById('amen');
  (site.amenities || []).forEach((a) => {
    const li = el('li');
    li.append(el('span', 'amen-ic'), el('span', '', a.text));
    li.firstChild.appendChild(icon(a.icon || 'check'));
    amen.appendChild(li);
  });

  const gal = document.getElementById('gallery');
  (site.gallery || []).forEach((g, i) => {
    const f = el('figure', 'g' + (i === 0 ? ' g-big' : ''));
    f.appendChild(lazyImg(g.img, g.alt, 1000, 750, i === 0 ? '(min-width: 900px) 50vw, 92vw' : '(min-width: 900px) 25vw, 46vw'));
    if (g.label) f.appendChild(el('figcaption', '', g.label));
    gal.appendChild(f);
  });

  // Section videos (played by video-kit.js): clips come from config.js videos.sections; the photo under
  // each one is its poster and stays visible until the clip plays. No clip in config: no video.
  const secClips = vids.sections || {};
  const firstTile = gal && gal.querySelector('.g-big');
  if (firstTile && secClips.gallery) {
    const v = document.createElement('video');
    v.className = 'sec-video';
    v.dataset.vk = '';
    v.dataset.section = 'gallery';
    v.muted = true;
    v.loop = true;
    v.playsInline = true;
    v.preload = 'none';
    v.setAttribute('muted', '');
    v.setAttribute('playsinline', '');
    v.setAttribute('aria-hidden', 'true');
    v.tabIndex = -1;
    firstTile.insertBefore(v, firstTile.querySelector('figcaption'));
  }
  const secPosters = { booking: im.booking, gallery: ((site.gallery || [])[0] || {}).img };
  document.querySelectorAll('video[data-section]').forEach((v) => {
    const clip = secClips[v.dataset.section];
    if (!clip || !(clip.sd || clip.hd)) { v.remove(); return; }
    if (clip.sd) v.dataset.sd = clip.sd;
    if (clip.hd) v.dataset.hd = clip.hd;
    const poster = secPosters[v.dataset.section];
    if (poster) v.dataset.poster = poster;
  });

  watchImgs(document);

  // ---------- reviews ----------
  const revs = document.getElementById('revs');
  (site.reviews || []).forEach((r) => {
    const c = el('blockquote', 'rev');
    const stars = el('div', 'stars');
    const n = Math.max(0, Math.min(5, Math.round(r.stars || 5)));
    stars.setAttribute('role', 'img');
    stars.setAttribute('aria-label', `${n} out of 5 stars`);
    for (let i = 0; i < 5; i++) stars.appendChild(icon('star', i < n ? 'on' : ''));
    const f = el('footer');
    f.append(el('b', '', r.who), document.createTextNode('Sample review: replace with a real one.'));
    c.append(stars, el('p', '', `“${r.text}”`), f);
    revs.appendChild(c);
  });
  document.getElementById('rv-prev').addEventListener('click', () => scroller(revs, -1));
  document.getElementById('rv-next').addEventListener('click', () => scroller(revs, 1));

  // ---------- header on scroll and reveal on scroll ----------
  const bars = [document.getElementById('bar'), document.getElementById('mbar')];
  const heroSec = document.getElementById('top');
  document.querySelectorAll('.sec-head, .ticket, .amen-head, .gallery, .contact > *').forEach((n) => n.classList.add('reveal'));
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => bars.forEach((b) => b.classList.toggle('show', !e.isIntersecting)), { rootMargin: '-140px 0px 0px 0px' }).observe(heroSec);
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    }), { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach((n) => io.observe(n));
  } else {
    bars.forEach((b) => b.classList.add('show'));
    document.querySelectorAll('.reveal').forEach((n) => n.classList.add('in'));
  }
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
