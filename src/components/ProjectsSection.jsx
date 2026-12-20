import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  Clapperboard,
  ExternalLink,
  Trophy,
  X,
  Zap,
} from 'lucide-react';
import { INTEREST_ITEMS, PROJECTS } from '../data/portfolioData';

const INTEREST_ICONS = {
  memes: Zap,
  movies: Clapperboard,
  sports: Trophy,
};

/**
 * thoufik.space-style Selected Work cards (716px centered editorial showcase)
 * + Interests bento row (Memes, Movies - Big fan of Jr. NTR, Sports).
 */
export default function ProjectsSection({ reducedMotion }) {
  const [activeProject, setActiveProject] = useState(null);

  return (
    <section
      id="projects"
      aria-label="Selected work and interests"
      className="mx-auto max-w-[748px] px-6 py-16 sm:py-24"
    >
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="mb-10"
      >
        <p className="font-mono text-xs uppercase tracking-[0.16em] opacity-65">Selected Work</p>
        <h2 className="mt-2 text-2xl font-medium tracking-[-0.03em] sm:text-3xl">
          Projects &amp; live builds.
        </h2>
      </motion.div>

      {/* Stacked Editorial Project Cards (like thoufik.space sky-work-projects) */}
      <div className="space-y-12">
        {PROJECTS.map((project, idx) => (
          <motion.article
            key={project.id}
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: idx * 0.08 }}
            className="group"
          >
            {/* Rounded Glass Preview Frame */}
            <div className="sky-glass-card overflow-hidden rounded-[20px] p-2 transition-transform duration-300 group-hover:-translate-y-1">
              <div className="relative aspect-video overflow-hidden rounded-[14px]">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
            </div>

            {/* Clean Editorial Caption (like thoufik.space sky-project-caption) */}
            <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
              <div className="max-w-xl">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-xl font-medium tracking-[-0.02em] group-hover:underline group-hover:underline-offset-4">
                    {project.title}
                  </h3>
                  <span className="sky-inline-tag font-mono text-[11px] opacity-85">
                    {project.period}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed opacity-80">{project.summary}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[var(--sky-border)] bg-[var(--sky-tag-glass)] px-2 py-0.5 font-mono text-[11px] opacity-85"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2 pt-1">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sky-pill-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium"
                  >
                    <span>Live App</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  className="sky-pill inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium"
                >
                  <span>Architecture</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Beyond Code: Interests (Memes, Movies - Big Fan of Jr. NTR, Sports) */}
      <div className="mt-20">
        <div className="mb-7">
          <p className="font-mono text-xs uppercase tracking-[0.16em] opacity-65">Beyond Code</p>
          <h3 className="mt-2 text-2xl font-medium tracking-[-0.03em]">
            Memes, Movies &amp; Sports.
          </h3>
        </div>

        <div className="grid gap-5 sm:grid-cols-3">
          {INTEREST_ITEMS.map((item, idx) => {
            const Icon = INTEREST_ICONS[item.id] || Zap;
            return (
              <motion.div
                key={item.id}
                initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="sky-glass-card group overflow-hidden rounded-[20px] p-2 transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="relative aspect-[16/10] overflow-hidden rounded-[14px]">
                  <img
                    src={item.image}
                    alt={`${item.title} — ${item.subtitle}`}
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="sky-pill absolute left-2.5 top-2.5 inline-flex items-center gap-1 px-2.5 py-1 font-mono text-[10px] font-medium">
                    <Icon className="h-3 w-3" />
                    {item.badge}
                  </span>
                </div>
                <div className="p-3">
                  <h4 className="text-base font-medium">{item.title}</h4>
                  <p className="mt-0.5 font-mono text-[11px] opacity-70">{item.subtitle}</p>
                  <p className="mt-2 text-xs leading-relaxed opacity-80">{item.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Project Architecture Lightbox Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reducedMotion ? false : { opacity: 0, scale: 0.96, y: 10 }}
              onClick={(e) => e.stopPropagation()}
              className="sky-glass-card relative w-full max-w-xl rounded-3xl p-6 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close modal"
                className="sky-pill absolute right-5 top-5 flex h-9 w-9 items-center justify-center"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="font-mono text-xs uppercase tracking-wider opacity-75">
                {activeProject.category}
              </span>
              <h3 className="mt-2 pr-10 text-2xl font-medium tracking-tight">
                {activeProject.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed opacity-85">{activeProject.summary}</p>

              <div className="mt-6">
                <p className="font-mono text-[11px] uppercase tracking-wider opacity-70">
                  System Pipeline Stages
                </p>
                <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {activeProject.architectureNodes.map((node, i) => (
                    <div
                      key={node}
                      className="flex items-center gap-3 rounded-2xl border border-[var(--sky-border)] bg-[var(--sky-glass)] px-4 py-3"
                    >
                      <span className="font-mono text-xs font-semibold opacity-75">0{i + 1}</span>
                      <span className="text-xs font-medium">{node}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6">
                <p className="font-mono text-[11px] uppercase tracking-wider opacity-70">
                  Key Highlights
                </p>
                <ul className="mt-3 space-y-2">
                  {activeProject.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-xs opacity-85 sm:text-sm">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {activeProject.liveUrl && (
                <div className="mt-6 border-t border-[var(--sky-border)] pt-5">
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sky-pill-primary inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium"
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
    </section>
  );
}
