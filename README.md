# Personal Website

Source code for my personal academic website hosted with GitHub Pages.

Live site: <https://xihaier.github.io>

## Tech Stack

- Static HTML, CSS, and JavaScript
- GitHub Pages / Jekyll
- Shared responsive CSS for the homepage and publications page
- Bulma for project pages
- Locally bundled vendor assets for existing project pages

## Project Structure

```text
.
├── index.html              # Profile, research themes, and contact icons
├── publications.html       # Complete publication list and filter tabs
├── _config.yml             # GitHub Pages / Jekyll config
├── assets/
│   ├── css/                # Shared styles and vendor CSS
│   ├── js/                 # Shared scripts and vendor JS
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

