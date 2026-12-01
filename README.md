# India Battery Works — Website

A responsive multi-page website for **India Battery Works**, a battery and power-solutions dealer in Salem, Tamil Nadu. Built as static HTML/CSS/JS — no build step or dependencies required to publish.

## Client details currently used

- **Business:** India Battery Works (short mark: IBW)
- **Address:** 569, Meyyanur Main Rd, Opposite Gokulam Hospital, Meyyanur, Salem, Tamil Nadu 636004
- **Phone:** +91 95007 21007
- **Email:** info@apexpowerhouse.com *(placeholder — replace with real email)*
- **Established:** 1948 / "75+ years" — founded by Mr. A. Mohamed Sheriff; one of South India's first battery dealers; exclusive Exide battery partner for Salem district; second generation: Mohammed Arshat and Mohammed Talha
- **Service areas:** Salem, Meyyanur, Rasipuram, Edappadi, Sankari, Vazhapadi, Attur, Tharamangalam, Dharmapuri, Namakkal, Erode, All Over Tamil Nadu

## Pages

| File | Purpose |
| --- | --- |
| `index.html` | Home — hero, categories, about preview, why us, brands, services, testimonials, areas |
| `about.html` | About / story / milestones / values |
| `products.html` | Filterable product catalogue + buying-guide FAQ |
| `services.html` | Services and service process |
| `brands.html` | Brands dealt with |
| `gallery.html` | Image gallery with lightbox |
| `contact.html` | Contact info, map, enquiry form, FAQ |

## Files

- `assets/css/style.css` — design system (Exide Red + White: primary red `#EC1C24` sampled from the Exide logo, deep red `#A50E16`, light Exide-red highlight `#F79BA0`, white surfaces), Barlow Condensed display headings / IBM Plex Sans body / IBM Plex Mono numerals with high-contrast on-red text colours, responsive breakpoints at 1100/992/768/560px
- `assets/js/main.js` — mobile nav, scroll reveal, counters, product filters, accordion, lightbox, form validation
- `assets/img/` — brand logos plus representative Unsplash photos stored locally (no external image dependencies). See `assets/img/SOURCES.md` for the full source mapping and licensing note. Original SVG illustrations remain as fallbacks.
- `tools/generate-pages.js` — regenerates the 6 inner pages from `index.html`'s shared header/footer
- `tools/download-unsplash-images.js` — re-downloads the free Unsplash photos used across the site
- `tools/serve.js` — tiny local preview server

## Local preview

```powershell
node tools/serve.js 8080
# open http://127.0.0.1:8080
```

## Editing content

- **Header, footer, contact details:** edit `index.html`, then run `node tools/generate-pages.js` to push those changes to all inner pages.
- **Inner page content:** edit the page body strings inside `tools/generate-pages.js`, then regenerate.
- **Colours / spacing:** change the CSS variables at the top of `assets/css/style.css`.
- **WhatsApp / phone links:** search for `wa.me` and `tel:` and replace the placeholder numbers.
- **Enquiry form:** currently validates and shows a success message only. To receive submissions, connect it to a backend, Formspree, or a mail service.

> Note: product listings, testimonials, service-area counts and brand-name tiles are representative content. The About story is based on client-provided history. Product, hero and gallery photos are representative images from Unsplash (free Unsplash License), stored locally; brand logos are unchanged. See `assets/img/SOURCES.md` for the full mapping.
