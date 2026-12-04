// Applies config.js and the link (?name=&city=&phone=) to the page, then builds the shelf, deals, basket and delivery.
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
  site.addressFull = [site.address, site.city].filter(Boolean).join(', ');

  document.title = `${site.name} | ${site.kind || 'Grocery'} in ${site.city}`;
  document.querySelectorAll('[data-field]').forEach((el) => {
    const v = site[el.dataset.field];
    if (v != null) el.textContent = v; // textContent: link values can never inject HTML
  });
  if (!site.email) {
    const el = document.getElementById('email-line');
    if (el) el.hidden = true;
  }

  const wa = (text) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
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
  if (c.primary) root.setProperty('--primary', c.primary);
  if (c.leaf) root.setProperty('--leaf', c.leaf);
  if (c.light) root.setProperty('--light', c.light);

  // ---------- helpers ----------
  const rs = (n) => 'Rs ' + Math.round(Number(n)).toLocaleString('en-US');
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
  // Unsplash photos get a size; other URLs (the shop's own photos) are used as they are.
  const isU = (src) => /^https:\/\/images\.unsplash\.com\//.test(src);
  const sized = (src, w) => (isU(src) ? `${src}?w=${w}&q=70&auto=format&fit=crop` : src);
  function setImg(img, data, max, sizes) {
    if (!img || !data || !data.src) return;
    img.alt = data.alt || '';
    if (isU(data.src)) {
      if (max <= 600) {
        img.srcset = `${sized(data.src, max)} 1x, ${sized(data.src, max * 2)} 2x`;
        img.removeAttribute('sizes');
      } else {
        img.srcset = [600, 1000, 1600].map((w) => `${sized(data.src, w)} ${w}w`).join(', ');
        img.sizes = sizes || '100vw';
      }
    } else img.removeAttribute('srcset');
    img.src = sized(data.src, max);
  }
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches || !!(navigator.connection && navigator.connection.saveData);
  // Photos fade in once loaded; a soft shimmer shows behind them until then.
  function fadeIn(img) {
    if (!img || (img.complete && img.naturalWidth)) return;
    img.classList.add('ld');
    const done = () => img.classList.remove('ld');
    img.addEventListener('load', done, { once: true });
    img.addEventListener('error', done, { once: true });
  }
  const imgs = site.images || {};
  setImg(document.getElementById('hero-img'), imgs.hero, 1600, '(min-width: 960px) 56vw, 100vw');
  document.querySelectorAll('img[data-img]').forEach((img) => {
    const w = Number(img.dataset.w) || 1000;
    setImg(img, imgs[img.dataset.img], w, w > 600 ? '(min-width: 960px) 40vw, 100vw' : undefined);
    fadeIn(img);
  });

  // Silent background clips (config.videos): SD on phones, HD on laptops, loaded on first sight,
  // paused off screen. Poster photo only under reduced motion or data saver; the photo stays if a clip fails.
  document.querySelectorAll('video[data-video]').forEach((v) => {
    const cfg = (site.videos || {})[v.dataset.video];
    if (!cfg || calm || !('IntersectionObserver' in window)) { v.remove(); return; }
    const src = innerWidth < 768 ? (cfg.sd || cfg.hd) : (cfg.hd || cfg.sd);
    v.muted = true;
    v.addEventListener('playing', () => v.classList.add('on'));
    v.addEventListener('error', () => v.remove());
    new IntersectionObserver(([en]) => {
      if (en.isIntersecting) {
        if (!v.getAttribute('src')) v.src = src;
        const p = v.play();
        if (p && p.catch) p.catch(() => {});
      } else if (!v.paused) v.pause();
    }, { threshold: 0.05 }).observe(v);
  });

  // Trust strip
  const trust = document.getElementById('trust');
  const revs = (site.reviews || []).filter((r) => r.rating);
  if (revs.length) {
    const avg = revs.reduce((a, r) => a + Math.max(1, Math.min(5, Number(r.rating))), 0) / revs.length;
    const li = el('li', 'rate');
    const st = el('span', 'mini-stars');
    st.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < 5; i++) {
      const s = svgEl('svg', { viewBox: '0 0 24 24' });
      s.appendChild(svgEl('path', { d: 'M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3-4.6-4.4 6.3-.9z' }));
      st.appendChild(s);
    }
    li.append(st, el('b', null, avg.toFixed(1)), document.createTextNode(` from ${revs.length} sample reviews`));
    trust.appendChild(li);
  }
  const trustIcons = ['clock', 'truck', 'drum', 'cash'];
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
  // Form helpers: a message under the field that needs fixing, and a clear state once WhatsApp opens.
  function fieldErr(input, msg) {
    const box = input.closest('.fld') || input.parentNode;
    let m = box.querySelector('.fe');
    if (!m) { m = el('small', 'fe'); m.id = `${input.id || input.name}-err`; box.appendChild(m); }
    m.textContent = msg;
    input.setAttribute('aria-invalid', 'true');
    input.setAttribute('aria-describedby', m.id);
  }
  function clearErr(input) {
    const m = (input.closest('.fld') || input.parentNode).querySelector('.fe');
    if (m) m.remove();
    input.removeAttribute('aria-invalid');
    input.removeAttribute('aria-describedby');
  }
  const watchErrs = (f) => f.addEventListener('input', (e) => { if (e.target.getAttribute('aria-invalid') && String(e.target.value).trim()) clearErr(e.target); });
  function opened(f, url, title) {
    let box = f.querySelector('.sent');
    if (!box) {
      box = el('div', 'sent');
      box.setAttribute('role', 'status');
      const txt = el('div');
      const again = el('a', 'btn btn-sm btn-outline', 'Open WhatsApp again');
      again.target = '_blank';
      again.rel = 'noopener';
      txt.append(el('strong'), el('p', null, 'Press send in WhatsApp to deliver it. If WhatsApp did not open, use the button below.'), again);
      box.append(icon('check'), txt);
      f.appendChild(box);
    }
    box.querySelector('strong').textContent = title;
    box.querySelector('a').href = url;
    box.classList.remove('pop'); void box.offsetWidth; box.classList.add('pop');
  }

  // Forms with data-whatsapp send every filled field as one WhatsApp message.
  document.querySelectorAll('form[data-whatsapp]').forEach((form) => {
    watchErrs(form);
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      form.querySelectorAll('[aria-invalid]').forEach(clearErr);
      const missing = [...form.querySelectorAll('[required]')].filter((i) => !i.value.trim());
      missing.forEach((i) => fieldErr(i, i.name === 'List' ? 'Type at least one item, one per line.' : `Enter your ${i.name.toLowerCase()}.`));
      if (missing.length) { missing[0].focus(); return; }
      const lines = [...new FormData(form)].filter(([, v]) => String(v).trim()).map(([k, v]) => `${k}: ${v}`);
      const url = wa(`Hello ${site.name}. ${form.dataset.whatsapp}\n${lines.join('\n')}`);
      window.open(url, '_blank', 'noopener');
      opened(form, url, 'Your list is typed out in WhatsApp');
    });
  });

  window.SITE_LIVE = site;

  // ---------- items and quantities ----------
  const products = site.products || [];
  const deals = site.deals || [];
  const byId = {};
  products.forEach((p) => { byId[p.id] = p; });
  deals.forEach((d) => { byId[d.id] = Object.assign({ cat: 'Weekly deal' }, d, { name: d.name + ' (deal)' }); });
  const WEIGHED = ['kg', 'litre', 'dozen'];
  const num = (n) => String(Math.round(n * 10) / 10);
  const perUnit = (it) => `/ ${it.unit || 'item'}`;
  function qtyText(n, it) {
    const u = it.unit || 'item';
    if (WEIGHED.includes(u)) return `${num(n)} ${u}`;
    if (/\d/.test(u)) return `${num(n)} x ${u}`;
    return `${num(n)} ${u}${n > 1 ? 's' : ''}`;
  }
  const short = (n, it) => (WEIGHED.includes(it.unit) && n ? `${num(n)} ${it.unit}` : num(n));

  const cart = {}; // id -> quantity
  function change(id, dir) {
    const it = byId[id];
    if (!it) return;
    const st = Number(it.step) || 1;
    cart[id] = Math.max(0, Math.round(((cart[id] || 0) + dir * st) * 10) / 10);
    if (!cart[id]) delete cart[id];
    render(dir > 0);
  }
  function stepper(id) {
    const it = byId[id];
    const w = el('span', 'step');
    const minus = el('button', 'minus', '−');
    minus.type = 'button';
    minus.setAttribute('aria-label', `Remove ${it.step || 1} ${it.unit || ''} ${it.name}`.replace(/\s+/g, ' '));
    minus.onclick = () => change(id, -1);
    const n = el('span', 'qty');
    n.dataset.qty = id;
    n.setAttribute('aria-live', 'polite');
    const plus = el('button', 'plus', '+');
    plus.type = 'button';
    plus.setAttribute('aria-label', `Add ${it.step || 1} ${it.unit || ''} ${it.name}`.replace(/\s+/g, ' '));
    plus.onclick = () => change(id, 1);
    w.append(minus, n, plus);
    return w;
  }

  // ---------- hero deal tag and weekly deals ----------
  const until = document.getElementById('deals-until');
  if (until) until.textContent = site.dealsUntil || 'the end of the week';
  if (deals.length) {
    const d = deals[0];
    document.getElementById('ht-name').textContent = d.name;
    document.getElementById('ht-price').textContent = rs(d.price);
    document.getElementById('ht-unit').textContent = perUnit(d);
    document.getElementById('ht-was').textContent = `was ${rs(d.was)}`;
    document.getElementById('hero-tag').hidden = false;
  }
  const dealRow = document.getElementById('deal-row');
  if (!deals.length) document.getElementById('deals').hidden = true;
  deals.forEach((d) => {
    const card = el('article', 'deal reveal');
    const ph = el('div', 'ph deal-ph');
    const i = el('img');
    i.width = 600; i.height = 450; i.loading = 'lazy'; i.decoding = 'async';
    setImg(i, d.img, 600);
    fadeIn(i);
    ph.appendChild(i);
    if (d.was > d.price) ph.appendChild(el('span', 'save', `Save ${rs(d.was - d.price)} ${perUnit(d)}`));
    const body = el('div', 'deal-body');
    const pr = el('p', 'deal-price');
    pr.append(el('strong', null, rs(d.price)), el('span', 'unit', perUnit(d)));
    if (d.was) pr.appendChild(el('s', null, rs(d.was)));
    body.append(el('h3', null, d.name), pr, stepper(d.id));
    card.append(ph, body);
    dealRow.appendChild(card);
  });

  // ---------- shelf with category tabs ----------
  const cats = site.categories || [];
  const info = site.categoryInfo || {};
  const catIcons = ['leaf', 'drum', 'milk', 'wheat', 'spray'];
  const tabs = document.getElementById('tabs');
  const tagsBox = document.getElementById('tags');
  const banner = document.getElementById('cat-banner');
  const catImg = document.getElementById('cat-img');
  let current = cats[0];
  // Banner clip per category (config.videos.sections.shelf): plays over the category photo only while the
  // banner is on screen; none under reduced motion or data saver; the photo stays if a clip is missing or fails.
  const shelfClips = ((site.videos || {}).sections || {}).shelf || {};
  let catVid = document.getElementById('cat-video');
  let catSeen = false;
  if (catVid && (calm || !('IntersectionObserver' in window) || !Object.keys(shelfClips).length)) { catVid.remove(); catVid = null; }
  if (catVid) {
    catVid.muted = true;
    catVid.addEventListener('playing', () => catVid.classList.add('on'));
    catVid.addEventListener('error', () => catVid.classList.remove('on'));
    new IntersectionObserver(([en]) => {
      catSeen = en.isIntersecting;
      if (catSeen) catClip(); else if (!catVid.paused) catVid.pause();
    }, { rootMargin: '200px 0px' }).observe(catVid);
  }
  function catClip() {
    if (!catVid) return;
    const c = shelfClips[current];
    const src = c ? (innerWidth < 768 ? (c.sd || c.hd) : (c.hd || c.sd)) : '';
    if (!src) {
      catVid.classList.remove('on');
      if (catVid.getAttribute('src')) { catVid.pause(); catVid.removeAttribute('src'); catVid.load(); }
      return;
    }
    if (!catSeen) return;
    if (catVid.getAttribute('src') !== src) { catVid.classList.remove('on'); catVid.src = src; }
    const p = catVid.play();
    if (p && p.catch) p.catch(() => {});
  }
  function tagCard(p) {
    const t = el('article', 'pt');
    t.append(el('h3', null, p.name), el('p', 'pt-desc', p.desc || ''));
    const pr = el('p', 'pt-price');
    pr.append(el('strong', null, rs(p.price)), el('span', 'unit', perUnit(p)));
    t.append(pr, stepper(p.id));
    return t;
  }
  function renderShelf(animate) {
    tagsBox.textContent = '';
    products.filter((p) => p.cat === current).forEach((p) => tagsBox.appendChild(tagCard(p)));
    const ci = info[current] || {};
    document.getElementById('cat-name').textContent = current;
    document.getElementById('cat-line').textContent = ci.line || '';
    if (ci.img) {
      if (!animate) { setImg(catImg, ci.img, 1000, '(min-width: 960px) 50vw, 100vw'); fadeIn(catImg); }
      else {
        banner.classList.add('swap');
        setTimeout(() => {
          setImg(catImg, ci.img, 1000, '(min-width: 960px) 50vw, 100vw');
          const done = () => banner.classList.remove('swap');
          if (catImg.complete) done(); else { catImg.onload = done; catImg.onerror = done; }
        }, 180);
      }
    }
    catClip();
    if (animate) { tagsBox.classList.remove('fade'); void tagsBox.offsetWidth; tagsBox.classList.add('fade'); }
    render(false);
  }
  cats.forEach((cat, i) => {
    const b = el('button', 'tab');
    b.type = 'button';
    b.setAttribute('role', 'tab');
    b.setAttribute('aria-selected', cat === current ? 'true' : 'false');
    b.append(icon(catIcons[i % catIcons.length]), el('span', null, cat));
    b.onclick = () => {
      if (current === cat) return;
      current = cat;
      const go = (vt) => {
        tabs.querySelectorAll('button').forEach((x) => x.setAttribute('aria-selected', x === b ? 'true' : 'false'));
        renderShelf(!vt);
      };
      // View Transitions API where available (a cross-fade), the CSS fade elsewhere.
      if (document.startViewTransition && !calm) document.startViewTransition(() => go(true));
      else go(false);
    };
    tabs.appendChild(b);
  });

  // ---------- the basket (an order slip) ----------
  const deliv = site.delivery || { areas: [] };
  const areas = deliv.areas || [];
  const form = document.getElementById('rc-form');
  const linesBox = document.getElementById('rc-lines');
  const areasBox = document.getElementById('rc-areas');
  const err = document.getElementById('rc-err');
  const bar = document.getElementById('bk-bar');
  document.getElementById('rc-date').textContent = new Date().toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
  const pickupTxt = document.getElementById('rc-pickup');
  pickupTxt.textContent = deliv.pickup || 'Pickup from the shop.';
  areas.forEach((a, i) => {
    const l = el('label', 'area');
    const r = document.createElement('input');
    r.type = 'radio'; r.name = 'area'; r.value = String(i); r.checked = i === 0;
    const s = el('span');
    s.append(el('strong', null, a.name), el('span', null, `Min ${rs(a.min)}, ${a.fee ? rs(a.fee) + ' fee' : 'free'}`));
    l.append(r, s);
    areasBox.appendChild(l);
  });
  if (!areas.length) areasBox.closest('fieldset').hidden = true;

  const mode = () => (form.querySelector('input[name=mode]:checked') || {}).value || 'Delivery';
  const area = () => areas[Number((form.querySelector('input[name=area]:checked') || {}).value) || 0];
  function totals() {
    let sub = 0, count = 0;
    Object.keys(cart).forEach((id) => { if (byId[id]) { sub += byId[id].price * cart[id]; count++; } });
    const a = mode() === 'Delivery' ? area() : null;
    const fee = a && sub ? a.fee : 0;
    return { sub: Math.round(sub), count, a, fee, total: Math.round(sub) + fee };
  }
  let lastCount = 0;
  // Totals count up or down to the new figure instead of jumping.
  function countTo(node, to) {
    const from = Number(node.dataset.v || 0);
    node.dataset.v = to;
    if (calm || from === to) { node.textContent = rs(to); return; }
    const t0 = performance.now();
    const tick = (now) => {
      const k = Math.min(1, (now - t0) / 420);
      node.textContent = rs(from + (to - from) * (1 - Math.pow(1 - k, 3)));
      if (k < 1 && Number(node.dataset.v) === to) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
  function render(added) {
    document.querySelectorAll('[data-qty]').forEach((s) => {
      const it = byId[s.dataset.qty];
      const n = cart[s.dataset.qty] || 0;
      s.textContent = short(n, it);
      s.parentNode.classList.toggle('on', n > 0);
      s.previousSibling.disabled = n === 0;
    });
    linesBox.textContent = '';
    Object.keys(cart).forEach((id) => {
      const it = byId[id];
      if (!it) return;
      const li = el('li');
      const top = el('div', 'rl-top');
      top.append(el('span', 'rl-name', it.name), el('span', 'rl-dots'), el('strong', null, rs(it.price * cart[id])));
      const bot = el('div', 'rl-bot');
      bot.append(el('span', null, `${qtyText(cart[id], it)} at ${rs(it.price)} ${perUnit(it)}`), stepper(id));
      li.append(top, bot);
      linesBox.appendChild(li);
    });
    // fill the new steppers in the slip
    linesBox.querySelectorAll('[data-qty]').forEach((s) => {
      const n = cart[s.dataset.qty] || 0;
      s.textContent = short(n, byId[s.dataset.qty]);
      s.parentNode.classList.add('on');
    });
    const t = totals();
    document.getElementById('rc-empty').hidden = t.count > 0;
    document.getElementById('rc-sum').hidden = t.count === 0;
    form.hidden = t.count === 0;
    document.getElementById('rc-sub').textContent = rs(t.sub);
    document.getElementById('rc-fee').textContent = mode() === 'Pickup' ? 'Pickup' : t.fee ? rs(t.fee) : 'Free';
    countTo(document.getElementById('rc-total'), t.total);
    const isDel = mode() === 'Delivery';
    document.getElementById('rc-deliv').hidden = !isDel;
    pickupTxt.hidden = isDel;
    const fill = document.getElementById('minbar-fill');
    const mtxt = document.getElementById('minbar-txt');
    if (isDel && t.a) {
      const pct = Math.min(1, t.sub / (t.a.min || 1));
      fill.style.transform = `scaleX(${pct})`;
      document.getElementById('minbar').classList.toggle('ok', pct >= 1);
      mtxt.textContent = pct >= 1 ? `Minimum order reached for ${t.a.name}. ${t.a.time}.` : `Add ${rs(t.a.min - t.sub)} more for delivery (${t.a.name}, minimum ${rs(t.a.min)}).`;
    }
    document.getElementById('bk-n').textContent = t.count;
    document.getElementById('bk-count').textContent = `${t.count} item${t.count === 1 ? '' : 's'}`;
    countTo(document.getElementById('bk-total'), t.total);
    bar.hidden = t.count === 0;
    document.body.classList.toggle('has-cart', t.count > 0);
    if (!t.count) closeSheet();
    if (added && t.count >= lastCount) { bar.classList.remove('bump'); void bar.offsetWidth; bar.classList.add('bump'); }
    lastCount = t.count;
  }
  form.addEventListener('change', () => { err.hidden = true; render(false); });

  // Phones: the slip opens as a bottom sheet. Laptops: it sits beside the shelf.
  const wide = window.matchMedia('(min-width: 960px)');
  const scrim = document.getElementById('scrim');
  const receipt = document.getElementById('receipt');
  let opener = null;
  function openSheet() {
    if (wide.matches) { receipt.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    opener = document.activeElement;
    document.body.classList.add('sheet-open');
    scrim.hidden = false;
    receipt.setAttribute('role', 'dialog');
    receipt.setAttribute('aria-modal', 'true');
    document.getElementById('rc-close').focus();
  }
  function closeSheet() {
    if (!document.body.classList.contains('sheet-open')) return;
    document.body.classList.remove('sheet-open');
    scrim.hidden = true;
    receipt.removeAttribute('role');
    receipt.removeAttribute('aria-modal');
    if (opener && opener.focus) opener.focus();
  }
  document.getElementById('bk-open').onclick = openSheet;
  document.getElementById('rc-close').onclick = closeSheet;
  scrim.onclick = closeSheet;
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeSheet(); });
  wide.addEventListener('change', closeSheet);
  document.getElementById('rc-clear').onclick = () => {
    Object.keys(cart).forEach((k) => delete cart[k]);
    render(false);
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const t = totals();
    if (!t.count) return;
    const name = document.getElementById('rc-name').value.trim();
    const addr = document.getElementById('rc-addr').value.trim();
    const isDel = mode() === 'Delivery';
    const addrEl = document.getElementById('rc-addr');
    const nameEl = document.getElementById('rc-name');
    form.querySelectorAll('[aria-invalid]').forEach(clearErr);
    err.hidden = true;
    if (isDel && t.a && t.sub < t.a.min) {
      err.textContent = `Add items worth ${rs(t.a.min - t.sub)} more (minimum ${rs(t.a.min)} for ${t.a.name}), or choose pickup.`;
      err.hidden = false;
      return;
    }
    if (isDel && !addr) fieldErr(addrEl, 'Enter your house, street and a landmark for the rider.');
    if (!name) fieldErr(nameEl, 'Enter your name so the shop knows whose basket this is.');
    if ((isDel && !addr) || !name) { (isDel && !addr ? addrEl : nameEl).focus(); return; }
    const lines = Object.keys(cart).filter((id) => byId[id]).map((id) => `- ${qtyText(cart[id], byId[id])} ${byId[id].name} (${rs(byId[id].price * cart[id])})`);
    const msg = [
      `Hello ${site.name}, I would like to order:`,
      ...lines,
      `Items: ${rs(t.sub)}`,
      isDel ? `Delivery (${t.a ? t.a.name : 'home'}): ${t.fee ? rs(t.fee) : 'Free'}` : 'Pickup from the shop',
      `Total: ${rs(t.total)}`,
      isDel ? `Address: ${addr}` : '',
      `Name: ${name}`,
      'Please confirm the final bill.',
    ].filter(Boolean);
    window.open(wa(msg.join('\n')), '_blank', 'noopener');
    opened(form, wa(msg.join('\n')), `Your basket is typed out in WhatsApp: ${rs(t.total)}`);
  });
  watchErrs(form);

  renderShelf(false);

  // ---------- delivery zones and the ring map ----------
  const note = document.getElementById('dl-note');
  if (note) note.textContent = deliv.note || '';
  const pk = document.getElementById('dl-pickup');
  if (pk) pk.textContent = deliv.pickup || '';
  const zones = document.getElementById('zones');
  areas.forEach((a) => {
    const li = el('li');
    const head = el('div', 'z-head');
    head.append(el('strong', null, a.name), el('span', 'z-fee', a.fee ? `${rs(a.fee)} delivery` : 'Free delivery'));
    const meta = el('div', 'z-meta');
    meta.append(el('span', null, `Minimum order ${rs(a.min)}`), el('span', null, a.time || ''));
    li.append(head, meta);
    zones.appendChild(li);
  });
  const ring = document.getElementById('rings-svg');
  if (ring && areas.length) {
    const n = areas.length, max = 186, minR = 56;
    for (let i = n - 1; i >= 0; i--) {
      const r = minR + ((max - minR) * (i + 1)) / n;
      ring.appendChild(svgEl('circle', { cx: 200, cy: 200, r, class: `ring r${i}` }));
      const label = svgEl('text', { x: 200, y: 200 - r + 22, 'text-anchor': 'middle', class: 'ring-t' });
      label.textContent = areas[i].name;
      ring.appendChild(label);
    }
    ring.appendChild(svgEl('circle', { cx: 200, cy: 200, r: minR - 8, class: 'ring-core' }));
    const pin = svgEl('path', { d: 'M200 222s-15-13.5-15-25a15 15 0 0 1 30 0c0 11.5-15 25-15 25z', class: 'ring-pin' });
    ring.append(pin, svgEl('circle', { cx: 200, cy: 197, r: 5.5, class: 'ring-dot' }));
    // a little van on the way round
    const van = svgEl('g', { class: 'van' });
    van.append(
      svgEl('rect', { x: -16, y: -9, width: 20, height: 14, rx: 2 }),
      svgEl('path', { d: 'M4 -4h7l5 5v4H4z' }),
      svgEl('circle', { cx: -9, cy: 7, r: 3.2, class: 'wh' }),
      svgEl('circle', { cx: 10, cy: 7, r: 3.2, class: 'wh' })
    );
    const orbit = svgEl('g', { class: 'orbit' });
    const vr = minR + (max - minR) * (n > 1 ? (1.5 / n) : 1);
    van.setAttribute('transform', `translate(200 ${200 - vr + 0})`);
    orbit.appendChild(van);
    ring.appendChild(orbit);
  }

  // ---------- about and reviews ----------
  const ab = document.getElementById('about-list');
  if (ab) (site.about || []).forEach((t) => { const li = el('li'); li.append(icon('check'), el('span', null, t)); ab.appendChild(li); });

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
    cap.append(el('strong', null, r.name), document.createTextNode('Sample review: replace with a real one'));
    f.append(stars(Math.max(1, Math.min(5, Number(r.rating) || 5))), el('blockquote', null, r.text), cap);
    rv.appendChild(f);
  });
  const step = (dir) => () => {
    const card = rv.querySelector('.review');
    if (card) rv.scrollBy({ left: dir * (card.offsetWidth + 16), behavior: 'smooth' });
  };
  document.getElementById('rv-prev').onclick = step(-1);
  document.getElementById('rv-next').onclick = step(1);

  // ---------- sticky header and reveal on scroll ----------
  const head = document.getElementById('bar');
  const hero = document.querySelector('.hero');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => head.classList.toggle('show', !e.isIntersecting), { rootMargin: '-80px 0px 0px 0px' }).observe(hero);
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.reveal').forEach((r, i) => {
      if (reduce) r.classList.add('in');
      else { r.style.transitionDelay = `${(i % 3) * 70}ms`; io.observe(r); }
    });
  } else {
    head.classList.add('show');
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
