"""Reusable photo bands placed around the site. Each item is (file under assets/img, alt text, caption).
A band is skipped automatically if none of its photos exist yet."""
import os, html

def _fig(root, rel, alt, cap, cls=""):
    if not os.path.exists(os.path.join(root, "assets/img", rel)): return ""
    c = f"<figcaption>{cap}</figcaption>" if cap else ""
    return f'<figure class="pf {cls} rv"><img src="assets/img/{rel}" alt="{html.escape(alt)}" loading="lazy">{c}</figure>'

def band(root, eyebrow, title, lede, items, layout="three", dark=False, link=None):
    figs = [_fig(root, *it, cls=("pf--lead" if (layout == "feature" and i == 0) else "")) for i, it in enumerate(items)]
    figs = [f for f in figs if f]
    if not figs: return ""
    cta = f'<p class="band__cta rv"><a class="btn btn--red" href="{link[0]}">{link[1]}</a></p>' if link else ""
    return f'''<section class="sec band{" band--dark on-dark" if dark else ""}"><div class="wrap">
<div class="sec-head sec-head--c rv"><p class="eyebrow eyebrow--c">{eyebrow}</p><h2 class="h-lg">{title}</h2>{f'<p class="lede">{lede}</p>' if lede else ""}</div>
<div class="pgrid pgrid--{layout}">{"".join(figs)}</div>{cta}</div></section>
'''

def banner(root, rel, alt, title, text):
    if not os.path.exists(os.path.join(root, "assets/img", rel)): return ""
    return f'''<section class="pbanner on-dark"><img src="assets/img/{rel}" alt="{html.escape(alt)}" loading="lazy"><div class="pbanner__shade"></div>
<div class="wrap pbanner__in rv"><h2 class="h-lg">{title}</h2><p>{text}</p></div></section>
'''

def hero(root, arrow):
    rel = "assets/img/hero-kids-group.jpg"
    if not os.path.exists(os.path.join(root, rel)): return None
    vid = ''
    if os.path.exists(os.path.join(root, "assets/video/hero-bg-sm.mp4")):
        vid = '<video class="hero-cine__vid" data-hd="assets/video/hero-bg-hd.mp4" autoplay muted loop playsinline preload="metadata" poster="assets/img/hero-poster.jpg" aria-hidden="true" tabindex="-1"><source src="assets/video/hero-bg-sm.mp4" type="video/mp4"></video>'
    return f'''<section class="hero-cine on-dark">
  <img class="hero-cine__bg" src="{rel}" alt="Children and instructors of Raja's Martial Arts with their trophies" fetchpriority="high">
  {vid}
  <div class="hero-cine__shade"></div>
  <div class="wrap hero-cine__in">
    <p class="eyebrow">I.K.O So-Kyokushin · Fight · Discipline · Fitness</p>
    <h1>More than<br>just a <span class="red">martial art</span></h1>
    <p class="lede">Kyokushin Karate under Shihan Raja Khalid Mehmood Janjua — a renowned, verified instructor. Build strength, discipline and the confidence to carry yourself anywhere.</p>
    <div class="hero-cine__cta"><a class="btn btn--red" href="#trial">Start your journey {arrow}</a><a class="btn btn--line" href="instructors.html">Meet our instructors</a></div>
    <p class="hero-cine__cap">Raja's Martial Arts &amp; Fitness Gym · Bahria Town, Islamabad</p>
  </div>
</section>
'''
