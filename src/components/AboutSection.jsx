import { motion } from 'framer-motion';
import { Globe2, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

/**
 * thoufik.space-style clean editorial About section inside the 716px reading column.
 */
export default function AboutSection({ reducedMotion }) {
  return (
    <section
      id="about"
      className="mx-auto max-w-[748px] px-6 py-16 sm:py-24"
    >
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="mb-10"
      >
        <p className="font-mono text-xs uppercase tracking-[0.16em] opacity-65">About</p>
        <h2 className="mt-2 text-2xl font-medium tracking-[-0.03em] sm:text-3xl">
          Code, cricket &amp; curiosity.
        </h2>
      </motion.div>

      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.55 }}
        className="sky-glass-card overflow-hidden rounded-[24px] p-5 sm:p-7"
      >
        <div className="grid items-center gap-7 sm:grid-cols-12">
          {/* Clean Portrait Frame (no overlapping badges) */}
          <div className="sm:col-span-5">
            <div className="relative aspect-[4/4.5] overflow-hidden rounded-2xl border border-[var(--sky-border)]">
              <img
                src={PROFILE.photos.portrait}
                alt={`${PROFILE.displayName} portrait`}
                className="h-full w-full scale-[1.28] origin-[50%_48%] object-cover transition-transform duration-700 hover:scale-[1.33]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent"
              />
              <div className="absolute bottom-3.5 left-3.5 right-3.5 text-white">
                <p className="text-sm font-semibold">{PROFILE.displayName}</p>
                <p className="font-mono text-[11px] opacity-80">{PROFILE.universityLocation}</p>
              </div>
            </div>
          </div>

          {/* Editorial Bio + Motto & Fun Fact */}
          <div className="space-y-4 sm:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[11px] uppercase tracking-wider opacity-70">
                Engineering Profile
              </span>
              <span className="sky-inline-tag font-mono text-[11px]">Code. Debug. Repeat.</span>
            </div>

            <p className="text-lg font-medium leading-snug">{PROFILE.careerObjective}</p>

            <p className="text-sm leading-relaxed opacity-85">
              Skilled in C#, .NET, Java, React, SQL, and PostgreSQL. Hitting boundaries on the
              cricket pitch and shipping clean production code off it, while still learning to
              understand my own bugs.
            </p>

            <div className="grid gap-3 pt-1 sm:grid-cols-2">
              <div className="rounded-2xl border border-[var(--sky-border)] bg-[var(--sky-glass)] p-3">
                <p className="font-mono text-[10px] uppercase tracking-wider opacity-65">My Motto</p>
                <p className="mt-1 text-xs font-medium">Eat. Sleep. Code. Debug. Repeat.</p>
              </div>
              <div className="rounded-2xl border border-[var(--sky-border)] bg-[var(--sky-glass)] p-3">
                <p className="font-mono text-[10px] uppercase tracking-wider opacity-65">Fun Fact</p>
                <p className="mt-1 text-xs font-medium">
                  My code works perfectly... until someone asks me to explain it!
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-2 text-xs opacity-85">
              <span className="sky-inline-tag">
                <Globe2 className="h-3.5 w-3.5" />
                English &amp; Telugu
              </span>
              <span className="sky-inline-tag">
                <Sparkles className="h-3.5 w-3.5" />
                {PROFILE.hobbies.join(' • ')}
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
