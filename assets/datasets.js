document.addEventListener('DOMContentLoaded', () => {
  const rows = [...document.querySelectorAll('[data-dataset]')];
  const sections = [...document.querySelectorAll('[data-dataset-section]')];
  const buttons = [...document.querySelectorAll('[data-dataset-filter]')];
  const input = document.querySelector('#dataset-search');
  input.value = new URLSearchParams(location.search).get('paper') || '';
  const count = document.querySelector('#dataset-count');
  const empty = document.querySelector('#dataset-empty');
  const results = document.querySelector('#dataset-results');
  let topic = 'all';
  let language = document.documentElement.lang.startsWith('zh') ? 'zh' : 'en';
  const update = () => {
    const terms = input.value.toLocaleLowerCase().trim().split(/\s+/).filter(Boolean);
    let visible = 0;
    rows.forEach(row => {
      const matchesTopic = topic === 'all' || row.dataset.topics.split(/\s+/).includes(topic);
      const haystack = (row.dataset.search + ' ' + row.textContent).toLocaleLowerCase();
      row.hidden = !matchesTopic || !terms.every(term => haystack.includes(term));
      if (!row.hidden) visible++;
    });
    sections.forEach(section => { section.hidden = ![...section.querySelectorAll('[data-dataset]')].some(row => !row.hidden); });
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.datasetFilter === topic)));
    count.textContent = language === 'zh' ? `${visible} 个数据版本` : `${visible} dataset ${visible === 1 ? 'version' : 'versions'}`;
    input.placeholder = language === 'zh' ? '搜索名称、论文或数据类型' : 'Search dataset, paper or type';
    empty.hidden = visible > 0;
    empty.textContent = topic === 'heterophily' && !terms.length
      ? (language === 'zh' ? '异配图数据将随相关工作陆续加入。' : 'Heterophilous graph datasets will be added with upcoming work.')
      : (language === 'zh' ? '没有匹配的数据集，请调整筛选或搜索词。' : 'No matching datasets. Try another filter or search term.');
  };
  buttons.forEach(button => button.addEventListener('click', () => {
    topic = button.dataset.datasetFilter;
    update();
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && results.animate) {
      results.animate([{ opacity: .6 }, { opacity: 1 }], { duration: 180, easing: 'ease-out' });
    }
  }));
  input.addEventListener('input', update);
  document.addEventListener('languagechange', event => { language = event.detail.language; update(); });
  document.querySelector('#dataset-controls').hidden = false;
  document.querySelector('#dataset-summary').hidden = false;
  update();
});
