import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  Clapperboard,
  ExternalLink,
  Flame,
  Globe,
  Laugh,
  Layers,
  Lock,
  Music,
  Sparkles,
  Trophy,
  X,
} from 'lucide-react';
import { INTEREST_ITEMS, PROJECTS } from '../data/portfolioData';

const INTEREST_ICONS = {
  memes: Laugh,
  movies: Clapperboard,
  sports: Trophy,
};

const PROJECT_ACCENT_STYLES = {
  cyan: {
    border: 'border-cyan-400/25',
    cardHover:
      'border-cyan-400/20 hover:border-cyan-400/50 hover:shadow-[0_24px_60px_-20px_rgba(6,182,212,0.35)]',
    badge: 'border-emerald-400/40 text-emerald-200',
    iconColor: 'text-cyan-300',
    categoryText: 'text-cyan-300',
    checkColor: 'text-cyan-400',
    btn: 'border-cyan-400/35 bg-cyan-500/15 text-cyan-200 hover:bg-cyan-500/25',
    badgeText: 'Live Freelance Deployment',
    BadgeIcon: Globe,
    CornerIcon: Lock,
  },
  violet: {
    border: 'border-violet-400/25',
    cardHover:
      'border-violet-400/20 hover:border-violet-400/50 hover:shadow-[0_24px_60px_-20px_rgba(139,92,246,0.35)]',
    badge: 'border-violet-400/40 text-violet-200',
    iconColor: 'text-violet-300',
    categoryText: 'text-violet-300',
    checkColor: 'text-violet-400',
    btn: 'border-violet-400/35 bg-violet-500/15 text-violet-200 hover:bg-violet-500/25',
    badgeText: 'Cosmetic Recommendation',
    BadgeIcon: Sparkles,
    CornerIcon: Sparkles,
  },
  blue: {
    border: 'border-blue-400/25',
    cardHover:
      'border-blue-400/20 hover:border-blue-400/50 hover:shadow-[0_24px_60px_-20px_rgba(59,130,246,0.35)]',
    badge: 'border-blue-400/40 text-blue-200',
    iconColor: 'text-blue-300',
    categoryText: 'text-blue-300',
    checkColor: 'text-blue-400',
    btn: 'border-blue-400/35 bg-blue-500/15 text-blue-200 hover:bg-blue-500/25',
    badgeText: 'Music Recommendation',
    BadgeIcon: Music,
    CornerIcon: Music,
  },
};

/**
 * Rich visual preview banner per project card featuring bespoke generated artwork + architectural overlay.
 */
function ProjectVisualBanner({ project }) {
  const style = PROJECT_ACCENT_STYLES[project.accent] || PROJECT_ACCENT_STYLES.cyan;
  const { BadgeIcon, CornerIcon } = style;

  return (
    <div className={`relative h-48 overflow-hidden rounded-2xl border ${style.border} bg-[#060B1A]`}>
      <img
        src={project.image}
        alt={project.title}
        className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(4,8,20,0.45) 0%, rgba(4,8,20,0.18) 45%, rgba(4,8,20,0.88) 100%)',
        }}
      />

      <div className="absolute inset-0 flex flex-col justify-between p-4">
        <div className="flex items-center justify-between">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border bg-[#040814]/80 px-2.5 py-1 font-mono text-[10px] backdrop-blur-md ${style.badge}`}
          >
            <BadgeIcon className="h-3 w-3" />
            {style.badgeText}
          </span>
          <span
            className={`flex h-8 w-8 items-center justify-center rounded-xl border border-white/15 bg-[#040814]/75 backdrop-blur-md ${style.iconColor}`}
          >
            <CornerIcon className="h-4 w-4" />
          </span>
        </div>

        {/* Pipeline Pill Strip */}
        <div className="flex flex-wrap items-center gap-1.5">
          {project.architectureNodes.map((node, i) => (
            <span
              key={node}
              className="rounded-lg border border-white/15 bg-[#040814]/80 px-2 py-1 font-mono text-[10px] text-slate-200 backdrop-blur-md"
            >
              <span className={style.iconColor}>0{i + 1}.</span> {node}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ProjectsSection({ reducedMotion }) {
  const [activeProject, setActiveProject] = useState(null);

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#060919] py-24 sm:py-28"
    >
      {/* Distinct Background: Midnight Indigo + Dual Radial Glows */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div
          className="absolute -left-32 top-1/4 h-[440px] w-[440px] rounded-full opacity-20 blur-[130px]"
          style={{ background: 'radial-gradient(circle, #06B6D4 0%, transparent 70%)' }}
        />
        <div
          className="absolute -right-28 bottom-1/4 h-[460px] w-[460px] rounded-full opacity-25 blur-[130px]"
          style={{ background: 'radial-gradient(circle, #8B5CF6 0%, transparent 70%)' }}
        />
      </div>

      <div className="relative z-20 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mb-14 max-w-2xl"
        >
          <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-violet-400">
            <Layers className="h-3.5 w-3.5" />
            03 / Featured Projects &amp; Interests
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Live Freelance Work &amp;{' '}
            <span className="bg-gradient-to-r from-cyan-300 via-blue-300 to-violet-400 bg-clip-text text-transparent">
              Engineering Highlights
            </span>
          </h2>
          <p className="mt-2 text-sm text-slate-400 sm:text-base">
            Live freelance web development, personalized recommendation engines, and the interests
            that keep creativity sharp outside work.
          </p>
        </motion.div>

        {/* Visually Distinct Project Cards */}
        <div className="grid gap-7 lg:grid-cols-3">
          {PROJECTS.map((project, idx) => {
            const style = PROJECT_ACCENT_STYLES[project.accent] || PROJECT_ACCENT_STYLES.cyan;
            return (
              <motion.article
                key={project.id}
                initial={reducedMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: idx * 0.1 }}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border bg-slate-900/55 p-5 backdrop-blur-xl transition-all duration-300 sm:p-6 ${style.cardHover}`}
              >
                <div>
                  <ProjectVisualBanner project={project} />

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`font-mono text-[10px] font-medium uppercase tracking-wider ${style.categoryText}`}
                    >
                      {project.category}
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 font-mono text-[10px] text-slate-400">
                      {project.period}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-xl font-bold text-white transition group-hover:text-cyan-100">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {project.summary}
                  </p>

                  {/* Metrics Row */}
                  <div className="mt-4 grid grid-cols-3 gap-2">
                    {project.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="rounded-xl border border-white/10 bg-slate-950/50 px-2.5 py-2"
                      >
                        <p className="font-mono text-[9px] uppercase tracking-wider text-slate-400">
                          {m.label}
                        </p>
                        <p className="mt-0.5 text-[11px] font-semibold text-slate-100">{m.value}</p>
                      </div>
                    ))}
                  </div>

                  {/* Key Contributions */}
                  <ul className="mt-4 space-y-2">
                    {project.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs leading-relaxed text-slate-300"
                      >
                        <CheckCircle2
                          className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${style.checkColor}`}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack & Actions */}
                <div className="mt-5 border-t border-white/10 pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-white/10 bg-white/5 px-2 py-1 font-mono text-[10px] text-slate-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-[0_0_16px_-3px_rgba(6,182,212,0.6)] transition hover:scale-[1.03]"
                      >
                        <span>Live App</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${style.btn}`}
                    >
                      <span>Architecture</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Interests Showcase: Memes, Movies & Sports */}
        <div className="mt-16">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-cyan-300">
                <Flame className="h-3.5 w-3.5" />
                Beyond Code • Interests
              </span>
              <h3 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                Memes, Movies &amp;{' '}
                <span className="bg-gradient-to-r from-cyan-300 to-violet-400 bg-clip-text text-transparent">
                  Sports
                </span>
              </h3>
            </div>
            <p className="max-w-md text-xs text-slate-400 sm:text-sm">
              What keeps the energy high after shipping code — tech humor, great cinema, and
              competitive cricket.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {INTEREST_ITEMS.map((item, idx) => {
              const Icon = INTEREST_ICONS[item.id] || Flame;
              return (
                <motion.div
                  key={item.id}
                  initial={reducedMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="glass-panel group overflow-hidden rounded-3xl transition duration-300 hover:border-cyan-400/40"
                >
                  <div className="relative h-44 overflow-hidden bg-slate-950">
                    <img
                      src={item.image}
                      alt={`${item.title} — ${item.subtitle}`}
                      className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090F22] via-transparent to-[#040814]/40"
                    />
                    <span className="absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#040814]/80 px-2.5 py-1 font-mono text-[10px] text-cyan-200 backdrop-blur-md">
                      <Icon className="h-3 w-3" />
                      {item.badge}
                    </span>
                  </div>

                  <div className="p-5">
                    <h4 className="font-display text-xl font-bold text-white">{item.title}</h4>
                    <p className="mt-0.5 font-mono text-[11px] text-violet-300">{item.subtitle}</p>
                    <p className="mt-2.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Project Architecture Detail Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reducedMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel relative w-full max-w-xl rounded-3xl p-6 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close modal"
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-300 transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="font-mono text-xs uppercase tracking-wider text-cyan-300">
                {activeProject.category}
              </span>
              <h3 className="mt-2 pr-10 font-display text-2xl font-bold text-white">
                {activeProject.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {activeProject.summary}
              </p>

              <div className="mt-6">
                <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  System Pipeline Stages
                </p>
                <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {activeProject.architectureNodes.map((node, i) => (
                    <div
                      key={node}
                      className="flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-950/65 px-4 py-3"
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-cyan-500/20 font-mono text-xs font-semibold text-cyan-300">
                        0{i + 1}
                      </span>
                      <span className="text-xs font-medium text-slate-200">{node}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6">
                <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  Implemented Details
                </p>
                <ul className="mt-3 space-y-2">
                  {activeProject.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-xs text-slate-300 sm:text-sm">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {activeProject.liveUrl && (
                <div className="mt-6 border-t border-white/10 pt-5">
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-2.5 text-xs font-semibold text-white transition hover:scale-[1.02]"
                  >
                    <span>Open Live Application</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Smooth Transition Bridge to Experience & Education */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-b from-transparent to-[#080C18]"
      />
    </section>
  );
}
