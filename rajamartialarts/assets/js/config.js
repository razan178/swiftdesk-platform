/* ==========================================================================
   RAJA'S MARTIAL ARTS — SITE SETTINGS
   This is the ONE file to edit for contact details. Everything on the site
   (WhatsApp buttons, trial form, footer, map) reads from here.
   ========================================================================== */
window.RAJA = {
  // WhatsApp number in international format, digits only (92 = Pakistan, drop the leading 0).
  // TODO: the number supplied was "0343517193" — that is 10 digits, a Pakistani mobile
  // number has 11 (0343 + 7 digits). Please confirm the missing digit, then fix both lines.
  whatsapp: "92343517193",
  phoneDisplay: "0343 517193",

  email: "", // optional, e.g. "info@rajamartialarts.com"

  address: {
    line1: "Raja's Martial Arts, Civic Center, Bahria Town",
    city: "Islamabad",
    country: "Pakistan"
  },

  // Map: Google Maps search used for the embedded map and the "Get directions" link.
  mapQuery: "Raja Martial Arts, Civic Center, Bahria Town, Islamabad",
  // Optional exact pin — if set, these are used instead of the search above.
  lat: null,
  lng: null,

  // Social links — leave "" to hide the icon
  instagram: "https://www.instagram.com/rajas.martialarts/",
  facebook: "https://www.facebook.com/rajasmartialarts",
  youtube: "https://www.youtube.com/@RajasMartialarts",
  // Other Instagram pages, shown as a small "More pages" list in the footer
  instagramMore: [
    { label: "@_girlkyokushin", url: "https://www.instagram.com/_girlkyokushin/" },
    { label: "@wolvespack.dojo", url: "https://www.instagram.com/wolvespack.dojo/" },
    { label: "@kyokushin_family007", url: "https://www.instagram.com/kyokushin_family007/" }
  ],

  // Hero background videos, played one after another and then looped (1 -> 2 -> 3 -> 1).
  // They are hosted in the public Supabase Storage bucket "hero-videos" (not in this repo).
  // Edit this list to change, add or reorder videos; an empty list leaves the hero photo only.
  heroVideos: [
    "https://nouqkqqwmnvdthujxauo.supabase.co/storage/v1/object/public/hero-videos/hero-1.mp4",
    "https://nouqkqqwmnvdthujxauo.supabase.co/storage/v1/object/public/hero-videos/hero-2.mp4",
    "https://nouqkqqwmnvdthujxauo.supabase.co/storage/v1/object/public/hero-videos/hero-3.mp4"
  ],

  // Logo bubbles: hover (or tap) the Raja's logo in the header and these bubbles pop out.
  // Each one opens a different federation's website in a new tab. Replace the placeholders:
  //   label = full name shown under the bubble, short = 2-4 letters inside it, url = the federation's website.
  // big: true makes that bubble larger; fill: true lets a round logo fill the whole bubble. img = the federation's logo (inside the bubble). A bubble with an empty url shows "link coming soon" and does nothing when clicked.
  // A relative url such as "index.html" opens inside this site; a full https:// link opens in a new tab.
  federations: [
    { label: "World So-Kyokushin Federation Pakistan", short: "WSF", img: "assets/img/fed/wsf-pakistan.webp", url: "", big: true, fill: true },
    { label: "North American Kyokushin Organization (N.A.K.O.)", short: "NAKO", img: "assets/img/fed/nako.webp", url: "", big: true, fill: true }
  ],

  // Backend (Supabase project "rajas-martial-arts"). The publishable key is safe to
  // ship in the browser: database rules only let visitors ADD a trial booking —
  // they can't read or change anything. Admin panel: admin.html
  supabaseUrl: "https://nouqkqqwmnvdthujxauo.supabase.co",
  supabaseKey: "sb_publishable_zZ-D05ljV0ZRlzV0MAsGPg_Pw4oLAgC"
};
