import { useEffect, useState } from 'react';
import { ChevronDown, Clock, CloudRain, MoonStar, Sun, Sunrise } from 'lucide-react';

const SKY_OPTIONS = [
  { id: 'live', label: 'Live', sub: 'Auto by time', icon: Clock },
  { id: 'day', label: 'Day', sub: 'Clear Sky', icon: Sun },
  { id: 'dawn', label: 'Dawn', sub: 'Twilight', icon: Sunrise },
  { id: 'night', label: 'Night', sub: 'Aurora', icon: MoonStar },
  { id: 'rain', label: 'Rain', sub: 'Showers', icon: CloudRain },
];

function formatVisitorTime(date) {
  return date.toLocaleTimeString([], {
    hour: 'numeric',
    minute: '2-digit',
  });
}

/**
 * thoufik.space-style top-right weather & live visitor-time chip + bottom edge-fade blur.
 */
export default function AtmosphereDock({
  selectedMode = 'live',
  activeSky = 'day',
  onChangeMode,
  hideEdgeFade = false,
}) {
  const [atBottom, setAtBottom] = useState(false);
  const [open, setOpen] = useState(false);
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
    }, 15000);
    return () => clearInterval(timer);
  }, []);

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

  const currentSkyMeta =
    SKY_OPTIONS.find((m) => m.id === activeSky) || SKY_OPTIONS[1];
  const CurrentIcon = currentSkyMeta.icon;
  const timeLabel = formatVisitorTime(now);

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

      {/* Top-Right Live Time & Sky Chip (like thoufik.space .sky-environment) */}
      <div className="fixed right-4 top-4 z-40 sm:right-8 sm:top-6">
        <div className="relative flex flex-col items-end">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label="Live local time and sky atmosphere"
            className="sky-pill inline-flex h-11 items-center gap-2 px-4 text-xs font-medium tabular-nums sm:h-12 sm:text-sm"
          >
            <CurrentIcon className="h-4 w-4 shrink-0" />
            <span>{timeLabel}</span>
            <span className="hidden opacity-45 sm:inline">•</span>
            <span className="hidden opacity-80 sm:inline">
              {selectedMode === 'live' ? `${currentSkyMeta.label} (Live)` : currentSkyMeta.label}
            </span>
            <ChevronDown
              className={`h-3.5 w-3.5 opacity-70 transition-transform duration-200 ${
                open ? 'rotate-180' : ''
              }`}
            />
          </button>

          {open && (
            <div className="sky-modal-card mt-2 w-48 overflow-hidden rounded-2xl p-1.5">
              {SKY_OPTIONS.map((m) => {
                const Icon = m.icon;
                const active = selectedMode === m.id;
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
                        ? 'bg-white/15 font-semibold ring-1 ring-[var(--sky-border)]'
                        : 'opacity-80 hover:bg-white/10 hover:opacity-100'
                    }`}
                  >
                    <span className="inline-flex items-center gap-2">
                      <Icon className="h-3.5 w-3.5" />
                      <span>{m.label}</span>
                    </span>
                    <span className="text-[11px] opacity-65">{m.sub}</span>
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
