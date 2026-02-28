const revealElements = document.querySelectorAll('[data-reveal]');

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const el = entry.target as HTMLElement;
        const parent = el.closest('[data-reveal-stagger]');

        if (parent) {
          const children = Array.from(parent.querySelectorAll('[data-reveal]'));
          const index = children.indexOf(el);
          el.style.transitionDelay = `${index * 0.1}s`;
        }

        el.classList.add('revealed');
        observer.unobserve(el);
      }
    });
  },
  {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px',
  }
);

revealElements.forEach((el) => observer.observe(el));
