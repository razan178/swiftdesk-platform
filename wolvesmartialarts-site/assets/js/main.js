/* ============================================================
   CONFIG — change these two lines when you go live
   ============================================================ */
const WHATSAPP_NUMBER = "923346244477";   // ← club WhatsApp, country code, no + or spaces
const CLUB_NAME       = "Wolves Martial Arts";
const SHEET_URL       = "";               // optional: Google Sheet web-app URL, see START-HERE.md

/* ---------- year ---------- */
document.getElementById('yr').textContent = new Date().getFullYear();

/* ---------- mobile menu ---------- */
const burger = document.getElementById('burger');
const panel  = document.getElementById('navPanel');
burger.addEventListener('click', () => {
  const open = panel.classList.toggle('is-open');
  burger.setAttribute('aria-expanded', open);
  burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  burger.textContent = open ? '✕' : '☰';
});
panel.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  panel.classList.remove('is-open'); burger.textContent = '☰';
  burger.setAttribute('aria-expanded', false);
  burger.setAttribute('aria-label', 'Open menu');
}));

/* ---------- generic WhatsApp links ---------- */
const waLink = txt => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(txt)}`;
document.querySelectorAll('[data-wa="general"]').forEach(el => {
  el.addEventListener('click', e => {
    e.preventDefault();
    window.open(waLink(`Hi ${CLUB_NAME}, I'd like to know about your classes and timings.`), '_blank');
  });
});

/* ---------- lead form → WhatsApp ---------- */
const form = document.getElementById('leadForm');
const preview = document.getElementById('preview');
const val = id => document.getElementById(id).value.trim();

function buildMessage(){
  const lines = [
    `Hi ${CLUB_NAME}, I'd like to join.`,
    ``,
    `Name: ${val('name') || '—'}`,
    `Phone: ${val('phone') || '—'}`,
    `Age: ${val('age') || '—'}`,
    `Interested in: ${val('program')}`,
    `Preferred timing: ${val('slot')}`
  ];
  if (val('note')) lines.push(`Note: ${val('note')}`);
  lines.push(``, `Sent from the website`);
  return lines.join('\n');
}
function refresh(){ preview.textContent = buildMessage(); }
form.addEventListener('input', refresh);
form.addEventListener('change', refresh);
refresh();

function setError(fieldId, on){
  const wrap  = document.getElementById(fieldId);
  wrap.classList.toggle('field--err', on);
  const input = wrap.querySelector('input,select,textarea');
  if (input) input.setAttribute('aria-invalid', on ? 'true' : 'false');
}
const status = document.getElementById('formStatus');

/* Saves a copy of the enquiry to the site's own inbox (Netlify Forms),
   so you still have the person's details even if they never hit send in WhatsApp. */
function saveEnquiry(){
  const data = new FormData(form);
  data.set('form-name', 'join');
  const body = new URLSearchParams(data).toString();
  if (SHEET_URL) {   // optional second copy straight into a Google Sheet
    fetch(SHEET_URL, {method:'POST', mode:'no-cors',
      headers:{'Content-Type':'application/x-www-form-urlencoded'}, body}).catch(()=>{});
  }
  return fetch('/', {
    method:'POST',
    headers:{'Content-Type':'application/x-www-form-urlencoded'},
    body
  });
}

form.addEventListener('submit', e => {
  e.preventDefault();
  const nameOk  = val('name').length > 1;
  const digits  = val('phone').replace(/\D/g,'');
  const phoneOk = digits.length >= 10;
  setError('f-name', !nameOk);
  setError('f-phone', !phoneOk);
  if (!nameOk){ document.getElementById('name').focus(); return; }
  if (!phoneOk){ document.getElementById('phone').focus(); return; }

  const link = waLink(buildMessage());
  // open WhatsApp first, while the browser still counts this as the user's own click
  const win = window.open(link, '_blank');
  status.textContent = 'Opening WhatsApp\u2026';

  saveEnquiry()
    .then(() => { status.textContent = 'Saved. Send the message in WhatsApp to finish.'; })
    .catch(() => { status.textContent = 'Send the message in WhatsApp to finish.'; });

  if (!win) window.location.href = link;   // popup blocked, go straight there
});

/* ---------- belt spine ---------- */
const fill   = document.getElementById('spineFill');
const rankEl = document.getElementById('spineRank');
const marks  = [...document.querySelectorAll('[data-rank]')];

function onScroll(){
  const max = document.body.scrollHeight - window.innerHeight;
  const pct = max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0;
  fill.style.height = pct + '%';

  let current = marks[0];
  for (const m of marks){
    if (m.getBoundingClientRect().top <= window.innerHeight * 0.45) current = m;
  }
  rankEl.textContent = current.dataset.rank;
}
window.addEventListener('scroll', onScroll, {passive:true});
window.addEventListener('resize', onScroll);
onScroll();

/* ---------- scroll reveal ---------- */
const io = new IntersectionObserver((entries) => {
  entries.forEach(en => { if (en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); } });
}, {threshold:0.12, rootMargin:'0px 0px -40px 0px'});
document.querySelectorAll('.rv').forEach((el,i) => {
  el.style.transitionDelay = (i % 4) * 60 + 'ms';
  io.observe(el);
});

/* ---------- map ----------
   Leaflet + CARTO dark tiles. No API key, no billing account, and it cannot be
   refused the way Google's old iframe embed can. Coordinates below are the dojo. */
const MAP_POINT = {lat: 33.549259, lng: 73.1246582, zoom: 16};
const MAP_LINK  = "https://www.google.com/maps/search/?api=1&query=33.549259,73.1246582&query_place_id=ChIJbf0AFQXt3zgRXq4LSRna7Yc";

function initMap(){
  const el = document.getElementById('map');
  const fb = document.getElementById('mapFallback');
  if (!el) return;
  if (typeof L === 'undefined'){                       // library blocked or offline
    if (fb) fb.querySelector('span').textContent = 'Map unavailable';
    return;
  }
  if (fb) fb.remove();

  const map = L.map(el, {scrollWheelZoom:false, zoomControl:true})
               .setView([MAP_POINT.lat, MAP_POINT.lng], MAP_POINT.zoom);

  const carto = L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
    subdomains:'abcd', maxZoom:19,
    attribution:'&copy; OpenStreetMap &copy; CARTO'
  });
  carto.on('tileerror', function once(){                // fall back to plain OSM, darkened
    carto.off('tileerror', once);
    map.removeLayer(carto);
    const osm = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom:19, attribution:'&copy; OpenStreetMap'
    }).addTo(map);
    osm.getContainer().style.filter = 'grayscale(1) invert(.92) contrast(.9)';
  });
  carto.addTo(map);

  L.marker([MAP_POINT.lat, MAP_POINT.lng], {
    icon: L.divIcon({className:'map-pin', html:'<span></span>', iconSize:[15,15], iconAnchor:[7,7]}),
    title: "Wolves Martial Arts"
  }).addTo(map)
    .bindPopup("<b>Wolves Martial Arts</b>162 D Block, Lower Level<br>Civic Centre, Bahria Town Phase 4");

  const open = document.createElement('a');
  open.className = 'map-open'; open.target = '_blank'; open.rel = 'noopener';
  open.href = MAP_LINK; open.textContent = 'Open in Google Maps';
  el.appendChild(open);

  window.addEventListener('resize', () => map.invalidateSize());
}
initMap();

/* ---------- video players ---------- */
document.querySelectorAll('[data-video]').forEach(shell => {
  const v = shell.querySelector('video');
  const btn = shell.querySelector('.vid-play');
  const show = () => shell.classList.add('is-playing');
  const hide = () => shell.classList.remove('is-playing');
  btn.addEventListener('click', () => { v.play(); show(); });
  v.addEventListener('play', () => {
    show();
    document.querySelectorAll('[data-video] video').forEach(o => { if (o !== v) o.pause(); });
  });
  v.addEventListener('ended', hide);
});