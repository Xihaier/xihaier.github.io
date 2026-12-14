# OmniField project page

Project page for **OmniField: Conditioned Neural Fields for Robust Multimodal Spatiotemporal Learning**, ICLR 2026.

## Preview

Serve the website repository root with `python3 -m http.server 8000`, then open <http://localhost:8000/projects/ICLR-2026-OmniField/>.

The layout follows the existing FM4NPP, GST-UNet, STACI, and ACES pages: shared Bulma/project CSS, centered authors and affiliations, resource buttons, section navigation, alternating backgrounds, full-size figure links, responsive tables, native MathML, copyable BibTeX, and a bilingual closing verse.

## Sources and links

Reviewed the supplied 27-page `OMNIFIELD.pdf`, including the main text and relevant experimental appendices. The user confirmed that no slide link is available; no slide deck was present in the root directory, and no Slides button or slide review is claimed.

- [Paper button: official ICLR proceedings PDF](https://proceedings.iclr.cc/paper_files/paper/2026/file/9747b2bb6b24ab85c37e0372e8775ebf-Paper-Conference.pdf): HTTP 200, valid PDF; byte-for-byte identical to the supplied root paper.
- [Code button: official supplementary ZIP](https://proceedings.iclr.cc/paper_files/paper/2026/file/9747b2bb6b24ab85c37e0372e8775ebf-Supplemental-Conference.zip): HTTP 200, valid 12,397-byte ZIP containing `OmniField_minimal.ipynb`. The archive directory was inspected. The page identifies this as the official minimal notebook rather than a complete replication repository.
- [Original OpenReview paper](https://openreview.net/pdf?id=VpWDZ3yTBn) and [forum](https://openreview.net/forum?id=VpWDZ3yTBn) redirect to browser verification in this environment. The primary buttons use the working official proceedings resources, linked from the [ICLR abstract page](https://proceedings.iclr.cc/paper_files/paper/2026/hash/9747b2bb6b24ab85c37e0372e8775ebf-Abstract-Conference.html).

The page uses extracted image assets and external paper/code links. The temporary root paper PDF was removed after confirming no HTML or CSS depends on it. No local slide PDF was present.

## Content and numerical checks

- Author names, ordering, affiliations, and ICLR 2026 venue follow the paper. No correspondence or contribution footnote is added.
- Context consists of irregular, modality-specific observation sets. Query coordinates, context, and modality-specific decoders provide reconstruction, spatial interpolation, forecasting, and prediction of missing input modalities.
- Gaussian Fourier features and sinusoidal query initialization support the encoder. MCT adds a global code to modality tokens and processes their concatenation. ICMR propagates an average-pooled code between stages, initialized at zero.
- Refinement stages operate inside the model; they are distinct from forecasting rollouts in physical time.
- Presence masks gate inputs, attention, and supervised targets. All baseline comparisons use the same masking protocol. Subset support concerns a fixed catalog of modalities, not newly introduced variable types.
- ClimSim-THW has 10,000 hourly intervals, 21,600 possible locations, 432 observations per modality, and 837 unique input locations across the three modalities. The forecasting horizon is six hours. EPA-AQS uses day-specific station observations from 1987-2017 for six pollutants, with a five-day horizon.
- Table 2's Mid-Fusion/native multimodal columns are transcribed for all nine models. T/H/W are separate physical-unit RMSEs; humidity uses 10^-3 kg kg^-1. The page does not aggregate unlike units or restate the paper's 22.4% overall reduction without its aggregation definition.
- Figure 3 reports an illustrative instance, distinct from the Table 2 benchmark values. Figure 4's ClimSim fusion-strategy panel uses the intersection test split described in Appendix I; the page explicitly distinguishes this from the baseline table.
- The main paper alternates the ClimSim-LHW and ClimSim-THW labels. The webpage consistently uses THW for temperature, humidity, and wind.
- Figure 5's corruption is introduced during training: one or two modalities are noised, at least one remains clean, and evaluation uses clean inputs and targets. The page does not claim these results establish arbitrary test-time corruption robustness. The RainNet panel is identified as a separate rainfall nowcasting experiment.
- Table 8 drops one or two training modalities for fraction p of instances. The reported results are retained at p=0, 0.5, and 0.75, with the regime stated explicitly.
- The expandable ablation table preserves four rows from Table 3 and distinguishes CIFAR-10 MSE from climate forecasting RMSE.
- Limitations follow Section 6: scaling with token count/capacity, point estimates without calibrated uncertainty, incompletely quantified domain shift, and long-horizon limitations.

## Extracted figures

All five main-paper figures have been extracted. `asset-sources.json` records source pages, exact crop rectangles, rendering scale, and pixel dimensions.

| Asset | Source | Placement |
| --- | --- | --- |
| `imgs/architecture.webp` | Figure 2, page 4 | Header architecture |
| `imgs/data-challenges.webp` | Figure 1, page 2 | Problem setup |
| `imgs/climate-forecast.webp` | Figure 3, page 5 | Forecast examples |
| `imgs/multimodal-gains.webp` | Figure 4, page 7 | Fusion and EPA-AQS comparisons |
| `imgs/noise-and-nowcasting.webp` | Figure 5, page 9 | Noise training and RainNet experiments |
| `imgs/social-preview.webp` | Title and Figure 3 | Sharing metadata |

No additional figures or results are required to finish this page. Optional improvements:

1. Original vector exports of Figures 1-5 for future edits and large displays.
2. Native observation coordinates/masks, reference fields, and predictions over successive times for an interactive forecast viewer.
3. Per-run CSV results, uncertainty estimates, and matched hardware timings for interactive comparisons.
4. A short MCT/ICMR animation illustrating global-code exchange between refinement stages.

## Closing verse

Psalm 139:14 is unique among the existing project pages. English follows the [King James Version](https://www.biblegateway.com/passage/?search=Psalm+139%3A14&version=KJV); Chinese follows the [Union Version wording](https://www.bible.com/zh-CN/bible/compare/PSA.139.14).

Other pages use James 1:5, Proverbs 9:10, James 3:17, Psalm 104:24, Psalm 111:2, Psalm 19:1, Psalm 145:5, and Psalm 92:5.

## Integration

Intended URL: <https://xihaier.github.io/projects/ICLR-2026-OmniField/>.

The existing ICLR 2026 homepage publication entry links to the project page and its verified Paper and Code resources. The root README lists the project directory. The temporary source paper PDF has been removed; no local slide deck was supplied. Existing homepage edits are preserved.
