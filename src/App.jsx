import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import AtmosphericSky from './components/AtmosphericSky';
import AtmosphereDock from './components/AtmosphereDock';
import ParticleField from './components/ParticleField';
import MouseGlow from './components/MouseGlow';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import TimelineSection from './components/TimelineSection';
import ContactSection from './components/ContactSection';
import PlayCanvas from './components/PlayCanvas';

export default function App() {
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );
  const [skyMode, setSkyMode] = useState('aurora');
  const [viewMode, setViewMode] = useState('portfolio');

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = (e) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  return (
    <MotionConfig reducedMotion={reducedMotion ? 'always' : 'user'}>
      <div className={`relative min-h-screen bg-[#040814] text-slate-100 ${reducedMotion ? 'reduce-motion' : ''}`}>
        {/* Living Night Sky Atmosphere (Aurora / Rain / Clear) */}
        <AtmosphericSky mode={skyMode} reducedMotion={reducedMotion} />

        {/* Global Subtle Particle & Constellation Field */}
        <ParticleField reducedMotion={reducedMotion} />

        {/* Desktop-only Mouse-Following Reflective Spotlight & Trail */}
        <MouseGlow reducedMotion={reducedMotion} />

        {/* Sticky Glass Navigation with Work / Canvas Switcher */}
        <Navbar
          reducedMotion={reducedMotion}
          viewMode={viewMode}
          onChangeView={(mode) => {
            setViewMode(mode);
            window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
          }}
        />

        {/* Main View: Portfolio Scroll Flow or Draggable Canvas Playground */}
        {viewMode === 'canvas' ? (
          <PlayCanvas />
        ) : (
          <main className="relative z-20">
            <HeroSection reducedMotion={reducedMotion} />
            <AboutSection reducedMotion={reducedMotion} />
            <SkillsSection reducedMotion={reducedMotion} />
            <ProjectsSection reducedMotion={reducedMotion} />
            <TimelineSection reducedMotion={reducedMotion} />
            <ContactSection reducedMotion={reducedMotion} />
          </main>
        )}

        {/* Bottom Edge-Fade Blur & Floating Atmosphere Dock */}
        <AtmosphereDock
          mode={skyMode}
          onChangeMode={setSkyMode}
          hideEdgeFade={viewMode === 'canvas'}
        />
      </div>
    </MotionConfig>
  );
}
