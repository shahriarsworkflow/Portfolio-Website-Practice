import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FileText, Handshake, ArrowUpRight, Sparkles } from 'lucide-react';
import { COMPANIES, CompanyItem } from '../data/portfolioData';

interface HeroSectionProps {
  onOpenBookCall: () => void;
  onOpenResume: () => void;
}

function CompanyLogo({ company }: { company: CompanyItem }) {
  if (company.id === 'intel') {
    return (
      <span className="font-sans font-bold tracking-tight text-[24px] sm:text-[26px] text-[#111827] lowercase select-none">
        intel<span className="text-[#0068B5]">.</span>
      </span>
    );
  }
  if (company.id === 'kuberns') {
    return (
      <span className="font-sans font-bold tracking-[0.06em] text-[15px] sm:text-[16px] text-[#0066FF] uppercase select-none">
        KUBERNS
      </span>
    );
  }
  if (company.id === 'astrik') {
    return (
      <span className="inline-flex items-center gap-1.5 font-sans font-bold text-[19px] sm:text-[21px] text-[#171717] select-none">
        <span className="text-[#5CB82E] text-[24px] leading-none">✳</span>
        <span>Astrik</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 font-sans font-extrabold text-[13px] sm:text-[14px] tracking-tight text-[#111827] uppercase select-none">
      <span className="w-5 h-5 rounded bg-[#E11D48] text-white inline-flex items-center justify-center text-[10px] font-black italic">
        IF
      </span>
      <span className="leading-none text-left">
        INSIDE
        <br />
        <span className="text-[11px] font-bold tracking-widest">FPV</span>
      </span>
    </span>
  );
}

export default function HeroSection({ onOpenBookCall, onOpenResume }: HeroSectionProps) {
  const [activeCompany, setActiveCompany] = useState<CompanyItem | null>(null);

  return (
    <section
      id="home"
      className="relative pt-10 sm:pt-14 pb-16 sm:pb-20 px-5 sm:px-8 overflow-hidden"
    >
      {/* Subtle ambient background grid & radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-45 paper-grain"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[780px] h-[360px] bg-radial from-sky-100/60 via-transparent to-transparent blur-3xl -z-10"
      />

      <div className="max-w-[900px] mx-auto text-center">
        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="text-[12px] sm:text-[13px] font-medium text-[#525252] tracking-wide mb-3"
        >
          I&apos;m Shahriar Al Jihad*
        </motion.p>

        {/* Expressive Editorial Serif Headline matching Photoshop design */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif italic font-medium text-[#111111] leading-[1.03] tracking-[-0.02em] text-[42px] sm:text-[62px] md:text-[74px] text-balance"
        >
          <span className="inline-block relative">
            <span className="font-script not-italic text-[56px] sm:text-[80px] md:text-[92px] leading-none mr-[-4px] text-[#111111]">
              P
            </span>
            roduct Designer
          </span>
          <br />
          <span className="text-[#18181B]">&amp; Web Developer</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="mt-5 text-[14px] sm:text-[16px] font-medium text-[#262626]"
        >
          who builds stunning, purposeful &amp; scalable products.
        </motion.p>

        {/* Intro paragraph */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
          className="mt-3 max-w-[540px] mx-auto text-[13px] sm:text-[14px] leading-[1.65] text-[#666666]"
        >
          Over the past few years, I&apos;ve helped launch cloud platforms, airport systems,
          restaurant brands, and even drone configurators — blending user insight,
          technical thinking, and a stubborn love for craft.
        </motion.p>

        {/* Dual Primary/Secondary CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
          className="mt-7 flex flex-wrap items-center justify-center gap-3"
        >
          <motion.button
            type="button"
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.16 }}
            onClick={onOpenBookCall}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0A58CA] hover:bg-[#0849AA] text-white text-[13px] font-medium shadow-[0_8px_20px_-6px_rgba(10,88,202,0.5)] cursor-pointer transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A58CA]"
          >
            <Handshake className="w-4 h-4 text-amber-300" aria-hidden="true" />
            <span>Let&apos;s Work together</span>
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.16 }}
            onClick={onOpenResume}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1F1F23] hover:bg-[#323238] text-white text-[13px] font-medium shadow-[0_8px_20px_-6px_rgba(0,0,0,0.3)] cursor-pointer transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F1F23]"
          >
            <FileText className="w-4 h-4 text-neutral-300" aria-hidden="true" />
            <span>Resume</span>
          </motion.button>
        </motion.div>

        {/* Previously at — Fanned Folder-Tab Company Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 max-w-[680px] mx-auto"
        >
          <p className="text-[11px] font-medium text-[#737373] tracking-wide mb-5">
            Previously at
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-2 items-end justify-center px-2">
            {COMPANIES.map((company, idx) => {
              const tilt =
                idx === 0 ? -3 : idx === 1 ? -1 : idx === 2 ? 1.5 : 3;
              const isSelected = activeCompany?.id === company.id;

              return (
                <motion.button
                  key={company.id}
                  type="button"
                  onMouseEnter={() => setActiveCompany(company)}
                  onFocus={() => setActiveCompany(company)}
                  onClick={() =>
                    setActiveCompany((prev) => (prev?.id === company.id ? null : company))
                  }
                  initial={{ rotate: tilt, y: idx % 2 === 0 ? 4 : 0 }}
                  whileHover={{
                    y: -10,
                    rotate: 0,
                    scale: 1.04,
                    zIndex: 20,
                  }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                  className={`relative group text-left rounded-t-xl rounded-b-lg bg-white border px-4 pt-5 pb-4 h-[108px] flex flex-col items-center justify-center cursor-pointer transition-shadow focus-visible:outline-2 focus-visible:outline-[#0B5ED7] ${
                    isSelected
                      ? 'border-[#141414]/40 shadow-[0_18px_36px_-12px_rgba(0,0,0,0.16)] z-10'
                      : 'border-black/[0.08] shadow-[0_8px_22px_-12px_rgba(0,0,0,0.1)] hover:shadow-[0_18px_34px_-12px_rgba(0,0,0,0.16)]'
                  }`}
                >
                  {/* Folder tab notch */}
                  <span
                    aria-hidden="true"
                    className="absolute -top-2 left-3 w-12 h-2.5 rounded-t-md bg-white border-t border-l border-r border-black/[0.08]"
                  >
                    <span className="absolute -bottom-[2px] left-0 right-0 h-[3px] bg-white" />
                  </span>
                  <CompanyLogo company={company} />
                  <span className="mt-2 text-[10px] text-[#737373] font-medium opacity-0 group-hover:opacity-100 transition-opacity truncate max-w-full">
                    {company.role}
                  </span>
                </motion.button>
              );
            })}
          </div>

          {/* Interactive Detail Drawer when hovering/clicking a company */}
          <AnimatePresence mode="wait">
            {activeCompany && (
              <motion.div
                key={activeCompany.id}
                initial={{ opacity: 0, y: -6, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6, scale: 0.98 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="mt-4 bg-white border border-black/[0.08] rounded-xl p-4 sm:p-5 text-left shadow-[0_14px_30px_-14px_rgba(0,0,0,0.12)]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: activeCompany.accentColor }}
                    />
                    <h3 className="text-sm font-semibold text-[#141414]">
                      {activeCompany.name} — {activeCompany.role}
                    </h3>
                  </div>
                  <span className="text-[11px] font-mono text-[#737373] tabular-nums">
                    {activeCompany.period} · {activeCompany.location}
                  </span>
                </div>
                <p className="mt-2 text-[13px] leading-relaxed text-[#525252]">
                  {activeCompany.summary}
                </p>
                <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[12px] text-[#262626]">
                  {activeCompany.highlights.map((h) => (
                    <span key={h} className="inline-flex items-center gap-1.5">
                      <Sparkles className="w-3 h-3 text-[#0A58CA]" aria-hidden="true" />
                      {h}
                    </span>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Bottom helper strip */}
          <div className="mt-3 flex items-center justify-between text-[11px] text-[#8A8A8A] px-1">
            <span>Hover or tap a company to see details</span>
            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-1.5 text-[#525252] hover:text-[#141414] font-medium transition-colors cursor-pointer"
            >
              <span className="inline-flex items-center justify-center px-1 py-0.5 rounded bg-red-600 text-white text-[8px] font-bold tracking-wider">
                PDF
              </span>
              <span>Grab my Resume</span>
              <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
