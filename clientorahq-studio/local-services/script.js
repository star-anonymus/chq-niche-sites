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

  // {city} and {name} in config texts become the business's own values.
  const fillIn = (s) => String(s == null ? '' : s).replace(/\{city\}/g, site.city).replace(/\{name\}/g, site.name);
  site.kind = site.kind || 'Local services';
  site.fullAddress = site.address ? `${site.address}, ${site.city}` : site.city;
  const cta = Object.assign({ book: 'Book a visit', quote: 'Request a quote' }, site.cta);
  site.ctaBook = cta.book;
  site.ctaQuoteLower = cta.quote.charAt(0).toLowerCase() + cta.quote.slice(1);
  ['tagline', 'promise'].forEach((k) => { if (site[k]) site[k] = fillIn(site[k]); });

  document.title = `${site.name} | ${site.kind} in ${site.city}`;
  document.querySelectorAll('[data-field]').forEach((el) => {
    const v = site[el.dataset.field];
    if (v != null) el.textContent = v; // textContent: link values can never inject HTML
  });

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
  const col = site.colors || {};
  if (col.primary) root.setProperty('--primary', col.primary);
  if (col.dark) root.setProperty('--dark', col.dark);
  if (col.light) root.setProperty('--light', col.light);

  // Forms with data-whatsapp send every filled field as one WhatsApp message.
  const niceDate = (v) => {
    const d = new Date(v + 'T00:00:00');
    return isNaN(d) ? v : d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
  };
  document.querySelectorAll('form[data-whatsapp]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!(form.check ? form.check() : checkRequired(form))) return;
      const lines = [...new FormData(form)].filter(([, v]) => String(v).trim()).map(([k, v]) => {
        const input = form.elements[k];
        return `${k}: ${input && input.type === 'date' ? niceDate(v) : v}`;
      });
      const url = wa(`${form.dataset.whatsapp}\n${lines.join('\n')}`);
      window.open(url, '_blank', 'noopener');
      sent(form, url);
    });
  });

  window.SITE_LIVE = site;

  // ---------- helpers ----------
  // Inline messages under required fields that are empty. Returns true when the form is complete.
  function fieldError(input, msg) {
    const wrap = input.closest('.fld') || input.parentNode;
    let m = wrap.querySelector('.fld-err');
    if (!msg) { input.removeAttribute('aria-invalid'); input.removeAttribute('aria-describedby'); if (m) m.remove(); return; }
    if (!m) { m = document.createElement('span'); m.className = 'fld-err'; m.id = (input.id || input.name.replace(/\W/g, '')) + '-err-' + Math.floor(Math.random() * 1e4); wrap.appendChild(m); }
    m.textContent = msg;
    input.setAttribute('aria-invalid', 'true');
    input.setAttribute('aria-describedby', m.id);
  }
  function checkRequired(f) {
    let first = null;
    f.querySelectorAll('[required]').forEach((x) => {
      const empty = !x.disabled && !String(x.value).trim();
      fieldError(x, empty ? (x.dataset.msg || 'Please fill this in.') : '');
      if (empty && !first) first = x;
    });
    if (first) first.focus();
    return !first;
  }
  document.addEventListener('input', (e) => { const x = e.target; if (x.getAttribute && x.getAttribute('aria-invalid') && String(x.value).trim()) fieldError(x, ''); });
  // After WhatsApp opens: a clear success note with a way to open it again.
  function sent(f, url) {
    let n = f.querySelector('.sent');
    if (!n) {
      n = document.createElement('div');
      n.className = 'sent';
      n.setAttribute('role', 'status');
      const p = document.createElement('p');
      p.textContent = 'WhatsApp opened with your message. Press send there and we reply in the chat.';
      const again = document.createElement('button');
      again.type = 'button';
      again.className = 'linkish';
      again.textContent = 'Open WhatsApp again';
      again.addEventListener('click', () => window.open(n.dataset.url, '_blank', 'noopener'));
      n.append(icon('check'), p, again);
      f.appendChild(n);
    }
    n.dataset.url = url;
    n.classList.remove('show'); void n.offsetWidth; n.classList.add('show');
  }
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
    u.setAttribute('href', '#i-' + (document.getElementById('i-' + name) ? name : 'check'));
    s.appendChild(u);
    return s;
  };
  const fmt = (n) => (Number.isFinite(+n) ? (+n).toLocaleString('en-PK', { maximumFractionDigits: 0 }) : '');
  const price = (s) => (s.from ? `Rs ${fmt(s.from)}` : 'Ask us');
  // Unsplash URLs resize with the w= parameter; other image links are used as they are.
  const sized = (url, w) => (/images\.unsplash\.com/.test(url) ? url.replace(/([?&])w=\d+/, `$1w=${w}`) : url);
  const setImg = (img, url, alt, sizes) => {
    if (!img || !url) return;
    img.src = sized(url, 1000);
    if (/images\.unsplash\.com/.test(url)) {
      img.srcset = [600, 1000, 1600].map((w) => `${sized(url, w)} ${w}w`).join(', ');
      img.sizes = sizes;
    }
    img.alt = alt || '';
  };

  // Brand mark: the first letter of the name.
  const mark = document.getElementById('mark');
  if (mark) mark.textContent = (site.name.match(/[A-Za-z0-9]/) || ['S'])[0].toUpperCase();

  // Photos from config.js (the hero is also in the HTML so it starts loading at once).
  const im = site.images || {};
  const hero = document.getElementById('hero-img');
  if (hero && im.hero && hero.getAttribute('src') !== im.hero) setImg(hero, im.hero, im.heroAlt, '100vw');
  else if (hero && im.heroAlt) hero.alt = im.heroAlt;
  setImg(document.getElementById('img-tools'), im.tools, im.toolsAlt, '(min-width: 960px) 30vw, 92vw');
  setImg(document.getElementById('img-band'), im.band, '', '100vw');
  setImg(document.getElementById('img-office'), im.office, im.officeAlt, '(min-width: 960px) 45vw, 90vw');
  setImg(document.getElementById('img-docs'), im.docs, im.docsAlt, '(min-width: 960px) 22vw, 50vw');
  // Section videos: video-kit.js plays them when they come on screen. The URLs come from config.js.
  const secVids = (site.videos || {}).sections || {};
  document.querySelectorAll('video[data-sec]').forEach((v) => {
    const c = secVids[v.dataset.sec];
    if (!c || !(c.sd || c.hd)) { v.remove(); return; }
    if (c.sd) v.dataset.sd = c.sd;
    if (c.hd) v.dataset.hd = c.hd;
    const photo = document.getElementById(v.dataset.photo);
    if (photo && photo.src) v.dataset.poster = photo.src;
  });

  // Trust strip under the hero buttons.
  const trust = document.getElementById('trust');
  (site.trust || []).forEach((t) => {
    const li = el('li');
    li.append(icon('check'), document.createTextNode(fillIn(t)));
    trust.appendChild(li);
  });

  // Opening hours.
  const hours = document.getElementById('hours');
  (site.hours || []).forEach(([d, t]) => {
    const row = el('div');
    row.append(el('dt', '', d), el('dd', '', t));
    hours.appendChild(row);
  });

  // ---------- hero and band videos: SD on phones, HD above; none when motion is off or data is saved ----------
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const saveData = !!(navigator.connection && navigator.connection.saveData);
  const vids = site.video || {};
  [['hero-video', vids.hero, hero], ['band-video', vids.band, document.getElementById('img-band')]].forEach(([id, v, photo]) => {
    const vid = document.getElementById(id);
    if (!vid) return;
    if (!v || !(v.sd || v.hd) || reduceMotion || saveData) { vid.remove(); return; }
    if (photo && (photo.currentSrc || photo.src)) vid.poster = photo.currentSrc || photo.src;
    vid.muted = true;
    vid.addEventListener('playing', () => vid.classList.add('on'));
    vid.addEventListener('error', () => vid.remove()); // the photo underneath stays: never an empty section
    vid.src = window.innerWidth < 768 ? (v.sd || v.hd) : (v.hd || v.sd);
    const tryPlay = () => { const p = vid.play(); if (p && p.catch) p.catch(() => {}); };
    // Plays only while its section is on screen.
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([e]) => { if (e.isIntersecting) tryPlay(); else vid.pause(); }).observe(vid.parentNode);
    } else tryPlay();
  });

  // ---------- proof row: rating from the reviews and open / closed from the hours (Pakistan time) ----------
  const DAYS = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
  const daysOf = (label) => {
    const l = String(label).toLowerCase();
    if (/every ?day|daily|all week/.test(l)) return [0, 1, 2, 3, 4, 5, 6];
    const f = DAYS.map((d, i) => [l.indexOf(d), i]).filter(([p]) => p >= 0).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
    if (f.length === 2 && /\bto\b|-/.test(l)) { const r = []; for (let d = f[0]; ; d = (d + 1) % 7) { r.push(d); if (d === f[1]) break; } return r; }
    return f;
  };
  const minsOf = (t) => {
    const m = String(t).trim().toLowerCase().match(/^(\d{1,2})(?::(\d{2}))?\s*(am|pm)?/);
    if (!m) return /midnight/.test(t) ? 1440 : /noon/.test(t) ? 720 : null;
    let h = Number(m[1]) % 12;
    if (m[3] === 'pm') h += 12;
    return h * 60 + Number(m[2] || 0);
  };
  function openState() {
    const now = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Karachi' }));
    const day = now.getDay();
    const m = now.getHours() * 60 + now.getMinutes();
    for (const [label, time] of site.hours || []) {
      if (!daysOf(label).includes(day)) continue;
      const parts = String(time).split(/\s+to\s+|\s*-\s*/i);
      const a = minsOf(parts[0]);
      const b = minsOf(parts[1] || '');
      if (a == null || b == null) continue;
      if (m >= a && m < (b <= a ? b + 1440 : b)) return { open: true, text: 'Open now', tail: `, till ${parts[1].trim()}` };
      if (m < a) return { open: false, text: 'Closed now', tail: `, opens ${parts[0].trim()}` };
    }
    return { open: false, text: 'Closed now', tail: '' };
  }
  // Counts a number up from zero once it is on screen.
  function countUp(node, to, dec) {
    const show = (v) => { node.textContent = v.toFixed(dec); };
    if (reduceMotion || !('IntersectionObserver' in window)) { show(to); return; }
    show(0);
    const io2 = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io2.disconnect();
      const t0 = performance.now();
      const tick = (t) => { const k = Math.min(1, (t - t0) / 900); show(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    });
    io2.observe(node);
  }
  const proof = document.getElementById('proof');
  if (proof) {
    const rated = (site.reviews || []).map((r) => Number(r.stars)).filter((n) => n > 0);
    if (rated.length) {
      const avg = Math.round((rated.reduce((a, b) => a + b, 0) / rated.length) * 10) / 10;
      const a = el('a', 'pill');
      a.href = '#reviews';
      a.setAttribute('aria-label', `Rated ${avg} out of 5 in ${rated.length} sample reviews`);
      const st = el('span', 'stars');
      for (let i = 0; i < 5; i++) st.appendChild(icon('star', i < Math.round(avg) ? 'on' : ''));
      const num = el('strong', '', String(avg));
      a.append(st, num, el('span', '', 'sample reviews'));
      proof.appendChild(a);
      countUp(num, avg, 1);
    }
    const os = openState();
    const o = el('a', 'pill' + (os.open ? ' is-open' : ''));
    o.href = '#contact';
    const t = el('span', '', os.text);
    t.appendChild(el('span', 'tail', os.tail));
    o.append(el('i', 'dot'), t);
    proof.appendChild(o);
  }

  // Photos fade in once loaded (the gradient behind them shows meanwhile).
  document.querySelectorAll('img').forEach((img) => {
    const done = () => img.classList.add('ld');
    if (img.complete && img.naturalWidth) done();
    img.addEventListener('load', done);
    img.addEventListener('error', done);
  });

  // ---------- feature 1: rate card (services with starting prices) ----------
  const services = (site.services || []).filter((s) => s && s.name);
  const bookSel = document.getElementById('b-service');
  const heroRates = document.getElementById('hero-rates');
  services.slice(0, 3).forEach((s) => {
    const li = el('li');
    li.append(icon(s.icon), el('span', 'hr-name', s.name), el('span', 'hr-price', price(s)));
    heroRates.appendChild(li);
  });

  const rc = document.getElementById('ratecard');
  services.forEach((s, i) => {
    const li = el('li', 'rate reveal');
    li.style.transitionDelay = `${Math.min(i, 5) * 50}ms`;
    const badge = el('span', 'rate-ic');
    badge.appendChild(icon(s.icon));
    const top = el('div', 'rate-top');
    const pr = el('p', 'rate-price');
    pr.append(el('small', '', 'from'), document.createTextNode(' ' + price(s)));
    if (s.unit) pr.appendChild(el('small', 'unit', s.unit));
    top.append(el('h3', '', s.name), el('span', 'leader'), pr);
    const body = el('div', 'rate-body');
    body.append(top, el('p', 'rate-about', fillIn(s.about)));
    const b = el('button', 'rate-book');
    b.type = 'button';
    b.append(document.createTextNode(cta.book), icon('right'));
    b.setAttribute('aria-label', `${cta.book}: ${s.name}`);
    b.addEventListener('click', () => {
      bookSel.value = s.name;
      bookSel.dispatchEvent(new Event('change'));
      document.getElementById('book').scrollIntoView();
      setTimeout(() => document.getElementById('b-date').focus({ preventScroll: true }), 450);
    });
    body.appendChild(b);
    li.append(badge, body);
    rc.appendChild(li);
  });

  // ---------- feature 3a: how it works timeline ----------
  const steps = document.getElementById('steps');
  (site.steps || []).forEach(([t, d], i) => {
    const li = el('li', 'step reveal');
    li.style.transitionDelay = `${i * 90}ms`;
    li.append(el('span', 'step-n', String(i + 1)), el('h3', '', fillIn(t)), el('p', '', fillIn(d)));
    steps.appendChild(li);
  });

  // ---------- feature 2: book a visit / request a quote, with a live request slip ----------
  const form = document.getElementById('book-form');
  services.forEach((s) => bookSel.appendChild(new Option(`${s.name} (from ${price(s)})`, s.name)));
  bookSel.appendChild(new Option('Something else: I will describe it', 'Something else'));
  // Service names go into the message without the price text.
  bookSel.name = '';
  const svcHidden = el('input');
  svcHidden.type = 'hidden';
  svcHidden.name = 'Service';
  form.prepend(svcHidden);

  const dateIn = document.getElementById('b-date');
  const today = new Date();
  const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  dateIn.min = iso(today);

  const visit = Object.assign({ atCustomer: 'Visit my home or office', atOffice: 'I will come to your office' }, site.visit);
  const modeBox = document.getElementById('b-mode');
  let mode = 'customer';
  [['customer', visit.atCustomer, 'home'], ['office', visit.atOffice, 'office']].forEach(([m, label, ic], i) => {
    const lab = el('label', 'seg-opt');
    const r = el('input');
    r.type = 'radio';
    r.name = 'Visit';
    r.value = label;
    r.dataset.mode = m;
    r.checked = i === 0;
    lab.append(r, icon(ic), el('span', '', label));
    modeBox.appendChild(lab);
    r.addEventListener('change', () => { mode = m; applyMode(); update(); });
  });
  const addrWrap = document.getElementById('b-addr-wrap');
  const addr = document.getElementById('b-addr');
  const officeNote = document.getElementById('b-office');
  function applyMode() {
    const home = mode === 'customer';
    addrWrap.hidden = !home;
    addr.disabled = !home; // disabled fields are left out of the WhatsApp message
    officeNote.hidden = home;
  }

  const ref = `Request ${String(today.getDate()).padStart(2, '0')}${String(today.getMonth() + 1).padStart(2, '0')}-${String(Math.floor(Math.random() * 900) + 100)}`;
  document.getElementById('slip-no').textContent = ref;
  const out = (id, v) => { document.getElementById(id).textContent = v; };
  const nameIn = document.getElementById('b-name');
  function update() {
    const s = services.find((x) => x.name === bookSel.value);
    svcHidden.value = bookSel.value;
    out('s-service', bookSel.value || 'Choose a service');
    out('s-price', s ? `${price(s)}${s.unit ? ' ' + s.unit : ''}` : 'We will quote');
    out('s-when', dateIn.value ? `${niceDate(dateIn.value)}, ${document.getElementById('b-time').value.toLowerCase()}` : 'Pick a date');
    out('s-where', mode === 'customer' ? (addr.value.trim() || 'Your address') : `Our office, ${site.city}`);
    out('s-name', nameIn.value.trim() || '-');
  }
  form.addEventListener('input', update);
  form.addEventListener('change', update);

  const err = document.getElementById('b-err');
  form.check = () => {
    const ok = checkRequired(form);
    err.hidden = ok;
    if (!ok) err.textContent = 'A few details are missing: see the notes under the fields.';
    return ok;
  };
  applyMode();
  update();

  // ---------- why us ----------
  const why = document.getElementById('why');
  (site.why || []).forEach(([t, d]) => {
    const li = el('li', 'reveal');
    li.append(icon('check'), el('strong', '', fillIn(t)), el('span', '', fillIn(d)));
    why.appendChild(li);
  });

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
    f.append(el('b', '', fillIn(r.who)), el('span', '', 'Sample review: replace with a real one.'));
    c.append(stars, el('p', '', `“${fillIn(r.text)}”`), f);
    revs.appendChild(c);
  });
  const slide = (dir) => {
    const first = revs.firstElementChild;
    if (first) revs.scrollBy({ left: dir * (first.getBoundingClientRect().width + 18), behavior: 'smooth' });
  };
  document.getElementById('rv-prev').addEventListener('click', () => slide(-1));
  document.getElementById('rv-next').addEventListener('click', () => slide(1));

  // ---------- feature 3b: FAQ accordion ----------
  const faqs = document.getElementById('faqs');
  (site.faqs || []).forEach(([qText, a], i) => {
    const item = el('div', 'qa');
    const h = el('h3');
    const btn = el('button', 'qa-q');
    btn.type = 'button';
    btn.id = `qa-b${i}`;
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', `qa-p${i}`);
    btn.append(el('span', '', fillIn(qText)), icon('plus'));
    h.appendChild(btn);
    const panel = el('div', 'qa-a');
    panel.id = `qa-p${i}`;
    panel.setAttribute('role', 'region');
    panel.setAttribute('aria-labelledby', btn.id);
    const inner = el('div');
    inner.appendChild(el('p', '', fillIn(a)));
    panel.appendChild(inner);
    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', String(open));
      item.classList.toggle('open', open);
    });
    item.append(h, panel);
    faqs.appendChild(item);
  });

  // ---------- header on scroll and reveal on scroll ----------
  const bars = [document.getElementById('bar'), document.getElementById('mbar')];
  const heroSec = document.getElementById('top');
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => bars.forEach((b) => b.classList.toggle('show', !e.isIntersecting)), { rootMargin: '-120px 0px 0px 0px' }).observe(heroSec);
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    }), { threshold: 0.12 });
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
