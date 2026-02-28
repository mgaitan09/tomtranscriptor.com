import Lenis from 'lenis';

const isMobile = window.innerWidth < 768;

const lenis = new Lenis({
  duration: isMobile ? 1.0 : 1.2,
  easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  touchMultiplier: 2,
});

function raf(time: number) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}

requestAnimationFrame(raf);

// Handle anchor link clicks for smooth scroll
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (e) => {
    e.preventDefault();
    const href = (anchor as HTMLAnchorElement).getAttribute('href');
    if (!href) return;
    const target = document.querySelector(href);
    if (target) {
      lenis.scrollTo(target as HTMLElement, { offset: -80 });
    }
  });
});
