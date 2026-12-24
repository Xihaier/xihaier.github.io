# Personal Website

Source code for my personal academic website hosted with GitHub Pages.

Live site: <https://xihaier.github.io>

## Tech Stack

- Static HTML, CSS, and JavaScript
- GitHub Pages / Jekyll
- Shared responsive CSS for the homepage and publications page
- Bulma for project pages
- Locally bundled Bulma CSS; no external font, icon, or JavaScript dependencies
- Self-hosted Inter variable font for the homepage, Research, and Publications pages (`assets/fonts/inter/`), preloaded with `font-display: swap`

## Project Structure

```text
.
├── index.html              # Profile, research themes, and contact icons
├── research.html           # Research acknowledgments and interests
├── publications.html       # Complete publication list and filter tabs
├── _config.yml             # GitHub Pages / Jekyll config
├── assets/
│   ├── css/                # Shared styles and vendor CSS
│   ├── js/                 # Deferred shared browser scripts
│   └── img/                # Homepage and publication images
└── projects/               # Individual project pages
    ├── CVPR-2026-DINR/
    ├── ICLR-2026-FM4NPP/
    ├── ICLR-2026-OmniField/
    ├── ICML-2026-Spatial-Deconfounder/
    ├── NeurIPS-2026-ACES/
    ├── NeurIPS-2025-GST-UNet/
    ├── NeurIPS-2025-STACI/
    ├── ICLR-2024-MMGN/
    └── ICML-2024-HiNOTE/
```

## Local Development

This site has no package manager dependencies or build step.

Install dependencies:

```bash
# Nothing to install
```

Run a local development server:

```bash
python3 -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

## Updating Content

- Edit `index.html` for profile, research direction cards, and contact icons.
- Edit `research.html` for acknowledgments and research interests. Homepage cards link directly to its `scalable-learning`, `reliable-intelligence`, and `scientific-modeling` bullet anchors.
- The Research page’s scientific application gallery uses GIFs 1, 3, and 5 as optimized MP4 loops with WebP posters in `assets/media/scientific-applications/`. Blank outer margins are trimmed without cutting into the content. Playback starts near the viewport and respects reduced motion; native controls appear on hover, touch, or keyboard focus, and caption links provide full-size viewing. The gallery stays in one row, with horizontal scrolling on narrow screens.
- Edit `publications.html` for publication entries. Each entry carries `data-venue` and `data-publication-kind` metadata.
- `assets/css/site.css` and `assets/js/site.js` provide shared styling and mobile navigation.
- `assets/css/publications.css` and `assets/js/publications.js` provide the folder tabs and filtering: Selected includes ICML/NeurIPS/ICLR main-conference papers, Preprints is empty, and All shows every entry.
- The legacy homepage `#publications` link redirects to `publications.html`.
- Add homepage images under `assets/img/`.
- Add or update project pages under `projects/`.

## Performance

- Publication/profile images use static WebP thumbnails up to 480px.
- Project figures use lossless WebP where it reduces file size. Figures larger than 3000px are resized to a maximum of 2800px and encoded at high quality; smaller scientific figures retain their original pixels. Lightweight animated WebP preserves the older method illustrations.
- DINR's four large GIFs are H.264 MP4s with static posters. Videos download and play only near the viewport, pause when out of view or in a background tab, and offer manual controls for reduced-motion visitors.
- Off-screen images use native lazy loading and asynchronous decoding. The profile and existing project hero figures keep their high fetch priority.
- Icons are inline SVGs from Font Awesome Free 5.15.1 ([CC BY 4.0](https://fontawesome.com/license/free)); the full icon runtime and unused Adobe, jQuery, Bootstrap, Bulma carousel/slider libraries and font files have been removed. All remaining script files use `defer`.

Measurements recorded before adding Inter: local resource body bytes before scrolling, with a fresh Chrome context at 1440 × 1000 and a 1.8-second observation window:

| Page | Before | After | Reduction |
| --- | ---: | ---: | ---: |
| Homepage | 5.54 MB | 0.12 MB | 97.8% |
| Publications | 9.18 MB | 0.17 MB | 98.1% |
| HiNOTE | 29.92 MB | 1.77 MB | 94.1% |
| DINR | 2.46 MB | 0.89 MB | 63.9% |

These are asset byte measurements, excluding the initial HTML document, rather than production load-time benchmarks. Baseline third-party requests were blocked; the optimized pages need no third-party assets. Desktop/mobile browser checks cover all 11 pages, publication filters, reduced motion, image/video loading, and local resource paths.

When adding figures, retain enough resolution for scientific labels, use small static thumbnails in publication entries, and set `loading="lazy"` on off-screen images. Avoid adding an icon library or an external font request for a few glyphs.
