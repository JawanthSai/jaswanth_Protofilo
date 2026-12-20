import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import AtmosphericSky from './components/AtmosphericSky';
import AtmosphereDock from './components/AtmosphereDock';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ProjectsSection from './components/ProjectsSection';
import AboutSection from './components/AboutSection';
import TimelineSection from './components/TimelineSection';
import SkillsSection from './components/SkillsSection';
import ContactSection from './components/ContactSection';
import PlayCanvas from './components/PlayCanvas';

function resolveSkyFromHour(hour) {
  if (hour >= 5 && hour < 8) return 'dawn';
  if (hour >= 8 && hour < 17) return 'day';
  if (hour >= 17 && hour < 19) return 'dawn';
  return 'night';
}

export default function App() {
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );
  const [selectedSkyMode, setSelectedSkyMode] = useState('live');
  const [currentHour, setCurrentHour] = useState(() => new Date().getHours());
  const [viewMode, setViewMode] = useState('portfolio');
  const [contactOpen, setContactOpen] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = (e) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHour(new Date().getHours());
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  const activeSky =
    selectedSkyMode === 'live' ? resolveSkyFromHour(currentHour) : selectedSkyMode;

  return (
    <MotionConfig reducedMotion={reducedMotion ? 'always' : 'user'}>
      <div className="sky-app" data-sky={activeSky}>
        {/* Pure Living Sky (auto-switches Day / Dawn / Night based on visitor's local time) */}
        <AtmosphericSky mode={activeSky} reducedMotion={reducedMotion} />

        {/* Floating Top-Left Tab Pill Switcher (Work | About | Experience | Canvas) */}
        <Navbar
          reducedMotion={reducedMotion}
          viewMode={viewMode}
          onChangeView={(mode) => {
            setViewMode(mode);
            window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
          }}
        />

        {/* Top-Right Live Visitor Time & Sky Switcher + Bottom Edge-Fade Blur */}
        <AtmosphereDock
          selectedMode={selectedSkyMode}
          activeSky={activeSky}
          onChangeMode={setSelectedSkyMode}
          hideEdgeFade={viewMode === 'canvas'}
        />

        {/* Main Content: Centered 748px Editorial Flow or Draggable Canvas */}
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
