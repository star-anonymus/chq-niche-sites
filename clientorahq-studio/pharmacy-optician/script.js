// Applies config.js and the link (?name=&city=&phone=) to the page, then builds the pharmacy and optician features.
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
  const kind = site.kind || 'Pharmacy and optician';

  document.title = `${site.name} | ${kind} in ${site.city}`;
  document.querySelectorAll('[data-field]').forEach((el) => {
    const v = site[el.dataset.field];
    if (v != null) el.textContent = v; // textContent: link values can never inject HTML
  });
  const addr = document.getElementById('addr');
  if (addr) addr.textContent = [site.address, site.city].filter(Boolean).join(', ');
  if (!site.email) {
    const el = document.getElementById('email-line');
    if (el) el.hidden = true;
  }

  const wa = (text) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
  const openWa = (text) => window.open(wa(text), '_blank', 'noopener');
  document.querySelectorAll('[data-link]').forEach((a) => {
    const k = a.dataset.link;
    if (k === 'whatsapp') { a.href = wa(`Hello ${site.name}, I found you on your website.`); a.target = '_blank'; a.rel = 'noopener'; }
    if (k === 'call') a.href = `tel:${phoneDigits}`;
    if (k === 'email' && site.email) a.href = `mailto:${site.email}`;
  });

  const map = document.getElementById('map-link');
  if (map) map.href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(`${site.name} ${site.city}`);

  const c = site.colors || {};
  const root = document.documentElement.style;
  if (c.primary) root.setProperty('--primary', c.primary);
  if (c.accent) root.setProperty('--accent', c.accent);
  if (c.warm) root.setProperty('--warm', c.warm);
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
  const icon = (id) => {
    const s = svgEl('svg', { class: 'ic', 'aria-hidden': 'true' });
    s.appendChild(svgEl('use', { href: '#i-' + id }));
    return s;
  };
  // Unsplash photos get a size; other URLs (the shop's own photos) are used as they are.
  const isU = (src) => /^https:\/\/images\.unsplash\.com\//.test(src);
  const sized = (src, w) => (isU(src) ? `${src}?w=${w}&q=70&auto=format&fit=crop` : src);
  function setImg(img, data, max, sizes) {
    if (!img || !data || !data.src) return;
    img.alt = data.alt || '';
    if (isU(data.src)) {
      if (max <= 600) {
        img.srcset = `${sized(data.src, max)} 1x, ${sized(data.src, max * 2)} 2x`;
      } else {
        img.srcset = [600, 1000, 1600].map((w) => `${sized(data.src, w)} ${w}w`).join(', ');
        img.sizes = sizes || '100vw';
      }
    }
    img.src = sized(data.src, max);
  }
  // Blur-up: photos fade in over their tinted placeholder once loaded.
  function trackLoad(img) {
    const done = () => img.classList.add('is-loaded');
    if (img.complete && img.naturalWidth) done();
    else { img.addEventListener('load', done); img.addEventListener('error', () => img.classList.add('is-failed')); }
  }
  const imgs = site.images || {};
  const heroImg = document.getElementById('hero-img');
  setImg(heroImg, imgs.hero, 1600, '100vw');
  document.querySelectorAll('img[data-img]').forEach((img) => {
    if (img.id === 'hero-img') return;
    const w = Number(img.dataset.w) || 1000;
    setImg(img, imgs[img.dataset.img], w, w >= 1600 ? '100vw' : '(min-width: 960px) 45vw, 100vw');
  });
  document.querySelectorAll('img').forEach(trackLoad);

  // ---------- background videos (Pexels clips from config.js) ----------
  // No video at all for reduced motion or data saver: the photo stays. A failed video leaves the photo showing.
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const saveData = !!(navigator.connection && navigator.connection.saveData);
  function mountVideo(v, clip, posterImg) {
    if (!v) return;
    if (!clip || !(clip.sd || clip.hd) || reduce || saveData) { v.remove(); return; }
    const small = window.matchMedia('(max-width: 767px)').matches;
    if (posterImg && posterImg.currentSrc) v.poster = posterImg.currentSrc;
    else if (posterImg && posterImg.src) v.poster = posterImg.src;
    v.muted = true; v.defaultMuted = true; v.setAttribute('aria-hidden', 'true');
    v.addEventListener('playing', () => v.classList.add('on'));
    v.addEventListener('error', () => v.remove());
    const src = small ? (clip.sd || clip.hd) : (clip.hd || clip.sd);
    // The file loads only when its section comes near the screen, and pauses when it leaves.
    const play = () => { if (!v.src) v.src = src; const p = v.play(); if (p && p.catch) p.catch(() => {}); };
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([e]) => { if (e.isIntersecting) play(); else if (v.src) v.pause(); }, { threshold: 0 }).observe(v.parentNode);
    } else play();
  }
  const vids = site.videos || {};
  mountVideo(document.getElementById('hero-video'), vids.hero, heroImg);
  mountVideo(document.getElementById('eyes-video'), vids.eyes, document.getElementById('eyes-img'));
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

  const toast = document.getElementById('toast');
  let toastTimer;
  function say(text) {
    toast.textContent = text;
    toast.hidden = false;
    toast.classList.remove('show'); void toast.offsetWidth; toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toast.hidden = true; }, 2600);
  }

  // Trust strip
  const trust = document.getElementById('trust');
  const trustIcons = ['bike', 'store', 'eye', 'check'];
  const rated = (site.reviews || []).map((r) => Math.max(1, Math.min(5, Number(r.rating) || 5)));
  const avg = rated.length ? rated.reduce((a, b) => a + b, 0) / rated.length : 0;
  if (avg) {
    const li = el('li', 'trust-rate');
    li.append(icon('star'), el('strong', null, avg.toFixed(1)), document.createTextNode(` from ${rated.length} sample reviews`));
    trust.appendChild(li);
  }
  (site.trust || []).forEach((t, i) => {
    const li = el('li');
    li.append(icon(trustIcons[i % trustIcons.length]), document.createTextNode(t));
    trust.appendChild(li);
  });

  // After WhatsApp opens, the form shows what happened and how to change it.
  function sent(form, title, text) {
    let box = form.querySelector('.sent');
    if (!box) {
      box = el('div', 'sent');
      box.setAttribute('role', 'status');
      const ic = el('span', 'sent-ic'); ic.appendChild(icon('check'));
      const back = el('button', 'btn btn-line btn-sm', 'Edit and send again');
      back.type = 'button';
      back.onclick = () => { box.hidden = true; form.classList.remove('is-sent'); const f = form.querySelector('textarea, input:not([type=radio]):not([type=checkbox])'); if (f) f.focus(); };
      box.append(ic, el('strong'), el('p'), back);
      form.appendChild(box);
    }
    box.querySelector('strong').textContent = title;
    box.querySelector('p').textContent = text;
    box.hidden = false;
    form.classList.add('is-sent');
    box.querySelector('button').focus({ preventScroll: true });
    box.querySelector('.sent-ic').scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' });
  }
  // Inline messages under a field; cleared as soon as the person types.
  function flag(input, msg) {
    const wrap = input.closest('.fld') || input.parentNode;
    let m = wrap.querySelector('.fld-err');
    if (!msg) { if (m) m.remove(); input.removeAttribute('aria-invalid'); return; }
    if (!m) { m = el('span', 'fld-err'); m.id = (input.id || input.name) + '-msg'; wrap.appendChild(m); }
    m.textContent = msg;
    input.setAttribute('aria-invalid', 'true');
    input.setAttribute('aria-describedby', m.id);
  }
  document.addEventListener('input', (e) => { if (e.target.getAttribute && e.target.getAttribute('aria-invalid')) flag(e.target, ''); });

  // Forms with data-whatsapp send every filled field as one WhatsApp message.
  document.querySelectorAll('form[data-whatsapp]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let bad = null;
      form.querySelectorAll('[required]').forEach((f) => {
        if (!f.value.trim()) { flag(f, f.name === 'Question' ? 'Write your question.' : 'Add your name.'); bad = bad || f; } else flag(f, '');
      });
      if (bad) { bad.focus(); return; }
      const lines = [...new FormData(form)].filter(([, v]) => String(v).trim()).map(([k, v]) => `${k}: ${v}`);
      openWa(`${form.dataset.whatsapp}\n${lines.join('\n')}`);
      sent(form, 'WhatsApp opened with your question', 'Press send in WhatsApp to reach the pharmacist.');
    });
  });

  window.SITE_LIVE = site;

  // ---------- pharmacist on duty ----------
  const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const duty = site.duty || [];
  const mins = (t) => { const [h, m] = String(t).split(':').map(Number); return h * 60 + (m || 0); };
  const clock = (t) => {
    const total = mins(t) % 1440, h = Math.floor(total / 60), m = total % 60;
    if (total === 0) return '12:00 midnight';
    if (total === 720) return '12:00 noon';
    return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'am' : 'pm'}`;
  };
  function dutyState(now) {
    const d = now.getDay(), m = now.getHours() * 60 + now.getMinutes();
    const span = (day) => {
      const w = duty[(day + 7) % 7];
      if (!w) return null;
      const o = mins(w[0]); let cl = mins(w[1]);
      if (cl <= o) cl += 1440; // closes after midnight
      return { o, cl, w };
    };
    const y = span(d - 1);
    if (y && y.cl > 1440 && m < y.cl - 1440) return { open: true, until: y.w[1] };
    const t = span(d);
    if (t && m >= t.o && m < t.cl) return { open: true, until: t.w[1] };
    if (t && m < t.o) return { open: false, next: `today at ${clock(t.w[0])}` };
    for (let i = 1; i <= 7; i++) {
      const n = span(d + i);
      if (n) return { open: false, next: `${i === 1 ? 'tomorrow' : DAYS[(d + i) % 7]} at ${clock(n.w[0])}` };
    }
    return { open: false, next: '' };
  }
  const st = dutyState(new Date());
  const dutyNow = document.getElementById('duty-now');
  const dutySub = document.getElementById('duty-sub');
  const dutyLine = document.getElementById('duty-line');
  const dutyStatus = document.getElementById('duty-status');
  if (duty.length) {
    if (st.open) {
      dutyNow.textContent = 'Pharmacist on duty now';
      dutySub.textContent = `Until ${clock(st.until)} today`;
      dutyLine.textContent = `Open now. A pharmacist is at the counter until ${clock(st.until)}.`;
    } else {
      dutyNow.textContent = 'Counter closed now';
      dutySub.textContent = st.next ? `Opens ${st.next}` : 'WhatsApp us your order';
      dutyLine.textContent = `Closed now${st.next ? `, opens ${st.next}` : ''}. You can still send your order on WhatsApp.`;
    }
    document.querySelectorAll('.duty-card, #duty-status').forEach((x) => x.classList.toggle('is-open', st.open));
    const chip = el('li', st.open ? 'trust-open is-open' : 'trust-open');
    chip.append(el('span', 'dot'), document.createTextNode(st.open ? `Open now till ${clock(st.until)}` : `Closed now, opens ${st.next || 'soon'}`));
    trust.insertBefore(chip, trust.children[1] || null);
  }
  const week = document.getElementById('week');
  if (week) {
    const today = new Date().getDay();
    [1, 2, 3, 4, 5, 6, 0].forEach((d) => {
      const w = duty[d];
      const li = el('li', d === today ? 'today' : null);
      li.append(el('span', null, DAYS[d] + (d === today ? ' (today)' : '')), el('span', null, w ? `${clock(w[0])} to ${clock(w[1])}` : 'Closed'));
      week.appendChild(li);
    });
  }
  const dn = document.getElementById('duty-note');
  if (dn) { if (site.dutyNote) dn.textContent = site.dutyNote; else dn.hidden = true; }
  if (dutyStatus && !duty.length) dutyStatus.hidden = true;

  // ---------- order on WhatsApp ----------
  const ord = site.order || {};
  const oForm = document.getElementById('order-form');
  const oItems = document.getElementById('o-items');
  const oPhoto = document.getElementById('o-photo');
  const oName = document.getElementById('o-name');
  const oArea = document.getElementById('o-area');
  const oAreaWrap = document.getElementById('o-area-wrap');
  const oPrev = document.getElementById('o-preview');
  const oErr = document.getElementById('o-err');
  const feeNote = document.getElementById('fee-note');
  const pickNote = document.getElementById('pickup-note');
  if (feeNote) feeNote.textContent = ord.deliveryFee ? `${rs(ord.deliveryFee)}${ord.freeDeliveryFrom ? `, free over ${rs(ord.freeDeliveryFrom)}` : ''}` : 'Free';
  if (pickNote) pickNote.textContent = ord.pickupMinutes ? `Ready in about ${ord.pickupMinutes} min` : 'We tell you when it is ready';

  function orderText() {
    const mode = oForm.querySelector('input[name=mode]:checked').value;
    const items = oItems.value.trim();
    const lines = [`Hello ${site.name}, I would like to order:`];
    lines.push(items ? items.split('\n').map((l) => l.trim()).filter(Boolean).map((l) => `- ${l}`).join('\n') : '- (write your medicines)');
    if (oPhoto.checked) lines.push('I will send a photo of my prescription in this chat.');
    lines.push(mode === 'Home delivery' ? `Home delivery to: ${oArea.value.trim() || '(your area)'}` : 'I will pick it up from the shop.');
    lines.push(`Name: ${oName.value.trim() || '(your name)'}`);
    lines.push('Please tell me the price and time.');
    return { text: lines.join('\n'), mode, items };
  }
  function renderOrder() {
    const o = orderText();
    oPrev.textContent = o.text;
    oAreaWrap.hidden = o.mode !== 'Home delivery';
    return o;
  }
  if (oForm) {
    oForm.addEventListener('input', renderOrder);
    oForm.addEventListener('change', renderOrder);
    renderOrder();
    oForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const o = renderOrder();
      const miss = [];
      if (!o.items && !oPhoto.checked) miss.push('the medicine names (or tick the prescription photo box)');
      if (!oName.value.trim()) miss.push('your name');
      if (o.mode === 'Home delivery' && !oArea.value.trim()) miss.push('your area or address');
      flag(oItems, !o.items && !oPhoto.checked ? 'Write at least one medicine, or tick the prescription photo box.' : '');
      flag(oName, oName.value.trim() ? '' : 'Add your name.');
      flag(oArea, o.mode === 'Home delivery' && !oArea.value.trim() ? 'Add your area or address for delivery.' : '');
      if (miss.length) {
        oErr.textContent = `Please add ${miss.join(', ')}, then send again.`;
        oErr.hidden = false;
        (!o.items && !oPhoto.checked ? oItems : !oName.value.trim() ? oName : oArea).focus();
        return;
      }
      oErr.hidden = true;
      openWa(o.text);
      sent(oForm, 'WhatsApp opened with your order', 'Press send in WhatsApp. We reply with the price and the time.');
    });
  }
  function addToOrder(p) {
    if (p.rx) oPhoto.checked = true; // prescription items: the photo of the prescription says what to give
    const line = p.rx ? `${p.name}: as on my prescription` : `${p.name}${p.size ? ` (${p.size})` : ''} x 1`;
    oItems.value = (oItems.value.trim() ? oItems.value.trim() + '\n' : '') + line;
    renderOrder();
    say(`Added to your WhatsApp order: ${p.name}`);
  }

  // ---------- product categories ----------
  const cats = site.categories || [];
  const products = site.products || [];
  const catIcons = { 'Medicines': 'pill', 'Baby care': 'baby', 'Personal care': 'drop', 'Medical devices': 'pulse', 'Eyewear & lenses': 'glasses' };
  const tabs = document.getElementById('cats');
  const plist = document.getElementById('plist');
  const cPhoto = document.getElementById('cat-photo');
  const cImg = document.getElementById('cat-img');
  let current = cats.length ? cats[0].name : '';
  function renderCat(animate) {
    plist.textContent = '';
    products.filter((p) => p.cat === current).forEach((p) => {
      const li = el('li', 'pi');
      const info = el('div', 'pi-info');
      const nm = el('span', 'pi-name', p.name);
      info.appendChild(nm);
      const meta = el('span', 'pi-meta', p.size || '');
      if (p.rx) meta.prepend(el('span', 'rx-tag', 'Prescription needed'));
      info.appendChild(meta);
      const price = el('span', 'pi-price', p.price == null ? 'Ask' : (p.from ? 'from ' : '') + rs(p.price));
      const add = el('button', 'add');
      add.type = 'button';
      add.append(icon('plus'), el('span', null, 'Add'));
      add.setAttribute('aria-label', `Add ${p.name} to your WhatsApp order`);
      add.onclick = () => addToOrder(p);
      li.append(info, price, add);
      plist.appendChild(li);
    });
    const cat = cats.find((x) => x.name === current);
    if (cat && cat.img) {
      if (!animate) setImg(cImg, cat.img, 1000, '(min-width: 960px) 40vw, 100vw');
      else {
        cPhoto.classList.add('swap');
        plist.classList.remove('fade'); void plist.offsetWidth; plist.classList.add('fade');
        setTimeout(() => {
          setImg(cImg, cat.img, 1000, '(min-width: 960px) 40vw, 100vw');
          const done = () => cPhoto.classList.remove('swap');
          if (cImg.complete) done(); else { cImg.onload = done; cImg.onerror = done; }
        }, 180);
      }
    }
  }
  if (tabs && cats.length) {
    cats.forEach((cat) => {
      const b = el('button', 'tab');
      b.type = 'button';
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-selected', cat.name === current ? 'true' : 'false');
      b.append(icon(catIcons[cat.name] || 'pill'), el('span', null, cat.name));
      b.onclick = () => {
        if (current === cat.name) return;
        current = cat.name;
        tabs.querySelectorAll('button').forEach((x) => x.setAttribute('aria-selected', x === b ? 'true' : 'false'));
        if (document.startViewTransition && !reduce) {
          document.startViewTransition(() => { renderCat(false); });
        } else renderCat(true);
      };
      tabs.appendChild(b);
    });
    renderCat(false);
  } else if (tabs) {
    tabs.closest('section').hidden = true;
  }

  // ---------- optician booking ----------
  const opt = site.optician || {};
  const services = opt.services || [];
  const svcBox = document.getElementById('svc');
  const daysBox = document.getElementById('days');
  const slotsBox = document.getElementById('slots');
  const bForm = document.getElementById('book-form');
  const bSum = document.getElementById('b-sum');
  const bErr = document.getElementById('b-err');
  const eyeFrom = document.getElementById('eye-from');
  const svcPrice = (s) => (s.price ? rs(s.price) : 'No charge');
  if (eyeFrom && services.length) eyeFrom.textContent = `${svcPrice(services[0])}, book a time`;
  const radio = (name, value, checked) => {
    const r = document.createElement('input');
    r.type = 'radio'; r.name = name; r.value = value; r.checked = !!checked;
    return r;
  };
  services.forEach((s, i) => {
    const l = el('label', 'opt-c svc-c');
    const t = el('span');
    const top = el('span', 'svc-top');
    top.append(el('strong', null, s.name), el('span', 'svc-price', svcPrice(s)));
    t.append(top, el('span', 'opt-sub', s.note || ''));
    l.append(radio('service', s.name, i === 0), t);
    svcBox.appendChild(l);
  });
  const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const closed = opt.closedDays || [];
  const dayList = [];
  for (let i = 0; dayList.length < (opt.daysAhead || 7) && i < 21; i++) {
    const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + i);
    if (closed.includes(d.getDay())) continue;
    const label = i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : DAYS[d.getDay()].slice(0, 3);
    dayList.push({ d, i, label, date: `${d.getDate()} ${MON[d.getMonth()]}` });
  }
  const slotMins = (s) => {
    const m = /^(\d{1,2}):(\d{2})\s*(am|pm)$/i.exec(s.trim());
    if (!m) return 0;
    return ((Number(m[1]) % 12) + (m[3].toLowerCase() === 'pm' ? 12 : 0)) * 60 + Number(m[2]);
  };
  function renderSlots() {
    const dv = (bForm.querySelector('input[name=day]:checked') || {}).value;
    const day = dayList[Number(dv)];
    const prev = (bForm.querySelector('input[name=slot]:checked') || {}).value;
    slotsBox.textContent = '';
    const nowM = new Date().getHours() * 60 + new Date().getMinutes();
    let any = false;
    (opt.slots || []).forEach((s) => {
      const past = day && day.i === 0 && slotMins(s) <= nowM + 30;
      const l = el('label', 'chip');
      const r = radio('slot', s, s === prev && !past);
      r.disabled = past;
      if (!past) any = true;
      l.append(r, el('span', null, s));
      slotsBox.appendChild(l);
    });
    if (!any) slotsBox.appendChild(el('p', 'fine', 'No times left today. Please pick another day.'));
  }
  dayList.forEach((x, n) => {
    const l = el('label', 'chip day');
    const s = el('span');
    s.append(el('strong', null, x.label), el('span', null, x.date));
    l.append(radio('day', String(n), n === (dayList[0] && dayList[0].i === 0 && dayList.length > 1 ? 1 : 0)), s);
    daysBox.appendChild(l);
  });
  function bookState() {
    const sv = (bForm.querySelector('input[name=service]:checked') || {}).value;
    const s = services.find((x) => x.name === sv) || {};
    const dv = (bForm.querySelector('input[name=day]:checked') || {}).value;
    const day = dv != null ? dayList[Number(dv)] : null;
    const slot = (bForm.querySelector('input[name=slot]:checked') || {}).value;
    return { s, day, slot };
  }
  function renderBook() {
    const b = bookState();
    bSum.textContent = b.day && b.slot
      ? `${b.s.name || 'Appointment'}, ${b.day.label === b.day.date ? '' : b.day.label + ' '}${b.day.date} at ${b.slot}. ${svcPrice(b.s)}.`
      : `${b.s.name || 'Appointment'}: choose a ${b.day ? 'time' : 'day and time'}.`;
  }
  if (bForm && services.length) {
    renderSlots();
    bForm.addEventListener('change', (e) => { if (e.target.name === 'day') renderSlots(); renderBook(); });
    renderBook();
    bForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const b = bookState();
      const nm = document.getElementById('b-name').value.trim();
      const miss = [];
      if (!b.day) miss.push('a day');
      if (!b.slot) miss.push('a time');
      if (!nm) miss.push('the name of the person coming');
      flag(document.getElementById('b-name'), nm ? '' : 'Add the name of the person coming.');
      if (miss.length) {
        bErr.textContent = `Please choose ${miss.join(', ')}, then send again.`;
        bErr.hidden = false;
        if (!nm && b.day && b.slot) document.getElementById('b-name').focus();
        return;
      }
      bErr.hidden = true;
      openWa([
        `Hello ${site.name}, I would like to book an appointment:`,
        `Service: ${b.s.name} (${svcPrice(b.s)})`,
        `Day: ${DAYS[b.day.d.getDay()]} ${b.day.date}`,
        `Time: ${b.slot}`,
        `Name: ${nm}`,
        'Please confirm the slot.',
      ].join('\n'));
      sent(bForm, 'WhatsApp opened with your booking', `${b.s.name}, ${b.day.label} ${b.day.date} at ${b.slot}. Press send in WhatsApp and we confirm the slot.`);
    });
  } else if (bForm) {
    bForm.closest('section').hidden = true;
  }

  // ---------- reviews ----------
  const STAR = 'M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3-4.6-4.4 6.3-.9z';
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
  if (rv) (site.reviews || []).forEach((r) => {
    const f = el('figure', 'review');
    const cap = el('figcaption');
    cap.append(el('strong', null, r.name), el('span', null, 'Sample review: replace with a real one'));
    f.append(stars(Math.max(1, Math.min(5, Number(r.rating) || 5))), el('blockquote', null, r.text), cap);
    rv.appendChild(f);
  });
  const step = (dir) => () => {
    const card = rv.querySelector('.review');
    if (card) rv.scrollBy({ left: dir * (card.offsetWidth + 16), behavior: 'smooth' });
  };
  document.getElementById('rv-prev').onclick = step(-1);
  document.getElementById('rv-next').onclick = step(1);

  // ---------- at a glance: numbers from config.js, counted up once ----------
  const glance = document.getElementById('glance');
  if (glance) {
    const tiles = [];
    if (ord.pickupMinutes) tiles.push({ n: ord.pickupMinutes, pre: '', suf: ' min', t: 'Your order ready for pickup', ic: 'store', cls: 'g-main' });
    if (ord.freeDeliveryFrom) tiles.push({ n: ord.freeDeliveryFrom, pre: 'Rs ', suf: '', t: 'Free home delivery above this', ic: 'bike' });
    if (cats.length) tiles.push({ n: cats.length, pre: '', suf: '', t: 'Departments, from medicines to eyewear', ic: 'pill' });
    if (avg) tiles.push({ n: avg, dec: 1, pre: '', suf: ' / 5', t: 'Average of the sample reviews', ic: 'star' });
    tiles.forEach((x) => {
      const d = el('div', 'g-tile reveal' + (x.cls ? ' ' + x.cls : ''));
      const num = el('p', 'g-num');
      const val = el('span', null, x.pre + (x.dec ? x.n.toFixed(x.dec) : Number(x.n).toLocaleString('en-US')) + x.suf);
      val.dataset.n = x.n; val.dataset.dec = x.dec || 0; val.dataset.pre = x.pre; val.dataset.suf = x.suf;
      num.appendChild(val);
      const ic = el('span', 'g-ic'); ic.appendChild(icon(x.ic));
      d.append(ic, num, el('p', 'g-label', x.t));
      glance.appendChild(d);
    });
    if (!tiles.length) glance.closest('section').hidden = true;
    const count = (node) => {
      const end = Number(node.dataset.n), dec = Number(node.dataset.dec), t0 = performance.now(), dur = 900;
      const fmt = (v) => node.dataset.pre + (dec ? v.toFixed(dec) : Math.round(v).toLocaleString('en-US')) + node.dataset.suf;
      const tick = (t) => { const k = Math.min(1, (t - t0) / dur); node.textContent = fmt(end * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    };
    if (!reduce && 'IntersectionObserver' in window) {
      const co = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.querySelectorAll('[data-n]').forEach(count); co.unobserve(e.target); } }), { threshold: 0.4 });
      co.observe(glance);
    }
  }

  // ---------- sticky header and reveal on scroll ----------
  const bar = document.getElementById('bar');
  const hero = document.querySelector('.hero');
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => bar.classList.toggle('show', !e.isIntersecting), { rootMargin: '-80px 0px 0px 0px' }).observe(hero);
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.reveal').forEach((r, i) => {
      if (reduce) r.classList.add('in');
      else { r.style.transitionDelay = `${(i % 2) * 80}ms`; io.observe(r); }
    });
  } else {
    bar.classList.add('show');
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
