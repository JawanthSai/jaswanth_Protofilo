import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  CheckCircle2,
  ExternalLink,
  Globe,
  Layers,
  Lock,
  Server,
  X,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';

/**
 * Distinct bespoke architectural visual banner per project card.
 */
function ProjectVisualBanner({ project }) {
  const isFreelance = project.id === 'freelance-web-portal';

  if (isFreelance) {
    return (
      <div className="relative h-48 overflow-hidden rounded-2xl border border-cyan-400/20 bg-gradient-to-br from-[#071529] via-[#0B1F3A] to-[#081022] p-5">
        <div className="bg-tech-grid absolute inset-0 opacity-35" />
        <div
          aria-hidden="true"
          className="absolute -right-8 -top-8 h-36 w-36 rounded-full bg-cyan-500/20 blur-2xl"
        />

        <div className="relative flex h-full flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-2.5 py-1 font-mono text-[10px] text-emerald-200">
              <Globe className="h-3 w-3" />
              Live Freelance Deployment
            </span>
            <Lock className="h-4 w-4 text-cyan-300/75" />
          </div>

          {/* Full-Stack Auth & Flow Diagram */}
          <div className="flex items-center justify-between gap-2 pt-2">
            {project.architectureNodes.map((node, i) => (
              <div key={node} className="flex flex-1 items-center gap-1.5">
                <div className="w-full rounded-xl border border-cyan-300/25 bg-slate-950/75 px-2 py-2.5 text-center backdrop-blur-sm">
                  <span className="block font-mono text-[9px] text-cyan-400">0{i + 1}</span>
                  <span className="mt-0.5 block text-[10px] font-medium leading-tight text-slate-200">
                    {node}
                  </span>
                </div>
                {i < project.architectureNodes.length - 1 && (
                  <span className="hidden text-cyan-400/60 sm:inline">&rarr;</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-48 overflow-hidden rounded-2xl border border-violet-400/20 bg-gradient-to-br from-[#130C2A] via-[#171238] to-[#0A0D20] p-5">
      <div className="bg-micro-dots absolute inset-0 opacity-40" />
      <div
        aria-hidden="true"
        className="absolute -left-8 -bottom-8 h-36 w-36 rounded-full bg-violet-500/25 blur-2xl"
      />

      <div className="relative flex h-full flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/30 bg-violet-500/15 px-2.5 py-1 font-mono text-[10px] text-violet-200">
            <Award className="h-3 w-3" />
            1st Place Technical Design
          </span>
          <Server className="h-4 w-4 text-violet-300/75" />
        </div>

        {/* Full Stack System Blueprint Visual */}
        <div className="grid grid-cols-3 gap-2 pt-2">
          <div className="rounded-xl border border-violet-300/20 bg-slate-950/65 p-2.5 backdrop-blur-sm">
            <p className="font-mono text-[9px] text-violet-300">LOGIC</p>
            <p className="mt-1 text-[11px] font-semibold text-white">C# &amp; Java Core</p>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-violet-400 to-cyan-400" />
            </div>
          </div>
          <div className="rounded-xl border border-violet-300/20 bg-slate-950/65 p-2.5 backdrop-blur-sm">
            <p className="font-mono text-[9px] text-cyan-300">CONTRACTS</p>
            <p className="mt-1 text-[11px] font-semibold text-white">Swagger APIs</p>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-11/12 rounded-full bg-gradient-to-r from-cyan-400 to-blue-400" />
            </div>
          </div>
          <div className="rounded-xl border border-violet-300/20 bg-slate-950/65 p-2.5 backdrop-blur-sm">
            <p className="font-mono text-[9px] text-emerald-300">STORAGE</p>
            <p className="mt-1 text-[11px] font-semibold text-white">PostgreSQL</p>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-5/6 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400" />
            </div>
          </div>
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
            03 / Featured Projects
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Live Freelance Work &amp;{' '}
            <span className="bg-gradient-to-r from-cyan-300 via-blue-300 to-violet-400 bg-clip-text text-transparent">
              Engineering Highlights
            </span>
          </h2>
          <p className="mt-2 text-sm text-slate-400 sm:text-base">
            Real-world web applications and competition-winning technical architecture built with
            clean full-stack principles.
          </p>
        </motion.div>

        {/* Visually Distinct Project Cards */}
        <div className="grid gap-8 lg:grid-cols-2">
          {PROJECTS.map((project, idx) => {
            const isCyan = project.accent === 'cyan';
            return (
              <motion.article
                key={project.id}
                initial={reducedMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: idx * 0.12 }}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border bg-slate-900/55 p-6 backdrop-blur-xl transition-all duration-300 sm:p-7 ${
                  isCyan
                    ? 'border-cyan-400/20 hover:border-cyan-400/50 hover:shadow-[0_24px_60px_-20px_rgba(6,182,212,0.35)]'
                    : 'border-violet-400/20 hover:border-violet-400/50 hover:shadow-[0_24px_60px_-20px_rgba(139,92,246,0.35)]'
                }`}
              >
                <div>
                  <ProjectVisualBanner project={project} />

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`font-mono text-[11px] font-medium uppercase tracking-wider ${
                        isCyan ? 'text-cyan-300' : 'text-violet-300'
                      }`}
                    >
                      {project.category}
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 font-mono text-[10px] text-slate-400">
                      {project.period}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-2xl font-bold text-white transition group-hover:text-cyan-100">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {project.summary}
                  </p>

                  {/* Metrics Row */}
                  <div className="mt-5 grid grid-cols-3 gap-2.5">
                    {project.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="rounded-xl border border-white/10 bg-slate-950/50 px-3 py-2"
                      >
                        <p className="font-mono text-[9px] uppercase tracking-wider text-slate-400">
                          {m.label}
                        </p>
                        <p className="mt-0.5 text-xs font-semibold text-slate-100">{m.value}</p>
                      </div>
                    ))}
                  </div>

                  {/* Key Contributions */}
                  <ul className="mt-5 space-y-2">
                    {project.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-300 sm:text-sm"
                      >
                        <CheckCircle2
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            isCyan ? 'text-cyan-400' : 'text-violet-400'
                          }`}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack & Actions */}
                <div className="mt-6 border-t border-white/10 pt-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[10px] text-slate-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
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
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                          isCyan
                            ? 'border-cyan-400/35 bg-cyan-500/15 text-cyan-200 hover:bg-cyan-500/25'
                            : 'border-violet-400/35 bg-violet-500/15 text-violet-200 hover:bg-violet-500/25'
                        }`}
                      >
                        <span>Architecture</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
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
