// Animate only below-the-fold content, keeping deep links and initial paint immediate.
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
if (!motionPreference.matches && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const item = entry.target;
      observer.unobserve(item);
      if (motionPreference.matches || item.matches(':focus-within') ||
          entry.boundingClientRect.top < innerHeight * .45) continue;
      item.animate([
        {opacity: 0, transform: 'translateY(24px)'},
        {opacity: 1, transform: 'translateY(0)'}
      ], {duration: 680, easing: 'cubic-bezier(.2,.75,.2,1)'});
    }
  }, {rootMargin: '0px 0px 40px'});
  const targets = '.split > *, section > h2, .records a, .products figure, .portraits a, .prints a, .posters a, .bills a';
  for (const item of document.querySelectorAll(targets)) {
    if (item.getBoundingClientRect().top >= innerHeight) observer.observe(item);
  }
}
