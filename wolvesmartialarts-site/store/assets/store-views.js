/* ============================================================================
   WOLVES MARTIAL ARTS — SHOP PAGES
   ============================================================================
   You should not need to edit this file. It draws every shop page and works
   out which one to show from the web address.

   Contents
     1. Router          — which page for which address
     2. Page title, description and Google structured data
     3. Shared pieces   — product card, breadcrumbs, section headings
     4. Pages           — home, listing, product, search, checkout
     5. Filters
     6. Wiring up
   ============================================================================ */

(function () {
  'use strict';

  var S = window.ShopCore;
  var Cart = window.ShopCart;
  if (!S) {
    if (window.console) console.error('[shop] store.js did not load — check the script order in store/index.html');
    return;
  }

  var D = S.data;
  var esc = S.esc;
  var view = document.getElementById('shopView');
  if (!view) return;

  /* Filters currently applied on a listing page. */
  var state = { sort: 'featured', gender: [], sizes: [], colors: [], type: [], rank: [], onSale: false, maxPrice: null };


  /* ==========================================================================
     1. ROUTER
     ========================================================================== */

  function parse() {
    var path = S.currentPath().replace(/\/+$/, '');
    var bits = path ? path.split('/') : [];

    if (!bits.length)               return { name: 'home' };
    if (bits[0] === 'all')          return { name: 'list', scope: 'all' };
    if (bits[0] === 'p')            return { name: 'product', slug: bits[1] };
    if (bits[0] === 'search')       return { name: 'search' };
    if (bits[0] === 'checkout')     return { name: 'checkout' };
    if (bits[0] === 'c' && bits[1]) return { name: 'list', scope: 'category', category: bits[1], subcategory: bits[2] || null };
    return { name: 'missing', path: path };
  }

  function go(href, replace) {
    if (S.isFile) {                                  // previewing from a folder
      window.location.hash = href.replace(/^#/, '');
      return;
    }
    if (replace) window.history.replaceState({}, '', href);
    else window.history.pushState({}, '', href);
    render();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function render() {
    var r = parse();
    state.sort = state.sort || 'featured';

    switch (r.name) {
      case 'home':     view.innerHTML = pageHome(); break;
      case 'list':     view.innerHTML = pageList(r); break;
      case 'product':  view.innerHTML = pageProduct(r.slug); break;
      case 'search':   view.innerHTML = pageSearch(); break;
      case 'checkout': view.innerHTML = pageCheckout(); break;
      default:         view.innerHTML = pageMissing(r.path);
    }

    paintSubnav(r);
    reveal();
    afterRender(r);
  }


  /* ==========================================================================
     2. PAGE TITLE, DESCRIPTION AND STRUCTURED DATA
     ==========================================================================
     Each view sets its own title, description and canonical address, so every
     shop page is a proper, shareable page in Google's eyes. The club's own
     home page tags are never touched.
     ========================================================================== */

  function setMeta(title, description, canonicalPath, schema) {
    document.title = title;

    var d = document.querySelector('meta[name="description"]');
    if (d) d.setAttribute('content', description);

    var c = document.querySelector('link[rel="canonical"]');
    if (c) c.setAttribute('href', S.absolute(canonicalPath));

    var og = document.querySelector('meta[property="og:title"]');
    if (og) og.setAttribute('content', title);
    var ogd = document.querySelector('meta[property="og:description"]');
    if (ogd) ogd.setAttribute('content', description);
    var ogu = document.querySelector('meta[property="og:url"]');
    if (ogu) ogu.setAttribute('content', S.absolute(canonicalPath));

    var box = document.getElementById('shopSchema');
    if (box) box.textContent = JSON.stringify(schema || {});
  }

  function breadcrumbSchema(trail) {
    return {
      '@type': 'BreadcrumbList',
      itemListElement: trail.map(function (t, i) {
        return { '@type': 'ListItem', position: i + 1, name: t.name, item: S.absolute(t.path || '') };
      })
    };
  }

  /* Product structured data.
     Note there is deliberately NO aggregateRating here. We only publish a
     rating once real customers have given one — see `rating` in store-data.js. */
  function productSchema(p) {
    var pr = S.priceOf(p);
    var m = S.marketInfo();
    var node = {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: p.name,
      sku: p.sku,
      description: p.description,
      category: (S.category(p.category) || {}).name,
      brand: { '@type': 'Brand', name: "Wolves Martial Arts & Fitness Gym" },
      offers: {
        '@type': 'Offer',
        url: S.absolute('p/' + p.slug + '/'),      // must match the canonical exactly
        priceCurrency: m.currency,
        price: pr.amount,
        availability: S.inStock(p) ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
        seller: { '@id': 'https://wolvesmartialarts.netlify.app/#dojo' }
      }
    };
    if (S.hasPhotos(p)) node.image = p.images.map(function (f) { return S.origin + S.img(f); });
    if (typeof p.rating === 'number' && p.reviewCount > 0) {
      node.aggregateRating = {
        '@type': 'AggregateRating', ratingValue: p.rating, reviewCount: p.reviewCount
      };
    }
    return node;
  }


  /* ==========================================================================
     3. SHARED PIECES
     ========================================================================== */

  function sectionHead(eyebrow, title, lede, link) {
    return '' +
      '<div class="shop-sec__head">' +
        '<div>' +
          '<p class="eyebrow rv">' + esc(eyebrow) + '</p>' +
          '<h2 class="h-sec rv">' + title + '</h2>' +
          (lede ? '<p class="lede rv">' + esc(lede) + '</p>' : '') +
        '</div>' +
        (link ? '<a class="shop-seeall rv" href="' + link.href + '" data-link>' + esc(link.text) +
                '<svg aria-hidden="true"><use href="#i-chev"></use></svg></a>' : '') +
      '</div>';
  }

  function crumbs(trail) {
    return '<nav class="shop-crumbs" aria-label="Breadcrumb"><ol>' +
      trail.map(function (t, i) {
        var last = i === trail.length - 1;
        return '<li>' + (last
          ? '<span aria-current="page">' + esc(t.name) + '</span>'
          : '<a href="' + S.url(t.path) + '" data-link>' + esc(t.name) + '</a>') + '</li>';
      }).join('') +
    '</ol></nav>';
  }

  function badges(p) {
    var pr = S.priceOf(p);
    var out = '';
    if (pr.onSale) out += '<span class="shop-badge shop-badge--sale">−' + pr.percentOff + '%</span>';
    else if (p.isNew) out += '<span class="shop-badge shop-badge--new">New</span>';
    if (!S.inStock(p)) out += '<span class="shop-badge shop-badge--out">Sold out</span>';
    return out ? '<div class="shop-badges">' + out + '</div>' : '';
  }

  function priceHTML(p) {
    var pr = S.priceOf(p);
    if (pr.amount == null) return '<span class="shop-price shop-price--ask">Price on request</span>';
    return '<span class="shop-price' + (pr.onSale ? ' is-sale' : '') + '">' +
             S.money(pr.amount) +
             (pr.wasAmount != null ? ' <s>' + S.money(pr.wasAmount) + '</s>' : '') +
           '</span>';
  }

  function swatches(p) {
    if (!p.colors || p.colors.length < 2) return '';
    return '<div class="shop-dots" aria-label="' + p.colors.length + ' colours available">' +
      p.colors.slice(0, 5).map(function (c) {
        return '<span class="shop-dot" style="--c:' + esc(c.hex) + '" title="' + esc(c.name) + '"></span>';
      }).join('') +
      (p.colors.length > 5 ? '<span class="shop-dots__more">+' + (p.colors.length - 5) + '</span>' : '') +
    '</div>';
  }

  /* Stars only ever appear when a real rating has been entered. */
  function stars(p) {
    if (typeof p.rating !== 'number' || !p.reviewCount) return '';
    var full = Math.round(p.rating);
    var s = '';
    for (var i = 1; i <= 5; i++) s += '<span class="' + (i <= full ? 'on' : '') + '">★</span>';
    return '<span class="shop-stars" aria-label="Rated ' + p.rating + ' out of 5 from ' + p.reviewCount + ' reviews">' +
             s + '<small>(' + p.reviewCount + ')</small></span>';
  }

  /* ---------- the product card ---------- */
  function card(p, opts) {
    opts = opts || {};
    var href = S.url('p/' + p.slug);
    var wished = Cart && Cart.inWishlist(p.id);
    var quickSizes = (p.sizes || []).filter(function (s) { return S.inStock(p, s); });

    return '' +
    '<article class="shop-card rv" data-product="' + esc(p.id) + '">' +
      '<div class="shop-card__media">' +
        '<a class="shop-frame shop-card__link" href="' + href + '" data-link tabindex="-1" aria-hidden="true">' +
          S.imageHTML(p, 0, { eager: !!opts.eager }) +
          /* Only build the hover layer when there is a genuine second photo.
             Asking for image 1 when only one exists would draw the "photo
             coming soon" placeholder over a perfectly good product shot. */
          ((p.images && p.images.length > 1)
            ? '<span class="shop-card__alt">' + S.imageHTML(p, 1) + '</span>'
            : '') +
        '</a>' +
        badges(p) +
        '<button class="shop-wish' + (wished ? ' is-on' : '') + '" type="button" data-wish="' + esc(p.id) + '"' +
          ' aria-pressed="' + (wished ? 'true' : 'false') + '" aria-label="Save ' + esc(p.name) + ' to your wishlist">' +
          '<svg aria-hidden="true"><use href="#i-heart"></use></svg>' +
        '</button>' +
        (quickSizes.length
          ? '<div class="shop-quick">' +
              '<span class="shop-quick__t">Quick add</span>' +
              '<div class="shop-quick__sizes">' +
                quickSizes.slice(0, 6).map(function (sz) {
                  return '<button type="button" data-quickadd="' + esc(p.id) + '" data-size="' + esc(sz) + '">' + esc(sz) + '</button>';
                }).join('') +
              '</div>' +
            '</div>'
          : '') +
      '</div>' +
      '<div class="shop-card__body">' +
        '<h3 class="shop-card__name"><a href="' + href + '" data-link>' + esc(p.name) + '</a></h3>' +
        '<p class="shop-card__type">' + esc(p.type) + (p.gender !== 'unisex' ? ' · ' + esc(p.gender === 'men' ? "Men's" : "Women's") : '') + '</p>' +
        stars(p) +
        '<div class="shop-card__foot">' + priceHTML(p) + swatches(p) + '</div>' +
      '</div>' +
    '</article>';
  }

  function grid(list, opts) {
    opts = opts || {};
    if (!list.length) {
      return '<div class="shop-empty">' +
               '<p class="shop-empty__h">Nothing matches those filters</p>' +
               '<p class="shop-empty__p">Try clearing a couple of them.</p>' +
               '<button class="btn btn--ghost btn--sm" type="button" id="clearFilters">Clear all filters</button>' +
             '</div>';
    }
    return '<div class="shop-grid' + (opts.tight ? ' shop-grid--tight' : '') + '">' +
      list.map(function (p, i) { return card(p, { eager: opts.eager && i < 4 }); }).join('') +
    '</div>';
  }


  /* ==========================================================================
     4. PAGES
     ========================================================================== */

  /* The line under the hero buttons. It has to tell the truth for whichever
     country the visitor is seeing prices in — Pakistan gets cash on delivery
     and a free-delivery threshold; the US gets neither, because those orders
     are sourced locally rather than posted. */
  function heroNote() {
    var d = S.delivery(0);
    if (d.isQuote) return esc(d.estimate) + ' · Delivery arranged with you';
    var bits = [];
    if (d.cod) bits.push('Cash on delivery across ' + S.marketInfo().name);
    if (d.freeOver) bits.push('Free delivery over ' + S.money(d.freeOver));
    return esc(bits.join(' · '));
  }

  /* ---------------------------------------------------------------- HOME -- */
  function pageHome() {
    setMeta(
      "Shop | Wolves Martial Arts & Fitness Gym",
      "Official kit from Wolves Martial Arts, Bahria Town — Kyokushin gi, belts, training equipment, hoodies, tees and trousers.",
      '',
      {
        '@context': 'https://schema.org',
        '@graph': [
          { '@type': 'CollectionPage', name: 'Shop', url: S.absolute(''),
            isPartOf: { '@id': 'https://wolvesmartialarts.netlify.app/#website' } },
          breadcrumbSchema([{ name: 'Home', path: '' }, { name: 'Shop', path: '' }])
        ]
      }
    );

    /* The shop opens straight onto stock. The lead grid is the featured pick
       of the whole catalogue; the bands under it drop anything already shown
       up here, so nobody scrolls past the same hoodie three times. */
    var lead   = S.sort(S.filter({}), 'featured').slice(0, 8);
    var shown  = {};
    lead.forEach(function (p) { shown[p.id] = true; });
    var unseen = function (p) { return !shown[p.id]; };

    var newIn = S.sort(S.filter({ isNew: true }), 'featured').filter(unseen).slice(0, 6);
    var best  = S.sort(S.filter({ isBestSeller: true }), 'featured').filter(unseen).slice(0, 6);
    var kyo   = S.sort(S.filter({ category: 'kyokushin' }), 'featured').slice(0, 8);

    return '' +
    /* ---- lead: the products, immediately ---- */
    '<section class="band band--tight shop-list shop-lead">' +
      '<div class="wrap">' +
        '<div class="shop-lead__head">' +
          '<div>' +
            '<p class="eyebrow">Official club kit</p>' +
            '<h1 class="h-sec">Shop <em>everything</em></h1>' +
            '<p class="lede">Gi, belts and training wear from the floor at Bahria Town. Made for people who actually turn up — not for a shop window.</p>' +
          '</div>' +
          '<a class="shop-seeall" href="' + S.url('all/') + '" data-link>All ' + S.all.length + ' products' +
            '<svg aria-hidden="true"><use href="#i-chev"></use></svg></a>' +
        '</div>' +

        '<div class="shop-chips">' +
          '<a class="shop-chip" href="' + S.url('all/') + '" data-link>Everything</a>' +
          D.CATEGORIES.map(function (c) {
            return '<a class="shop-chip" href="' + S.url('c/' + c.slug + '/') + '" data-link>' + esc(c.name) + '</a>';
          }).join('') +
        '</div>' +

        grid(lead, { eager: true }) +
        '<p class="shop-lead__note">' + heroNote() + '</p>' +
      '</div>' +
    '</section>' +

    /* ---- new arrivals ---- */
    (newIn.length ?
    '<section class="band shop-sec shop-sec--alt">' +
      '<div class="wrap">' +
        sectionHead('Just in', 'New<br><em>arrivals</em>', null,
                    { href: S.url('all/'), text: 'See all' }) +
        grid(newIn) +
      '</div>' +
    '</section>' : '') +

    /* ---- kyokushin band ---- */
    '<section class="band shop-kyo">' +
      '<div class="wrap">' +
        '<div class="shop-kyo__head">' +
          '<div>' +
            '<p class="eyebrow rv">The syllabus we teach</p>' +
            '<h2 class="h-sec rv">Kyokushin<br><em>collection</em></h2>' +
            '<p class="lede rv">Gi that survives knockdown kumite, belts for every grade from white to dan, and the guards we make you wear before you spar.</p>' +
            '<div class="shop-belts rv" aria-hidden="true">' +
              ['--b-white', '--b-yellow', '--b-green', '--b-blue', '--b-brown', '--b-black']
                .map(function (v) { return '<span style="background:var(' + v + ')"></span>'; }).join('') +
            '</div>' +
            '<p style="margin-top:26px">' +
              '<a class="btn btn--wa" href="' + S.url('c/kyokushin/') + '" data-link>Shop Kyokushin</a>' +
            '</p>' +
          '</div>' +
          '<div class="shop-kyo__links">' +
            (S.category('kyokushin') || { children: [] }).children.map(function (k) {
              var n = S.filter({ category: 'kyokushin', subcategory: k.slug }).length;
              return '<a class="shop-kyo__link rv" href="' + S.url('c/kyokushin/' + k.slug + '/') + '" data-link>' +
                       '<b>' + esc(k.name) + '</b><span>' + n + ' item' + (n === 1 ? '' : 's') + '</span>' +
                       '<svg aria-hidden="true"><use href="#i-chev"></use></svg>' +
                     '</a>';
            }).join('') +
          '</div>' +
        '</div>' +
        grid(kyo, { tight: true }) +
      '</div>' +
    '</section>' +

    /* ---- best sellers ---- */
    (best.length ?
    '<section class="band shop-sec">' +
      '<div class="wrap">' +
        sectionHead('What sells', 'Best<br><em>sellers</em>', null,
                    { href: S.url('all/'), text: 'See all' }) +
        grid(best) +
      '</div>' +
    '</section>' : '') +

    /* ---- categories: browsing, once the stock has been seen ---- */
    '<section class="band shop-sec shop-sec--alt">' +
      '<div class="wrap">' +
        sectionHead('Shop by', 'Find your<br><em>kit</em>', null, null) +
        '<div class="shop-cats">' +
          D.CATEGORIES.map(function (c) {
            var n = S.filter({ category: c.slug }).length;
            var sample = S.sort(S.filter({ category: c.slug }), 'featured')[0];
            return '' +
            '<a class="shop-cat rv" href="' + S.url('c/' + c.slug + '/') + '" data-link style="--rank:var(' + c.accent + ')">' +
              '<span class="shop-cat__media shop-frame">' + (sample ? S.imageHTML(sample, 0) : '') + '</span>' +
              '<span class="shop-cat__body">' +
                '<span class="shop-cat__name">' + esc(c.name) + '</span>' +
                '<span class="shop-cat__kids">' + c.children.map(function (k) { return esc(k.name); }).join(' · ') + '</span>' +
                '<span class="shop-cat__n">' + n + ' item' + (n === 1 ? '' : 's') + '</span>' +
              '</span>' +
            '</a>';
          }).join('') +
        '</div>' +
      '</div>' +
    '</section>' +

    /* ---- the club band, so the shop never feels detached ---- */
    '<section class="band shop-club">' +
      '<div class="wrap shop-club__in">' +
        '<div>' +
          '<p class="eyebrow rv">Why we sell this</p>' +
          '<h2 class="h-sec rv">Kit from<br><em>a real dojo</em></h2>' +
          '<p class="lede rv">Every item here is something we already use on the floor at Civic Centre. The gi is the gi our beginners are handed. The guards are the ones you have to wear before you spar. Nothing is on this page because it looked good in a catalogue.</p>' +
          '<p style="margin-top:26px">' +
            '<a class="btn btn--ghost" href="/#join">Book a free trial class</a>' +
          '</p>' +
        '</div>' +
        '<div class="shop-club__img rv">' +
          '<img loading="lazy" decoding="async" width="1200" height="704" src="../assets/img/gallery-team.jpg" alt="Instructors and students of Wolves Martial Arts together on the dojo floor">' +
        '</div>' +
      '</div>' +
    '</section>';
  }

  /* ------------------------------------------------------------- LISTING -- */
  function pageList(r) {
    var cat = r.category ? S.category(r.category) : null;
    var sub = (cat && r.subcategory) ? S.subcategory(r.category, r.subcategory) : null;

    if (r.scope === 'category' && !cat) return pageMissing(S.currentPath());

    var base = r.scope === 'all'
      ? S.all.slice()
      : S.filter({ category: r.category, subcategory: sub ? sub.slug : null });

    var title = r.scope === 'all' ? 'All products' : (sub ? cat.name + ' — ' + sub.name : cat.name);
    var path  = r.scope === 'all' ? 'all/' : ('c/' + r.category + '/' + (sub ? sub.slug + '/' : ''));

    var trail = [{ name: 'Shop', path: '' }];
    if (cat) trail.push({ name: cat.name, path: 'c/' + cat.slug + '/' });
    if (sub) trail.push({ name: sub.name, path: path });
    if (r.scope === 'all') trail.push({ name: 'All products', path: 'all/' });

    setMeta(
      title + " | Shop | Wolves Martial Arts",
      (cat ? cat.blurb + ' ' : '') + 'Official club kit from Wolves Martial Arts, Bahria Town. ' + base.length + ' products.',
      path,
      { '@context': 'https://schema.org', '@graph': [
        { '@type': 'CollectionPage', name: title, url: S.absolute(path) },
        breadcrumbSchema(trail)
      ] }
    );

    var shown = applyFilters(base);

    return '' +
    '<section class="band shop-list">' +
      '<div class="wrap">' +
        crumbs(trail) +
        '<div class="shop-list__head">' +
          '<div>' +
            '<h1 class="h-sec">' + esc(title) + '</h1>' +
            (cat && !sub ? '<p class="lede">' + esc(cat.blurb) + '</p>' : '') +
          '</div>' +
        '</div>' +

        (cat && cat.children.length ?
          '<div class="shop-chips">' +
            '<a class="shop-chip' + (!sub ? ' is-on' : '') + '" href="' + S.url('c/' + cat.slug + '/') + '" data-link>All ' + esc(cat.name) + '</a>' +
            cat.children.map(function (k) {
              var on = sub && sub.slug === k.slug;
              return '<a class="shop-chip' + (on ? ' is-on' : '') + '" href="' + S.url('c/' + cat.slug + '/' + k.slug + '/') + '" data-link>' + esc(k.name) + '</a>';
            }).join('') +
          '</div>' : '') +

        '<div class="shop-listgrid">' +
          '<aside class="shop-filters" id="filterRail" aria-label="Filters">' + filtersHTML(base) + '</aside>' +
          '<div class="shop-results">' +
            '<div class="shop-bar">' +
              '<button class="btn btn--ghost btn--sm shop-bar__filter" type="button" id="filterOpen">' +
                '<svg aria-hidden="true"><use href="#i-filter"></use></svg> Filters' +
                (activeCount() ? ' <b>' + activeCount() + '</b>' : '') +
              '</button>' +
              '<p class="shop-bar__n" role="status">' + shown.length + ' of ' + base.length + ' product' + (base.length === 1 ? '' : 's') + '</p>' +
              '<label class="shop-sort">' +
                '<span class="vh">Sort products by</span>' +
                '<select id="sortSel">' +
                  [['featured', 'Featured'], ['newest', 'Newest'], ['price-asc', 'Price: low to high'],
                   ['price-desc', 'Price: high to low'], ['name', 'Name A–Z']].map(function (o) {
                    return '<option value="' + o[0] + '"' + (state.sort === o[0] ? ' selected' : '') + '>' + o[1] + '</option>';
                  }).join('') +
                '</select>' +
              '</label>' +
            '</div>' +
            activeChips() +
            grid(S.sort(shown, state.sort), { eager: true }) +
          '</div>' +
        '</div>' +
      '</div>' +
    '</section>';
  }

  /* ------------------------------------------------------------- PRODUCT -- */
  function pageProduct(slug) {
    var p = S.bySlug(slug);
    if (!p) return pageMissing('p/' + slug);

    var cat = S.category(p.category);
    var sub = S.subcategory(p.category, p.subcategory);
    var trail = [
      { name: 'Shop', path: '' },
      { name: cat.name, path: 'c/' + cat.slug + '/' },
      { name: sub ? sub.name : p.type, path: 'c/' + cat.slug + '/' + p.subcategory + '/' },
      { name: p.name, path: 'p/' + p.slug + '/' }
    ];

    setMeta(
      p.name + " | Shop | Wolves Martial Arts",
      p.description.slice(0, 155),
      'p/' + p.slug + '/',
      { '@context': 'https://schema.org', '@graph': [productSchema(p), breadcrumbSchema(trail)] }
    );

    var n = S.galleryLength(p);
    var frames = [];
    for (var i = 0; i < n; i++) frames.push(i);

    var pr = S.priceOf(p);
    var guideKey = D.SIZE_GUIDE_FOR[p.type];
    var guide = guideKey ? D.SIZE_GUIDES[guideKey] : null;
    var ship = S.delivery(pr.amount || 0);
    var shipLine = (p.shippingOverride && p.shippingOverride[S.getMarket()]) ||
                   ((ship.estimate ? ship.estimate + '. ' : '') + ship.note);

    return '' +
    '<section class="band shop-pdp">' +
      '<div class="wrap">' +
        crumbs(trail) +

        '<div class="shop-pdp__grid">' +

          /* ---- gallery ---- */
          '<div class="shop-gal">' +
            '<div class="shop-gal__main shop-frame" id="galMain" data-zoom>' +
              S.imageHTML(p, 0, { eager: true }) +
              badges(p) +
            '</div>' +
            (n > 1 ?
              '<div class="shop-gal__thumbs" role="tablist" aria-label="Product photos">' +
                frames.map(function (i) {
                  return '<button class="shop-gal__thumb shop-frame' + (i === 0 ? ' is-on' : '') + '" type="button"' +
                         ' role="tab" aria-selected="' + (i === 0) + '" data-frame="' + i + '"' +
                         ' aria-label="Photo ' + (i + 1) + ' of ' + n + '">' +
                         S.imageHTML(p, i) + '</button>';
                }).join('') +
              '</div>' : '') +
            (!S.hasPhotos(p) ?
              '<p class="shop-gal__note">Photographs of this item are being shot. The frames above show the exact size and shape they will fill.</p>' : '') +
          '</div>' +

          /* ---- buy column ---- */
          '<div class="shop-buy">' +
            '<p class="shop-buy__cat">' + esc(cat.name) + (sub ? ' · ' + esc(sub.name) : '') + '</p>' +
            '<h1 class="shop-buy__h">' + esc(p.name) + '</h1>' +
            stars(p) +
            '<div class="shop-buy__price">' + priceHTML(p) +
              (pr.onSale ? '<span class="shop-badge shop-badge--sale">Save ' + pr.percentOff + '%</span>' : '') +
            '</div>' +
            '<p class="shop-buy__sku">' + esc(p.sku) + '</p>' +
            '<p class="shop-buy__desc">' + esc(p.description) + '</p>' +

            (p.notice ? '<p class="shop-notice">' + esc(p.notice) + '</p>' : '') +

            /* colours */
            (p.colors && p.colors.length ?
              '<div class="shop-opt">' +
                '<p class="shop-opt__h">Colour <b id="colourName">' + esc(p.colors[0].name) + '</b></p>' +
                '<div class="shop-opt__row" role="radiogroup" aria-label="Colour">' +
                  p.colors.map(function (c, i) {
                    return '<button type="button" class="shop-sw' + (i === 0 ? ' is-on' : '') + '"' +
                           ' role="radio" aria-checked="' + (i === 0) + '" data-colour="' + esc(c.name) + '"' +
                           ' style="--c:' + esc(c.hex) + '" title="' + esc(c.name) + '">' +
                           '<span class="vh">' + esc(c.name) + '</span></button>';
                  }).join('') +
                '</div>' +
              '</div>' : '') +

            /* sizes */
            (p.sizes && p.sizes.length ?
              '<div class="shop-opt">' +
                '<p class="shop-opt__h">Size' +
                  (guide ? '<button type="button" class="shop-opt__guide" data-acc-open="acc-size">Size guide</button>' : '') +
                '</p>' +
                '<div class="shop-opt__row shop-opt__sizes" role="radiogroup" aria-label="Size">' +
                  p.sizes.map(function (sz) {
                    var ok = S.inStock(p, sz);
                    return '<button type="button" class="shop-size' + (ok ? '' : ' is-out') + '"' +
                           ' role="radio" aria-checked="false" data-size="' + esc(sz) + '"' +
                           (ok ? '' : ' disabled aria-disabled="true"') + '>' + esc(sz) + '</button>';
                  }).join('') +
                '</div>' +
                '<p class="shop-opt__err" id="sizeErr" role="alert" hidden>Choose a size first</p>' +
              '</div>' : '') +

            /* quantity + buttons */
            '<div class="shop-buy__acts">' +
              '<div class="shop-qty shop-qty--lg" role="group" aria-label="Quantity">' +
                '<button type="button" class="shop-qty__b" data-pdpqty="-1" aria-label="Reduce quantity">−</button>' +
                '<span class="shop-qty__n" id="pdpQty">1</span>' +
                '<button type="button" class="shop-qty__b" data-pdpqty="1" aria-label="Increase quantity">+</button>' +
              '</div>' +
              '<button class="btn btn--wa btn--full" type="button" id="addBtn"' + (S.inStock(p) ? '' : ' disabled') + '>' +
                (S.inStock(p) ? 'Add to bag' : 'Sold out') + '</button>' +
            '</div>' +
            '<button class="btn btn--ghost btn--full" type="button" id="buyNow"' + (S.inStock(p) ? '' : ' disabled') + '>Buy now on WhatsApp</button>' +
            '<button class="shop-wishrow' + (Cart && Cart.inWishlist(p.id) ? ' is-on' : '') + '" type="button" data-wish="' + esc(p.id) + '">' +
              '<svg aria-hidden="true"><use href="#i-heart"></use></svg> Save to wishlist</button>' +

            /* accordions */
            '<div class="shop-acc">' +
              accItem('acc-spec', 'Specifications',
                '<dl class="shop-spec">' +
                  Object.keys(p.specs || {}).map(function (k) {
                    return '<div><dt>' + esc(k) + '</dt><dd>' + esc(p.specs[k]) + '</dd></div>';
                  }).join('') +
                '</dl>') +

              (p.kyokushin ? accItem('acc-kyo', 'Kyokushin details',
                '<dl class="shop-spec">' +
                  (p.kyokushin.rank ? '<div><dt>Grade</dt><dd>' + esc(p.kyokushin.rank) + '</dd></div>' : '') +
                  (p.kyokushin.rankNote ? '<div><dt>Notes</dt><dd>' + esc(p.kyokushin.rankNote) + '</dd></div>' : '') +
                  (p.kyokushin.giSize ? '<div><dt>Sizing</dt><dd>' + esc(p.kyokushin.giSize) + '</dd></div>' : '') +
                  (p.kyokushin.trainingLevel ? '<div><dt>Training level</dt><dd>' + esc(p.kyokushin.trainingLevel) + '</dd></div>' : '') +
                  (p.kyokushin.fit ? '<div><dt>Fit</dt><dd>' + esc(p.kyokushin.fit) + '</dd></div>' : '') +
                '</dl>') : '') +

              (guide ? accItem('acc-size', guide.title,
                '<p class="shop-guide__note">' + esc(guide.note) + '</p>' +
                '<div class="shop-tblwrap"><table class="shop-tbl">' +
                  '<thead><tr>' + guide.columns.map(function (c) { return '<th scope="col">' + esc(c) + '</th>'; }).join('') + '</tr></thead>' +
                  '<tbody>' + guide.rows.map(function (row) {
                    return '<tr>' + row.map(function (cell, i) {
                      return i === 0 ? '<th scope="row">' + esc(cell) + '</th>' : '<td>' + esc(cell) + '</td>';
                    }).join('') + '</tr>';
                  }).join('') + '</tbody>' +
                '</table></div>') : '') +

              accItem('acc-ship', 'Delivery &amp; returns',
                '<p>' + esc(shipLine) + '</p>' +
                '<p>' + esc(D.SHOP.returnsPolicy) + '</p>' +
                (ship.cod ? '<p>Cash on delivery is available on this order.</p>' : '')) +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +

      /* ---- related ---- */
      (function () {
        var rel = S.related(p, 4);
        if (!rel.length) return '';
        return '<div class="wrap shop-rel">' +
          sectionHead('Goes with this', 'You may<br><em>also need</em>', null, null) +
          grid(rel, { tight: true }) +
        '</div>';
      })() +

      /* ---- mobile sticky buy bar ---- */
      '<div class="shop-stickybuy" id="stickyBuy">' +
        '<div class="shop-stickybuy__in">' +
          '<div><b>' + esc(p.name) + '</b>' + priceHTML(p) + '</div>' +
          '<button class="btn btn--wa btn--sm" type="button" id="addBtnSticky"' + (S.inStock(p) ? '' : ' disabled') + '>' +
            (S.inStock(p) ? 'Add to bag' : 'Sold out') + '</button>' +
        '</div>' +
      '</div>' +
    '</section>';
  }

  function accItem(id, title, body) {
    return '' +
    '<details class="shop-accitem" id="' + id + '">' +
      '<summary>' + title + '<svg aria-hidden="true"><use href="#i-chev"></use></svg></summary>' +
      '<div class="shop-accitem__body">' + body + '</div>' +
    '</details>';
  }

  /* -------------------------------------------------------------- SEARCH -- */
  function pageSearch() {
    var q = '';
    try { q = new URLSearchParams(window.location.search).get('q') || ''; } catch (e) {}
    if (S.isFile) {
      var m = String(window.location.hash).match(/[?&]q=([^&]*)/);
      if (m) q = decodeURIComponent(m[1].replace(/\+/g, ' '));
    }

    var results = S.search(q);
    setMeta(
      (q ? 'Search: ' + q : 'Search') + " | Shop | Wolves Martial Arts",
      'Search results in the Wolves Martial Arts shop.',
      'search/',
      { '@context': 'https://schema.org', '@type': 'SearchResultsPage', name: 'Search' }
    );

    return '' +
    '<section class="band shop-list">' +
      '<div class="wrap">' +
        crumbs([{ name: 'Shop', path: '' }, { name: 'Search', path: 'search/' }]) +
        '<h1 class="h-sec">' + (q ? 'Results for<br><em>' + esc(q) + '</em>' : 'Search') + '</h1>' +
        '<p class="lede">' + (q ? results.length + ' product' + (results.length === 1 ? '' : 's') + ' found.' : 'Type what you are looking for.') + '</p>' +
        (q && !results.length
          ? '<div class="shop-empty">' +
              '<p class="shop-empty__h">Nothing found for "' + esc(q) + '"</p>' +
              '<p class="shop-empty__p">Try a shorter word — "gi", "belt", "hoodie" — or message us and we\'ll tell you if we can get it.</p>' +
              '<a class="btn btn--wa btn--sm" href="https://wa.me/' + D.SHOP.whatsapp + '" target="_blank" rel="noopener">Ask on WhatsApp</a>' +
            '</div>'
          : grid(results, { eager: true })) +
      '</div>' +
    '</section>';
  }

  /* ------------------------------------------------------------ CHECKOUT -- */
  function pageCheckout() {
    setMeta("Checkout | Shop | Wolves Martial Arts",
            'Complete your order — cash on delivery available across Pakistan.',
            'checkout/', { '@context': 'https://schema.org', '@type': 'CheckoutPage', name: 'Checkout' });

    var L = Cart ? Cart.lines() : [];
    if (!L.length) {
      return '<section class="band"><div class="wrap shop-empty shop-empty--page">' +
        '<p class="shop-empty__h">Your bag is empty</p>' +
        '<p class="shop-empty__p">Add something before checking out.</p>' +
        '<a class="btn btn--wa btn--sm" href="' + S.url('all/') + '" data-link>Shop everything</a>' +
      '</div></section>';
    }

    var t = Cart.totals();
    var m = S.marketInfo();

    return '' +
    '<section class="band shop-checkout">' +
      '<div class="wrap">' +
        crumbs([{ name: 'Shop', path: '' }, { name: 'Checkout', path: 'checkout/' }]) +
        '<h1 class="h-sec">Almost<br><em>done</em></h1>' +
        '<p class="lede">' + (m.cod
          ? 'Nothing is charged on this page. You give us your delivery details, we confirm the order on WhatsApp, and you pay the courier when it arrives.'
          : 'Nothing is charged on this page. You give us your details, we source your order within the US, and we confirm hand-over and payment with you on WhatsApp.') +
        '</p>' +

        '<div class="shop-checkout__grid">' +
          '<form class="form" id="orderForm" novalidate>' +
            '<div class="form__row">' +
              '<div class="field" id="co-name">' +
                '<label for="co_name">Full name <i aria-hidden="true">*</i></label>' +
                '<input id="co_name" name="name" type="text" autocomplete="name" required placeholder="e.g. Ahmed Raza">' +
                '<span class="err">Please enter a name</span>' +
              '</div>' +
              '<div class="field" id="co-phone">' +
                '<label for="co_phone">WhatsApp number <i aria-hidden="true">*</i></label>' +
                '<input id="co_phone" name="phone" type="tel" autocomplete="tel" required placeholder="03xx xxxxxxx">' +
                '<span class="err">Please enter a valid number</span>' +
              '</div>' +
            '</div>' +
            '<div class="field" id="co-address">' +
              '<label for="co_address">Delivery address <i aria-hidden="true">*</i></label>' +
              '<textarea id="co_address" name="address" required placeholder="House / flat, street, block, area"></textarea>' +
              '<span class="err">Please enter an address</span>' +
            '</div>' +
            '<div class="form__row">' +
              '<div class="field" id="co-city">' +
                '<label for="co_city">City <i aria-hidden="true">*</i></label>' +
                '<input id="co_city" name="city" type="text" autocomplete="address-level2" required placeholder="Rawalpindi">' +
                '<span class="err">Please enter a city</span>' +
              '</div>' +
              '<div class="field">' +
                '<label for="co_post">Postcode</label>' +
                '<input id="co_post" name="postcode" type="text" autocomplete="postal-code" placeholder="46000">' +
              '</div>' +
            '</div>' +
            '<div class="field">' +
              '<label for="co_note">Anything we should know</label>' +
              '<textarea id="co_note" name="note" placeholder="Landmark, best time to deliver, or a question about sizing."></textarea>' +
            '</div>' +
            '<div class="field">' +
              '<label for="co_pay">Payment</label>' +
              '<select id="co_pay" name="payment">' +
                (m.cod
                  /* Pakistan — the customer can pay the courier, or settle in
                     person next time they are at the dojo. */
                  ? '<option>Cash on delivery</option>' +
                    '<option>Bank transfer — send me details</option>' +
                    '<option>Pay at the dojo</option>'
                  /* US — the order is sourced locally and handed over, so
                     there is no courier to pay and no dojo to call in at. */
                  : '<option>Bank transfer — send me details</option>' +
                    '<option>Pay on hand-over</option>') +
              '</select>' +
            '</div>' +
            '<button class="btn btn--wa btn--full" type="submit">Place order</button>' +
            '<p class="form__status" id="orderStatus" role="status"></p>' +
            '<p class="form__fine">We save your order and open WhatsApp so you can confirm it in one tap.</p>' +
          '</form>' +

          '<aside class="shop-osum">' +
            '<h2 class="shop-osum__h">Your order</h2>' +
            L.map(function (l) {
              var v = [];
              if (l.color) v.push(esc(l.color));
              if (l.size && l.size !== 'One size') v.push('Size ' + esc(l.size));
              return '<div class="shop-osum__line">' +
                '<span class="shop-frame shop-osum__img">' + S.imageHTML(l.product, 0) + '<b>' + l.qty + '</b></span>' +
                '<span class="shop-osum__body"><b>' + esc(l.product.name) + '</b>' +
                  (v.length ? '<small>' + v.join(' · ') + '</small>' : '') + '</span>' +
                '<span class="shop-osum__price">' + S.money(l.total) + '</span>' +
              '</div>';
            }).join('') +
            '<dl class="shop-sums">' +
              '<div><dt>Subtotal</dt><dd>' + S.money(t.subtotal) + '</dd></div>' +
              (t.discount > 0 ? '<div class="shop-sums--off"><dt>Discount</dt><dd>−' + S.money(t.discount) + '</dd></div>' : '') +
              '<div><dt>Delivery</dt><dd>' +
                (t.delivery.isQuote ? esc(t.delivery.label)
                 : t.delivery.isFree ? 'Free' : S.money(t.delivery.charge)) + '</dd></div>' +
              '<div class="shop-sums--total"><dt>Total</dt><dd>' + S.money(t.total) + '</dd></div>' +
            '</dl>' +
            '<p class="shop-cart__ship">' + esc(t.delivery.estimate + ' · ' + t.delivery.note) + '</p>' +
            '<a class="shop-osum__back" href="' + S.url('all/') + '" data-link>Keep shopping</a>' +
          '</aside>' +
        '</div>' +
      '</div>' +
    '</section>';
  }

  /* ------------------------------------------------------------- MISSING -- */
  function pageMissing(path) {
    setMeta("Not found | Shop | Wolves Martial Arts", 'That page does not exist.', '', {});
    return '<section class="band"><div class="wrap shop-empty shop-empty--page">' +
      '<p class="shop-empty__h">We could not find that</p>' +
      '<p class="shop-empty__p">The address <code>' + esc(path || '') + '</code> is not part of the shop.</p>' +
      '<a class="btn btn--wa btn--sm" href="' + S.url('') + '" data-link>Back to the shop</a>' +
    '</div></section>';
  }


  /* ==========================================================================
     5. FILTERS
     ========================================================================== */

  function applyFilters(base) {
    return base.filter(function (p) {
      if (state.gender.length && state.gender.indexOf(p.gender) === -1 && p.gender !== 'unisex') return false;
      if (state.type.length && state.type.indexOf(p.type) === -1) return false;
      if (state.sizes.length && !(p.sizes || []).some(function (s) { return state.sizes.indexOf(s) !== -1; })) return false;
      if (state.colors.length && !(p.colors || []).some(function (c) { return state.colors.indexOf(c.name) !== -1; })) return false;
      if (state.rank.length) {
        var r = p.kyokushin && p.kyokushin.beltColor;
        if (!r || state.rank.indexOf(r) === -1) return false;
      }
      if (state.onSale && !S.priceOf(p).onSale) return false;
      if (state.maxPrice != null && (S.priceOf(p).amount || 0) > state.maxPrice) return false;
      return true;
    });
  }

  function activeCount() {
    return state.gender.length + state.sizes.length + state.colors.length +
           state.type.length + state.rank.length + (state.onSale ? 1 : 0) +
           (state.maxPrice != null ? 1 : 0);
  }

  function activeChips() {
    if (!activeCount()) return '';
    var chips = [];
    var push = function (group, v) {
      chips.push('<button class="shop-active" type="button" data-unset="' + group + '" data-val="' + esc(v) + '">' +
                 esc(v) + '<svg aria-hidden="true"><use href="#i-close"></use></svg></button>');
    };
    state.gender.forEach(function (v) { push('gender', v); });
    state.type.forEach(function (v) { push('type', v); });
    state.sizes.forEach(function (v) { push('sizes', v); });
    state.colors.forEach(function (v) { push('colors', v); });
    state.rank.forEach(function (v) { push('rank', v); });
    if (state.onSale) chips.push('<button class="shop-active" type="button" data-unset="onSale" data-val="1">On sale<svg aria-hidden="true"><use href="#i-close"></use></svg></button>');
    if (state.maxPrice != null) chips.push('<button class="shop-active" type="button" data-unset="maxPrice" data-val="1">Under ' + S.money(state.maxPrice) + '<svg aria-hidden="true"><use href="#i-close"></use></svg></button>');

    return '<div class="shop-actives">' + chips.join('') +
           '<button class="shop-active shop-active--clear" type="button" id="clearFilters">Clear all</button></div>';
  }

  function group(title, name, values, current, renderer) {
    if (!values.length) return '';
    return '<details class="shop-fgroup" open>' +
      '<summary>' + esc(title) + '<svg aria-hidden="true"><use href="#i-chev"></use></svg></summary>' +
      '<div class="shop-fgroup__body">' +
        values.map(function (v) { return renderer(v, current.indexOf(v) !== -1); }).join('') +
      '</div>' +
    '</details>';
  }

  function checkbox(name, value, on, label) {
    return '<label class="shop-check">' +
      '<input type="checkbox" data-filter="' + name + '" value="' + esc(value) + '"' + (on ? ' checked' : '') + '>' +
      '<span>' + esc(label || value) + '</span>' +
    '</label>';
  }

  function filtersHTML(base) {
    var f = S.facets(base);
    var genders = S.unique(base.map(function (p) { return p.gender; }));

    return '' +
    '<div class="shop-filters__in">' +
      '<div class="shop-filters__top">' +
        '<h2>Filters</h2>' +
        '<button class="shop-icon shop-filters__close" type="button" id="filterClose" aria-label="Close filters">' +
          '<svg aria-hidden="true"><use href="#i-close"></use></svg></button>' +
      '</div>' +

      group('Gender', 'gender', genders.filter(function (g) { return g !== 'unisex'; }), state.gender, function (v, on) {
        return checkbox('gender', v, on, v === 'men' ? 'Men' : v === 'women' ? 'Women' : v);
      }) +

      group('Product type', 'type', f.types, state.type, function (v, on) { return checkbox('type', v, on); }) +

      group('Size', 'sizes', f.sizes, state.sizes, function (v, on) {
        return '<label class="shop-fsize' + (on ? ' is-on' : '') + '">' +
          '<input type="checkbox" data-filter="sizes" value="' + esc(v) + '"' + (on ? ' checked' : '') + '>' +
          '<span>' + esc(v) + '</span></label>';
      }) +

      group('Colour', 'colors', f.colors, state.colors, function (v, on) { return checkbox('colors', v, on); }) +

      (f.ranks.length ? group('Belt rank', 'rank', f.ranks, state.rank, function (v, on) { return checkbox('rank', v, on); }) : '') +

      '<details class="shop-fgroup" open>' +
        '<summary>Price<svg aria-hidden="true"><use href="#i-chev"></use></svg></summary>' +
        '<div class="shop-fgroup__body">' +
          '<label class="shop-range">' +
            '<span class="vh">Maximum price</span>' +
            '<input type="range" id="priceRange" min="' + Math.floor(f.minPrice) + '" max="' + Math.ceil(f.maxPrice) + '"' +
              ' value="' + (state.maxPrice != null ? state.maxPrice : Math.ceil(f.maxPrice)) + '" step="' + (f.maxPrice > 1000 ? 100 : 1) + '">' +
            '<output id="priceOut">Up to ' + S.money(state.maxPrice != null ? state.maxPrice : f.maxPrice) + '</output>' +
          '</label>' +
          checkbox('onSale', 'onSale', state.onSale, 'On sale only') +
        '</div>' +
      '</details>' +

      '<button class="btn btn--ghost btn--full shop-filters__apply" type="button" id="filterApply">Show results</button>' +
    '</div>';
  }


  /* ==========================================================================
     6. WIRING UP
     ========================================================================== */

  /* ---------- shop category bar ---------- */
  function paintSubnav(r) {
    var el = document.getElementById('shopSubnav');
    if (!el) return;
    var here = r.name === 'list' ? r.category : null;
    el.innerHTML = '<div class="shop-subnav__in">' +
      '<a href="' + S.url('all/') + '" data-link' + (r.scope === 'all' ? ' class="is-here"' : '') + '>All</a>' +
      D.CATEGORIES.map(function (c) {
        return '<a href="' + S.url('c/' + c.slug + '/') + '" data-link' + (here === c.slug ? ' class="is-here"' : '') + '>' + esc(c.name) + '</a>';
      }).join('') +
    '</div>';
  }

  /* ---------- scroll reveal, same as the club site ---------- */
  function reveal() {
    var els = view.querySelectorAll('.rv');
    if (!('IntersectionObserver' in window)) {
      for (var i = 0; i < els.length; i++) els[i].classList.add('in');
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    for (var j = 0; j < els.length; j++) {
      els[j].style.transitionDelay = (j % 4) * 60 + 'ms';
      io.observe(els[j]);
    }
  }

  /* ---------- things that only exist on certain pages ---------- */
  function afterRender(r) {
    if (r.name === 'product') wireProduct(S.bySlug(r.slug));
    if (r.name === 'checkout') wireCheckout();
    var sel = document.getElementById('sortSel');
    if (sel) sel.addEventListener('change', function () { state.sort = sel.value; render(); });
  }

  /* What the visitor has picked on the product page they are looking at.
     Held in one place at module level, and the click handler below is
     registered ONCE. Registering it per product page instead would stack a
     new listener on every visit, and a single "Add to bag" click would then
     add one item for every product page viewed since the page loaded. */
  var sel = { product: null, size: null, colour: null, qty: 1 };
  var stickyIO = null;

  function wireProduct(p) {
    if (!p) return;

    sel = {
      product: p,
      size: null,
      colour: (p.colors && p.colors[0]) ? p.colors[0].name : null,
      qty: 1
    };

    /* Show the mobile buy bar once the real button has scrolled away.
       The previous page's observer is disconnected first. */
    if (stickyIO) { stickyIO.disconnect(); stickyIO = null; }
    var sticky = document.getElementById('stickyBuy');
    var anchor = document.getElementById('addBtn');
    if (sticky && anchor && 'IntersectionObserver' in window) {
      stickyIO = new IntersectionObserver(function (en) {
        sticky.classList.toggle('is-on', !en[0].isIntersecting);
      }, { rootMargin: '-80px 0px 0px 0px' });
      stickyIO.observe(anchor);
    }
  }

  /* Every interaction on a product page. Registered once, at the bottom. */
  function onProductClick(e) {
      var p = sel.product;
      if (!p) return;
      var main = document.getElementById('galMain');

      /* gallery thumbnails */
      var th = e.target.closest('[data-frame]');
      if (th && main) {
        var i = parseInt(th.getAttribute('data-frame'), 10);
        main.innerHTML = S.imageHTML(p, i, { eager: true }) + badges(p);
        var all = view.querySelectorAll('[data-frame]');
        for (var k = 0; k < all.length; k++) {
          all[k].classList.toggle('is-on', all[k] === th);
          all[k].setAttribute('aria-selected', all[k] === th ? 'true' : 'false');
        }
        return;
      }

      /* colour */
      var sw = e.target.closest('[data-colour]');
      if (sw) {
        sel.colour = sw.getAttribute('data-colour');
        var sws = view.querySelectorAll('[data-colour]');
        for (var c = 0; c < sws.length; c++) {
          sws[c].classList.toggle('is-on', sws[c] === sw);
          sws[c].setAttribute('aria-checked', sws[c] === sw ? 'true' : 'false');
        }
        var nameEl = document.getElementById('colourName');
        if (nameEl) nameEl.textContent = sel.colour;
        return;
      }

      /* size */
      var sz = e.target.closest('.shop-size:not(.is-out)');
      if (sz) {
        sel.size = sz.getAttribute('data-size');
        var szs = view.querySelectorAll('.shop-size');
        for (var s = 0; s < szs.length; s++) {
          szs[s].classList.toggle('is-on', szs[s] === sz);
          szs[s].setAttribute('aria-checked', szs[s] === sz ? 'true' : 'false');
        }
        var err = document.getElementById('sizeErr');
        if (err) err.hidden = true;
        return;
      }

      /* quantity */
      var q = e.target.closest('[data-pdpqty]');
      if (q) {
        sel.qty = Math.max(1, Math.min(99, sel.qty + parseInt(q.getAttribute('data-pdpqty'), 10)));
        var out = document.getElementById('pdpQty');
        if (out) out.textContent = sel.qty;
        return;
      }

      /* click the main photo to zoom */
      if (e.target.closest('#galMain')) {
        if (S.hasPhotos(p) && main) main.classList.toggle('is-zoom');
        return;
      }

      /* size guide link inside the size block */
      var og = e.target.closest('[data-acc-open]');
      if (og) {
        var acc = document.getElementById(og.getAttribute('data-acc-open'));
        if (acc) { acc.open = true; acc.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
        return;
      }

      /* add to bag / buy now */
      var add = e.target.closest('#addBtn, #addBtnSticky');
      var buy = e.target.closest('#buyNow');
      if (!add && !buy) return;

      if (!Cart) return;

      var needsSize = (p.sizes || []).length > 1;
      if (needsSize && !sel.size) {
        var e2 = document.getElementById('sizeErr');
        if (e2) e2.hidden = false;
        var row = view.querySelector('.shop-opt__sizes');
        if (row) row.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }
      var size = sel.size || (p.sizes && p.sizes[0]) || null;

      Cart.add(p.id, size, sel.colour, sel.qty);

      if (buy) {
        var ref = Cart.orderRef();
        var text = Cart.orderText({ payment: 'To be arranged on WhatsApp' }, ref);
        var win = window.open(Cart.whatsappLink(text), '_blank');
        Cart.saveOrder({ payment: 'WhatsApp — Buy now' }, ref);
        if (!win) window.location.href = Cart.whatsappLink(text);
      } else {
        Cart.open();
      }
  }

  function wireCheckout() {
    var form = document.getElementById('orderForm');
    if (!form || !Cart) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = function (id) { var el = document.getElementById(id); return el ? el.value.trim() : ''; };
      var bad = function (wrapId, on) {
        var w = document.getElementById(wrapId);
        if (w) w.classList.toggle('field--err', on);
        return on;
      };

      var nameBad  = bad('co-name', v('co_name').length < 2);
      var phoneBad = bad('co-phone', v('co_phone').replace(/\D/g, '').length < 10);
      var addrBad  = bad('co-address', v('co_address').length < 8);
      var cityBad  = bad('co-city', v('co_city').length < 2);
      if (nameBad || phoneBad || addrBad || cityBad) {
        var first = form.querySelector('.field--err input, .field--err textarea');
        if (first) first.focus();
        return;
      }

      var details = {
        name: v('co_name'), phone: v('co_phone'), address: v('co_address'),
        city: v('co_city'), postcode: v('co_post'), note: v('co_note'),
        payment: v('co_pay')
      };
      var ref = Cart.orderRef();
      var text = Cart.orderText(details, ref);
      var status = document.getElementById('orderStatus');

      var win = window.open(Cart.whatsappLink(text), '_blank');   // on the user's own click
      if (status) status.textContent = 'Opening WhatsApp…';

      Cart.saveOrder(details, ref)
        .then(function () { if (status) status.textContent = 'Order ' + ref + ' saved. Send the WhatsApp message to confirm it.'; })
        .catch(function () { if (status) status.textContent = 'Send the WhatsApp message to confirm your order.'; });

      if (!win) window.location.href = Cart.whatsappLink(text);
    });
  }

  /* ---------- clicks that work on every shop page ---------- */
  document.addEventListener('click', function (e) {
    /* product page interactions — registered once, reads the current
       selection from `sel` rather than from a captured variable */
    if (e.target.closest && e.target.closest('.shop-pdp')) onProductClick(e);

    /* internal shop links go through the router instead of reloading */
    var a = e.target.closest('a[data-link]');
    if (a && !e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) {
      e.preventDefault();
      go(a.getAttribute('href'));
      return;
    }

    /* wishlist */
    var w = e.target.closest('[data-wish]');
    if (w && Cart) {
      var on = Cart.toggleWishlist(w.getAttribute('data-wish'));
      w.classList.toggle('is-on', on);
      if (w.hasAttribute('aria-pressed')) w.setAttribute('aria-pressed', on ? 'true' : 'false');
      return;
    }

    /* quick add from a card */
    var qa = e.target.closest('[data-quickadd]');
    if (qa && Cart) {
      var pid = qa.getAttribute('data-quickadd');
      var prod = S.byId(pid);
      Cart.add(pid, qa.getAttribute('data-size'), prod && prod.colors && prod.colors[0] ? prod.colors[0].name : null, 1);
      Cart.open();
      return;
    }

    /* remove one active filter */
    var un = e.target.closest('[data-unset]');
    if (un) {
      var g = un.getAttribute('data-unset'), val = un.getAttribute('data-val');
      if (g === 'onSale') state.onSale = false;
      else if (g === 'maxPrice') state.maxPrice = null;
      else state[g] = state[g].filter(function (x) { return x !== val; });
      render();
      return;
    }

    if (e.target.closest('#clearFilters')) {
      state.gender = []; state.sizes = []; state.colors = []; state.type = []; state.rank = [];
      state.onSale = false; state.maxPrice = null;
      render();
      return;
    }

    /* mobile filter sheet */
    if (e.target.closest('#filterOpen')) { openFilters(); return; }
    if (e.target.closest('#filterClose') || e.target.closest('#filterApply')) { closeFilters(); return; }
  });

  /* ---------- filter checkboxes and the price slider ---------- */
  document.addEventListener('change', function (e) {
    var box = e.target.closest('[data-filter]');
    if (!box) return;
    var name = box.getAttribute('data-filter');

    if (name === 'onSale') { state.onSale = box.checked; render(); openIfWasOpen(); return; }

    var val = box.value;
    var list = state[name] || [];
    if (box.checked) { if (list.indexOf(val) === -1) list.push(val); }
    else list = list.filter(function (x) { return x !== val; });
    state[name] = list;
    render();
    openIfWasOpen();
  });

  document.addEventListener('input', function (e) {
    if (e.target.id !== 'priceRange') return;
    var out = document.getElementById('priceOut');
    if (out) out.textContent = 'Up to ' + S.money(Number(e.target.value));
  });
  document.addEventListener('change', function (e) {
    if (e.target.id !== 'priceRange') return;
    state.maxPrice = Number(e.target.value);
    render();
    openIfWasOpen();
  });

  var filtersWereOpen = false;
  function openFilters() {
    var r = document.getElementById('filterRail');
    if (!r) return;
    r.classList.add('is-open');
    document.body.classList.add('shop-locked');
    filtersWereOpen = true;
    var c = document.getElementById('filterClose');
    if (c) c.focus();
  }
  function closeFilters() {
    var r = document.getElementById('filterRail');
    if (r) r.classList.remove('is-open');
    document.body.classList.remove('shop-locked');
    filtersWereOpen = false;
  }
  function openIfWasOpen() { if (filtersWereOpen) openFilters(); }

  /* ---------- search ---------- */
  var sPanel = document.getElementById('searchPanel');
  var sInput = document.getElementById('searchInput');
  var sList  = document.getElementById('searchSuggest');
  var RECENT = 'rma_recent';

  function recent() {
    try { return JSON.parse(window.localStorage.getItem(RECENT) || '[]'); } catch (e) { return []; }
  }
  function pushRecent(q) {
    var list = recent().filter(function (x) { return x !== q; });
    list.unshift(q);
    try { window.localStorage.setItem(RECENT, JSON.stringify(list.slice(0, 5))); } catch (e) {}
  }

  function openSearch() {
    if (!sPanel) return;
    sPanel.hidden = false;
    requestAnimationFrame(function () { sPanel.classList.add('is-open'); });
    document.body.classList.add('shop-locked');
    if (sInput) { sInput.value = ''; sInput.focus(); }
    suggest('');
  }
  function closeSearch() {
    if (!sPanel) return;
    sPanel.classList.remove('is-open');
    document.body.classList.remove('shop-locked');
    window.setTimeout(function () { if (!sPanel.classList.contains('is-open')) sPanel.hidden = true; }, 220);
  }

  function suggest(q) {
    if (!sList) return;
    q = String(q || '').trim();

    if (!q) {
      var r = recent();
      var popular = ['Gi', 'Black belt', 'Hoodie', 'Shin guards', 'Joggers'];
      sList.innerHTML =
        (r.length ? '<p class="shop-suggest__h">Recent</p><div class="shop-suggest__chips">' +
          r.map(function (x) { return '<button type="button" data-q="' + esc(x) + '">' + esc(x) + '</button>'; }).join('') +
        '</div>' : '') +
        '<p class="shop-suggest__h">Popular</p><div class="shop-suggest__chips">' +
          popular.map(function (x) { return '<button type="button" data-q="' + esc(x) + '">' + esc(x) + '</button>'; }).join('') +
        '</div>' +
        '<p class="shop-suggest__h">Categories</p><div class="shop-suggest__chips">' +
          D.CATEGORIES.map(function (c) {
            return '<a href="' + S.url('c/' + c.slug + '/') + '" data-link>' + esc(c.name) + '</a>';
          }).join('') +
        '</div>';
      return;
    }

    var hits = S.search(q).slice(0, 6);
    sList.innerHTML = hits.length
      ? '<p class="shop-suggest__h">' + hits.length + ' result' + (hits.length === 1 ? '' : 's') + '</p>' +
        hits.map(function (p) {
          return '<a class="shop-sresult" href="' + S.url('p/' + p.slug) + '" data-link>' +
            '<span class="shop-frame shop-sresult__img">' + S.imageHTML(p, 0) + '</span>' +
            '<span class="shop-sresult__body"><b>' + esc(p.name) + '</b><small>' + esc(p.type) + '</small></span>' +
            '<span class="shop-sresult__price">' + S.money(S.priceOf(p).amount) + '</span>' +
          '</a>';
        }).join('')
      : '<p class="shop-suggest__none">Nothing matches "' + esc(q) + '".</p>';
  }

  var sOpen = document.getElementById('searchOpen');
  if (sOpen) sOpen.addEventListener('click', openSearch);
  var sClose = document.getElementById('searchClose');
  if (sClose) sClose.addEventListener('click', closeSearch);
  if (sInput) sInput.addEventListener('input', function () { suggest(sInput.value); });

  if (sList) sList.addEventListener('click', function (e) {
    var b = e.target.closest('[data-q]');
    if (b && sInput) { sInput.value = b.getAttribute('data-q'); suggest(sInput.value); sInput.focus(); return; }
    if (e.target.closest('a[data-link]')) closeSearch();
  });

  var sForm = document.getElementById('searchForm');
  if (sForm) sForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var q = sInput ? sInput.value.trim() : '';
    if (!q) return;
    pushRecent(q);
    closeSearch();
    go(S.url('search/') + '?q=' + encodeURIComponent(q));
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeSearch(); closeFilters(); }
  });

  /* ---------- country switcher ---------- */
  function paintMarket() {
    var m = S.marketInfo();
    var f = document.getElementById('marketFlag');
    var c = document.getElementById('marketCode');
    /* The country code, not the flag emoji — Windows ships no flag glyphs,
       so an emoji flag falls back to the two letters anyway and ends up
       sitting redundantly next to the currency. */
    if (f) f.textContent = m.code;
    if (c) c.textContent = m.currency;

    var btn = document.getElementById('marketBtn');
    if (btn) {
      var codes = Object.keys(D.MARKETS);
      var next = D.MARKETS[codes[(codes.indexOf(m.code) + 1) % codes.length]];
      btn.setAttribute('title', 'Prices shown for ' + m.name + ' — switch to ' + next.name);
      btn.setAttribute('aria-label', 'Prices shown for ' + m.name + '. Switch to ' + next.name + '.');
    }
  }

  var mBtn = document.getElementById('marketBtn');
  if (mBtn) {
    mBtn.addEventListener('click', function () {
      var codes = Object.keys(D.MARKETS);
      var next = codes[(codes.indexOf(S.getMarket()) + 1) % codes.length];
      S.setMarket(next);
    });
  }
  window.addEventListener('shop:market', function () { paintMarket(); render(); });
  paintMarket();

  /* ---------- browser back and forward ---------- */
  window.addEventListener('popstate', render);
  window.addEventListener('hashchange', function () { if (S.isFile) { render(); window.scrollTo(0, 0); } });

  /* ---------- mobile menu (the club's own burger, wired up here because
       main.js is deliberately never loaded on shop pages) ---------- */
  var burger = document.getElementById('burger');
  var panel = document.getElementById('navPanel');
  if (burger && panel) {
    burger.addEventListener('click', function () {
      var open = panel.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', open);
      burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      burger.textContent = open ? '✕' : '☰';
    });
    panel.addEventListener('click', function (e) {
      if (!e.target.closest('a')) return;
      panel.classList.remove('is-open');
      burger.textContent = '☰';
      burger.setAttribute('aria-expanded', 'false');
    });
  }

  /* ---------- year in the footer ---------- */
  var yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();

  /* ---------- go ---------- */
  render();

})();
