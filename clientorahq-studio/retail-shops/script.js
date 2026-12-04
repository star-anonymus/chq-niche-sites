// Applies config.js and the link (?name=&city=&phone=) to the page, then builds the shop features.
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
  // Config texts may say {city}: it becomes the city from the link or config.
  const fill = (s) => String(s == null ? '' : s).replace(/\{city\}/g, site.city);

  document.title = `${site.name} | ${site.kind || 'Shop'} in ${site.city}`;
  document.querySelectorAll('[data-field]').forEach((el) => {
    const v = site[el.dataset.field];
    if (v != null) el.textContent = fill(v); // textContent: link values can never inject HTML
  });
  if (!site.email) {
    const e = document.getElementById('email-line');
    if (e) e.hidden = true;
  }

  const wa = (text) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
  const openWa = (text) => window.open(wa(text), '_blank', 'noopener');
  document.querySelectorAll('[data-link]').forEach((a) => {
    const kind = a.dataset.link;
    if (kind === 'whatsapp') { a.href = wa(`Hello ${site.name}, I found you on your website.`); a.target = '_blank'; a.rel = 'noopener'; }
    if (kind === 'call') a.href = `tel:${phoneDigits}`;
    if (kind === 'email' && site.email) a.href = `mailto:${site.email}`;
  });

  const map = document.getElementById('map-link');
  if (map) map.href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(`${site.name} ${site.city}`);

  const c = site.colors || {};
  const root = document.documentElement.style;
  [['gold', '--gold'], ['goldInk', '--gold-ink'], ['ink', '--ink'], ['ivory', '--ivory'], ['rose', '--rose']].forEach(([k, v]) => { if (c[k]) root.setProperty(v, c[k]); });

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
  const icon = (id) => {
    const s = svgEl('svg', { class: 'ic', 'aria-hidden': 'true' });
    s.appendChild(svgEl('use', { href: '#i-' + id }));
    return s;
  };
  // Unsplash photos get a size; other URLs (the shop's own photos) are used as they are.
  const isU = (src) => /^https:\/\/images\.unsplash\.com\//.test(src);
  const sized = (src, w) => (isU(src) ? `${src}?w=${w}&q=70&auto=format&fit=crop` : src);
  const imgs = site.images || {};
  const imgData = (key) => (typeof key === 'string' ? imgs[key] : key);
  function setImg(img, data, max, sizes) {
    if (!img || !data || !data.src) return;
    img.alt = data.alt || '';
    if (isU(data.src)) {
      if (max <= 600) img.srcset = `${sized(data.src, max)} 1x, ${sized(data.src, max * 2)} 2x`;
      else { img.srcset = [600, 1000, 1600].map((w) => `${sized(data.src, w)} ${w}w`).join(', '); img.sizes = sizes || '100vw'; }
    }
    img.src = sized(data.src, max);
  }
  const photo = (key, max, cls) => {
    const f = el('div', 'ph' + (cls ? ' ' + cls : ''));
    const i = el('img');
    i.width = 800; i.height = 1000; i.loading = 'lazy'; i.decoding = 'async';
    setImg(i, imgData(key), max);
    i.addEventListener('load', () => { i.classList.add('is-loaded'); f.classList.add('is-done'); }, { once: true });
    f.appendChild(i);
    return f;
  };
  setImg(document.getElementById('hero-img'), imgs.hero, 1000, '(min-width: 960px) 34vw, 66vw');
  document.querySelectorAll('img[data-img]').forEach((img) => {
    if (img.id === 'hero-img') return;
    setImg(img, imgs[img.dataset.img], Number(img.dataset.w) || 600);
  });

  // Blur-up: photos in .ph and .arch frames fade in from a soft blur once loaded (the hero photo shows at once)
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const markLoaded = (img) => {
    if (img.id === 'hero-img') return;
    const done = () => { img.classList.add('is-loaded'); if (img.parentNode) img.parentNode.classList.add('is-done'); };
    if (img.complete && img.naturalWidth) done();
    else img.addEventListener('load', done, { once: true });
  };
  document.querySelectorAll('.ph img').forEach(markLoaded);

  // Videos: the SD file on phones, HD on wider screens. None under reduced motion or Save-Data; the photo
  // underneath is the poster and stays as the fallback if a video fails. Paused while off screen.
  const saveData = !!(navigator.connection && navigator.connection.saveData);
  function playVideo(video, conf, box) {
    const v = conf || {};
    const src = (window.innerWidth < 768 ? v.sd || v.hd : v.hd || v.sd) || '';
    if (!video) return;
    if (reduce || saveData || !src) { video.remove(); return; }
    video.muted = true;
    video.addEventListener('playing', () => box.classList.add('is-playing'), { once: true });
    video.addEventListener('error', () => video.remove());
    const go = () => { const pr = video.play(); if (pr && pr.catch) pr.catch(() => {}); };
    // Start after the page and its first photos have loaded, so the video never slows the first screen
    const start = () => {
      video.src = src;
      go();
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(([en]) => { if (en.isIntersecting) go(); else video.pause(); }, { threshold: 0.05 }).observe(box);
      }
    };
    if (document.readyState === 'complete') start(); else window.addEventListener('load', start, { once: true });
  }
  const heroVideo = document.getElementById('hero-video');
  if (heroVideo && imgs.hero && isU(imgs.hero.src)) heroVideo.poster = sized(imgs.hero.src, 1000);
  playVideo(heroVideo, site.video, document.getElementById('hero-media'));

  // Section videos: video-kit.js plays any <video data-vk> near the screen. The files come from
  // config.js (videos.sections); the photo in the same frame is the poster. No file: no video.
  const secVids = (site.videos && site.videos.sections) || {};
  document.querySelectorAll('video[data-vk-key]').forEach((v) => {
    const c = secVids[v.dataset.vkKey] || {};
    if (!c.sd && !c.hd) { v.remove(); return; }
    v.dataset.sd = c.sd || c.hd;
    v.dataset.hd = c.hd || c.sd;
    const img = v.parentNode.querySelector('img[data-img]');
    const ph = img && imgs[img.dataset.img];
    if (ph && ph.src) v.dataset.poster = sized(ph.src, 1000);
  });

  // Hero proof: the average of the reviews below, and a live open or closed note from openTimes
  const reviewsList = site.reviews || [];
  const rating = document.getElementById('proof-rating');
  if (rating && reviewsList.length) {
    const avg = reviewsList.reduce((t, r) => t + (Number(r.rating) || 5), 0) / reviewsList.length;
    rating.append(icon('star'), el('strong', null, avg.toFixed(1)), el('span', null, 'from sample reviews'));
    rating.hidden = false;
  }
  const openEl = document.getElementById('proof-open');
  const status = (() => {
    const t = site.openTimes;
    if (!t || t.length !== 7) return null;
    const now = new Date(), day = now.getDay(), cur = now.getHours() * 60 + now.getMinutes();
    const mins = (x) => { const [h, m] = x.split(':').map(Number); return h * 60 + m; };
    const fmt = (x) => { let [h, m] = x.split(':').map(Number); const ap = h >= 12 ? 'pm' : 'am'; h = h % 12 || 12; return m ? `${h}:${String(m).padStart(2, '0')} ${ap}` : `${h} ${ap}`; };
    if (t[day] && cur >= mins(t[day][0]) && cur < mins(t[day][1])) return { open: true, text: `Open now, till ${fmt(t[day][1])}` };
    const names = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    for (let i = 0; i < 8; i++) {
      const d = (day + i) % 7;
      if (!t[d] || (i === 0 && cur >= mins(t[d][0]))) continue;
      return { open: false, text: `Closed now, opens ${i === 0 ? 'today' : i === 1 ? 'tomorrow' : names[d]} at ${fmt(t[d][0])}` };
    }
    return null;
  })();
  if (openEl && status) {
    openEl.append(el('span', 'dot' + (status.open ? ' dot-on' : '')), document.createTextNode(status.text));
    openEl.hidden = false;
  }

  // Trust strip and the round badge in the hero
  const trust = document.getElementById('trust');
  const trustIcons = ['cash', 'swap', 'gift', 'truck'];
  (site.trust || []).forEach((t, i) => {
    const li = el('li');
    li.append(icon(trustIcons[i % trustIcons.length]), document.createTextNode(fill(t)));
    trust.appendChild(li);
  });
  const ring = document.getElementById('ring-text');
  if (ring) {
    const parts = (site.trust || []).slice(0, 3).map(fill);
    if (parts.length) {
      ring.textContent = parts.join('  +  ') + '  +  ';
      // Size the type so the words run once around the circle (r = 78), between 10 and 15 px.
      const fit = () => {
        const len = ring.getComputedTextLength(), room = 2 * Math.PI * 78 - 4;
        if (len) ring.parentNode.style.fontSize = Math.max(10, Math.min(15, 12.5 * room / len)).toFixed(2) + 'px';
      };
      fit();
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { ring.parentNode.style.fontSize = ''; fit(); });
    } else ring.closest('svg').hidden = true;
  }

  const hours = document.getElementById('hours');
  if (hours) (site.hours || []).forEach(([d, t]) => {
    const li = el('li');
    li.append(el('span', null, d), el('span', null, t));
    hours.appendChild(li);
  });

  // Forms with data-whatsapp send every filled field as one WhatsApp message.
  // Fields with an error line (aria-describedby) are checked inline; after WhatsApp opens, a success
  // panel (the .sent box right after the form) takes the form's place.
  document.querySelectorAll('form[data-whatsapp]').forEach((form) => {
    const fields = [...form.querySelectorAll('[aria-describedby]')];
    const check = (f) => {
      const errEl = document.getElementById(f.getAttribute('aria-describedby'));
      const bad = f.required && f.value.trim().length < 2;
      f.setAttribute('aria-invalid', String(bad));
      if (errEl) errEl.textContent = bad ? errEl.dataset.msg : '';
      return !bad;
    };
    fields.forEach((f) => {
      f.addEventListener('blur', () => { if (f.value) check(f); });
      f.addEventListener('input', () => { if (f.getAttribute('aria-invalid') === 'true') check(f); });
    });
    const sent = form.nextElementSibling && form.nextElementSibling.classList.contains('sent') ? form.nextElementSibling : null;
    if (sent) sent.querySelector('.btn-line').addEventListener('click', () => {
      form.reset();
      sent.hidden = true; form.hidden = false;
      (fields[0] || form).focus();
    });
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const bad = fields.filter((f) => !check(f));
      if (bad.length) { bad[0].focus(); return; }
      const lines = [...new FormData(form)].filter(([, v]) => String(v).trim()).map(([k, v]) => `${k}: ${String(v).trim()}`);
      const text = `${form.dataset.whatsapp}\n${lines.join('\n')}`;
      openWa(text);
      if (sent) {
        sent.querySelector('a').href = wa(text);
        form.hidden = true; sent.hidden = false; sent.focus();
      }
    });
  });

  window.SITE_LIVE = site;

  // ---------- products ----------
  const products = site.products || [];
  const byId = {};
  products.forEach((p) => { byId[p.id] = p; });
  const orderText = (p, size, extra) => [
    `Hello ${site.name}, I would like to order:`,
    `${p.name} (${rs(p.price)})`,
    size ? `Size: ${size}` : '',
    extra || '',
    `Please confirm the colour and the delivery time to ${site.city}.`,
  ].filter(Boolean).join('\n');
  const orderBtn = (label, onClick, cls) => {
    const b = el('button', 'btn ' + (cls || 'btn-ink'));
    b.type = 'button';
    b.append(icon('chat'), el('span', null, label));
    b.onclick = onClick;
    return b;
  };

  // New arrivals strip
  const na = document.getElementById('na-list');
  const fresh = products.filter((p) => p.isNew);
  if (!fresh.length) na.closest('section').hidden = true;
  fresh.forEach((p) => {
    const card = el('article', 'na');
    const ph = photo(p.img, 600);
    ph.appendChild(el('span', 'na-tag', 'New'));
    const b = orderBtn('Order on WhatsApp', () => openWa(orderText(p, '', 'From your new arrivals.')));
    b.setAttribute('aria-label', `Order ${p.name} on WhatsApp`);
    card.append(ph, el('h3', null, p.name), el('span', 'price', rs(p.price)), b);
    na.appendChild(card);
  });
  const scroller = (box, sel) => (dir) => () => {
    const card = box.querySelector(sel);
    if (card) box.scrollBy({ left: dir * (card.offsetWidth + 18), behavior: 'smooth' });
  };
  const naStep = scroller(na, '.na');
  document.getElementById('na-prev').onclick = naStep(-1);
  document.getElementById('na-next').onclick = naStep(1);

  // Catalogue with department filter
  const grid = document.getElementById('grid');
  const filters = document.getElementById('filters');
  const count = document.getElementById('count');
  const cats = site.categories || [];
  let current = 'All';
  function card(p) {
    const a = el('article', 'card');
    const body = el('div', 'card-foot');
    let select = null;
    if (p.sizes && p.sizes.length) {
      const lab = el('label', 'size-pick');
      lab.appendChild(document.createTextNode('Size'));
      select = el('select');
      select.appendChild(new Option('Choose size', ''));
      p.sizes.forEach((s) => select.appendChild(new Option(s, s)));
      lab.appendChild(select);
      body.appendChild(lab);
    }
    const b = orderBtn('Order', () => {
      if (select && !select.value) { select.focus(); select.setCustomValidity('Choose a size first'); select.reportValidity(); return; }
      openWa(orderText(p, select ? select.value : ''));
    });
    b.setAttribute('aria-label', `Order ${p.name} on WhatsApp`);
    b.lastChild.appendChild(el('span', 'lg', ' on WhatsApp')); // the short label fits two cards side by side on a phone
    if (select) select.onchange = () => select.setCustomValidity('');
    body.appendChild(b);
    a.append(photo(p.img, 600), el('p', 'card-cat', p.cat), el('h3', null, p.name), el('p', 'card-desc', p.desc), el('span', 'price', rs(p.price)), body);
    return a;
  }
  function renderGrid(animate) {
    grid.textContent = '';
    const list = current === 'All' ? products : products.filter((p) => p.cat === current);
    list.forEach((p) => { const c = card(p); c.style.viewTransitionName = 'p-' + p.id; grid.appendChild(c); });
    count.textContent = `${list.length} item${list.length === 1 ? '' : 's'}${current === 'All' ? ' in all departments' : ' in ' + current}`;
    if (animate) { grid.classList.remove('fade'); void grid.offsetWidth; grid.classList.add('fade'); }
  }
  [{ name: 'All' }].concat(cats).forEach((cat) => {
    const b = el('button', 'chip' + (cat.img ? '' : ' no-img'));
    b.type = 'button';
    b.setAttribute('aria-pressed', cat.name === current ? 'true' : 'false');
    if (cat.img) {
      const i = el('img');
      i.width = 38; i.height = 38; i.loading = 'lazy'; i.decoding = 'async';
      setImg(i, imgData(cat.img), 80);
      i.alt = '';
      b.appendChild(i);
    }
    b.appendChild(el('span', null, cat.name));
    b.onclick = () => {
      if (current === cat.name) return;
      current = cat.name;
      filters.querySelectorAll('.chip').forEach((x) => x.setAttribute('aria-pressed', x === b ? 'true' : 'false'));
      // View Transitions where supported: cards glide to their new places; else a quick fade
      if (document.startViewTransition && !reduce) document.startViewTransition(() => renderGrid(false));
      else renderGrid(true);
    };
    filters.appendChild(b);
  });
  renderGrid(false);

  // ---------- gift finder ----------
  const gf = site.giftFinder || {};
  const gfForm = document.getElementById('gf-form');
  const gfOut = document.getElementById('gf-out');
  const parcel = document.getElementById('parcel');
  const radios = (boxId, name, items, labelOf) => {
    const box = document.getElementById(boxId);
    items.forEach((it, i) => {
      const l = el('label', 'opt');
      const r = document.createElement('input');
      r.type = 'radio'; r.name = name; r.value = String(i); r.checked = i === 0;
      l.append(r, el('span', null, labelOf(it)));
      box.appendChild(l);
    });
  };
  const who = gf.who || [], budgets = gf.budgets || [], occs = gf.occasions || [];
  if (!who.length || !budgets.length || !(gf.ideas || []).length) document.getElementById('gifts').hidden = true;
  else {
    radios('gf-who', 'who', who, (w) => w.label);
    radios('gf-budget', 'budget', budgets, (b) => b.label);
    radios('gf-occ', 'occ', occs, (o) => o.label);
    const picked = (n, list) => list[Number((gfForm.querySelector(`input[name=${n}]:checked`) || {}).value) || 0];

    // Before the first search: a wrapped-gift picture waits where the ideas will appear.
    const placeholder = () => {
      gfOut.textContent = '';
      const ph = photo('giftRed', 600, 'gf-wait');
      gfOut.appendChild(ph);
      if (site.giftVideo && (site.giftVideo.sd || site.giftVideo.hd)) {
        const gv = document.createElement('video');
        gv.className = 'arch-video';
        gv.muted = true; gv.loop = true; gv.playsInline = true; gv.autoplay = true; gv.preload = 'metadata';
        ['muted', 'loop', 'playsinline', 'autoplay'].forEach((a) => gv.setAttribute(a, ''));
        gv.setAttribute('aria-hidden', 'true');
        gv.tabIndex = -1;
        if (imgs.giftRed && imgs.giftRed.src) gv.poster = sized(imgs.giftRed.src, 600);
        ph.appendChild(gv);
        playVideo(gv, site.giftVideo, ph);
      }
    };
    if (window.matchMedia('(min-width: 960px)').matches) placeholder();

    gfForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const w = picked('who', who), b = picked('budget', budgets), o = picked('occ', occs) || { id: '', label: '' };
      const ideas = (gf.ideas || [])
        .map((idea) => ({ idea, p: byId[idea.product] }))
        .filter(({ idea, p }) => p && (idea.for || []).includes(w.id) && p.price >= b.min && p.price <= b.max)
        .map((x) => ({ ...x, score: (x.idea.occasions || []).includes(o.id) ? 1 : 0 }))
        .sort((a, z) => z.score - a.score || a.p.price - z.p.price)
        .slice(0, 3);
      gfOut.textContent = '';
      parcel.classList.add('open');
      const forText = `For: ${w.label}\nBudget: ${b.label}\nOccasion: ${o.label}`;
      if (!ideas.length) {
        const box = el('div', 'gf-empty');
        box.append(
          el('p', 'gf-title', 'Nothing on this list yet'),
          el('p', null, `We have no listed gift for ${w.label.toLowerCase()} in ${b.label.toLowerCase()}. Send us the details and we suggest something from the shop, with photos.`),
          orderBtn('Ask us on WhatsApp', () => openWa(`Hello ${site.name}, please suggest a gift.\n${forText}`))
        );
        gfOut.appendChild(box);
        gfOut.focus();
        return;
      }
      gfOut.appendChild(el('p', 'gf-title', `Ideas for ${w.label.toLowerCase()}, ${o.label.toLowerCase()}`));
      const list = el('div', 'gf-list');
      const extra = el('div', 'gf-extra');
      const wrapL = el('label', 'check');
      const wrap = document.createElement('input');
      wrap.type = 'checkbox'; wrap.checked = true;
      wrapL.append(wrap, document.createTextNode('Gift wrap it, free'));
      const noteL = el('label', 'fld');
      noteL.appendChild(document.createTextNode('Card message (optional)'));
      const note = el('input');
      note.maxLength = 80;
      note.placeholder = 'Eid Mubarak, with love';
      noteL.appendChild(note);
      extra.append(wrapL, noteL);
      ideas.forEach(({ idea, p }) => {
        const it = el('article', 'idea');
        const body = el('div', 'idea-body');
        const b2 = orderBtn('Send this pick', () => openWa([
          `Hello ${site.name}, I would like this gift:`,
          `${p.name} (${rs(p.price)})`,
          forText,
          `Gift wrap: ${wrap.checked ? 'yes' : 'no'}`,
          note.value.trim() ? `Card message: ${note.value.trim()}` : '',
          `Please confirm delivery to ${site.city}.`,
        ].filter(Boolean).join('\n')));
        b2.setAttribute('aria-label', `Send ${p.name} on WhatsApp`);
        body.append(el('h4', null, p.name), el('span', 'price', rs(p.price)), el('p', null, idea.why || p.desc), b2);
        it.append(photo(p.img, 400), body);
        list.appendChild(it);
      });
      gfOut.append(list, extra);
      if (gf.wrapNote) gfOut.appendChild(el('p', 'fine', gf.wrapNote));
      gfOut.focus({ preventScroll: true });
      if (window.innerWidth < 960) gfOut.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  // ---------- delivery promises and size charts ----------
  const promises = document.getElementById('promises');
  (site.delivery || []).forEach((d) => {
    const li = el('li');
    const t = el('div');
    t.append(el('strong', null, fill(d.title)), el('p', null, fill(d.text)));
    li.append(icon(d.icon || 'check'), t);
    promises.appendChild(li);
  });
  const charts = {
    ladies: { head: ['EU', 'UK', 'Foot length'], tip: 'Measure your foot from heel to longest toe in the evening, then pick the nearest size.' },
    gents: { head: ['EU', 'UK', 'Foot length'], tip: 'Between two sizes? Take the bigger one. Exchange is free if it does not fit.' },
    bangles: { head: ['Size', 'Fits', 'Inside width'], tip: 'Not sure? Send us a photo of a bangle you already wear, next to a ruler.' },
  };
  const sizes = site.sizes || {};
  const sHead = document.getElementById('size-head'), sBody = document.getElementById('size-body');
  const tip = document.getElementById('size-tip'), panel = document.getElementById('size-panel');
  const tabs = [...document.querySelectorAll('#size-tabs [role=tab]')];
  function showChart(key, animate) {
    const ch = charts[key], rows = sizes[key] || [];
    sHead.textContent = ''; sBody.textContent = '';
    const hr = el('tr');
    ch.head.forEach((h) => { const th = el('th', null, h); th.scope = 'col'; hr.appendChild(th); });
    sHead.appendChild(hr);
    rows.forEach((r) => { const tr = el('tr'); r.forEach((v) => tr.appendChild(el('td', null, v))); sBody.appendChild(tr); });
    tip.textContent = ch.tip;
    tabs.forEach((t) => { t.setAttribute('aria-selected', t.dataset.chart === key ? 'true' : 'false'); t.tabIndex = t.dataset.chart === key ? 0 : -1; });
    panel.setAttribute('aria-labelledby', 'st-' + key);
    const table = panel.querySelector('table');
    if (animate) { table.classList.remove('fade'); void table.offsetWidth; table.classList.add('fade'); }
  }
  tabs.forEach((t, i) => {
    if (!(sizes[t.dataset.chart] || []).length) t.hidden = true;
    t.onclick = () => showChart(t.dataset.chart, true);
    t.onkeydown = (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      const vis = tabs.filter((x) => !x.hidden);
      const n = vis[(vis.indexOf(t) + (e.key === 'ArrowRight' ? 1 : vis.length - 1)) % vis.length];
      n.focus(); showChart(n.dataset.chart, true);
    };
  });
  const firstChart = tabs.find((t) => !t.hidden);
  if (firstChart) showChart(firstChart.dataset.chart, false);
  else document.querySelector('.sizes').hidden = true;

  // ---------- reviews ----------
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
    f.append(stars(Math.max(1, Math.min(5, Number(r.rating) || 5))), el('blockquote', null, fill(r.text)), cap);
    rv.appendChild(f);
  });
  if (!(site.reviews || []).length) rv.closest('section').hidden = true;
  const rvStep = scroller(rv, '.review');
  document.getElementById('rv-prev').onclick = rvStep(-1);
  document.getElementById('rv-next').onclick = rvStep(1);

  // ---------- sticky header and reveal on scroll ----------
  const bar = document.getElementById('bar');
  const hero = document.querySelector('.hero');
  if ('IntersectionObserver' in window) {
    // The header and the phone dock appear once the hero (with its own buttons) has scrolled away
    new IntersectionObserver(([e]) => {
      bar.classList.toggle('show', !e.isIntersecting);
      document.body.classList.toggle('past-hero', !e.isIntersecting);
    }, { rootMargin: '-80px 0px 0px 0px' }).observe(hero);
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.reveal').forEach((r) => { if (reduce) r.classList.add('in'); else io.observe(r); });
  } else {
    bar.classList.add('show');
    document.body.classList.add('past-hero');
    document.querySelectorAll('.reveal').forEach((r) => r.classList.add('in'));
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
