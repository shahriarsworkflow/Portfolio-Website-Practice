import { useState } from 'react';
import { motion } from 'motion/react';
import { Twitter, Film, BookOpen, Award, Music } from 'lucide-react';
import { SKILLS_MATRIX, GREATEST_LIST } from '../data/portfolioData';

export default function QuoteAndBento() {
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  return (
    <>
      {/* Editorial Dotted-Line Quote Divider */}
      <section className="py-12 sm:py-16 relative overflow-hidden">
        <div className="relative max-w-[1440px] mx-auto flex items-center justify-center px-5">
          {/* Dotted horizontal rules extending left and right */}
          <div
            aria-hidden="true"
            className="hidden sm:block flex-1 editorial-dots mr-6 opacity-75"
          />

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-[340px] shrink-0"
          >
            <p className="font-serif italic text-[24px] sm:text-[28px] leading-[1.22] text-[#2F3E4E]">
              <span className="font-script not-italic text-[38px] leading-none mr-0.5 text-[#1E293B]">
                I
              </span>
              f it&apos;s complex,
              <br />
              messy, or needs a
              <br />
              little magic, that&apos;s
              <br />
              where I come in.
            </p>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Follow on Twitter"
              className="inline-flex mt-3 text-[#1D9BF0] hover:scale-110 transition-transform"
            >
              <Twitter className="w-4 h-4 fill-current" />
            </a>
          </motion.div>

          <div
            aria-hidden="true"
            className="hidden sm:block flex-1 editorial-dots ml-6 opacity-75"
          />
        </div>
      </section>

      {/* Hairline Editorial Bento Grid ("And a bit more about me") */}
      <section className="py-10 sm:py-16 px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6 }}
          className="max-w-[960px] mx-auto bg-white border border-black/[0.08] rounded-xl overflow-hidden shadow-[0_14px_40px_-24px_rgba(0,0,0,0.12)]"
        >
          {/* Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-3 border-b border-black/[0.08] bg-[#FAFAFA] text-[11px] text-[#737373]">
            <span>And a bit more about me</span>
            <span>How you do anything is how you do everything</span>
          </div>

          {/* Middle Row: Quote + 3-column Skills Matrix */}
          <div className="grid grid-cols-1 md:grid-cols-12 border-b border-black/[0.08]">
            {/* Left Quote Pane */}
            <div className="md:col-span-6 p-6 sm:p-8 border-b md:border-b-0 md:border-r border-black/[0.08] flex flex-col justify-center">
              <p className="text-[11px] text-[#737373] mb-2">
                Something that I comes across &amp; stuck with me
              </p>
              <blockquote className="font-serif italic text-[24px] sm:text-[28px] leading-[1.24] text-[#4B6B8A]">
                Design is not just what it looks like &amp; feels like. Design is
                how it works
              </blockquote>
            </div>

            {/* Right Skills Columns */}
            <div className="md:col-span-6 p-6 sm:p-7 grid grid-cols-3 gap-4 text-[11.5px]">
              <div>
                <h3 className="text-[10px] font-bold uppercase tracking-wider text-[#141414] mb-2.5">
                  I Know This
                </h3>
                <ul className="space-y-1 text-[#525252]">
                  {SKILLS_MATRIX.know.map((skill) => (
                    <li
                      key={skill}
                      onMouseEnter={() => setHoveredSkill(skill)}
                      onMouseLeave={() => setHoveredSkill(null)}
                      className={`transition-colors cursor-default ${
                        hoveredSkill === skill ? 'text-[#0A58CA] font-semibold' : ''
                      }`}
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-[10px] font-bold uppercase tracking-wider text-[#141414] mb-2.5">
                  I Use This
                </h3>
                <ul className="space-y-1 text-[#525252]">
                  {SKILLS_MATRIX.use.map((skill) => (
                    <li
                      key={skill}
                      onMouseEnter={() => setHoveredSkill(skill)}
                      onMouseLeave={() => setHoveredSkill(null)}
                      className={`transition-colors cursor-default ${
                        hoveredSkill === skill ? 'text-[#0A58CA] font-semibold' : ''
                      }`}
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-[10px] font-bold uppercase tracking-wider text-[#141414] mb-2.5">
                  With This
                </h3>
                <ul className="space-y-1 text-[#525252]">
                  {SKILLS_MATRIX.with.map((skill) => (
                    <li
                      key={skill}
                      onMouseEnter={() => setHoveredSkill(skill)}
                      onMouseLeave={() => setHoveredSkill(null)}
                      className={`transition-colors cursor-default ${
                        hoveredSkill === skill ? 'text-[#0A58CA] font-semibold' : ''
                      }`}
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Bottom Row: Philosophy Quote + Greatest List + Tools I Love */}
          <div className="grid grid-cols-1 md:grid-cols-12 border-b border-black/[0.08]">
            {/* Philosophy Quote */}
            <div className="md:col-span-5 p-6 border-b md:border-b-0 md:border-r border-black/[0.08] flex flex-col justify-between gap-4">
              <p className="text-[11.5px] leading-[1.65] text-[#404040]">
                &lsquo;Every aspect of my work is carefully considered, from the
                tiniest details to the overall aesthetic. It&apos;s not just
                about creating pretty things; it&apos;s about creating experiences
                that are thoughtful, intentional, and exceptional.&rsquo;
              </p>
              <div className="flex items-center justify-between text-[11px] text-[#525252] pt-2">
                <span>
                  Let&apos;s Talk about{' '}
                  <a
                    href="#contact"
                    className="underline font-medium text-[#141414] hover:text-[#0A58CA]"
                  >
                    Rocky Graziano
                  </a>
                </span>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Tweet about Rocky Graziano"
                  className="text-[#1D9BF0]"
                >
                  <Twitter className="w-3.5 h-3.5 fill-current" />
                </a>
              </div>
            </div>

            {/* My Greatest List */}
            <div className="md:col-span-4 p-6 border-b md:border-b-0 md:border-r border-black/[0.08]">
              <h3 className="text-[11px] font-semibold text-[#141414] underline underline-offset-4 decoration-black/20 mb-3">
                My Greatest List
              </h3>
              <ul className="space-y-2 text-[11.5px] text-[#404040]">
                {GREATEST_LIST.map((item) => (
                  <li key={item.label} className="flex items-center gap-2">
                    {item.icon === 'film' && (
                      <Film className="w-3.5 h-3.5 text-amber-600 shrink-0" aria-hidden="true" />
                    )}
                    {item.icon === 'book' && (
                      <BookOpen className="w-3.5 h-3.5 text-emerald-700 shrink-0" aria-hidden="true" />
                    )}
                    {item.icon === 'glove' && (
                      <Award className="w-3.5 h-3.5 text-rose-600 shrink-0" aria-hidden="true" />
                    )}
                    {item.icon === 'music' && (
                      <Music className="w-3.5 h-3.5 text-indigo-600 shrink-0" aria-hidden="true" />
                    )}
                    <span>{item.label}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tools I Love */}
            <div className="md:col-span-3 p-6">
              <h3 className="text-[11px] font-semibold text-[#141414] text-center mb-3.5">
                Tools I Love
              </h3>
              <div className="grid grid-cols-3 gap-2.5 place-items-center">
                {[
                  { name: 'Figma', bg: '#1E1E1E', fg: '#F24E1E', glyph: 'Fg' },
                  { name: 'Notion', bg: '#FFFFFF', fg: '#141414', glyph: 'N' },
                  { name: 'Framer', bg: '#111111', fg: '#FFFFFF', glyph: 'Fr' },
                  { name: 'Webflow', bg: '#146EF5', fg: '#FFFFFF', glyph: 'W' },
                  { name: 'Principle', bg: '#7C3AED', fg: '#FFFFFF', glyph: 'P' },
                  { name: 'Slack', bg: '#4A154B', fg: '#FFFFFF', glyph: 'Sl' },
                ].map((tool) => (
                  <motion.div
                    key={tool.name}
                    title={tool.name}
                    whileHover={{ scale: 1.15, rotate: 4 }}
                    transition={{ duration: 0.16 }}
                    className="w-8 h-8 rounded-lg border border-black/10 shadow-xs flex items-center justify-center text-[11px] font-bold select-none"
                    style={{ backgroundColor: tool.bg, color: tool.fg }}
                  >
                    {tool.glyph}
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Caption */}
          <div className="py-3 text-center text-[10.5px] text-[#737373] bg-[#FAFAFA]">
            Not to be flawless but to exceed Expectations
          </div>
        </motion.div>
      </section>
    </>
  );
}
