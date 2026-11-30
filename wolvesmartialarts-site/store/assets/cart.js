/* ============================================================================
   WOLVES MARTIAL ARTS — BAG (CART)
   ============================================================================
   You should not need to edit this file.

   IMPORTANT — this is the one shop file that also loads on the club's
   home page, purely so the little number on the bag icon is correct there
   too. On the home page the shop's product data is NOT loaded, so every
   single thing in here is written to check before it touches anything.
   If the shop data is missing it quietly does the count and nothing else.
   It can never throw, and so can never stop the club site's own scripts.
   ============================================================================ */

(function () {
  'use strict';

  var KEY_CART = 'rma_cart';
  var KEY_WISH = 'rma_wishlist';
  var KEY_COUPON = 'rma_coupon';

  var Core = window.ShopCore || null;          // absent on the club home page
  var D = window.STORE_DATA || null;

  /* ------------------------------------------------------------------ */
  /* Storage — never allowed to throw (private browsing blocks it)       */
  /* ------------------------------------------------------------------ */
  function read(key, fallback) {
    try {
      var raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) { return fallback; }
  }
  function write(key, value) {
    try { window.localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
  }

  function esc(v) {
    return String(v == null ? '' : v)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  /* ------------------------------------------------------------------ */
  /* State                                                              */
  /* ------------------------------------------------------------------ */
  var items = read(KEY_CART, []);
  if (!Array.isArray(items)) items = [];

  var wishlist = read(KEY_WISH, []);
  if (!Array.isArray(wishlist)) wishlist = [];

  var coupon = read(KEY_COUPON, null);

  function lineKey(id, size, color) { return id + '|' + (size || '') + '|' + (color || ''); }

  function save() {
    write(KEY_CART, items);
    paintBadge();
    announce();
  }

  function announce() {
    try {
      if (typeof window.CustomEvent === 'function') {
        window.dispatchEvent(new window.CustomEvent('shop:cart', { detail: { count: count() } }));
      }
    } catch (e) {}
  }

  /* ------------------------------------------------------------------ */
  /* Public cart operations                                             */
  /* ------------------------------------------------------------------ */
  function count() {
    return items.reduce(function (n, i) { return n + (i.qty || 0); }, 0);
  }

  function add(productId, size, color, qty) {
    qty = Math.max(1, parseInt(qty, 10) || 1);
    var k = lineKey(productId, size, color);
    for (var i = 0; i < items.length; i++) {
      if (lineKey(items[i].id, items[i].size, items[i].color) === k) {
        items[i].qty += qty;
        save();
        return items[i];
      }
    }
    var line = { id: productId, size: size || null, color: color || null, qty: qty };
    items.push(line);
    save();
    return line;
  }

  function setQty(key, qty) {
    qty = parseInt(qty, 10) || 0;
    for (var i = 0; i < items.length; i++) {
      if (lineKey(items[i].id, items[i].size, items[i].color) === key) {
        if (qty <= 0) items.splice(i, 1);
        else items[i].qty = Math.min(99, qty);
        save();
        return;
      }
    }
  }

  function remove(key) { setQty(key, 0); }

  function clear() { items = []; coupon = null; write(KEY_COUPON, null); save(); }

  /* Cart lines with their product details attached. Needs the shop data,
     so it returns an empty list on the club home page. */
  function lines() {
    if (!Core) return [];
    var out = [];
    items.forEach(function (i) {
      var p = Core.byId(i.id);
      if (!p) return;                                  // product was deleted from the data file
      var pr = Core.priceOf(p);
      out.push({
        key: lineKey(i.id, i.size, i.color),
        product: p, size: i.size, color: i.color, qty: i.qty,
        unit: pr.amount, wasUnit: pr.wasAmount, onSale: pr.onSale,
        total: (pr.amount || 0) * i.qty
      });
    });
    return out;
  }

  /* ------------------------------------------------------------------ */
  /* Money                                                              */
  /* ------------------------------------------------------------------ */
  function findCoupon(code) {
    if (!D || !D.COUPONS) return null;
    code = String(code || '').trim().toUpperCase();
    for (var i = 0; i < D.COUPONS.length; i++) {
      var c = D.COUPONS[i];
      if (c.active !== false && String(c.code).toUpperCase() === code) {
        if (c.expires && new Date(c.expires) < new Date()) return null;
        return c;
      }
    }
    return null;
  }

  function applyCoupon(code) {
    var c = findCoupon(code);
    if (!c) return { ok: false, message: 'That code is not valid.' };

    var m = Core ? Core.getMarket() : null;
    var sub = totals().subtotal;
    if (c.minSpend && m && typeof c.minSpend[m] === 'number' && sub < c.minSpend[m]) {
      return { ok: false, message: 'Spend ' + Core.money(c.minSpend[m]) + ' to use this code.' };
    }
    coupon = c.code;
    write(KEY_COUPON, coupon);
    announce();
    return { ok: true, message: c.label || 'Discount applied.' };
  }

  function clearCoupon() { coupon = null; write(KEY_COUPON, null); announce(); }

  function totals() {
    var subtotal = lines().reduce(function (n, l) { return n + l.total; }, 0);
    var discount = 0;
    var c = findCoupon(coupon);
    var m = Core ? Core.getMarket() : null;

    if (c && m) {
      var minOk = !c.minSpend || typeof c.minSpend[m] !== 'number' || subtotal >= c.minSpend[m];
      if (minOk) {
        if (typeof c.off === 'number') discount = Math.round(subtotal * (c.off / 100));
        else if (c.amount && typeof c.amount[m] === 'number') discount = c.amount[m];
      }
    }
    discount = Math.min(discount, subtotal);

    var afterDiscount = subtotal - discount;
    var ship = Core ? Core.delivery(afterDiscount) : { charge: 0, isFree: true, remaining: 0 };

    return {
      subtotal: subtotal,
      discount: discount,
      couponCode: discount > 0 ? coupon : null,
      delivery: ship,
      total: afterDiscount + (ship.charge || 0)
    };
  }

  /* ------------------------------------------------------------------ */
  /* Wishlist                                                           */
  /* ------------------------------------------------------------------ */
  function inWishlist(id) { return wishlist.indexOf(id) !== -1; }
  function toggleWishlist(id) {
    var i = wishlist.indexOf(id);
    if (i === -1) wishlist.push(id); else wishlist.splice(i, 1);
    write(KEY_WISH, wishlist);
    announce();
    return inWishlist(id);
  }

  /* ------------------------------------------------------------------ */
  /* The bag number in the header                                       */
  /* ------------------------------------------------------------------ */
  function paintBadge() {
    var n = count();
    var badges = document.querySelectorAll('[data-cart-count]');
    for (var i = 0; i < badges.length; i++) {
      badges[i].textContent = n;
      if (n > 0) badges[i].removeAttribute('hidden');
      else badges[i].setAttribute('hidden', '');
    }
    var labels = document.querySelectorAll('[data-cart-count-label]');
    for (var j = 0; j < labels.length; j++) {
      labels[j].textContent = '(' + n + ')';
    }
  }

  /* ------------------------------------------------------------------ */
  /* The order message that opens in WhatsApp                           */
  /* ------------------------------------------------------------------ */
  /* What to print where a delivery amount would go. Three cases:
     arranged with the customer, free, or a real charge. */
  function deliveryText(d) {
    if (!Core) return '';
    if (d.isQuote) return esc(d.label);
    if (d.isFree) return 'Free';
    return Core.money(d.charge);
  }

  function orderRef() {
    var d = new Date();
    var pad = function (n) { return (n < 10 ? '0' : '') + n; };
    return 'RMA-' + d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()) + '-' +
           Math.random().toString(36).slice(2, 6).toUpperCase();
  }

  function orderText(details, ref) {
    if (!Core) return '';
    details = details || {};
    var t = totals();
    var m = Core.marketInfo();
    var L = [];

    L.push("Hi " + D.SHOP.clubName + ", I'd like to place an order.");
    L.push('');
    L.push('Order: ' + ref);
    L.push('');

    lines().forEach(function (l) {
      var bits = [];
      if (l.color) bits.push(l.color);
      if (l.size && l.size !== 'One size') bits.push('Size ' + l.size);
      L.push(l.qty + '× ' + l.product.name + (bits.length ? ' (' + bits.join(', ') + ')' : '') +
             '  —  ' + Core.money(l.total));
    });

    L.push('');
    L.push('Subtotal: ' + Core.money(t.subtotal));
    if (t.discount > 0) L.push('Discount (' + t.couponCode + '): -' + Core.money(t.discount));
    L.push('Delivery: ' + (t.delivery.isQuote ? t.delivery.label
                          : t.delivery.isFree ? 'Free'
                          : Core.money(t.delivery.charge)));
    /* money() already prints "PKR 17,000", so only spell the currency out
       where the symbol alone would be ambiguous — "$78.00 USD". */
    L.push('Total: ' + Core.money(t.total) + (m.symbol === m.currency ? '' : ' ' + m.currency));
    if (t.delivery.isQuote) L.push('(' + t.delivery.estimate + ')');

    if (details.name || details.phone || details.address) {
      L.push('');
      if (details.name)    L.push('Name: ' + details.name);
      if (details.phone)   L.push('Phone: ' + details.phone);
      if (details.address) L.push('Address: ' + details.address);
      if (details.city)    L.push('City: ' + details.city);
      if (details.payment) L.push('Payment: ' + details.payment);
      if (details.note)    L.push('Note: ' + details.note);
    }

    L.push('');
    L.push('Sent from the website shop');
    return L.join('\n');
  }

  function whatsappLink(text) {
    var number = (D && D.SHOP && D.SHOP.whatsapp) || '923346244477';
    return 'https://wa.me/' + number + '?text=' + encodeURIComponent(text);
  }

  /* Save a copy of the order to the site's own Netlify inbox, so you keep it
     even if the customer never presses send in WhatsApp. Exactly the same
     approach the club's existing join form already uses. */
  function saveOrder(details, ref) {
    if (!Core) return Promise.resolve();
    var t = totals();
    var m = Core.marketInfo();
    details = details || {};

    var body = {
      'form-name': 'shop-order',
      order_ref: ref,
      name: details.name || '', phone: details.phone || '', email: details.email || '',
      address: details.address || '', city: details.city || '',
      postcode: details.postcode || '', country: m.name,
      market: m.code, currency: m.currency,
      payment: details.payment || 'WhatsApp',
      subtotal: t.subtotal, delivery: t.delivery.charge,
      discount: t.discount, total: t.total,
      note: details.note || '',
      items: lines().map(function (l) {
        return l.qty + '× ' + l.product.name + ' [' + l.product.sku + ']' +
               (l.color ? ' / ' + l.color : '') + (l.size ? ' / ' + l.size : '') +
               ' = ' + Core.money(l.total);
      }).join('\n')
    };

    var pairs = [];
    for (var k in body) {
      if (Object.prototype.hasOwnProperty.call(body, k)) {
        pairs.push(encodeURIComponent(k) + '=' + encodeURIComponent(body[k]));
      }
    }

    if (window.location.protocol === 'file:') return Promise.resolve();  // no server when previewing

    return fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: pairs.join('&')
    }).catch(function () { /* the WhatsApp copy still went out */ });
  }

  /* ------------------------------------------------------------------ */
  /* The drawer                                                         */
  /* ------------------------------------------------------------------ */
  var drawer = document.getElementById('cartDrawer');
  var scrim  = document.getElementById('scrim');
  var bodyEl = document.getElementById('cartBody');
  var footEl = document.getElementById('cartFoot');
  var lastFocus = null;

  function isOpen() { return !!drawer && drawer.classList.contains('is-open'); }

  function open() {
    if (!drawer || !scrim) return;                   // club home page — no drawer here
    lastFocus = document.activeElement;
    drawer.hidden = false; scrim.hidden = false;
    // next frame, so the browser animates in rather than jumping
    requestAnimationFrame(function () {
      drawer.classList.add('is-open');
      scrim.classList.add('is-open');
    });
    drawer.setAttribute('aria-hidden', 'false');
    document.body.classList.add('shop-locked');
    render();
    var close = document.getElementById('cartClose');
    if (close) close.focus();
  }

  function close() {
    if (!drawer || !scrim) return;
    drawer.classList.remove('is-open');
    scrim.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('shop-locked');
    window.setTimeout(function () {
      if (!isOpen()) { drawer.hidden = true; scrim.hidden = true; }
    }, 260);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function render() {
    if (!bodyEl || !footEl || !Core) return;
    var L = lines();

    if (!L.length) {
      bodyEl.innerHTML =
        '<div class="shop-cart__empty">' +
          '<svg aria-hidden="true"><use href="#i-bag"></use></svg>' +
          '<p class="shop-cart__emptyh">Your bag is empty</p>' +
          '<p class="shop-cart__emptyp">Kit for the floor, not the shelf.</p>' +
          '<a class="btn btn--wa btn--sm" href="' + Core.url('all/') + '" data-link>Start shopping</a>' +
        '</div>';
      footEl.innerHTML = '';
      return;
    }

    bodyEl.innerHTML = L.map(function (l) {
      var variant = [];
      if (l.color) variant.push(esc(l.color));
      if (l.size && l.size !== 'One size') variant.push('Size ' + esc(l.size));

      return '' +
      '<article class="shop-line">' +
        '<a class="shop-line__img" href="' + Core.url('p/' + l.product.slug) + '" data-link aria-label="' + esc(l.product.name) + '">' +
          '<span class="shop-frame">' + Core.imageHTML(l.product, 0) + '</span>' +
        '</a>' +
        '<div class="shop-line__body">' +
          '<a class="shop-line__name" href="' + Core.url('p/' + l.product.slug) + '" data-link>' + esc(l.product.name) + '</a>' +
          (variant.length ? '<p class="shop-line__var">' + variant.join(' · ') + '</p>' : '') +
          '<div class="shop-line__row">' +
            '<div class="shop-qty" role="group" aria-label="Quantity for ' + esc(l.product.name) + '">' +
              '<button type="button" class="shop-qty__b" data-qty="' + esc(l.key) + '" data-to="' + (l.qty - 1) + '" aria-label="Reduce quantity">−</button>' +
              '<span class="shop-qty__n">' + l.qty + '</span>' +
              '<button type="button" class="shop-qty__b" data-qty="' + esc(l.key) + '" data-to="' + (l.qty + 1) + '" aria-label="Increase quantity">+</button>' +
            '</div>' +
            '<span class="shop-line__price">' + Core.money(l.total) + '</span>' +
          '</div>' +
          '<button type="button" class="shop-line__rm" data-remove="' + esc(l.key) + '">Remove</button>' +
        '</div>' +
      '</article>';
    }).join('');

    var t = totals();
    var d = t.delivery;
    var progress = '';
    if (d.isQuote) {
      /* Nothing to work towards — delivery is arranged, not sold. */
      progress = '<div class="shop-freeship shop-freeship--quote"><p>' + esc(d.estimate) + '</p></div>';
    } else if (!d.isFree && d.freeOver) {
      var pct = Math.min(100, Math.round(((t.subtotal - t.discount) / d.freeOver) * 100));
      progress =
        '<div class="shop-freeship">' +
          '<p>Spend <b>' + Core.money(d.remaining) + '</b> more for free delivery</p>' +
          '<div class="shop-freeship__bar"><span style="width:' + pct + '%"></span></div>' +
        '</div>';
    } else if (d.isFree) {
      progress = '<div class="shop-freeship shop-freeship--won"><p>Free delivery unlocked</p></div>';
    }

    footEl.innerHTML =
      progress +
      '<form class="shop-promo" id="promoForm">' +
        '<label class="vh" for="promoInput">Discount code</label>' +
        '<input id="promoInput" type="text" placeholder="Discount code" value="' + esc(t.couponCode || '') + '">' +
        '<button class="btn btn--ghost btn--sm" type="submit">Apply</button>' +
      '</form>' +
      '<p class="shop-promo__msg" id="promoMsg" role="status"></p>' +
      '<dl class="shop-sums">' +
        '<div><dt>Subtotal</dt><dd>' + Core.money(t.subtotal) + '</dd></div>' +
        (t.discount > 0 ? '<div class="shop-sums--off"><dt>Discount</dt><dd>−' + Core.money(t.discount) + '</dd></div>' : '') +
        '<div><dt>Delivery</dt><dd>' + deliveryText(d) + '</dd></div>' +
        '<div class="shop-sums--total"><dt>Total</dt><dd>' + Core.money(t.total) + '</dd></div>' +
      '</dl>' +
      '<p class="shop-cart__ship">' + esc(d.estimate ? d.estimate + ' · ' + d.note : d.note) + '</p>' +
      '<button class="btn btn--wa btn--full" type="button" id="waOrder">' +
        '<svg class="wa-ico" aria-hidden="true"><use href="#i-wa"></use></svg> Send order on WhatsApp' +
      '</button>' +
      (d.cod
        ? '<a class="btn btn--ghost btn--full" style="margin-top:10px" href="' + Core.url('checkout/') + '" data-link>Checkout — cash on delivery</a>'
        : '') +
      '<p class="shop-cart__fine">Nothing is charged here. We confirm your order and arrange payment with you directly.</p>';
  }

  /* ---------- events on the drawer ---------- */
  if (drawer) {
    drawer.addEventListener('click', function (e) {
      var q = e.target.closest('[data-qty]');
      if (q) { setQty(q.getAttribute('data-qty'), q.getAttribute('data-to')); render(); return; }

      var r = e.target.closest('[data-remove]');
      if (r) { remove(r.getAttribute('data-remove')); render(); return; }

      if (e.target.closest('#waOrder')) {
        var ref = orderRef();
        var text = orderText({ payment: 'To be arranged on WhatsApp' }, ref);
        var win = window.open(whatsappLink(text), '_blank');    // opened on the user's own click
        saveOrder({ payment: 'WhatsApp' }, ref);
        if (!win) window.location.href = whatsappLink(text);
        return;
      }
    });

    drawer.addEventListener('submit', function (e) {
      if (!e.target.closest('#promoForm')) return;
      e.preventDefault();
      var input = document.getElementById('promoInput');
      var msg = document.getElementById('promoMsg');
      if (!input) return;
      if (!input.value.trim()) { clearCoupon(); render(); return; }
      var res = applyCoupon(input.value);
      render();
      msg = document.getElementById('promoMsg');
      if (msg) {
        msg.textContent = res.message;
        msg.className = 'shop-promo__msg ' + (res.ok ? 'is-ok' : 'is-bad');
      }
    });

    /* Keep focus inside the drawer while it is open. */
    drawer.addEventListener('keydown', function (e) {
      if (e.key !== 'Tab') return;
      var f = drawer.querySelectorAll('a[href],button:not([disabled]),input,select,textarea');
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
  }

  var openBtn = document.getElementById('cartOpen');
  if (openBtn) openBtn.addEventListener('click', open);

  var closeBtn = document.getElementById('cartClose');
  if (closeBtn) closeBtn.addEventListener('click', close);

  if (scrim) scrim.addEventListener('click', close);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && isOpen()) close();
  });

  /* Re-price the drawer if the visitor switches country. */
  window.addEventListener('shop:market', function () { if (isOpen()) render(); paintBadge(); });

  /* Another tab changed the bag — keep this one in step. */
  window.addEventListener('storage', function (e) {
    if (e.key !== KEY_CART) return;
    items = read(KEY_CART, []);
    if (!Array.isArray(items)) items = [];
    paintBadge();
    if (isOpen()) render();
  });

  paintBadge();

  /* ------------------------------------------------------------------ */
  window.ShopCart = {
    add: add, remove: remove, setQty: setQty, clear: clear,
    items: function () { return items.slice(); },
    lines: lines, count: count, totals: totals,
    open: open, close: close, render: render, isOpen: isOpen,
    applyCoupon: applyCoupon, clearCoupon: clearCoupon,
    inWishlist: inWishlist, toggleWishlist: toggleWishlist,
    wishlist: function () { return wishlist.slice(); },
    orderText: orderText, whatsappLink: whatsappLink, saveOrder: saveOrder, orderRef: orderRef,
    paintBadge: paintBadge
  };

})();
