import { useState, useEffect } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenBookCall: () => void;
  onOpenResume: () => void;
}

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ onOpenBookCall, onOpenResume }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FBFBFB]/90 backdrop-blur-md border-b border-black/[0.06] shadow-[0_2px_20px_-8px_rgba(0,0,0,0.06)]'
          : 'bg-transparent'
      }`}
    >
      {/* Smooth kinetic scroll indicator */}
      <motion.div
        style={{ scaleX }}
        className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#141414] origin-left opacity-70 pointer-events-none"
      />

      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Brand Lockup (Avatar + Name) */}
        <a
          href="#home"
          className="flex items-center gap-2.5 group whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B5ED7] rounded-md"
        >
          <div className="w-8 h-8 rounded-full overflow-hidden bg-gradient-to-br from-[#27272A] to-[#09090B] flex items-center justify-center ring-1 ring-black/10 transition-transform duration-200 group-hover:scale-105">
            <svg viewBox="0 0 36 36" className="w-8 h-8" aria-hidden="true">
              <defs>
                <linearGradient id="navAvatarBg" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#3B82F6" />
                  <stop offset="100%" stopColor="#1E293B" />
                </linearGradient>
              </defs>
              <rect width="36" height="36" fill="url(#navAvatarBg)" />
              <circle cx="18" cy="14" r="6" fill="#FDE68A" />
              <path d="M12 12c1-5 11-6 12 0-2-2-10-2-12 0z" fill="#18181B" />
              <path d="M8 33c1.5-7 18.5-7 20 0" fill="#18181B" />
              <rect x="13" y="12.5" width="4" height="2.6" rx="1" fill="none" stroke="#18181B" strokeWidth="0.9" />
              <rect x="19" y="12.5" width="4" height="2.6" rx="1" fill="none" stroke="#18181B" strokeWidth="0.9" />
            </svg>
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-[13px] font-semibold tracking-tight text-[#141414]">
              Shahriar Al Jihad
            </span>
            <span className="text-[9px] tracking-[0.09em] text-[#737373] font-medium uppercase mt-0.5">
              Open for new roles
            </span>
          </div>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="relative text-[13px] font-medium text-[#525252] hover:text-[#141414] transition-colors py-1 whitespace-nowrap shrink-0 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B5ED7] rounded"
            >
              {item.label}
              <span className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#141414] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left" />
            </a>
          ))}
          <button
            type="button"
            onClick={onOpenResume}
            className="relative text-[13px] font-medium text-[#525252] hover:text-[#141414] transition-colors py-1 whitespace-nowrap shrink-0 group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B5ED7] rounded"
          >
            Resume
            <span className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#141414] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left" />
          </button>
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <motion.button
            type="button"
            whileHover={{ scale: 1.03, y: -1 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.16 }}
            onClick={onOpenBookCall}
            className="px-4 py-2 bg-[#141414] text-white text-[12px] font-medium rounded-lg shadow-sm hover:bg-[#262626] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B5ED7]"
          >
            Book a Call
          </motion.button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden w-10 h-10 flex items-center justify-center rounded-lg border border-black/10 text-[#141414] bg-white hover:bg-neutral-50 cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="md:hidden bg-white border-b border-black/10 px-6 py-4 flex flex-col gap-3 shadow-lg"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="text-sm font-medium text-[#262626] py-2 border-b border-black/5"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenResume();
              }}
              className="text-left text-sm font-medium text-[#262626] py-2 cursor-pointer"
            >
              Resume
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
