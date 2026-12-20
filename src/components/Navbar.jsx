import { useEffect, useState } from 'react';
import { LayoutGrid, Menu, Sparkles, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_LINKS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ reducedMotion, viewMode = 'portfolio', onChangeView }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('hero');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (viewMode !== 'portfolio') return;
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0.05 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [viewMode]);

  const handleNavClick = (id) => {
    setMobileOpen(false);
    if (viewMode !== 'portfolio' && onChangeView) {
      onChangeView('portfolio');
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
      }, 60);
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/10 bg-[#040814]/80 py-3 backdrop-blur-xl shadow-[0_10px_30px_-15px_rgba(0,0,0,0.7)]'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Monogram */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('hero');
          }}
          className="group flex items-center gap-2.5 focus:outline-none"
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-400/30 bg-gradient-to-br from-cyan-500/20 via-blue-600/20 to-violet-600/25 font-display text-sm font-bold tracking-tight text-white shadow-[0_0_20px_-4px_rgba(56,189,248,0.5)] transition-transform duration-300 group-hover:scale-105">
            {PROFILE.initials}
          </span>
          <div className="hidden sm:block">
            <span className="block font-display text-sm font-semibold tracking-tight text-white">
              {PROFILE.displayName}
            </span>
            <span className="block font-mono text-[10px] uppercase tracking-widest text-cyan-400/80">
              Full Stack Developer
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-1 rounded-full border border-white/10 bg-slate-900/50 p-1 backdrop-blur-md md:flex">
          {NAV_LINKS.map((link) => {
            const active = activeId === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.id);
                }}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-200 ${
                  active
                    ? 'bg-gradient-to-r from-cyan-500/25 via-blue-500/25 to-violet-500/25 text-white border border-cyan-400/30 shadow-[0_0_16px_-4px_rgba(56,189,248,0.45)]'
                    : 'text-slate-300 hover:text-white hover:bg-white/5 border border-transparent'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Actions: Portfolio / Canvas Switcher (thoufik.space style) */}
        <div className="flex items-center gap-2">
          {onChangeView && (
            <div
              role="tablist"
              aria-label="Site view mode"
              className="flex items-center rounded-full border border-white/15 bg-slate-900/65 p-0.5 backdrop-blur-md"
            >
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'portfolio'}
                onClick={() => onChangeView('portfolio')}
                className={`rounded-full px-3 py-1 text-[11px] font-medium transition ${
                  viewMode === 'portfolio'
                    ? 'bg-gradient-to-r from-cyan-500/30 to-violet-500/30 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Work
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'canvas'}
                onClick={() => onChangeView('canvas')}
                className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-medium transition ${
                  viewMode === 'canvas'
                    ? 'bg-gradient-to-r from-cyan-500/30 to-violet-500/30 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <LayoutGrid className="h-3 w-3" />
                <span>Canvas</span>
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-slate-900/60 text-slate-200 md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#050918]/95 px-4 pb-5 pt-3 backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-1.5">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.id);
                }}
                className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium ${
                  activeId === link.id
                    ? 'bg-cyan-500/15 text-cyan-200 border border-cyan-400/25'
                    : 'text-slate-300 hover:bg-white/5'
                }`}
              >
                <span>{link.label}</span>
                <Sparkles className="h-3.5 w-3.5 opacity-40" />
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
