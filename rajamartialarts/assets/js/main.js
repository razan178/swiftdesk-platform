/* Raja's Martial Arts — shared behaviour for every page. All lookups are null-guarded. */
(function () {
  "use strict";
  document.documentElement.classList.add("js");

  /* Always open a page at the top. The browser would otherwise restore an old
     scroll position (on reload, back/forward, or inside a preview frame).
     Only a link that names a section (e.g. index.html#trial) lands on that section. */
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  function startPosition() {
    var id = location.hash ? decodeURIComponent(location.hash.slice(1)) : "";
    var target = id && document.getElementById(id);
    if (target) target.scrollIntoView({ behavior: "instant", block: "start" });
    else window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }
  window.RMA_startPosition = startPosition;
  startPosition();
  window.addEventListener("load", startPosition);
  window.addEventListener("pageshow", function (e) { if (e.persisted) startPosition(); });

  var C = window.RAJA || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function wa(text) {
    return "https://wa.me/" + String(C.whatsapp || "").replace(/\D/g, "") + (text ? "?text=" + encodeURIComponent(text) : "");
  }

  /* year */
  $$(".js-year").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* WhatsApp links */
  $$("[data-wa]").forEach(function (a) {
    a.href = wa(a.getAttribute("data-wa") || "Assalam o Alaikum! I'd like to know more about classes.");
    a.target = "_blank"; a.rel = "noopener";
  });

  /* contact details from config.js */
  var ad = C.address || {};
  var addr = [ad.line1, ad.city, ad.country].filter(Boolean).join(", ");
  $$("[data-bind]").forEach(function (el) {
    var k = el.getAttribute("data-bind");
    if (k === "phone" && C.phoneDisplay) el.textContent = C.phoneDisplay;
    if (k === "address" && addr) el.textContent = addr;
    if (k === "email") {
      if (C.email) { el.textContent = C.email; if (el.tagName === "A") el.href = "mailto:" + C.email; }
      else { var li = el.closest("li"); if (li) li.hidden = true; }
    }
  });


  /* hero videos: play the list in config.js one after another (1 -> 2 -> 3 -> 1).
     Only the first file loads at page load; the next one starts loading shortly before the current one ends. */
  (function () {
    var list = (C.heroVideos || []).filter(Boolean);
    if (Math.min(screen.width, innerWidth) < 820) list = list.map(function (u) { return u.replace("hero-promo.mp4", "hero-promo-sm.mp4"); });   // small file on phones
    var vs = $$(".hero-cine__vid"); if (!list.length || vs.length < 2) return;
    var conn = navigator.connection || {};
    if (conn.saveData) return;   // data saver: keep the photo
    var AHEAD = 20;                       // seconds before the end when the next file starts loading
    var cur = 0, front = vs[0], back = vs[1], armed = false, dead = 0, fell = false;
    function url(i) { return list[(i + list.length) % list.length]; }
    function load(v, i) { v.preload = "auto"; v.src = url(i); v.load(); }
    function show() { front.classList.add("is-on"); back.classList.remove("is-on"); }
    function startFront() { var p = front.play(); if (p && p.catch) p.catch(function () {}); }
    function advance() {
      armed = false; cur = (cur + 1) % list.length;
      var t = front; front = back; back = t;
      show(); startFront();
      setTimeout(function () { back.pause(); back.removeAttribute("src"); back.load(); }, 1200);   // free the finished file
    }
    function local() {
      if (fell) return; fell = true;                   // original hero video shipped with the site (light file on phones, HD on wide screens)
      var small = window.matchMedia("(max-width: 800px)").matches || /(^|-)2g$/.test(conn.effectiveType || "");
      armed = true; 
      front.loop = true; front.src = small ? "assets/video/hero-bg-sm.mp4" : "assets/video/hero-bg-hd.mp4"; front.load();
      front.addEventListener("loadeddata", show, { once: true }); startFront();
    }
    function bad(v) {                    // a file that fails to load is skipped, never a blank hero
      if (++dead >= list.length) return local();        // every online file failed: play the local video instead
      if (v === front) { cur = (cur + 1) % list.length; load(front, cur); startFront(); armed = false; }
      else { armed = false; back.removeAttribute("src"); }
    }
    vs.forEach(function (v) {
      v.addEventListener("error", function () { if (v.getAttribute("src")) bad(v); });
      v.addEventListener("ended", function () {
        if (v !== front) return;
        if (list.length === 1) { v.currentTime = 0; startFront(); return; }
        if (back.getAttribute("src") && back.readyState >= 2) advance();
        else { load(back, cur + 1); back.addEventListener("canplay", function w() { back.removeEventListener("canplay", w); advance(); }); }
      });
      v.addEventListener("timeupdate", function () {
        if (v !== front || armed || list.length < 2 || !v.duration) return;
        if (v.duration - v.currentTime <= AHEAD) { armed = true; load(back, cur + 1); }
      });
    });
    load(front, 0); front.addEventListener("loadeddata", show, { once: true }); startFront();
    if (list.length > 1 && !front.duration) front.addEventListener("loadedmetadata", function () { if (front.duration <= AHEAD) { armed = true; load(back, 1); } }, { once: true });
  })();

  /* logo bubbles: hover (desktop) or tap (touch) the header logo -> bubbles pop out, each links to a federation site */
  (function () {
    var holder = document.getElementById("logo-bubbles"), logo = holder && holder.previousElementSibling;
    var list = C.federations || [];
    if (!holder || !logo || !list.length) return;
    list.forEach(function (f, i) {
      var ext = /^https?:\/\//i.test(f.url || ""), live = ext || !!f.url;
      var el = document.createElement(live ? "a" : "span");
      el.className = "lb" + (live ? "" : " lb--soon") + (f.img ? " lb--img" : "") + (f.big ? " lb--big" : "") + (f.fill ? " lb--fill" : ""); el.style.setProperty("--i", i);
      if (live) { el.href = f.url; if (ext) { el.target = "_blank"; el.rel = "noopener noreferrer"; } }
      else { el.setAttribute("aria-disabled", "true"); }
      el.title = live ? f.label : f.label + " — link coming soon";
      el.innerHTML = '<i class="lb__dot"><b></b></i><span class="lb__cap"></span>';
      if (f.img) { var im = document.createElement("img"); im.src = f.img; im.alt = f.label; im.width = 56; im.height = 56; el.querySelector(".lb__dot").replaceChildren(im); }
      else el.querySelector("b").textContent = f.short || f.label.slice(0, 3);
      el.querySelector(".lb__cap").textContent = f.label;
      holder.appendChild(el);
    });
    holder.hidden = false;
    var touch = window.matchMedia("(hover: none)").matches;
    function close() { holder.classList.remove("is-open"); }
    if (touch) {
      logo.addEventListener("click", function (e) {
        if (!holder.classList.contains("is-open")) { e.preventDefault(); holder.classList.add("is-open"); }   // first tap opens, second tap goes home
      });
      document.addEventListener("click", function (e) { if (!holder.contains(e.target) && !logo.contains(e.target)) close(); });
    }
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });

    /* the bubbles also pop out on their own: once shortly after the page opens (stay about 3 s), then every 1-2 minutes */
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      var STAY = 3000, timer = null;
      function peek() {
        if (document.hidden) return schedule();                              // not while the tab is in the background
        holder.classList.add("is-peek");
        timer = setTimeout(function () {
          if (holder.matches(":hover") || logo.matches(":hover") || holder.classList.contains("is-open")) return peekAgainSoon();   // visitor is using them: leave them open
          holder.classList.remove("is-peek"); schedule();
        }, STAY);
      }
      function peekAgainSoon() { timer = setTimeout(function () { holder.classList.remove("is-peek"); schedule(); }, 1500); }
      function schedule() { clearTimeout(timer); timer = setTimeout(peek, 60000 + Math.random() * 60000); }   // 60-120 s
      timer = setTimeout(peek, 1200);                                       // first pop-out right after the page opens
    }
  })();

  $$("[data-social]").forEach(function (a) {
    var url = C[a.getAttribute("data-social")];
    if (url) { a.href = url; a.target = "_blank"; a.rel = "noopener"; } else { a.hidden = true; }
  });
  /* "Pay fees online" links stay hidden until the server says at least one payment method is really available */
  var payLinks = $$("[data-pay-link]");
  if (payLinks.length && C.supabaseUrl && window.fetch) {
    var showPay = function () { payLinks.forEach(function (el) { el.hidden = false; }); };
    var cached = null;
    try { cached = JSON.parse(sessionStorage.getItem("rma-pay-ok") || "null"); } catch (e) {}
    if (cached && Date.now() - cached.t < 600000) { if (cached.ok) showPay(); }
    else {
      fetch(C.supabaseUrl.replace(/\/$/, "") + "/functions/v1/pay/api", {
        method: "POST", headers: { "Content-Type": "application/json", apikey: C.supabaseKey || "" }, body: JSON.stringify({ action: "config" })
      }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
        var ok = !!(j && j.methods && (j.methods.bank_transfer || j.methods.jazzcash || j.methods.easypaisa));
        try { sessionStorage.setItem("rma-pay-ok", JSON.stringify({ ok: ok, t: Date.now() })); } catch (e) {}
        if (ok) showPay();
      }).catch(function () {});
    }
  }

  /* extra Instagram pages (config.js → instagramMore) */
  var more = $("#social-more");
  if (more && C.instagramMore && C.instagramMore.length) {
    var h = document.createElement("span"); h.textContent = "More pages"; more.appendChild(h);
    C.instagramMore.forEach(function (m) {
      if (!m || !m.url) return;
      var a = document.createElement("a");
      a.href = m.url; a.target = "_blank"; a.rel = "noopener"; a.textContent = m.label || m.url;
      more.appendChild(a);
    });
    more.hidden = false;
  }

  /* photo placeholders: if the named file is missing, the labelled placeholder stays */
  $$(".ph > img, .logo__img > img").forEach(function (img) {
    function drop() { img.remove(); }
    if (img.complete && !img.naturalWidth) drop(); else img.addEventListener("error", drop);
  });

  /* header shadow + mobile drawer */
  var hdr = $(".hdr");
  function onScroll() { if (hdr) hdr.classList.toggle("is-scrolled", window.scrollY > 6); }
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  var burger = $(".burger"), drawer = $(".drawer");
  if (burger && drawer) {
    var setOpen = function (open) {
      burger.setAttribute("aria-expanded", String(open));
      burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      drawer.hidden = !open;
    };
    burger.addEventListener("click", function () { setOpen(burger.getAttribute("aria-expanded") !== "true"); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") setOpen(false); });
    window.addEventListener("resize", function () { if (window.innerWidth > 1100) setOpen(false); });
    $$("a", drawer).forEach(function (a) { a.addEventListener("click", function () { setOpen(false); }); });
  }

  /* reveal on scroll */
  var rv = $$(".rv");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -6% 0px" });
    rv.forEach(function (el) { io.observe(el); });
  } else rv.forEach(function (el) { el.classList.add("is-in"); });

  /* video: the play button loads assets/video/<file> if present */
  $$("[data-video]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var box = btn.closest("[data-video-box]") || btn.parentNode;
      var v = document.createElement("video");
      v.src = btn.getAttribute("data-video"); v.controls = true; v.autoplay = true; v.playsInline = true;
      v.style.cssText = "position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:4;background:#000";
      v.addEventListener("error", function () {
        v.remove(); btn.hidden = false;
        btn.setAttribute("title", "Video not added yet: " + btn.getAttribute("data-video"));
      });
      box.appendChild(v); btn.hidden = true;
    });
  });

  /* looping dojo video: play while visible, keep both copies in step */
  (function () {
    var box = $(".video-band--loop"); if (!box) return;
    var vs = $$("video", box), main = vs[1], bg = vs[0];
    function go() { vs.forEach(function (v) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }); }
    if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) go(); else vs.forEach(function (v) { v.pause(); }); }); }).observe(box); else go();
    main.addEventListener("timeupdate", function () { if (Math.abs(bg.currentTime - main.currentTime) > 0.4) bg.currentTime = main.currentTime; });
  })();

  /* home: fan of video cards. Drag or tap to bring another card to the front; only the front card plays.
     Uses GSAP for the movement when it is loaded, and plain CSS transitions otherwise. */
  (function () {
    var root = $("[data-vfan]"); if (!root) return;
    var stage = $("[data-stage]", root), cards = $$(".vfan__card", stage), n = cards.length, cur = 0, drag = null;
    function wrap(d) { d = ((d % n) + n) % n; return d > n / 2 ? d - n : d; }
    function layout(shift) {
      var w = cards[0].offsetWidth, g = window.gsap;
      cards.forEach(function (c, i) {
        var d = wrap(i - cur), a = Math.abs(d), x = d * w * 0.62 + (shift || 0), r = d * 8 + (shift || 0) / w * 6, s = 1 - 0.09 * a;
        c.style.zIndex = 20 - a * 2 - (d > 0 ? 1 : 0);
        c.style.opacity = a > 2 ? 0 : 1; c.style.pointerEvents = a > 2 ? "none" : "";
        c.classList.toggle("is-active", d === 0);
        if (g && !drag) { c.style.transition = "filter .4s, opacity .4s"; g.to(c, { x: x, rotation: r, scale: s, y: a * 14, duration: 0.6, ease: "power3.out", overwrite: true }); }
        else { if (g) g.set(c, { x: x, rotation: r, scale: s, y: a * 14 }); else c.style.transform = "translateX(" + x + "px) translateY(" + a * 14 + "px) rotate(" + r + "deg) scale(" + s + ")"; }
      });
    }
    function play() {
      cards.forEach(function (c, i) {
        var v = $("video", c);
        if (i === cur) { v.loop = false; var p = v.play(); if (p && p.catch) p.catch(function () {}); }
        else { v.pause(); try { v.currentTime = 0; } catch (e) {} }
      });
    }
    function go(i) { cur = ((i % n) + n) % n; layout(0); play(); }
    cards.forEach(function (c, i) {
      $("video", c).addEventListener("ended", function () { if (i === cur) go(cur + 1); });
      c.addEventListener("click", function () { if (!stage.__moved && i !== cur) go(i); });
    });
    stage.addEventListener("pointerdown", function (e) { drag = { x: e.clientX, id: e.pointerId }; stage.__moved = false; });
    window.addEventListener("pointermove", function (e) {
      if (!drag) return; var dx = e.clientX - drag.x;
      if (Math.abs(dx) > 6) { stage.__moved = true; stage.classList.add("is-drag"); layout(dx * 0.6); }
    });
    function end(e) {
      if (!drag) return; var dx = e.clientX - drag.x; drag = null; stage.classList.remove("is-drag");
      if (Math.abs(dx) > 50) go(cur + (dx < 0 ? 1 : -1)); else layout(0);
      setTimeout(function () { stage.__moved = false; }, 0);
    }
    window.addEventListener("pointerup", end); window.addEventListener("pointercancel", end);
    window.addEventListener("resize", function () { layout(0); });
    layout(0);
    if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { es.forEach(function (e) { var v = $("video", cards[cur]); if (e.isIntersecting) play(); else v.pause(); }); }, { threshold: 0.35 }).observe(root); else play();
  })();

  /* coach carousel */
  $$(".carousel").forEach(function (c) {
    var track = $(".carousel__track", c);
    var step = function (dir) { if (track) track.scrollBy({ left: dir * track.clientWidth * 0.9, behavior: "smooth" }); };
    var p = $(".carousel__btn--prev", c), n = $(".carousel__btn--next", c);
    if (p) p.addEventListener("click", function () { step(-1); });
    if (n) n.addEventListener("click", function () { step(1); });
  });

  /* terminology sliders — built from the <li> list in each category */
  $$("[data-term]").forEach(function (cat) {
    var items = $$(".term-data > li", cat).map(function (li) {
      return { img: li.getAttribute("data-img"), kind: li.getAttribute("data-kind"),
        name: $("h3", li).textContent, jp: $(".jp", li).textContent, desc: $("p", li).textContent };
    });
    var view = $(".term-slider", cat);
    if (!items.length || !view) return;
    $(".term-data", cat).hidden = true; view.hidden = false;
    var i = 0;
    var main = $(".term-main", view), info = $(".term-info", view);
    var prev = $(".term-side--prev", view), next = $(".term-side--next", view);
    var dots = $(".term-dots", cat), count = $(".term-count", cat);
    function ph(el, file, art) {
      el.setAttribute("data-file", file);
      if (art && !file) el.setAttribute("data-art", art); else el.removeAttribute("data-art"); // Japanese name shown as artwork until a photo is added
      el.innerHTML = file ? '<img src="assets/img/' + file + '" alt="">' : "";
      var img = el.firstChild;
      if (img) img.addEventListener("error", function () { img.remove(); });
    }
    if (dots && items.length > 20) { dots.hidden = true; dots = null; }
    if (dots) items.forEach(function (_, k) {
      var b = document.createElement("button");
      b.type = "button"; b.setAttribute("aria-label", "Show term " + (k + 1));
      b.addEventListener("click", function () { go(k); });
      dots.appendChild(b);
    });
    var first = true;
    function go(k) {
      var dir = k < i ? -1 : 1;
      i = (k + items.length) % items.length;
      var it = items[i], pv = items[(i - 1 + items.length) % items.length], nx = items[(i + 1) % items.length];
      ph(main, it.img, it.name);
      var mi = main.querySelector("img"); if (mi) mi.alt = it.name + " — Kyokushin " + it.kind;
      info.innerHTML = "<small></small><h3></h3><div class='jp'></div><p></p>";
      info.children[0].textContent = it.kind; info.children[1].textContent = it.name;
      info.children[2].textContent = it.jp; info.children[3].textContent = it.desc;
      ph($(".ph", prev), pv.img, pv.name); ph($(".ph", next), nx.img, nx.name);
      prev.setAttribute("aria-label", "Previous: " + pv.name);
      next.setAttribute("aria-label", "Next: " + nx.name);
      if (dots) $$("button", dots).forEach(function (b, k) { b.setAttribute("aria-current", String(k === i)); });
      if (count) {
        $("span", count).textContent = String(i + 1).padStart(2, "0") + " / " + String(items.length).padStart(2, "0");
        $("i", count).style.setProperty("--p", ((i + 1) / items.length * 100) + "%");
      }
      if (!first) cat.dispatchEvent(new CustomEvent("term:change", { bubbles: true, detail: { dir: dir } }));
      first = false;
    }
    prev.addEventListener("click", function () { go(i - 1); });
    next.addEventListener("click", function () { go(i + 1); });
    view.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") go(i - 1); if (e.key === "ArrowRight") go(i + 1);
    });
    var sx = null;
    main.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, { passive: true });
    main.addEventListener("touchend", function (e) {
      if (sx === null) return; var dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 40) go(i + (dx < 0 ? 1 : -1)); sx = null;
    });
    go(0);
  });

  /* map + directions: exact pin if lat/lng are set, otherwise the Google Maps search in config.js */
  var hasPin = typeof C.lat === "number" && typeof C.lng === "number";
  var mapQ = hasPin ? (C.lat + "," + C.lng) : (C.mapQuery || addr);
  if (mapQ) {
    var mapOpen = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(mapQ);
    $$("[data-map]").forEach(function (box) {
      /* 1) a photo of the map saved as assets/img/map.jpg wins: it shows everywhere and links to Google Maps.
         2) otherwise the live Google map is embedded.
         3) if the page blocks embedded maps (some previews do), a clean address card replaces the error box. */
      function card() {
        box.innerHTML = "";
        var c = document.createElement("div"); c.className = "map-card";
        c.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11Z"/><circle cx="12" cy="10" r="2.5"/></svg>' +
          "<b></b><span></span>";
        c.querySelector("b").textContent = "Raja's Martial Arts & Fitness Gym";
        c.querySelector("span").textContent = addr || "Civic Center, Bahria Town, Islamabad";
        var a = document.createElement("a"); a.className = "btn btn--red"; a.href = mapOpen; a.target = "_blank"; a.rel = "noopener"; a.textContent = "Open in Google Maps";
        c.appendChild(a); box.appendChild(c);
      }
      function embed() {
        var f = document.createElement("iframe");
        f.title = "Map: Raja's Martial Arts, Bahria Town Civic Center, Islamabad";
        f.loading = "lazy"; f.referrerPolicy = "no-referrer-when-downgrade"; f.allowFullscreen = true;
        f.src = "https://maps.google.com/maps?q=" + encodeURIComponent(mapQ) + "&z=16&output=embed";
        box.innerHTML = ""; box.appendChild(f);
        var done = false;
        document.addEventListener("securitypolicyviolation", function (e) {
          if (!done && /frame/.test(e.violatedDirective || "")) { done = true; card(); }
        });
        f.addEventListener("error", function () { if (!done) { done = true; card(); } });
      }
      var pic = new Image();
      pic.onload = function () {
        box.innerHTML = "";
        var a = document.createElement("a"); a.href = mapOpen; a.target = "_blank"; a.rel = "noopener"; a.className = "map-pic";
        a.setAttribute("aria-label", "Open the location in Google Maps");
        pic.alt = "Map showing Raja's Martial Arts, Civic Center, Bahria Town, Islamabad";
        a.appendChild(pic); box.appendChild(a);
      };
      pic.onerror = embed;
      pic.src = "assets/img/map.jpg";
    });
    $$("[data-directions]").forEach(function (a) {
      a.href = "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(mapQ);
      a.target = "_blank"; a.rel = "noopener";
    });
  }

  /* save a trial booking to the backend (Supabase "leads" table).
     Visitors can only insert — never read — so this is safe from the browser. */
  function saveLead(form, d) {
    if (d.get("bot-field")) return Promise.resolve(false); // honeypot filled → bot, don't store
    if (!C.supabaseUrl || !C.supabaseKey || !window.fetch) return Promise.resolve(false);
    var age = parseInt(d.get("age"), 10);
    var body = {
      name: String(d.get("name") || "").trim().slice(0, 100),
      phone: String(d.get("phone") || "").trim().slice(0, 30),
      age: age >= 3 && age <= 99 ? age : null,
      course: d.get("course") || null,
      preferred_time: d.get("time") || null
    };
    return fetch(C.supabaseUrl.replace(/\/$/, "") + "/rest/v1/leads", {
      method: "POST",
      keepalive: true,
      headers: { "apikey": C.supabaseKey, "Content-Type": "application/json", "Prefer": "return=minimal" },
      body: JSON.stringify(body)
    }).then(function (r) { return r.ok; }).catch(function () { return false; });
  }

  /* trial / enquiry forms → saved to the backend + WhatsApp message */
  $$("form[data-trial]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      var d = new FormData(form), lines = ["Assalam o Alaikum! I'd like to book a free trial class.", ""];
      $$("[name]", form).forEach(function (f) {
        if (f.type === "hidden" || f.name === "bot-field" || !f.value) return;
        var lab = form.querySelector('label[for="' + f.id + '"]');
        lines.push((lab ? lab.textContent.replace(/\s*\(.*\)/, "") : f.name) + ": " + f.value);
      });
      var win = window.open(wa(lines.join("\n")), "_blank", "noopener");
      var note = $(".form__note", form), btn = $('button[type="submit"]', form);
      if (btn) btn.disabled = true;
      if (note) { note.className = "form__note"; note.textContent = "Sending your booking…"; }
      saveLead(form, d).then(function (ok) {
        if (btn) btn.disabled = false;
        if (!note) return;
        note.className = "form__note is-ok";
        note.textContent = (ok ? "Thank you! Your free trial request is booked. " : "Thank you! ") + (win ? "WhatsApp has opened with your details, just press send." : "Tap the WhatsApp button to send your details.");
      });
      form.reset();
    });
  });
})();
/* run the pride / featured-on animations only while on screen */
(function(){var els=document.querySelectorAll(".pride,.seen");if(!els.length)return;
if(!("IntersectionObserver" in window)){els.forEach(function(e){e.classList.add("is-live")});return}
var io=new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle("is-live",e.isIntersecting)})},{rootMargin:"120px"});
els.forEach(function(e){io.observe(e)})})();
