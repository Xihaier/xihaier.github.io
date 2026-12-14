# Personal Website

Source code for my personal academic website hosted with GitHub Pages.

Live site: <https://xihaier.github.io>

## Tech Stack

- Static HTML, CSS, and JavaScript
- GitHub Pages / Jekyll
- Shared responsive CSS for the homepage and publications page
- Bulma for project pages
- Locally bundled Bulma CSS; no external font, icon, or JavaScript dependencies

## Project Structure

```text
.
├── index.html              # Profile, research themes, and contact icons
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

- Edit `index.html` for profile, research themes, and contact icons.
- Edit `publications.html` for publication entries. Each entry carries `data-venue` and `data-publication-kind` metadata.
- `assets/css/site.css` and `assets/js/site.js` provide shared styling and mobile navigation.
- `assets/css/publications.css` and `assets/js/publications.js` provide the folder tabs and filtering: Selected includes ICML/NeurIPS/ICLR main-conference papers, Preprints is empty, and All shows every entry.
- `assets/js/paper-showcase.js` reads selected main-conference entries from `publications.html` for the homepage carousel, reusing their thumbnails and available Project Page/Paper/Code links. Update the publication entry to update its slide; SCENT currently has only a Paper link.
- The borderless showcase starts rotating on page load, advances every 3.5 seconds with a 450ms fade, and pauses on hover, keyboard focus, or hidden browser tabs. Its top-right navigation and play/pause controls are hidden. It respects reduced motion and keeps a static featured card without JavaScript or if loading fails.
- The legacy homepage `#publications` link redirects to `publications.html`.
- Add homepage images under `assets/img/`.
- Add or update project pages under `projects/`.

## Performance

- Publication/profile images use static WebP thumbnails up to 480px. The showcase fetches only its current and next thumbnail, then loads later slides as rotation advances.
- Project figures use lossless WebP where it reduces file size. Figures larger than 3000px are resized to a maximum of 2800px and encoded at high quality; smaller scientific figures retain their original pixels. Lightweight animated WebP preserves the older method illustrations.
- DINR's four large GIFs are H.264 MP4s with static posters. Videos download and play only near the viewport, pause when out of view or in a background tab, and offer manual controls for reduced-motion visitors.
- Off-screen images use native lazy loading and asynchronous decoding. The profile and existing project hero figures keep their high fetch priority.
- Icons are inline SVGs from Font Awesome Free 5.15.1 ([CC BY 4.0](https://fontawesome.com/license/free)); the full icon runtime and unused Adobe, jQuery, Bootstrap, Bulma carousel/slider libraries and font files have been removed. All remaining script files use `defer`.

Measured local resource body bytes before scrolling, with a fresh Chrome context at 1440 × 1000 and a 1.8-second observation window:

| Page | Before | After | Reduction |
| --- | ---: | ---: | ---: |
| Homepage | 5.54 MB | 0.12 MB | 97.8% |
| Publications | 9.18 MB | 0.17 MB | 98.1% |
| HiNOTE | 29.92 MB | 1.77 MB | 94.1% |
| DINR | 2.46 MB | 0.89 MB | 63.9% |

These are asset byte measurements, excluding the initial HTML document, rather than production load-time benchmarks. Baseline third-party requests were blocked; the optimized pages need no third-party assets. Desktop/mobile browser checks cover all 11 pages, publication filters, automatic rotation and hover pause, reduced motion, image/video loading, and local resource paths.

When adding figures, retain enough resolution for scientific labels, use small static thumbnails in publication entries, and set `loading="lazy"` on off-screen images. Avoid adding an icon library or an external font request for a few glyphs.
