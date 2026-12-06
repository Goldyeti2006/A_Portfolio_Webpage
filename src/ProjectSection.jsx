import { lazy, Suspense, useState, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';
import ProjectFolder from './ProjectFolder';
const ESP32ProjectSection = lazy(() => import('./ESP32ProjectSection'));
import './index.css';
import { projects, repoUrl } from './projects';
import CyclingText from './CyclingText';
export default function ProjectsSection() {
  const [popup, setPopup] = useState(null);
  const lastPopupRef = useRef(null); // ← retains last data during exit
  const popupRef = useRef(null);

  const movePopup = useCallback((e) => {
    if (popupRef.current) {
      popupRef.current.style.left = (e.clientX + 24) + 'px';
      popupRef.current.style.top  = (e.clientY - 80) + 'px';
    }
  }, []);

  const makePreview = (item) => ({
    onEnter: (e) => { 
      lastPopupRef.current = item; // ← save before setting
      setPopup(item); 
      movePopup(e); 
    },
    onMove:  (e) => { movePopup(e); },
    onLeave: ()  => { setPopup(null); }, // lastPopupRef still has the data
  });

  // Use lastPopupRef for visuals — never goes null
  const displayData = popup || lastPopupRef.current;

  return (
    <div className="text-left p-6 text-[#fffdd0]">
        <div className="h-20 mt-4 flex text-6xl items-center justify-center text-[#FF3831]">~~~~~</div>
        <div data-scroll-stop className="text-4xl md:text-5xl font-bold mb-12 flex flex-col md:flex-row items-center justify-center gap-3">
          <CyclingText words={['Projects' , 'Experiences' , 'lessons']}  className="text-6xl font-bold text-center text-[#FF3831]" direction='up'/>
           <span className="shrink-0 whitespace-nowrap text-6xl font-bold"> I've</span>
           <CyclingText words={[' built',' developed', 'learned']}  className="text-6xl font-bold text-center" direction='down'/></div>
      {projects.map(project => (
        <ProjectFolder key={project.repo} title={project.title}
          preview={makePreview({ color: project.color, tag: project.tag, image: project.cover })}>
          <div className="grid gap-8 border border-white/20 px-4 py-6 lg:grid-cols-2">
            <div className="min-w-0 text-white">
              <h3 className="mb-3 text-2xl font-bold">{project.tag}</h3>
              <p className="mb-5 leading-relaxed text-gray-300">{project.pitch}</p>
              <h4 className="mb-2 border-b border-gray-600 pb-1 text-lg">Inside the project</h4>
              <ul className="mb-4 list-disc space-y-2 pl-5">{project.details.map(detail => <li key={detail}>{detail}</li>)}</ul>
              <p className="mb-6 text-sm text-gray-300">{project.stack}</p>
              <div className="flex flex-wrap gap-4">
                {project.demo && <a className="rounded-lg bg-gray-800 px-5 py-2 hover:underline" href={project.demo}>Open viewer ↗</a>}
                <a className="rounded-lg bg-gray-800 px-5 py-2 hover:underline" href={repoUrl + project.repo}>Source code ↗</a>
              </div>
            </div>
            <div>
              {project.video
                ? <video className="w-full rounded-lg" controls playsInline preload="none" poster={project.cover} src={project.video} />
                : <img className="w-full rounded-lg object-contain" src={project.image || project.cover} alt={project.alt} loading="lazy" />}
            </div>
            {project.repo === 'Twiny' && <div className="lg:col-span-2"><Suspense fallback={<p>Loading hardware scene…</p>}><ESP32ProjectSection /></Suspense></div>}
          </div>
        </ProjectFolder>
      ))}
      <details className="border-t border-gray-800 py-6">
        <summary className="cursor-pointer text-xl">Explore more</summary>
        <ul className="mt-4 space-y-3">
          <li><a className="underline" href={repoUrl + 'Termsassist'}>TermAssist</a> — context-aware terminal references</li>
          <li><a className="underline" href={repoUrl + 'My-CTF-Journey'}>Security lab write-ups</a> — challenge notes and investigations</li>
          <li><a className="underline" href="https://github.com/Goldyeti2006?tab=repositories">Browse all repositories ↗</a></li>
        </ul>
      </details>

      {createPortal(
        <div
          ref={popupRef}
          className="fixed pointer-events-none z-[999] rounded-2xl overflow-hidden
                     flex flex-col items-center justify-center gap-3 p-6
                     min-w-[180px] min-h-[160px]"
          style={{
            background: displayData?.color,  // ← always has a color
            willChange: 'transform',
            transformOrigin: 'top left',
            transform: popup
              ? 'perspective(600px) scale(1) rotateX(0deg) rotateY(0deg)'
              : 'perspective(600px) scale(0.3) rotateX(40deg) rotateY(-30deg)',
            opacity: popup ? 1 : 0,
            transition: popup
              ? 'transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.1s ease'
              : 'transform 0.2s cubic-bezier(0.55, 0, 1, 0.45), opacity 0.2s ease 0.05s',
          }}
        >
          {displayData?.image && (
            <img src={displayData.image} alt="" className="w-28 h-auto object-contain" />
          )}
          {displayData?.tag && (
            <span className="rounded-full px-4 py-1 text-sm border border-white/20 text-white/70">
              {displayData.tag}
            </span>
          )}
        </div>,
        document.body
      )}
    </div>
  );
}