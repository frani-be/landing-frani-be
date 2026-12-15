export function initReveal() {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const el = entry.target as HTMLElement;
      observer.unobserve(el);
      el.animate(
        [{ opacity: .45, translate: '0 14px' }, { opacity: 1, translate: '0 0' }],
        { duration: 420, delay: Number(el.dataset.revealDelay ?? 0), easing: 'ease-out', fill: 'backwards' }
      );
    }
  });

  // Never delay the initial viewport or hide content behind JavaScript.
  document.querySelectorAll('[data-reveal]').forEach(el => {
    if (el.getBoundingClientRect().top >= innerHeight) observer.observe(el);
  });
}
