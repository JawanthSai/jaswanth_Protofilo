import { useEffect, useState } from 'react';
import { CloudRain, MoonStar, Sparkles } from 'lucide-react';

const MODES = [
  { id: 'aurora', label: 'Aurora', icon: Sparkles },
  { id: 'rain', label: 'Rain', icon: CloudRain },
  { id: 'clear', label: 'Clear', icon: MoonStar },
];

/**
 * Signature thoufik.space-inspired bottom edge-fade blur + floating atmosphere switcher dock.
 */
export default function AtmosphereDock({ mode, onChangeMode, hideEdgeFade = false }) {
  const [atBottom, setAtBottom] = useState(false);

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

  return (
    <>
      {/* Bottom Edge-Fade Blur (like thoufik.space edge-fade--bottom) */}
      {!hideEdgeFade && (
        <div
          aria-hidden="true"
          className={`pointer-events-none fixed bottom-0 left-0 right-0 z-30 h-20 transition-opacity duration-300 ${
            atBottom ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <div
            className="absolute inset-0 backdrop-blur-[10px]"
            style={{
              maskImage: 'linear-gradient(to top, rgba(0,0,0,0.95) 0%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,0.95) 0%, transparent 100%)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(to top, rgba(4, 8, 20, 0.72) 0%, rgba(4, 8, 20, 0) 100%)',
            }}
          />
        </div>
      )}

      {/* Floating Glass Atmosphere Switcher Dock */}
      <div className="fixed bottom-4 right-4 z-40 sm:bottom-6 sm:right-6">
        <div
          role="group"
          aria-label="Atmosphere mode"
          className="flex items-center gap-1 rounded-full border border-white/15 bg-[#060B1A]/80 p-1 shadow-[0_12px_36px_-8px_rgba(0,0,0,0.75)] backdrop-blur-xl"
        >
          {MODES.map((m) => {
            const Icon = m.icon;
            const active = mode === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => onChangeMode(m.id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-medium transition-all duration-200 ${
                  active
                    ? 'border border-cyan-400/40 bg-gradient-to-r from-cyan-500/25 via-blue-500/20 to-violet-500/25 text-white shadow-[0_0_16px_-4px_rgba(56,189,248,0.55)]'
                    : 'border border-transparent text-slate-400 hover:bg-white/5 hover:text-slate-200'
                }`}
              >
                <Icon className={`h-3 w-3 ${active ? 'text-cyan-300' : ''}`} />
                <span>{m.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
}
