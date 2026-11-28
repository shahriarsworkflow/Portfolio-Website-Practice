import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  MapPin,
  GraduationCap,
  Briefcase,
  X,
  Twitter,
  Dribbble,
  Github,
  Linkedin,
  Layers,
  Globe,
} from 'lucide-react';
import { MARATHON_PHOTOS, CREATION_STEPS, MarathonPhoto } from '../data/portfolioData';
import { toBionicTokens, wrapIndex } from '../utils/portfolioLogic';
import { playRetroTone } from '../utils/sound';

const BIO_TEXT =
  "I'm a Computer Science & Engineering graduate, currently working as a Software Graduate Intern at Intel. Over the years, I've had the chance to lead teams and work on real-world projects that taught me how to build digital experiences that matter. I focus on designing and developing user-centered products that scale well. Through hands-on work, trial and error, and a lot of learning along the way, I've come to see what separates good design from truly great design.";

function PhotoIllustration({ photo }: { photo: MarathonPhoto }) {
  if (photo.theme === 'marathon') {
    return (
      <div className="w-full h-full bg-gradient-to-b from-[#0EA5E9] via-[#38BDF8] to-[#1E3A8A] relative overflow-hidden flex flex-col justify-end p-4 text-white">
        {/* Stylized running crowd & dawn horizon */}
        <svg viewBox="0 0 240 280" className="absolute inset-0 w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="dawnSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0284C7" />
              <stop offset="55%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#0F172A" />
            </linearGradient>
          </defs>
          <rect width="240" height="280" fill="url(#dawnSky)" />
          <circle cx="195" cy="54" r="24" fill="#FEF08A" opacity="0.85" />
          {/* City trees silhouette */}
          <path d="M0 165 Q40 130 85 160 T175 155 T240 165 L240 280 L0 280 Z" fill="#064E3B" opacity="0.6" />
          {/* Road */}
          <path d="M0 185 L240 185 L240 280 L0 280 Z" fill="#1E293B" />
          {/* Foreground runner */}
          <circle cx="122" cy="148" r="16" fill="#D97706" />
          <path d="M108 139c4-11 24-11 28 0z" fill="#111827" />
          <rect x="96" y="168" width="52" height="72" rx="14" fill="#1D4ED8" />
          {/* Bib #4187 */}
          <rect x="104" y="190" width="36" height="22" rx="3" fill="#FFFFFF" />
          <text x="122" y="205" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#111827" fontFamily="monospace">
            4187
          </text>
        </svg>
        <div className="relative z-10 bg-black/45 backdrop-blur-sm rounded-lg px-2.5 py-1.5 border border-white/15">
          <p className="text-[11px] font-semibold">{photo.title}</p>
          <p className="text-[9px] text-sky-200">{photo.subtitle}</p>
        </div>
      </div>
    );
  }

  if (photo.theme === 'vit') {
    return (
      <div className="w-full h-full bg-gradient-to-br from-[#312E81] via-[#4F46E5] to-[#0F172A] relative overflow-hidden flex flex-col justify-end p-4 text-white">
        <div className="absolute inset-4 rounded-xl border border-white/15 bg-white/5 p-3 flex flex-col justify-between">
          <div className="flex justify-between text-[9px] font-mono text-indigo-200">
            <span>IEEECS · VIT</span>
            <span>23—24</span>
          </div>
          <div className="my-auto text-center">
            <p className="font-serif italic text-3xl text-white">Riviera</p>
            <p className="text-[10px] tracking-[0.2em] uppercase text-indigo-200 mt-1">
              Head of Design
            </p>
          </div>
          <div className="h-1.5 rounded-full bg-white/15 overflow-hidden">
            <div className="w-4/5 h-full bg-amber-300" />
          </div>
        </div>
        <div className="relative z-10 bg-black/45 backdrop-blur-sm rounded-lg px-2.5 py-1.5 border border-white/15">
          <p className="text-[11px] font-semibold">{photo.title}</p>
          <p className="text-[9px] text-indigo-200">{photo.subtitle}</p>
        </div>
      </div>
    );
  }

  if (photo.theme === 'studio') {
    return (
      <div className="w-full h-full bg-gradient-to-br from-[#18181B] via-[#27272A] to-[#09090B] relative overflow-hidden flex flex-col justify-end p-4 text-white">
        <div className="absolute inset-4 rounded-xl border border-orange-500/30 bg-gradient-to-tr from-orange-500/20 to-sky-500/10 p-3 flex flex-col justify-center items-center">
          <div className="w-16 h-16 rounded-full border-2 border-dashed border-orange-400/70 flex items-center justify-center">
            <span className="font-mono text-xs text-orange-300">60 FPS</span>
          </div>
          <p className="mt-3 font-mono text-[10px] text-zinc-300">
            shader_fragment.glsl
          </p>
        </div>
        <div className="relative z-10 bg-black/55 backdrop-blur-sm rounded-lg px-2.5 py-1.5 border border-white/15">
          <p className="text-[11px] font-semibold">{photo.title}</p>
          <p className="text-[9px] text-orange-300">{photo.subtitle}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-gradient-to-b from-[#FDE68A] via-[#F59E0B] to-[#9A3412] relative overflow-hidden flex flex-col justify-end p-4 text-white">
      <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_70%_25%,#FFFBEB,transparent_55%)]" />
      <div className="relative z-10 bg-black/45 backdrop-blur-sm rounded-lg px-2.5 py-1.5 border border-white/15">
        <p className="text-[11px] font-semibold">{photo.title}</p>
        <p className="text-[9px] text-amber-200">{photo.subtitle}</p>
      </div>
    </div>
  );
}

export default function AboutSection() {
  const [bionicEnabled, setBionicEnabled] = useState(true);
  const [bionicInfoOpen, setBionicInfoOpen] = useState(false);
  const [photoIdx, setPhotoIdx] = useState(0);
  const [activeStep, setActiveStep] = useState(0);

  const tokens = toBionicTokens(BIO_TEXT);
  const currentPhoto = MARATHON_PHOTOS[photoIdx];

  const cyclePhoto = () => {
    setPhotoIdx((prev) => wrapIndex(prev + 1, MARATHON_PHOTOS.length));
    playRetroTone('flip', false);
  };

  return (
    <section
      id="about"
      className="py-16 sm:py-24 px-5 sm:px-8 max-w-[1100px] mx-auto"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
        {/* Column 1: WAIT A MINUTE / WHO ARE YOU? + Bionic Reading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="lg:col-span-4 space-y-4"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#737373]">
                Wait a minute
              </p>
              <h2 className="mt-1 font-serif italic text-[28px] sm:text-[32px] leading-none text-[#141414]">
                <span className="font-script not-italic text-[40px] leading-none mr-[-3px]">
                  W
                </span>
                HO ARE YOU?
              </h2>
            </div>

            {/* Small square portrait card next to heading matching Photoshop design */}
            <div className="w-11 h-11 rounded-lg overflow-hidden border border-black/10 shadow-sm shrink-0 bg-gradient-to-br from-emerald-800 to-slate-900 flex items-center justify-center">
              <svg viewBox="0 0 44 44" className="w-11 h-11" aria-hidden="true">
                <rect width="44" height="44" fill="#0F172A" />
                <circle cx="22" cy="17" r="7.5" fill="#FCD34D" />
                <path d="M14 14c2-6 14-6 16 0z" fill="#18181B" />
                <path d="M9 42c2-9 24-9 26 0" fill="#1E293B" />
              </svg>
            </div>
          </div>

          {/* Bio text with Bionic Reading toggle */}
          <p className="text-[13px] leading-[1.7] text-[#3F3F46]">
            {bionicEnabled
              ? tokens.map((tok, i) => (
                  <span key={i}>
                    <strong className="font-semibold text-[#111111]">
                      {tok.bold}
                    </strong>
                    <span>{tok.rest}</span>
                    {tok.trailingSpace}
                  </span>
                ))
              : BIO_TEXT}
          </p>

          {/* Bionic Reading Callout Box */}
          <div className="rounded-xl bg-[#F3F4F6] border border-black/[0.06] p-3.5 text-[11.5px] leading-relaxed text-[#525252]">
            <p>
              What you just experienced is called{' '}
              <strong className="font-bold text-[#141414]">BIONIC READING</strong>.
              Learn more about it{' '}
              <button
                type="button"
                onClick={() => setBionicInfoOpen(true)}
                className="text-[#0A58CA] underline font-medium hover:text-[#0849AA] cursor-pointer"
              >
                here
              </button>
              .
            </p>
            <div className="mt-2 flex items-center justify-between pt-2 border-t border-black/[0.06]">
              <span className="text-[10px] text-[#737373]">
                Reading Mode
              </span>
              <button
                type="button"
                onClick={() => setBionicEnabled((prev) => !prev)}
                className="text-[10.5px] font-semibold text-[#141414] bg-white px-2.5 py-1 rounded-md border border-black/10 hover:bg-neutral-50 cursor-pointer"
              >
                {bionicEnabled ? 'Bionic: On' : 'Bionic: Off'}
              </button>
            </div>
          </div>

          {/* Location & Education Metadata */}
          <ul className="pt-2 space-y-1.5 text-[11.5px] text-[#525252]">
            <li className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-[#0A58CA] shrink-0" aria-hidden="true" />
              <span>Pondicherry, In</span>
            </li>
            <li className="flex items-center gap-2">
              <GraduationCap className="w-3.5 h-3.5 text-[#525252] shrink-0" aria-hidden="true" />
              <span>Vellore Institute of Technology, Vellore, In</span>
            </li>
            <li className="flex items-center gap-2">
              <Briefcase className="w-3.5 h-3.5 text-[#525252] shrink-0" aria-hidden="true" />
              <span>Bangalore, In</span>
            </li>
          </ul>
        </motion.div>

        {/* Column 2: Interactive Stacked Photo Deck ("Marathon of Life") */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="lg:col-span-4 flex flex-col items-center justify-center pt-2 lg:pt-8"
        >
          <div className="relative w-[225px] h-[275px] select-none">
            {MARATHON_PHOTOS.map((photo, idx) => {
              const stackPos = wrapIndex(idx - photoIdx, MARATHON_PHOTOS.length);
              const isFront = stackPos === 0;
              const rotateDeg =
                stackPos === 0 ? 0 : stackPos === 1 ? -6 : stackPos === 2 ? 6 : -3;
              const translateX =
                stackPos === 0 ? 0 : stackPos === 1 ? -12 : stackPos === 2 ? 12 : -4;
              const translateY = stackPos * 3;
              const scale = 1 - stackPos * 0.04;

              return (
                <motion.button
                  key={photo.id}
                  type="button"
                  onClick={cyclePhoto}
                  aria-label={`Photo ${idx + 1} of ${MARATHON_PHOTOS.length}: ${photo.title}. Click to cycle stack.`}
                  animate={{
                    rotate: rotateDeg,
                    x: translateX,
                    y: translateY,
                    scale,
                    zIndex: MARATHON_PHOTOS.length - stackPos,
                  }}
                  whileHover={isFront ? { y: -6, scale: 1.02 } : undefined}
                  whileTap={isFront ? { scale: 0.97 } : undefined}
                  transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                  className="absolute inset-0 w-full h-full rounded-[22px] overflow-hidden border-4 border-white shadow-[0_18px_38px_-14px_rgba(0,0,0,0.28)] cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-[#0B5ED7]"
                >
                  <PhotoIllustration photo={photo} />
                </motion.button>
              );
            })}
          </div>

          <div className="mt-5 text-center">
            <p className="text-[12px] font-medium text-[#262626]">
              Marathon of Life
            </p>
            <p className="text-[10.5px] text-[#737373] mt-0.5">
              {currentPhoto.date} · Tap deck ({photoIdx + 1}/{MARATHON_PHOTOS.length})
            </p>
            <p className="mt-1.5 text-[11px] text-[#525252] max-w-[230px]">
              {currentPhoto.caption}
            </p>
          </div>
        </motion.div>

        {/* Column 3: Strength, Cycle of My Creation, IEEECS & Socials */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.14 }}
          className="lg:col-span-4 space-y-5"
        >
          <p className="text-[13px] leading-[1.65] text-[#404040]">
            My strength lies in bridging design and development. A skill I&apos;ve
            sharpened through hands-on freelancing as both a UI/UX designer and
            front-end developer.
          </p>

          {/* Cycle of my Creation interactive stepper */}
          <div>
            <h3 className="text-[13px] font-semibold text-[#141414] mb-2">
              Cycle of my Creation
            </h3>
            <div className="rounded-xl bg-[#F3F4F6] border border-black/[0.06] p-3.5">
              <div className="flex flex-wrap items-center gap-1 text-[11.5px] leading-relaxed">
                {CREATION_STEPS.map((step, idx) => (
                  <span key={step.id} className="inline-flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => setActiveStep(idx)}
                      className={`px-1.5 py-0.5 rounded transition-colors cursor-pointer ${
                        activeStep === idx
                          ? 'bg-[#141414] text-white font-semibold'
                          : 'text-[#262626] hover:bg-black/5 font-medium'
                      }`}
                    >
                      {step.label}
                    </button>
                    {idx < CREATION_STEPS.length - 1 && (
                      <span className="text-[#8A8A8A]" aria-hidden="true">
                        →
                      </span>
                    )}
                  </span>
                ))}
              </div>
              <p className="mt-2.5 text-[11px] text-[#525252] leading-relaxed">
                {CREATION_STEPS[activeStep].detail}
              </p>
            </div>
            <p className="mt-2 text-[11.5px] leading-relaxed text-[#737373]">
              It&apos;s not just about ideas; it&apos;s about shaping them with
              discipline and bringing them to life with creativity.
            </p>
          </div>

          <p className="text-[12.5px] leading-[1.65] text-[#404040]">
            Also, I was the Head of Design at IEEECS Student Chapter for the term
            23–24. I was also part of the Design Team at Riviera 23, the annual
            fest of VIT.
          </p>

          {/* Find me at */}
          <div className="pt-2">
            <p className="text-[11px] text-[#737373] text-right mb-2">
              find me at
            </p>
            <div className="flex items-center justify-end gap-2.5 flex-wrap">
              {[
                { label: 'Twitter', href: 'https://twitter.com', Icon: Twitter },
                { label: 'Dribbble', href: 'https://dribbble.com', Icon: Dribbble },
                { label: 'Layers', href: 'https://layers.to', Icon: Layers },
                { label: 'GitHub', href: 'https://github.com', Icon: Github },
                { label: 'LinkedIn', href: 'https://linkedin.com', Icon: Linkedin },
                { label: 'Portfolio', href: '#projects', Icon: Globe },
              ].map(({ label, href, Icon }) => (
                <motion.a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noreferrer' : undefined}
                  aria-label={label}
                  whileHover={{ y: -2, scale: 1.1 }}
                  className="w-7 h-7 rounded-md bg-white border border-black/10 flex items-center justify-center text-[#262626] hover:text-[#0A58CA] hover:border-[#0A58CA]/30 transition-colors"
                >
                  <Icon className="w-3.5 h-3.5" />
                </motion.a>
              ))}
              <a
                href="https://behance.net"
                target="_blank"
                rel="noreferrer"
                aria-label="Behance"
                className="px-1.5 h-7 rounded-md bg-white border border-black/10 flex items-center justify-center text-[11px] font-bold text-[#262626] hover:text-[#0A58CA]"
              >
                Bē
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bionic Reading Info Modal */}
      <AnimatePresence>
        {bionicInfoOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setBionicInfoOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="About Bionic Reading"
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[440px] rounded-2xl bg-white border border-black/10 p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-base font-bold text-[#141414]">
                  What is Bionic Reading?
                </h3>
                <button
                  type="button"
                  aria-label="Close Bionic Reading info"
                  onClick={() => setBionicInfoOpen(false)}
                  className="w-8 h-8 rounded-lg hover:bg-neutral-100 flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-[13px] leading-relaxed text-[#404040]">
                <strong>Bionic</strong> <strong>Read</strong>ing{' '}
                <strong>gui</strong>des the <strong>ey</strong>es through{' '}
                <strong>te</strong>xt using <strong>artif</strong>icial{' '}
                <strong>fixat</strong>ion points. By{' '}
                <strong>highli</strong>ghting the <strong>init</strong>ial{' '}
                <strong>let</strong>ters of each <strong>wo</strong>rd, your{' '}
                <strong>br</strong>ain <strong>auto</strong>-completes the{' '}
                <strong>re</strong>st at higher <strong>spe</strong>ed.
              </p>
              <div className="mt-5 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setBionicEnabled((p) => !p);
                    setBionicInfoOpen(false);
                  }}
                  className="px-4 py-2 rounded-lg bg-[#141414] text-white text-xs font-medium cursor-pointer"
                >
                  {bionicEnabled ? 'Disable Bionic Mode' : 'Enable Bionic Mode'}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
