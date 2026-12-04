// Applies config.js and the link (?name=&city=&phone=) to the page.
// data-field="..." fills text; data-link="whatsapp|call|email|map" sets links; data-img="..." sets photos.
(function () {
  document.documentElement.classList.add('js');
  const site = Object.assign({}, window.SITE);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const q = new URLSearchParams(location.search);
  const given = {};
  for (const key of ['name', 'city', 'phone']) {
    const v = (q.get(key) || '').trim().slice(0, 80);
    if (v) { site[key] = v; given[key] = true; }
  }
  if (given.phone) {
    // 03001234567, 0300-1234567, +92 300 1234567 all become 923001234567.
    let d = site.phone.replace(/\D/g, '');
    if (d.startsWith('00')) d = d.slice(2);
    site.whatsapp = d.startsWith('0') ? '92' + d.slice(1) : d;
  }
  // The sample street address belongs to the sample city: a city from the link replaces it.
  if (given.city) site.address = site.city;

  document.title = `${site.name}, ${site.city}`;
  document.querySelectorAll('[data-field]').forEach((el) => {
    const v = site[el.dataset.field];
    if (v != null) el.textContent = v; // textContent: link values can never inject HTML
  });
  // A name from the link means the demo email is not theirs: hide it.
  if (given.name) document.querySelectorAll('[data-hide-if-named]').forEach((el) => { el.hidden = true; });

  const wa = (text) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
  const money = (n) => 'Rs ' + Number(n).toLocaleString('en-US');
  document.querySelectorAll('[data-link]').forEach((a) => {
    const kind = a.dataset.link;
    if (kind === 'whatsapp') a.href = wa(`Hello ${site.name}, I found you on your website.`);
    if (kind === 'whatsapp-menu') a.href = wa(`Hello ${site.name}, I have a question about one of your services.`);
    if (kind === 'call') a.href = `tel:${site.phone.replace(/[^\d+]/g, '')}`;
    if (kind === 'email') a.href = `mailto:${site.email}`;
    if (kind === 'map') a.href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(`${site.name} ${site.city}`);
  });

  const el = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  };
  const NS = 'http://www.w3.org/2000/svg';
  const icon = (name) => {
    const s = document.createElementNS(NS, 'svg');
    s.setAttribute('class', 'ic');
    s.setAttribute('aria-hidden', 'true');
    const u = document.createElementNS(NS, 'use');
    u.setAttribute('href', '#i-' + name);
    s.appendChild(u);
    return s;
  };

  // Photos: Unsplash URLs get a sized srcset; any other URL is used as it is.
  const isUnsplash = (src) => /^https:\/\/images\.unsplash\.com\//.test(src);
  const sized = (src, w) => `${src}?w=${w}&q=70&auto=format&fit=crop`;
  const setImg = (img, photo, sizes) => {
    if (!img || !photo || !photo.src) return;
    img.alt = photo.alt || '';
    if (isUnsplash(photo.src)) {
      const src = sized(photo.src, 1000);
      if (img.getAttribute('src') !== src && !img.src.startsWith(photo.src)) {
        img.srcset = [600, 1000, 1600].map((w) => `${sized(photo.src, w)} ${w}w`).join(', ');
        img.sizes = sizes || '100vw';
        img.src = src;
      }
    } else {
      img.removeAttribute('srcset');
      img.src = photo.src;
    }
  };
  const newImg = (photo, w, h, sizes) => {
    const img = el('img');
    img.width = w;
    img.height = h;
    img.loading = 'lazy';
    img.decoding = 'async';
    setImg(img, photo, sizes);
    img.addEventListener('load', () => { img.classList.add('is-loaded'); if (img.parentNode) img.parentNode.classList.add('is-done'); }, { once: true });
    return img;
  };
  document.querySelectorAll('[data-img]').forEach((img) => {
    const key = img.dataset.img;
    setImg(img, site.images[key], key === 'hero' ? '100vw' : '(min-width: 900px) 45vw, 100vw');
  });

  // Photos fade in once loaded; the frame shows a soft shimmer until then
  const markLoaded = (img) => {
    const done = () => { img.classList.add('is-loaded'); img.parentNode.classList.add('is-done'); };
    if (img.complete && img.naturalWidth) done();
    else img.addEventListener('load', done, { once: true });
  };
  document.querySelectorAll('.ph img').forEach(markLoaded);

  // Hero video: the SD file on phones, HD on wider screens. No video at all under reduced motion or
  // Save-Data; the hero photo underneath stays as the poster and the fallback if the video fails.
  const vid = document.getElementById('hero-video');
  const media = document.getElementById('hero-media');
  if (vid) {
    const v = site.video || {};
    const saveData = navigator.connection && navigator.connection.saveData;
    const src = (innerWidth < 768 ? v.sd || v.hd : v.hd || v.sd) || '';
    if (reduced || saveData || !src) vid.remove();
    else {
      if (site.images && site.images.hero && isUnsplash(site.images.hero.src)) vid.poster = sized(site.images.hero.src, 1000);
      if (v.mirror) vid.classList.add('is-mirrored');
      vid.muted = true;
      vid.addEventListener('playing', () => media.classList.add('is-playing'), { once: true });
      vid.addEventListener('error', () => vid.remove());
      const tryPlay = () => { const p = vid.play(); if (p && p.catch) p.catch(() => {}); };
      // Start after the page and the hero photo have loaded, so the video never slows the first screen
      const start = () => {
        vid.src = src;
        tryPlay();
        if ('IntersectionObserver' in window) {
          new IntersectionObserver(([en]) => { if (en.isIntersecting) tryPlay(); else vid.pause(); }, { threshold: 0.05 }).observe(media);
        }
      };
      if (document.readyState === 'complete') start(); else window.addEventListener('load', start, { once: true });
    }
  }

  // Section videos: video-kit.js plays any <video data-vk> near the screen. The files come from
  // config.js (videos.sections); the photo in the same frame is the poster. No file: no video.
  const secVids = (site.videos && site.videos.sections) || {};
  document.querySelectorAll('video[data-vk-key]').forEach((v) => {
    const c = secVids[v.dataset.vkKey] || {};
    if (!c.sd && !c.hd) { v.remove(); return; }
    v.dataset.sd = c.sd || c.hd;
    v.dataset.hd = c.hd || c.sd;
    const img = v.parentNode.querySelector('img[data-img]');
    const ph = img && site.images[img.dataset.img];
    if (ph && ph.src) v.dataset.poster = isUnsplash(ph.src) ? sized(ph.src, 1000) : ph.src;
  });

  // Hero proof: average rating of the reviews below, and a live open or closed note from openTimes
  const avg = site.reviews.reduce((s, r) => s + r[0], 0) / (site.reviews.length || 1);
  const rating = document.getElementById('proof-rating');
  if (rating && site.reviews.length) {
    rating.append(icon('star'), el('strong', '', avg.toFixed(1)), el('span', '', 'from sample reviews'));
    rating.hidden = false;
  }
  const openEl = document.getElementById('proof-open');
  const status = (() => {
    const t = site.openTimes;
    if (!t || t.length !== 7) return null;
    const now = new Date();
    const day = now.getDay();
    const mins = (s) => { const [h, m] = s.split(':').map(Number); return h * 60 + m; };
    const fmt = (s) => { let [h, m] = s.split(':').map(Number); const ap = h >= 12 ? 'pm' : 'am'; h = h % 12 || 12; return m ? `${h}:${String(m).padStart(2, '0')} ${ap}` : `${h} ${ap}`; };
    const cur = now.getHours() * 60 + now.getMinutes();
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
    openEl.appendChild(el('span', 'dot' + (status.open ? ' dot-on' : '')));
    openEl.appendChild(document.createTextNode(status.text));
    openEl.hidden = false;
  }

  // Trust strip
  const trust = document.getElementById('trust');
  if (trust) site.trust.forEach(([ic, text]) => {
    const li = el('li');
    li.append(icon(ic), el('span', '', text));
    trust.appendChild(li);
  });

  // Hours
  const hours = document.getElementById('hours');
  if (hours) site.hours.forEach(([d, t]) => {
    const li = el('li');
    li.append(el('span', '', d), el('strong', '', t));
    hours.appendChild(li);
  });

  const root = document.documentElement.style;
  if (site.colors) {
    if (site.colors.plum) root.setProperty('--plum', site.colors.plum);
    if (site.colors.accent) root.setProperty('--gold', site.colors.accent);
    if (site.colors.rose) root.setProperty('--rose', site.colors.rose);
  }

  // Feature 1: service menu with tabs and a photo that follows the tab
  const tabs = document.getElementById('menu-tabs');
  const panel = document.getElementById('menu-panel');
  const menuImg = document.getElementById('menu-img');
  if (tabs && panel) {
    const show = (i, animate) => {
      [...tabs.children].forEach((b, j) => {
        b.setAttribute('aria-selected', String(i === j));
        b.tabIndex = i === j ? 0 : -1;
      });
      const cat = site.menu[i];
      panel.setAttribute('aria-labelledby', 'tab-' + cat.id);
      const fill = () => {
        panel.textContent = '';
        cat.items.forEach(([name, price, note]) => {
          const li = el('li', 'menu-item');
          const left = el('div', 'mi-left');
          left.appendChild(el('span', 'mi-name', name));
          if (note) left.appendChild(el('span', 'mi-note', note));
          li.append(left, el('span', 'mi-dots'), el('span', 'mi-price', money(price)));
          panel.appendChild(li);
        });
        setImg(menuImg, cat.image, '(min-width: 900px) 40vw, 100vw');
        panel.classList.remove('is-out');
        if (menuImg) menuImg.parentNode.classList.remove('is-out');
      };
      // View Transitions where the browser has them (a soft cross-fade of list and photo), else a quick fade
      if (animate && !reduced && document.startViewTransition) document.startViewTransition(fill);
      else if (animate && !reduced) {
        panel.classList.add('is-out');
        if (menuImg) menuImg.parentNode.classList.add('is-out');
        setTimeout(fill, 180);
      } else fill();
    };
    site.menu.forEach((cat, i) => {
      const b = el('button', 'tab', cat.title);
      b.type = 'button';
      b.id = 'tab-' + cat.id;
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-controls', 'menu-panel');
      b.addEventListener('click', () => show(i, true));
      b.addEventListener('keydown', (e) => {
        const n = site.menu.length;
        let j = null;
        if (e.key === 'ArrowRight') j = (i + 1) % n;
        if (e.key === 'ArrowLeft') j = (i + n - 1) % n;
        if (j != null) { e.preventDefault(); show(j, true); tabs.children[j].focus(); }
      });
      tabs.appendChild(b);
    });
    show(0, false);
  }

  // Feature 2: bridal lookbook, one spread per wedding event, in the order they happen
  const looks = document.getElementById('looks');
  const numerals = ['I', 'II', 'III', 'IV', 'V', 'VI'];
  if (looks) site.packages.forEach((p, i) => {
    const art = el('article', 'look reveal' + (i % 2 ? ' look-flip' : ''));
    const fig = el('figure', 'look-photo ph');
    fig.appendChild(newImg(p.image, 800, 1000, '(min-width: 900px) 42vw, 100vw'));
    const body = el('div', 'look-body');
    body.appendChild(el('p', 'look-num', numerals[i] || String(i + 1)));
    body.appendChild(el('p', 'look-tag', p.tag));
    body.appendChild(el('h3', 'look-name', p.name));
    const price = el('p', 'look-price');
    const amount = el('strong', 'count-up', money(p.price));
    amount.dataset.to = p.price;
    price.append(el('span', 'look-from', 'Package price'), amount);
    body.appendChild(price);
    const ul = el('ul', 'look-list');
    p.includes.forEach((t) => ul.appendChild(el('li', '', t)));
    body.appendChild(ul);
    const a = el('a', 'btn btn-gold');
    a.append(icon('wa'), document.createTextNode(`Book the ${p.name} package`));
    a.href = wa(`Hello ${site.name}, I would like to book the ${p.name} package (${money(p.price)}). Please share available dates.`);
    a.target = '_blank';
    a.rel = 'noopener';
    body.appendChild(a);
    art.append(fig, body);
    looks.appendChild(art);
  });
  const jewel = document.getElementById('jewel-row');
  if (jewel) (site.images.jewellery || []).forEach((ph) => {
    const f = el('figure', 'jewel-photo ph');
    f.appendChild(newImg(ph, 600, 600, '(min-width: 900px) 18vw, 33vw'));
    jewel.appendChild(f);
  });

  // Promises
  const why = document.getElementById('why-list');
  // Promises: a bento of tiles around the salon photo; the first promise gets the dark feature tile
  if (why) site.promises.forEach(([ic, h, t], i) => {
    const tile = el('article', 'tile' + (i === 0 ? ' tile-feature' : ''));
    const badge = el('span', 'why-ic');
    badge.appendChild(icon(ic));
    tile.append(badge, el('h3', '', h), el('p', '', t));
    why.appendChild(tile);
  });

  // Reviews carousel (sample reviews, clearly marked)
  const rv = document.getElementById('reviews');
  const star = (filled) => {
    const s = document.createElementNS(NS, 'svg');
    s.setAttribute('viewBox', '0 0 24 24');
    s.setAttribute('class', 'star' + (filled ? '' : ' star-off'));
    const p = document.createElementNS(NS, 'path');
    p.setAttribute('d', 'M12 3.2l2.7 5.5 6 .9-4.35 4.2 1 6-5.35-2.8-5.35 2.8 1-6L3.3 9.6l6-.9z');
    s.appendChild(p);
    return s;
  };
  if (rv) {
    site.reviews.forEach(([stars, text, who]) => {
      const f = el('figure', 'review');
      const st = el('div', 'stars');
      st.setAttribute('role', 'img');
      st.setAttribute('aria-label', `${stars} out of 5 stars`);
      for (let k = 1; k <= 5; k++) st.appendChild(star(k <= stars));
      f.append(st, el('blockquote', '', text), el('figcaption', '', who), el('p', 'sample', site.reviewFlag));
      rv.appendChild(f);
    });
    const step = (dir) => {
      const card = rv.querySelector('.review');
      const w = card ? card.getBoundingClientRect().width + 20 : rv.clientWidth;
      rv.scrollBy({ left: dir * w, behavior: reduced ? 'auto' : 'smooth' });
    };
    document.getElementById('rv-prev').addEventListener('click', () => step(-1));
    document.getElementById('rv-next').addEventListener('click', () => step(1));
  }

  // Feature 3: appointment request form, opens WhatsApp
  const form = document.getElementById('appt');
  if (form) {
    const sel = form.elements.service;
    const group = (label, opts) => {
      const g = document.createElement('optgroup');
      g.label = label;
      opts.forEach((o) => {
        const op = document.createElement('option');
        op.value = op.textContent = o;
        g.appendChild(op);
      });
      sel.appendChild(g);
    };
    group('Bridal packages', site.packages.map((p) => `${p.name} package`));
    site.menu.forEach((c) => group(c.title, c.items.map((i) => i[0])));
    site.slots.forEach((s) => {
      const op = document.createElement('option');
      op.value = op.textContent = s;
      form.elements.slot.appendChild(op);
    });
    const t = new Date();
    form.elements.date.min = `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`;
    // Inline validation: each field says what is missing, right under it
    const today = form.elements.date.min;
    const problem = (fld) => {
      const v = (fld.value || '').trim();
      if (fld.name === 'cphone') return v.replace(/\D/g, '').length < 10;
      if (fld.name === 'date') return !v || v < today;
      return fld.required && !v;
    };
    const check = (fld) => {
      const errEl = document.getElementById(fld.getAttribute('aria-describedby') || '');
      if (!errEl) return true;
      const bad = problem(fld);
      fld.setAttribute('aria-invalid', String(bad));
      errEl.textContent = bad ? errEl.dataset.msg : '';
      return !bad;
    };
    const checked = [...form.querySelectorAll('[aria-describedby]')];
    checked.forEach((fld) => {
      fld.addEventListener('blur', () => { if (fld.value) check(fld); });
      fld.addEventListener('input', () => { if (fld.getAttribute('aria-invalid') === 'true') check(fld); });
      fld.addEventListener('change', () => { if (fld.getAttribute('aria-invalid') === 'true') check(fld); });
    });
    const sent = document.getElementById('appt-sent');
    document.getElementById('appt-edit').addEventListener('click', () => {
      sent.hidden = true;
      form.hidden = false;
      form.elements.service.focus();
    });
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const bad = checked.filter((fld) => !check(fld));
      if (bad.length) { bad[0].focus(); return; }
      const f = form.elements;
      const d = f.date.value ? new Date(f.date.value + 'T00:00:00').toDateString() : '';
      const msg = [
        `Hello ${site.name}, I would like to request an appointment.`,
        `Service: ${f.service.value}`,
        `Preferred date: ${d}`,
        `Time slot: ${f.slot.value}`,
        `Name: ${f.cname.value.trim()}`,
        `Phone: ${f.cphone.value.trim()}`,
        f.notes.value.trim() ? `Notes: ${f.notes.value.trim()}` : '',
      ].filter(Boolean).join('\n');
      window.open(wa(msg), '_blank', 'noopener');
      // Success state: the form steps aside; the guest can reopen WhatsApp or change the request
      document.getElementById('appt-again').href = wa(msg);
      form.hidden = true;
      sent.hidden = false;
      sent.focus();
    });
  }

  // Sticky header appears once the hero has scrolled away
  const bar = document.getElementById('bar');
  const hero = document.getElementById('top');
  if (bar && hero && 'IntersectionObserver' in window) {
    new IntersectionObserver(([en]) => {
      bar.classList.toggle('on', !en.isIntersecting);
      document.body.classList.toggle('past-hero', !en.isIntersecting);
    }, { rootMargin: '-72px 0px 0px 0px' }).observe(hero);
  }

  // Reveal on scroll: fade and a 12 px rise (off under reduced motion, see style.css)
  const items = document.querySelectorAll('.reveal');
  if (!reduced && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('js-reveal');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach((it) => io.observe(it));

    // Package prices count up once when they come into view
    const counters = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        counters.unobserve(en.target);
        const to = Number(en.target.dataset.to) || 0;
        const t0 = performance.now();
        const tick = (now) => {
          const k = Math.min(1, (now - t0) / 1100);
          const eased = 1 - Math.pow(1 - k, 3);
          en.target.textContent = money(Math.round((to * eased) / 100) * 100);
          if (k < 1) requestAnimationFrame(tick); else en.target.textContent = money(to);
        };
        requestAnimationFrame(tick);
      });
    }, { threshold: 0.6 });
    document.querySelectorAll('.count-up').forEach((c) => counters.observe(c));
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
