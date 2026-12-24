# Personal Website

Source for [xihaier.github.io](https://xihaier.github.io), a static academic website built with HTML, CSS, and JavaScript. No package installation or build step is required.

## Local preview

```bash
python3 -m http.server 8000
```

Open <http://localhost:8000>.

## Structure

```text
index.html                  Profile, bio, and research-direction cards
research.html               Acknowledgments, interests, and application gallery
publications.html           Publication entries and Selected / Preprints / All tabs
.nojekyll                   Publish the static files directly on GitHub Pages
assets/
  css/                      Shared styles and bundled Bulma
  fonts/inter/              Self-hosted Inter variable font and license
  images/                   Research-direction SVGs
  img/                      Profile and publication thumbnails
  js/                       Shared navigation, filters, citation, and animation code
  media/                    Optimized scientific application previews
projects/                   Individual project pages and their figures
THIRD_PARTY_NOTICES.md       Template, stylesheet, icon, and font attribution
```

## Updating content

- Edit `index.html` for the profile, bio, social links, and research-direction cards.
- Edit `research.html` for acknowledgments and research interests. The homepage cards link directly to its `scalable-learning`, `reliable-intelligence`, and `scientific-modeling` bullet IDs.
- The Research gallery uses source GIFs 1, 3, and 5 as optimized MP4 loops with WebP posters under `assets/media/scientific-applications/`. Original uploads are kept outside the site repository. Blank outer margins are trimmed; playback controls appear on hover, touch, and keyboard focus. The gallery remains one horizontally scrollable row on narrow screens.
- Edit `publications.html` for publication entries. `data-venue` and `data-publication-kind` control filtering: Selected includes ICML, NeurIPS, and ICLR main-conference papers; Preprints is empty; All shows every entry.
- Project pages use shared Bulma and `assets/css/project-page.css`, with project-specific `style.css` files where needed. Figure provenance is recorded in each applicable `asset-sources.json`; keep its `file` paths aligned with the actual assets.
- Citation buttons use `data-copy-target` to identify the citation element and load `assets/js/copy-citation.js`. The shared script copies with the Clipboard API, falls back to selection-based copying, and updates `#copy-status` when present.
- Shared animation behavior lives in `assets/js/figure-animations.js`. Off-screen and background-tab videos pause, reduced-motion visitors get manual playback, and fallback captions link to full-size application previews.

## Loading and deployment

Inter is served locally as WOFF2, preloaded on the three main pages, and uses `font-display: swap`. Images use appropriately sized WebP assets and lazy loading where off screen. Scripts are deferred; no runtime CDN dependencies are required.

All pages are static HTML with explicit asset paths. [GitHub Pages supports bypassing Jekyll with `.nojekyll`](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site#static-site-generators), so the unused theme configuration has been removed. Existing project URLs and the legacy homepage `#publications` redirect are preserved.

See [third-party notices](THIRD_PARTY_NOTICES.md) before redistributing template, stylesheet, icon, or font assets.
