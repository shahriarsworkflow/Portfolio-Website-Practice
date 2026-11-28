import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { RIDE_GALLERY_ITEMS, RideGalleryItem } from '../data/portfolioData';

function RideCardArt({ item }: { item: RideGalleryItem }) {
  if (item.style === 'painting') {
    return (
      <div className="w-full h-full bg-[#3B2613] p-2.5 flex items-center justify-center">
        {/* Ornate gold frame */}
        <div className="w-full h-full border-4 border-[#B48A45] shadow-inner bg-gradient-to-b from-[#432C17] via-[#78350F] to-[#1C1917] p-2 flex flex-col justify-between">
          <div className="w-8 h-8 rounded-full bg-amber-300/20 border border-amber-200/30 mx-auto mt-2" />
          <p className="text-[9px] font-serif italic text-amber-100/90 text-center">
            Chiaroscuro Study
          </p>
        </div>
      </div>
    );
  }
  if (item.style === 'browser') {
    return (
      <div className="w-full h-full bg-[#0F172A] p-2.5 flex flex-col justify-between text-white">
        <div className="flex gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
        </div>
        <div className="my-auto space-y-1.5">
          <div className="h-3 rounded bg-blue-500/30 border border-blue-400/40" />
          <div className="grid grid-cols-2 gap-1">
            <div className="h-6 rounded bg-white/10" />
            <div className="h-6 rounded bg-white/10" />
          </div>
        </div>
        <span className="text-[8px] font-mono text-sky-300">kuberns.app</span>
      </div>
    );
  }
  if (item.style === 'gameboy') {
    return (
      <div className="w-full h-full bg-[#7F1D1D] p-3 flex flex-col justify-between items-center text-white">
        <div className="w-full h-14 rounded bg-[#18181B] border border-white/20 flex items-center justify-center text-[9px] font-mono text-amber-300">
          8-BIT UI
        </div>
        <div className="flex items-center justify-between w-full px-1">
          <span className="w-5 h-5 rounded bg-white/80" />
          <div className="flex gap-1">
            <span className="w-3 h-3 rounded-full bg-white/80" />
            <span className="w-3 h-3 rounded-full bg-white/80" />
          </div>
        </div>
      </div>
    );
  }
  if (item.style === 'shader') {
    return (
      <div className="w-full h-full bg-gradient-to-tr from-[#3B0764] via-[#7C3AED] to-[#06B6D4] p-3 flex flex-col justify-end text-white">
        <span className="text-[9px] font-mono opacity-80">GLSL · 60fps</span>
        <span className="text-[11px] font-semibold leading-tight">Simplex Field</span>
      </div>
    );
  }
  return (
    <div
      className="w-full h-full p-3 flex flex-col justify-between text-white"
      style={{
        background: `linear-gradient(135deg, ${item.accent}, #111827)`,
      }}
    >
      <span className="text-[8px] font-mono uppercase tracking-widest opacity-75">
        {item.category}
      </span>
      <div>
        <p className="font-serif italic text-base leading-tight">{item.title}</p>
        <p className="text-[9px] opacity-80 mt-0.5">{item.subtitle}</p>
      </div>
    </div>
  );
}

export default function RideGallery3D() {
  const [rotationDeg, setRotationDeg] = useState(0);
  const [selectedItem, setSelectedItem] = useState<RideGalleryItem | null>(null);
  const dragStartX = useRef<number | null>(null);
  const startRotation = useRef<number>(0);

  const count = RIDE_GALLERY_ITEMS.length;
  const stepDeg = 360 / count;

  const rotateBy = (deltaDeg: number) => {
    setRotationDeg((prev) => prev + deltaDeg);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartX.current = e.clientX;
    startRotation.current = rotationDeg;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    const dx = e.clientX - dragStartX.current;
    setRotationDeg(startRotation.current + dx * 0.28);
  };

  const handlePointerUp = () => {
    dragStartX.current = null;
  };

  return (
    <section className="py-16 sm:py-24 px-5 sm:px-8 overflow-hidden">
      <div className="max-w-[1120px] mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="text-center font-serif italic text-[28px] sm:text-[34px] text-[#141414] mb-8"
        >
          <span className="font-script not-italic text-[42px] leading-none mr-[-3px]">
            L
          </span>
          et&apos;s take a ride shall we?
        </motion.h2>

        {/* 3D Curved Gallery Stage */}
        <div
          className="relative rounded-2xl bg-[#F4F5F7] border border-black/[0.06] h-[340px] sm:h-[380px] overflow-hidden select-none cursor-grab active:cursor-grabbing shadow-inner"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          data-testid="ride-3d-stage"
          data-rotation={Math.round(rotationDeg)}
        >
          {/* Top-left & Top-right subtle instructions */}
          <div className="absolute top-3.5 left-4 right-4 flex items-center justify-between text-[10px] text-[#8A8A8A] pointer-events-none z-30">
            <span>Drag to rotate</span>
            <span>Scroll or tap controls</span>
          </div>

          {/* Center Calligraphic Wordmark Lockup */}
          <div
            aria-hidden="true"
            className="absolute inset-0 flex items-center justify-center pointer-events-none z-20"
          >
            <div className="text-center select-none px-4 py-2 rounded-3xl bg-[#F4F5F7]/55 backdrop-blur-[2px]">
              <p className="font-script text-[64px] sm:text-[84px] leading-[0.88] text-[#141414] drop-shadow-[0_2px_12px_rgba(255,255,255,0.9)]">
                Shahriar
                <br />
                Al Jihad
              </p>
            </div>
          </div>

          {/* 3D Concave Arc of Gallery Cards */}
          <div
            className="absolute inset-0 flex items-center justify-center z-10"
            style={{ perspective: '1050px' }}
          >
            <div className="relative w-[132px] h-[168px]" style={{ transformStyle: 'preserve-3d' }}>
              {RIDE_GALLERY_ITEMS.map((item, idx) => {
                const rawDeg = (idx * stepDeg + rotationDeg) % 360;
                const normalizedDeg = rawDeg > 180 ? rawDeg - 360 : rawDeg < -180 ? rawDeg + 360 : rawDeg;
                const rad = (normalizedDeg * Math.PI) / 180;
                const x = Math.sin(rad) * 390;
                const z = -Math.cos(rad) * 165 - 40;
                const rotateY = -Math.sin(rad) * 42;
                const scale = 0.84 + (1 - Math.cos(rad)) * 0.14;
                const opacity = Math.abs(normalizedDeg) > 135 ? 0.35 : 0.96;

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedItem(item)}
                    aria-label={`Inspect ${item.title}`}
                    style={{
                      transform: `translate3d(${x}px, 0px, ${z}px) rotateY(${rotateY}deg) scale(${scale})`,
                      opacity,
                      zIndex: Math.round(100 - Math.cos(rad) * 50),
                    }}
                    className="absolute inset-0 rounded-xl overflow-hidden border border-black/15 shadow-[0_14px_30px_-10px_rgba(0,0,0,0.28)] hover:ring-2 hover:ring-[#0A58CA] transition-all duration-300 ease-out cursor-pointer text-left"
                  >
                    <RideCardArt item={item} />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Left / Right Rotation Buttons */}
          <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between z-20 pointer-events-none">
            <span className="hidden sm:inline text-[10px] text-[#8A8A8A]">
              Scan all the way to get a 360 view
            </span>

            <div className="flex items-center gap-2 pointer-events-auto mx-auto sm:mx-0">
              <button
                type="button"
                aria-label="Rotate gallery left"
                onClick={() => rotateBy(-stepDeg)}
                className="w-8 h-8 rounded-full bg-white/90 hover:bg-white border border-black/10 shadow-sm flex items-center justify-center text-[#141414] cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Rotate gallery right"
                onClick={() => rotateBy(stepDeg)}
                className="w-8 h-8 rounded-full bg-white/90 hover:bg-white border border-black/10 shadow-sm flex items-center justify-center text-[#141414] cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <span className="hidden sm:inline text-[10px] text-[#8A8A8A]">
              Scrollable &amp; Tuned
            </span>
          </div>
        </div>

        <p className="mt-3 text-center text-[11px] text-[#8A8A8A]">
          Some of my work &amp; 4o Experiments.
        </p>
      </div>

      {/* Artwork Inspection Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/55 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedItem(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={selectedItem.title}
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[420px] rounded-2xl bg-white border border-black/10 overflow-hidden shadow-2xl"
            >
              <div className="h-[220px] relative">
                <RideCardArt item={selectedItem} />
                <button
                  type="button"
                  aria-label="Close artwork preview"
                  onClick={() => setSelectedItem(null)}
                  className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-black/45 text-white hover:bg-black/65 flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="p-5">
                <span className="text-[11px] font-mono text-[#737373] uppercase">
                  {selectedItem.category}
                </span>
                <h3 className="text-lg font-bold text-[#141414] mt-0.5">
                  {selectedItem.title}
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-[#525252]">
                  {selectedItem.description}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
