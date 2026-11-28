import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, RotateCcw, Send } from 'lucide-react';
import { TESTIMONIALS } from '../data/portfolioData';
import { validateContactForm } from '../utils/portfolioLogic';
import { playRetroTone } from '../utils/sound';

function MonetPaintingCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let t = 0;

    // Deterministic Impressionist garden strokes (Claude Monet tribute)
    const strokes = Array.from({ length: 140 }, (_, i) => ({
      x: ((i * 53) % 260),
      y: ((i * 37) % 280),
      rx: 6 + (i % 10),
      ry: 3 + (i % 5),
      angle: ((i * 29) % 180) * (Math.PI / 180),
      hue:
        i % 5 === 0
          ? '#FDE68A'
          : i % 5 === 1
          ? '#D97706'
          : i % 5 === 2
          ? '#3F6212'
          : i % 5 === 3
          ? '#FEF3C7'
          : '#9A3412',
      phase: i * 0.25,
    }));

    const render = () => {
      const w = (canvas.width = 260);
      const h = (canvas.height = 280);

      const bgGrad = ctx.createLinearGradient(0, 0, w, h);
      bgGrad.addColorStop(0, '#365314');
      bgGrad.addColorStop(0.55, '#4D7C0F');
      bgGrad.addColorStop(1, '#713F12');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, w, h);

      strokes.forEach((s) => {
        ctx.save();
        ctx.translate(s.x, s.y + Math.sin(t + s.phase) * 1.4);
        ctx.rotate(s.angle);
        ctx.fillStyle = s.hue;
        ctx.globalAlpha = 0.72;
        ctx.beginPath();
        ctx.ellipse(0, 0, s.rx, s.ry, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      t += 0.018;
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full object-cover"
    />
  );
}

export default function TestimonialsAndContact() {
  const [flipped, setFlipped] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleFlip = (next: boolean) => {
    setFlipped(next);
    playRetroTone('flip', false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = validateContactForm({ name, email, message });
    if (!res.valid) {
      setErrors(res.errors);
      return;
    }
    setErrors({});
    setSubmitted(true);
    playRetroTone('chime', false);
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setMessage('');
    setErrors({});
    setSubmitted(false);
  };

  return (
    <>
      {/* Testimonials Section */}
      <section className="py-14 sm:py-20 px-5 sm:px-8 max-w-[1160px] mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="text-center font-serif italic text-[28px] sm:text-[34px] text-[#141414] mb-10"
        >
          <span className="font-script not-italic text-[42px] leading-none mr-[-3px]">
            H
          </span>
          ear from the people I have worked with
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {TESTIMONIALS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              whileHover={{ y: -4 }}
              className="rounded-xl bg-[#F4F4F5] border border-black/[0.06] p-5 flex flex-col justify-between min-h-[245px] transition-shadow hover:shadow-[0_14px_30px_-14px_rgba(0,0,0,0.12)]"
            >
              <p className="text-[11.5px] leading-[1.65] text-[#404040]">
                {item.quote}
              </p>

              <div className="mt-5 pt-3 border-t border-black/[0.06] flex items-center gap-2.5">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold text-white shrink-0"
                  style={{ backgroundColor: item.avatarBg }}
                >
                  {item.initials}
                </div>
                <div className="min-w-0">
                  <p className="text-[12px] font-semibold text-[#141414] truncate">
                    {item.name}
                  </p>
                  <p className="text-[10px] text-[#737373] truncate">
                    {item.role}, {item.company}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Get in Touch — 3D Flip Monet Postcard */}
      <section id="contact" className="py-16 sm:py-24 px-5 sm:px-8">
        <div className="max-w-[1040px] mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55 }}
            className="text-center font-serif italic text-[30px] sm:text-[36px] text-[#141414] mb-8"
          >
            <span className="font-script not-italic text-[44px] leading-none mr-[-3px]">
              G
            </span>
            et in touch!
          </motion.h2>

          <div className="flex flex-col lg:flex-row items-center justify-center gap-6 lg:gap-10">
            <p className="hidden lg:block text-[11px] text-[#8A8A8A] w-[150px] text-right">
              Hey, you made it till here
            </p>

            {/* 3D Flip Container */}
            <div className="w-full max-w-[490px] perspective-1200">
              <motion.div
                animate={{ rotateY: flipped ? 180 : 0 }}
                transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
                className="relative w-full min-h-[296px] preserve-3d"
              >
                {/* FRONT FACE: Monet Botanical Postcard */}
                <div
                  className={`grid grid-cols-1 sm:grid-cols-12 rounded-2xl overflow-hidden bg-white border border-black/15 shadow-[0_26px_54px_-18px_rgba(0,0,0,0.25)] backface-hidden ${
                    flipped ? 'pointer-events-none' : ''
                  }`}
                >
                  {/* Left Botanical Painting Half */}
                  <div className="sm:col-span-6 relative min-h-[200px] sm:min-h-[296px] overflow-hidden p-4 flex flex-col justify-between text-white">
                    <MonetPaintingCanvas />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-black/30"
                    />

                    <div className="relative z-10 grid grid-cols-2 gap-1 text-[11px] font-serif tracking-widest uppercase text-amber-100/95">
                      <span className="text-right col-span-2">WRITE</span>
                      <span className="text-left mt-6">TO ME</span>
                      <span className="text-right mt-12">LIKE</span>
                      <span className="text-left col-span-2 mt-6">OLD TIMES</span>
                    </div>

                    <div className="relative z-10 flex items-center justify-between text-[8.5px] text-amber-100/80 font-medium">
                      <span>A Digital Post</span>
                      <span>Art by Claude Monet</span>
                    </div>
                  </div>

                  {/* Right Cream Paper CTA Half */}
                  <div className="sm:col-span-6 bg-[#FDFBF7] p-6 flex flex-col justify-between text-center">
                    <div>
                      <h3 className="font-serif italic text-[26px] leading-[1.12] text-[#5C1414]">
                        What moves the
                        <br />
                        world moves you
                        <br />
                        &amp; me!
                      </h3>
                      <p className="mt-2 text-[10.5px] text-[#7F1D1D]/80 font-medium">
                        &amp; we were created to create
                      </p>
                    </div>

                    <div className="mt-6">
                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => handleFlip(true)}
                        className="w-full py-2.5 px-4 rounded-md bg-[#6B1414] hover:bg-[#520E0E] text-white text-[11px] font-bold tracking-[0.14em] uppercase shadow-sm cursor-pointer transition-colors"
                      >
                        Tap the Card
                      </motion.button>
                      <p className="mt-2.5 text-[9.5px] text-[#737373]">
                        Let&apos;s turn ideas into real experiences
                      </p>
                    </div>
                  </div>
                </div>

                {/* BACK FACE: Interactive Digital Post Composer */}
                <div
                  className={`absolute inset-0 rounded-2xl bg-[#FDFBF7] border border-black/15 shadow-[0_26px_54px_-18px_rgba(0,0,0,0.25)] p-5 sm:p-6 backface-hidden rotate-y-180 flex flex-col justify-between ${
                    !flipped ? 'pointer-events-none' : ''
                  }`}
                >
                  <div className="flex items-center justify-between border-b border-black/10 pb-2.5">
                    <div>
                      <h3 className="font-serif italic text-xl text-[#5C1414]">
                        Write to Shahriar
                      </h3>
                      <p className="text-[10.5px] text-[#737373]">
                        Direct digital postcard · replies within 24h
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleFlip(false)}
                      aria-label="Flip postcard back to front"
                      className="inline-flex items-center gap-1 text-[11px] font-medium text-[#525252] hover:text-[#141414] px-2 py-1 rounded bg-black/5 cursor-pointer"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>Front</span>
                    </button>
                  </div>

                  {submitted ? (
                    <div className="my-auto py-6 text-center space-y-2.5">
                      <CheckCircle2 className="w-9 h-9 text-emerald-600 mx-auto" />
                      <p className="text-sm font-semibold text-[#141414]">
                        Postcard delivered, {name}!
                      </p>
                      <p className="text-xs text-[#525252] max-w-[280px] mx-auto">
                        Thanks for reaching out. I&apos;ll reply to{' '}
                        <span className="font-medium text-[#141414]">{email}</span>{' '}
                        shortly.
                      </p>
                      <button
                        type="button"
                        onClick={resetForm}
                        className="mt-2 px-4 py-1.5 rounded-md bg-[#6B1414] text-white text-xs font-medium cursor-pointer"
                      >
                        Send Another Note
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="mt-3 space-y-2.5" noValidate>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <div>
                          <label htmlFor="postcard-name" className="sr-only">
                            Your Name
                          </label>
                          <input
                            id="postcard-name"
                            type="text"
                            placeholder="Your name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full px-3 py-1.5 rounded-md bg-white border border-black/15 text-xs text-[#141414] focus:outline-2 focus:outline-[#6B1414]"
                          />
                          {errors.name && (
                            <p className="mt-0.5 text-[10px] text-red-600">
                              {errors.name}
                            </p>
                          )}
                        </div>
                        <div>
                          <label htmlFor="postcard-email" className="sr-only">
                            Your Email
                          </label>
                          <input
                            id="postcard-email"
                            type="email"
                            placeholder="you@domain.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-3 py-1.5 rounded-md bg-white border border-black/15 text-xs text-[#141414] focus:outline-2 focus:outline-[#6B1414]"
                          />
                          {errors.email && (
                            <p className="mt-0.5 text-[10px] text-red-600">
                              {errors.email}
                            </p>
                          )}
                        </div>
                      </div>

                      <div>
                        <label htmlFor="postcard-message" className="sr-only">
                          Your Message
                        </label>
                        <textarea
                          id="postcard-message"
                          rows={3}
                          placeholder="Tell me about your product, idea, or role..."
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          className="w-full px-3 py-1.5 rounded-md bg-white border border-black/15 text-xs text-[#141414] resize-none focus:outline-2 focus:outline-[#6B1414]"
                        />
                        {errors.message && (
                          <p className="mt-0.5 text-[10px] text-red-600">
                            {errors.message}
                          </p>
                        )}
                      </div>

                      <button
                        type="submit"
                        className="w-full py-2 rounded-md bg-[#6B1414] hover:bg-[#520E0E] text-white text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>Send Postcard</span>
                      </button>
                    </form>
                  )}
                </div>
              </motion.div>
            </div>

            <p className="hidden lg:block text-[11px] text-[#8A8A8A] w-[150px] text-left">
              It would be rude to not say Hi
            </p>
          </div>

          <p className="mt-5 text-center text-[11px] text-[#8A8A8A]">
            Tap the card!
          </p>
        </div>
      </section>
    </>
  );
}
