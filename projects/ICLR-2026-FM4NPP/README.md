# FM4NPP project page

Project page for **FM4NPP: A Scaling Foundation Model for Nuclear and Particle Physics**, ICLR 2026.

## Preview

From the website repository root:

```sh
python3 -m http.server 8000
```

Open <http://localhost:8000/projects/ICLR-2026-FM4NPP/>.

The page follows the current project-page conventions: shared Bulma and project-page CSS, the same centered title/author header and resource buttons, section navigation, alternating pale and white sections, figures with full-size links, responsive tables, native MathML, BibTeX copying, and a bilingual closing verse. It uses the ACES page's layout as its starting point, with detector-specific content and styles.

## Source material and resource verification

- Supplied paper: `FM4NPP.pdf`, 34 pages, published as an ICLR 2026 conference paper.
- Supplied slides: `FM4NPP_slides.pdf`, 27 PDF pages, presented at NYSDS 2025. Slide footers use a different numbering sequence, so PDF page numbers are used in these notes.
- [Paper button: official ICLR proceedings PDF](https://proceedings.iclr.cc/paper_files/paper/2026/file/07cf32cf61224da628157b7ed0ce994a-Paper-Conference.pdf). Verified HTTP 200 and byte-for-byte identical to the supplied paper.
- [Original OpenReview reference](https://openreview.net/pdf?id=qaI3cLFsiX). This endpoint returned HTTP 403 with browser verification during checking, so the primary Paper button uses the verified official proceedings PDF.
- [Slides](https://indico.bnl.gov/event/28538/contributions/112517/attachments/64813/111354/dpark_sli_NYSDS_20min_FM4NPP_09011_2025%20.pdf). The exact supplied URL is retained, including the encoded space in the filename. The web reader successfully retrieved the 27-page PDF. Local command-line checks encountered a certificate-chain verification error; content was also reviewed using the supplied local slide deck.
- [Poster](https://indico.global/event/18639/contributions/167414/subcontributions/1860/attachments/76105/147706/CLARIPHY_YeonjuGo_Poster_FM4NPP.pdf). Verified HTTP 200 and PDF response.
- [Code](https://github.com/FM4NPP/PP_collision).

No source PDF is duplicated inside the project folder. The webpage uses external resource links and extracted image assets; the temporary root paper and slide PDFs were removed after confirming the page has no dependency on them.

## Scientific content checks

- The 2026 conference paper is the numerical authority. The 2025 slides inform the narrative and clearly mark some tracking comparisons as preliminary; those are not promoted to final quantitative claims.
- The header follows the author order and department affiliation numbers on the paper. Equal-contribution/correspondence footnotes are omitted, consistent with the current project-page preference.
- The page uses **10M+** simulated events, matching the supplied paper, and identifies the scope as simulated p+p collisions at 200 GeV in the sPHENIX TPC.
- Geometry-aware Hierarchical Raster Scan and Mamba-2 pretraining are described in Sections 4.1-4.2. The geometric targets are k nearest points among candidates at larger radius, not simply the next serialized token. The prediction loss is transcribed from Section 4.1.
- Model scaling spans 0.34M-188M parameters. The page notes the observed plateau at the largest tested model and does not extrapolate scaling beyond the evaluated range.
- Tracking results are transcribed from Table 2 on page 7. Tracking efficiency and purity use double-majority matching across the full test set. The separate 99.6% versus 94.6% reconstruction-pipeline comparison is labeled with its own spacepoint, momentum, and pseudorapidity restrictions from Section 5.2.
- PID and noise tables show selected rows from Table 3 on page 7. Macro-averaged recall and precision are distinguished from accuracy. The text retains OneFormer3D's slightly higher noise-tagging macro recall.
- Reported trainable parameter counts exclude the frozen backbone; the page explicitly states that its parameters still contribute to total model size and inference cost.
- For m6, the paper averages 10 random seeds. Parenthetical uncertainty notation is retained exactly, without converting it to a new interval convention.
- The data-efficiency discussion preserves the Figure 5 comparison: 2.9x relative ARI gain over AdapterOnly in the low-label regime versus 1.3x with abundant labels. This is an ARI comparison, not a training-speed claim.
- PCA views in Figure 14 are presented as qualitative evidence of representation alignment. They do not establish cross-detector transfer or validation on real experimental data.
- The optional ablation table uses the absolute changes in Table 4. It distinguishes these from the paper's parenthetical relative increases in the remaining gap to perfect performance.

## Figure and asset checklist

All figures required for this version have been extracted. `asset-sources.json` records each source figure, PDF page, crop rectangle, scale, and image dimensions. The source is the supplied paper, whose bytes match the official proceedings version.

| Asset in `imgs/` | Paper source | Use | Status |
| --- | --- | --- | --- |
| `overview.webp` | Figure 1, page 2 | Two-stage pretraining and adaptation teaser | Included |
| `pretraining.webp` | Figure 2, page 4 | Serialization and Mamba pretraining | Included |
| `adapters.webp` | Figure 3, page 5 | Frozen backbone and downstream heads | Included |
| `scaling.webp` | Figure 4, page 7 | Model, data, and compute scaling | Included |
| `data-efficiency.webp` | Figure 5, page 9 | Downstream scaling and labeled-data efficiency | Included |
| `track-comparison.webp` | First two rows of Figure 12, page 30 | Full-event and close-track qualitative examples | Included, expandable section |
| `representation-alignment.webp` | Figure 14, page 31 | Frozen features versus post-linear-map features | Included |
| `social-preview.webp` | Title and Figure 3 | 1200 x 630 sharing preview | Included |

### Optional improvements

No additional figures or numerical results are required to finish this page. Optional additions:

1. **Original vector exports of Figures 1-5 and 14** (SVG or standalone PDF) for future figure editing or very large displays.
2. **Per-seed CSV data for scaling and adaptation curves**, with model size, training spacepoints/compute, labeled-event count, metric, and seed, if interactive plots are desired.
3. **An event display or raster-scan animation** (MP4/WebM) to demonstrate serialization and track assignments.
4. **Spacepoint coordinates and corresponding truth/predicted track labels** for a future interactive 3D event viewer. The current page uses only the supplied scientific figures.

## Closing verse

Psalm 19:1 is unique among the existing project pages. English follows the [King James Version](https://www.biblegateway.com/passage/?search=Psalm+19%3A1&version=KJV), and Chinese follows the [Union Version wording](https://www.bible.com/zh-CN/bible/compare/PSA.19.1). The existing pages use James 1:5, Proverbs 9:10, James 3:17, Psalm 104:24, and Psalm 111:2.

## Integration scope

Intended URL: <https://xihaier.github.io/projects/ICLR-2026-FM4NPP/>.

The existing ICLR 2026 homepage publication entry links to this project page and its Paper, Code, Slides, and Poster resources. The root README directory listing includes the project folder. Temporary source PDFs have been removed; all displayed figures are extracted assets under `imgs/`.
