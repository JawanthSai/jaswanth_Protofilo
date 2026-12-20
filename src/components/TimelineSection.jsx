import { motion } from 'framer-motion';
import {
  Award,
  BadgeCheck,
  Briefcase,
  CheckCircle2,
  ExternalLink,
  GraduationCap,
  HeartHandshake,
} from 'lucide-react';
import { EDUCATION_AND_MILESTONES, EXPERIENCE_ITEMS, PROFILE } from '../data/portfolioData';

const ICON_BY_TYPE = {
  Education: GraduationCap,
  Achievement: Award,
  Certification: BadgeCheck,
  'Leadership & Community': HeartHandshake,
};

/**
 * thoufik.space-style Experience & Education section (716px centered glass layout).
 */
export default function TimelineSection({ reducedMotion }) {
  return (
    <section
      id="experience"
      className="mx-auto max-w-[748px] px-6 py-16 sm:py-24"
    >
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="mb-10"
      >
        <p className="font-mono text-xs uppercase tracking-[0.16em] opacity-65">
          Experience &amp; Education
        </p>
        <h2 className="mt-2 text-2xl font-medium tracking-[-0.03em] sm:text-3xl">
          Where I&apos;ve built &amp; learned.
        </h2>
      </motion.div>

      {/* Work & Freelance Experience */}
      <div className="space-y-5">
        {EXPERIENCE_ITEMS.map((exp, idx) => (
          <motion.div
            key={exp.id}
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: idx * 0.07 }}
            className="sky-glass-card rounded-[22px] p-5 sm:p-7"
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-start gap-4">
                {exp.id === 'neuropi-ase' ? (
                  <div className="h-14 w-14 shrink-0 overflow-hidden rounded-2xl border border-[var(--sky-border)]">
                    <img
                      src={PROFILE.photos.experience}
                      alt={`${PROFILE.displayName} — ${exp.role}`}
                      className="h-full w-full object-cover object-[50%_15%]"
                    />
                  </div>
                ) : (
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[var(--sky-border)] bg-[var(--sky-glass)]">
                    <Briefcase className="h-5 w-5" />
                  </div>
                )}

                <div>
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs opacity-75">
                    <span>{exp.period}</span>
                    <span>•</span>
                    <span className="font-semibold opacity-100">{exp.company}</span>
                  </div>
                  <h3 className="mt-1 text-lg font-medium sm:text-xl">{exp.role}</h3>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="sky-inline-tag font-mono text-[11px]">{exp.badge}</span>
                {exp.liveUrl && (
                  <a
                    href={exp.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sky-pill-primary inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium"
                  >
                    <span>Live App</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed opacity-85">{exp.summary}</p>

            <ul className="mt-4 space-y-1.5">
              {exp.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2 text-xs leading-relaxed opacity-80 sm:text-sm">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[var(--sky-border)] pt-4">
              {exp.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-[var(--sky-border)] bg-[var(--sky-tag-glass)] px-2.5 py-0.5 font-mono text-[11px] opacity-85"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Education, Certifications & Campus Achievements */}
      <div className="mt-10 space-y-4">
        {EDUCATION_AND_MILESTONES.map((item, idx) => {
          const Icon = ICON_BY_TYPE[item.type] || Award;
          return (
            <motion.div
              key={item.id}
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="sky-glass-card rounded-2xl p-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--sky-border)] bg-[var(--sky-glass)]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] opacity-70">
                      {item.type} • {item.date}
                    </p>
                    <h3 className="mt-0.5 text-base font-medium">{item.title}</h3>
                    <p className="text-xs opacity-75">{item.organization}</p>
                  </div>
                </div>
                <span className="sky-inline-tag font-mono text-[11px]">{item.badge}</span>
              </div>
              <p className="mt-3 text-xs leading-relaxed opacity-80 sm:text-sm">
                {item.description}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
