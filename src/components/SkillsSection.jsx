import { useState } from 'react';
import { motion } from 'framer-motion';
import { Code, Cpu, Database, Rocket, Terminal, Users } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

const CATEGORY_ICONS = {
  'languages-frontend': Code,
  'data-api': Database,
  'tools-workflow': Terminal,
  'soft-skills': Users,
  deployment: Rocket,
};

const ACCENT_MAP = {
  cyan: {
    border: 'hover:border-cyan-400/45',
    badge: 'border-cyan-400/30 bg-cyan-500/10 text-cyan-200',
    iconBg: 'from-cyan-500/25 to-blue-500/15 text-cyan-300',
    glow: 'from-cyan-500/20 via-transparent to-transparent',
    dot: 'bg-cyan-400',
  },
  blue: {
    border: 'hover:border-blue-400/45',
    badge: 'border-blue-400/30 bg-blue-500/10 text-blue-200',
    iconBg: 'from-blue-500/25 to-indigo-500/15 text-blue-300',
    glow: 'from-blue-500/20 via-transparent to-transparent',
    dot: 'bg-blue-400',
  },
  violet: {
    border: 'hover:border-violet-400/45',
    badge: 'border-violet-400/30 bg-violet-500/10 text-violet-200',
    iconBg: 'from-violet-500/25 to-fuchsia-500/15 text-violet-300',
    glow: 'from-violet-500/20 via-transparent to-transparent',
    dot: 'bg-violet-400',
  },
  emerald: {
    border: 'hover:border-emerald-400/45',
    badge: 'border-emerald-400/30 bg-emerald-500/10 text-emerald-200',
    iconBg: 'from-emerald-500/25 to-teal-500/15 text-emerald-300',
    glow: 'from-emerald-500/20 via-transparent to-transparent',
    dot: 'bg-emerald-400',
  },
};

export default function SkillsSection({ reducedMotion }) {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.id === selectedCategory);

  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-[#070B16]/84 py-24 sm:py-28"
    >
      {/* Distinct Background: Deep Obsidian Slate + Subtle Diagonal Grid + Ambient Edge Glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="bg-diagonal-lines absolute inset-0 opacity-75" />
        <div
          className="absolute left-1/2 top-0 h-80 w-[720px] -translate-x-1/2 rounded-full opacity-20 blur-[120px]"
          style={{
            background: 'linear-gradient(90deg, #06B6D4, #3B82F6, #8B5CF6)',
          }}
        />
      </div>

      <div className="relative z-20 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header + Filter Bar */}
        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
          >
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-blue-400">
              <Cpu className="h-3.5 w-3.5" />
              02 / Technical Stack
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Skills &amp;{' '}
              <span className="bg-gradient-to-r from-blue-300 via-cyan-300 to-violet-400 bg-clip-text text-transparent">
                Core Capabilities
              </span>
            </h2>
            <p className="mt-2 max-w-xl text-sm text-slate-400 sm:text-base">
              A balanced full-stack foundation spanning backend languages, React interfaces,
              relational databases, API documentation, and live production deployment.
            </p>
          </motion.div>

          {/* Interactive Filter Pills */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                selectedCategory === 'all'
                  ? 'border border-cyan-400/40 bg-cyan-500/20 text-white shadow-[0_0_16px_-4px_rgba(6,182,212,0.5)]'
                  : 'border border-white/10 bg-slate-900/60 text-slate-300 hover:border-white/25 hover:text-white'
              }`}
            >
              All Domains
            </button>
            {SKILL_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                  selectedCategory === cat.id
                    ? 'border border-cyan-400/40 bg-cyan-500/20 text-white shadow-[0_0_16px_-4px_rgba(6,182,212,0.5)]'
                    : 'border border-white/10 bg-slate-900/60 text-slate-300 hover:border-white/25 hover:text-white'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>

        {/* Glass-Style Skill Cards */}
        <div
          className={`grid gap-6 ${
            visibleCategories.length === 1 ? 'md:grid-cols-1 max-w-3xl' : 'md:grid-cols-2'
          }`}
        >
          {visibleCategories.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.id] || Code;
            const theme = ACCENT_MAP[category.accent] || ACCENT_MAP.cyan;
            const isFullWidthCard =
              visibleCategories.length > 1 &&
              visibleCategories.length % 2 === 1 &&
              idx === visibleCategories.length - 1;

            return (
              <motion.div
                key={category.id}
                initial={reducedMotion ? false : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className={`glass-panel group relative overflow-hidden rounded-3xl p-6 transition-all duration-300 sm:p-7 ${theme.border} ${
                  isFullWidthCard ? 'md:col-span-2' : ''
                }`}
              >
                {/* Subtle Top Corner Gradient Sheen */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-gradient-to-bl ${theme.glow} opacity-60 blur-2xl transition-opacity duration-300 group-hover:opacity-100`}
                />

                <div className="relative flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br ${theme.iconBg}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-white">
                        {category.title}
                      </h3>
                      <p className="text-xs text-slate-400">{category.subtitle}</p>
                    </div>
                  </div>
                  <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[10px] text-slate-300">
                    {category.skills.length} items
                  </span>
                </div>

                {/* Skill Chips inside Glass Card */}
                <div
                  className={`relative mt-6 grid gap-2.5 ${
                    isFullWidthCard ? 'sm:grid-cols-2 lg:grid-cols-3' : 'sm:grid-cols-2'
                  }`}
                >
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-950/45 px-3.5 py-2.5 transition duration-200 hover:border-white/25 hover:bg-slate-900/75"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className={`h-2 w-2 rounded-full ${theme.dot}`} />
                        <div>
                          <p className="font-display text-sm font-semibold text-slate-100">
                            {skill.name}
                          </p>
                          <p className="font-mono text-[10px] text-slate-400">{skill.tag}</p>
                        </div>
                      </div>
                      <span
                        className={`rounded-md border px-2 py-0.5 font-mono text-[10px] font-medium ${theme.badge}`}
                      >
                        {skill.level}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Smooth Transition Bridge to Projects */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-b from-transparent to-[#060919]"
      />
    </section>
  );
}
