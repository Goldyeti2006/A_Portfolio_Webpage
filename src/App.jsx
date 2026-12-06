import { useEffect, useState, useRef, useCallback } from 'react';
import Header from './Header';
import CursorPreview, { desktopPointer } from './CursorPreview';
import Home from './Home';
import HeroReveal from './HeroReveal';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Contact from './Contact';
import LoadingScreen from './LoadingScreen';
import PageTransition from './PageTransition';
import { useScrollBreaker } from './useScrollBreaker';
import './index.css';
import AboutMe from './Aboutme';
import ProjectsSection from './ProjectSection';
import Marquee from './marquee';
gsap.registerPlugin(ScrollTrigger);

function App() {
  const [isXRayActive, setIsXRayActive] = useState(() => !matchMedia(desktopPointer).matches);
  const [isLoading, setIsLoading] = useState(() => !window.matchMedia("(max-width: 767px), (prefers-reduced-motion: reduce)").matches);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [pendingTarget, setPendingTarget] = useState(null);
  const lenisRef = useRef(null);
  const handleLoadingComplete = useCallback(() => setIsLoading(false), []);
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 2, 
    });

    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0, 0);
    return () => {
      lenis.destroy();
      gsap.ticker.remove(tick);
    };
  }, []);
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > window.innerHeight * 0.8) setIsXRayActive(false);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  useScrollBreaker(lenisRef);

  return (
 <div 
    className="relative w-full no-scrollbar"
    data-cursor-preview={isXRayActive ? 'on' : 'off'}
  >
    <CursorPreview ready={!isLoading} activate={setIsXRayActive} />
    {isLoading && <LoadingScreen onComplete={handleLoadingComplete} />}
   <PageTransition 
      isTriggered={isTransitioning} 
      
      // 1. When the screen is fully black, THIS runs to instantly jump the page
      onCover={() => {
        if (pendingTarget) {
          const target = document.querySelector(pendingTarget);
          if (target) {
            window.scrollTo({
              top: target.offsetTop,
              behavior: 'instant' 
            });
          }
        }
      }}
      
      // 2. When the animation finishes, reset the states
      onComplete={() => {
        setIsTransitioning(false);
        setPendingTarget(null);
      }} 
    />
    {/* 2. THE HEADER: Now outside the sticky div. It gets mousePos and stays on top. */}
    <Header 
      isXRayActive={isXRayActive} 
      toggleXRay={() => setIsXRayActive(!isXRayActive)} 
      startTransition={(targetId) => { setIsTransitioning(true); setPendingTarget(targetId); }}
      isLoading={isLoading} 
    />

    {/* 3. THE HERO: Stays sticky in the background. */}
    <div className='sticky top-0 h-[100dvh] z-0'>
       <HeroReveal isXRayActive={isXRayActive} />
    </div>
    <div id="home" className="relative z-10 max-w-7xl bg-[#121212] max-w-[90%] mx-auto px-6">  {/* ← keep open */}
      <a className="pull-tab" href="#home" aria-label="Continue to the introduction"
         onPointerDown={e => { if (e.pointerType === 'mouse') e.currentTarget.setPointerCapture(e.pointerId); }}
         onPointerUp={e => { if (e.pointerType === 'mouse' && e.clientY < e.currentTarget.getBoundingClientRect().top) document.getElementById('home').scrollIntoView(); }}
         draggable={false}>
        <span aria-hidden="true">↑</span> Explore
      </a>
      <Home startTransition={(targetId) => { 
        setIsTransitioning(true); 
        setPendingTarget(targetId); 
      }}/>
    </div>
    <div id="about" className="relative z-10 bg-[#121212] max-w-[90%] mx-auto px-6 min-h-screen">
      <AboutMe />
    </div>
     <div id="Projects" className="relative z-10 bg-[#121212] max-w-[90%] mx-auto px-6 min-h-screen">
    <ProjectsSection />  {/* ← no space after < */}
     </div>
     <Marquee />
    <div id="contact" className="relative z-10 bg-[#121212] flex items-center justify-center">
      <Contact />
    </div>

  </div>
);
}

export default App;
