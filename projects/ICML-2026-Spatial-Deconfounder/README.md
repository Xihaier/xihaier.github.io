# Spatial Deconfounder project page

Static page for **Spatial Deconfounder: Interference-Aware Deconfounding for Spatial Causal Inference**, based on the supplied 30-page manuscript (arXiv:2510.08762v2, 27 June 2026; ICML 2026 in the manuscript).

## Preview

From the website repository root:

```sh
python3 -m http.server 8000
```

Open <http://localhost:8000/projects/ICML-2026-Spatial-Deconfounder/>. No build step or package installation is needed. `index.html` uses the site's shared Bulma and project-page CSS with inline SVG icons; `style.css` follows the existing DINR page's palette, navigation, typography, panels, and mobile breakpoints. `../../assets/js/copy-citation.js` handles citation copying and offers text selection when the clipboard is unavailable.

## Included content

- Paper title, authors, affiliations, and venue from the manuscript.
- The Paper button and full-comparison link point to the hosted arXiv PDF, version 2. No manuscript PDF is stored in the website repository.
- Code and arXiv URLs taken from the manuscript's actual link annotations.
- Abstract, two-stage method, direct/spillover effect explanations, selected benchmark rows, reconstructed latent maps, Arctic case study, assumptions, stress tests, and BibTeX.
- Local figures and a 1200 x 630 social sharing image; full-size figure links.
- Result tables transcribed from Tables 1 and 2 on page 8. The tables explicitly identify the selected environment and confounder, preserve 95% confidence intervals over 10 runs, and link to the full comparisons. They do not claim uniform superiority or label all real-data-derived benchmarks as fully observational causal validation.

The homepage publication entry links to this project page, Paper, Code, Slides, and Poster, using the existing publication-row format and thumbnail. The other project pages are unchanged.

## Figure and asset checklist

All required images have already been extracted from the supplied PDF. There are no empty image slots or invented result plots.

| File in `imgs/` | Paper source | Use | Status |
| --- | --- | --- | --- |
| `architecture.webp` | Figure 3, page 4 | Main teaser: C-VAE, substitute confounder, outcome module, effect estimation | Included |
| `problem.webp` | Figure 1, page 1 | Spatial grid and causal graph | Included |
| `spatial-fields.webp` | Figure 2, page 3 | Humidity, PM2.5, and mortality maps | Included |
| `latent-recovery.webp` | Figure 4, page 25 | True humidity versus latent PC1 and PC2 | Included |
| `sensitivity-spatial-direct.webp` | Figure 5, page 30 | C-VAE-SPATIAL+ direct-effect sensitivity | Included, expandable section |
| `sensitivity-spatial-spillover.webp` | Figure 6, page 30 | C-VAE-SPATIAL+ spillover sensitivity | Included, expandable section |
| `sensitivity-unet-direct.webp` | Figure 7, page 30 | C-VAE-UNET direct-effect sensitivity | Included, expandable section |
| `sensitivity-unet-spillover.webp` | Figure 8, page 30 | C-VAE-UNET spillover sensitivity | Included, expandable section |
| `social-preview.webp` | Title and Figure 3 | Open Graph / Twitter banner | Included, 1200 x 630 |

`asset-sources.json` records each extracted image's page, crop in PDF points, and pixel dimensions. Figures are rendered at four pixels per PDF point (288 dpi), preserving the original maps and color bars. Figure 2 excludes the embedded subcaption row; its left-to-right panel descriptions are integrated into the HTML caption. Other figures retain their panel labels.

### Optional improvements to supply

1. **Original vector exports of Figures 1 and 3** (SVG, or standalone PDF for conversion): these contain small diagram labels. Prefer an approximately 2000-pixel-wide or vector architecture figure with embedded fonts.
2. **Original Figure 2 and Figure 4 map exports** (SVG or PNG, ideally at least 2000 pixels wide): retain all three panels, color bars, and the original normalization/color limits. For Figure 2, keep panel descriptions in the main HTML caption instead of embedding subcaptions in the image.
3. **Original Figures 5-8** (SVG or PNG, approximately 1200 pixels wide each): these are optional supporting plots; preserve legends, axes, confidence intervals, and panel ordering.
4. **Machine-readable Tables 1 and 2** (CSV with environment, masked confounder, data radius, model radius, method, DIR/SPILL means and interval bounds): useful for extending the selected comparisons without manual transcription. The current HTML tables are already complete for their stated selections.
5. **Canonical proceedings citation/DOI and any author homepage links** you prefer. The current citation uses only bibliographic information printed in the supplied manuscript, and the current Code/arXiv links are the ones embedded in that PDF.

No new figure, animation, logo, or result asset is required to preview or publish this version. Replacing an existing WebP at the same path updates the displayed figure; update its `width` and `height` attributes and `asset-sources.json` if the dimensions or provenance change.

## Publication

Intended URL: <https://xihaier.github.io/projects/ICML-2026-Spatial-Deconfounder/>.

The page is served from this repository's GitHub Pages site. Commit and push source changes through the existing repository workflow.


## ICML slides and poster update

Header resource buttons now include the official [Slides](https://icml.cc/media/icml-2026/Slides/62870.pdf) and [Poster](https://icml.cc/media/PosterPDFs/ICML%202026/62870.png?t=1781562581.4029775), alongside Paper, Code, and arXiv. Links open in a new tab with `rel="noopener"`.

The presentation materials inform the following refinements:

- Slides 4-6 and the poster's key-insight/method panels: highlight neighborhood exposures as multiple views of shared hidden structure, then describe C-VAE reconstruction and outcome adjustment.
- Slides 5-7 and the poster's method/identification panels: native MathML equations show the posterior mean, outcome predictor, and direct/spillover potential-outcome contrasts. They need no remote math library. Supporting text and accessible labels explain the notation.
- Slide 9 and the poster's first result table: the selected local-confounding comparison now uses **population density**, matching the poster. All selected rows and predictive p-values were checked against the original manuscript and slides.
- Slide 10 and the second poster table: retain the sulfate/organic-carbon setting and add predictive p-values. The page distinguishes direct-effect improvements from cases where another method has lower spillover bias.
- Slide 11 and the poster's recovery panel: describe PC2 as partially recovering broad humidity structure, without claiming exact recovery.
- The page omits the equal-contribution/correspondence footnote and author asterisks at the author's request; numbered affiliation markers remain.

The full manuscript abstract remains available in a disclosure below a concise narrative summary. The manuscript's complete identification conditions remain in the scope section.


## Closing verse

The closing verse is Psalm 104:24, in Chinese Union Version and King James Version wording. It expresses wonder at the Lord's works and is distinct from the three existing pages: MMGN uses James 1:5, HiNOTE uses Proverbs 9:10, and DINR uses James 3:17.

Wording checked against [YouVersion (Chinese)](https://www.bible.com/zh-CN/bible/compare/PSA.104.24) and [Bible Gateway (KJV)](https://www.biblegateway.com/passage/?search=Psalm+104%3A24&version=KJV).


## Manuscript cleanup and homepage integration

The uploaded root-level manuscript and the bundled project copy were removed from the workspace. The project Paper button links to <https://arxiv.org/pdf/2510.08762v2>, and the complete-comparisons link opens page 8 of that version. Figure assets and their extraction provenance remain available without retaining a local manuscript copy.

The existing Spatial Deconfounder entry on the homepage was updated in place with all five resources, preserving its author, venue, thumbnail, and publication-list layout.
