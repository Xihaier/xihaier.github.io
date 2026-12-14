# STACI project page

Project page for **STACI: Spatio-Temporal Aleatoric Conformal Inference**, NeurIPS 2025.

## Preview

Serve the website repository root with `python3 -m http.server 8000`, then open <http://localhost:8000/projects/NeurIPS-2025-STACI/>.

The layout follows the existing FM4NPP, GST-UNet, and ACES pages: shared Bulma/project CSS, a centered author header, resource buttons, section navigation, alternating section backgrounds, full-size figure links, responsive tables, native MathML, copyable BibTeX, and a bilingual closing verse.

## Sources and resource checks

Reviewed the supplied 20-page `STACI.pdf` main text and the official conference poster. The official NeurIPS paper was verified byte-for-byte identical to the supplied root PDF. The temporary root PDF was removed after confirming that all webpage assets are extracted PNGs or external links. No raw paper/poster files are duplicated in this folder. No local slide PDF was present.

- [Paper button: official NeurIPS proceedings PDF](https://proceedings.neurips.cc/paper_files/paper/2025/file/93e15fd19bec01e97cdf938ef1f2e7a0-Paper-Conference.pdf): HTTP 200, PDF. Used as the primary Paper link because the supplied [OpenReview PDF](https://openreview.net/pdf?id=rHMjAiaLzi) redirects to browser verification here.
- [Code button: official NeurIPS supplementary archive](https://proceedings.neurips.cc/paper_files/paper/2025/file/93e15fd19bec01e97cdf938ef1f2e7a0-Supplemental-Conference.zip): HTTP 200, valid 78 MB ZIP containing the source code under `STACI_Supplement/STACI_Code/`, including `main_MSS.py`, `main_AOD.py`, `conformal.py`, and `BayesNN.py`. The full archive was downloaded and its directory inspected. This working direct download replaces the [OpenReview forum](https://openreview.net/forum?id=rHMjAiaLzi), which redirects this environment to browser verification. The archive remains external to the website repository.
- [Poster](https://neurips.cc/media/PosterPDFs/NeurIPS%202025/115798.png?t=1764190184.5286746): HTTP 200, valid PNG; visually reviewed.
- [Talk: official NeurIPS presentation page](https://neurips.cc/virtual/2025/loc/san-diego/poster/115798): HTTP 200 in command-line and browser checks. The page embeds [SlidesLive presentation 39052115](https://slideslive.com/39052115/staci-spatiotemporal-aleatoric-conformal-inference).

### Slide extraction request

No local slide deck was supplied. At the user's request, the public presentation page was inspected for slide downloads. Its public player metadata lists eight image slides, but the embedded player explicitly blocks this environment as a search-engine bot, and attempted public image requests return HTTP 403. No slide images or PDF deck could be extracted, and no access controls were bypassed. The Talk button provides the official entry point for viewing the presentation. Page content uses the final paper and poster; slide review remains unavailable.

## Scientific content checks

- Author order and affiliations follow the paper. No correspondence/contribution footnote is added.
- STACI combines an INR-based latent dimension expansion, a Bayesian random-Fourier-feature approximation of an expanded-space Matérn GP, SVGD posterior approximation, and local spatiotemporal conformal inference.
- The observation decomposition includes a structured latent field plus Gaussian nugget noise. Working predictive variance combines particle-prediction variation and the nugget estimate; conformal calibration operates on standardized residuals.
- Exact conformal validity depends on exchangeability. STACI selects locally approximately exchangeable neighbors using estimated spatial and temporal ranges. The page does not claim unconditional finite-sample coverage for arbitrary dependent data.
- The experiments evaluate interpolation, not future-day forecasting. AOD training samples 10% of available observations per day; 3,189,641 is the full dataset count, not the training count. MSS contains 1,158,505 simulated satellite-track observations and uses a random 80/10/10 split.
- Selected FFNP rows and four competing methods are transcribed from Tables 1-2, page 8. Conformal rows retain a dash for RMSE because the source does not report it again; calibration shares the first stage's point predictions.
- The 53.1% AOD interval-score reduction is computed as `(3.944 - 1.850) / 3.944` from rounded Table 2 values. It compares STACI-FFNP's conformal and Bayesian intervals, not an aggregate baseline comparison.
- AOD conformal coverage is 0.948 against target 0.95, interval width 1.555 on the normalized response scale. MSS conformal coverage is 0.958, width 0.500.
- STACI-FFNP has the lowest RMSE on both datasets. GPSat has better AOD NLL and slightly better CRPS; no claim of dominance across all metrics is made.
- The paper's runtime column contains different units of work: per-epoch training, a full conformal pass, or GPSat's total fit. For AOD, 15 x 39 s + 410 s gives about 995 s, consistent with the poster; no hardware-independent speedup is claimed. Calibration uses four NVIDIA A100 GPUs.
- Figure 3 is described from its plotted trends. The prose concerning ResMLP in Section 4.3 is inconsistent with its plotted line, so the page highlights FFNP stability and the sampling comparison instead.
- Scope limitations cover particle cost/posterior approximation, estimated neighbor ranges and local exchangeability, and continuous Gaussian-response interpolation.

## Figures and optional assets

All three scientific figures in the main paper have been extracted. `asset-sources.json` records source pages, crop rectangles, rendering scales, and dimensions.

| Asset | Source | Use |
| --- | --- | --- |
| `imgs/pipeline.webp` | Figure 1, page 4 | Header workflow |
| `imgs/aod-comparison.webp` | Figure 2, page 9 | Reconstructed means and interval widths |
| `imgs/ablations.webp` | Figure 3, page 9 | Expandable robustness analysis |
| `imgs/social-preview.webp` | Title and Figure 1 | Social-sharing metadata |

No additional figures/results are required for this page. Optional improvements:

1. Original vector exports of Figures 1-3 for sharper future edits.
2. AOD/MSS field arrays, masks, prediction means, and lower/upper bounds for an interactive map with a time slider.
3. Per-run coverage, width, score, RMSE, and timing CSVs for uncertainty bars and comparable runtime charts.
4. The eight presentation slide images or an exported deck, if they become available through the user's normal browser session.

## Closing verse

Psalm 92:5 is unique across the existing pages. English follows the [King James Version](https://www.biblegateway.com/passage/?search=Psalm+92%3A5&version=KJV); Chinese follows the [Union Version wording](https://www.cnbible.com/psalms/92-5.htm).

Other pages use James 1:5, Proverbs 9:10, James 3:17, Psalm 104:24, Psalm 111:2, Psalm 19:1, and Psalm 145:5.

## Integration

Intended URL: <https://xihaier.github.io/projects/NeurIPS-2025-STACI/>.

The existing NeurIPS 2025 homepage entry links to the project page and its Paper, Code, Poster, and Talk resources. The root README includes the project directory. The temporary source paper PDF has been removed; no local slide deck was supplied.
