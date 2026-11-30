# SWU Graph Lab website

Public site: https://swu-graph-lab.github.io/

## Template

The site uses a static adaptation of [Greene Lab Website Template](https://github.com/greenelab/lab-website-template), v1.4.1 (commit `ecabbbd9d4453a4e9d6ad7994afadbaff2c5227a`). Citation markup, thumbnail layouts and table styles are adapted from its components. Navigation follows its header layout. The white theme, bilingual content and topic filtering are local customizations.

The site serves HTML/CSS/JavaScript directly on GitHub Pages. It does not use the upstream Jekyll build or automated citation pipeline. No package installation, API key, analytics or external font is needed. The upstream BSD-3-Clause notice is retained in `THIRD_PARTY_LICENSES.md`.

## Preview

```bash
python -m http.server 8766
```

Open http://localhost:8766/. GitHub Pages publishes the repository root on `main`.

## Content

- `index.html`: group introduction, compact resource table and chronological publications.
- `datasets/index.html`: dataset section, reserved for future descriptions and download links.
- `projects/lnahc/index.html`: LNAHC setup and citation.
- `assets/lwt-components.css`: template citation and table components.
- `assets/style.css`: white academic theme and responsive layout.
- `assets/site.js`: language selection, publication filtering and citation copying.
- `data/*.bib`: verified citations for LNAHC, NCSAC, HonorCut and CoDiT.

## Publications and filters

List papers by year, newest first. Keep all subjects in the same list. Each paper has `data-paper`, `data-year` and a space-separated `data-topics` attribute. Topic buttons use `data-filter`; `all` shows every paper. Empty year headings are hidden when filtering, and an empty category shows a translated message.

For a new paper, add its article to the correct year section. Use `hypergraph`, `graph-learning`, `community-search` or `heterophily` as appropriate, or add a new matching filter button. Framework images link to their originals. Do not invent a date within a year if it has not been verified.

## Languages

The default is Chinese. 中文 / EN switches the interface and keeps the choice across pages when browser storage is available. Direct links support `?lang=zh` and `?lang=en`. Maintain the paired `data-zh` and `data-en` text attributes. Paper titles and author names stay in their original spelling. Language changes preserve the active publication filter.

## Sources and publication status

- [Faculty introduction and research interests](https://longlonglin.github.io/)
- [Author publication list](https://longlonglin.github.io/publications/)
- [ACM MM 2026 programme, p. 159 / Poster-So-G6](https://2026.acmmm.org/site/ACMMM2026_Full_Programme.pdf#page=159)
- [Southwest University announcement](https://cis.swu.edu.cn/info/1119/6104.htm)

LATCH links to a public release notice; its code will be released after the paper is published online. Only add verified publication metadata, DOI and full-text links. Do not include private repositories, credentials or machine paths. Framework figures belong to the respective paper authors.

## Member papers

- [NCSAC, IEEE TKDE 38(2), 2026](https://doi.org/10.1109/TKDE.2025.3630626): final issue year is 2026; first public manuscript appeared in 2025. Framework: Figure 1 from the [author manuscript](https://github.com/longlonglin/ncsac/blob/main/NCSAC_TKDE__full_.pdf).
- [HonorCut, ICDE 2027 accepted](https://icde2027.github.io/accepted-papers.html): linked to the official acceptance record; no DOI or full text is inferred.
- [CoDiT, KDD 2026](https://doi.org/10.1145/3770855.3817992).

Organization repositories are forks of the authors' public repositories and preserve source provenance. Framework thumbnails are shown only where the authors' figure is available.
