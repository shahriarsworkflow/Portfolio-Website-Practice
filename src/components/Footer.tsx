import { motion } from 'motion/react';

const FOOTER_LINKS = [
  {
    caption: 'Tweeting about design, dev & life in itself',
    links: [{ label: 'Twitter', href: 'https://twitter.com' }],
  },
  {
    caption: 'Pixel Perfect shots of my work',
    links: [
      { label: 'Dribbble', href: 'https://dribbble.com' },
      { label: 'Layers', href: 'https://layers.to' },
    ],
  },
  {
    caption: 'Brainrot of Networking',
    links: [{ label: 'LinkedIn', href: 'https://linkedin.com' }],
  },
  {
    caption: "LinkedIn's Cooler Cousin",
    links: [{ label: 'Peerlist', href: 'https://peerlist.io' }],
  },
  {
    caption: 'Detailed Showcase of my work',
    links: [{ label: 'Behance', href: 'https://behance.net' }],
  },
  {
    caption: 'If you are stalking me this would help',
    links: [{ label: 'Bento', href: 'https://bento.me' }],
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#0D0D0D] text-white pt-10 pb-12 px-6 sm:px-10 mt-8">
      <div className="max-w-[1280px] mx-auto">
        {/* Top Meta Row */}
        <div className="flex flex-wrap items-center justify-between gap-3 text-[11px] text-[#737373] pb-10">
          <p>© 2025 Shahriar Al Jihad. All rights reserved.</p>
          <p>When it comes to art, it&apos;s important not to hide the Madness.</p>
        </div>

        {/* Bottom Oversized Calligraphic Wordmark + Directory */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="select-none"
          >
            <p className="font-script text-[74px] sm:text-[116px] md:text-[142px] leading-[0.94] tracking-tight text-white">
              Shahriar
              <br />
              Al Jihad
            </p>
          </motion.div>

          <ul className="space-y-2.5 text-right">
            {FOOTER_LINKS.map((row) => (
              <li
                key={row.caption}
                className="flex flex-wrap items-baseline justify-end gap-2 text-[11.5px]"
              >
                <span className="text-[#737373]">{row.caption}</span>
                <span className="inline-flex items-baseline gap-2">
                  {row.links.map((l) => (
                    <a
                      key={l.label}
                      href={l.href}
                      target="_blank"
                      rel="noreferrer"
                      className="font-serif italic text-[18px] text-white hover:text-[#FF6B00] transition-colors underline underline-offset-4 decoration-white/25"
                    >
                      {l.label}
                    </a>
                  ))}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
