# Wolves Martial Arts — NEW copy (for editing)

This is a separate duplicate of `wolvesmartialarts-site/`. Change anything here;
the original folder and the live site https://wolvesmartialarts.netlify.app stay as they are.

Netlify site for this copy: **wolvesmartialarts-new**
(https://wolvesmartialarts-new.netlify.app, empty until you choose to upload).

---

# Wolves Martial Arts & Fitness Gym — website

Club website and online shop for Wolves Martial Arts & Fitness Gym
(Bahria Town Phase 4, Rawalpindi). Plain HTML, CSS and JavaScript, with no
build step. Live at https://wolvesmartialarts.netlify.app/

## What's where

```
index.html              club homepage
assets/css/site.css     styles shared by the homepage and the shop
assets/js/site.js       homepage: menu, join form → WhatsApp, map, videos
assets/img/, video/     photos, logo, video clips and their poster images

store/index.html        shop page shell (every /store/... address uses it)
store/assets/data.js    ← products, prices, sizes, delivery, discount codes
store/assets/shop.js    shop pages, bag, wishlist, search, filters, checkout
store/assets/shop.css   shop styles
store/assets/img/       product photos

_redirects              sends /store/* to store/index.html on Netlify
netlify.toml            Netlify settings (publish this folder, no build)
```

Day-to-day shop changes (prices, new products, photos, delivery charges,
discount codes) only need `store/assets/data.js`. Instructions are at the
top of that file.

## Preview it

Double-click `index.html` or `store/index.html` to open them in a browser.
Both work without a server.

Or run a local server from this folder:

```bash
python3 -m http.server 8000
```

then open http://localhost:8000/. With this simple server, refreshing a deep
shop address such as `/store/c/men/` gives "not found". Browse there from the
shop instead; on Netlify every address works.

## Orders and enquiries

Nothing is charged on the site. The join form and the shop both open
WhatsApp with the message already written, and save a copy to Netlify
Forms. Look for the `join` and `shop-order` forms under the site's Forms tab.

## Deploy (Netlify)

Connect the repository and set **Base directory** to `wolvesmartialarts-new`.
There is no build command; the folder is published as it is.
