# Bhoga website

Home page plus Privacy and Terms pages, in plain HTML, CSS and JavaScript. No build step and nothing to install. Ordering links go to Toast; there is no backend.

## Run it

Opening `index.html` by double-clicking will not work, because browsers block `menu.json` and the scripts on `file://` pages. Start a small web server in this folder instead:

    python3 -m http.server 8000

Then open http://localhost:8000/

## Put it online

Connect this repository to a static host such as Netlify, Vercel or Cloudflare Pages, with these settings:

- Framework: none (Vercel calls it "Other")
- Build command: leave empty
- Publish / output folder: the top level of the repository

After that, every push to `main` updates the live site.

## Where things are

| File | What it holds |
|---|---|
| `menu.json` | Broadcast slides, categories, dishes, prices, veg / non-veg. Most edits happen here. |
| `hours.js` | Opening hours for the "Open now" line. The hours table is in `index.html`; change both. |
| `index.html` | Page structure, social links, address, phone, hours table, footer. |
| `privacy.html`, `terms.html` | Privacy Policy and Terms of Service. The footer is repeated on all three pages; change it in each. |
| `style.css` | Colours, type and layout. |
| `app.js` | Menu, filters and the broadcast window. |
| `photos/` | Dish photos. |

In `menu.json`, each dish has `diet`: `veg`, `nonveg`, or left out if unknown (then it shows only under All). A category with no dishes shows "Coming soon". Each dish's `toast` is the end of its Toast link. Without it, the card is not a link (the Bandiwala dishes, until they are on Toast). `was` is the crossed-out price.

A broadcast slide with an `offer` and a `price` is painted like a shop sign, with the price as a sticker. Remove both to make it a plain slide.

Fonts (Figtree, Young Serif, Shrikhand, Sacramento, Lobster Two) load from Google Fonts.
