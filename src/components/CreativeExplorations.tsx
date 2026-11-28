import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import { X, Play, Sparkles, Sliders } from 'lucide-react';

type LabMode = 'plasma' | 'particles' | 'kinetic';

export default function CreativeExplorations() {
  const [modalOpen, setModalOpen] = useState(false);
  const [labMode, setLabMode] = useState<LabMode>('plasma');
  const [intensity, setIntensity] = useState(1.0);

  const previewCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const modalCanvasRef = useRef<HTMLCanvasElement | null>(null);

  // Ambient live shader-like canvas inside the Creative Explorations bezel
  useEffect(() => {
    const canvas = previewCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let t = 0;

    const render = () => {
      const w = (canvas.width = 420);
      const h = (canvas.height = 240);

      ctx.fillStyle = '#090D16';
      ctx.fillRect(0, 0, w, h);

      // Animated undulating aurora / shader ribbons
      for (let i = 0; i < 4; i++) {
        const grad = ctx.createRadialGradient(
          w * (0.28 + 0.16 * i) + Math.sin(t * 0.7 + i) * 35,
          h * 0.45 + Math.cos(t * 0.9 + i * 1.4) * 28,
          10,
          w * 0.5,
          h * 0.5,
          190
        );
        const colors = [
          'rgba(56, 189, 248, 0.35)',
          'rgba(59, 130, 246, 0.28)',
          'rgba(249, 115, 22, 0.18)',
          'rgba(14, 165, 233, 0.26)',
        ];
        grad.addColorStop(0, colors[i]);
        grad.addColorStop(1, 'rgba(9, 13, 22, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
      }

      // Subtle wireframe wave
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
      ctx.lineWidth = 1;
      for (let row = 0; row < 5; row++) {
        ctx.beginPath();
        for (let x = 0; x <= w; x += 12) {
          const y =
            h * 0.68 +
            row * 10 +
            Math.sin(x * 0.025 + t * 1.5 + row * 0.5) * 10;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      t += 0.022;
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, []);

  // Interactive Motion Lab Canvas when modal is open
  useEffect(() => {
    if (!modalOpen) return;
    const canvas = modalCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let t = 0;
    let pointer = { x: 0.5, y: 0.5 };

    const handleMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer = {
        x: (e.clientX - rect.left) / rect.width,
        y: (e.clientY - rect.top) / rect.height,
      };
    };
    canvas.addEventListener('mousemove', handleMove);

    const particles = Array.from({ length: 65 }, (_, idx) => ({
      x: (idx * 73) % 680,
      y: (idx * 47) % 340,
      vx: ((idx % 5) - 2) * 0.45,
      vy: (((idx * 3) % 5) - 2) * 0.45,
      r: 2 + (idx % 4),
    }));

    const draw = () => {
      const w = (canvas.width = 680);
      const h = (canvas.height = 340);

      ctx.fillStyle = '#070A12';
      ctx.fillRect(0, 0, w, h);

      if (labMode === 'plasma') {
        const cx = pointer.x * w;
        const cy = pointer.y * h;
        for (let i = 0; i < 18; i++) {
          const radius = 30 + i * 16 + Math.sin(t * 2 + i * 0.4) * 10 * intensity;
          ctx.beginPath();
          ctx.arc(
            cx + Math.cos(t + i * 0.35) * 45 * intensity,
            cy + Math.sin(t * 1.1 + i * 0.3) * 35 * intensity,
            Math.max(4, radius),
            0,
            Math.PI * 2
          );
          ctx.strokeStyle = `hsla(${(195 + i * 9 + t * 25) % 360}, 85%, 62%, ${
            0.34 - i * 0.015
          })`;
          ctx.lineWidth = 1.6;
          ctx.stroke();
        }
      } else if (labMode === 'particles') {
        const mx = pointer.x * w;
        const my = pointer.y * h;
        particles.forEach((p, idx) => {
          p.x += p.vx * intensity;
          p.y += p.vy * intensity;
          if (p.x < 0 || p.x > w) p.vx *= -1;
          if (p.y < 0 || p.y > h) p.vy *= -1;

          const dx = mx - p.x;
          const dy = my - p.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 140) {
            p.x -= (dx / (dist || 1)) * 0.8 * intensity;
            p.y -= (dy / (dist || 1)) * 0.8 * intensity;
          }

          ctx.fillStyle = idx % 3 === 0 ? '#FF6B00' : '#38BDF8';
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();

          for (let j = idx + 1; j < particles.length; j++) {
            const q = particles[j];
            const d2 = Math.hypot(p.x - q.x, p.y - q.y);
            if (d2 < 85) {
              ctx.strokeStyle = `rgba(148, 163, 184, ${0.28 * (1 - d2 / 85)})`;
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(q.x, q.y);
              ctx.stroke();
            }
          }
        });
      } else {
        // Kinetic typography wave
        ctx.font = 'italic 600 44px "Cormorant Garamond", Georgia, serif';
        ctx.textAlign = 'center';
        const lines = ['CRAFT IN MOTION', 'THREE.JS · SHADERS', 'DESIGN × ENGINEERING'];
        lines.forEach((line, row) => {
          const yBase = 105 + row * 72;
          const xShift = Math.sin(t * 1.8 + row * 1.1) * 44 * intensity;
          ctx.fillStyle = row === 1 ? '#FF6B00' : 'rgba(248, 250, 252, 0.9)';
          ctx.fillText(line, w / 2 + xShift, yBase);
        });
      }

      t += 0.025;
      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafId);
      canvas.removeEventListener('mousemove', handleMove);
    };
  }, [modalOpen, labMode, intensity]);

  return (
    <section className="py-10 sm:py-14 px-5 sm:px-8 flex justify-center">
      {/* Skeuomorphic Dark Metallic Bezel Frame matching Photoshop reference */}
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-[330px] rounded-[42px] p-[11px] bg-gradient-to-b from-[#ECEEF2] via-[#D8DCE3] to-[#C2C7D0] shadow-[0_28px_60px_-20px_rgba(0,0,0,0.28),inset_0_2px_4px_rgba(255,255,255,0.9)] border border-black/10"
      >
        <div className="rounded-[32px] overflow-hidden bg-[#0D111A] border border-black/25 shadow-inner">
          {/* Top live shader canvas area */}
          <div className="relative h-[138px] px-5 pt-5 pb-4 flex flex-col justify-between overflow-hidden">
            <canvas
              ref={previewCanvasRef}
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="relative z-10 text-left">
              <span className="inline-block px-2 py-0.5 rounded bg-white/15 backdrop-blur-sm text-[10px] font-medium text-sky-200 tracking-wide">
                Latest
              </span>
              <h2 className="mt-1.5 text-[21px] font-bold tracking-tight text-white leading-tight">
                Creative Explorations
              </h2>
            </div>

            <div className="relative z-10 flex flex-wrap items-center gap-1.5 text-[10px] text-slate-200 font-medium">
              <span className="text-slate-400">in</span>
              <span className="px-1.5 py-0.5 rounded bg-white/10">Three JS</span>
              <span className="px-1.5 py-0.5 rounded bg-white/10">GSAP</span>
              <span className="px-1.5 py-0.5 rounded bg-white/10">Shaders</span>
              <span className="px-1.5 py-0.5 rounded bg-white/10">WebGL</span>
            </div>
          </div>

          {/* Bottom glossy tactile EXPLORE NOW button */}
          <div className="bg-gradient-to-b from-[#F5F6F8] to-[#E3E6EC] p-2.5 border-t border-white/60">
            <motion.button
              type="button"
              whileHover={{ scale: 1.015 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setModalOpen(true)}
              className="w-full py-2.5 rounded-[18px] bg-gradient-to-b from-white to-[#ECEFF4] hover:from-white hover:to-white text-[#262626] text-[12px] font-bold tracking-[0.14em] uppercase shadow-[0_2px_6px_rgba(0,0,0,0.08),inset_0_1px_0_rgba(255,255,255,0.9)] border border-black/10 flex items-center justify-center gap-2 cursor-pointer transition-all focus-visible:outline-2 focus-visible:outline-[#0B5ED7]"
            >
              <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
              <span>Explore Now</span>
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* Interactive Motion Graphics Lab Modal */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {modalOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="fixed inset-0 z-[100] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
                onClick={() => setModalOpen(false)}
              >
                <motion.div
                  role="dialog"
                  aria-modal="true"
                  aria-label="Creative Explorations Motion Lab"
                  initial={{ opacity: 0, scale: 0.96, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: 10 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="w-full max-w-[740px] rounded-2xl bg-[#111318] border border-white/15 text-white overflow-hidden shadow-2xl"
                >
                  <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
                    <div className="flex items-center gap-2.5">
                      <Sparkles className="w-4 h-4 text-[#FF6B00]" aria-hidden="true" />
                      <h3 className="text-base font-semibold tracking-tight">
                        Creative Explorations — Interactive Motion Lab
                      </h3>
                    </div>
                    <button
                      type="button"
                      aria-label="Close Creative Explorations Lab"
                      onClick={() => setModalOpen(false)}
                      className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/15 flex items-center justify-center cursor-pointer transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="p-5 sm:p-6">
                    <div className="relative rounded-xl overflow-hidden border border-white/10 bg-[#070A12]">
                      <canvas
                        ref={modalCanvasRef}
                        data-testid="explorations-canvas"
                        className="w-full h-[260px] sm:h-[320px] block cursor-crosshair"
                      />
                      <span className="absolute bottom-3 left-3 text-[11px] font-mono text-slate-400 bg-black/50 px-2 py-1 rounded">
                        Move cursor across canvas to warp field
                      </span>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                      <div className="flex items-center gap-1.5 p-1 bg-white/5 rounded-lg">
                        {(
                          [
                            { id: 'plasma', label: 'Orbital Shaders' },
                            { id: 'particles', label: 'Constellation Mesh' },
                            { id: 'kinetic', label: 'Kinetic Type' },
                          ] as const
                        ).map((tab) => (
                          <button
                            key={tab.id}
                            type="button"
                            onClick={() => setLabMode(tab.id)}
                            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                              labMode === tab.id
                                ? 'bg-white text-[#111318]'
                                : 'text-slate-300 hover:text-white'
                            }`}
                          >
                            {tab.label}
                          </button>
                        ))}
                      </div>

                      <label className="flex items-center gap-2.5 text-xs text-slate-300">
                        <Sliders className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                        <span>Motion Energy</span>
                        <input
                          type="range"
                          min="0.4"
                          max="2.0"
                          step="0.1"
                          value={intensity}
                          onChange={(e) => setIntensity(parseFloat(e.target.value))}
                          className="accent-[#FF6B00] w-24 cursor-pointer"
                        />
                      </label>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
