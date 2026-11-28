import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Volume2,
  VolumeX,
  ExternalLink,
  BookOpen,
  X,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { PROJECTS, ProjectCartridge } from '../data/portfolioData';
import { wrapIndex, getShortestCarouselOffset } from '../utils/portfolioLogic';
import { playRetroTone } from '../utils/sound';

function CartridgeLogo({ project }: { project: ProjectCartridge }) {
  if (project.badgeStyle === 'aai') {
    return (
      <div className="flex flex-col items-center justify-center leading-tight">
        <div className="w-7 h-7 rounded-full border-2 border-[#1E40AF] flex items-center justify-center text-[9px] font-extrabold text-[#1E40AF]">
          AAI
        </div>
        <span className="mt-1 text-[8px] font-semibold text-[#1E40AF] tracking-tight">
          AIRPORTS AUTHORITY
        </span>
      </div>
    );
  }
  if (project.badgeStyle === 'respos') {
    return (
      <span className="font-sans font-extrabold tracking-[0.12em] text-[13px] text-[#4ADE80]">
        RESPOS
      </span>
    );
  }
  if (project.badgeStyle === 'instatickets') {
    return (
      <span className="font-sans font-black tracking-tight text-[11px] text-white uppercase">
        INSTATICKETS
      </span>
    );
  }
  if (project.badgeStyle === 'delight') {
    return (
      <span className="font-serif italic font-semibold text-[13px] text-[#FDE8E8] leading-tight text-center">
        Delight
        <br />
        Corner
      </span>
    );
  }
  return (
    <span className="font-sans font-black tracking-wider text-[11px] text-[#F43F5E]">
      INSIDE FPV
    </span>
  );
}

function ProjectScreenPreview({ project }: { project: ProjectCartridge }) {
  if (project.badgeStyle === 'instatickets') {
    return (
      <div className="w-full h-full bg-[#121216] p-2.5 flex flex-col justify-between text-white">
        <div className="flex items-center justify-between text-[8px] text-neutral-400">
          <span className="font-bold text-rose-500">INSTATICKETS</span>
          <span>Live Events · 2024</span>
        </div>
        <div className="grid grid-cols-3 gap-1.5 my-1.5 flex-1">
          <div className="rounded-md bg-gradient-to-br from-rose-600 to-orange-500 p-1.5 flex flex-col justify-end">
            <span className="text-[7px] font-bold leading-tight">A.R. Rahman</span>
            <span className="text-[6px] opacity-80">Chennai · ₹1499</span>
          </div>
          <div className="rounded-md bg-gradient-to-br from-indigo-600 to-cyan-500 p-1.5 flex flex-col justify-end">
            <span className="text-[7px] font-bold leading-tight">Sunburn Arena</span>
            <span className="text-[6px] opacity-80">Bangalore · ₹999</span>
          </div>
          <div className="rounded-md bg-gradient-to-br from-zinc-700 to-zinc-900 border border-white/10 p-1.5 flex flex-col justify-between">
            <span className="text-[6px] text-emerald-400 font-mono">QR PASS</span>
            <span className="text-[7px] font-bold leading-tight">Seat A-14</span>
          </div>
        </div>
        <div className="flex items-center justify-between bg-white/10 rounded px-2 py-1 text-[7px]">
          <span>3-Step Instant Checkout</span>
          <span className="text-rose-400 font-semibold">Book →</span>
        </div>
      </div>
    );
  }

  if (project.badgeStyle === 'delight') {
    return (
      <div className="w-full h-full bg-[#2B0909] p-2.5 flex flex-col justify-between text-[#FDE8E8]">
        <div className="flex items-center justify-between text-[8px]">
          <span className="font-serif italic text-[11px] font-semibold">Delight Corner</span>
          <span className="text-amber-300/90">Artisan Bakery</span>
        </div>
        <div className="grid grid-cols-2 gap-1.5 my-1.5 flex-1">
          <div className="rounded-md bg-[#4A1212] border border-amber-200/15 p-2 flex flex-col justify-between">
            <span className="text-[7px] text-amber-200 uppercase tracking-wider">Signature</span>
            <span className="text-[9px] font-serif italic">Hazelnut Truffle Box</span>
          </div>
          <div className="rounded-md bg-[#3D1515] border border-amber-200/15 p-2 flex flex-col justify-between">
            <span className="text-[7px] text-rose-200 uppercase tracking-wider">Custom</span>
            <span className="text-[9px] font-serif italic">Build Your Assortment</span>
          </div>
        </div>
        <div className="flex items-center justify-between bg-amber-100/10 rounded px-2 py-1 text-[7px]">
          <span>Same-day pickup slots</span>
          <span className="text-amber-300 font-semibold">₹640</span>
        </div>
      </div>
    );
  }

  if (project.badgeStyle === 'respos') {
    return (
      <div className="w-full h-full bg-[#061E18] p-2.5 flex flex-col justify-between text-emerald-50">
        <div className="flex items-center justify-between text-[8px]">
          <span className="font-bold tracking-wider text-emerald-400">RESPOS POS</span>
          <span className="font-mono text-emerald-300/70">Table 07 · Active</span>
        </div>
        <div className="grid grid-cols-3 gap-1.5 my-1.5 flex-1 font-mono">
          <div className="rounded bg-emerald-950/90 border border-emerald-500/30 p-1.5 flex flex-col justify-between">
            <span className="text-[7px] text-emerald-400">T-04</span>
            <span className="text-[8px] font-bold">₹1,840</span>
          </div>
          <div className="rounded bg-emerald-500/20 border border-emerald-400/50 p-1.5 flex flex-col justify-between">
            <span className="text-[7px] text-emerald-300">T-07</span>
            <span className="text-[8px] font-bold">₹3,290</span>
          </div>
          <div className="rounded bg-emerald-950/90 border border-emerald-500/30 p-1.5 flex flex-col justify-between">
            <span className="text-[7px] text-amber-300">KOT</span>
            <span className="text-[8px] font-bold">4m 12s</span>
          </div>
        </div>
        <div className="flex items-center justify-between bg-emerald-500/15 rounded px-2 py-1 text-[7px]">
          <span>3-Tap Order Entry</span>
          <span className="text-emerald-300 font-semibold">Print KOT</span>
        </div>
      </div>
    );
  }

  if (project.badgeStyle === 'aai') {
    return (
      <div className="w-full h-full bg-[#0B1736] p-2.5 flex flex-col justify-between text-sky-50">
        <div className="flex items-center justify-between text-[8px]">
          <span className="font-bold text-sky-300">AAI TERMINAL OPS</span>
          <span className="font-mono text-sky-200/70">GATE B12</span>
        </div>
        <div className="space-y-1 my-1.5 flex-1 font-mono text-[7px]">
          <div className="flex justify-between bg-white/10 rounded px-2 py-1">
            <span>6E-402 · BLR</span>
            <span className="text-emerald-300">BOARDING</span>
          </div>
          <div className="flex justify-between bg-white/5 rounded px-2 py-1">
            <span>AI-518 · DEL</span>
            <span className="text-amber-300">ON TIME</span>
          </div>
          <div className="flex justify-between bg-white/5 rounded px-2 py-1">
            <span>UK-820 · BOM</span>
            <span className="text-sky-300">GATE B14</span>
          </div>
        </div>
        <div className="flex items-center justify-between bg-sky-500/20 rounded px-2 py-1 text-[7px]">
          <span>Wayfinding &amp; Ground Sync</span>
          <span className="text-sky-200">14 Displays</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-[#141418] p-2.5 flex flex-col justify-between text-white">
      <div className="flex items-center justify-between text-[8px]">
        <span className="font-bold text-rose-500">INSIDE FPV BUILDER</span>
        <span className="font-mono text-zinc-400">5&quot; FREESTYLE</span>
      </div>
      <div className="grid grid-cols-2 gap-1.5 my-1.5 flex-1">
        <div className="rounded bg-zinc-800/80 border border-rose-500/30 p-1.5 flex flex-col justify-between">
          <span className="text-[7px] text-zinc-400">Motors</span>
          <span className="text-[8px] font-semibold">2306 · 1950KV</span>
        </div>
        <div className="rounded bg-zinc-800/80 border border-white/10 p-1.5 flex flex-col justify-between">
          <span className="text-[7px] text-zinc-400">Thrust Ratio</span>
          <span className="text-[8px] font-semibold text-emerald-400">9.4 : 1 OK</span>
        </div>
      </div>
      <div className="flex items-center justify-between bg-rose-500/15 rounded px-2 py-1 text-[7px]">
        <span>Auto-Compatibility Check</span>
        <span className="text-rose-400 font-semibold">612g AUW</span>
      </div>
    </div>
  );
}

export default function GameboyShowcase() {
  // Start centered on INSTATICKETS (index 2) matching the Photoshop design
  const [activeIndex, setActiveIndex] = useState(2);
  const [direction, setDirection] = useState(1);
  const [muted, setMuted] = useState(false);
  const [modalMode, setModalMode] = useState<'case-study' | 'live' | null>(null);

  const activeProject = PROJECTS[activeIndex];

  const moveProject = useCallback(
    (delta: number) => {
      setDirection(delta >= 0 ? 1 : -1);
      setActiveIndex((prev) => wrapIndex(prev + delta, PROJECTS.length));
      playRetroTone('move', muted);
    },
    [muted]
  );

  const jumpToProject = useCallback(
    (targetIdx: number) => {
      if (targetIdx === activeIndex) return;
      const offset = getShortestCarouselOffset(targetIdx, activeIndex, PROJECTS.length);
      setDirection(offset >= 0 ? 1 : -1);
      setActiveIndex(targetIdx);
      playRetroTone('move', muted);
    },
    [activeIndex, muted]
  );

  const openCaseStudy = useCallback(() => {
    playRetroTone('select', muted);
    setModalMode('case-study');
  }, [muted]);

  const openLiveView = useCallback(() => {
    playRetroTone('chime', muted);
    setModalMode('live');
  }, [muted]);

  const toggleMute = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      if (!next) playRetroTone('select', false);
      return next;
    });
  }, []);

  // Keyboard controls matching blueprint guides (ArrowLeft/ArrowRight, M, C, V)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key === 'Escape' && modalMode) {
        setModalMode(null);
        return;
      }
      if (modalMode) return;

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        moveProject(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        moveProject(-1);
      } else if (e.key === 'm' || e.key === 'M') {
        toggleMute();
      } else if (e.key === 'c' || e.key === 'C') {
        openCaseStudy();
      } else if (e.key === 'v' || e.key === 'V') {
        openLiveView();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalMode, moveProject, toggleMute, openCaseStudy, openLiveView]);

  return (
    <section
      id="projects"
      className="relative py-12 sm:py-20 px-4 sm:px-8 overflow-hidden"
      aria-label="Interactive Gameboy Project Showcase"
    >
      <div className="max-w-[1160px] mx-auto">
        <p className="text-center text-[11px] font-medium text-[#8A8A8A] tracking-wide mb-8 sm:mb-10">
          Have some fun :)
        </p>

        {/* Horizontal Carousel Row + Center Gameboy */}
        <div className="relative flex flex-col items-center justify-center">
          {/* Background flanking project cartridges row (visible on sm+) */}
          <div className="hidden sm:flex items-center justify-between w-full max-w-[1040px] absolute top-[125px] left-1/2 -translate-x-1/2 pointer-events-none z-0">
            {PROJECTS.map((project, idx) => {
              const offset = getShortestCarouselOffset(idx, activeIndex, PROJECTS.length);
              const isCenter = offset === 0;

              return (
                <motion.button
                  key={project.id}
                  type="button"
                  onClick={() => jumpToProject(idx)}
                  aria-label={`Select project ${project.title}`}
                  animate={{
                    scale: isCenter ? 0.9 : 1,
                    opacity: isCenter ? 0 : Math.abs(offset) === 1 ? 0.95 : 0.72,
                    y: Math.abs(offset) * 6,
                  }}
                  whileHover={{ scale: 1.07, y: -4 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 24 }}
                  className="pointer-events-auto w-[138px] h-[94px] rounded-2xl border border-black/[0.08] shadow-[0_12px_28px_-14px_rgba(0,0,0,0.2)] flex items-center justify-center p-3 cursor-pointer"
                  style={{
                    backgroundColor:
                      project.badgeStyle === 'aai' ? '#F8FAFC' : project.accentBg,
                  }}
                >
                  <CartridgeLogo project={project} />
                </motion.button>
              );
            })}
          </div>

          {/* Blueprint helper overlays (Left & Right) */}
          <div className="hidden lg:flex items-center justify-between w-full max-w-[960px] absolute bottom-[52px] left-1/2 -translate-x-1/2 pointer-events-none z-0">
            {/* Left Blueprint */}
            <div className="w-[210px] text-center opacity-55">
              <p className="text-[11px] text-[#737373] mb-3">
                use arrow keys to move, <span className="font-semibold text-[#525252]">M</span> to Mute
              </p>
              <div className="mx-auto w-[150px] h-[112px] rounded-2xl border border-dashed border-black/15 flex items-center justify-center relative bg-white/40">
                <div className="w-12 h-4 rounded-sm border border-black/15" />
                <div className="w-4 h-12 rounded-sm border border-black/15 absolute" />
                <span className="absolute left-2 top-1/2 -translate-y-1/2 text-[8px] font-mono text-[#737373]">
                  LEFT
                </span>
                <span className="absolute right-2 top-1/2 -translate-y-1/2 text-[8px] font-mono text-[#737373]">
                  RIGHT
                </span>
              </div>
            </div>

            {/* Right Blueprint */}
            <div className="w-[210px] text-center opacity-55">
              <p className="text-[11px] text-[#737373] mb-3">
                use <span className="font-semibold text-[#F97316]">C</span> &amp;{' '}
                <span className="font-semibold text-[#F97316]">V</span> to open external links
              </p>
              <div className="mx-auto w-[150px] h-[112px] rounded-2xl border border-dashed border-black/15 flex items-center justify-center gap-3 relative bg-white/40">
                <div className="w-8 h-8 rounded-full border border-black/15 translate-y-2 flex items-center justify-center text-[9px] font-mono text-[#737373]">
                  C
                </div>
                <div className="w-8 h-8 rounded-full border border-black/15 -translate-y-2 flex items-center justify-center text-[9px] font-mono text-[#737373]">
                  V
                </div>
              </div>
            </div>
          </div>

          {/* Centerpiece Orange Gameboy Console */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-[310px] rounded-t-[26px] rounded-b-[46px] p-3.5 pb-6 bg-gradient-to-b from-[#FF7B1A] via-[#FF6600] to-[#EA580C] shadow-[0_32px_68px_-18px_rgba(234,88,12,0.45),0_16px_32px_-16px_rgba(0,0,0,0.3),inset_0_2px_3px_rgba(255,255,255,0.45)] border border-[#D94E00]"
            data-testid="gameboy-console"
            data-active-project={activeProject.id}
          >
            {/* Top Speaker / Cartridge Seam */}
            <div className="flex items-center justify-between px-2 mb-2 text-[9px] font-mono text-orange-950/60">
              <span>◀ NO.{String(activeIndex + 1).padStart(2, '0')}</span>
              <span className="font-bold tracking-widest uppercase">
                {activeProject.shortLabel}
              </span>
              <span>{PROJECTS.length} CARTS ▶</span>
            </div>

            {/* Dark Screen Housing */}
            <div className="rounded-t-[16px] rounded-b-[28px] bg-[#18181B] p-2.5 shadow-[inset_0_2px_6px_rgba(0,0,0,0.8)] border border-black/50">
              {/* Upper Visual Preview Window */}
              <div className="h-[154px] rounded-lg overflow-hidden bg-[#0E0E11] border border-white/10 relative">
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={activeProject.id}
                    custom={direction}
                    initial={{ opacity: 0, x: direction * 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -direction * 24 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full h-full"
                  >
                    <ProjectScreenPreview project={activeProject} />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Gameboy Embossed Label + Battery LED */}
              <div className="flex items-center justify-between px-1.5 py-1.5">
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_#34D399]" />
                  <span className="text-[10px] font-bold tracking-[0.22em] text-zinc-400 italic">
                    GAMEBOY
                  </span>
                </div>
                <span className="text-[8px] font-mono text-zinc-500">
                  {activeProject.year}
                </span>
              </div>

              {/* Lower Project Spec Screen */}
              <div className="rounded-xl bg-[#0F1014] border border-white/10 p-3 min-h-[116px] flex flex-col justify-between">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeProject.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-[13px] font-bold text-white tracking-wide uppercase">
                        {activeProject.title}
                      </h3>
                      {/* Barcode accent matching screenshot */}
                      <div
                        aria-hidden="true"
                        className="flex items-center gap-[1.5px] h-3 opacity-60"
                      >
                        {[2, 1, 3, 1, 2, 1, 1, 3, 1].map((w, i) => (
                          <span
                            key={i}
                            className="bg-emerald-400 h-full inline-block"
                            style={{ width: `${w}px` }}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="mt-1 text-[10px] text-orange-400 font-medium">
                      {activeProject.category}
                    </p>
                    <p className="mt-1.5 text-[10.5px] leading-[1.45] text-zinc-300">
                      {activeProject.description}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Tactile Controls Deck */}
            <div className="mt-5 px-2 flex items-center justify-between">
              {/* White D-Pad */}
              <div className="relative w-[86px] h-[86px] flex items-center justify-center">
                {/* Horizontal Crossbar */}
                <div className="w-[82px] h-[28px] rounded-md bg-gradient-to-b from-white to-[#E5E7EB] shadow-[0_4px_10px_rgba(0,0,0,0.25),inset_0_1px_1px_#fff] border border-black/10" />
                {/* Vertical Crossbar */}
                <div className="absolute w-[28px] h-[82px] rounded-md bg-gradient-to-b from-white to-[#E5E7EB] shadow-[0_4px_10px_rgba(0,0,0,0.22),inset_0_1px_1px_#fff] border border-black/10" />
                {/* Center dimple */}
                <div className="absolute w-4 h-4 rounded-full bg-neutral-200/80 shadow-inner pointer-events-none" />

                {/* Interactive Left / Right D-pad Click Areas */}
                <button
                  type="button"
                  aria-label="Previous project"
                  onClick={() => moveProject(-1)}
                  className="absolute left-0 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center text-neutral-600 hover:text-black cursor-pointer rounded-l-md focus-visible:outline-2 focus-visible:outline-white"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next project"
                  onClick={() => moveProject(1)}
                  className="absolute right-0 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center text-neutral-600 hover:text-black cursor-pointer rounded-r-md focus-visible:outline-2 focus-visible:outline-white"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              {/* A / B Action Buttons (Case Study & Live View) */}
              <div className="flex items-center gap-3.5 -rotate-12">
                <div className="flex flex-col items-center gap-1 translate-y-2">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.9, y: 2 }}
                    onClick={openCaseStudy}
                    aria-label="Open Case Study (Shortcut C)"
                    className="w-11 h-11 rounded-full bg-gradient-to-b from-white to-[#E5E7EB] shadow-[0_5px_10px_rgba(0,0,0,0.28),inset_0_1px_2px_#fff] border border-black/10 flex items-center justify-center text-xs font-bold text-neutral-800 cursor-pointer"
                  >
                    C
                  </motion.button>
                  <span className="text-[8px] font-bold text-orange-950/80 uppercase tracking-wider">
                    Case
                  </span>
                </div>

                <div className="flex flex-col items-center gap-1 -translate-y-2">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.9, y: 2 }}
                    onClick={openLiveView}
                    aria-label="View Live Product (Shortcut V)"
                    className="w-11 h-11 rounded-full bg-gradient-to-b from-white to-[#E5E7EB] shadow-[0_5px_10px_rgba(0,0,0,0.28),inset_0_1px_2px_#fff] border border-black/10 flex items-center justify-center text-xs font-bold text-neutral-800 cursor-pointer"
                  >
                    V
                  </motion.button>
                  <span className="text-[8px] font-bold text-orange-950/80 uppercase tracking-wider">
                    Live
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom Console Trim: Labels + Mute Toggle + Speaker Grille */}
            <div className="mt-4 px-2 flex items-center justify-between">
              <div className="text-[8.5px] font-mono font-bold tracking-wider text-orange-950/75 flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={openCaseStudy}
                  className="hover:underline cursor-pointer"
                >
                  C-CASE STUDY
                </button>
                <button
                  type="button"
                  onClick={openLiveView}
                  className="hover:underline cursor-pointer"
                >
                  V-VIEW LIVE
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={muted ? 'Unmute Gameboy sound' : 'Mute Gameboy sound'}
                  aria-pressed={muted}
                  className="w-7 h-7 rounded-full bg-orange-950/15 hover:bg-orange-950/25 flex items-center justify-center text-orange-950 cursor-pointer transition-colors"
                >
                  {muted ? (
                    <VolumeX className="w-3.5 h-3.5" />
                  ) : (
                    <Volume2 className="w-3.5 h-3.5" />
                  )}
                </button>
                {/* Decorative Speaker Grille */}
                <div className="flex gap-1 -rotate-12" aria-hidden="true">
                  {[0, 1, 2].map((slot) => (
                    <span
                      key={slot}
                      className="w-1 h-4 rounded-full bg-orange-950/25 shadow-inner"
                    />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Mobile Cartridge Switcher Strip */}
          <div className="sm:hidden mt-5 flex flex-wrap items-center justify-center gap-2 max-w-full px-2 py-1">
            {PROJECTS.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                onClick={() => jumpToProject(idx)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap border transition-colors cursor-pointer ${
                  idx === activeIndex
                    ? 'bg-[#141414] text-white border-[#141414]'
                    : 'bg-white text-[#525252] border-black/10'
                }`}
              >
                {p.shortLabel}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Case Study / Live Preview Modal */}
      <AnimatePresence>
        {modalMode && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setModalMode(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={`${activeProject.title} ${
                modalMode === 'case-study' ? 'Case Study' : 'Live Product Preview'
              }`}
              initial={{ opacity: 0, scale: 0.94, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 14 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[640px] rounded-2xl bg-white border border-black/10 shadow-2xl overflow-hidden"
            >
              <div
                className="px-6 py-5 flex items-center justify-between text-white"
                style={{ backgroundColor: activeProject.accentBg }}
              >
                <div>
                  <span className="text-[11px] uppercase tracking-wider opacity-80 font-medium">
                    {modalMode === 'case-study' ? 'Case Study' : 'Interactive Product Preview'} ·{' '}
                    {activeProject.year}
                  </span>
                  <h3 className="text-xl font-bold mt-0.5">{activeProject.title}</h3>
                </div>
                <button
                  type="button"
                  aria-label="Close project modal"
                  onClick={() => setModalMode(null)}
                  className="w-9 h-9 rounded-lg bg-black/20 hover:bg-black/35 flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 space-y-5">
                <div className="h-[190px] rounded-xl overflow-hidden border border-black/10">
                  <ProjectScreenPreview project={activeProject} />
                </div>

                {modalMode === 'case-study' ? (
                  <div className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="p-3.5 rounded-xl bg-neutral-50 border border-black/[0.06]">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                          The Challenge
                        </h4>
                        <p className="mt-1.5 text-[13px] leading-relaxed text-[#262626]">
                          {activeProject.challenge}
                        </p>
                      </div>
                      <div className="p-3.5 rounded-xl bg-neutral-50 border border-black/[0.06]">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                          The Solution
                        </h4>
                        <p className="mt-1.5 text-[13px] leading-relaxed text-[#262626]">
                          {activeProject.solution}
                        </p>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-500 mb-2">
                        Key Outcomes
                      </h4>
                      <ul className="space-y-1.5">
                        {activeProject.outcomes.map((o) => (
                          <li
                            key={o}
                            className="flex items-center gap-2 text-[13px] text-[#141414]"
                          >
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                            <span>{o}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <p className="text-sm text-[#404040] leading-relaxed">
                      {activeProject.description}
                    </p>
                    <p className="text-xs text-[#737373]">
                      Role: <strong className="text-[#141414]">{activeProject.role}</strong> ·{' '}
                      {activeProject.category}
                    </p>
                  </div>
                )}

                <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-black/[0.06]">
                  <button
                    type="button"
                    onClick={() =>
                      setModalMode(modalMode === 'case-study' ? 'live' : 'case-study')
                    }
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A58CA] hover:underline cursor-pointer"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>
                      {modalMode === 'case-study'
                        ? 'Switch to Live Preview'
                        : 'Read Full Case Study'}
                    </span>
                  </button>

                  {activeProject.liveUrl.startsWith('http') ? (
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#141414] text-white text-xs font-medium hover:bg-[#262626]"
                    >
                      <span>Visit External Site</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setModalMode(null)}
                      className="px-4 py-2 rounded-lg bg-[#141414] text-white text-xs font-medium hover:bg-[#262626] cursor-pointer"
                    >
                      Done Exploring
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
