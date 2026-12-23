# Imagery: finding, placing, and shipping photos

Photos may be searched for and used to illustrate or decorate a deck. Prefer images that carry information (the actual place, dish, product, site, team) over generic mood shots. Ask the user once whether to search for images, use only supplied images, or use none (see layout-catalog.md, "Asking the user").

## Where to look (in this order)

1. **The client's own material**: images supplied by the user, the client's official website, press kit, or social channels. Use them only for the client's own deck, and keep their credit line.
2. **Free-licence libraries**:
   - Unsplash (`https://unsplash.com/s/photos/<query>`) — Unsplash License: free commercial use, no permission needed; credit is appreciated, so we always credit. Do not use it to build a competing image library.
   - Pexels (`https://www.pexels.com/search/<query>/`) — Pexels License, similar terms; credit the photographer.
   - Pixabay — Pixabay Content License; avoid images with recognisable trademarks or people for commercial decks.
   - Wikimedia Commons (`https://commons.wikimedia.org`) and Openverse (`https://openverse.org`) — check each file's licence (CC0, CC BY, CC BY-SA). CC BY/BY-SA require author, licence, and link in the credit; BY-SA also requires the same licence for adaptations. Public-domain government works are fine with a source line.
   - Thai official sources (TAT image services, agency open data) — follow the stated terms; many require a source line and forbid commercial reuse.
3. **No suitable photo**: use the template's gradient placeholder, an icon, a chart, or the style's own SVG art. Do not use AI-generated images of real people, places, or products unless the user asks and the deck says so.

Never use: images from search-engine results whose licence you cannot see; stock photos with watermarks; photos of identifiable private people for advertising; logos or brand marks of other companies as decoration; images that suggest an endorsement that does not exist; official emblems (Garuda, royal or ministry seals) unless the user supplies their own authorised artwork.

### Searching from scripts

Unsplash's search pages block automated clients. The Openverse API searches Flickr, Wikimedia Commons, and other open collections with the licence and creator attached, and needs no key:

```bash
curl -s "https://api.openverse.org/v1/images/?q=chiang%20mai%20temple&license_type=commercial&size=large&page_size=20"
# fields: url, creator, license, license_version, foreign_landing_url, width, height; add &source=wikimedia for large originals
```

Wikimedia thumbnails exist only at standard widths: use `…/thumb/x/xy/<File>/1280px-<File>` or `1920px-` (other widths return 400). Openverse throttles bursts; wait and retry.

Prefer CC0, public domain, and CC BY; CC BY-SA needs the same credit plus the licence name. Credit as `ภาพ: <creator> / <source> (<LICENSE> <version>)`. For CC BY and CC BY-SA the credit is a link to the file's source page: `<a class="credit" href="https://commons.wikimedia.org/wiki/File:…" target="_blank" rel="noopener">ภาพ: … (CC BY 4.0)</a>` (Openverse gives this as `foreign_landing_url`). The link survives `optimize-deck.mjs`, which only rewrites image sources. When a credit must stay a `<figcaption>`, put the `<a>` inside it.

## Picking and placing

- One strong image beats four weak ones. Covers: horizontal, simple area for the copy (sky, wall, shadow), subject away from the copy column.
- Match the deck's world: warm film tones for heritage, crisp daylight for travel, dark moody for food at night, clean studio for product.
- Crop with `object-position` (for example `style="object-position:30% 50%"`) instead of editing the file.
- Text on photos: always behind a scrim. `.slide.s-cover` ships one; strengthen with `--scrim` when the photo is busy. QA measures contrast on the real pixels.
- Every image needs `alt` text that says what it shows ("ตลาดน้ำอัมพวายามเย็น"), or `alt=""` with `aria-hidden="true"` when purely decorative.
- Visible credit: `<figcaption class="credit">ภาพ: Name / Unsplash</figcaption>` on the figure, or a final "Image credits" line on the closing slide when captions would clutter a cover.

## URLs and size

- Unsplash CDN: `https://images.unsplash.com/photo-<id>?w=1600&q=70&auto=format&fit=crop` for full-bleed covers, `w=900` for figures, `w=500` for thumbnails and avatars.
- Pexels CDN: `https://images.pexels.com/photos/<id>/pexels-photo-<id>.jpeg?auto=compress&cs=tinysrgb&w=1600`.
- Verify every URL before use: `curl -sIL "<url>" | grep -i "^HTTP\|content-type"` must end in `200` and an `image/*` type.

## Maintaining the sample library

Keep the original HTTPS image URL in the style module. Check its content, file page, author, usage rights, attribution and permitted changes before downloading. Describe what is visible in `alt`, and put the creator, licence and a link to the file page or source in the credit. Do not assign a stock portrait to a fictional person. With ImageMagick installed, prepare a local copy from the reviewed file using exactly the URL in the module.

```bash
node scripts/prepare-sample-photo.mjs "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1600&h=900&q=72" ./verified-flight.jpg 1440
node scripts/rebuild-templates.mjs --only sky
```

Use 1440 px for a cover or 1000 px for a figure unless the actual crop needs more. Keep the resulting file under `assets/photos/` with its generated name. The builder matches the normalized URL hash and embeds WebP bytes. A missing photo fails validation. The HTML keeps its visible credit and can display the photo offline. Web fonts use system fallbacks offline.

## Shipping: make the deck portable and fast

Remote images break offline and slow the first slide. Before delivery, run the optimiser, which downloads each remote image, uses twice the largest required display width (including cover crops), retains up to 1600 px for zoomable thumbnails, respects the 1920 px default cap without upscaling, re-encodes it as WebP, and either inlines it (single portable file) or writes it next to the deck:

```bash
node scripts/optimize-deck.mjs <deck.html>                 # inline images as data URIs (default)
node scripts/optimize-deck.mjs <deck.html> --external      # write <deck>-assets/ next to the deck instead
node scripts/perf-deck.mjs <deck.html>                     # budget report; fix every FAIL
```

The normal delivery entry point is `finalize-deck.mjs`. The individual commands above help diagnose a failed step. Files over 6 MiB, individual inline images over 450 KiB and remaining remote image dependencies fail the performance check. Review warnings for files above 3 MiB, oversized figures and slow frames. Recheck a large figure in its lightbox and at tablet size before reducing its resolution.


The performance report groups repeated uses of an image by source and checks the largest visible placement, including the extra pixels needed to crop a wide photo to a tall frame. The `zoomRetained` list identifies smaller placements that keep a source up to 1600 px wide for a working lightbox. Check those images at full size. Images above that allowance still receive the normal size check. The optimizer preserves explicit HTML dimensions and fills missing dimensions from the encoded image. Keep the original output name and its sibling assets folder together when moving external decks.
