import { ArrowLeft, LayoutGrid } from 'lucide-react';

/**
 * thoufik.space-style clean floating pill switcher (Work | About | Canvas)
 * and fixed "Back to work" pill when inside Canvas mode.
 */
export default function Navbar({ reducedMotion, viewMode = 'portfolio', onChangeView }) {
  const scrollToSection = (id) => {
    if (viewMode !== 'portfolio') {
      onChangeView('portfolio');
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
      }, 80);
      return;
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
  };

  if (viewMode === 'canvas') {
    return (
      <header className="fixed left-4 top-4 z-40 sm:left-8 sm:top-6">
        <button
          type="button"
          onClick={() => onChangeView('portfolio')}
          className="sky-pill inline-flex h-11 items-center gap-2 px-4 text-xs font-medium sm:h-12 sm:text-sm"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to work</span>
        </button>
      </header>
    );
  }

  return (
    <header className="fixed left-4 top-4 z-40 sm:left-8 sm:top-6">
      <div className="flex items-center gap-3">
        <nav
          aria-label="Primary sections"
          className="sky-pill inline-flex h-11 items-center gap-1 p-1 sm:h-12"
        >
          <button
            type="button"
            onClick={() => scrollToSection('hero')}
            className="rounded-full px-3.5 py-1.5 text-xs font-medium transition hover:bg-white/15 sm:text-sm"
          >
            Work
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('about')}
            className="rounded-full px-3.5 py-1.5 text-xs font-medium opacity-80 transition hover:bg-white/15 hover:opacity-100 sm:text-sm"
          >
            About
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('experience')}
            className="hidden rounded-full px-3.5 py-1.5 text-xs font-medium opacity-80 transition hover:bg-white/15 hover:opacity-100 sm:inline-flex sm:text-sm"
          >
            Experience
          </button>
          <button
            type="button"
            onClick={() => onChangeView('canvas')}
            className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium opacity-80 transition hover:bg-white/15 hover:opacity-100 sm:text-sm"
          >
            <LayoutGrid className="h-3.5 w-3.5" />
            <span>Canvas</span>
          </button>
        </nav>

        {/* Live Status Chip (like thoufik.space .sky-visitors) */}
        <div className="sky-pill hidden h-12 items-center gap-2.5 px-4 text-xs font-medium lg:inline-flex">
          <span className="sky-visitors-dot" />
          <span className="opacity-90">NeuroPi.ai • Active</span>
        </div>
      </div>
    </header>
  );
}
