// Applies config.js and the link (?name=&city=&phone=) to the page, then builds the lookbook,
// the four-step stitching order and the rate card. Every form opens WhatsApp.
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
    site.whatsapp = digits.startsWith('0') ? '92' + digits.slice(1) : digits;
  }
  const nameFromLink = !!(q.get('name') || '').trim();
  const photos = site.photos || {};

  document.title = `${site.name} · ${site.city}`;
  document.querySelectorAll('[data-field]').forEach((el) => {
    const v = site[el.dataset.field];
    if (v != null) el.textContent = v; // textContent: link values can never inject HTML
  });
  if (nameFromLink) { const e = document.getElementById('emailline'); if (e) e.hidden = true; }

  const wa = (text) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
  // After a form opens WhatsApp: show a visible confirmation with a link to open it again.
  function sent(form, text) {
    const url = wa(text);
    window.open(url, '_blank', 'noopener'); // the "Open it again" link below covers a blocked tab
    const box = form.querySelector('.sent');
    if (!box) return;
    box.querySelector('.sent-link').href = url;
    box.hidden = false;
    box.classList.remove('pop'); void box.offsetWidth; box.classList.add('pop');
  }
  document.querySelectorAll('[data-link]').forEach((a) => {
    const kind = a.dataset.link;
    if (kind === 'whatsapp') a.href = wa(`Hello ${site.name}, I found you on your website.`);
    if (kind === 'call') a.href = `tel:${site.phone.replace(/[^\d+]/g, '')}`;
    if (kind === 'email') a.href = `mailto:${site.email}`;
  });
  const map = document.getElementById('maplink');
  if (map) map.href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(site.name + ' ' + site.city);

  const root = document.documentElement.style;
  const c = site.colors || {};
  [['--primary', c.primary], ['--dark', c.dark], ['--light', c.light], ['--gold', c.gold]].forEach(([k, v]) => v && root.setProperty(k, v));

  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  const SVGNS = 'http://www.w3.org/2000/svg';
  const icon = (id) => { const s = document.createElementNS(SVGNS, 'svg'); s.setAttribute('class', 'ic'); s.setAttribute('aria-hidden', 'true'); const u = document.createElementNS(SVGNS, 'use'); u.setAttribute('href', '#i-' + id); s.appendChild(u); return s; };
  const pkr = (n) => 'Rs ' + Number(n).toLocaleString('en-US');

  // Unsplash-style sizing: base URL + width. Other hosts are used as they are.
  const sized = (url, w) => /images\.unsplash\.com/.test(url) ? `${url.split('?')[0]}?w=${w}&q=70&auto=format&fit=crop` : url;
  const srcset = (url) => /images\.unsplash\.com/.test(url) ? [600, 1000, 1600].map((w) => `${sized(url, w)} ${w}w`).join(', ') : '';
  function setImg(img, url, w, sizes) {
    if (!img || !url) return;
    img.src = sized(url, w);
    const ss = srcset(url); if (ss) { img.srcset = ss; img.sizes = sizes; }
  }
  function makeImg(url, alt, w, h, sizes) {
    const i = el('img'); i.alt = alt || ''; i.width = w; i.height = h; i.loading = 'lazy'; i.decoding = 'async';
    setImg(i, url, 600, sizes); return i;
  }
  const hero = document.getElementById('heroImg');
  if (hero && photos.hero && !hero.src.startsWith(photos.hero.split('?')[0])) setImg(hero, photos.hero, 1000, '100vw');
  setImg(document.getElementById('measureImg'), photos.measure, 600, '(min-width: 960px) 32vw, 100vw');
  setImg(document.getElementById('fabricsImg'), photos.fabrics, 1000, '(min-width: 760px) 38vw, 100vw');
  setImg(document.getElementById('craftImg'), photos.craft, 1000, '(min-width: 760px) 46vw, 100vw');
  const at = document.getElementById('atelier');
  const vids = site.videos || {};
  const atelierPhotos = photos.atelier || [];
  // With a workshop video, the first workshop photo becomes its poster; without one, every photo shows.
  const workTile = at && at.querySelector('.ph-video');
  const useWorkVideo = !!(vids.workshop && vids.workshop.sd && atelierPhotos.length);
  if (workTile && !useWorkVideo) workTile.remove();
  // The first workshop photo sits under the video: it shows until the video plays, or for good without it.
  if (workTile && useWorkVideo) workTile.prepend(makeImg(atelierPhotos[0].src, atelierPhotos[0].alt, 600, 700, '(min-width: 760px) 30vw, 50vw'));
  if (at) atelierPhotos.slice(useWorkVideo ? 1 : 0).forEach((p) => { const d = el('div', 'ph'); d.appendChild(makeImg(p.src, p.alt, 600, 700, '(min-width: 760px) 30vw, 50vw')); at.appendChild(d); });

  // Hero look card (laptops): one look from the lookbook, linking to it.
  const look = (site.items || [])[Number(site.heroLook) || 0];
  const lookCard = document.getElementById('heroLook');
  if (lookCard && look) {
    setImg(document.getElementById('heroLookImg'), look.img, 600, '240px');
    document.getElementById('heroLookImg').alt = look.alt || look.name;
    document.getElementById('heroLookName').textContent = look.name;
    document.getElementById('heroLookPrice').textContent = 'Rs ' + Number(look.price).toLocaleString('en-US');
  } else if (lookCard) lookCard.remove();

  // ---- Background videos: SD on phones, HD above 768 px; none with reduced motion or data saver ----
  // The photo under each video stays visible until the video really plays, so the hero is never empty.
  const quietMode = matchMedia('(prefers-reduced-motion: reduce)').matches || !!(navigator.connection && navigator.connection.saveData);
  function bgVideo(video, clip, poster) {
    if (!video) return;
    const toggle = document.querySelector(`.vid-toggle[data-video="${video.id}"]`);
    const drop = () => { video.removeAttribute('src'); video.remove(); if (toggle) toggle.remove(); };
    if (quietMode || !clip || !clip.sd || !('IntersectionObserver' in window)) { drop(); return; }
    if (poster) video.poster = poster;
    let started = false, userPaused = false;
    video.muted = true;
    video.addEventListener('playing', () => { video.classList.add('on'); if (toggle) toggle.hidden = false; });
    video.addEventListener('error', drop);
    const play = () => { const p = video.play(); if (p && p.catch) p.catch(() => {}); };
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        if (!started) { started = true; video.src = matchMedia('(max-width: 767px)').matches ? clip.sd : (clip.hd || clip.sd); video.load(); }
        if (!userPaused) play();
      } else if (started) video.pause();
    }, { rootMargin: '120px 0px' }).observe(video);
    if (toggle) toggle.addEventListener('click', () => {
      // With a hero playlist (video-kit.js) another clip may be showing: the kit pauses/plays the right one
      if (video.vkToggle) userPaused = video.vkToggle();
      else { userPaused = !video.paused; if (userPaused) video.pause(); else play(); }
      toggle.setAttribute('aria-label', (userPaused ? 'Play' : 'Pause') + (video.id === 'heroVideo' ? ' the background video' : ' the workshop video'));
      toggle.querySelector('use').setAttribute('href', userPaused ? '#i-play' : '#i-pause');
    });
  }
  bgVideo(document.getElementById('heroVideo'), vids.hero, photos.hero ? sized(photos.hero, 1000) : '');
  bgVideo(document.getElementById('workVideo'), useWorkVideo ? vids.workshop : null, useWorkVideo ? sized(atelierPhotos[0].src, 1000) : '');

  // Section videos (played by video-kit.js): clips come from config.js videos.sections; the photo under
  // each one is its poster and stays visible until the clip plays. No clip in config: no video.
  const secClips = vids.sections || {};
  const secPosters = { order: photos.measure, rates: photos.fabrics };
  document.querySelectorAll('video[data-section]').forEach((v) => {
    const clip = secClips[v.dataset.section];
    if (!clip || !(clip.sd || clip.hd)) { v.remove(); return; }
    if (clip.sd) v.dataset.sd = clip.sd;
    if (clip.hd) v.dataset.hd = clip.hd;
    const poster = secPosters[v.dataset.section];
    if (poster) v.dataset.poster = sized(poster, 1000);
  });

  // Soft placeholder until each photo has loaded (no flash of half-drawn images).
  function markLoaded(img) {
    if (img.dataset.watch) return; img.dataset.watch = '1';
    const done = () => img.classList.add('ok');
    if (img.complete && img.naturalWidth) done(); else { img.addEventListener('load', done); img.addEventListener('error', done); }
  }
  const watchImgs = (root) => root.querySelectorAll('img').forEach(markLoaded);
  watchImgs(document);

  // Hero trust strip, with today's opening time worked out from openHours.
  function openLine() {
    const now = new Date(), oh = site.openHours || [];
    const fmt = (h) => { const hh = h % 12 || 12; return `${hh} ${h < 12 || h === 24 ? 'am' : 'pm'}`; };
    const today = oh[now.getDay()], hr = now.getHours() + now.getMinutes() / 60;
    if (today && hr < today[1]) return hr >= today[0] ? `Open today till ${fmt(today[1])}` : `Opens today at ${fmt(today[0])}`;
    for (let i = 1; i <= 7; i++) { const d = oh[(now.getDay() + i) % 7]; if (d) return `Closed now, opens ${i === 1 ? 'tomorrow' : 'soon'} at ${fmt(d[0])}`; }
    return 'Call us for timings';
  }
  const trust = document.getElementById('trust');
  const rated = (site.reviews || []).filter((r) => r.stars);
  if (trust && rated.length) {
    const avg = rated.reduce((a, r) => a + Math.max(0, Math.min(5, r.stars)), 0) / rated.length;
    const li = el('li', 'trust-rating');
    li.append(icon('star'), el('span', '', `${avg.toFixed(1)} from ${rated.length} sample reviews`));
    trust.appendChild(li);
  }
  if (trust) (site.trust || []).forEach((t) => { const li = el('li'); li.append(icon(t.icon), el('span', '', t.text === '{open}' ? openLine() : t.text)); trust.appendChild(li); });

  // Hours and Eid note
  const hours = document.getElementById('hours');
  if (hours) (site.hours || []).forEach(([d, t]) => hours.append(el('dt', '', d), el('dd', '', t)));
  const en = document.getElementById('eidnote'); if (en) en.textContent = site.eidNote || '';

  // Generic forms: every filled field becomes one WhatsApp message.
  document.querySelectorAll('form[data-whatsapp]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const err = form.querySelector('.err');
      const missing = [...form.elements].find((f) => f.required && !f.value.trim());
      if (missing) { if (err) err.hidden = false; missing.focus(); return; }
      if (err) err.hidden = true;
      const lines = [...new FormData(form)].filter(([, v]) => String(v).trim()).map(([k, v]) => `${k}: ${v}`);
      sent(form, `${form.dataset.whatsapp}\n${lines.join('\n')}`);
    });
    form.addEventListener('input', () => { const err = form.querySelector('.err'); if (err && !err.hidden && [...form.elements].every((f) => !f.required || f.value.trim())) err.hidden = true; });
  });

  // ---- Feature 1: the lookbook with category filter ----
  const catEl = document.getElementById('catalogue'), filtEl = document.getElementById('filters');
  const items = site.items || [];
  let activeCat = 'All';
  function drawLooks() {
    catEl.textContent = '';
    items.filter((i) => activeCat === 'All' || i.cat === activeCat).forEach((i, n) => {
      const fig = el('figure', 'look reveal in');
      const a = el('a');
      a.href = wa(`Hello ${site.name}, I would like to order: ${i.name} (${i.cat}), ${pkr(i.price)}. Is it available in my size?`);
      a.target = '_blank'; a.rel = 'noopener'; a.setAttribute('aria-label', `Order ${i.name}, ${pkr(i.price)}, on WhatsApp`);
      const frame = el('div', 'look-frame');
      frame.appendChild(makeImg(i.img, i.alt || i.name, 600, 800, '(min-width: 760px) 34vw, 50vw'));
      frame.appendChild(el('span', 'no', `Look ${String(n + 1).padStart(2, '0')}`));
      const cta = el('span', 'look-cta'); cta.append(icon('wa'), el('span', '', 'Order this look')); frame.appendChild(cta);
      const cap = el('figcaption');
      cap.append(el('span', 'look-cat', i.cat), el('h3', '', i.name));
      if (i.note) cap.appendChild(el('p', 'look-note', i.note));
      cap.appendChild(el('p', 'look-price', pkr(i.price)));
      a.append(frame, cap); fig.appendChild(a); catEl.appendChild(fig);
    });
  }
  if (filtEl && catEl) {
    ['All'].concat(site.categories || []).forEach((cat) => {
      const count = cat === 'All' ? items.length : items.filter((i) => i.cat === cat).length;
      if (!count) return;
      const b = el('button', '', cat); b.type = 'button'; b.setAttribute('aria-pressed', String(cat === 'All'));
      const sup = el('sup', '', String(count)); sup.setAttribute('aria-label', `${count} looks`); b.appendChild(sup);
      b.addEventListener('click', () => {
        if (activeCat === cat) return;
        activeCat = cat;
        filtEl.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
        const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduce) { drawLooks(); watchImgs(catEl); return; }
        if (document.startViewTransition) { document.startViewTransition(() => { drawLooks(); watchImgs(catEl); }); return; }
        catEl.classList.add('swap');
        setTimeout(() => { drawLooks(); watchImgs(catEl); catEl.classList.remove('swap'); }, 220);
      });
      filtEl.appendChild(b);
    });
    drawLooks(); watchImgs(catEl);
  }

  // ---- Feature 3: rate card ----
  const garments = site.garments || [];
  const surcharge = Number(site.urgentSurchargePercent) || 0;
  const days = (n) => n + (n === 1 ? ' day' : ' days');
  const rl = document.getElementById('ratelist');
  if (rl) garments.forEach((g) => {
    const grp = el('div', 'rate-group');
    const h = el('h3', '', g.name); h.appendChild(el('small', '', `${days(g.normal)}, urgent ${days(g.urgent)}`));
    grp.appendChild(h);
    g.styles.forEach(([s, p]) => { const r = el('div', 'rate-row'); r.append(el('span', '', s), el('span', 'lead'), el('span', 'amt', pkr(p))); grp.appendChild(r); });
    rl.appendChild(grp);
  });
  const rn = document.getElementById('ratesnote');
  if (rn) rn.textContent = `Rates are for stitching only; fabric is extra. Urgent orders add ${surcharge}% to the rate. Days are working days (Sunday off).`;

  // ---- Feature 2: four-step stitching order with a live estimate ----
  const form = document.getElementById('stitch');
  if (form && garments.length) {
    const steps = [...form.querySelectorAll('.step')], stepBtns = [...form.querySelectorAll('[data-go]')];
    const prev = document.getElementById('prevStep'), next = document.getElementById('nextStep'), send = document.getElementById('sendOrder');
    const fill = document.getElementById('threadFill');
    const gWrap = document.getElementById('garmentTiles'), sWrap = document.getElementById('styleChips'), fWrap = document.getElementById('fabricChips');
    const mEl = document.getElementById('measure'), need = document.getElementById('needby');
    const est = document.getElementById('estimate'), warn = document.getElementById('eid'), ticket = document.getElementById('ticket');
    const nm = document.getElementById('cname'), nameErr = document.getElementById('nameErr');
    const gIcons = { 'ladies-suit': 'needle', 'gents-sk': 'scissors', kurta: 'scissors', bridal: 'needle', alteration: 'tape' };
    let current = 0, state = {}, lastPrice = 0;
    // Counts the estimate from the old price to the new one (skipped with reduced motion).
    function countTo(node, from, to) {
      if (!from || from === to || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const t0 = performance.now(), dur = 420;
      const step = (t) => { const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3); node.textContent = pkr(Math.round((from + (to - from) * e) / 10) * 10); if (k < 1 && node.isConnected) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    }

    const radio = (name, value, checked) => { const i = el('input'); i.type = 'radio'; i.name = name; i.value = value; i.checked = !!checked; return i; };
    const val = (name) => { const r = form.querySelector(`input[name="${name}"]:checked`); return r ? r.value : null; };

    garments.forEach((g, i) => {
      const from = Math.min(...g.styles.map((s) => s[1]));
      const lab = el('label', 'tile'), box = el('span', 'tile-box'), txt = el('span');
      txt.append(el('span', 'tile-name', g.name), el('span', 'tile-meta', `from ${pkr(from)} · ${days(g.normal)}`));
      const tick = el('span', 'tile-tick'); tick.appendChild(icon('check'));
      box.append(icon(gIcons[g.id] || 'needle'), txt, tick);
      lab.append(radio('garment', i, i === 0), box); gWrap.appendChild(lab);
    });
    (site.fabricOptions || []).forEach((f, i) => { const lab = el('label', 'chip'); lab.append(radio('fabric', f, i === 0), el('span', '', f)); fWrap.appendChild(lab); });
    const tl = document.getElementById('tips'); (site.tips || []).forEach((t) => tl.appendChild(el('li', '', t)));
    document.getElementById('urgentLabel').textContent = `Urgent (+${surcharge}%)`;
    const eh = document.getElementById('eidHint'); if (eh) eh.textContent = site.eidNote || '';

    const fmtDate = (d) => d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
    const iso = (d) => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    // Add working days, skipping Sundays.
    function addDays(n) { const d = new Date(); while (n > 0) { d.setDate(d.getDate() + 1); if (d.getDay() !== 0) n--; } return d; }
    need.min = iso(new Date());

    function drawGarment() {
      const g = garments[val('garment')];
      const keep = {}; mEl.querySelectorAll('input').forEach((i) => { keep[i.name] = i.value; });
      mEl.textContent = '';
      g.fields.forEach((f) => {
        const l = el('label', '', f); const i = el('input');
        i.name = f; i.type = 'number'; i.min = '0'; i.max = '120'; i.step = '0.25'; i.inputMode = 'decimal'; i.value = keep[f] || ''; i.placeholder = 'in';
        l.appendChild(i); mEl.appendChild(l);
      });
      sWrap.textContent = '';
      g.styles.forEach(([s, p], i) => { const lab = el('label', 'chip'); lab.append(radio('style', i, i === 0), el('span', '', `${s} · ${pkr(p)}`)); sWrap.appendChild(lab); });
    }
    function update() {
      const g = garments[val('garment')], st = g.styles[val('style')] || g.styles[0];
      const urgent = val('speed') === 'urgent';
      const price = Math.round(st[1] * (urgent ? 1 + surcharge / 100 : 1) / 10) * 10;
      const n = urgent ? g.urgent : g.normal, ready = addDays(n);
      const measured = [...mEl.querySelectorAll('input')].filter((i) => i.value.trim()).length;
      state = { price, n, ready, urgent, style: st[0], g, fabric: val('fabric') };
      ticket.textContent = '';
      [['Garment', g.name], ['Style', st[0]], ['Fabric', state.fabric || ''], ['Measurements', measured ? `${measured} of ${g.fields.length} sent` : 'At the shop'], ['Speed', urgent ? 'Urgent' : 'Normal']]
        .forEach(([k, v]) => ticket.append(el('dt', '', k), el('dd', '', v)));
      est.textContent = '';
      const priceEl = el('span', 'price', pkr(price)); countTo(priceEl, lastPrice, price); lastPrice = price;
      est.append(priceEl, el('span', 'when', `Ready in about ${n} working ${n === 1 ? 'day' : 'days'}, around ${fmtDate(ready)}${urgent ? `. Includes ${surcharge}% urgent charge.` : '.'}`));
      const d = need.value ? new Date(need.value + 'T00:00:00') : null;
      let msg = '';
      if (d && d < new Date(iso(ready) + 'T00:00:00')) msg = `Your date is earlier than our ${urgent ? 'urgent' : 'normal'} time. ${urgent ? 'Message us first and we will tell you honestly if it is possible.' : 'Choose Urgent, or pick a later date.'}`;
      warn.hidden = !msg; warn.textContent = msg;
    }
    function go(i, focus) {
      current = Math.max(0, Math.min(steps.length - 1, i));
      steps.forEach((s, n) => { s.hidden = n !== current; });
      stepBtns.forEach((b, n) => { if (n === current) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); b.classList.toggle('done', n < current); });
      fill.style.width = (current / (steps.length - 1)) * 100 + '%';
      prev.hidden = current === 0; next.hidden = current === steps.length - 1; send.hidden = current !== steps.length - 1;
      if (focus) { const lg = steps[current].querySelector('legend'); if (lg) lg.focus({ preventScroll: true }); form.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }
    }
    form.addEventListener('change', (e) => { if (e.target.name === 'garment') drawGarment(); update(); });
    form.addEventListener('input', (e) => { if (e.target.closest('#measure')) update(); if (e.target === nm && nm.value.trim()) nameErr.hidden = true; });
    stepBtns.forEach((b) => b.addEventListener('click', () => go(Number(b.dataset.go), true)));
    prev.addEventListener('click', () => go(current - 1, true));
    next.addEventListener('click', () => go(current + 1, true));
    drawGarment(); update(); go(0, false);

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (current !== steps.length - 1) { go(current + 1, true); return; }
      if (!nm.value.trim()) { nameErr.hidden = false; nm.focus(); return; }
      nameErr.hidden = true;
      update();
      const lines = [`New stitching order for ${site.name}`, `Name: ${nm.value.trim()}`, `Garment: ${state.g.name}`, `Style: ${state.style}`, `Fabric: ${state.fabric}`,
        `Speed: ${state.urgent ? 'Urgent' : 'Normal'}`, `Estimate: ${pkr(state.price)}, ready about ${fmtDate(state.ready)}`];
      if (need.value) lines.push(`Needed by: ${need.value}`);
      const m = [...mEl.querySelectorAll('input')].filter((i) => i.value.trim()).map((i) => `${i.name} ${i.value}"`);
      lines.push('Measurements (inches): ' + (m.length ? m.join(', ') : 'will give at the shop'));
      const notes = document.getElementById('cnotes').value.trim(); if (notes) lines.push('Notes: ' + notes);
      sent(form, lines.join('\n'));
    });
  }

  // ---- Reviews: sample masonry with SVG stars ----
  const rv = document.getElementById('revlist');
  function stars(n) {
    const w = el('div', 'stars'); w.setAttribute('role', 'img'); w.setAttribute('aria-label', `${n} out of 5 stars`);
    for (let i = 0; i < 5; i++) {
      const s = document.createElementNS(SVGNS, 'svg'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true');
      const p = document.createElementNS(SVGNS, 'path');
      p.setAttribute('d', 'M12 3.2l2.6 5.5 6 .7-4.4 4.1 1.2 6-5.4-3-5.4 3 1.2-6L3.4 9.4l6-.7z');
      p.setAttribute('fill', i < n ? 'currentColor' : 'none'); p.setAttribute('stroke', 'currentColor'); p.setAttribute('stroke-width', '1.4'); p.setAttribute('stroke-linejoin', 'round');
      s.appendChild(p); w.appendChild(s);
    }
    return w;
  }
  if (rv) (site.reviews || []).forEach((r) => {
    const card = el('figure', 'review reveal'); const bq = el('blockquote', '', r.text);
    const cap = el('figcaption'); cap.append(el('p', 'review-who', r.who), el('p', 'review-flag', 'Sample review: replace with a real one'));
    card.append(stars(Math.max(0, Math.min(5, r.stars || 5))), bq, cap); rv.appendChild(card);
  });

  // ---- Sticky header, mobile bar, reveal on scroll ----
  const bar = document.getElementById('bar'), heroEl = document.querySelector('.hero');
  const mbar = document.getElementById('mbar');
  document.body.classList.add('has-mbar');
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => { bar.classList.toggle('show', !e.isIntersecting); mbar.classList.toggle('show', !e.isIntersecting); }, { rootMargin: '-120px 0px 0px 0px' }).observe(heroEl);
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.reveal:not(.in)').forEach((n) => io.observe(n));
  } else {
    bar.classList.add('show'); mbar.classList.add('show');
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
