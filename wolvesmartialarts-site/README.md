# Wolves Martial Arts & Fitness Gym — website

Static site for Wolves Martial Arts & Fitness Gym (Bahria Town Phase 4, Rawalpindi).
No build step: plain HTML, CSS and JavaScript.

- `index.html` — club homepage (programs, instructors, gallery, timings, join form, map)
- `store/` — online shop (single-page app; product data lives in `store/assets/store-data.js`)
- `assets/` — shared styles, images, videos and the homepage script
- `_redirects` — sends every `/store/...` address to `store/index.html`
- Live URL: https://wolvesmartialarts.netlify.app/

## Run locally

```bash
cd wolvesmartialarts-site
python3 -m http.server 8000
```

Then open http://localhost:8000/. Shop category links such as `/store/c/men/`
rely on Netlify's `_redirects` rule, so open them from inside the shop when
testing locally.

## Deploy (Netlify)

Point a Netlify site at this repository with **Base directory** set to
`wolvesmartialarts-site`. `netlify.toml` here publishes the folder as-is.
The join form and the shop's `shop-order` form are Netlify Forms, so
submissions appear under the site's Forms tab.
