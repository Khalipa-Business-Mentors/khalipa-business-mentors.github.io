# Khalipa Business Mentors

Static, responsive GitHub Pages website for Khalipa Business Mentors. The site uses semantic HTML, CSS and vanilla JavaScript; it has no build step or runtime dependencies.

## Updating content

- **Services and packages:** edit `services` and `packageGroups` in `assets/js/content.js`. Package names, inclusions, prices and payment terms are based on the 2026/27 Khalipa service schedule.
- **Client organisations:** the supplied assisted-organisations logo sheet is stored at `assets/clients/assisted-organisations.png` and configured in `clients` in `assets/js/content.js`. Individual logos can be added later by replacing or expanding this entry, but only where authorised for website use.
- **Articles:** add verified editions to `articles` in the same file with a title, category, publication date, summary and original publication URL. Article images are optional.
- **Development newsletter:** The Development Perspective is configured in `articles` with the Khalipa LinkedIn newsletter URL.
- **Social profiles:** Facebook and Instagram links are in the contact section and footer. TikTok points to a TikTok search for “Khalipa Business Mentors” until a direct profile URL is available.
- **Logo:** `assets/brand/khalipa-logo.png` is the supplied Khalipa logo embedded in the provided service document. Use this original file; do not alter its colours or proportions.
- **Founder portrait:** `assets/leadership/sbusiso-mlambo.jpg` is the supplied founder photograph used in the leadership section.
- **WhatsApp:** `whatsappPhone` in `assets/js/content.js` is the South African business number in international format without the leading `+` (`27645385355`). This direct chat link is separate from the WhatsApp Channel. Update it there if the verified business number changes.

The approved assisted-organisations logo sheet and founder photograph are included. Verified article assets were not included, so that section remains updateable and displays verified article links only.

The root `sitemap.xml`, `robots.txt`, canonical URL, social sharing metadata and Organization structured data support search indexing and link previews. Search engines control their crawl and indexing timelines; Search Console ownership verification and sitemap submission require account access.

## Local preview

Open `index.html` directly or run a static HTTP server from the repository root, for example:

```sh
python3 -m http.server 8000
```

The site is compatible with GitHub Pages and does not require a backend.
