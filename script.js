const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
const wideQuery = window.matchMedia('(min-width: 901px)');

const schematic = document.querySelector('.system-schematic');
const caseSteps = [...document.querySelectorAll('.case-step')];

if (schematic && caseSteps.length && !motionQuery.matches && wideQuery.matches) {
  document.body.classList.add('is-enhanced');

  const observer = new IntersectionObserver(
    entries => {
      const activeEntry = entries
        .filter(entry => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

      if (activeEntry) {
        schematic.dataset.activeStep = activeEntry.target.dataset.step;
      }
    },
    {
      rootMargin: '-28% 0px -28% 0px',
      threshold: [0.2, 0.45, 0.7],
    }
  );

  caseSteps.forEach(step => observer.observe(step));
}
