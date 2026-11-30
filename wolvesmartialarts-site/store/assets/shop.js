/* =============================================================================
   Wolves Martial Arts — SHOP
   Draws every shop page from data.js and runs the bag, wishlist, search,
   filters, country switch and WhatsApp ordering. Day-to-day edits belong in
   data.js, not here.

   1. Helpers           5. Shared page pieces    9.  Search panel
   2. Addresses          6. Pages                 10. Header, country, menu
   3. Prices + catalogue 7. Router + page meta    11. Start
   4. Bag + wishlist     8. Page interactions
   ============================================================================= */
(() => {
  'use strict';

  const D = window.SHOP_DATA;
  if (!D) { console.error('[shop] data.js did not load'); return; }

  /* 1. HELPERS =============================================================== */

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  /* Every value from data.js passes through this before going into the page. */
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const unique = list => [...new Set(list)];
  const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
  const icon = (id, cls = '') => `<svg class="${cls}" aria-hidden="true"><use href="#i-${id}"/></svg>`;

  /* localStorage, which can throw in private browsing */
  const saved = {
    get(key, fallback) {
      let v = null;
      try { v = localStorage.getItem(key); } catch { return fallback; }
      if (v == null) return fallback;
      try { return JSON.parse(v); } catch { return v; }   // older visits stored plain text, e.g. PK
    },
    set(key, value) {
      try { value == null ? localStorage.removeItem(key) : localStorage.setItem(key, JSON.stringify(value)); }
      catch { /* not saved — the shop still works for this visit */ }
    }
  };

  function openWhatsApp(text) {
    const url = `https://wa.me/${D.SHOP.whatsapp}?text=${encodeURIComponent(text)}`;
    if (!window.open(url, '_blank')) window.location.href = url;
  }


  /* 2. ADDRESSES =============================================================
     Online every /store/... address is served by store/index.html (see
     _redirects). Opened straight from the folder there is no server, so the
     shop falls back to #/... addresses instead. */

  const OFFLINE = location.protocol === 'file:';
  const ROOT = '/store/';
  const ORIGIN = 'https://wolvesmartialarts.netlify.app';

  const link = path => (OFFLINE ? '#/' : ROOT) + path;
  const photo = file => (OFFLINE ? 'assets/img/' : ROOT + 'assets/img/') + file;
  const absolute = path => ORIGIN + ROOT + path;

  function currentPath() {
    if (OFFLINE) return location.hash.replace(/^#\/?/, '').split('?')[0];
    const i = location.pathname.indexOf(ROOT);
    return i === -1 ? '' : location.pathname.slice(i + ROOT.length);
  }

  function currentQuery() {
    const query = OFFLINE ? (location.hash.split('?')[1] || '') : location.search;
    return new URLSearchParams(query).get('q') || '';
  }


  /* 3. PRICES + CATALOGUE ==================================================== */

  const PRODUCTS = D.PRODUCTS;

  /* Country: saved choice, else the visitor's own browser settings. */
  function detectMarket() {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    const langs = [...(navigator.languages || []), navigator.language || ''];
    if (/Karachi|Islamabad|Lahore/i.test(zone) || langs.some(l => /-PK\b/i.test(l))) return 'PK';
    return D.DEFAULT_MARKET;
  }
  let marketCode = saved.get('rma_market', null);
  if (!D.MARKETS[marketCode]) marketCode = detectMarket();
  const market = () => D.MARKETS[marketCode];

  function setMarket(code) {
    if (!D.MARKETS[code] || code === marketCode) return;
    marketCode = code;
    saved.set('rma_market', code);
    paintMarketButton();
    renderPage();
    if (bagIsOpen()) renderBag();
  }

  /* What the product costs right now in the active country. */
  function priceOf(p) {
    const full = typeof p.price?.[marketCode] === 'number' ? p.price[marketCode] : null;
    const sale = typeof p.salePrice?.[marketCode] === 'number' ? p.salePrice[marketCode] : null;
    const onSale = sale != null && full != null && sale < full;
    return {
      amount: sale ?? full,
      was: sale != null ? full : null,
      onSale,
      percentOff: onSale ? Math.round((1 - sale / full) * 100) : 0
    };
  }

  /* PKR 8,500  ·  $78.00 */
  function money(amount) {
    if (amount == null) return '';
    const m = market();
    const n = Number(amount).toLocaleString(m.locale, { minimumFractionDigits: m.decimals, maximumFractionDigits: m.decimals });
    return m.symbol + (m.symbol.length > 1 ? ' ' : '') + n;
  }

  /* Delivery for an order value: either a charge (with a free-delivery
     threshold) or, where it is arranged in person, a label instead. */
  function deliveryFor(subtotal) {
    const m = market();
    const d = m.delivery;
    if (d.arranged) {
      return { arranged: true, text: d.label, charge: 0, free: false, remaining: 0, estimate: d.estimate, note: d.note, cod: m.cod };
    }
    const free = d.freeOver != null && subtotal >= d.freeOver;
    return {
      arranged: false,
      text: free ? 'Free' : money(d.flat),
      charge: free ? 0 : d.flat,
      free,
      freeOver: d.freeOver,
      remaining: free || d.freeOver == null ? 0 : d.freeOver - subtotal,
      estimate: d.estimate, note: d.note, cod: m.cod
    };
  }

  const productBySlug = slug => PRODUCTS.find(p => p.slug === slug);
  const productById = id => PRODUCTS.find(p => p.id === id);
  const categoryBySlug = slug => D.CATEGORIES.find(c => c.slug === slug);
  const inCategory = (cat, sub) => PRODUCTS.filter(p => p.category === cat && (!sub || p.subcategory === sub));

  /* A product with no stock list is always available. */
  function inStock(p, size) {
    if (!p.stock) return true;
    if (size == null) return Object.values(p.stock).some(n => n > 0);
    return p.stock[size] === undefined || p.stock[size] > 0;
  }

  const featuredScore = p => (p.isFeatured ? 4 : 0) + (p.isBestSeller ? 2 : 0) + (p.isNew ? 1 : 0);
  const SORTS = {
    'featured':   (a, b) => featuredScore(b) - featuredScore(a),
    'newest':     (a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0),
    'price-asc':  (a, b) => (priceOf(a).amount || 0) - (priceOf(b).amount || 0),
    'price-desc': (a, b) => (priceOf(b).amount || 0) - (priceOf(a).amount || 0),
    'name':       (a, b) => a.name.localeCompare(b.name)
  };
  const sorted = (list, how = 'featured') => [...list].sort(SORTS[how] || SORTS.featured);

  /* Every word must match something; matches in the name rank highest. */
  function search(query) {
    const words = String(query).toLowerCase().trim().split(/\s+/).filter(Boolean);
    if (!words.length) return [];
    return PRODUCTS.map(p => {
      const tags = (p.tags || []).join(' ').toLowerCase();
      const text = [p.name, p.type, p.category, p.subcategory, p.description, tags, ...p.colors.map(c => c.name)].join(' ').toLowerCase();
      if (!words.every(w => text.includes(w))) return null;
      const name = p.name.toLowerCase();
      const score = words.reduce((s, w) =>
        s + (name.startsWith(w) ? 6 : name.includes(w) ? 4 : 0) + (tags.includes(w) ? 2 : 0), 0);
      return { p, score };
    }).filter(Boolean).sort((a, b) => b.score - a.score).map(r => r.p);
  }

  /* "You may also need": same subcategory first, then the rest of the category. */
  function related(p, limit = 4) {
    const others = PRODUCTS.filter(o => o.id !== p.id && o.category === p.category);
    return [...others.filter(o => o.subcategory === p.subcategory), ...others.filter(o => o.subcategory !== p.subcategory)].slice(0, limit);
  }


  /* 4. BAG + WISHLIST ======================================================== */

  let bag = saved.get('rma_cart', []);
  if (!Array.isArray(bag)) bag = [];
  let wishlist = saved.get('rma_wishlist', []);
  if (!Array.isArray(wishlist)) wishlist = [];
  let couponCode = saved.get('rma_coupon', null);

  const lineKey = l => `${l.id}|${l.size || ''}|${l.color || ''}`;
  const bagCount = () => bag.reduce((n, l) => n + l.qty, 0);

  function saveBag() {
    saved.set('rma_cart', bag);
    paintBagCount();
  }

  function addToBag(id, size, color, qty = 1) {
    const line = { id, size: size || null, color: color || null, qty };
    const existing = bag.find(l => lineKey(l) === lineKey(line));
    if (existing) existing.qty = Math.min(99, existing.qty + qty);
    else bag.push(line);
    saveBag();
  }

  function setQty(key, qty) {
    if (qty <= 0) bag = bag.filter(l => lineKey(l) !== key);
    else bag.forEach(l => { if (lineKey(l) === key) l.qty = Math.min(99, qty); });
    saveBag();
  }

  /* Bag lines with their product details, skipping anything deleted from data.js. */
  function bagLines() {
    return bag.map(l => {
      const product = productById(l.id);
      if (!product) return null;
      const unit = priceOf(product).amount || 0;
      return { ...l, key: lineKey(l), product, total: unit * l.qty };
    }).filter(Boolean);
  }

  function findCoupon(code) {
    const wanted = String(code || '').trim().toUpperCase();
    return D.COUPONS.find(c =>
      c.active !== false &&
      c.code.toUpperCase() === wanted &&
      !(c.expires && new Date(c.expires) < new Date())) || null;
  }

  function bagTotals() {
    const subtotal = bagLines().reduce((n, l) => n + l.total, 0);
    const c = findCoupon(couponCode);
    let discount = 0;
    if (c) {
      const min = c.minSpend?.[marketCode];
      if (typeof min !== 'number' || subtotal >= min) {
        if (typeof c.off === 'number') discount = Math.round(subtotal * c.off / 100);
        else if (typeof c.amount?.[marketCode] === 'number') discount = c.amount[marketCode];
      }
    }
    discount = Math.min(discount, subtotal);
    const delivery = deliveryFor(subtotal - discount);
    return { subtotal, discount, coupon: discount > 0 ? c.code : null, delivery, total: subtotal - discount + delivery.charge };
  }

  function applyCoupon(code) {
    const c = findCoupon(code);
    if (!c) return { ok: false, message: 'That code is not valid.' };
    const min = c.minSpend?.[marketCode];
    if (typeof min === 'number' && bagTotals().subtotal < min) {
      return { ok: false, message: `Spend ${money(min)} to use this code.` };
    }
    couponCode = c.code;
    saved.set('rma_coupon', couponCode);
    return { ok: true, message: c.label || 'Discount applied.' };
  }

  const isWished = id => wishlist.includes(id);
  function toggleWish(id) {
    wishlist = isWished(id) ? wishlist.filter(x => x !== id) : [...wishlist, id];
    saved.set('rma_wishlist', wishlist);
    return isWished(id);
  }

  /* --- the order ----------------------------------------------------------- */

  function orderRef() {
    const d = new Date();
    const pad = n => String(n).padStart(2, '0');
    return `RMA-${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
  }

  const variantText = l => [l.color, l.size && l.size !== 'One size' ? `Size ${l.size}` : null].filter(Boolean);

  function orderMessage(ref, details = {}) {
    const t = bagTotals();
    const m = market();
    const lines = [`Hi ${D.SHOP.clubName}, I'd like to place an order.`, '', `Order: ${ref}`, ''];
    bagLines().forEach(l => {
      const v = variantText(l);
      lines.push(`${l.qty}× ${l.product.name}${v.length ? ` (${v.join(', ')})` : ''}  —  ${money(l.total)}`);
    });
    lines.push('', `Subtotal: ${money(t.subtotal)}`);
    if (t.discount) lines.push(`Discount (${t.coupon}): -${money(t.discount)}`);
    lines.push(`Delivery: ${t.delivery.text}`);
    lines.push(`Total: ${money(t.total)}${m.symbol === m.currency ? '' : ' ' + m.currency}`);
    if (t.delivery.arranged) lines.push(`(${t.delivery.estimate})`);

    const fields = [['Name', details.name], ['Phone', details.phone], ['Address', details.address],
                    ['City', details.city], ['Payment', details.payment], ['Note', details.note]];
    if (details.name || details.phone || details.address) {
      lines.push('');
      fields.forEach(([label, v]) => { if (v) lines.push(`${label}: ${v}`); });
    }
    lines.push('', 'Sent from the website shop');
    return lines.join('\n');
  }

  /* Keep a copy in the Netlify Forms inbox (form "shop-order" in index.html). */
  function saveOrder(ref, details = {}) {
    if (OFFLINE) return Promise.resolve();
    const t = bagTotals();
    const m = market();
    const fields = {
      'form-name': 'shop-order', order_ref: ref,
      name: details.name || '', phone: details.phone || '', email: '',
      address: details.address || '', city: details.city || '', postcode: details.postcode || '',
      country: m.name, market: m.code, currency: m.currency,
      payment: details.payment || 'WhatsApp',
      subtotal: t.subtotal, delivery: t.delivery.charge, discount: t.discount, total: t.total,
      note: details.note || '',
      items: bagLines().map(l =>
        `${l.qty}× ${l.product.name} [${l.product.sku}]${l.color ? ' / ' + l.color : ''}${l.size ? ' / ' + l.size : ''} = ${money(l.total)}`).join('\n')
    };
    return fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(fields).toString()
    });
  }

  /* Order straight from the bag (or "Buy now"), details arranged on WhatsApp. */
  function quickOrder(paymentNote) {
    const ref = orderRef();
    openWhatsApp(orderMessage(ref, { payment: 'To be arranged on WhatsApp' }));
    saveOrder(ref, { payment: paymentNote }).catch(() => {});
  }

  /* --- the bag drawer ------------------------------------------------------ */

  const drawer = $('#bag');
  const scrim = $('#scrim');
  let focusBeforeBag = null;

  const bagIsOpen = () => drawer.classList.contains('is-open');

  function paintBagCount() {
    const n = bagCount();
    $$('[data-bag-count]').forEach(el => { el.textContent = n; el.hidden = n === 0; });
    $$('[data-bag-label]').forEach(el => { el.textContent = `(${n})`; });
  }

  function openBag() {
    focusBeforeBag = document.activeElement;
    drawer.hidden = scrim.hidden = false;
    renderBag();
    requestAnimationFrame(() => { drawer.classList.add('is-open'); scrim.classList.add('is-open'); });
    drawer.setAttribute('aria-hidden', 'false');
    document.body.classList.add('is-locked');
    $('#bagClose').focus();
  }

  function closeBag() {
    if (!bagIsOpen()) return;
    drawer.classList.remove('is-open');
    scrim.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('is-locked');
    setTimeout(() => { if (!bagIsOpen()) drawer.hidden = scrim.hidden = true; }, 260);
    focusBeforeBag?.focus?.();
  }

  function freeDeliveryProgress(t) {
    const d = t.delivery;
    if (d.arranged) return `<div class="ship-progress ship-progress--note"><p>${esc(d.estimate)}</p></div>`;
    if (d.free) return '<div class="ship-progress ship-progress--won"><p>Free delivery unlocked</p></div>';
    if (!d.freeOver) return '';
    const pct = Math.min(100, Math.round((t.subtotal - t.discount) / d.freeOver * 100));
    return `<div class="ship-progress">
      <p>Spend <b>${money(d.remaining)}</b> more for free delivery</p>
      <div class="ship-progress__bar"><span style="width:${pct}%"></span></div>
    </div>`;
  }

  function totalsList(t) {
    return `<dl class="totals">
      <div><dt>Subtotal</dt><dd>${money(t.subtotal)}</dd></div>
      ${t.discount ? `<div class="totals__off"><dt>Discount</dt><dd>−${money(t.discount)}</dd></div>` : ''}
      <div><dt>Delivery</dt><dd>${esc(t.delivery.text)}</dd></div>
      <div class="totals__total"><dt>Total</dt><dd>${money(t.total)}</dd></div>
    </dl>`;
  }

  function renderBag() {
    const lines = bagLines();
    const body = $('#bagBody');
    const foot = $('#bagFoot');

    if (!lines.length) {
      body.innerHTML = `<div class="bag__empty">
        ${icon('bag')}
        <p class="bag__empty-title">Your bag is empty</p>
        <p>Kit for the floor, not the shelf.</p>
        <a class="btn btn--red btn--sm" href="${link('all/')}" data-link>Start shopping</a>
      </div>`;
      foot.innerHTML = '';
      return;
    }

    body.innerHTML = lines.map(l => {
      const href = link(`p/${l.product.slug}/`);
      const v = variantText(l);
      return `<article class="bag-line">
        <a class="frame" href="${href}" data-link aria-label="${esc(l.product.name)}">${productImage(l.product)}</a>
        <div class="bag-line__body">
          <a class="bag-line__name" href="${href}" data-link>${esc(l.product.name)}</a>
          ${v.length ? `<p class="bag-line__variant">${esc(v.join(' · '))}</p>` : ''}
          <div class="bag-line__row">
            <div class="qty" role="group" aria-label="Quantity for ${esc(l.product.name)}">
              <button type="button" data-set-qty="${esc(l.key)}" data-to="${l.qty - 1}" aria-label="Reduce quantity">−</button>
              <span>${l.qty}</span>
              <button type="button" data-set-qty="${esc(l.key)}" data-to="${l.qty + 1}" aria-label="Increase quantity">+</button>
            </div>
            <span class="bag-line__price">${money(l.total)}</span>
          </div>
          <button type="button" class="bag-line__remove" data-set-qty="${esc(l.key)}" data-to="0">Remove</button>
        </div>
      </article>`;
    }).join('');

    const t = bagTotals();
    foot.innerHTML = `
      ${freeDeliveryProgress(t)}
      <form class="promo" id="promoForm">
        <label class="vh" for="promoInput">Discount code</label>
        <input id="promoInput" type="text" placeholder="Discount code" value="${esc(t.coupon || '')}">
        <button class="btn btn--ghost btn--sm" type="submit">Apply</button>
      </form>
      <p class="promo__msg" id="promoMsg" role="status"></p>
      ${totalsList(t)}
      <p class="bag__ship">${esc([t.delivery.estimate, t.delivery.note].filter(Boolean).join(' · '))}</p>
      <button class="btn btn--red btn--full" type="button" id="bagWhatsApp">${icon('wa', 'icon')} Send order on WhatsApp</button>
      ${t.delivery.cod ? `<a class="btn btn--ghost btn--full bag__checkout" href="${link('checkout/')}" data-link>Checkout — cash on delivery</a>` : ''}
      <p class="bag__fine">Nothing is charged here. We confirm your order and arrange payment with you directly.</p>`;
  }

  drawer.addEventListener('click', e => {
    const qty = e.target.closest('[data-set-qty]');
    if (qty) { setQty(qty.dataset.setQty, Number(qty.dataset.to)); renderBag(); return; }
    if (e.target.closest('#bagWhatsApp')) quickOrder('WhatsApp');
  });

  drawer.addEventListener('submit', e => {
    if (e.target.id !== 'promoForm') return;
    e.preventDefault();
    const code = $('#promoInput').value.trim();
    let result = null;
    if (code) result = applyCoupon(code);
    else { couponCode = null; saved.set('rma_coupon', null); }
    renderBag();
    if (result) {
      const msg = $('#promoMsg');
      msg.textContent = result.message;
      msg.className = `promo__msg ${result.ok ? 'is-ok' : 'is-bad'}`;
    }
  });

  /* keep keyboard focus inside the open drawer */
  drawer.addEventListener('keydown', e => {
    if (e.key !== 'Tab') return;
    const items = $$('a[href], button:not([disabled]), input', drawer);
    const first = items[0], last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  $('#bagOpen').addEventListener('click', openBag);
  $('#bagClose').addEventListener('click', closeBag);
  scrim.addEventListener('click', closeBag);

  /* another tab changed the bag */
  window.addEventListener('storage', e => {
    if (e.key !== 'rma_cart') return;
    bag = saved.get('rma_cart', []);
    paintBagCount();
    if (bagIsOpen()) renderBag();
  });


  /* 5. SHARED PAGE PIECES ==================================================== */

  /* A product photo, or a placeholder frame naming the file it is waiting for. */
  function productImage(p, index = 0, eager = false) {
    const file = p.images?.[index];
    if (file) {
      return `<img src="${esc(photo(file))}" alt="${esc(p.name)} — Wolves Martial Arts"
        width="${D.SHOP.imageWidth}" height="${D.SHOP.imageHeight}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
    }
    return `<div class="placeholder" role="img" aria-label="${esc(p.name)} — photograph coming soon">
      <b>${esc(p.name)}</b>
      <span class="placeholder__file">${esc(`${p.slug}-${index + 1}.jpg`)}</span>
      <span class="placeholder__size">${D.SHOP.imageWidth} × ${D.SHOP.imageHeight}</span>
    </div>`;
  }
  const photoCount = p => p.images?.length || 4;

  function badges(p) {
    const pr = priceOf(p);
    const out = [];
    if (pr.onSale) out.push(`<span class="badge badge--sale">−${pr.percentOff}%</span>`);
    else if (p.isNew) out.push('<span class="badge badge--new">New</span>');
    if (!inStock(p)) out.push('<span class="badge badge--out">Sold out</span>');
    return out.length ? `<div class="badges">${out.join('')}</div>` : '';
  }

  function priceTag(p) {
    const pr = priceOf(p);
    if (pr.amount == null) return '<span class="price price--ask">Price on request</span>';
    return `<span class="price${pr.onSale ? ' is-sale' : ''}">${money(pr.amount)}${pr.was != null ? ` <s>${money(pr.was)}</s>` : ''}</span>`;
  }

  /* Stars only appear once a real rating is entered in data.js. */
  function stars(p) {
    if (typeof p.rating !== 'number' || !p.reviewCount) return '';
    const full = Math.round(p.rating);
    const row = [1, 2, 3, 4, 5].map(i => `<span${i <= full ? ' class="on"' : ''}>★</span>`).join('');
    return `<span class="stars" aria-label="Rated ${p.rating} out of 5 from ${p.reviewCount} reviews">${row}<small>(${p.reviewCount})</small></span>`;
  }

  function colourDots(p) {
    if (p.colors.length < 2) return '';
    const dots = p.colors.slice(0, 5).map(c => `<span style="--c:${esc(c.hex)}" title="${esc(c.name)}"></span>`).join('');
    const more = p.colors.length > 5 ? `<small>+${p.colors.length - 5}</small>` : '';
    return `<div class="dots" aria-label="${p.colors.length} colours available">${dots}${more}</div>`;
  }

  function card(p, eager = false) {
    const href = link(`p/${p.slug}/`);
    const wished = isWished(p.id);
    const sizes = p.sizes.filter(s => inStock(p, s)).slice(0, 6);
    const who = p.gender === 'men' ? " · Men's" : p.gender === 'women' ? " · Women's" : '';
    return `<article class="card reveal">
      <div class="card__media">
        <a class="frame card__photo" href="${href}" data-link tabindex="-1" aria-hidden="true">
          ${productImage(p, 0, eager)}
          ${p.images?.length > 1 ? `<span class="card__alt">${productImage(p, 1)}</span>` : ''}
        </a>
        ${badges(p)}
        <button class="wish${wished ? ' is-on' : ''}" type="button" data-wish="${esc(p.id)}" aria-pressed="${wished}" aria-label="Save ${esc(p.name)} to your wishlist">${icon('heart')}</button>
        ${sizes.length ? `<div class="quick-add">
          <span>Quick add</span>
          <div>${sizes.map(s => `<button type="button" data-quick-add="${esc(p.id)}" data-size="${esc(s)}">${esc(s)}</button>`).join('')}</div>
        </div>` : ''}
      </div>
      <div class="card__body">
        <h3 class="card__name"><a href="${href}" data-link>${esc(p.name)}</a></h3>
        <p class="card__type">${esc(p.type)}${who}</p>
        ${stars(p)}
        <div class="card__foot">${priceTag(p)}${colourDots(p)}</div>
      </div>
    </article>`;
  }

  function grid(list, { eager = false, tight = false } = {}) {
    if (!list.length) {
      return `<div class="empty">
        <p class="empty__title">Nothing matches those filters</p>
        <p>Try clearing a couple of them.</p>
        <button class="btn btn--ghost btn--sm" type="button" data-clear-filters>Clear all filters</button>
      </div>`;
    }
    return `<div class="grid${tight ? ' grid--tight' : ''}">${list.map((p, i) => card(p, eager && i < 4)).join('')}</div>`;
  }

  function sectionHead(eyebrow, title, more) {
    return `<div class="section-head">
      <div>
        <p class="eyebrow reveal">${esc(eyebrow)}</p>
        <h2 class="title reveal">${title}</h2>
      </div>
      ${more ? `<a class="see-all reveal" href="${more.href}" data-link>${esc(more.text)}${icon('chev')}</a>` : ''}
    </div>`;
  }

  function breadcrumbs(trail) {
    return `<nav class="crumbs" aria-label="Breadcrumb"><ol>${trail.map((t, i) =>
      `<li>${i === trail.length - 1
        ? `<span aria-current="page">${esc(t.name)}</span>`
        : `<a href="${link(t.path)}" data-link>${esc(t.name)}</a>`}</li>`).join('')}</ol></nav>`;
  }

  function emptyPage(title, text, button) {
    return `<section class="band"><div class="wrap empty empty--page">
      <p class="empty__title">${title}</p>
      <p>${text}</p>
      ${button}
    </div></section>`;
  }


  /* 6. PAGES ================================================================= */

  /* Filters chosen on listing pages (kept while moving between them). */
  const filters = { sort: 'featured', gender: [], type: [], sizes: [], colors: [], rank: [], onSale: false, maxPrice: null };
  let filterSheetOpen = false;

  /* ---- shop home ---------------------------------------------------------- */
  function homeNote() {
    const d = deliveryFor(0);
    if (d.arranged) return `${esc(d.estimate)} · Delivery arranged with you`;
    return esc([d.cod && `Cash on delivery across ${market().name}`, d.freeOver && `Free delivery over ${money(d.freeOver)}`].filter(Boolean).join(' · '));
  }

  function pageHome() {
    setMeta({
      title: 'Shop | Wolves Martial Arts & Fitness Gym',
      description: 'Official kit from Wolves Martial Arts, Bahria Town — Kyokushin gi, belts, training equipment, hoodies, tees and trousers.',
      path: '',
      schema: [{ '@type': 'CollectionPage', name: 'Shop', url: absolute(''), isPartOf: { '@id': ORIGIN + '/#website' } },
               breadcrumbSchema([{ name: 'Home', path: '' }, { name: 'Shop', path: '' }])]
    });

    // The bands under the first grid skip anything already shown in it.
    const lead = sorted(PRODUCTS).slice(0, 8);
    const notInLead = p => !lead.includes(p);
    const newIn = sorted(PRODUCTS.filter(p => p.isNew)).filter(notInLead).slice(0, 6);
    const best = sorted(PRODUCTS.filter(p => p.isBestSeller)).filter(notInLead).slice(0, 6);
    const kyokushin = sorted(inCategory('kyokushin')).slice(0, 8);
    const belts = ['--b-white', '--b-yellow', '--b-green', '--b-blue', '--b-brown', '--b-black'];

    return `
    <section class="band shop-page shop-lead">
      <div class="wrap">
        <div class="section-head">
          <div>
            <p class="eyebrow">Official club kit</p>
            <h1 class="title">Shop <em>everything</em></h1>
            <p class="lede">Gi, belts and training wear from the floor at Bahria Town. Made for people who actually turn up — not for a shop window.</p>
          </div>
          <a class="see-all" href="${link('all/')}" data-link>All ${PRODUCTS.length} products${icon('chev')}</a>
        </div>
        <div class="chips">
          <a class="chip" href="${link('all/')}" data-link>Everything</a>
          ${D.CATEGORIES.map(c => `<a class="chip" href="${link(`c/${c.slug}/`)}" data-link>${esc(c.name)}</a>`).join('')}
        </div>
        ${grid(lead, { eager: true })}
        <p class="shop-lead__note">${homeNote()}</p>
      </div>
    </section>

    ${newIn.length ? `<section class="band band--alt">
      <div class="wrap">${sectionHead('Just in', 'New<br><em>arrivals</em>', { href: link('all/'), text: 'See all' })}${grid(newIn)}</div>
    </section>` : ''}

    <section class="band band--alt">
      <div class="wrap">
        <div class="kyokushin">
          <div>
            <p class="eyebrow reveal">The syllabus we teach</p>
            <h2 class="title reveal">Kyokushin<br><em>collection</em></h2>
            <p class="lede reveal">Gi that survives knockdown kumite, belts for every grade from white to dan, and the guards we make you wear before you spar.</p>
            <div class="belt-row reveal" aria-hidden="true">${belts.map(b => `<span style="background:var(${b})"></span>`).join('')}</div>
            <p class="button-row"><a class="btn btn--red" href="${link('c/kyokushin/')}" data-link>Shop Kyokushin</a></p>
          </div>
          <div class="kyokushin__links">
            ${categoryBySlug('kyokushin').children.map(k => `
              <a class="reveal" href="${link(`c/kyokushin/${k.slug}/`)}" data-link>
                <b>${esc(k.name)}</b><span>${plural(inCategory('kyokushin', k.slug).length, 'item')}</span>${icon('chev')}
              </a>`).join('')}
          </div>
        </div>
        ${grid(kyokushin, { tight: true })}
      </div>
    </section>

    ${best.length ? `<section class="band">
      <div class="wrap">${sectionHead('What sells', 'Best<br><em>sellers</em>', { href: link('all/'), text: 'See all' })}${grid(best)}</div>
    </section>` : ''}

    <section class="band band--alt">
      <div class="wrap">
        ${sectionHead('Shop by', 'Find your<br><em>kit</em>')}
        <div class="categories">
          ${D.CATEGORIES.map(c => {
            const items = sorted(inCategory(c.slug));
            return `<a class="category reveal" href="${link(`c/${c.slug}/`)}" data-link style="--accent:var(${c.accent})">
              <span class="frame category__photo">${items[0] ? productImage(items[0]) : ''}</span>
              <span class="category__body">
                <span class="category__name">${esc(c.name)}</span>
                <span class="category__kids">${c.children.map(k => esc(k.name)).join(' · ')}</span>
                <span class="category__count">${plural(items.length, 'item')}</span>
              </span>
            </a>`;
          }).join('')}
        </div>
      </div>
    </section>

    <section class="band club-band">
      <div class="wrap club-band__in">
        <div>
          <p class="eyebrow reveal">Why we sell this</p>
          <h2 class="title reveal">Kit from<br><em>a real dojo</em></h2>
          <p class="lede reveal">Every item here is something we already use on the floor at Civic Centre. The gi is the gi our beginners are handed. The guards are the ones you have to wear before you spar. Nothing is on this page because it looked good in a catalogue.</p>
          <p class="button-row"><a class="btn btn--ghost" href="/#join">Book a free trial class</a></p>
        </div>
        <img class="reveal" src="${OFFLINE ? '../' : '/'}assets/img/gallery-team.jpg" width="1200" height="704" loading="lazy" alt="Instructors and students of Wolves Martial Arts together on the dojo floor">
      </div>
    </section>`;
  }

  /* ---- listing: all products, a category or a subcategory ----------------- */
  function applyFilters(list) {
    return list.filter(p =>
      (!filters.gender.length || p.gender === 'unisex' || filters.gender.includes(p.gender)) &&
      (!filters.type.length || filters.type.includes(p.type)) &&
      (!filters.sizes.length || p.sizes.some(s => filters.sizes.includes(s))) &&
      (!filters.colors.length || p.colors.some(c => filters.colors.includes(c.name))) &&
      (!filters.rank.length || filters.rank.includes(p.kyokushin?.beltColor)) &&
      (!filters.onSale || priceOf(p).onSale) &&
      (filters.maxPrice == null || (priceOf(p).amount || 0) <= filters.maxPrice));
  }

  const activeFilterCount = () => filters.gender.length + filters.type.length + filters.sizes.length +
    filters.colors.length + filters.rank.length + (filters.onSale ? 1 : 0) + (filters.maxPrice != null ? 1 : 0);

  function clearFilters() {
    Object.assign(filters, { gender: [], type: [], sizes: [], colors: [], rank: [], onSale: false, maxPrice: null });
  }

  function activeFilterChips() {
    if (!activeFilterCount()) return '';
    const chip = (group, value, label = value) =>
      `<button class="active-filter" type="button" data-unset="${group}" data-value="${esc(value)}">${esc(label)}${icon('close')}</button>`;
    const genderName = g => (g === 'men' ? 'Men' : g === 'women' ? 'Women' : g);
    return `<div class="active-filters">
      ${filters.gender.map(v => chip('gender', v, genderName(v))).join('')}
      ${['type', 'sizes', 'colors', 'rank'].map(g => filters[g].map(v => chip(g, v)).join('')).join('')}
      ${filters.onSale ? chip('onSale', '1', 'On sale') : ''}
      ${filters.maxPrice != null ? chip('maxPrice', '1', `Under ${money(filters.maxPrice)}`) : ''}
      <button class="active-filter active-filter--clear" type="button" data-clear-filters>Clear all</button>
    </div>`;
  }

  function filterGroup(title, group, values, label = v => v) {
    if (!values.length) return '';
    const isSize = group === 'sizes';
    return `<details class="filter-group" open>
      <summary>${esc(title)}${icon('chev')}</summary>
      <div class="filter-group__body${isSize ? ' filter-group__body--sizes' : ''}">
        ${values.map(v => `<label class="${isSize ? 'size-box' : 'check'}">
          <input type="checkbox" data-filter="${group}" value="${esc(v)}"${filters[group].includes(v) ? ' checked' : ''}>
          <span>${esc(label(v))}</span>
        </label>`).join('')}
      </div>
    </details>`;
  }

  function filterPanel(list) {
    const prices = list.map(p => priceOf(p).amount).filter(n => typeof n === 'number');
    const min = prices.length ? Math.floor(Math.min(...prices)) : 0;
    const max = prices.length ? Math.ceil(Math.max(...prices)) : 0;
    const current = filters.maxPrice ?? max;
    return `<div class="filters__top">
        <h2>Filters</h2>
        <button class="icon-btn" type="button" data-close-filters aria-label="Close filters">${icon('close')}</button>
      </div>
      ${filterGroup('Gender', 'gender', unique(list.map(p => p.gender)).filter(g => g !== 'unisex'), g => (g === 'men' ? 'Men' : g === 'women' ? 'Women' : g))}
      ${filterGroup('Product type', 'type', unique(list.map(p => p.type)))}
      ${filterGroup('Size', 'sizes', unique(list.flatMap(p => p.sizes)))}
      ${filterGroup('Colour', 'colors', unique(list.flatMap(p => p.colors.map(c => c.name))))}
      ${filterGroup('Belt rank', 'rank', unique(list.map(p => p.kyokushin?.beltColor).filter(Boolean)))}
      <details class="filter-group" open>
        <summary>Price${icon('chev')}</summary>
        <div class="filter-group__body">
          <label class="price-range">
            <span class="vh">Maximum price</span>
            <input type="range" id="priceRange" min="${min}" max="${max}" value="${current}" step="${max > 1000 ? 100 : 1}">
            <output id="priceOut">Up to ${money(current)}</output>
          </label>
          <label class="check">
            <input type="checkbox" data-filter="onSale"${filters.onSale ? ' checked' : ''}>
            <span>On sale only</span>
          </label>
        </div>
      </details>
      <button class="btn btn--ghost btn--full filters__apply" type="button" data-close-filters>Show results</button>`;
  }

  function pageList(route) {
    const cat = route.category ? categoryBySlug(route.category) : null;
    if (route.category && !cat) return pageMissing();
    const sub = cat && route.sub ? cat.children.find(k => k.slug === route.sub) : null;
    if (route.sub && !sub) return pageMissing();

    const all = cat ? inCategory(cat.slug, sub?.slug) : PRODUCTS;
    const shown = sorted(applyFilters(all), filters.sort);
    const title = !cat ? 'All products' : sub ? `${cat.name} — ${sub.name}` : cat.name;
    const path = !cat ? 'all/' : `c/${cat.slug}/${sub ? sub.slug + '/' : ''}`;

    const trail = [{ name: 'Shop', path: '' }];
    if (cat) trail.push({ name: cat.name, path: `c/${cat.slug}/` });
    if (sub) trail.push({ name: sub.name, path });
    if (!cat) trail.push({ name: 'All products', path });

    setMeta({
      title: `${title} | Shop | Wolves Martial Arts`,
      description: `${cat ? cat.blurb + ' ' : ''}Official club kit from Wolves Martial Arts, Bahria Town. ${plural(all.length, 'product')}.`,
      path,
      schema: [{ '@type': 'CollectionPage', name: title, url: absolute(path) }, breadcrumbSchema(trail)]
    });

    const count = activeFilterCount();
    const sortOptions = [['featured', 'Featured'], ['newest', 'Newest'], ['price-asc', 'Price: low to high'],
                         ['price-desc', 'Price: high to low'], ['name', 'Name A–Z']];

    return `<section class="band shop-page">
      <div class="wrap">
        ${breadcrumbs(trail)}
        <div class="list-head">
          <h1 class="title">${esc(title)}</h1>
          ${cat && !sub ? `<p class="lede">${esc(cat.blurb)}</p>` : ''}
        </div>
        ${cat ? `<div class="chips">
          <a class="chip${sub ? '' : ' is-on'}" href="${link(`c/${cat.slug}/`)}" data-link>All ${esc(cat.name)}</a>
          ${cat.children.map(k => `<a class="chip${sub?.slug === k.slug ? ' is-on' : ''}" href="${link(`c/${cat.slug}/${k.slug}/`)}" data-link>${esc(k.name)}</a>`).join('')}
        </div>` : ''}
        <div class="listing">
          <aside class="filters${filterSheetOpen ? ' is-open' : ''}" id="filters" aria-label="Filters">${filterPanel(all)}</aside>
          <div>
            <div class="toolbar">
              <button class="btn btn--ghost btn--sm toolbar__filters" type="button" data-open-filters>
                ${icon('filter')} Filters${count ? ` <b>${count}</b>` : ''}
              </button>
              <p class="toolbar__count" role="status">${shown.length} of ${plural(all.length, 'product')}</p>
              <label>
                <span class="vh">Sort products by</span>
                <select class="select sort" id="sort">
                  ${sortOptions.map(([v, label]) => `<option value="${v}"${filters.sort === v ? ' selected' : ''}>${label}</option>`).join('')}
                </select>
              </label>
            </div>
            ${activeFilterChips()}
            ${grid(shown, { eager: true })}
          </div>
        </div>
      </div>
    </section>`;
  }

  /* ---- product page ------------------------------------------------------- */
  function accordion(id, title, body) {
    return `<details class="accordion" id="${id}">
      <summary>${title}${icon('chev')}</summary>
      <div class="accordion__body">${body}</div>
    </details>`;
  }

  const specList = rows => `<dl class="specs">${rows.filter(([, v]) => v)
    .map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`;

  function pageProduct(slug) {
    const p = productBySlug(slug);
    if (!p) return pageMissing();

    const cat = categoryBySlug(p.category);
    const sub = cat.children.find(k => k.slug === p.subcategory);
    const trail = [
      { name: 'Shop', path: '' },
      { name: cat.name, path: `c/${cat.slug}/` },
      { name: sub ? sub.name : p.type, path: `c/${cat.slug}/${p.subcategory}/` },
      { name: p.name, path: `p/${p.slug}/` }
    ];
    setMeta({
      title: `${p.name} | Shop | Wolves Martial Arts`,
      description: p.description.slice(0, 155),
      path: `p/${p.slug}/`,
      schema: [productSchema(p), breadcrumbSchema(trail)]
    });

    const pr = priceOf(p);
    const available = inStock(p);
    const frames = photoCount(p);
    const guide = D.SIZE_GUIDES[D.SIZE_GUIDE_FOR[p.type]];
    const ship = deliveryFor(pr.amount || 0);
    const shipText = p.shippingOverride?.[marketCode] || [ship.estimate && ship.estimate + '.', ship.note].filter(Boolean).join(' ');
    const k = p.kyokushin;

    const gallery = `<div class="gallery-pdp">
      <div class="frame gallery-pdp__main" id="mainPhoto">${productImage(p, 0, true)}${badges(p)}</div>
      ${frames > 1 ? `<div class="gallery-pdp__thumbs" role="tablist" aria-label="Product photos">
        ${Array.from({ length: frames }, (_, i) => `<button class="frame${i === 0 ? ' is-on' : ''}" type="button" role="tab"
          aria-selected="${i === 0}" data-photo="${i}" aria-label="Photo ${i + 1} of ${frames}">${productImage(p, i)}</button>`).join('')}
      </div>` : ''}
      ${p.images?.length ? '' : '<p class="gallery-pdp__note">Photographs of this item are being shot. The frames above show the exact size and shape they will fill.</p>'}
    </div>`;

    const colours = p.colors.length ? `<div class="option">
      <p class="option__label">Colour <b id="colourName">${esc(p.colors[0].name)}</b></p>
      <div class="option__row" role="radiogroup" aria-label="Colour">
        ${p.colors.map((c, i) => `<button type="button" class="swatch${i === 0 ? ' is-on' : ''}" role="radio" aria-checked="${i === 0}"
          data-colour="${esc(c.name)}" style="--c:${esc(c.hex)}" title="${esc(c.name)}"><span class="vh">${esc(c.name)}</span></button>`).join('')}
      </div>
    </div>` : '';

    const sizes = p.sizes.length ? `<div class="option">
      <p class="option__label">Size ${guide ? '<button type="button" class="option__guide" data-open-guide>Size guide</button>' : ''}</p>
      <div class="option__row" id="sizes" role="radiogroup" aria-label="Size">
        ${p.sizes.map(s => {
          const ok = inStock(p, s);
          return `<button type="button" class="size${ok ? '' : ' is-out'}" role="radio" aria-checked="false" data-size="${esc(s)}"${ok ? '' : ' disabled'}>${esc(s)}</button>`;
        }).join('')}
      </div>
      <p class="option__error" id="sizeError" role="alert" hidden>Choose a size first</p>
    </div>` : '';

    const details = [
      accordion('acc-spec', 'Specifications', specList(Object.entries(p.specs || {}))),
      k ? accordion('acc-kyo', 'Kyokushin details', specList([['Grade', k.rank], ['Notes', k.rankNote], ['Sizing', k.giSize], ['Training level', k.trainingLevel], ['Fit', k.fit]])) : '',
      guide ? accordion('acc-size', esc(guide.title), `<p class="guide-note">${esc(guide.note)}</p>
        <div class="table-scroll"><table class="guide">
          <thead><tr>${guide.columns.map(c => `<th scope="col">${esc(c)}</th>`).join('')}</tr></thead>
          <tbody>${guide.rows.map(r => `<tr>${r.map((cell, i) => i ? `<td>${esc(cell)}</td>` : `<th scope="row">${esc(cell)}</th>`).join('')}</tr>`).join('')}</tbody>
        </table></div>`) : '',
      accordion('acc-ship', 'Delivery &amp; returns', `<p>${esc(shipText)}</p><p>${esc(D.SHOP.returnsPolicy)}</p>${ship.cod ? '<p>Cash on delivery is available on this order.</p>' : ''}`)
    ].join('');

    const rel = related(p);

    return `<section class="band shop-page product-page">
      <div class="wrap">
        ${breadcrumbs(trail)}
        <div class="product">
          ${gallery}
          <div class="buy">
            <p class="buy__category">${esc(cat.name)}${sub ? ' · ' + esc(sub.name) : ''}</p>
            <h1 class="buy__name">${esc(p.name)}</h1>
            ${stars(p)}
            <div class="buy__price">${priceTag(p)}${pr.onSale ? `<span class="badge badge--sale">Save ${pr.percentOff}%</span>` : ''}</div>
            <p class="buy__sku">${esc(p.sku)}</p>
            <p class="buy__desc">${esc(p.description)}</p>
            ${p.notice ? `<p class="notice">${esc(p.notice)}</p>` : ''}
            ${colours}
            ${sizes}
            <div class="buy__actions">
              <div class="qty qty--lg" role="group" aria-label="Quantity">
                <button type="button" data-step="-1" aria-label="Reduce quantity">−</button>
                <span id="qty">1</span>
                <button type="button" data-step="1" aria-label="Increase quantity">+</button>
              </div>
              <button class="btn btn--red btn--full" type="button" id="addToBag" data-add${available ? '' : ' disabled'}>${available ? 'Add to bag' : 'Sold out'}</button>
            </div>
            <button class="btn btn--ghost btn--full" type="button" data-buy-now${available ? '' : ' disabled'}>Buy now on WhatsApp</button>
            <button class="wish-row${isWished(p.id) ? ' is-on' : ''}" type="button" data-wish="${esc(p.id)}">${icon('heart')} Save to wishlist</button>
            <div class="accordions">${details}</div>
          </div>
        </div>
      </div>
      ${rel.length ? `<div class="wrap related">${sectionHead('Goes with this', 'You may<br><em>also need</em>')}${grid(rel, { tight: true })}</div>` : ''}
      <div class="sticky-buy" id="stickyBuy">
        <div class="sticky-buy__in">
          <div><b>${esc(p.name)}</b>${priceTag(p)}</div>
          <button class="btn btn--red btn--sm" type="button" data-add${available ? '' : ' disabled'}>${available ? 'Add to bag' : 'Sold out'}</button>
        </div>
      </div>
    </section>`;
  }

  /* ---- search results ----------------------------------------------------- */
  function pageSearch() {
    const q = currentQuery();
    const results = search(q);
    setMeta({
      title: `${q ? 'Search: ' + q : 'Search'} | Shop | Wolves Martial Arts`,
      description: 'Search results in the Wolves Martial Arts shop.',
      path: 'search/',
      schema: [{ '@type': 'SearchResultsPage', name: 'Search' }]
    });

    let body = grid(results, { eager: true });
    if (q && !results.length) {
      body = `<div class="empty">
        <p class="empty__title">Nothing found for "${esc(q)}"</p>
        <p>Try a shorter word — "gi", "belt", "hoodie" — or message us and we'll tell you if we can get it.</p>
        <a class="btn btn--red btn--sm" href="https://wa.me/${D.SHOP.whatsapp}" target="_blank" rel="noopener">Ask on WhatsApp</a>
      </div>`;
    }
    return `<section class="band shop-page">
      <div class="wrap">
        ${breadcrumbs([{ name: 'Shop', path: '' }, { name: 'Search', path: 'search/' }])}
        <h1 class="title">${q ? `Results for<br><em>${esc(q)}</em>` : 'Search'}</h1>
        <p class="lede">${q ? `${plural(results.length, 'product')} found.` : 'Type what you are looking for.'}</p>
        ${body}
      </div>
    </section>`;
  }

  /* ---- checkout (cash on delivery) ---------------------------------------- */
  function field(id, label, input, required, error) {
    return `<div class="field">
      <label for="${id}">${label}${required ? ' <i aria-hidden="true">*</i>' : ''}</label>
      ${input}
      ${error ? `<span class="error">${error}</span>` : ''}
    </div>`;
  }

  function pageCheckout() {
    setMeta({
      title: 'Checkout | Shop | Wolves Martial Arts',
      description: 'Complete your order — cash on delivery available across Pakistan.',
      path: 'checkout/',
      schema: [{ '@type': 'CheckoutPage', name: 'Checkout' }]
    });

    const lines = bagLines();
    if (!lines.length) {
      return emptyPage('Your bag is empty', 'Add something before checking out.',
        `<a class="btn btn--red btn--sm" href="${link('all/')}" data-link>Shop everything</a>`);
    }

    const t = bagTotals();
    const cod = market().cod;
    const payments = cod
      ? ['Cash on delivery', 'Bank transfer — send me details', 'Pay at the dojo']
      : ['Bank transfer — send me details', 'Pay on hand-over'];

    return `<section class="band shop-page">
      <div class="wrap">
        ${breadcrumbs([{ name: 'Shop', path: '' }, { name: 'Checkout', path: 'checkout/' }])}
        <h1 class="title">Almost<br><em>done</em></h1>
        <p class="lede">${cod
          ? 'Nothing is charged on this page. You give us your delivery details, we confirm the order on WhatsApp, and you pay the courier when it arrives.'
          : 'Nothing is charged on this page. You give us your details, we source your order within the US, and we confirm hand-over and payment with you on WhatsApp.'}</p>

        <div class="checkout">
          <form class="form" id="orderForm" novalidate>
            <div class="form__row">
              ${field('co_name', 'Full name', '<input id="co_name" name="name" type="text" autocomplete="name" required placeholder="e.g. Ahmed Raza">', true, 'Please enter a name')}
              ${field('co_phone', 'WhatsApp number', '<input id="co_phone" name="phone" type="tel" autocomplete="tel" required placeholder="03xx xxxxxxx">', true, 'Please enter a valid number')}
            </div>
            ${field('co_address', 'Delivery address', '<textarea id="co_address" name="address" required placeholder="House / flat, street, block, area"></textarea>', true, 'Please enter an address')}
            <div class="form__row">
              ${field('co_city', 'City', '<input id="co_city" name="city" type="text" autocomplete="address-level2" required placeholder="Rawalpindi">', true, 'Please enter a city')}
              ${field('co_post', 'Postcode', '<input id="co_post" name="postcode" type="text" autocomplete="postal-code" placeholder="46000">')}
            </div>
            ${field('co_note', 'Anything we should know', '<textarea id="co_note" name="note" placeholder="Landmark, best time to deliver, or a question about sizing."></textarea>')}
            ${field('co_pay', 'Payment', `<select id="co_pay" name="payment">${payments.map(o => `<option>${o}</option>`).join('')}</select>`)}
            <button class="btn btn--red btn--full" type="submit">Place order</button>
            <p class="form__status" id="orderStatus" role="status"></p>
            <p class="form__fine">We save your order and open WhatsApp so you can confirm it in one tap.</p>
          </form>

          <aside class="summary">
            <h2>Your order</h2>
            ${lines.map(l => {
              const v = variantText(l);
              return `<div class="summary__line">
                <span class="frame summary__photo">${productImage(l.product)}<b>${l.qty}</b></span>
                <span class="summary__name"><b>${esc(l.product.name)}</b>${v.length ? `<small>${esc(v.join(' · '))}</small>` : ''}</span>
                <span class="summary__price">${money(l.total)}</span>
              </div>`;
            }).join('')}
            ${totalsList(t)}
            <p class="bag__ship">${esc(`${t.delivery.estimate} · ${t.delivery.note}`)}</p>
            <a class="summary__back" href="${link('all/')}" data-link>Keep shopping</a>
          </aside>
        </div>
      </div>
    </section>`;
  }

  function pageMissing() {
    setMeta({ title: 'Not found | Shop | Wolves Martial Arts', description: 'That page does not exist.', path: '', schema: [] });
    return emptyPage('We could not find that',
      `The address <code>${esc(currentPath().replace(/\/+$/, ''))}</code> is not part of the shop.`,
      `<a class="btn btn--red btn--sm" href="${link('')}" data-link>Back to the shop</a>`);
  }


  /* 7. ROUTER + PAGE META ===================================================== */

  function route() {
    const [first, second, third] = currentPath().split('/').filter(Boolean);
    if (!first) return { page: 'home' };
    if (first === 'all') return { page: 'list' };
    if (first === 'c' && second) return { page: 'list', category: second, sub: third };
    if (first === 'p' && second) return { page: 'product', slug: second };
    if (first === 'search') return { page: 'search' };
    if (first === 'checkout') return { page: 'checkout' };
    return { page: 'missing' };
  }

  const view = $('#shopView');
  let currentRoute = route();

  function renderPage() {
    currentRoute = route();
    const r = currentRoute;
    view.innerHTML =
      r.page === 'home' ? pageHome() :
      r.page === 'list' ? pageList(r) :
      r.page === 'product' ? pageProduct(r.slug) :
      r.page === 'search' ? pageSearch() :
      r.page === 'checkout' ? pageCheckout() : pageMissing();
    paintCategoryBar(r);
    revealOnScroll();
    if (r.page === 'product') setUpProductPage(productBySlug(r.slug));
    document.body.classList.toggle('is-locked', filterSheetOpen && r.page === 'list');
  }

  function navigate(href) {
    if (OFFLINE) { location.hash = href.replace(/^#/, ''); return; }
    history.pushState({}, '', href);
    filterSheetOpen = false;
    renderPage();
    window.scrollTo(0, 0);
  }

  window.addEventListener('popstate', renderPage);
  window.addEventListener('hashchange', () => { if (OFFLINE) { renderPage(); window.scrollTo(0, 0); } });

  /* Title, description, canonical address and structured data for each page. */
  function setMeta({ title, description, path, schema }) {
    document.title = title;
    const set = (sel, attr, value) => { const el = $(sel); if (el) el.setAttribute(attr, value); };
    set('meta[name="description"]', 'content', description);
    set('meta[property="og:title"]', 'content', title);
    set('meta[property="og:description"]', 'content', description);
    set('meta[property="og:url"]', 'content', absolute(path));
    set('link[rel="canonical"]', 'href', absolute(path));
    $('#shopSchema').textContent = JSON.stringify(schema.length ? { '@context': 'https://schema.org', '@graph': schema } : {});
  }

  const breadcrumbSchema = trail => ({
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: t.name, item: absolute(t.path) }))
  });

  /* No rating is published until real customers have given one. */
  function productSchema(p) {
    const node = {
      '@type': 'Product',
      name: p.name, sku: p.sku, description: p.description,
      category: categoryBySlug(p.category).name,
      brand: { '@type': 'Brand', name: 'Wolves Martial Arts & Fitness Gym' },
      offers: {
        '@type': 'Offer',
        url: absolute(`p/${p.slug}/`),
        priceCurrency: market().currency,
        price: priceOf(p).amount,
        availability: `https://schema.org/${inStock(p) ? 'InStock' : 'OutOfStock'}`,
        seller: { '@id': ORIGIN + '/#dojo' }
      }
    };
    if (p.images?.length) node.image = p.images.map(f => ORIGIN + ROOT + 'assets/img/' + f);
    if (typeof p.rating === 'number' && p.reviewCount > 0) {
      node.aggregateRating = { '@type': 'AggregateRating', ratingValue: p.rating, reviewCount: p.reviewCount };
    }
    return node;
  }

  function paintCategoryBar(r) {
    const here = r.page === 'list' ? (r.category || 'all') : null;
    const item = (slug, name, href) => `<a href="${href}" data-link${here === slug ? ' class="is-here"' : ''}>${esc(name)}</a>`;
    $('#categoryBar').innerHTML = `<div class="category-bar__in">
      ${item('all', 'All', link('all/'))}
      ${D.CATEGORIES.map(c => item(c.slug, c.name, link(`c/${c.slug}/`))).join('')}
    </div>`;
  }

  let revealer = null;
  function revealOnScroll() {
    revealer?.disconnect();
    revealer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-in');
      revealer.unobserve(entry.target);
    }), { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    $$('.reveal', view).forEach((el, i) => {
      el.style.transitionDelay = (i % 4) * 60 + 'ms';
      revealer.observe(el);
    });
  }


  /* 8. PAGE INTERACTIONS ======================================================= */

  /* What the visitor has picked on the product page they are looking at. */
  let picked = { product: null, size: null, colour: null, qty: 1 };
  let stickyWatcher = null;

  function setUpProductPage(p) {
    if (!p) return;
    picked = { product: p, size: null, colour: p.colors[0]?.name || null, qty: 1 };
    // show the bottom "Add to bag" bar on phones once the real button scrolls away
    stickyWatcher?.disconnect();
    const bar = $('#stickyBuy');
    stickyWatcher = new IntersectionObserver(([entry]) => bar.classList.toggle('is-on', !entry.isIntersecting),
      { rootMargin: '-80px 0px 0px 0px' });
    stickyWatcher.observe($('#addToBag'));
  }

  function selectOne(buttons, chosen, attr) {
    buttons.forEach(b => { b.classList.toggle('is-on', b === chosen); b.setAttribute(attr, b === chosen); });
  }

  function onProductClick(e) {
    const p = picked.product;
    const t = e.target;

    const thumb = t.closest('[data-photo]');
    if (thumb) {
      $('#mainPhoto').innerHTML = productImage(p, Number(thumb.dataset.photo), true) + badges(p);
      selectOne($$('[data-photo]', view), thumb, 'aria-selected');
      return true;
    }
    const swatch = t.closest('[data-colour]');
    if (swatch) {
      picked.colour = swatch.dataset.colour;
      selectOne($$('[data-colour]', view), swatch, 'aria-checked');
      $('#colourName').textContent = picked.colour;
      return true;
    }
    const size = t.closest('.size:not(.is-out)');
    if (size) {
      picked.size = size.dataset.size;
      selectOne($$('.size', view), size, 'aria-checked');
      $('#sizeError').hidden = true;
      return true;
    }
    const step = t.closest('[data-step]');
    if (step) {
      picked.qty = Math.max(1, Math.min(99, picked.qty + Number(step.dataset.step)));
      $('#qty').textContent = picked.qty;
      return true;
    }
    if (t.closest('#mainPhoto')) {
      if (p.images?.length) $('#mainPhoto').classList.toggle('is-zoom');
      return true;
    }
    if (t.closest('[data-open-guide]')) {
      const guide = $('#acc-size');
      guide.open = true;
      guide.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return true;
    }

    const add = t.closest('[data-add]');
    const buyNow = t.closest('[data-buy-now]');
    if (!add && !buyNow) return false;

    if (p.sizes.length > 1 && !picked.size) {
      $('#sizeError').hidden = false;
      $('#sizes').scrollIntoView({ behavior: 'smooth', block: 'center' });
      return true;
    }
    addToBag(p.id, picked.size || p.sizes[0] || null, picked.colour, picked.qty);
    if (buyNow) quickOrder('WhatsApp — Buy now');
    else openBag();
    return true;
  }

  function submitCheckout(form) {
    const value = id => form.querySelector('#' + id).value.trim();
    const checks = [
      ['co_name', value('co_name').length < 2],
      ['co_phone', value('co_phone').replace(/\D/g, '').length < 10],
      ['co_address', value('co_address').length < 8],
      ['co_city', value('co_city').length < 2]
    ];
    checks.forEach(([id, bad]) => form.querySelector('#' + id).closest('.field').classList.toggle('has-error', bad));
    const firstBad = checks.find(([, bad]) => bad);
    if (firstBad) { form.querySelector('#' + firstBad[0]).focus(); return; }

    const details = {
      name: value('co_name'), phone: value('co_phone'), address: value('co_address'),
      city: value('co_city'), postcode: value('co_post'), note: value('co_note'), payment: value('co_pay')
    };
    const ref = orderRef();
    const status = $('#orderStatus');
    openWhatsApp(orderMessage(ref, details));
    status.textContent = 'Opening WhatsApp…';
    saveOrder(ref, details)
      .then(() => { status.textContent = `Order ${ref} saved. Send the WhatsApp message to confirm it.`; })
      .catch(() => { status.textContent = 'Send the WhatsApp message to confirm your order.'; });
  }

  function setFilterSheet(open) {
    filterSheetOpen = open;
    $('#filters')?.classList.toggle('is-open', open);
    document.body.classList.toggle('is-locked', open);
    if (open) $('[data-close-filters]')?.focus();
  }

  document.addEventListener('click', e => {
    const t = e.target;

    if (t.closest('.product-page') && picked.product && onProductClick(e)) return;

    const a = t.closest('a[data-link]');
    if (a && !e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) {
      e.preventDefault();
      closeBag();
      closeSearch();
      navigate(a.getAttribute('href'));
      return;
    }

    const wish = t.closest('[data-wish]');
    if (wish) {
      const on = toggleWish(wish.dataset.wish);
      wish.classList.toggle('is-on', on);
      if (wish.hasAttribute('aria-pressed')) wish.setAttribute('aria-pressed', on);
      return;
    }

    const quick = t.closest('[data-quick-add]');
    if (quick) {
      const p = productById(quick.dataset.quickAdd);
      addToBag(p.id, quick.dataset.size, p.colors[0]?.name, 1);
      openBag();
      return;
    }

    const unset = t.closest('[data-unset]');
    if (unset) {
      const group = unset.dataset.unset;
      if (group === 'onSale') filters.onSale = false;
      else if (group === 'maxPrice') filters.maxPrice = null;
      else filters[group] = filters[group].filter(v => v !== unset.dataset.value);
      renderPage();
      return;
    }

    if (t.closest('[data-clear-filters]')) { clearFilters(); renderPage(); return; }
    if (t.closest('[data-open-filters]')) { setFilterSheet(true); return; }
    if (t.closest('[data-close-filters]')) { setFilterSheet(false); }
  });

  document.addEventListener('change', e => {
    const t = e.target;
    if (t.id === 'sort') { filters.sort = t.value; renderPage(); return; }
    if (t.id === 'priceRange') { filters.maxPrice = Number(t.value); renderPage(); return; }
    const group = t.dataset.filter;
    if (!group) return;
    if (group === 'onSale') filters.onSale = t.checked;
    else filters[group] = t.checked ? unique([...filters[group], t.value]) : filters[group].filter(v => v !== t.value);
    renderPage();
  });

  document.addEventListener('input', e => {
    if (e.target.id === 'priceRange') $('#priceOut').textContent = `Up to ${money(Number(e.target.value))}`;
  });

  document.addEventListener('submit', e => {
    if (e.target.id !== 'orderForm') return;
    e.preventDefault();
    submitCheckout(e.target);
  });


  /* 9. SEARCH PANEL ============================================================ */

  const searchPanel = $('#searchPanel');
  const searchInput = $('#searchInput');
  const suggestions = $('#searchSuggest');
  const POPULAR = ['Gi', 'Black belt', 'Hoodie', 'Shin guards', 'Joggers'];

  function openSearch() {
    searchPanel.hidden = false;
    requestAnimationFrame(() => searchPanel.classList.add('is-open'));
    document.body.classList.add('is-locked');
    searchInput.value = '';
    searchInput.focus();
    suggest('');
  }

  function closeSearch() {
    if (searchPanel.hidden) return;
    searchPanel.classList.remove('is-open');
    document.body.classList.remove('is-locked');
    setTimeout(() => { if (!searchPanel.classList.contains('is-open')) searchPanel.hidden = true; }, 220);
  }

  function suggest(query) {
    const q = query.trim();
    const chips = (title, items) => items.length
      ? `<p class="suggest__title">${title}</p><div class="suggest__chips">${items.join('')}</div>` : '';

    if (!q) {
      const word = w => `<button type="button" data-q="${esc(w)}">${esc(w)}</button>`;
      suggestions.innerHTML =
        chips('Recent', saved.get('rma_recent', []).map(word)) +
        chips('Popular', POPULAR.map(word)) +
        chips('Categories', D.CATEGORIES.map(c => `<a href="${link(`c/${c.slug}/`)}" data-link>${esc(c.name)}</a>`));
      return;
    }

    const hits = search(q).slice(0, 6);
    suggestions.innerHTML = hits.length
      ? `<p class="suggest__title">${plural(hits.length, 'result')}</p>` + hits.map(p => `
        <a class="suggest__result" href="${link(`p/${p.slug}/`)}" data-link>
          <span class="frame">${productImage(p)}</span>
          <span><b>${esc(p.name)}</b><small>${esc(p.type)}</small></span>
          <span class="suggest__price">${money(priceOf(p).amount)}</span>
        </a>`).join('')
      : `<p class="suggest__none">Nothing matches "${esc(q)}".</p>`;
  }

  $('#searchOpen').addEventListener('click', openSearch);
  $('#searchClose').addEventListener('click', closeSearch);
  searchInput.addEventListener('input', () => suggest(searchInput.value));
  suggestions.addEventListener('click', e => {
    const word = e.target.closest('[data-q]');
    if (!word) return;
    searchInput.value = word.dataset.q;
    suggest(searchInput.value);
    searchInput.focus();
  });
  $('#searchForm').addEventListener('submit', e => {
    e.preventDefault();
    const q = searchInput.value.trim();
    if (!q) return;
    saved.set('rma_recent', unique([q, ...saved.get('rma_recent', [])]).slice(0, 5));
    closeSearch();
    navigate(link('search/') + '?q=' + encodeURIComponent(q));
  });

  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    closeSearch();
    closeBag();
    if (filterSheetOpen) setFilterSheet(false);
  });


  /* 10. HEADER: COUNTRY, MENU, YEAR ============================================ */

  const marketButton = $('#marketBtn');
  function paintMarketButton() {
    const codes = Object.keys(D.MARKETS);
    const m = market();
    const next = D.MARKETS[codes[(codes.indexOf(m.code) + 1) % codes.length]];
    $('#marketCode').textContent = m.code;
    $('#marketCurrency').textContent = m.currency;
    marketButton.title = `Prices shown for ${m.name} — switch to ${next.name}`;
    marketButton.setAttribute('aria-label', `Prices shown for ${m.name}. Switch to ${next.name}.`);
  }
  marketButton.addEventListener('click', () => {
    const codes = Object.keys(D.MARKETS);
    setMarket(codes[(codes.indexOf(marketCode) + 1) % codes.length]);
  });

  const burger = $('#burger');
  const menu = $('#navPanel');
  function setMenu(open) {
    menu.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    burger.textContent = open ? '✕' : '☰';
  }
  burger.addEventListener('click', () => setMenu(!menu.classList.contains('is-open')));
  menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });

  $$('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });


  /* 11. START ================================================================== */
  paintMarketButton();
  paintBagCount();
  renderPage();
})();
