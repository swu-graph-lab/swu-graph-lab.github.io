document.addEventListener('DOMContentLoaded', () => {
  const search = document.querySelector('#paper-search');
  const year = document.querySelector('#paper-year');
  const papers = [...document.querySelectorAll('.paper[data-search]')];
  if (search && year) {
    document.querySelector('#publication-filters').hidden = false;
    const filter = () => {
      const terms = search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
      let count = 0;
      papers.forEach(paper => {
        const match = (year.value === 'all' || paper.dataset.year === year.value) && terms.every(term => paper.dataset.search.includes(term));
        paper.hidden = !match;
        if (match) count++;
      });
      document.querySelector('#result-count').textContent = `${count} of ${papers.length} selected publications`;
      document.querySelector('#no-results').hidden = count !== 0;
    };
    search.addEventListener('input', filter);
    year.addEventListener('change', filter);
  }
  const dialog = document.querySelector('#citation-dialog');
  const citation = document.querySelector('#citation-text');
  let bibtex = '';
  if (dialog && typeof dialog.showModal === 'function') {
    fetch('/data/lnahc.bib').then(response => {
      if (!response.ok) throw new Error('Citation is unavailable');
      return response.text();
    }).then(text => {
      bibtex = text;
      document.querySelectorAll('[data-cite="lnahc"]').forEach(button => {
        button.hidden = false;
        button.addEventListener('click', () => {
          citation.textContent = bibtex;
          document.querySelector('#copy-status').textContent = '';
          dialog.showModal();
        });
      });
    }).catch(() => { /* The downloadable citation link remains available. */ });
    document.querySelector('#close-citation').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => { if (event.target === dialog && event.clientX !== 0) {
      const box = dialog.getBoundingClientRect();
      if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
    }});
    document.querySelector('#copy-citation').addEventListener('click', async () => {
      const status = document.querySelector('#copy-status');
      try {
        if (!navigator.clipboard) throw new Error('Clipboard not available');
        await navigator.clipboard.writeText(bibtex);
        status.textContent = 'Citation copied.';
      } catch (_) {
        const range = document.createRange(); range.selectNodeContents(citation);
        const selection = window.getSelection(); selection.removeAllRanges(); selection.addRange(range);
        status.textContent = 'Citation selected. Press Ctrl+C or ⌘C to copy.';
      }
    });
  }
});
