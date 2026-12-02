document.addEventListener('DOMContentLoaded', () => {
  const supported = ['zh', 'en'];
  let language = 'zh';
  let selectedTopic = 'all';
  let allExpanded = false;
  const initialPaperCount = 5;
  const filterButtons = [...document.querySelectorAll('[data-filter]')];
  const publications = [...document.querySelectorAll('[data-paper]')];
  const years = [...document.querySelectorAll('.publication-year')];
  const moreControl = document.querySelector('#publication-more');
  const moreButton = document.querySelector('#publication-more-button');
  const resourceRows = [...document.querySelectorAll('#resource-rows > tr')];
  const resourceMore = document.querySelector('#resource-more');
  const resourceMoreButton = document.querySelector('#resource-more-button');
  const initialResourceCount = 6;
  let resourcesExpanded = false;
  const updateResources = () => {
    resourceRows.forEach((row, index) => {
      row.hidden = !resourcesExpanded && index >= initialResourceCount;
    });
    if (!resourceMore || !resourceMoreButton) return;
    resourceMore.hidden = resourceRows.length <= initialResourceCount;
    resourceMoreButton.setAttribute('aria-expanded', String(resourcesExpanded));
    resourceMoreButton.textContent = resourcesExpanded
      ? (language === 'zh' ? '收起' : 'Show less')
      : (language === 'zh' ? `显示更多（${resourceRows.length - initialResourceCount}）` : `Show more (${resourceRows.length - initialResourceCount})`);
  };
  resourceMoreButton?.addEventListener('click', () => {
    resourcesExpanded = !resourcesExpanded;
    updateResources();
  });
  const motionAllowed = () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const animateChange = element => {
    if (element && motionAllowed() && typeof element.animate === 'function') {
      element.animate([{ transform: 'translateY(3px)' }, { transform: 'translateY(0)' }], { duration: 180, easing: 'ease-out' });
    }
  };
  const updatePublications = () => {
    if (!filterButtons.length) return;
    document.querySelector('#publications').dataset.layout = selectedTopic === 'all' ? 'list' : 'grid';
    let count = 0;
    let visibleCount = 0;
    publications.forEach(paper => {
      const topics = paper.dataset.topics.split(/\s+/);
      const matches = selectedTopic === 'all' || topics.includes(selectedTopic);
      if (matches) count++;
      paper.hidden = !matches || (selectedTopic === 'all' && !allExpanded && count > initialPaperCount);
      if (!paper.hidden) visibleCount++;
    });
    years.forEach(year => {
      year.hidden = !publications.some(paper => paper.dataset.year === year.dataset.year && !paper.hidden);
    });
    filterButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === selectedTopic)));
    document.querySelector('#publication-count').textContent = visibleCount < count
      ? (language === 'zh' ? `显示 ${visibleCount} / ${count} 篇论文` : `Showing ${visibleCount} of ${count} publications`)
      : (language === 'zh' ? `${count} 篇论文` : `${count} ${count === 1 ? 'publication' : 'publications'}`);
    document.querySelector('#publication-empty').hidden = count !== 0;
    if (moreControl && moreButton) {
      moreControl.hidden = selectedTopic !== 'all' || count <= initialPaperCount;
      moreButton.setAttribute('aria-expanded', String(allExpanded));
      moreButton.textContent = allExpanded
        ? (language === 'zh' ? '收起' : 'Show less')
        : (language === 'zh' ? `显示更多（${count - initialPaperCount}）` : `Show more (${count - initialPaperCount})`);
    }
  };
  if (filterButtons.length) {
    document.querySelector('#publication-toolbar').hidden = false;
    filterButtons.forEach(button => button.addEventListener('click', () => {
      selectedTopic = button.dataset.filter;
      allExpanded = false;
      updatePublications();
      animateChange(document.querySelector('#publication-results'));
    }));
    moreButton?.addEventListener('click', () => {
      allExpanded = !allExpanded;
      updatePublications();
    });
  }
  const query = new URL(location.href).searchParams.get('lang');
  try {
    const saved = localStorage.getItem('swu-language');
    if (supported.includes(saved)) language = saved;
  } catch (_) { /* The default language works without browser storage. */ }
  if (supported.includes(query)) language = query;
  const translate = next => {
    language = next;
    document.documentElement.lang = next === 'zh' ? 'zh-CN' : 'en';
    document.querySelectorAll('[data-zh][data-en]').forEach(element => {
      element.textContent = element.dataset[next];
    });
    document.querySelectorAll('[data-language]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.language === next));
    });
    const copyStatus = document.querySelector('#copy-status');
    if (copyStatus) copyStatus.textContent = '';
    document.querySelectorAll('a[href]').forEach(link => {
      const target = new URL(link.getAttribute('href'), location.href);
      if (target.origin === location.origin && ['/', '/projects/lnahc/', '/datasets/'].includes(target.pathname)) {
        target.searchParams.set('lang', next);
        link.setAttribute('href', target.pathname + target.search + target.hash);
      }
    });
    try { localStorage.setItem('swu-language', next); } catch (_) {}
    updatePublications();
    updateResources();
    document.dispatchEvent(new CustomEvent('languagechange', { detail: { language: next } }));
  };
  document.querySelectorAll('[data-language]').forEach(button => {
    button.addEventListener('click', () => {
      const next = button.dataset.language;
      translate(next);
      const url = new URL(location.href);
      url.searchParams.set('lang', next);
      history.replaceState(null, '', url.pathname + url.search + url.hash);
    });
  });
  translate(language);
  const header = document.querySelector('.site-header');
  const updateHeader = () => header?.classList.toggle('is-scrolled', window.scrollY > 12);
  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();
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
    }).catch(() => { /* The project page retains the citation download link. */ });
    document.querySelector('#close-citation').addEventListener('click', () => dialog.close());
    document.querySelector('#copy-citation').addEventListener('click', async () => {
      const status = document.querySelector('#copy-status');
      try {
        await navigator.clipboard.writeText(bibtex);
        status.textContent = language === 'zh' ? '已复制引用。' : 'Citation copied.';
      } catch (_) {
        const range = document.createRange();
        range.selectNodeContents(citation);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        status.textContent = language === 'zh' ? '已选中引用，请按 Ctrl+C 或 ⌘C 复制。' : 'Citation selected. Press Ctrl+C or ⌘C to copy.';
      }
    });
  }
});
