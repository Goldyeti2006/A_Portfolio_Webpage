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

    function releasePause() {
      if (!paused) return;
      clearTimeout(pauseTimer);
      paused = false;
      lenis.start();
    }

    function onWheelIntent({ deltaY }) {
      // Lenis emits this before deciding whether to discard a paused wheel event.
      if (deltaY < 0) releasePause();
    }

    function onScroll({ scroll, isScrolling }) {
      const from = previous;
      previous = scroll;
      if (paused || !desktop.matches || isScrolling !== 'smooth' || scroll <= from) return;

      const inset = header.getBoundingClientRect().bottom + 16;
      for (const heading of headings) {
        const stop = Math.round(heading.getBoundingClientRect().top + window.scrollY - inset);
        if (from >= stop || scroll < stop) continue;
        paused = true;
        lenis.scrollTo(stop, { immediate: true, force: true });
        previous = stop;
        lenis.stop();
        pauseTimer = setTimeout(releasePause, 380);
        break;
      }
    }
    lenis.on('scroll', onScroll);
    lenis.on('virtual-scroll', onWheelIntent);
    return () => {
      lenis.off('scroll', onScroll);
      lenis.off('virtual-scroll', onWheelIntent);
      releasePause();
    };
  }, [lenisRef]);
}
