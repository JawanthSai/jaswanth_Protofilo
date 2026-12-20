import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  Check,
  Copy,
  Database,
  ExternalLink,
  Layers,
  Mail,
  Sparkles,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import Floating3DGeometry from './Floating3DGeometry';
import { LinkedInIcon } from './Icons';

export default function HeroSection({ reducedMotion }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (reducedMotion) return;
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [reducedMotion]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden bg-transparent pb-20 pt-28 sm:pt-32"
    >
      {/* Hero Distinct Background: Midnight Navy + Animated Blue-Violet Gradient Mesh + Tech Grid */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="bg-tech-grid absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_80%)]" />

        <div
          className="animate-mesh-slow absolute -left-32 top-[-10%] h-[520px] w-[520px] rounded-full opacity-40 blur-[120px]"
          style={{ background: 'radial-gradient(circle, #2563EB 0%, rgba(37,99,235,0) 72%)' }}
        />
        <div
          className="animate-mesh-reverse absolute -right-24 top-[10%] h-[580px] w-[580px] rounded-full opacity-40 blur-[130px]"
          style={{ background: 'radial-gradient(circle, #7C3AED 0%, rgba(124,58,237,0) 72%)' }}
        />
        <div
          className="animate-mesh-slow absolute bottom-[-12%] left-[35%] h-[420px] w-[420px] rounded-full opacity-30 blur-[120px]"
          style={{ background: 'radial-gradient(circle, #06B6D4 0%, rgba(6,182,212,0) 72%)' }}
        />
      </div>

      {/* Floating 3D Geometric Elements & Light Trails */}
      <Floating3DGeometry reducedMotion={reducedMotion} />

      <div className="relative z-20 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column — Typography & CTAs */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="order-2 text-center lg:order-1 lg:col-span-7 lg:text-left"
          >
            {/* Status Pill */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3.5 py-1.5 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
              </span>
              <span className="font-mono text-xs font-medium tracking-wide text-cyan-200">
                Associate Software Engineer @ NeuroPi.ai
              </span>
            </div>

            {/* Main Bold Name Typography */}
            <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-[3.9rem] xl:leading-[1.08]">
              <span className="mb-2 block text-lg font-medium tracking-normal text-slate-300 sm:text-xl">
                Hello, I&apos;m
              </span>
              <span className="text-gradient-futuristic">{PROFILE.displayName}</span>
            </h1>

            {/* Animated Professional Headline */}
            <div className="mt-4 flex min-h-[38px] items-center justify-center lg:justify-start">
              <div className="inline-flex items-center gap-2.5 rounded-xl border border-white/10 bg-slate-900/60 px-3.5 py-1.5 backdrop-blur-md">
                <Sparkles className="h-4 w-4 shrink-0 text-violet-400" />
                <div className="relative h-6 overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={PROFILE.roles[roleIndex]}
                      initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reducedMotion ? false : { opacity: 0, y: -12 }}
                      transition={{ duration: 0.35, ease: 'easeOut' }}
                      className="block font-display text-base font-semibold tracking-wide text-cyan-200 sm:text-lg"
                    >
                      {PROFILE.roles[roleIndex]}
                    </motion.span>
                  </AnimatePresence>
                </div>
              </div>
            </div>

            {/* Value Statement */}
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg lg:mx-0">
              {PROFILE.tagline}
            </p>

            {/* Primary & Secondary Actions */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5 lg:justify-start">
              <button
                type="button"
                onClick={() => scrollTo('experience')}
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_0_30px_-5px_rgba(59,130,246,0.7)] transition duration-300 hover:scale-[1.02] hover:shadow-[0_0_36px_-2px_rgba(56,189,248,0.85)]"
              >
                <span>Experience &amp; Projects</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo('contact')}
                className="glass-pill inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-slate-100 transition duration-300 hover:border-cyan-400/50 hover:bg-slate-800/70"
              >
                <Mail className="h-4 w-4 text-cyan-300" />
                <span>Get In Touch</span>
              </button>

              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-4 py-3 text-xs font-medium text-slate-300 transition hover:border-violet-400/40 hover:text-white"
                title="Copy email address"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span className="text-emerald-300">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-slate-400" />
                    <span>{PROFILE.email}</span>
                  </>
                )}
              </button>
            </div>

            {/* Tech Signal Strip */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5 lg:justify-start">
              {['C#', '.NET', 'Java', 'React', 'JavaScript', 'PostgreSQL', 'Swagger API'].map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-white/10 bg-slate-900/55 px-2.5 py-1 font-mono text-[11px] text-slate-300 backdrop-blur-sm"
                >
                  {tech}
                </span>
              ))}
              <a
                href={PROFILE.freelanceAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-[11px] text-emerald-300 transition hover:border-emerald-400/60 hover:text-white"
              >
                <span>Live Freelance App</span>
                <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg border border-blue-400/25 bg-blue-500/10 px-2.5 py-1 font-mono text-[11px] text-blue-300 transition hover:border-blue-400/50 hover:text-white"
              >
                <LinkedInIcon className="h-3.5 w-3.5" />
                <span>LinkedIn</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column — Main Visual Focus: Cleanly Framed Portrait with Gradient Glow & Outer Chips */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 flex justify-center lg:order-2 lg:col-span-5"
          >
            <div className="relative flex items-center justify-center">
              {/* Multi-Stop Gradient Aura Behind Photograph */}
              <div
                aria-hidden="true"
                className="animate-pulse-aura absolute -inset-8 rounded-full opacity-80 blur-3xl"
                style={{
                  background:
                    'conic-gradient(from 120deg at 50% 50%, rgba(6, 182, 212, 0.58), rgba(59, 130, 246, 0.55), rgba(139, 92, 246, 0.68), rgba(6, 182, 212, 0.58))',
                }}
              />

              {/* Rotating Orbital Light Rings */}
              <div
                aria-hidden="true"
                className="animate-spin-slow absolute -inset-5 rounded-full border border-dashed border-cyan-400/25"
              />
              <div
                aria-hidden="true"
                className="animate-spin-reverse absolute -inset-10 hidden rounded-full border border-violet-400/20 sm:block"
              />

              {/* 3D Tilted Orbital Ring */}
              <div
                aria-hidden="true"
                className="perspective-800 pointer-events-none absolute -inset-8 hidden sm:block"
              >
                <div className="orbit-ring-3d h-full w-full rounded-full border border-cyan-300/20 shadow-[0_0_24px_rgba(56,189,248,0.18)]" />
              </div>

              {/* Sculpted Glass Portrait Frame */}
              <div className="relative h-[340px] w-[275px] overflow-hidden rounded-[2rem] border border-white/20 bg-slate-900/80 p-2 shadow-[0_25px_70px_-15px_rgba(6,182,212,0.45)] backdrop-blur-xl sm:h-[405px] sm:w-[330px]">
                <div className="relative h-full w-full overflow-hidden rounded-[1.5rem] bg-gradient-to-b from-slate-800 to-[#060B1A]">
                  <img
                    src={PROFILE.photos.hero}
                    alt={`${PROFILE.displayName} — Associate Software Engineer`}
                    className="h-full w-full scale-[1.12] origin-[42%_38%] object-cover brightness-[0.98] contrast-[1.06] transition-transform duration-700 hover:scale-[1.17]"
                  />
                  {/* Dark Midnight Vignette & Bottom Caption Readability Overlay */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(4,8,20,0.18) 0%, rgba(4,8,20,0.0) 45%, rgba(4,8,20,0.86) 100%)',
                    }}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-[1.5rem] ring-1 ring-inset ring-white/15"
                  />

                  {/* Portrait Caption Plate */}
                  <div className="absolute bottom-3 left-3 right-3 rounded-xl border border-white/15 bg-[#040814]/80 px-3.5 py-2.5 backdrop-blur-md">
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <p className="font-display text-xs font-semibold text-white">
                          {PROFILE.fullName}
                        </p>
                        <p className="font-mono text-[10px] text-cyan-300">
                          Associate Software Engineer • NeuroPi.ai
                        </p>
                      </div>
                      <span className="rounded-md border border-emerald-400/30 bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-medium text-emerald-300">
                        Active
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Clean Outer Floating Stack Badges (positioned outside face/torso) */}
              <div className="glass-pill animate-float-gentle absolute -left-14 bottom-24 hidden items-center gap-2 rounded-2xl px-3 py-2 xl:flex">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-cyan-500/20 text-cyan-300">
                  <Layers className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-display text-xs font-semibold text-white">Full Stack</p>
                  <p className="font-mono text-[10px] text-slate-400">C# • .NET • React</p>
                </div>
              </div>

              <div
                className="glass-pill animate-float-gentle absolute -right-14 top-12 hidden items-center gap-2 rounded-2xl px-3 py-2 xl:flex"
                style={{ animationDelay: '1.8s' }}
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-500/20 text-blue-300">
                  <Database className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-display text-xs font-semibold text-white">Data &amp; APIs</p>
                  <p className="font-mono text-[10px] text-slate-400">PostgreSQL • Swagger</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Cue */}
        <div className="mt-14 flex justify-center lg:mt-16">
          <button
            type="button"
            onClick={() => scrollTo('about')}
            aria-label="Scroll to About section"
            className="group inline-flex flex-col items-center gap-1.5 text-xs font-medium text-slate-400 transition hover:text-cyan-300"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.22em]">Scroll to Explore</span>
            <span className="flex h-8 w-5 items-start justify-center rounded-full border border-white/20 p-1">
              <ArrowDown className="h-3 w-3 animate-bounce text-cyan-400" />
            </span>
          </button>
        </div>
      </div>

      {/* Smooth Transition Bridge to About Section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-b from-transparent to-[#0A0F1C]"
      />
    </section>
  );
}
