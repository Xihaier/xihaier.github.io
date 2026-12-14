# GST-UNet project page

Project page for **GST-UNet: A Neural Framework for Spatiotemporal Causal Inference with Time-Varying Confounding**, NeurIPS 2025.

## Preview

Serve the website repository root with `python3 -m http.server 8000`, then open <http://localhost:8000/projects/NeurIPS-2025-GST-UNet/>.

The page follows the current FM4NPP, ACES, and Spatial Deconfounder conventions: shared Bulma/project CSS, centered author header, resource buttons, section navigation, alternating section backgrounds, full-size figure links, responsive tables, native MathML, copyable BibTeX, and a bilingual closing verse.

## Sources and links

Reviewed the complete main text and relevant appendices of the supplied 28-page paper and the supplied 10-page slides. The final conference paper is the authority for numerical values.

All four resource URLs were verified successfully:

- [Paper](https://proceedings.neurips.cc/paper_files/paper/2025/file/18f538a79b111460eb1feb129bf8531b-Paper-Conference.pdf): HTTP 200, PDF; byte-for-byte identical to the supplied `GST-UNet.pdf`.
- [Slides](https://neurips.cc/media/neurips-2025/Slides/119137.pdf): HTTP 200, PDF; byte-for-byte identical to the supplied `GST-UNet_slides.pdf`.
- [Poster](https://neurips.cc/media/PosterPDFs/NeurIPS%202025/119137.png?t=1765385977.8615348): HTTP 200, PNG.
- [Code](https://github.com/moprescu/GSTUNet): HTTP 200, public repository.

The page depends on external resource URLs, shared website assets, and extracted PNG figures. It does not link to the root source PDFs or duplicate them in this project folder. The two temporary root PDFs were removed after confirming the page has no dependency on them.

## Content checks

- Author order and affiliations follow the paper: Miruna Oprescu (Cornell), David K. Park (BNL), Xihaier Luo (BNL), Shinjae Yoo (BNL), Nathan Kallus (Cornell and Netflix). No correspondence or contribution footnote is added.
- The narrative distinguishes interference, spatial confounding, temporal carryover, and treatment-confounder feedback. This method adjusts for measured time-varying confounders; it does not recover unmeasured confounding.
- The target is the location-specific conditional average potential outcome under a fixed intervention sequence across the spatial domain. Contrasts between intervention paths yield conditional treatment effects.
- ConvLSTM summarizes the temporal history; static covariates are appended before the U-Net. Attention gates refine spatial skip connections, and a common embedding feeds the G-heads.
- Recursive pseudo-outcomes substitute the intervention path into the relevant history. Generation is detached. The curriculum activates heads backward from the terminal head, and a joint loss updates the shared model.
- Overlapping prefixes are dependent examples. Identification requires consistency, positivity, sequential unconfoundedness, and representation-based time invariance. Estimator consistency additionally requires consistent embeddings/regressions and the paper's regularity conditions.
- Table 1, page 9, is transcribed into two HTML tables, retaining all six rows and all five confounding levels for horizons 5 and 10. Entries are RMSE plus/minus SD across 50 test trajectories. The reference CAPOs average 100 simulated futures per history.
- The 32.2% and 38.7% RMSE reductions are the paper's comparisons with the best of the three non-ablation baselines at the specified settings, not averages over the table. UNet+ wins at beta=0, and the no-attention ablation wins at horizon 10, beta=1.0; the page states both qualifications.
- The Camp Fire analysis is an observational application, not a benchmark with known counterfactual truth. The operational intervention is PM2.5 at or below 10 micrograms/m³ over November 8-17, 2018. The paper's estimate is about 4,650 excess respiratory admissions (465/day), 95% bootstrap interval [1,888, 6,535]. The final paper's lower interval endpoint is retained instead of the rounded 1,890 in slide 9. Baseline means differ between slides and paper and are not reproduced in the page.
- The model uses admission counts; the displayed map uses incidence differences per 10,000 residents. Small-population counties are hatched; county data are interpolated to a masked 40 x 44 California grid.
- The scope section names hidden-confounding, support, regime-shift, and regular-grid limitations, consistent with Appendix E.

## Figure assets

All scientific figures needed for this version have been extracted from the final paper. `asset-sources.json` records source pages, exact crop rectangles, rendering scales, and pixel sizes.

| Asset | Source | Page placement |
| --- | --- | --- |
| `imgs/architecture.webp` | Figure 2, paper page 6 | Header overview |
| `imgs/causal-feedback.webp` | Figure 1, paper page 3 | Problem formulation |
| `imgs/wildfire-results.webp` | Figure 3, paper page 10 | Camp Fire application |
| `imgs/synthetic-data.webp` | Figure 4, paper page 19 | Expandable simulation details |
| `imgs/social-preview.webp` | Title plus Figure 2 | Social-sharing metadata |

No extra figures or numerical results are required to finish the page. Optional enhancements:

1. Original vector exports of Figures 1-3 (SVG or standalone PDF) for future edits and larger displays.
2. Per-trajectory simulation results (CSV with model, horizon, confounding strength, trajectory ID, and RMSE) for interactive comparisons.
3. County/date-level factual and counterfactual predictions, bootstrap samples, and inclusion masks if an interactive wildfire map or uncertainty plot is desired.
4. A short animation of treatment-confounder feedback or the backward G-computation curriculum.

## Closing verse

Psalm 145:5 is unique across the existing project pages. English follows the [King James Version](https://www.biblegateway.com/passage/?search=Psalm+145%3A5&version=KJV); Chinese follows the [Union Version wording](https://www.bible.com/zh-CN/bible/compare/PSA.145.3-5).

Existing verses at creation: James 1:5, Proverbs 9:10, James 3:17, Psalm 104:24, Psalm 111:2, and Psalm 19:1.

## Integration

Intended URL: <https://xihaier.github.io/projects/NeurIPS-2025-GST-UNet/>.

The existing NeurIPS 2025 homepage publication entry links to this project page and the Paper, Code, Slides, and Poster resources. The root README includes the project directory. Temporary paper and slide PDFs have been removed; extracted figures are stored under `imgs/`.
