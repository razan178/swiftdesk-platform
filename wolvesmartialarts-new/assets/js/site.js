/* =============================================================================
   Wolves Martial Arts — homepage behaviour
   Menu, WhatsApp links, the join form, the belt progress bar, scroll-in
   animation, the map and the video players.
   ============================================================================= */

const CLUB = {
  name: 'Wolves Martial Arts',
  whatsapp: '923346244477',              // country code + number, no + or spaces
  map: { lat: 33.549259, lng: 73.1246582, zoom: 16 },
  mapLink: 'https://www.google.com/maps/search/?api=1&query=33.549259,73.1246582&query_place_id=ChIJbf0AFQXt3zgRXq4LSRna7Yc',
  sheetUrl: ''                           // optional Google Sheet web-app URL for a second copy of enquiries
};

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const whatsappUrl = text => `https://wa.me/${CLUB.whatsapp}?text=${encodeURIComponent(text)}`;

/* Open WhatsApp in a new tab, or in this one if the browser blocks pop-ups. */
function openWhatsApp(text) {
  const url = whatsappUrl(text);
  if (!window.open(url, '_blank')) window.location.href = url;
}

/* ---------- footer year ---------- */
$$('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });

/* ---------- mobile menu ---------- */
const burger = $('#burger');
const panel = $('#navPanel');

function setMenu(open) {
  panel.classList.toggle('is-open', open);
  burger.setAttribute('aria-expanded', open);
  burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  burger.textContent = open ? '✕' : '☰';
}
burger.addEventListener('click', () => setMenu(!panel.classList.contains('is-open')));
panel.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });

/* ---------- general WhatsApp buttons get a friendly opening line ---------- */
$$('[data-wa]').forEach(link => link.addEventListener('click', e => {
  e.preventDefault();
  openWhatsApp(`Hi ${CLUB.name}, I'd like to know about your classes and timings.`);
}));

/* ---------- join form → WhatsApp ---------- */
const form = $('#joinForm');
const preview = $('#joinPreview');
const status = $('#joinStatus');
const value = name => form.elements[name].value.trim();

function joinMessage() {
  const lines = [
    `Hi ${CLUB.name}, I'd like to join.`,
    '',
    `Name: ${value('name') || '—'}`,
    `Phone: ${value('phone') || '—'}`,
    `Age: ${value('age') || '—'}`,
    `Interested in: ${value('program')}`,
    `Preferred timing: ${value('slot')}`
  ];
  if (value('note')) lines.push(`Note: ${value('note')}`);
  lines.push('', 'Sent from the website');
  return lines.join('\n');
}

const updatePreview = () => { preview.textContent = joinMessage(); };
form.addEventListener('input', updatePreview);
form.addEventListener('change', updatePreview);
updatePreview();

function markField(name, bad) {
  const input = form.elements[name];
  input.closest('.field').classList.toggle('has-error', bad);
  input.setAttribute('aria-invalid', bad);
  return bad;
}

/* Keep a copy in the Netlify Forms inbox, in case the WhatsApp message is never sent. */
function saveEnquiry() {
  const body = new URLSearchParams(new FormData(form)).toString();
  const post = url => fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body
  });
  if (CLUB.sheetUrl) post(CLUB.sheetUrl).catch(() => {});
  return post('/');
}

form.addEventListener('submit', e => {
  e.preventDefault();
  const nameBad = markField('name', value('name').length < 2);
  const phoneBad = markField('phone', value('phone').replace(/\D/g, '').length < 10);
  if (nameBad || phoneBad) {
    form.elements[nameBad ? 'name' : 'phone'].focus();
    return;
  }

  openWhatsApp(joinMessage());          // first, while it still counts as the visitor's click
  status.textContent = 'Opening WhatsApp…';
  saveEnquiry()
    .then(() => { status.textContent = 'Saved. Send the message in WhatsApp to finish.'; })
    .catch(() => { status.textContent = 'Send the message in WhatsApp to finish.'; });
});

/* ---------- belt progress bar ---------- */
const beltFill = $('#beltFill');
const beltRank = $('#beltRank');
const beltSections = $$('[data-belt]');

function updateBelt() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  beltFill.style.height = (scrollable > 0 ? Math.min(100, window.scrollY / scrollable * 100) : 0) + '%';
  const current = beltSections.filter(s => s.getBoundingClientRect().top <= window.innerHeight * 0.45).pop();
  beltRank.textContent = (current || beltSections[0]).dataset.belt;
}
window.addEventListener('scroll', updateBelt, { passive: true });
window.addEventListener('resize', updateBelt);
updateBelt();

/* ---------- scroll-in animation ---------- */
const revealer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('is-in');
    revealer.unobserve(entry.target);
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

$$('.reveal').forEach((el, i) => {
  el.style.transitionDelay = (i % 4) * 60 + 'ms';
  revealer.observe(el);
});

/* ---------- map (Leaflet with dark map tiles, no API key needed) ---------- */
function initMap() {
  const box = $('#map');
  if (typeof L === 'undefined') {           // map library blocked or offline
    $('#mapStatus').textContent = 'Map unavailable';
    return;
  }
  $('.map__fallback', box).remove();

  const { lat, lng, zoom } = CLUB.map;
  const map = L.map(box, { scrollWheelZoom: false }).setView([lat, lng], zoom);

  const dark = L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
    subdomains: 'abcd', maxZoom: 19, attribution: '&copy; OpenStreetMap &copy; CARTO'
  });
  // If the dark tiles fail, fall back to standard OpenStreetMap tiles, darkened.
  dark.once('tileerror', () => {
    map.removeLayer(dark);
    const osm = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19, attribution: '&copy; OpenStreetMap'
    }).addTo(map);
    osm.getContainer().style.filter = 'grayscale(1) invert(.92) contrast(.9)';
  });
  dark.addTo(map);

  L.marker([lat, lng], {
    title: CLUB.name,
    icon: L.divIcon({ className: 'map__pin', html: '<span></span>', iconSize: [15, 15], iconAnchor: [7, 7] })
  }).addTo(map).bindPopup('<b>Wolves Martial Arts</b>162 D Block, Lower Level<br>Civic Centre, Bahria Town Phase 4');

  const open = Object.assign(document.createElement('a'), {
    className: 'map__open', href: CLUB.mapLink, target: '_blank', rel: 'noopener',
    textContent: 'Open in Google Maps'
  });
  box.append(open);
  window.addEventListener('resize', () => map.invalidateSize());
}
initMap();

/* ---------- videos: one plays at a time ---------- */
const videos = $$('.video');
videos.forEach(item => {
  const video = $('video', item);
  $('.video__play', item).addEventListener('click', () => video.play());
  video.addEventListener('play', () => {
    item.classList.add('is-playing');
    videos.forEach(other => { if (other !== item) $('video', other).pause(); });
  });
  video.addEventListener('ended', () => item.classList.remove('is-playing'));
});
