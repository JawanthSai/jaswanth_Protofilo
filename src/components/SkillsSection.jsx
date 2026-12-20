import { useState } from 'react';
import { motion } from 'framer-motion';
import { Code, Database, Rocket, Terminal, Users } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

const CATEGORY_ICONS = {
  'languages-frontend': Code,
  'data-api': Database,
  'tools-workflow': Terminal,
  'soft-skills': Users,
  deployment: Rocket,
};

/**
 * thoufik.space-style clean frosted-glass skills & deployment matrix.
 */
export default function SkillsSection({ reducedMotion }) {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.id === selectedCategory);

  return (
    <section
      id="skills"
      className="mx-auto max-w-[748px] px-6 py-16 sm:py-24"
    >
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <p className="font-mono text-xs uppercase tracking-[0.16em] opacity-65">Technical Stack</p>
        <h2 className="mt-2 text-2xl font-medium tracking-[-0.03em] sm:text-3xl">
          Tools, frameworks &amp; deployment.
        </h2>
      </motion.div>

      {/* Filter Pills */}
      <div className="mb-7 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setSelectedCategory('all')}
          className={`px-3.5 py-1.5 text-xs font-medium ${
            selectedCategory === 'all' ? 'sky-pill-primary' : 'sky-pill opacity-85'
          }`}
        >
          All
        </button>
        {SKILL_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-3.5 py-1.5 text-xs font-medium ${
              selectedCategory === cat.id ? 'sky-pill-primary' : 'sky-pill opacity-85'
            }`}
          >
            {cat.title}
          </button>
        ))}
      </div>

      {/* Glass Skill Cards */}
      <div className="grid gap-4 sm:grid-cols-2">
        {visibleCategories.map((category, idx) => {
          const Icon = CATEGORY_ICONS[category.id] || Code;
          const fullWidth =
            visibleCategories.length > 1 &&
            visibleCategories.length % 2 === 1 &&
            idx === visibleCategories.length - 1;

          return (
            <motion.div
              key={category.id}
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className={`sky-glass-card rounded-2xl p-5 ${fullWidth ? 'sm:col-span-2' : ''}`}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--sky-border)] bg-[var(--sky-glass)]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold">{category.title}</h3>
                    <p className="text-[11px] opacity-70">{category.subtitle}</p>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill.name}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--sky-border)] bg-[var(--sky-glass)] px-3 py-1.5 text-xs font-medium"
                  >
                    <span>{skill.name}</span>
                    <span className="font-mono text-[10px] opacity-60">{skill.tag}</span>
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
