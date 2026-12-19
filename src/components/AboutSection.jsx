import { motion } from 'framer-motion';
import { Award, Code2, Globe2, Sparkles, UserCheck } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function AboutSection({ reducedMotion }) {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#0A0F1C] py-24 sm:py-28"
    >
      {/* Distinct Background: Deep Charcoal + Micro-Dot Matrix + Subtle Cyan/Indigo Corner Glows */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="bg-micro-dots absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_at_70%_40%,black_25%,transparent_80%)]" />
        <div
          className="absolute -left-24 top-16 h-96 w-96 rounded-full opacity-20 blur-[120px]"
          style={{ background: 'radial-gradient(circle, #06B6D4 0%, transparent 70%)' }}
        />
        <div
          className="absolute -right-24 bottom-10 h-96 w-96 rounded-full opacity-20 blur-[120px]"
          style={{ background: 'radial-gradient(circle, #6366F1 0%, transparent 70%)' }}
        />
      </div>

      <div className="relative z-20 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mb-14 max-w-2xl"
        >
          <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-cyan-400">
            <UserCheck className="h-3.5 w-3.5" />
            01 / About Me
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Analytical Engineering Meets{' '}
            <span className="bg-gradient-to-r from-cyan-300 to-violet-400 bg-clip-text text-transparent">
              Curiosity-Driven Design
            </span>
          </h2>
        </motion.div>

        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left: Layered Editorial Portrait Showcase */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-sm">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-cyan-500/20 via-blue-500/15 to-violet-500/25 blur-xl"
              />
              <div className="glass-panel relative overflow-hidden rounded-3xl p-3">
                <div className="relative aspect-[4/4.6] overflow-hidden rounded-2xl bg-slate-900">
                  <img
                    src={PROFILE.photos.portrait}
                    alt={`${PROFILE.displayName} portrait`}
                    className="h-full w-full scale-[1.28] origin-[50%_48%] object-cover transition-transform duration-700 hover:scale-[1.34]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0A0F1C]/85 via-transparent to-transparent"
                  />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                    <div>
                      <p className="font-display text-sm font-semibold text-white">
                        {PROFILE.displayName}
                      </p>
                      <p className="font-mono text-[11px] text-slate-300">
                        {PROFILE.universityLocation}
                      </p>
                    </div>
                    <span className="rounded-full border border-cyan-400/30 bg-cyan-500/15 px-3 py-1 font-mono text-[11px] text-cyan-200">
                      CSE &apos;25
                    </span>
                  </div>
                </div>
              </div>

              {/* Accent Inset Card */}
              <div className="glass-panel absolute -bottom-5 -right-4 hidden items-center gap-3 rounded-2xl px-4 py-3 sm:flex">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/30 to-cyan-500/30 text-cyan-200">
                  <Award className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-display text-xs font-semibold text-white">
                    1st Place Winner
                  </p>
                  <p className="font-mono text-[10px] text-slate-400">
                    E-Automate Design Comp.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Bio, Highlights & Quick Metrics */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="space-y-6 lg:col-span-7"
          >
            <div className="glass-panel rounded-3xl p-6 sm:p-8">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-violet-300">
                  <Code2 className="h-4 w-4" />
                  <span>Engineering Profile</span>
                </div>
                <span className="rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3 py-1 font-mono text-[11px] text-cyan-200">
                  Code. Debug. Repeat.
                </span>
              </div>
              <p className="font-display text-lg font-semibold leading-snug text-white sm:text-xl">
                {PROFILE.careerObjective}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                Skilled in C#, .NET, Java, React, SQL, and PostgreSQL — hitting boundaries on the
                cricket pitch and shipping clean production code off it, while still learning to
                understand my own bugs.
              </p>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-cyan-400/20 bg-slate-950/50 p-3.5">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-cyan-300">
                    My Motto
                  </p>
                  <p className="mt-1 text-sm font-semibold text-slate-100">
                    Eat. Sleep. Code. Debug. Repeat.
                  </p>
                </div>
                <div className="rounded-2xl border border-violet-400/20 bg-slate-950/50 p-3.5">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-violet-300">
                    Fun Fact
                  </p>
                  <p className="mt-1 text-sm font-medium text-slate-200">
                    My code works perfectly... until someone asks me to explain it!
                  </p>
                </div>
              </div>

              {/* Languages & Personal Touch */}
              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                <div className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-300">
                  <Globe2 className="h-3.5 w-3.5 text-cyan-400" />
                  <span>
                    <strong className="text-white">English</strong> (Full Professional) •{' '}
                    <strong className="text-white">Telugu</strong> (Native)
                  </span>
                </div>
                <div className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-300">
                  <Sparkles className="h-3.5 w-3.5 text-violet-400" />
                  <span>Interests: {PROFILE.hobbies.join(' • ')}</span>
                </div>
              </div>
            </div>

            {/* Quick Metric Grid */}
            <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4">
              {PROFILE.quickStats.map((stat) => (
                <div
                  key={stat.label}
                  className="group rounded-2xl border border-white/10 bg-slate-900/55 p-4 backdrop-blur-md transition duration-300 hover:border-cyan-400/35 hover:bg-slate-900/80"
                >
                  <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    {stat.label}
                  </p>
                  <p className="mt-1 font-display text-lg font-bold text-white group-hover:text-cyan-200">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-[11px] leading-snug text-slate-400">{stat.detail}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Smooth Transition Bridge to Skills Section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-b from-transparent to-[#070B16]"
      />
    </section>
  );
}
