import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Move, RotateCcw, X } from 'lucide-react';
import { INTEREST_ITEMS, PROFILE, PROJECTS } from '../data/portfolioData';

const CANVAS_TILES = [
  {
    id: 'tile-hero',
    title: 'Jaswanth Sai Kolla',
    subtitle: 'Associate Software Engineer @ NeuroPi.ai',
    image: PROFILE.photos.hero,
    x: -240,
    y: -155,
    w: 220,
    h: 250,
    rotate: -3,
  },
  {
    id: 'tile-headshot',
    title: 'NeuroPi.ai',
    subtitle: 'Associate Software Engineer • June — Present',
    image: PROFILE.photos.experience,
    x: 45,
    y: -210,
    w: 210,
    h: 245,
    rotate: 2.5,
  },
  {
    id: 'tile-freelance',
    title: PROJECTS[0].title,
    subtitle: 'Live Freelance Production App',
    image: PROJECTS[0].image,
    liveUrl: PROJECTS[0].liveUrl,
    x: 285,
    y: -90,
    w: 260,
    h: 170,
    rotate: -1.5,
  },
  {
    id: 'tile-cosmetic',
    title: PROJECTS[1].title,
    subtitle: 'Cosmetic Recommendation Engine',
    image: PROJECTS[1].image,
    x: -340,
    y: 120,
    w: 250,
    h: 165,
    rotate: 2,
  },
  {
    id: 'tile-music',
    title: PROJECTS[2].title,
    subtitle: 'Music Recommendation System',
    image: PROJECTS[2].image,
    x: -55,
    y: 95,
    w: 255,
    h: 165,
    rotate: -2,
  },
  {
    id: 'tile-memes',
    title: INTEREST_ITEMS[0].title,
    subtitle: INTEREST_ITEMS[0].subtitle,
    image: INTEREST_ITEMS[0].image,
    x: 230,
    y: 115,
    w: 225,
    h: 150,
    rotate: 3,
  },
  {
    id: 'tile-movies',
    title: INTEREST_ITEMS[1].title,
    subtitle: INTEREST_ITEMS[1].subtitle,
    image: INTEREST_ITEMS[1].image,
    x: -185,
    y: -360,
    w: 225,
    h: 150,
    rotate: 2,
  },
  {
    id: 'tile-sports',
    title: INTEREST_ITEMS[2].title,
    subtitle: INTEREST_ITEMS[2].subtitle,
    image: INTEREST_ITEMS[2].image,
    x: 290,
    y: -295,
    w: 225,
    h: 150,
    rotate: -2.5,
  },
];

/**
 * Draggable interactive 2D playground inspired by thoufik.space's /canvas mode.
 */
export default function PlayCanvas() {
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [hasDragged, setHasDragged] = useState(false);
  const [selectedTile, setSelectedTile] = useState(null);
  const dragStartRef = useRef({ x: 0, y: 0, panX: 0, panY: 0, moved: false });

  const onPointerDown = (e) => {
    if (e.target.closest('button, a')) return;
    setDragging(true);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      panX: pan.x,
      panY: pan.y,
      moved: false,
    };
  };

  const onPointerMove = (e) => {
    if (!dragging) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    if (Math.hypot(dx, dy) > 5) {
      dragStartRef.current.moved = true;
      setHasDragged(true);
    }
    setPan({
      x: Math.max(-520, Math.min(520, dragStartRef.current.panX + dx)),
      y: Math.max(-380, Math.min(380, dragStartRef.current.panY + dy)),
    });
  };

  const onPointerUp = () => {
    setDragging(false);
  };

  return (
    <section
      aria-label="Interactive Canvas Playground"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      className={`relative z-20 h-screen w-full select-none overflow-hidden touch-none ${
        dragging ? 'cursor-grabbing' : 'cursor-grab'
      }`}
    >
      {/* Subtle architectural dot backdrop */}
      <div aria-hidden="true" className="bg-micro-dots pointer-events-none absolute inset-0 opacity-30" />

      {/* Center Drag Prompt (fades out once user starts dragging, like thoufik.space) */}
      <div
        className={`pointer-events-none absolute left-1/2 top-1/2 z-30 -translate-x-1/2 -translate-y-1/2 text-center transition-opacity duration-500 ${
          hasDragged ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <div className="glass-pill inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-slate-200">
          <Move className="h-3.5 w-3.5 text-cyan-300" />
          <span>Drag anywhere to explore • Click a tile to inspect</span>
        </div>
      </div>

      {/* Reset Pan Button */}
      {hasDragged && (
        <button
          type="button"
          onClick={() => {
            setPan({ x: 0, y: 0 });
            setHasDragged(false);
          }}
          className="glass-pill fixed bottom-5 left-5 z-40 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium text-slate-200 transition hover:border-cyan-400/45 hover:text-white"
        >
          <RotateCcw className="h-3.5 w-3.5 text-cyan-300" />
          <span>Center Canvas</span>
        </button>
      )}

      {/* Draggable World Container */}
      <div
        className="absolute inset-0"
        style={{
          transform: `translate3d(${pan.x}px, ${pan.y}px, 0)`,
          transition: dragging ? 'none' : 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        {CANVAS_TILES.map((tile) => (
          <button
            key={tile.id}
            type="button"
            onClick={() => {
              if (!dragStartRef.current.moved) {
                setSelectedTile(tile);
              }
            }}
            style={{
              width: `${tile.w}px`,
              height: `${tile.h}px`,
              left: '50%',
              top: '50%',
              transform: `translate(calc(-50% + ${tile.x}px), calc(-50% + ${tile.y}px)) rotate(${tile.rotate}deg)`,
            }}
            className="group absolute overflow-hidden rounded-2xl border border-white/15 bg-slate-900/80 p-1.5 text-left shadow-[0_24px_60px_-15px_rgba(2,6,23,0.85)] backdrop-blur-md transition duration-300 hover:z-30 hover:scale-[1.04] hover:border-cyan-400/50"
          >
            <div className="relative h-full w-full overflow-hidden rounded-xl">
              <img
                src={tile.image}
                alt={tile.title}
                draggable={false}
                className="pointer-events-none h-full w-full object-cover object-[50%_25%] transition-transform duration-500 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040814]/90 via-transparent to-transparent"
              />
              <div className="absolute bottom-2.5 left-3 right-3">
                <p className="truncate font-display text-xs font-semibold text-white">
                  {tile.title}
                </p>
                <p className="truncate font-mono text-[10px] text-cyan-300">{tile.subtitle}</p>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Expanded Lightbox Modal (like thoufik.space sky-art-expanded) */}
      <AnimatePresence>
        {selectedTile && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedTile(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel relative w-full max-w-lg overflow-hidden rounded-3xl p-4"
            >
              <button
                type="button"
                onClick={() => setSelectedTile(null)}
                aria-label="Close preview"
                className="absolute right-6 top-6 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-[#040814]/80 text-white backdrop-blur-md transition hover:bg-white/15"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="overflow-hidden rounded-2xl bg-slate-950">
                <img
                  src={selectedTile.image}
                  alt={selectedTile.title}
                  className="max-h-[65vh] w-full object-contain"
                />
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-2 pb-1">
                <div>
                  <h3 className="font-display text-lg font-bold text-white">
                    {selectedTile.title}
                  </h3>
                  <p className="font-mono text-xs text-cyan-300">{selectedTile.subtitle}</p>
                </div>
                {selectedTile.liveUrl && (
                  <a
                    href={selectedTile.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-2 text-xs font-semibold text-white transition hover:scale-[1.03]"
                  >
                    <span>Open Live App</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
