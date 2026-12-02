"""Homepage photography sections. Each card is a designed placeholder until a real photo exists.
To add a real photo: save it as  assets/img/gallery/<key>.jpg  (4:3, at least 1200x900) and rebuild — the placeholder
is replaced automatically. No code change needed."""
import os, html

CAMERA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4 7.6 6H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-2.6L15 4H9Zm3 4.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Zm0 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z"/></svg>'
ICONS = {
 "kids": '<svg viewBox="0 0 24 24"><circle cx="12" cy="5" r="2.5"/><path d="M12 8.5c-2.5 0-4 1.6-4 3.5v2h1.5V20h5v-6H16v-2c0-1.9-1.5-3.5-4-3.5Z"/></svg>',
}
SECTIONS = [
 dict(key="kids-training", n="01", title="Kids Training &amp; Classes", blurb="Little warriors building focus, balance and confidence in every class.",
      need="INSERT PHOTO: Children practising Karate during a group training session."),
 dict(key="medalists", n="02", title="Medalists &amp; Champions", blurb="The medals, trophies and awards our students have earned through hard work.",
      need="INSERT PHOTO: Students holding their medals, trophies and competition awards."),
 dict(key="belt-promotions", n="03", title="Belt Test &amp; Promotions", blurb="The proud moment a new belt is tied after a hard-earned grading.",
      need="INSERT PHOTO: Students receiving their new belts during grading examinations."),
 dict(key="tournaments", n="04", title="Tournaments &amp; Competitions", blurb="Kata and kumite on the tatami, where spirit meets preparation.",
      need="INSERT PHOTO: Students performing Kata or participating in Kumite competitions."),
 dict(key="instructors", n="05", title="Instructors &amp; Students", blurb="Experienced Shihans and Senseis guiding every student, step by step.",
      need="INSERT PHOTO: Shihan or instructors teaching and guiding students during training."),
 dict(key="women-girls", n="06", title="Women &amp; Girls Training", blurb="Confidence and practical self-defence in a respectful, supportive class.",
      need="INSERT PHOTO: Female students practising Karate and self-defence."),
 dict(key="fitness", n="07", title="Fitness &amp; Physical Conditioning", blurb="Strength, stamina and conditioning that make every student stronger.",
      need="INSERT PHOTO: Students performing fitness, strength and conditioning exercises."),
 dict(key="success-stories", n="08", title="Student Success Stories", blurb="Individual students celebrating their certificates and achievements.",
      need="INSERT PHOTO: Individual students with certificates, achievements or competition awards."),
]

def build(root):
    cards = []
    for s in SECTIONS:
        rel = f"assets/img/gallery/{s['key']}.jpg"
        if os.path.exists(os.path.join(root, rel)):
            media = f'<img src="{rel}" alt="{html.unescape(s["title"])}" loading="lazy" width="1200" height="900">'
            cls = "gcard"
        else:
            media = (f'<div class="gph" role="img" aria-label="Photo required: {html.escape(html.unescape(s["need"]))}">'
                     f'<span class="gph__tag">{CAMERA}PHOTO REQUIRED</span>'
                     f'<p class="gph__need">{s["need"]}</p>'
                     f'<span class="gph__meta">4:3 · min 1200×900 px<br><code>{rel}</code></span></div>')
            cls = "gcard gcard--todo"
        cards.append(f'''<article class="{cls} rv"><div class="gcard__media">{media}<span class="gcard__no">{s["n"]}</span></div>
<div class="gcard__txt"><h3>{s["title"]}</h3><p>{s["blurb"]}</p></div></article>''')
    return _wrap(cards, root)

MORE = [("dojo-group.jpg","Students of Raja's Martial Arts with their trophies in the dojo","wide"),
        ("kids-kumite.jpg","A young student lands a kick in a kumite bout",""),
        ("high-kick.jpg","A young student performs a high kick in front of the dojo banner",""),
        ("young-champion.jpg","A young student holds up his trophy",""),
        ("trophies.jpg","Trophies lined up on a table, with children celebrating behind",""),]

def _more(root):
    items = []
    for f, alt, cls in MORE:
        rel = f"assets/img/more/{f}"
        if os.path.exists(os.path.join(root, rel)):
            items.append(f'<figure class="mtile {cls} rv"><img src="{rel}" alt="{html.escape(alt)}" loading="lazy"></figure>')
    if not items: return ""
    return ('<div class="more-head rv"><h3>More moments from the dojo</h3></div><div class="mgrid">' + "".join(items) + "</div>")

def _wrap(cards, root):
    return f'''<section class="sec gallery" id="gallery">
  <div class="wrap">
    <div class="sec-head sec-head--c rv"><p class="eyebrow eyebrow--c">Life at the dojo</p>
      <h2 class="h-lg">Training, champions &amp; <span class="red">proud moments</span></h2>
      <p class="lede">From a child's first class to national medals — real students, real progress, every day at Raja's Martial Arts.</p></div>
    <div class="ggrid">{"".join(cards)}</div>
    {_more(root)}
  </div>
</section>
'''
