"""Build the deployable site into dist/ with content-hashed asset names.
Usage: python3 build.py   (then deploy the dist/ folder)
Hashed names mean browsers always load the newest JS/CSS after each deploy."""
import hashlib, os, re, shutil
SRC = os.path.dirname(os.path.abspath(__file__))
DIST = os.path.join(SRC, "dist")
PAGES = ["index.html", "work.html", "process.html"]
STATIC = ["robots.txt", "sitemap.xml", "llms.txt", "og-image.jpg", "netlify.toml"]
HASHED = ["index-CVclNbUL.js", "index-48_ShBPn.css", "project.js", "project.css", "testimonials.js", "testimonials.css", "lite.js"]
shutil.rmtree(DIST, ignore_errors=True)
os.makedirs(os.path.join(DIST, "assets"))
names = {}
for f in HASHED:
    data = open(os.path.join(SRC, "assets", f), "rb").read()
    base, ext = os.path.splitext(f)
    base = re.sub(r"-[A-Za-z0-9_]{8}$", "", base)
    new = f"{base}-{hashlib.sha1(data).hexdigest()[:10]}{ext}"
    open(os.path.join(DIST, "assets", new), "wb").write(data)
    names[f] = new
for f in os.listdir(os.path.join(SRC, "assets")):
    src = os.path.join(SRC, "assets", f)
    if os.path.isdir(src):
        shutil.copytree(src, os.path.join(DIST, "assets", f))
    elif f not in HASHED:
        shutil.copy(src, os.path.join(DIST, "assets", f))
for f in STATIC:
    shutil.copy(os.path.join(SRC, f), os.path.join(DIST, f))
for p in PAGES:
    h = open(os.path.join(SRC, p), encoding="utf-8").read()
    for old, new in names.items():
        h = h.replace("./assets/" + old, "./assets/" + new)
    open(os.path.join(DIST, p), "w", encoding="utf-8").write(h)
print("built dist/ :", ", ".join(f"{k} -> {v}" for k, v in names.items()))
