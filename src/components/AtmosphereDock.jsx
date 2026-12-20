import { useEffect, useState } from 'react';
import { ChevronDown, CloudRain, MoonStar, Sun, Sunrise } from 'lucide-react';

const SKY_MODES = [
  { id: 'day', label: 'Day', temp: 'Clear Sky', icon: Sun },
  { id: 'dawn', label: 'Dawn', temp: 'Twilight', icon: Sunrise },
  { id: 'night', label: 'Night', temp: 'Aurora', icon: MoonStar },
  { id: 'rain', label: 'Rain', temp: 'Showers', icon: CloudRain },
];

/**
 * thoufik.space-inspired top-right expandable weather/sky chip + bottom edge-fade blur.
 */
export default function AtmosphereDock({ mode = 'day', onChangeMode, hideEdgeFade = false }) {
  const [atBottom, setAtBottom] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const checkScroll = () => {
      const scrollBottom = window.scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      setAtBottom(docHeight - scrollBottom < 120);
    };
    window.addEventListener('scroll', checkScroll, { passive: true });
    checkScroll();
    return () => window.removeEventListener('scroll', checkScroll);
  }, []);

  const current = SKY_MODES.find((m) => m.id === mode) || SKY_MODES[0];
  const CurrentIcon = current.icon;

  return (
    <>
      {/* Bottom Edge-Fade Blur */}
      {!hideEdgeFade && (
        <div
          aria-hidden="true"
          className={`pointer-events-none fixed bottom-0 left-0 right-0 z-30 h-24 transition-opacity duration-300 ${
            atBottom ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <div
            className="absolute inset-0 backdrop-blur-[12px]"
            style={{
              maskImage: 'linear-gradient(to top, rgba(0,0,0,0.95) 0%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,0.95) 0%, transparent 100%)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(to top, var(--sky-bottom) 0%, transparent 100%)',
              opacity: 0.48,
            }}
          />
        </div>
      )}

      {/* Top-Right Living Sky Weather Chip (like thoufik.space .sky-environment) */}
      <div className="fixed right-4 top-4 z-40 sm:right-8 sm:top-6">
        <div className="relative flex flex-col items-end">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label="Switch sky atmosphere"
            className="sky-pill inline-flex h-11 items-center gap-2 px-4 text-xs font-medium sm:h-12 sm:text-sm"
          >
            <CurrentIcon className="h-4 w-4 shrink-0" />
            <span>{current.label}</span>
            <span className="hidden opacity-50 sm:inline">•</span>
            <span className="hidden opacity-75 sm:inline">{current.temp}</span>
            <ChevronDown
              className={`h-3.5 w-3.5 opacity-70 transition-transform duration-200 ${
                open ? 'rotate-180' : ''
              }`}
            />
          </button>

          {open && (
            <div className="sky-glass-card mt-2 w-44 overflow-hidden rounded-2xl p-1.5">
              {SKY_MODES.map((m) => {
                const Icon = m.icon;
                const active = mode === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => {
                      onChangeMode(m.id);
                      setOpen(false);
                    }}
                    className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-medium transition ${
                      active
                        ? 'bg-white/15 font-semibold'
                        : 'opacity-80 hover:bg-white/10 hover:opacity-100'
                    }`}
                  >
                    <span className="inline-flex items-center gap-2">
                      <Icon className="h-3.5 w-3.5" />
                      <span>{m.label}</span>
                    </span>
                    <span className="text-[11px] opacity-65">{m.temp}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
