import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import ParticleField from './components/ParticleField';
import MouseGlow from './components/MouseGlow';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import TimelineSection from './components/TimelineSection';
import ContactSection from './components/ContactSection';

export default function App() {
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = (e) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  return (
    <MotionConfig reducedMotion={reducedMotion ? 'always' : 'user'}>
      <div className={`relative min-h-screen bg-[#040814] text-slate-100 ${reducedMotion ? 'reduce-motion' : ''}`}>
        {/* Global Subtle Particle & Constellation Field */}
        <ParticleField reducedMotion={reducedMotion} />

        {/* Subtle Mouse-Following Ambient Spotlight */}
        <MouseGlow reducedMotion={reducedMotion} />

        {/* Sticky Glass Navigation */}
        <Navbar reducedMotion={reducedMotion} />

        {/* Main Content Flow */}
        <main className="relative z-20">
          <HeroSection reducedMotion={reducedMotion} />
          <AboutSection reducedMotion={reducedMotion} />
          <SkillsSection reducedMotion={reducedMotion} />
          <ProjectsSection reducedMotion={reducedMotion} />
          <TimelineSection reducedMotion={reducedMotion} />
          <ContactSection reducedMotion={reducedMotion} />
        </main>
      </div>
    </MotionConfig>
  );
}
