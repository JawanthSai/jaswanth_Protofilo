import { motion } from 'framer-motion';
import {
  Award,
  BadgeCheck,
  Briefcase,
  CheckCircle2,
  ExternalLink,
  GraduationCap,
  HeartHandshake,
  Milestone,
} from 'lucide-react';
import { EDUCATION_AND_MILESTONES, EXPERIENCE_ITEMS, PROFILE } from '../data/portfolioData';

const ICON_BY_TYPE = {
  Education: GraduationCap,
  Achievement: Award,
  Certification: BadgeCheck,
  'Leadership & Community': HeartHandshake,
};

const COLOR_BY_ACCENT = {
  cyan: {
    ring: 'border-cyan-400/45 bg-cyan-500/15 text-cyan-300',
    pill: 'border-cyan-400/30 bg-cyan-500/10 text-cyan-200',
    dot: 'bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.85)]',
  },
  violet: {
    ring: 'border-violet-400/45 bg-violet-500/15 text-violet-300',
    pill: 'border-violet-400/30 bg-violet-500/10 text-violet-200',
    dot: 'bg-violet-400 shadow-[0_0_12px_rgba(167,139,250,0.85)]',
  },
  blue: {
    ring: 'border-blue-400/45 bg-blue-500/15 text-blue-300',
    pill: 'border-blue-400/30 bg-blue-500/10 text-blue-200',
    dot: 'bg-blue-400 shadow-[0_0_12px_rgba(96,165,250,0.85)]',
  },
  emerald: {
    ring: 'border-emerald-400/45 bg-emerald-500/15 text-emerald-300',
    pill: 'border-emerald-400/30 bg-emerald-500/10 text-emerald-200',
    dot: 'bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.85)]',
  },
};

export default function TimelineSection({ reducedMotion }) {
  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-[#080C18]/84 py-24 sm:py-28"
    >
      {/* Distinct Background: Minimal Deep Charcoal-Navy + Subtle Accent Glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div
          className="absolute right-[10%] top-20 h-72 w-72 rounded-full opacity-15 blur-[110px]"
          style={{ background: 'radial-gradient(circle, #3B82F6 0%, transparent 70%)' }}
        />
      </div>

      <div className="relative z-20 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mb-14 text-center"
        >
          <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-cyan-400">
            <Briefcase className="h-3.5 w-3.5" />
            04 / Experience &amp; Education
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Experience, Education &amp;{' '}
            <span className="bg-gradient-to-r from-cyan-300 to-violet-400 bg-clip-text text-transparent">
              Credentials
            </span>
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-slate-400 sm:text-base">
            Hands-on freelance full-stack web delivery paired with Computer Science education,
            verified certifications, and leadership milestones.
          </p>
        </motion.div>

        {/* Dedicated Experience Highlight Block */}
        <div className="mb-12">
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-cyan-300">
            Work &amp; Freelance Experience
          </p>
          <div className="space-y-6">
            {EXPERIENCE_ITEMS.map((exp, idx) => {
              const isViolet = exp.accent === 'violet';
              return (
                <motion.div
                  key={exp.id}
                  initial={reducedMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className={`glass-panel relative overflow-hidden rounded-3xl border p-6 sm:p-8 ${
                    isViolet ? 'border-violet-400/30' : 'border-cyan-400/25'
                  }`}
                >
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full blur-3xl ${
                      isViolet ? 'bg-violet-500/20' : 'bg-cyan-500/15'
                    }`}
                  />

                  <div className="relative flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      {exp.id === 'neuropi-ase' ? (
                        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-violet-400/50 bg-slate-900 p-0.5 shadow-[0_0_24px_-4px_rgba(139,92,246,0.5)]">
                          <img
                            src={PROFILE.photos.experience}
                            alt={`${PROFILE.displayName} — ${exp.role}`}
                            className="h-full w-full rounded-[13px] object-cover object-[50%_15%]"
                          />
                        </div>
                      ) : (
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-cyan-400/40 bg-cyan-500/15 text-cyan-300">
                          <Briefcase className="h-6 w-6" />
                        </div>
                      )}
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`font-mono text-xs ${
                              isViolet ? 'text-violet-300' : 'text-cyan-300'
                            }`}
                          >
                            {exp.period}
                          </span>
                          <span className="text-slate-600">•</span>
                          <span className="font-mono text-xs font-semibold text-slate-200">
                            {exp.company}
                          </span>
                        </div>
                        <h3 className="mt-1 font-display text-xl font-bold text-white sm:text-2xl">
                          {exp.role}
                        </h3>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-full border px-3 py-1 font-mono text-[11px] font-medium ${
                          isViolet
                            ? 'border-violet-400/35 bg-violet-500/15 text-violet-200'
                            : 'border-emerald-400/35 bg-emerald-500/15 text-emerald-200'
                        }`}
                      >
                        {exp.badge}
                      </span>
                      {exp.liveUrl && (
                        <a
                          href={exp.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-3.5 py-1 text-xs font-semibold text-white transition hover:scale-[1.03]"
                        >
                          <span>Visit Live App</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>

                  <p className="relative mt-4 text-sm leading-relaxed text-slate-200 sm:text-base">
                    {exp.summary}
                  </p>

                  <ul className="relative mt-4 space-y-2">
                    {exp.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-300 sm:text-sm"
                      >
                        <CheckCircle2
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            isViolet ? 'text-violet-400' : 'text-cyan-400'
                          }`}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="relative mt-5 flex flex-wrap gap-2 border-t border-white/10 pt-4">
                    {exp.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-slate-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Education, Certifications & Achievements Timeline */}
        <div>
          <p className="mb-6 font-mono text-xs uppercase tracking-[0.18em] text-violet-300">
            Education, Certifications &amp; Achievements
          </p>

          <div className="relative">
            {/* Vertical Spine */}
            <div
              aria-hidden="true"
              className="absolute bottom-2 left-5 top-2 w-px bg-gradient-to-b from-cyan-400/60 via-blue-500/40 to-violet-500/15 sm:left-7"
            />

            <div className="space-y-6">
              {EDUCATION_AND_MILESTONES.map((item, idx) => {
                const Icon = ICON_BY_TYPE[item.type] || Milestone;
                const tone = COLOR_BY_ACCENT[item.accent] || COLOR_BY_ACCENT.cyan;

                return (
                  <motion.div
                    key={item.id}
                    initial={reducedMotion ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.5, delay: idx * 0.08 }}
                    className="relative pl-14 sm:pl-20"
                  >
                    {/* Node Indicator */}
                    <div className="absolute left-[11px] top-6 flex h-5 w-5 items-center justify-center rounded-full border border-slate-900 bg-slate-950 sm:left-[19px]">
                      <span className={`h-2.5 w-2.5 rounded-full ${tone.dot}`} />
                    </div>

                    {/* Minimal Glass Timeline Card */}
                    <div className="group rounded-2xl border border-white/10 bg-slate-900/40 p-5 backdrop-blur-md transition duration-300 hover:border-white/20 hover:bg-slate-900/65 sm:p-6">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="flex items-start gap-3.5">
                          <div
                            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${tone.ring}`}
                          >
                            <Icon className="h-5 w-5" />
                          </div>
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                                {item.type}
                              </span>
                              <span className="text-slate-600">•</span>
                              <span className="font-mono text-[11px] text-slate-300">
                                {item.date}
                              </span>
                            </div>
                            <h3 className="mt-1 font-display text-lg font-semibold text-white">
                              {item.title}
                            </h3>
                            <p className="text-xs font-medium text-slate-400">
                              {item.organization}
                            </p>
                          </div>
                        </div>

                        <span
                          className={`rounded-full border px-3 py-1 font-mono text-[11px] font-medium ${tone.pill}`}
                        >
                          {item.badge}
                        </span>
                      </div>

                      <p className="mt-3.5 text-sm leading-relaxed text-slate-300">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Smooth Transition Bridge to Contact Atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-b from-transparent to-[#090F29]"
      />
    </section>
  );
}
