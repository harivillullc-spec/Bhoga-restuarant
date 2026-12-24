# Bhoga website

One-page site in plain HTML, CSS and JavaScript. No build step and nothing to install. Ordering links go to Toast; there is no backend.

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
| `index.html` | Page structure, address, phone, hours table. |
| `style.css` | Colours, type and layout. |
| `app.js` | Menu, filters and the broadcast window. |
| `photos/` | Dish photos. |

In `menu.json`, each dish has `diet`: `veg`, `nonveg`, or left out if unknown (then it shows only under All). A category with no dishes shows "Coming soon". Each dish's `toast` is the end of its Toast link.

Fonts (Figtree, Young Serif) load from Google Fonts.

## To settle before launch

- **Photos** are free stock stand-ins, not Bhoga's food (see `photos/SOURCES.md`). Replace them under the same file names.
- **Launch offer**: the launch date, and whether $9.99 ends that day.
- **Starters** has no dishes yet.
- **Bhoga Special Keema** is marked veg because Toast lists it there. Confirm with the kitchen.
- **Biryani rice**: veg or not is unconfirmed.
- **Toast ordering** was switched off when last checked. Confirm it is on.
