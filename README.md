# TAMIL NADU MOBILES - Website

A premium, responsive, static website for **TAMIL NADU MOBILES**, Kallai Main Road, Sankarapuram, Kallakurichi District, Tamil Nadu.

Built with plain HTML5, CSS3 and vanilla JavaScript. No frameworks, no build step, no backend. It runs on GitHub Pages as-is.

> **Important - this is a demo build.** The products, prices, offers and specifications are *sample data*, and several business details (WhatsApp number, phone, hours, exact address, map) are *clearly marked placeholders*. Nothing has been confirmed with the shop owner yet. See the [pre-launch checklist](#pre-launch-checklist).

---

## Features

- Home, Products, Product Details, About and Contact pages with consistent header and footer
- Light and Dark mode with a toggle (choice saved in `localStorage`)
- Catalogue with search, brand filter, price range, sort (low/high), category chips, New arrivals, Clear filters and a no-results state
- Header search overlay (opens with the search icon or `Ctrl/Cmd + K`) searching name, brand and category
- Product page with gallery, specs, availability message, WhatsApp enquiry and related products
- WhatsApp integration: floating button, header button, per-product enquiry (product name included), contact form submission via WhatsApp
- Contact form with validation (name, Indian 10-digit mobile, message). It does **not** pretend to submit anywhere: it opens WhatsApp with the message ready.
- Accessible: skip link, keyboard focus styles, ARIA states, `prefers-reduced-motion` respected
- SEO basics: page titles, meta descriptions, Open Graph tags, semantic HTML, alt text, lazy loading, `sitemap.xml`, `robots.txt`
- All artwork is generated locally (SVG) - no hotlinked images, no external icon CDN (Lucide icons are bundled inline in `js/icons.js`). Only Google Fonts are loaded from the web.

## Project structure

```
TAMIL-NADU-MOBILES/
├── index.html            Home
├── products.html         Catalogue (search, filters, sort)
├── product-details.html  Product page (loaded with ?id=product-id)
├── about.html
├── contact.html
├── sitemap.xml / robots.txt
├── css/
│   ├── style.css         Design tokens (light + dark), components, sections
│   ├── responsive.css    Breakpoints (1100 / 900 / 640 / 380 px)
│   └── animations.css    Reveal, hero, hover and reduced-motion rules
├── js/
│   ├── config.js         *** Business details - edit this first ***
│   ├── products.js       *** Product data + catalogue/detail rendering ***
│   ├── search.js         Search engine + header search overlay
│   ├── icons.js          Inline Lucide icons
│   └── script.js         Header/footer, theme, menu, reveal, contact form
└── images/               hero/, products/, categories/, banners/, brands/, favicon.svg
```

Script order on every page: `config.js` -> `icons.js` -> `products.js` -> `search.js` -> `script.js`.

## Run locally

Just double-click `index.html`, or serve the folder (recommended):

```bash
cd TAMIL-NADU-MOBILES
python3 -m http.server 8000
# open http://localhost:8000
```

## Updating business details (`js/config.js`)

| Setting | What to do |
|---|---|
| `whatsappNumber` | Digits only, with country code, e.g. `"919876543210"`. **Until this is filled, WhatsApp buttons open a ready-made message but do not reach the shop.** |
| `phone` | Display number, e.g. `"+91 98765 43210"`. Empty = placeholder shown. |
| `address` | Confirm exact address and add the PIN code. |
| `mapsUrl` / `mapsEmbedUrl` | `mapsUrl` is a generic Google Maps *search* for the area - replace with the shop's real share link. Paste the embed `src` into `mapsEmbedUrl` to show a live map on the Contact page. |
| `hours` + `hoursConfirmed` | Enter real hours and set `hoursConfirmed: true` to hide the placeholder note. |
| `social` | Add only verified profile URLs; empty ones stay hidden. |
| `announcement`, `promo` | Edit the top bar and the home page promo banner text/button. |
| `reviews` | Add **real, verified** testimonials only: `{ name, text, source }`. Empty = a friendly "coming soon" card. |
| `demoCatalogue` | Set to `false` once real stock/prices are in, to remove the "Demo" notices. |

## Managing products (`js/products.js`)

Each product is one `P(...)` entry:

```js
P("galaxy-s24", "Samsung", "Samsung Galaxy S24", ["smartphones", "premium"], 64999,
  { isNew: true, featured: true, offer: "Sample offer", back: true, tags: ["galaxy"] },
  [["Display", "..."], ["Camera", "..."]],
  "Short description.")
```

- **id** must match the image file name `images/products/<id>.svg` (add `<id>-back.svg` and `back: true` for a 2nd gallery image). You can also use `.jpg/.webp` - just change the path in the `P()` helper or add an `images` array.
- **price** is in rupees. After the owner confirms it, set `priceVerified: true` on that product so the "Demo price" label disappears.
- **availability** is `null` by default (shows "Availability not confirmed - ask on WhatsApp"). Set `"in-stock"` or `"out-of-stock"` **only** when confirmed.
- **offer**: badge text, or `""` for none. **featured**: shows on the home page. **isNew**: powers the New arrivals filter.
- **categories**: any of `smartphones, premium, budget, accessories, smartwatches, audio`.

To use real photos, put optimised images (about 800x800, WebP/JPG, with permission or your own photography) in `images/products/` and point the product to them.

## Deploy to GitHub Pages

1. Create a GitHub account and a new **public** repository, e.g. `TAMIL-NADU-MOBILES`.
2. Upload the contents of this folder (so `index.html` is at the repository root), either:
   - drag-and-drop in the GitHub web UI ("Add file" -> "Upload files"), or
   - with git:
     ```bash
     cd TAMIL-NADU-MOBILES
     git init
     git add .
     git commit -m "Initial website"
     git branch -M main
     git remote add origin https://github.com/<your-username>/TAMIL-NADU-MOBILES.git
     git push -u origin main
     ```
3. In the repository go to **Settings -> Pages**. Under **Build and deployment** choose **Deploy from a branch**, branch **main**, folder **/ (root)**, then **Save**.
4. After a minute the site is live at `https://<your-username>.github.io/TAMIL-NADU-MOBILES/`.
5. Replace `YOUR-USERNAME` in `sitemap.xml` and `robots.txt` with your real address (or custom domain).
6. *(Optional)* Custom domain: Settings -> Pages -> Custom domain, then add the DNS records GitHub shows.

All links are relative, so the site works from a sub-path like `/TAMIL-NADU-MOBILES/` and from a custom domain. GitHub Pages also serves `/products` for `products.html`.

**Note on sharing previews:** `og:image` uses a relative path. After deploying, change the `og:image` meta values to the full URL (e.g. `https://<your-username>.github.io/TAMIL-NADU-MOBILES/images/banners/og-image.png`) so WhatsApp/Facebook previews show the image.

## Pre-launch checklist

- [ ] Verified WhatsApp number in `config.js`
- [ ] Verified phone number, exact address and PIN code
- [ ] Real opening hours (`hoursConfirmed: true`)
- [ ] Shop's real Google Maps link and embed
- [ ] Real products, confirmed prices and availability (then `demoCatalogue: false`)
- [ ] Real product photos (optional but recommended)
- [ ] Verified social links, if any
- [ ] Real customer testimonials supplied by the owner, if any
- [ ] Full-URL `og:image` and updated `sitemap.xml` / `robots.txt`
- [ ] Owner approves all wording (no warranty, exchange, EMI or delivery claims have been made - add them only if true)

## What this site deliberately does NOT do

- No online ordering, cart or payment
- No invented reviews, ratings, history, warranties, awards or offers
- No fabricated phone number - placeholders are labelled
- The contact form is not stored anywhere; it hands the message to WhatsApp

## Credits

Icons: [Lucide](https://lucide.dev) (ISC licence). Fonts: Sora and Inter via Google Fonts (SIL Open Font Licence). Phone and accessory artwork is original, generic SVG illustration - it does not use any brand's logos or official product photos.
