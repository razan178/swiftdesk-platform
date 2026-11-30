/* ============================================================================
   WOLVES MARTIAL ARTS — SHOP ENGINE
   ============================================================================
   You should not need to edit this file. Everything you change day to day
   lives in store-data.js next to it.

   This file is loaded ONLY on shop pages. The club's own index.html and its
   main.js are never touched by it.

   Contents
     1. Small helpers
     2. Paths and links   (works both online and by double-clicking the file)
     3. Market + pricing  (per-country price lists, no exchange-rate maths)
     4. Product lookups, filtering, sorting, search
     5. Image placeholders
     6. Public handle:  window.ShopCore
   ============================================================================ */

(function () {
  'use strict';

  /* The data file must load first. If it hasn't, fail quietly and visibly
     rather than throwing and taking the whole page down. */
  var D = window.STORE_DATA;
  if (!D) {
    if (window.console) console.error('[shop] store-data.js did not load — check the script order in store/index.html');
    return;
  }


  /* ==========================================================================
     1. SMALL HELPERS
     ========================================================================== */

  /* Anything from store-data.js goes through this before it touches the page,
     so an apostrophe or a < in a product description can never break markup. */
  function esc(v) {
    return String(v == null ? '' : v)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function clamp(n, lo, hi) { return Math.min(hi, Math.max(lo, n)); }

  /* Read/write a value that survives a page refresh. Wrapped in try/catch
     because private browsing modes can throw on localStorage. */
  function store(key, value) {
    try {
      if (value === undefined) return window.localStorage.getItem(key);
      if (value === null) { window.localStorage.removeItem(key); return null; }
      window.localStorage.setItem(key, value);
      return value;
    } catch (e) { return null; }
  }

  /* Turn "Kyokushin Gi — Standard" into "kyokushin-gi-standard". */
  function slugify(s) {
    return String(s).toLowerCase().trim()
      .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  }

  function unique(list) {
    var seen = {}, out = [];
    list.forEach(function (v) {
      var k = String(v);
      if (!seen[k]) { seen[k] = 1; out.push(v); }
    });
    return out;
  }


  /* ==========================================================================
     2. PATHS AND LINKS
     ==========================================================================
     The shop has to work in two quite different situations:

       ONLINE   — real addresses like /store/p/kyokushin-gi/
                  (Netlify rewrites every /store/* address to this one page)

       OFFLINE  — someone double-clicks store/index.html to preview it, as
                  START-HERE.md tells them to. There is no server, so real
                  addresses cannot work. We fall back to #/p/kyokushin-gi
                  instead, and everything else behaves the same.
     ========================================================================== */

  var IS_FILE = window.location.protocol === 'file:';

  /* Where the shop lives on the site. */
  var ROOT = '/store/';

  /* Build the address for a shop link. Pass the part after /store/ */
  function url(path) {
    path = String(path || '').replace(/^\/+/, '');
    if (IS_FILE) return '#/' + path;
    return ROOT + path;
  }

  /* Build the address of a product photo in store/assets/img/ */
  function img(file) {
    if (!file) return '';
    if (/^https?:\/\//i.test(file)) return file;      // already a full address
    return (IS_FILE ? 'assets/img/' : ROOT + 'assets/img/') + file;
  }

  /* Which shop page are we on right now? Returns e.g. "p/kyokushin-gi" */
  function currentPath() {
    if (IS_FILE) return String(window.location.hash || '').replace(/^#\/?/, '');
    var p = window.location.pathname;
    var i = p.indexOf(ROOT);
    return i === -1 ? '' : p.slice(i + ROOT.length).replace(/^\/+|\/+$/g, '');
  }

  /* Full public address, used for canonical tags and structured data. */
  var SITE_ORIGIN = 'https://wolvesmartialarts.netlify.app';
  function absolute(path) {
    return SITE_ORIGIN + ROOT + String(path || '').replace(/^\/+/, '');
  }


  /* ==========================================================================
     3. MARKET + PRICING
     ==========================================================================
     Every product carries a separate price for each country. Nothing here
     converts one currency into another — PKR 8,500 and $78 are two numbers
     you set by hand in store-data.js, so your margin is yours to control.
     ========================================================================== */

  var MARKET_KEY = 'rma_market';
  var activeMarket = null;

  /* Work out the visitor's country from their own browser settings.
     No IP lookup, no third-party service — nothing that can be blocked,
     rate-limited, or slow the page down. */
  function detectMarket() {
    try {
      var tz = '';
      if (window.Intl && Intl.DateTimeFormat) {
        tz = (Intl.DateTimeFormat().resolvedOptions().timeZone || '');
      }
      if (/Karachi|Islamabad|Lahore/i.test(tz)) return 'PK';

      var langs = [].concat(navigator.languages || [], [navigator.language || '']);
      for (var i = 0; i < langs.length; i++) {
        if (/-PK\b/i.test(langs[i] || '')) return 'PK';
      }
    } catch (e) { /* fall through to the default */ }

    return D.DEFAULT_MARKET;
  }

  function getMarket() {
    if (activeMarket) return activeMarket;
    var saved = store(MARKET_KEY);
    activeMarket = (saved && D.MARKETS[saved]) ? saved : detectMarket();
    if (!D.MARKETS[activeMarket]) activeMarket = D.DEFAULT_MARKET;
    return activeMarket;
  }

  function marketInfo(code) { return D.MARKETS[code || getMarket()]; }

  /* Change country. Everything on the page that shows a price listens for
     this and re-renders itself. */
  function setMarket(code) {
    if (!D.MARKETS[code] || code === activeMarket) return;
    activeMarket = code;
    store(MARKET_KEY, code);
    announce('shop:market', { market: code });
  }

  /* Tell the page something changed. Wrapped so that a browser which cannot
     dispatch the event can never stop the change itself from happening —
     the worst case is a stale price until the next render, not a dead page. */
  function announce(name, detail) {
    try {
      if (typeof window.CustomEvent === 'function') {
        window.dispatchEvent(new window.CustomEvent(name, { detail: detail }));
        return;
      }
      if (document.createEvent) {                    // very old browsers
        var ev = document.createEvent('CustomEvent');
        ev.initCustomEvent(name, true, true, detail);
        window.dispatchEvent(ev);
      }
    } catch (e) { /* nothing on the page is listening — carry on */ }
  }

  /* The price a customer actually pays right now: the sale price if there
     is one, otherwise the normal price. */
  function priceOf(product, code) {
    var m = code || getMarket();
    var sale = product.salePrice && product.salePrice[m];
    var full = product.price && product.price[m];
    if (typeof full !== 'number') full = null;
    if (typeof sale !== 'number') sale = null;
    return {
      amount:   (sale != null ? sale : full),
      wasAmount: (sale != null ? full : null),   // the crossed-out price
      onSale:   sale != null && full != null && sale < full,
      percentOff: (sale != null && full) ? Math.round((1 - sale / full) * 100) : 0
    };
  }

  /* Format a number as money for the active country.
     PKR 8,500   ·   $78.00 */
  function money(amount, code) {
    var m = marketInfo(code);
    if (amount == null || !m) return '';
    var n;
    try {
      n = amount.toLocaleString(m.locale, {
        minimumFractionDigits: m.decimals,
        maximumFractionDigits: m.decimals
      });
    } catch (e) {
      n = Number(amount).toFixed(m.decimals);
    }
    return m.symbol + (m.symbol.length > 1 ? ' ' : '') + n;
  }

  /* Delivery for a given order value.

     Two modes:
       priced  — a real charge, and a "spend X more for free delivery" target
                 (Pakistan: PKR 200, free over PKR 15,000)
       quote   — no charge to show at all, because delivery is arranged with
                 the customer directly (the US, where orders are sourced
                 locally rather than posted from Pakistan). `isQuote` tells
                 the page to print `label` where the amount would go, and the
                 charge stays at zero so the total is just the goods. */
  function delivery(subtotal, code) {
    var m = marketInfo(code);
    var d = m.delivery || {};

    if (d.quote) {
      return {
        isQuote:   true,
        label:     d.label || 'Arranged with you',
        charge:    0,
        isFree:    false,
        freeOver:  null,
        remaining: 0,
        estimate:  d.estimate || '',
        note:      d.note || '',
        cod:       !!m.cod
      };
    }

    var free = typeof d.freeOver === 'number' && subtotal >= d.freeOver;
    return {
      isQuote:   false,
      label:     null,
      charge:    free ? 0 : (d.flat || 0),
      isFree:    free,
      freeOver:  d.freeOver || null,
      remaining: (typeof d.freeOver === 'number' && !free) ? (d.freeOver - subtotal) : 0,
      estimate:  d.estimate || '',
      note:      d.note || '',
      cod:       !!m.cod
    };
  }


  /* ==========================================================================
     4. PRODUCT LOOKUPS, FILTERING, SORTING, SEARCH
     ========================================================================== */

  var ALL = D.PRODUCTS || [];

  function bySlug(slug) {
    for (var i = 0; i < ALL.length; i++) if (ALL[i].slug === slug) return ALL[i];
    return null;
  }

  function byId(id) {
    for (var i = 0; i < ALL.length; i++) if (ALL[i].id === id) return ALL[i];
    return null;
  }

  function category(slug) {
    for (var i = 0; i < D.CATEGORIES.length; i++) {
      if (D.CATEGORIES[i].slug === slug) return D.CATEGORIES[i];
    }
    return null;
  }

  function subcategory(catSlug, subSlug) {
    var c = category(catSlug);
    if (!c) return null;
    for (var i = 0; i < c.children.length; i++) {
      if (c.children[i].slug === subSlug) return c.children[i];
    }
    return null;
  }

  /* Is this size (or the whole product) actually available? */
  function inStock(product, size) {
    if (!product.stock) return true;                 // no stock list = always available
    if (size == null) {
      for (var k in product.stock) {
        if (Object.prototype.hasOwnProperty.call(product.stock, k) && product.stock[k] > 0) return true;
      }
      return false;
    }
    var n = product.stock[size];
    return n === undefined ? true : n > 0;
  }

  /* The one filter function every listing page uses.
     Pass only the keys you care about — anything left out is ignored. */
  function filter(opts) {
    opts = opts || {};
    var m = getMarket();

    return ALL.filter(function (p) {
      if (opts.category && p.category !== opts.category) return false;
      if (opts.subcategory && p.subcategory !== opts.subcategory) return false;
      if (opts.collection && (p.collection || []).indexOf(opts.collection) === -1) return false;

      if (opts.gender && opts.gender.length) {
        if (opts.gender.indexOf(p.gender) === -1 && p.gender !== 'unisex') return false;
      }
      if (opts.type && opts.type.length && opts.type.indexOf(p.type) === -1) return false;

      if (opts.sizes && opts.sizes.length) {
        var hasSize = (p.sizes || []).some(function (s) { return opts.sizes.indexOf(s) !== -1; });
        if (!hasSize) return false;
      }
      if (opts.colors && opts.colors.length) {
        var hasColor = (p.colors || []).some(function (c) { return opts.colors.indexOf(c.name) !== -1; });
        if (!hasColor) return false;
      }
      if (opts.rank && opts.rank.length) {
        var r = p.kyokushin && p.kyokushin.beltColor;
        if (!r || opts.rank.indexOf(r) === -1) return false;
      }

      if (opts.minPrice != null || opts.maxPrice != null) {
        var amt = priceOf(p, m).amount;
        if (amt == null) return false;
        if (opts.minPrice != null && amt < opts.minPrice) return false;
        if (opts.maxPrice != null && amt > opts.maxPrice) return false;
      }

      if (opts.onSale && !priceOf(p, m).onSale) return false;
      if (opts.isNew && !p.isNew) return false;
      if (opts.isBestSeller && !p.isBestSeller) return false;
      if (opts.isFeatured && !p.isFeatured) return false;
      if (opts.inStockOnly && !inStock(p)) return false;

      return true;
    });
  }

  function sort(list, how) {
    var m = getMarket();
    var out = list.slice();

    switch (how) {
      case 'price-asc':
        return out.sort(function (a, b) { return (priceOf(a, m).amount || 0) - (priceOf(b, m).amount || 0); });
      case 'price-desc':
        return out.sort(function (a, b) { return (priceOf(b, m).amount || 0) - (priceOf(a, m).amount || 0); });
      case 'newest':
        return out.sort(function (a, b) { return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0); });
      case 'name':
        return out.sort(function (a, b) { return a.name.localeCompare(b.name); });
      default: // "featured"
        return out.sort(function (a, b) {
          var s = function (p) {
            return (p.isFeatured ? 4 : 0) + (p.isBestSeller ? 2 : 0) + (p.isNew ? 1 : 0);
          };
          return s(b) - s(a);
        });
    }
  }

  /* Search across name, type, description and tags. Every word in the query
     has to match something, so "black belt" doesn't return every black item. */
  function search(query) {
    var q = String(query || '').toLowerCase().trim();
    if (!q) return [];
    var words = q.split(/\s+/);

    var scored = ALL.map(function (p) {
      var hay = [
        p.name, p.type, p.category, p.subcategory, p.description,
        (p.tags || []).join(' '),
        (p.colors || []).map(function (c) { return c.name; }).join(' ')
      ].join(' ').toLowerCase();

      var all = words.every(function (w) { return hay.indexOf(w) !== -1; });
      if (!all) return null;

      // Rank a name match above a description match.
      var score = 0;
      var name = p.name.toLowerCase();
      words.forEach(function (w) {
        if (name.indexOf(w) === 0) score += 6;
        else if (name.indexOf(w) !== -1) score += 4;
        if ((p.tags || []).join(' ').toLowerCase().indexOf(w) !== -1) score += 2;
      });
      return { p: p, score: score };
    }).filter(Boolean);

    scored.sort(function (a, b) { return b.score - a.score; });
    return scored.map(function (s) { return s.p; });
  }

  /* Products shown under "You may also like". Same subcategory first,
     then the rest of the category, never the product itself. */
  function related(product, limit) {
    limit = limit || 4;
    var same = ALL.filter(function (p) {
      return p.id !== product.id && p.subcategory === product.subcategory && p.category === product.category;
    });
    var near = ALL.filter(function (p) {
      return p.id !== product.id && p.category === product.category && same.indexOf(p) === -1;
    });
    return same.concat(near).slice(0, limit);
  }

  /* Every distinct size / colour / type currently in the catalogue —
     used to build the filter checkboxes, so they update on their own
     when you add a product with a new colour. */
  function facets(list) {
    list = list || ALL;
    var m = getMarket();
    var prices = list.map(function (p) { return priceOf(p, m).amount; })
                     .filter(function (n) { return typeof n === 'number'; });
    return {
      sizes:  unique([].concat.apply([], list.map(function (p) { return p.sizes || []; }))),
      colors: unique([].concat.apply([], list.map(function (p) {
                return (p.colors || []).map(function (c) { return c.name; });
              }))),
      types:  unique(list.map(function (p) { return p.type; })).filter(Boolean),
      ranks:  unique(list.map(function (p) { return p.kyokushin && p.kyokushin.beltColor; })).filter(Boolean),
      minPrice: prices.length ? Math.min.apply(null, prices) : 0,
      maxPrice: prices.length ? Math.max.apply(null, prices) : 0
    };
  }


  /* ==========================================================================
     5. IMAGE PLACEHOLDERS
     ==========================================================================
     Until you supply photographs, every product frame draws a designed
     placeholder in the club's own style — the same hatch-and-corner-bracket
     pattern already used by .slot on the main site.

     The placeholder PRINTS THE EXACT FILENAME it is waiting for. So replacing
     it is: name your photo that, drop it in store/assets/img/, add the name
     to that product's `images` list in store-data.js. Nothing else.
     ========================================================================== */

  /* What the first photo for this product should be called. */
  function expectedFilename(product, index) {
    return product.slug + '-' + ((index || 0) + 1) + '.jpg';
  }

  /* Returns the HTML for one product image frame.
     `index` picks which photo — 0 is the main one, 1 the hover image. */
  function imageHTML(product, index, opts) {
    opts = opts || {};
    index = index || 0;
    var list = product.images || [];
    var alt = opts.alt || (product.name + ' — Wolves Martial Arts');

    if (list[index]) {
      return '<img class="shop-img" src="' + esc(img(list[index])) + '"' +
             ' alt="' + esc(alt) + '"' +
             ' width="' + D.SHOP.imageWidth + '" height="' + D.SHOP.imageHeight + '"' +
             (opts.eager ? ' fetchpriority="high" decoding="async"' : ' loading="lazy" decoding="async"') +
             '>';
    }

    // No photo yet — draw the placeholder.
    var file = expectedFilename(product, index);
    return '' +
      '<div class="shop-ph" role="img" aria-label="' + esc(product.name + ' — photograph coming soon') + '">' +
        '<span class="shop-ph__frame" aria-hidden="true"></span>' +
        '<span class="shop-ph__body">' +
          '<b class="shop-ph__name">' + esc(product.name) + '</b>' +
          '<span class="shop-ph__file">' + esc(file) + '</span>' +
          '<span class="shop-ph__size">' + D.SHOP.imageWidth + ' × ' + D.SHOP.imageHeight + '</span>' +
        '</span>' +
      '</div>';
  }

  /* Does this product have any real photographs yet? */
  function hasPhotos(product) { return !!(product.images && product.images.length); }

  /* How many frames the gallery should show: the real photos, or four
     numbered placeholders so the layout is already correct. */
  function galleryLength(product) {
    return hasPhotos(product) ? product.images.length : 4;
  }


  /* ==========================================================================
     6. PUBLIC HANDLE
     ========================================================================== */

  window.ShopCore = {
    data: D,

    // helpers
    esc: esc, clamp: clamp, store: store, slugify: slugify, unique: unique,

    // paths
    isFile: IS_FILE, root: ROOT, url: url, img: img,
    currentPath: currentPath, absolute: absolute, origin: SITE_ORIGIN,

    // market + money
    getMarket: getMarket, setMarket: setMarket, marketInfo: marketInfo, announce: announce,
    detectMarket: detectMarket, priceOf: priceOf, money: money, delivery: delivery,

    // catalogue
    all: ALL, bySlug: bySlug, byId: byId, category: category, subcategory: subcategory,
    filter: filter, sort: sort, search: search, related: related,
    facets: facets, inStock: inStock,

    // images
    imageHTML: imageHTML, expectedFilename: expectedFilename,
    hasPhotos: hasPhotos, galleryLength: galleryLength
  };

})();
