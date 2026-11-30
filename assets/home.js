document.addEventListener('DOMContentLoaded', () => {
  const root = document.documentElement;
  const body = document.body;
  const hero = document.querySelector('.lab-intro');
  const control = document.querySelector('#motion-control');
  const label = document.querySelector('#motion-label');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!hero || !control || !label) return;
  let userPaused = false;
  try { userPaused = localStorage.getItem('swu-motion') === 'paused'; } catch (_) {}
  const isPaused = () => userPaused || reduced.matches;
  const update = () => {
    const paused = isPaused();
    const english = root.lang === 'en';
    root.dataset.motion = paused ? 'paused' : 'playing';
    control.setAttribute('aria-pressed', String(!paused));
    control.disabled = reduced.matches;
    label.textContent = reduced.matches
      ? (english ? 'Reduced motion' : '已减少动态效果')
      : paused ? (english ? 'Play background' : '播放动态背景')
        : (english ? 'Pause background' : '暂停动态背景');
    control.setAttribute('aria-label', label.textContent);
    if (paused) {
      hero.style.removeProperty('--field-x');
      hero.style.removeProperty('--field-y');
    }
  };
  root.classList.add('motion-ready');
  control.hidden = false;
  update();
  control.addEventListener('click', () => {
    userPaused = !userPaused;
    try { localStorage.setItem('swu-motion', userPaused ? 'paused' : 'playing'); } catch (_) {}
    update();
  });
  reduced.addEventListener('change', update);
  document.addEventListener('languagechange', update);
  document.addEventListener('visibilitychange', () => root.classList.toggle('motion-suspended', document.hidden));
  root.classList.toggle('motion-suspended', document.hidden);

  // Compositor-only motion: pause outside the viewport and when the tab is hidden.
  if ('IntersectionObserver' in window) {
    const motionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => entry.target.classList.toggle('motion-offscreen', !entry.isIntersecting));
    }, { rootMargin: '80px' });
    [hero, document.querySelector('.associated-project')].filter(Boolean).forEach(el => motionObserver.observe(el));
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        if (!isPaused() && typeof entry.target.animate === 'function') {
          entry.target.animate([{ opacity: .65, transform: 'translateY(14px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 650, easing: 'cubic-bezier(.2,.7,.2,1)' });
        }
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: .06 });
    body.querySelectorAll('[data-reveal]').forEach(el => revealObserver.observe(el));
  }
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  let pendingFrame = 0;
  hero.addEventListener('pointermove', event => {
    if (isPaused() || !finePointer.matches || pendingFrame) return;
    const x = event.clientX;
    const y = event.clientY;
    pendingFrame = requestAnimationFrame(() => {
      pendingFrame = 0;
      if (isPaused()) return;
      const bounds = hero.getBoundingClientRect();
      hero.style.setProperty('--field-x', `${((x - bounds.left) / bounds.width - .5) * 12}px`);
      hero.style.setProperty('--field-y', `${((y - bounds.top) / bounds.height - .5) * 8}px`);
    });
  }, { passive: true });
  hero.addEventListener('pointerleave', () => {
    if (pendingFrame) cancelAnimationFrame(pendingFrame);
    pendingFrame = 0;
    hero.style.removeProperty('--field-x');
    hero.style.removeProperty('--field-y');
  });
});
