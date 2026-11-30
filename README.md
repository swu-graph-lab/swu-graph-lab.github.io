# SWU Graph Lab website

Public research homepage: **https://swu-graph-lab.github.io/**

This is a buildless GitHub Pages site. HTML, CSS and a small JavaScript file provide the lab overview, bilingual publication and project pages, and citation copying. No package installation, API key, analytics service or external font is required.

## Local preview

```bash
python -m http.server 8766
```

Open `http://localhost:8766/`. GitHub Pages serves the root of the `main` branch.

## Edit content

- `index.html`: lab overview and research-area sections. Hypergraphs contains compact code/resource rows followed by papers with linked framework images; Heterophilous graphs is reserved for future work.
- `projects/lnahc/index.html`: the LNAHC project page.
- `data/lnahc.bib`: the verified citation displayed and downloaded by the website.
- `assets/`: styles, accessible interactions, the site icon and the LNAHC framework figure.

Before publishing, check publication titles, author order, venue, year and access status against primary sources. Only add a DOI or full-text link after verifying that it belongs to the specific paper. Keep private repositories private; do not publish credentials or link private code as if it were publicly available.

## Publication sources

- [ACM MM 2026 official programme, p. 159 / Poster-So-G6](https://2026.acmmm.org/site/ACMMM2026_Full_Programme.pdf#page=159)
- [Longlong Lin's publication list](https://longlonglin.github.io/publications/)
- [Southwest University research announcement](https://cis.swu.edu.cn/info/1119/6104.htm)
- [Original LNAHC code release](https://github.com/wangyihan26/LNAHC)

The original framework figure belongs to the LNAHC authors. Lab identity graphics are original website assets. The research-to-paper-to-code navigation is inspired by academic group pages such as [RUC ALGO Lab](https://github.com/RUC-ALGO); their branding and content have not been copied.

## Languages

The interface defaults to Chinese. Use the 中文 / EN controls to switch languages; the choice is retained between pages and visits when browser storage is available. Direct links can use `?lang=zh` or `?lang=en`. Paper titles and author names retain their original spelling.

Editable translations are paired in `data-zh` and `data-en` attributes in both HTML pages. Keep both versions in sync. No translation API is used.

## Research sections

Each research area is a section in `index.html`, with code/resources before publications. Add future work inside the relevant area; keep both languages and heading levels consistent. Framework thumbnails link to the original images. LATCH links to its public code-release notice only.
