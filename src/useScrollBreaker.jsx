import { useEffect } from 'react';

export function useScrollBreaker(lenisRef) {
  useEffect(() => {
    const lenis = lenisRef.current;
    const desktop = matchMedia('(min-width: 768px) and (pointer: fine)');
    const header = document.querySelector('header');
    const headings = [...document.querySelectorAll('[data-scroll-stop]')];
    let previous = window.scrollY;
    let pauseTimer;
    let paused = false;

    function onScroll({ scroll, isScrolling }) {
      const from = previous;
      previous = scroll;
      if (paused || !desktop.matches || isScrolling !== 'smooth' || from === scroll) return;

      const inset = header.getBoundingClientRect().bottom + 16;
      const down = scroll > from;
      const ordered = down ? headings : [...headings].reverse();
      for (const heading of ordered) {
        const stop = Math.round(heading.getBoundingClientRect().top + window.scrollY - inset);
        if (!(down ? from < stop && scroll >= stop : from > stop && scroll <= stop)) continue;
        paused = true;
        lenis.scrollTo(stop, { immediate: true, force: true });
        previous = stop;
        lenis.stop();
        pauseTimer = setTimeout(() => {
          lenis.start();
          paused = false;
        }, 380);
        break;
      }
    }
    lenis.on('scroll', onScroll);
    return () => {
      lenis.off('scroll', onScroll);
      clearTimeout(pauseTimer);
      if (paused) lenis.start();
    };
  }, [lenisRef]);
}
