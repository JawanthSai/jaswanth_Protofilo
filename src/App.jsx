import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import AtmosphericSky from './components/AtmosphericSky';
import AtmosphereDock from './components/AtmosphereDock';
import MouseGlow from './components/MouseGlow';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ProjectsSection from './components/ProjectsSection';
import AboutSection from './components/AboutSection';
import TimelineSection from './components/TimelineSection';
import SkillsSection from './components/SkillsSection';
import ContactSection from './components/ContactSection';
import PlayCanvas from './components/PlayCanvas';

export default function App() {
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );
  const [skyMode, setSkyMode] = useState('night');
  const [viewMode, setViewMode] = useState('portfolio');
  const [contactOpen, setContactOpen] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = (e) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  return (
    <MotionConfig reducedMotion={reducedMotion ? 'always' : 'user'}>
      <div className="sky-app" data-sky={skyMode}>
        {/* Full-screen Living Sky (Night Aurora / Dawn / Day Clouds / Rain) */}
        <AtmosphericSky mode={skyMode} reducedMotion={reducedMotion} />

        {/* Desktop-only Mouse-Following Reflective Spotlight & Trail */}
        <MouseGlow reducedMotion={reducedMotion} />

        {/* Floating Top-Left Tab Pill Switcher (Work | About | Experience | Canvas) */}
        <Navbar
          reducedMotion={reducedMotion}
          viewMode={viewMode}
          onChangeView={(mode) => {
            setViewMode(mode);
            window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
          }}
        />

        {/* Top-Right Weather / Sky Chip & Bottom Edge-Fade Blur */}
        <AtmosphereDock
          mode={skyMode}
          onChangeMode={setSkyMode}
          hideEdgeFade={viewMode === 'canvas'}
        />

        {/* Main Content: Centered 716px Editorial Flow or Draggable Canvas */}
        {viewMode === 'canvas' ? (
          <PlayCanvas />
        ) : (
          <main className="relative z-10">
            <HeroSection
              reducedMotion={reducedMotion}
              onOpenCanvas={() => {
                setViewMode('canvas');
                window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
              }}
              onOpenContact={() => setContactOpen(true)}
            />
            <ProjectsSection reducedMotion={reducedMotion} />
            <AboutSection reducedMotion={reducedMotion} />
            <TimelineSection reducedMotion={reducedMotion} />
            <SkillsSection reducedMotion={reducedMotion} />
            <ContactSection
              reducedMotion={reducedMotion}
              contactOpen={contactOpen}
              setContactOpen={setContactOpen}
            />
          </main>
        )}
      </div>
    </MotionConfig>
  );
}
