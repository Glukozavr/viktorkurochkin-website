const prefersMotion = window.matchMedia(
  "(prefers-reduced-motion: no-preference)",
).matches;

if (prefersMotion) {
  const revealTargets = document.querySelectorAll("[data-reveal]");

  const [hero, ...rest] = revealTargets;
  requestAnimationFrame(() => hero?.classList.add("is-visible"));

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.3 },
  );

  rest.forEach((el) => observer.observe(el));
}
