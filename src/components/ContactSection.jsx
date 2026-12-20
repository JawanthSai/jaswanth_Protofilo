import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Mail, Phone, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { LinkedInIcon } from './Icons';

const CURRENT_YEAR = new Date().getFullYear();

/**
 * thoufik.space-style meadow closing footer with expandable glass contact form & social pills.
 */
export default function ContactSection({ reducedMotion, contactOpen, setContactOpen }) {
  const [copiedField, setCopiedField] = useState(null);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleCopy = async (text, key) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(key);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Ignore fallback
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) return;
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formState.name.trim()}`);
    const body = encodeURIComponent(
      `Hi Jaswanth,\n\n${formState.message.trim()}\n\nBest regards,\n${formState.name.trim()}\n${formState.email.trim()}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4500);
  };

  return (
    <footer
      id="contact"
      className="mx-auto max-w-[748px] px-6 pb-20 pt-20 sm:pb-24 sm:pt-28"
    >
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="sky-glass-card rounded-[28px] p-7 sm:p-10"
      >
        <p className="font-mono text-xs uppercase tracking-[0.16em] opacity-65">Get in touch</p>
        <h2 className="mt-2 text-2xl font-medium tracking-[-0.03em] sm:text-3xl">
          Thanks for visiting — let&apos;s build something great.
        </h2>
        <p className="mt-3 max-w-lg text-sm leading-relaxed opacity-80">
          Open to Full Stack Software Engineering opportunities and interesting freelance builds.
          Reach out directly anytime.
        </p>

        {/* Action & Social Glass Pills (like thoufik.space .meadow-socials) */}
        <div className="mt-7 flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setContactOpen((v) => !v)}
            className="sky-pill-primary inline-flex h-11 items-center gap-2 px-5 text-xs font-medium sm:text-sm"
          >
            <Mail className="h-4 w-4" />
            <span>{contactOpen ? 'Hide Message Form' : 'Write a Message'}</span>
          </button>

          <button
            type="button"
            onClick={() => handleCopy(PROFILE.email, 'email')}
            className="sky-pill inline-flex h-11 items-center gap-2 px-4 text-xs font-medium"
          >
            {copiedField === 'email' ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-400" />
                <span>Copied Email</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>{PROFILE.email}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => handleCopy(PROFILE.phone, 'phone')}
            className="sky-pill inline-flex h-11 items-center gap-2 px-4 text-xs font-medium"
          >
            {copiedField === 'phone' ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-400" />
                <span>Copied Phone</span>
              </>
            ) : (
              <>
                <Phone className="h-3.5 w-3.5" />
                <span>{PROFILE.phone}</span>
              </>
            )}
          </button>

          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="sky-pill inline-flex h-11 items-center gap-2 px-4 text-xs font-medium"
          >
            <LinkedInIcon className="h-4 w-4" />
            <span>LinkedIn</span>
          </a>
        </div>

        {/* Expandable Glass Contact Form */}
        {contactOpen && (
          <form onSubmit={handleSubmit} className="mt-7 space-y-4 border-t border-[var(--sky-border)] pt-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <input
                type="text"
                required
                value={formState.name}
                onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                placeholder="Your name"
                className="w-full rounded-xl border border-[var(--sky-border)] bg-[var(--sky-glass)] px-4 py-2.5 text-sm outline-none placeholder:opacity-55 focus:ring-2 focus:ring-white/30"
              />
              <input
                type="email"
                required
                value={formState.email}
                onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
                placeholder="you@company.com"
                className="w-full rounded-xl border border-[var(--sky-border)] bg-[var(--sky-glass)] px-4 py-2.5 text-sm outline-none placeholder:opacity-55 focus:ring-2 focus:ring-white/30"
              />
            </div>

            <textarea
              rows={3}
              required
              value={formState.message}
              onChange={(e) => setFormState((s) => ({ ...s, message: e.target.value }))}
              placeholder="Write your message..."
              className="w-full resize-none rounded-xl border border-[var(--sky-border)] bg-[var(--sky-glass)] px-4 py-3 text-sm outline-none placeholder:opacity-55 focus:ring-2 focus:ring-white/30"
            />

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="submit"
                className="sky-pill-primary inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium"
              >
                <Send className="h-3.5 w-3.5" />
                <span>Send Message</span>
              </button>
              {submitted && (
                <span className="inline-flex items-center gap-1.5 text-xs font-medium">
                  <Check className="h-4 w-4" />
                  Mail draft opened!
                </span>
              )}
            </div>
          </form>
        )}
      </motion.div>

      <div className="mt-10 flex flex-col items-center justify-between gap-2 text-xs opacity-75 sm:flex-row">
        <p>
          &copy; {CURRENT_YEAR} {PROFILE.fullName}.
        </p>
        <p className="font-mono text-[11px]">C# • .NET • Java • React • PostgreSQL • Firebase</p>
      </div>
    </footer>
  );
}
