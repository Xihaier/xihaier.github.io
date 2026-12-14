# ACES project page

Project page for **Efficient Neural Field Learning via Adaptive Coverage and Focused Sampling**, NeurIPS 2026.

## Preview

From the website repository root:

```sh
python3 -m http.server 8000
```

Open <http://localhost:8000/projects/NeurIPS-2026-ACES/>.

The page uses the site's shared Bulma and project-page styles, local Font Awesome SVG icons, a page stylesheet, and the established BibTeX copy behavior. The layout follows the newer DINR and Spatial Deconfounder pages: centered paper header, resource buttons, alternating white/pale sections, scientific figures, results, and a bilingual closing verse. Native MathML renders the method and proxy equations without a remote math dependency.

## Resources and source material

- [Paper (arXiv PDF)](https://arxiv.org/pdf/2610.02410)
- [Poster](https://neurips.cc/media/PosterPDFs/NeurIPS%202026/151578.png?t=1795625732.9556031)
- [Code](https://github.com/guangzhao27/ACES-Adaptive-Coverage-aware-Efficient-Sampling)

Content was checked against the supplied 28-page `ACES_paper.pdf` and one-page `ACES_poster.pdf`. The page links to the hosted resources and does not duplicate either PDF inside this folder. The original temporary PDFs were removed from the repository root after confirming that no webpage links depend on them; the extracted figures and provenance manifest are retained.

The bibliography uses the supplied paper's title, author order, venue, and year; no unverified page numbers or proceedings volume were added. All seven authors share the Brookhaven affiliation. The header omits correspondence and author footnotes, following the current project-page convention.

## Scientific content checks

- The method separates adaptive region partitioning, region sample allocation, and residual-aware region weighting. The practical partition score and sample allocation use residual standard deviation as an approximation to gradient statistics.
- The normalized weighting formula is Equation 20. Its exponent controls regional emphasis, and alpha = 0 recovers unbiased weighting.
- The progress proxy removes the full-gradient norm factor common to estimators at a fixed checkpoint. The theorem concerns local one-step behavior under smoothness and regional alignment–variance conditions. The practical residual weights are motivated by this analysis and empirically checked; they are not presented as a universal optimal estimator.
- The four headline error reductions are rounded values reported in the poster at its 5K checkpoint: 26%, 23%, 21%, and 3%. The page labels this source explicitly.
- The joint space-time table is transcribed from Table 1, page 9, at the 5,000-epoch column, preserving mean ± standard deviation over three random seeds. The exact reductions relative to uniform are 21.4% and 3.3%.
- The “3D” datasets use `(x, y, t)`, with 64 consecutive frames; the third coordinate is time.
- The FFN numbers are from Table 2 and Appendix G, page 19. Runtime overhead is from Table 3 and Appendix I, page 20.
- The poster's gradient-cloud illustration is explicitly labeled illustrative; its numbers are not used as measured experimental results.

## Figure and asset checklist

All required figures are already extracted and included. `asset-sources.json` records source document, figure label, page, PDF crop rectangle, scale, and pixel dimensions.

| Asset | Source | Purpose | Status |
| --- | --- | --- | --- |
| `imgs/sampling-comparison.webp` | Paper Figure 1, page 2 | Main teaser: ground truth, loss, uniform, pointwise, ACES | Included |
| `imgs/aces-overview.webp` | Paper Figure 2, page 4 | Adaptive partitioning and region weighting | Included |
| `imgs/training-efficiency.webp` | Paper Figure 3, page 9 | Iteration and wall-clock convergence | Included |
| `imgs/component-ablation.webp` | Paper Figure 4, page 10 | Contributions of partitioning and weighting | Included |
| `imgs/optimization-proxy.webp` | Paper Figure 5, page 10 | Empirical proxy comparisons at shared checkpoints | Included |
| `imgs/bias-variance-illustration.webp` | Poster, central panel | Illustrative alignment–variance tradeoff | Included |
| `imgs/social-preview.webp` | Title and paper Figure 1 | Social preview, 1200 × 630 | Included |

### Optional assets to improve or extend the page

No additional results or images are required to finish this version. Optional improvements:

1. **Original vector exports of Figures 1 and 2** (SVG or standalone PDF), especially if editing panel labels or scaling diagrams for print.
2. **Original plotting exports for Figures 3–5** (SVG or high-resolution PNG), or CSV logs with method, dataset, seed, iteration, elapsed seconds, and relative MSE for future interactive plots.
3. **An animation of partition evolution and sample placement** on NS2D or PoolBoiling2D (MP4/WebM), if a training demonstration is desired. The page currently uses the supplied static figures.
4. **Matched prediction/error maps** for a qualitative reconstruction gallery, if the authors want to add one. This page does not synthesize unreported predictions.

## Closing verse

Psalm 111:2 is distinct from James 1:5 (MMGN), Proverbs 9:10 (HiNOTE), James 3:17 (DINR), and Psalm 104:24 (Spatial Deconfounder). It connects wonder at the Lord's works with their careful study. English uses the [King James Version](https://www.biblegateway.com/passage/?search=Psalm+111%3A2&version=KJV); Chinese uses traditional Union Version wording in simplified characters.

## Integration scope

Intended URL: <https://xihaier.github.io/projects/NeurIPS-2026-ACES/>.

The homepage publication list includes ACES immediately above Spatial Deconfounder, with author order, NeurIPS 2026 venue, the existing method figure as a thumbnail, and Project Page, Paper, Poster, and Code links. The folder is also listed in the root README. Source changes are committed and pushed through the existing website repository workflow.


## Paper-link verification

The originally supplied OpenReview PDF endpoint for `ZYSGaMwCnb` returned HTTP 403 with a browser-verification challenge during verification. The Paper button now uses <https://arxiv.org/pdf/2610.02410>, which returned HTTP 200 with `application/pdf`; the downloaded document's title and seven authors match ACES. The public arXiv PDF has 22 pages, so the full training-checkpoint comparison link targets its Table 1 on page 11. The supplied local manuscript has 28 pages and remains the extraction source recorded above. The BibTeX URL points to the public arXiv abstract record.
