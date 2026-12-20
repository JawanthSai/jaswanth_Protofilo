import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Code2, ExternalLink, Layers } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const PHRASES = [
  'and build cool stuff.',
  'and ship in C# & .NET.',
  'and hit boundaries on the pitch.',
];

/**
 * thoufik.space-style centered editorial intro hero (max-width 716px)
 * with glint JK monogram, portrait avatar, changing gradient phrase,
 * inline frosted tags, and primary/secondary pills.
 */
export default function HeroSection({ reducedMotion, onOpenCanvas, onOpenContact }) {
  const [phraseIdx, setPhraseIdx] = useState(0);

  useEffect(() => {
    if (reducedMotion) return;
    const t = setInterval(() => {
      setPhraseIdx((p) => (p + 1) % PHRASES.length);
    }, 3200);
    return () => clearInterval(t);
  }, [reducedMotion]);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
  };

  return (
    <section
      id="hero"
      aria-labelledby="sky-intro-title"
      className="mx-auto max-w-[748px] px-6 pb-20 pt-28 sm:pb-28 sm:pt-36"
    >
      {/* Top Row: Glint JK Monogram + Editorial Portrait */}
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
        className="mb-8 flex items-center justify-between gap-4"
      >
        <div
          className="sky-hero-logo h-12 w-12 rounded-2xl border border-[var(--sky-border)] bg-[var(--sky-glass)] shadow-md backdrop-blur-md"
          title="Jaswanth Sai Kolla"
        >
          <span className="text-base font-bold tracking-tight">{PROFILE.initials}</span>
        </div>

        <div className="sky-glass-card flex items-center gap-3 rounded-full py-1.5 pl-1.5 pr-4">
          <img
            src={PROFILE.photos.hero}
            alt={PROFILE.displayName}
            className="h-10 w-10 rounded-full object-cover object-[42%_22%]"
          />
          <div className="text-left">
            <p className="text-xs font-semibold leading-tight">{PROFILE.displayName}</p>
            <p className="text-[11px] opacity-75">Full Stack Developer</p>
          </div>
        </div>
      </motion.div>

      {/* Main Greeting Headline */}
      <motion.h1
        id="sky-intro-title"
        initial={reducedMotion ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.05 }}
        className="text-[clamp(34px,5vw,46px)] font-medium leading-[1.15] tracking-[-0.045em]"
      >
        Hi, I&apos;m Jaswanth.
      </motion.h1>

      {/* Positioning Line with Animated Gradient Phrase */}
      <motion.p
        initial={reducedMotion ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.12 }}
        className="mt-4 text-lg leading-[1.55] sm:text-[21px]"
      >
        I&apos;m a Full Stack Developer building in{' '}
        <span className="font-medium">C#, .NET, React &amp; PostgreSQL</span>{' '}
        <span className="inline-grid align-baseline">
          <AnimatePresence mode="wait">
            <motion.span
              key={PHRASES[phraseIdx]}
              initial={reducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? false : { opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              className="sky-changing-phrase font-semibold"
            >
              {PHRASES[phraseIdx]}
            </motion.span>
          </AnimatePresence>
        </span>
      </motion.p>

      {/* Editorial Story Paragraphs with Inline Frosted Badges */}
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.18 }}
        className="mt-10 max-w-[640px] space-y-5 text-[16px] leading-[1.7] opacity-90 sm:text-[17px]"
      >
        <p>
          Part-time coder, full-time cricketer turning coffee into{' '}
          <button
            type="button"
            onClick={() => scrollTo('skills')}
            className="sky-inline-tag text-[15px] font-medium"
          >
            <Code2 className="h-3.5 w-3.5" />
            <span>C# &amp; .NET</span>
          </button>{' '}
          code and bugs into life lessons. Eat. Sleep. Code. Debug. Repeat.
        </p>

        <p>
          Right now at{' '}
          <button
            type="button"
            onClick={() => scrollTo('experience')}
            className="sky-inline-tag text-[15px] font-medium"
          >
            <Layers className="h-3.5 w-3.5" />
            <span>NeuroPi.ai</span>
          </button>{' '}
          since June as an Associate Software Engineer, and shipping freelance apps like{' '}
          <a
            href={PROFILE.freelanceAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="sky-inline-tag text-[15px] font-medium"
          >
            <span>Freelance Portal</span>
            <ExternalLink className="h-3 w-3" />
          </a>
          . My code works perfectly... until someone asks me to explain it!
        </p>
      </motion.div>

      {/* Primary & Secondary Pills (like thoufik.space sky-story-links) */}
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.24 }}
        className="mt-10 flex flex-wrap items-center gap-3"
      >
        <button
          type="button"
          onClick={() => {
            scrollTo('contact');
            if (onOpenContact) onOpenContact();
          }}
          className="sky-pill-primary sky-talk-btn inline-flex h-12 items-center gap-2.5 px-6 text-sm font-medium"
        >
          <span>Let&apos;s talk</span>
          <span className="sky-swap" aria-hidden="true">
            <span className="sky-swap-a">
              <ArrowRight className="h-4 w-4" />
            </span>
            <span className="sky-swap-b">
              <ArrowRight className="h-4 w-4" />
            </span>
          </span>
        </button>

        <button
          type="button"
          onClick={() => scrollTo('projects')}
          className="sky-pill inline-flex h-12 items-center gap-2 px-5 text-sm font-medium"
        >
          <span>Selected Work</span>
        </button>

        {onOpenCanvas && (
          <button
            type="button"
            onClick={onOpenCanvas}
            className="px-3 py-2 text-sm font-medium opacity-75 underline-offset-4 transition hover:opacity-100 hover:underline"
          >
            Open Canvas
          </button>
        )}
      </motion.div>
    </section>
  );
}
