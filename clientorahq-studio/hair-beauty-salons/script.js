// Applies config.js and the link (?name=&city=&phone=) to the page.
// data-field="..." fills text; data-link="whatsapp|call|email|map" sets links; data-img="..." sets photos.
(function () {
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
    return img;
  };
  document.querySelectorAll('[data-img]').forEach((img) => {
    const key = img.dataset.img;
    setImg(img, site.images[key], key === 'hero' ? '100vw' : '(min-width: 900px) 45vw, 100vw');
  });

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
      if (animate && !reduced) {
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
    price.append(el('span', 'look-from', 'Package price'), el('strong', '', money(p.price)));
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
  if (why) site.promises.forEach(([ic, h, t]) => {
    const li = el('li', 'why-item');
    const badge = el('span', 'why-ic');
    badge.appendChild(icon(ic));
    const txt = el('div');
    txt.append(el('h3', '', h), el('p', '', t));
    li.append(badge, txt);
    why.appendChild(li);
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
    form.addEventListener('submit', (e) => {
      e.preventDefault();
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
