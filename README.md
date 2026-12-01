# SWU Graph Lab website

Public site: https://swu-graph-lab.github.io/

## Template

The site started from a static adaptation of [Greene Lab Website Template](https://github.com/greenelab/lab-website-template), v1.4.1 (commit `ecabbbd9d4453a4e9d6ad7994afadbaff2c5227a`). Citation markup and table components retain that provenance. The current homepage takes its image-led sections and varied module scale from [Google Research](https://research.google/), and its restrained layered motion from [Doremi](https://thedoremi.com/). The implementation and decorative vector assets are original; no Google imagery, branding or source code is bundled.

The site serves HTML/CSS/JavaScript directly on GitHub Pages. It does not use the upstream Jekyll build or automated citation pipeline. No package installation, API key, analytics or external font is needed. The upstream BSD-3-Clause notice is retained in `THIRD_PARTY_LICENSES.md`.

## Preview

```bash
python -m http.server 8766
```

Open http://localhost:8766/. GitHub Pages publishes the repository root on `main`.

## Content

- `index.html`: layered introduction, compact code table, chronological publications, data/reading image cards and the Doremi associated project, in that order.
- `datasets/index.html`: bilingual dataset tables with search, topic filters, version notes and downloads.
- `assets/datasets.css` and `assets/datasets.js`: dataset layout and progressive enhancement; all tables remain available without JavaScript.
- `data/datasets.json` and `data/SHA256SUMS`: dataset versions, fixed source commits, download modes and archive checksums. Keep these synchronized with [the data repository](https://github.com/swu-graph-lab/datasets).
- `projects/lnahc/index.html`: LNAHC setup and citation.
- `assets/lwt-components.css`: template citation and table components.
- `assets/style.css`: white academic theme and responsive layout.
- `assets/home.css` and `assets/home.js`: homepage composition, image cards, background motion, viewport pausing and reduced-motion support.
- `assets/research-field.svg`, `assets/data-atlas.svg`, `assets/research-reading.svg`: local decorative artwork. The reading collage embeds the existing LNAHC and CoDiT framework figures, not fabricated publication pages.
- `assets/site.js`: language selection, publication filtering and citation copying.
- `data/*.bib`: verified citations for LNAHC, NCSAC, AHPP and CoDiT.

## Publications and filters

List papers by year, newest first. Keep all subjects in the same list. Each paper has `data-paper`, `data-year` and a space-separated `data-topics` attribute. Topic buttons use `data-filter`; `all` shows the first five papers as compact horizontal rows. A bilingual Show more / Show less button expands or collapses the rest; selecting a topic resets the overview to five. A topic filter shows all matching papers in a shared two-column image-card grid across years (one column on narrow screens). The same paper elements are reused in both views. Empty years are hidden, and an empty category shows a translated message. Without JavaScript, all publications remain readable.

For a new paper, add its article to the correct year section. The visible filters are `all`, `hypergraph`, `text-graph`, `bipartite` and `heterophily`, in that order. A paper can match more than one topic: LATCH uses `hypergraph text-graph`. General graph learning and community search papers are retained in the All view without separate filter buttons. Add a new topic button only when it helps browsing. Framework images link to verified publisher pages with paper/download access. LATCH's publisher page is not yet online, so its image temporarily links to the university publication announcement. Do not invent a date within a year if it has not been verified.

## Languages

The default is Chinese. 中文 / EN switches the interface and keeps the choice across pages when browser storage is available. Direct links support `?lang=zh` and `?lang=en`. Maintain the paired `data-zh` and `data-en` text attributes. Paper titles and author names stay in their original spelling. Language changes preserve the active publication filter.

## Sources and publication status

- [Faculty introduction and research interests](https://longlonglin.github.io/)
- [Author publication list](https://longlonglin.github.io/publications/)
- [ACM MM 2026 programme, p. 159 / Poster-So-G6](https://2026.acmmm.org/site/ACMMM2026_Full_Programme.pdf#page=159)


## Member papers

- [NCSAC, IEEE TKDE 38(2), 2026](https://doi.org/10.1109/TKDE.2025.3630626): final issue year is 2026; first public manuscript appeared in 2025. Framework: Figure 1 from the [author manuscript](https://github.com/longlonglin/ncsac/blob/main/NCSAC_TKDE__full_.pdf).
- [CoDiT, SIGKDD 2026](https://doi.org/10.1145/3770855.3817992): the framework thumbnail is Figure 3 from the published paper, p. 3078. The figure is shown without the paper header, caption or contact details.

Organization repositories are forks of the authors' public repositories and preserve source provenance. Framework thumbnails are shown only where the authors' figure is available.

- [AHPP, IEEE TKDE 38(5), 2026](https://doi.org/10.1109/TKDE.2026.3676380): Figure 2 (residue propagation) is reproduced from the [author manuscript](https://github.com/longlonglin/AHPP/blob/main/Full%20Paper.pdf).

## Forthcoming release

LATCH is listed with its basic publication record and the previously displayed framework thumbnail. Its [public repository](https://github.com/swu-graph-lab/LATCH) contains only a release notice. The paper PDF, implementation, checkpoints and datasets are not hosted in this site or the notice repository. Code will be released after the paper is published online.

HonorCut is listed as an ICDE 2027 accepted paper, with title, authors and a link to the [conference acceptance record](https://icde2027.github.io/accepted-papers.html). Its framework thumbnail is Figure 2, cropped from page 5 of the author-provided full manuscript. The website does not provide its full text, code or a repository link.

The Clustering Research reading collection is a separate image card below publications and above associated projects, alongside the dataset entry. Keep its description brief and bilingual, with links to the collection and its repository. Use **SIGKDD 2026** consistently in the CoDiT display labels; retain the full published conference title in citations.

## Datasets

The dataset page follows the compact, source-linked table organization of [Renchi Yang's dataset collection](https://renchi.ac.cn/datasets/) while retaining this site's white theme and bilingual interface. It currently lists 15 independently downloadable archives from LNAHC, AHPP and NCSAC, four upstream text-attributed hypergraph files, and five CoDiT loader entries. Sizes and graph statistics refer to the identified version, not all datasets with the same name. The IMDB 839-hyperedge source is explicitly distinguished from the 2,015-hyperedge version. NCSAC's synthetic attributes are also labeled.

Preserve the source files and record provenance when adding an archive. Link to the original source and method citation. A forthcoming LATCH release remains a notice; the dataset catalog does not publish its private implementation or final preprocessing.

The introduction follows its content height with a short gap below the profile links. Keep body copy at 16px, regular controls at 14px and secondary metadata at 12–13px, including on phones. Use dark blue-gray text on white and pale blue surfaces; retain compact table rows and publication spacing.

Navigation, row and figure hover states use short transitions. Publication filters and homepage entry use a brief movement without fading the text; dataset filters retain a brief fade. The homepage has slow layered curves, graph points and a Doremi sound motif. Motion uses CSS transforms, pauses offscreen and in hidden tabs, and respects `prefers-reduced-motion`. There is no visible motion prompt or control. No animation is required to access content; all content remains visible without JavaScript. The background and sound motif are decorative illustrations, not measurements or a screenshot of the Doremi product.

Doremi is a project started by the group's undergraduates. The nine-person team and company registration were confirmed by the project representative; its public homepage supplies the listed product functions. The association does not imply that Doremi is operated by the university.
