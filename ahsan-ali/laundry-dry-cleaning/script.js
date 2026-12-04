// Applies config.js and the link (?name=&city=&phone=) to the page.
// data-field="name|tagline|city|address|phone|email" fills text; data-link="whatsapp|call|email" sets links.
(function () {
  const site = Object.assign({}, window.SITE);
  const q = new URLSearchParams(location.search);

  for (const key of ['name', 'city', 'phone']) {
    const v = (q.get(key) || '').trim().slice(0, 80);
    if (v) site[key] = v;
  }

  const normalizePhone = (raw) => {
    const digits = String(raw || '').replace(/\D/g, '');
    if (/^03\d{9}$/.test(digits)) {
      return { valid: true, whatsapp: '92' + digits.slice(1), tel: digits };
    }
    if (/^3\d{9}$/.test(digits)) {
      return { valid: true, whatsapp: '92' + digits, tel: '0' + digits };
    }
    if (/^92\d{10}$/.test(digits)) {
      return { valid: true, whatsapp: digits, tel: '+' + digits };
    }
    if (/^0092\d{10}$/.test(digits)) {
      const normalized = digits.slice(2);
      return { valid: true, whatsapp: normalized, tel: '+' + normalized };
    }
    return { valid: false, whatsapp: '', tel: '' };
  };

  let phoneCheck = normalizePhone(site.phone);
  if (q.get('phone')) {
    site.whatsapp = phoneCheck.valid ? phoneCheck.whatsapp : '';
  } else if (!phoneCheck.valid && site.whatsapp) {
    phoneCheck = normalizePhone(site.whatsapp);
  }
  const hasValidPhone = phoneCheck.valid && Boolean(site.whatsapp);

  if (site.colors) {
    const root = document.documentElement.style;
    if (site.colors.primary) root.setProperty('--primary', site.colors.primary);
    if (site.colors.accent) root.setProperty('--accent', site.colors.accent);
    if (site.colors.dark) root.setProperty('--dark', site.colors.dark);
    if (site.colors.light) root.setProperty('--light', site.colors.light);
    if (site.colors.surface) root.setProperty('--surface', site.colors.surface);
    if (site.colors.muted) root.setProperty('--muted', site.colors.muted);
    if (site.colors.border) root.setProperty('--border', site.colors.border);
  }

  const fillTokens = (str) =>
    String(str ?? '')
      .replace(/\{name\}/g, site.name)
      .replace(/\{city\}/g, site.city)
      .replace(/\{phone\}/g, site.phone);

  site.address = q.get('city') && !q.get('address') ? site.city : fillTokens(site.address);
  document.title = `${site.name} · ${site.city}`;

  const descText = `${site.tagline} in ${site.city}. Calculate your laundry order and book doorstep pickup with ${site.name}.`;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', descText);
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute('content', `${site.name} · ${site.city}`);
  const ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc) ogDesc.setAttribute('content', descText);

  document.querySelectorAll('[data-field]').forEach((el) => {
    const v = site[el.dataset.field];
    if (v != null) el.textContent = fillTokens(v);
  });

  const wa = (text) => (hasValidPhone ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}` : '#');
  const telHref = hasValidPhone ? `tel:${phoneCheck.tel}` : '#';
  const cleanEmail = (site.email || '').trim();

  const emailRow = document.getElementById('email-row');
  if (emailRow) emailRow.hidden = !cleanEmail;
  const phoneRow = document.getElementById('phone-row');
  if (phoneRow) phoneRow.hidden = !hasValidPhone;

  document.querySelectorAll('[data-link]').forEach((a) => {
    const kind = a.dataset.link;
    if (kind === 'whatsapp') {
      if (hasValidPhone) {
        a.href = wa(`Hello ${site.name}, I found you on your website (${site.city}).`);
        a.hidden = false;
      } else {
        a.removeAttribute('href');
        a.hidden = true;
      }
    }
    if (kind === 'call') {
      if (hasValidPhone) {
        a.href = telHref;
        a.hidden = false;
      } else {
        a.removeAttribute('href');
        a.hidden = true;
      }
    }
    if (kind === 'email') {
      if (cleanEmail) {
        a.href = `mailto:${cleanEmail}`;
      } else {
        a.removeAttribute('href');
      }
    }
  });

  // Hero media & eyebrow
  const heroImg = document.getElementById('hero-img');
  const heroEyebrow = document.getElementById('hero-eyebrow');
  if (heroImg && site.hero) {
    heroImg.src = site.hero.image;
    heroImg.width = site.hero.width;
    heroImg.height = site.hero.height;
    heroImg.alt = site.hero.alt;
  }
  if (heroEyebrow && site.hero && site.hero.eyebrow) {
    heroEyebrow.textContent = fillTokens(site.hero.eyebrow);
  }

  // Hours
  const hoursList = document.getElementById('hours');
  if (hoursList && Array.isArray(site.hours)) {
    hoursList.innerHTML = '';
    site.hours.forEach(([day, time]) => {
      const li = document.createElement('li');
      li.textContent = `${day}: ${time}`;
      hoursList.appendChild(li);
    });
  }

  // Google Maps embed synced to resolved address/city
  const mapFrame = document.getElementById('map-embed');
  if (mapFrame) {
    const hasStreetAddress = site.address && site.address.trim().toLowerCase() !== site.city.trim().toLowerCase();
    const mapQuery = hasStreetAddress ? site.address : `${site.name} ${site.city}`;
    mapFrame.src = `https://maps.google.com/maps?q=${encodeURIComponent(mapQuery)}&output=embed`;
    mapFrame.title = `${site.name} location map in ${site.city}`;
  }

  // Social links
  const socialList = document.getElementById('social-links');
  if (socialList && Array.isArray(site.social)) {
    socialList.innerHTML = '';
    site.social.forEach((item) => {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.textContent = item.label;
      if (item.url && item.url !== '#') {
        a.href = item.url;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
      } else {
        a.href = '#contact';
      }
      li.appendChild(a);
      socialList.appendChild(li);
    });
  }

  // SVG Icons
  const SVG_NS = 'http://www.w3.org/2000/svg';
  const ICON_PATHS = {
    droplet: ['M12 2.5C12 2.5 6 9.5 6 14a6 6 0 0 0 12 0c0-4.5-6-11.5-6-11.5z'],
    sparkles: ['M12 3l1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8L12 3z', 'M5 17l.8 1.8L7.5 19.5l-1.7.7L5 22l-.8-1.8-1.7-.7 1.7-.7L5 17z'],
    shield: ['M12 3l7 3v5c0 4.5-3 8.4-7 10-4-1.6-7-5.5-7-10V6l7-3z', 'M9 12l2 2 4-4'],
    truck: ['M3 6h11v9H3z', 'M14 9h4l3 3v3h-7z', 'M7 18a2 2 0 1 0 0-4 2 2 0 0 0 0 4z', 'M17 18a2 2 0 1 0 0-4 2 2 0 0 0 0 4z'],
  };
  const createIconSvg = (name) => {
    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('width', '22');
    svg.setAttribute('height', '22');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '1.8');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');
    (ICON_PATHS[name] || ICON_PATHS.droplet).forEach((d) => {
      const p = document.createElementNS(SVG_NS, 'path');
      p.setAttribute('d', d);
      svg.appendChild(p);
    });
    return svg;
  };

  // Special Feature 1 & 2: Price per item list + Order Calculator
  const currency = site.currency || 'PKR';
  const formatMoney = (n) => `${currency} ${Number(n || 0).toLocaleString('en-PK')}`;
  const quantities = {};
  (site.items || []).forEach((it) => { quantities[it.id] = 0; });

  let activeCategory = 'all';
  const filterWrap = document.getElementById('price-filters');
  const itemsGrid = document.getElementById('items-grid');
  const orderEmpty = document.getElementById('order-empty');
  const orderLines = document.getElementById('order-lines');
  const orderCountEl = document.getElementById('order-count');
  const orderTotalEl = document.getElementById('order-total');
  const clearOrderBtn = document.getElementById('clear-order');
  const orderWaDirect = document.getElementById('order-wa-direct');
  const pickupOrderSummary = document.getElementById('pickup-order-summary');

  const getOrderSnapshot = () => {
    const selected = [];
    let totalQty = 0;
    let totalAmount = 0;
    (site.items || []).forEach((item) => {
      const qty = quantities[item.id] || 0;
      if (qty > 0) {
        const sub = qty * item.price;
        selected.push({ item, qty, sub });
        totalQty += qty;
        totalAmount += sub;
      }
    });
    return { selected, totalQty, totalAmount };
  };

  const formatOrderLinesText = (snap) => {
    if (!snap.selected.length) return '';
    const lines = snap.selected.map(
      ({ item, qty, sub }) => `- ${qty} x ${item.name} (${item.service}) = ${formatMoney(sub)}`
    );
    lines.push(`Estimated Total (${snap.totalQty} items): ${formatMoney(snap.totalAmount)}`);
    return lines.join('\n');
  };

  const renderOrderSummary = () => {
    const snap = getOrderSnapshot();
    const hasItems = snap.selected.length > 0;

    if (orderEmpty) orderEmpty.hidden = hasItems;
    if (orderLines) {
      orderLines.hidden = !hasItems;
      orderLines.innerHTML = '';
      snap.selected.forEach(({ item, qty, sub }) => {
        const li = document.createElement('li');
        li.className = 'order-line';
        const left = document.createElement('span');
        left.className = 'order-line-name';
        left.textContent = `${qty} × ${item.name}`;
        const right = document.createElement('span');
        right.className = 'order-line-amt';
        right.textContent = formatMoney(sub);
        li.append(left, right);
        orderLines.appendChild(li);
      });
    }

    if (orderCountEl) orderCountEl.textContent = String(snap.totalQty);
    if (orderTotalEl) orderTotalEl.textContent = formatMoney(snap.totalAmount);
    if (clearOrderBtn) clearOrderBtn.hidden = !hasItems;

    if (orderWaDirect) {
      if (hasItems && hasValidPhone) {
        const msg = `Hello ${site.name} (${site.city}), here is my laundry estimate:\n${formatOrderLinesText(snap)}`;
        orderWaDirect.href = wa(msg);
        orderWaDirect.hidden = false;
      } else {
        orderWaDirect.removeAttribute('href');
        orderWaDirect.hidden = true;
      }
    }

    if (pickupOrderSummary) {
      if (hasItems) {
        pickupOrderSummary.textContent = formatOrderLinesText(snap);
      } else {
        pickupOrderSummary.textContent = '';
        pickupOrderSummary.append(
          document.createTextNode('No items selected yet — general pickup request ('),
          (() => {
            const link = document.createElement('a');
            link.href = '#prices';
            link.textContent = 'add items above';
            return link;
          })(),
          document.createTextNode(')')
        );
      }
    }
  };

  const renderItemsGrid = () => {
    if (!itemsGrid || !Array.isArray(site.items)) return;
    itemsGrid.innerHTML = '';
    const filtered = activeCategory === 'all'
      ? site.items
      : site.items.filter((it) => it.category === activeCategory);

    filtered.forEach((item) => {
      const qty = quantities[item.id] || 0;
      const card = document.createElement('article');
      card.className = qty > 0 ? 'item-card active' : 'item-card';

      const top = document.createElement('div');
      top.className = 'item-top';

      const info = document.createElement('div');
      if (item.badge && String(item.badge).trim()) {
        const badge = document.createElement('span');
        badge.className = 'item-badge';
        badge.textContent = item.badge.trim();
        info.appendChild(badge);
      }
      const h3 = document.createElement('h3');
      h3.className = 'item-name';
      h3.textContent = item.name;
      const svc = document.createElement('p');
      svc.className = 'item-service';
      svc.textContent = item.service;
      info.append(h3, svc);

      const priceWrap = document.createElement('div');
      priceWrap.className = 'item-price-wrap';
      const priceEl = document.createElement('p');
      priceEl.className = 'item-price';
      priceEl.textContent = formatMoney(item.price);
      const unitEl = document.createElement('p');
      unitEl.className = 'item-unit';
      unitEl.textContent = item.unit;
      priceWrap.append(priceEl, unitEl);

      top.append(info, priceWrap);

      const controls = document.createElement('div');
      controls.className = 'item-controls';

      const subEl = document.createElement('span');
      subEl.className = 'item-subtotal';
      subEl.textContent = qty > 0 ? `Subtotal: ${formatMoney(qty * item.price)}` : 'Select qty';

      const stepper = document.createElement('div');
      stepper.className = 'qty-stepper';

      const decBtn = document.createElement('button');
      decBtn.type = 'button';
      decBtn.className = 'qty-btn';
      decBtn.textContent = '−';
      decBtn.disabled = qty === 0;
      decBtn.setAttribute('aria-label', `Decrease ${item.name} quantity`);

      const valEl = document.createElement('span');
      valEl.className = 'qty-value';
      valEl.textContent = String(qty);
      valEl.setAttribute('aria-live', 'polite');

      const incBtn = document.createElement('button');
      incBtn.type = 'button';
      incBtn.className = 'qty-btn';
      incBtn.textContent = '+';
      incBtn.setAttribute('aria-label', `Increase ${item.name} quantity`);

      const updateQty = (next) => {
        const clamped = Math.max(0, Math.min(99, next));
        quantities[item.id] = clamped;
        valEl.textContent = String(clamped);
        decBtn.disabled = clamped === 0;
        card.className = clamped > 0 ? 'item-card active' : 'item-card';
        subEl.textContent = clamped > 0 ? `Subtotal: ${formatMoney(clamped * item.price)}` : 'Select qty';
        renderOrderSummary();
      };

      decBtn.addEventListener('click', () => updateQty((quantities[item.id] || 0) - 1));
      incBtn.addEventListener('click', () => updateQty((quantities[item.id] || 0) + 1));

      stepper.append(decBtn, valEl, incBtn);
      controls.append(subEl, stepper);
      card.append(top, controls);
      itemsGrid.appendChild(card);
    });
  };

  if (filterWrap && Array.isArray(site.priceCategories)) {
    filterWrap.innerHTML = '';
    site.priceCategories.forEach((cat) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'filter-btn';
      btn.textContent = cat.label;
      btn.setAttribute('aria-pressed', cat.id === activeCategory ? 'true' : 'false');
      btn.addEventListener('click', () => {
        activeCategory = cat.id;
        filterWrap.querySelectorAll('.filter-btn').forEach((b) => {
          b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
        });
        renderItemsGrid();
      });
      filterWrap.appendChild(btn);
    });
  }

  if (clearOrderBtn) {
    clearOrderBtn.addEventListener('click', () => {
      Object.keys(quantities).forEach((k) => { quantities[k] = 0; });
      renderItemsGrid();
      renderOrderSummary();
    });
  }

  renderItemsGrid();
  renderOrderSummary();

  // How It Works
  const stepsGrid = document.getElementById('steps-grid');
  if (stepsGrid && Array.isArray(site.howItWorks)) {
    stepsGrid.innerHTML = '';
    site.howItWorks.forEach((item) => {
      const card = document.createElement('article');
      card.className = 'step-card';
      const num = document.createElement('span');
      num.className = 'step-num';
      num.textContent = item.step;
      const h3 = document.createElement('h3');
      h3.textContent = item.title;
      const p = document.createElement('p');
      p.textContent = fillTokens(item.text);
      card.append(num, h3, p);
      stepsGrid.appendChild(card);
    });
  }

  // Why Choose Us
  const whyGrid = document.getElementById('why-grid');
  if (whyGrid && Array.isArray(site.whyChooseUs)) {
    whyGrid.innerHTML = '';
    site.whyChooseUs.forEach((item) => {
      const card = document.createElement('article');
      card.className = 'why-card';
      const iconWrap = document.createElement('div');
      iconWrap.className = 'why-icon';
      iconWrap.appendChild(createIconSvg(item.icon));
      const h3 = document.createElement('h3');
      h3.textContent = item.title;
      const p = document.createElement('p');
      p.textContent = fillTokens(item.text);
      card.append(iconWrap, h3, p);
      whyGrid.appendChild(card);
    });
  }

  // Gallery + Lightbox
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lb-img');
  const lbTag = document.getElementById('lb-tag');
  const lbTitle = document.getElementById('lightbox-title');
  const lbCounter = document.getElementById('lightbox-counter');
  const lbCloseBtn = document.getElementById('lb-close');
  const lbPrevBtn = document.getElementById('lb-prev');
  const lbNextBtn = document.getElementById('lb-next');

  let lbItems = [];
  let lbIndex = 0;
  let lastTrigger = null;

  const renderLightbox = () => {
    if (!lbItems.length) return;
    const item = lbItems[lbIndex];
    lbImg.src = item.src;
    lbImg.alt = item.alt || item.title;
    lbTag.textContent = item.tag || '';
    lbTitle.textContent = item.title || '';
    lbCounter.textContent = `${lbIndex + 1} / ${lbItems.length}`;
  };

  const openLightbox = (items, index, trigger) => {
    if (!lightbox || !items.length) return;
    lbItems = items;
    lbIndex = index;
    lastTrigger = trigger || document.activeElement;
    renderLightbox();
    lightbox.hidden = false;
    document.body.classList.add('lb-open');
    if (lbCloseBtn) lbCloseBtn.focus();
  };

  const closeLightbox = () => {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.classList.remove('lb-open');
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
  };

  const stepLightbox = (dir) => {
    if (!lbItems.length) return;
    lbIndex = (lbIndex + dir + lbItems.length) % lbItems.length;
    renderLightbox();
  };

  if (lbCloseBtn) lbCloseBtn.addEventListener('click', closeLightbox);
  if (lbPrevBtn) lbPrevBtn.addEventListener('click', () => stepLightbox(-1));
  if (lbNextBtn) lbNextBtn.addEventListener('click', () => stepLightbox(1));
  if (lightbox) {
    lightbox.querySelectorAll('[data-lb-close]').forEach((el) => {
      el.addEventListener('click', closeLightbox);
    });
  }
  document.addEventListener('keydown', (e) => {
    if (!lightbox || lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') stepLightbox(-1);
    if (e.key === 'ArrowRight') stepLightbox(1);
  });

  const galleryGrid = document.getElementById('gallery-grid');
  if (galleryGrid && Array.isArray(site.gallery)) {
    galleryGrid.innerHTML = '';
    site.gallery.forEach((item, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'gallery-item';

      const img = document.createElement('img');
      img.src = item.src;
      img.alt = item.alt;
      img.width = item.width;
      img.height = item.height;
      img.loading = 'lazy';
      img.decoding = 'async';

      const tag = document.createElement('span');
      tag.className = 'gallery-label';
      tag.textContent = item.tag;

      btn.append(img, tag);
      btn.addEventListener('click', () => openLightbox(site.gallery, idx, btn));
      galleryGrid.appendChild(btn);
    });
  }

  // Reviews
  const reviewsGrid = document.getElementById('reviews-grid');
  if (reviewsGrid && Array.isArray(site.reviews)) {
    reviewsGrid.innerHTML = '';
    site.reviews.forEach((rev) => {
      const card = document.createElement('article');
      card.className = 'review-card';

      const note = document.createElement('span');
      note.className = 'sample-tag';
      note.textContent = rev.note || 'Sample review: replace with a real one';

      const quote = document.createElement('p');
      quote.className = 'review-text';
      quote.textContent = `"${fillTokens(rev.text)}"`;

      const authorWrap = document.createElement('p');
      authorWrap.className = 'review-author';
      const strong = document.createElement('strong');
      strong.textContent = rev.author;
      const ctx = document.createElement('span');
      ctx.textContent = fillTokens(rev.context);
      authorWrap.append(strong, ctx);

      card.append(note, quote, authorWrap);
      reviewsGrid.appendChild(card);
    });
  }

  // Special Feature 3: Pickup Request Form + Calculated Order -> WhatsApp
  const pickupDateInput = document.getElementById('pickup-date');
  const pickupSlotSelect = document.getElementById('pickup-slot');
  const pickupStatus = document.getElementById('pickup-status');

  if (pickupDateInput) {
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    const today = `${yyyy}-${mm}-${dd}`;
    pickupDateInput.min = today;
    pickupDateInput.value = today;
  }

  if (pickupSlotSelect && site.pickup && Array.isArray(site.pickup.timeSlots)) {
    pickupSlotSelect.innerHTML = '';
    site.pickup.timeSlots.forEach((slot) => {
      const opt = document.createElement('option');
      opt.value = slot;
      opt.textContent = slot;
      pickupSlotSelect.appendChild(opt);
    });
  }

  document.querySelectorAll('form[data-whatsapp]').forEach((form) => {
    const submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn && !hasValidPhone) submitBtn.hidden = true;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!hasValidPhone) return;

      const lines = [...new FormData(form)]
        .filter(([, v]) => String(v).trim())
        .map(([k, v]) => `${k}: ${String(v).trim()}`);

      const snap = getOrderSnapshot();
      const orderBlock = snap.selected.length
        ? `\n\nCalculated Order:\n${formatOrderLinesText(snap)}`
        : '\n\nOrder: General pickup (items to be counted at pickup)';

      const header = (site.pickup && site.pickup.whatsappHeader) || form.dataset.whatsapp;
      const msg = `${header} for ${site.name} (${site.city}):\n${lines.join('\n')}${orderBlock}`;
      const url = wa(msg);

      if (pickupStatus) {
        pickupStatus.textContent = '';
        const text = document.createTextNode('Opening WhatsApp with your pickup request — ');
        const fallback = document.createElement('a');
        fallback.href = url;
        fallback.target = '_blank';
        fallback.rel = 'noopener noreferrer';
        fallback.textContent = 'click here if it did not open';
        pickupStatus.append(text, fallback, document.createTextNode('.'));
      }
      window.open(url, '_blank', 'noopener,noreferrer');
    });
  });

  window.SITE_LIVE = site;
})();
