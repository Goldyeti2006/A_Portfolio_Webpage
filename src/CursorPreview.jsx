import { useLayoutEffect, useRef } from 'react';
import './CursorPreview.css';

export const desktopPointer = '(min-width: 768px) and (hover: hover) and (pointer: fine)';

export default function CursorPreview({ ready, activate }) {
  const ghost = useRef(null);
  const hint = useRef(null);

  const shield = useRef(null);

  useLayoutEffect(() => {
    if (!ready) return;
    const media = matchMedia(desktopPointer);
    const rune = document.querySelector('#xray-switch');
    const surface = document.querySelector('.hero-surface');
    const tip = hint.current;
    const dot = ghost.current;
    const gate = shield.current;
    gate.hidden = true;
    let idleTimer;
    let animation;
    let point;
    let lastTarget;
    let teaching = false;

    function stopDemo() {
      animation?.cancel();
      animation = null;
      teaching = false;
      dot.hidden = true;
      gate.hidden = true;
    }
    function idle() {
      clearTimeout(idleTimer);
      tip.hidden = true;
      if (!point || !media.matches || teaching) return;
      idleTimer = setTimeout(() => {
        if (document.hidden || lastTarget?.closest('button,a,input,textarea,select,[contenteditable=true]')) return;
        if (scrollY + innerHeight >= document.documentElement.scrollHeight - 3) return;
        tip.style.left = Math.min(innerWidth - 88, point.x + 16) + 'px';
        tip.style.top = Math.min(innerHeight - 34, point.y + 19) + 'px';
        tip.hidden = false;
      }, 4200);
    }
    function move(e) {
      if (teaching) return;
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      point = { x: e.clientX, y: e.clientY };
      lastTarget = e.target;
      idle();
    }
    function reset() {
      stopDemo();
      point = null;
      idle();
    }
    function scrollActivity() {
      stopDemo();
      if (point) lastTarget = document.elementFromPoint(point.x, point.y);
      idle();
    }
    function leave(e) { if (!teaching && !e.relatedTarget) reset(); }
    if (media.matches && !matchMedia('(prefers-reduced-motion: reduce)').matches &&
        !scrollY && !location.hash && rune.getAttribute('aria-pressed') === 'false') {
      const box = rune.getBoundingClientRect();
      const x = box.left + box.width / 2;
      const y = box.top + box.height / 2;
      teaching = true;
      gate.hidden = false;
      dot.hidden = false;
      dot.style.left = (x - 2) + 'px';
      dot.style.top = (y - 2) + 'px';
      animation = dot.animate([
        { transform: 'translate(70px, 110px)', opacity: 0 },
        { transform: 'translate(55px, 90px)', opacity: 1, offset: .22 },
        { transform: 'translate(0, 0)', opacity: 1, offset: .76 },
        { transform: 'scale(.72)', opacity: 1, offset: .89 },
        { transform: 'scale(1)', opacity: 1 },
      ], { duration: 1450, easing: 'ease-in-out' });
      animation.onfinish = () => {
        activate(true);
        const bounds = surface.getBoundingClientRect();
        surface.style.setProperty('--lens-x', (point?.x ?? x) - bounds.left + 'px');
        surface.style.setProperty('--lens-y', (point?.y ?? y) - bounds.top + 'px');
        stopDemo();
        idle();
      };
    }
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerout', leave);
    const interruptions = ['keydown', 'blur', 'resize'];
    interruptions.forEach(type => window.addEventListener(type, reset, { passive: true }));
    window.addEventListener('scroll', scrollActivity, { passive: true });
    media.addEventListener('change', reset);
    return () => {
      reset();
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerout', leave);
      interruptions.forEach(type => window.removeEventListener(type, reset));
      window.removeEventListener('scroll', scrollActivity);
      media.removeEventListener('change', reset);
    };
  }, [ready, activate]);

  return <div aria-hidden="true">
    <div ref={shield} className="cursor-input-shield" data-lenis-prevent hidden={ready} />
    <span className="cursor-demo" ref={ghost} hidden />
    <span className="cursor-idle" ref={hint} hidden>↓ Scroll</span>
  </div>;
}
