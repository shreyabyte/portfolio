import { useLayoutEffect, useRef } from 'react';

// Page content is visible at rest. Only animate elements as they enter the viewport.
export function usePageMotion(pathname: string) {
  const previous = useRef<string | null>(null);
  const seen = useRef(new Set<string>());

  useLayoutEffect(() => {
    const firstVisit = previous.current === null;
    const changed = !firstVisit && previous.current !== pathname;
    previous.current = pathname;
    const main = document.querySelector('main');
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!main || preference.matches) return;

    if (firstVisit && !window.location.hash && window.scrollY === 0) {
      main.querySelector('.hero')?.classList.add('enter-hero');
    } else if (changed) {
      main.classList.add('enter-page');
    }

    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const element = entry.target as HTMLElement;
        observer.unobserve(element);
        seen.current.add(element.dataset.reveal!);
        if (!element.matches(':focus-within') && entry.boundingClientRect.top > 0) {
          element.classList.add('enter-section');
        }
      }
    });

    main.querySelectorAll<HTMLElement>('[data-reveal]').forEach(element => {
      const key = element.dataset.reveal!;
      if (element.getBoundingClientRect().top < window.innerHeight) {
        seen.current.add(key);
      } else if (!seen.current.has(key)) {
        observer.observe(element);
      }
    });

    const stop = () => {
      observer.disconnect();
      main.querySelectorAll('.enter-hero, .enter-section').forEach(element =>
        element.classList.remove('enter-hero', 'enter-section')
      );
      main.classList.remove('enter-page');
    };
    preference.addEventListener('change', stop);
    return () => {
      observer.disconnect();
      preference.removeEventListener('change', stop);
    };
  }, [pathname]);
}
