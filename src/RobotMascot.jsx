import { useEffect, useRef } from 'react';
import './RobotMascot.css';

export default function RobotMascot() {
  const bot = useRef(null);
  useEffect(() => {
    const element = bot.current;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    function aim(event) {
      if (motion.matches) return;
      const rect = element.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > innerHeight) return;
      const x = Math.tanh((event.clientX - rect.left - rect.width / 2) / 180);
      const y = Math.tanh((event.clientY - rect.top - rect.height / 3) / 150);
      element.style.setProperty('--turn', x * 22 + 'deg');
      element.style.setProperty('--tilt', -y * 15 + 'deg');
      element.style.setProperty('--dx', x * 9 + 'px');
      element.style.setProperty('--dy', y * 5 + 'px');
    }
    window.addEventListener('pointermove', aim, { passive: true });
    window.addEventListener('pointerdown', aim, { passive: true });
    return () => {
      window.removeEventListener('pointermove', aim);
      window.removeEventListener('pointerdown', aim);
    };
  }, []);
  return (
    <div className="robot-stage" role="img" aria-label="A little cream-colored robot with a glowing red antenna">
      <div className="robot" ref={bot}>
        <div className="robot-body"><i /></div>
        <div className="robot-head"><div className="robot-visor"><div className="robot-eyes" /></div></div>
      </div>
    </div>
  );
}
