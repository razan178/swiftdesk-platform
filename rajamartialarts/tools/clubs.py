"""Clubs page: an interactive map of Pakistan with one pin per club. Click a pin (or a card) to see the club and its instructor.

TO ADD OR EDIT A CLUB, change CLUBS below and run:  python3 tools/build.py .
  - lat / lon place the pin on the map.
  - instructor = the slug of a person in the instructors list (e.g. "shihan-raja", "aneeb-butt"); None shows "Instructor details coming soon".
  - address = text shown on the card; None hides it. Do not invent details: leave None until confirmed.
The country outline comes from tools/pakistan_outline.json (Natural Earth, public domain), simplified and smoothed.
"""
import json, os, html, math

CLUBS = [
    dict(id="islamabad", city="Islamabad", name="Raja's Martial Arts & Fitness Gym", lat=33.6844, lon=73.0479,
         address="Civic Center, Bahria Town, Islamabad", instructor="shihan-raja", label_side="right",
         note="Our main dojo, led by the founder.", maps_query="Raja Martial Arts Civic Center Bahria Town Islamabad"),
    dict(id="lahore", city="Lahore", name="Lahore Club", lat=31.5204, lon=74.3587,
         address=None, instructor=None, label_side="right", note="Club details will be added soon.", maps_query=None),
    dict(id="chakwal", city="Chakwal", name="Chakwal Club", lat=32.9328, lon=72.8630,
         address=None, instructor=None, label_side="left", note="Club details will be added soon.", maps_query=None),
]

LON0, LAT1, LAT_MID, K = 60.5, 37.6, 30.0, 44.0     # map frame: west edge, north edge, latitude used for the horizontal squeeze, pixels per degree
PAD = 24

def _xy(lon, lat):
    return (PAD + (lon - LON0) * math.cos(math.radians(LAT_MID)) * K, PAD + (LAT1 - lat) * K)

def _smooth(ring, n=2):
    pts = ring[:-1] if ring[0] == ring[-1] else ring[:]
    for _ in range(n):
        out = []
        for i in range(len(pts)):
            a, b = pts[i], pts[(i + 1) % len(pts)]
            out += [(0.75 * a[0] + 0.25 * b[0], 0.75 * a[1] + 0.25 * b[1]), (0.25 * a[0] + 0.75 * b[0], 0.25 * a[1] + 0.75 * b[1])]
        pts = out
    return pts

def _outline(here):
    rings = json.load(open(os.path.join(here, "pakistan_outline.json")))
    d = ""
    for r in rings:
        pts = [_xy(x, y) for x, y in _smooth([tuple(p) for p in r])]
        d += "M" + " L".join(f"{x:.1f},{y:.1f}" for x, y in pts) + "Z "
    return d.strip()

def build(here, instructors, prof_url, arrow, ph):
    by = {c["slug"]: c for c in instructors}
    data, pins, cards = [], [], []
    for c in CLUBS:
        ins = by.get(c["instructor"]) if c["instructor"] else None
        x, y = _xy(c["lon"], c["lat"])
        data.append(dict(id=c["id"], city=c["city"], name=c["name"], address=c["address"], note=c["note"], maps=c["maps_query"],
                         instructor=(dict(name=html.unescape(ins["name"]), role=html.unescape(ins["role"]), img="assets/img/" + ins["img"], url=prof_url(ins)) if ins else None)))
        side = c["label_side"]; tx = 16 if side == "right" else -16; anchor = "start" if side == "right" else "end"
        pins.append(f'<g class="cpin" data-club="{c["id"]}" transform="translate({x:.1f} {y:.1f})" tabindex="0" role="button" aria-label="{html.escape(c["city"])} club: show details">'
                    f'<circle class="cpin__hit" r="24"/><circle class="cpin__pulse" r="10"/><circle class="cpin__dot" r="9"/><circle class="cpin__core" r="3.4"/>'
                    f'<text class="cpin__t" x="{tx}" y="5" text-anchor="{anchor}">{html.escape(c["city"])}</text></g>')
        who = (f'<span class="ccard__who"><img src="assets/img/{ins["img"]}" alt="" loading="lazy"><span>{ins["name"]}<small>{ins["role"]}</small></span></span>' if ins
               else '<span class="ccard__who ccard__who--soon"><span>Instructor details coming soon</span></span>')
        cards.append(f'<button type="button" class="ccard" data-club="{c["id"]}"><b>{html.escape(c["city"])}</b><span class="ccard__n">{html.escape(c["name"])}</span>{who}</button>')
    outline = _outline(here)
    return f'''
<section class="legal-hero"><div class="wrap">
  <p class="eyebrow">Our clubs</p>
  <h1>Find a club <span class="red">near you</span></h1>
  <p class="lede">Raja's Martial Arts trains in more than one city. Tap a pin on the map to see the club and meet its instructor.</p>
</div></section>
<section class="sec clubs"><div class="wrap">
  <div class="clubs__grid">
    <div class="clubs__mapcard rv"><svg class="clubs__map" viewBox="0 0 700 660" role="group" aria-label="Map of Pakistan with our club locations">
      <defs><linearGradient id="pkg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f4efe4"/><stop offset="1" stop-color="#e3dbc9"/></linearGradient></defs>
      <path class="clubs__land" d="{outline}"/>
      <text class="clubs__country" x="250" y="470">PAKISTAN</text>
      {"".join(pins)}
    </svg><p class="clubs__fine">Simplified map, not to scale.</p></div>
    <aside class="clubs__panel rv" id="club-panel" aria-live="polite"></aside>
  </div>
  <div class="clubs__cards rv">{"".join(cards)}</div>
</div></section>
<script type="application/json" id="clubs-data">{json.dumps(data, ensure_ascii=False)}</script>
<section class="bar-cta"><div class="wrap bar-cta__in"><h2>Train with us in <span class="red">your city.</span></h2><a class="btn btn--red" href="index.html#trial">Book a free trial {arrow}</a></div></section>
'''
