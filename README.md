# India Battery Works — Website

A clean, responsive multi-page website for **India Battery Works**, a battery and power-solutions dealer in Salem, Tamil Nadu. Built as static HTML/CSS/JS with no build step or dependencies required to publish.

## Design

- **Direction:** clean corporate — white and off-white surfaces, generous whitespace, near-black text, Exide red used sparingly as an accent.
- **Typeface:** DM Sans (Google Fonts) with system fallbacks.
- **Palette:** red `#e01a22`, deep red `#b5121a`, ink `#1f1f1f`, muted `#666666`, light surface `#f7f7f7`.
- **Layout:** restrained borders, simple cards, minimal shadows, clear typographic hierarchy.
- **Breakpoints:** 1220px (mobile navigation), 1100px, 700px, 480px.

## Pages

| File | Purpose |
| --- | --- |
| `index.html` | Home — hero, trust strip, stats, product categories, about preview, why choose us, brands, service areas, CTA |
| `about.html` | Story, values, milestones |
| `products.html` | Filterable product catalogue |
| `services.html` | Services and service process |
| `brands.html` | Brands dealt with and why authorised matters |
| `gallery.html` | Photo gallery with lightbox |
| `contact.html` | Contact details, map and WhatsApp enquiry form |

## Client details currently used

- **Business:** India Battery Works (short mark: IBW)
- **Address:** 569, Meyyanur Main Rd, Opposite Gokulam Hospital, Meyyanur, Salem, Tamil Nadu 636004
- **Phone / WhatsApp:** +91 95007 21007
- **Email:** info@apexpowerhouse.com *(placeholder — replace with real email)*
- **Established:** 1948 — founded by Mr. A. Mohamed Sheriff; exclusive Exide battery partner for Salem district; next generation: Mohammed Arshat and Mohammed Talha
- **Service areas:** Salem, Shevapet, Fairlands, Ammapet, Hasthampatti, Suramangalam, Kondalampatti, Seelanaickenpatti, Omalur, Attur, Mettur, Sankagiri

## Files

- `assets/css/style.css` — design system and responsive styles.
- `assets/js/main.js` — mobile nav, scroll reveal, counters, product filters, lightbox, form validation and WhatsApp handoff.
- `assets/img/` — brand logos and red photo placeholders. See `assets/img/PLACEHOLDERS.md` for every photo slot.
- `tools/generate-pages.js` — regenerates the 6 inner pages from `index.html`'s shared header/footer.
- `tools/generate-placeholders.ps1` — regenerates the red photo placeholders.
- `tools/prepare-public-html.js` — builds the deploy folder `public_html/` with only referenced files.
- `tools/verify-public-html.js` — checks that every local asset in the deploy folder resolves.
- `tools/verify-source-images.js` — checks image references in the source pages.
- `tools/serve.js` — tiny local preview server.

## Local preview

```powershell
node tools/serve.js 8080
# open http://localhost:8080
```

## Editing content

- **Header, footer, contact details:** edit `index.html`, then run `node tools/generate-pages.js` to update all inner pages.
- **Inner page content:** edit the page body strings inside `tools/generate-pages.js`, then regenerate.
- **Colours / spacing / type:** change the CSS variables and rules at the top of `assets/css/style.css`.
- **Phone / WhatsApp links:** search for `wa.me` and `tel:` and replace the number if it changes.
- **Photos:** replace any file listed in `assets/img/PLACEHOLDERS.md` with a photo using the same filename and `.jpg` extension. No HTML edits are needed.

## Enquiry form

The contact form validates the fields locally, then opens WhatsApp with the enquiry details prefilled so the message can be sent directly to the business. There is no backend and no data is stored by the website.

## Publishing

```powershell
node tools/generate-pages.js
node tools/prepare-public-html.js
node tools/verify-public-html.js
```

Upload the contents of `public_html/` to the web host, or zip that folder and upload the archive. The GitHub repository is `DigitalMavens-slm/india-battery-works`.

> Product names, brand listings and service-area content are representative. Brand logos are the property of their respective owners.
