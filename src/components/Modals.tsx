import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, CheckCircle2, FileText, Download, Clock } from 'lucide-react';
import { validateBookingForm } from '../utils/portfolioLogic';
import { playRetroTone } from '../utils/sound';

interface BookCallModalProps {
  open: boolean;
  onClose: () => void;
}

const SLOTS = [
  'Tue · 4:30 PM IST',
  'Wed · 11:00 AM IST',
  'Thu · 6:00 PM IST',
  'Fri · 3:00 PM IST',
];

const TOPICS = [
  'Product Design & UI Architecture',
  'Full-Stack / Frontend Engineering',
  'Design System & Motion Prototyping',
  'Full-Time / Internship Role',
];

export function BookCallModal({ open, onClose }: BookCallModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [slot, setSlot] = useState(SLOTS[0]);
  const [topic, setTopic] = useState(TOPICS[0]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmed, setConfirmed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = validateBookingForm({ name, email, slot, topic });
    if (!res.valid) {
      setErrors(res.errors);
      return;
    }
    setErrors({});
    setConfirmed(true);
    playRetroTone('chime', false);
  };

  const resetAndClose = () => {
    setConfirmed(false);
    setErrors({});
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={resetAndClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Book a Call with Shahriar Al Jihad"
            initial={{ opacity: 0, scale: 0.94, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 14 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[480px] rounded-2xl bg-white border border-black/10 shadow-2xl overflow-hidden"
          >
            <div className="px-6 py-4 bg-[#141414] text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Calendar className="w-4 h-4 text-[#FF6B00]" aria-hidden="true" />
                <h3 className="text-sm font-semibold">Book an Intro Call</h3>
              </div>
              <button
                type="button"
                aria-label="Close Book a Call modal"
                onClick={resetAndClose}
                className="w-8 h-8 rounded-lg hover:bg-white/10 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {confirmed ? (
              <div className="p-7 text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                <h4 className="text-base font-bold text-[#141414]">
                  Call Reserved for {slot}
                </h4>
                <p className="text-xs text-[#525252] leading-relaxed">
                  Calendar invite details for <strong>{topic}</strong> have been prepared for{' '}
                  <strong>{email}</strong>.
                </p>
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="mt-2 px-5 py-2 rounded-lg bg-[#141414] text-white text-xs font-medium cursor-pointer"
                >
                  Back to Portfolio
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="p-6 space-y-4" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="book-name"
                      className="block text-xs font-medium text-[#404040] mb-1"
                    >
                      Your Name
                    </label>
                    <input
                      id="book-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Rivera"
                      className="w-full px-3 py-2 rounded-lg border border-black/15 text-xs focus:outline-2 focus:outline-[#0A58CA]"
                    />
                    {errors.name && (
                      <p className="mt-1 text-[11px] text-red-600">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="book-email"
                      className="block text-xs font-medium text-[#404040] mb-1"
                    >
                      Work Email
                    </label>
                    <input
                      id="book-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@company.com"
                      className="w-full px-3 py-2 rounded-lg border border-black/15 text-xs focus:outline-2 focus:outline-[#0A58CA]"
                    />
                    {errors.email && (
                      <p className="mt-1 text-[11px] text-red-600">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-medium text-[#404040] mb-1.5">
                    Select a 25-Min Slot
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {SLOTS.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setSlot(s)}
                        className={`flex items-center gap-1.5 px-3 py-2 rounded-lg border text-[11.5px] font-medium cursor-pointer transition-colors ${
                          slot === s
                            ? 'bg-[#141414] text-white border-[#141414]'
                            : 'bg-white text-[#404040] border-black/10 hover:bg-neutral-50'
                        }`}
                      >
                        <Clock className="w-3 h-3 shrink-0" />
                        <span className="truncate">{s}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="book-topic"
                    className="block text-xs font-medium text-[#404040] mb-1"
                  >
                    Conversation Topic
                  </label>
                  <select
                    id="book-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-black/15 text-xs bg-white focus:outline-2 focus:outline-[#0A58CA]"
                  >
                    {TOPICS.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-lg bg-[#0A58CA] hover:bg-[#0849AA] text-white text-xs font-semibold cursor-pointer transition-colors"
                >
                  Confirm Call Slot
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Shahriar Al Jihad Resume Preview"
            initial={{ opacity: 0, scale: 0.94, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 14 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[660px] max-h-[88vh] rounded-2xl bg-white border border-black/10 shadow-2xl flex flex-col overflow-hidden"
          >
            <div className="px-6 py-4 border-b border-black/10 flex items-center justify-between bg-[#FAFAFA]">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#0A58CA]" />
                <h3 className="text-sm font-semibold text-[#141414]">
                  Resume — Shahriar Al Jihad
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#141414] text-white text-xs font-medium hover:bg-[#262626] cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Save / Print PDF</span>
                </button>
                <button
                  type="button"
                  aria-label="Close Resume modal"
                  onClick={onClose}
                  className="w-8 h-8 rounded-lg hover:bg-black/5 flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-[13px] text-[#262626]">
              <div className="flex flex-wrap justify-between gap-2 border-b border-black/10 pb-4">
                <div>
                  <h4 className="font-serif italic text-3xl text-[#141414]">
                    Shahriar Al Jihad
                  </h4>
                  <p className="text-xs text-[#525252] mt-0.5">
                    Product Designer &amp; Web Developer · Bangalore, India
                  </p>
                </div>
                <div className="text-right text-xs text-[#525252] font-mono">
                  <p>B.Tech CSE · VIT Vellore</p>
                  <p>Pondicherry · Bangalore</p>
                </div>
              </div>

              <div>
                <h5 className="text-[11px] font-bold uppercase tracking-wider text-[#737373] mb-2.5">
                  Experience
                </h5>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between font-semibold text-[#141414]">
                      <span>Intel — Software Graduate Intern</span>
                      <span className="font-mono text-xs text-[#737373]">2024 — Present</span>
                    </div>
                    <p className="text-xs text-[#525252] mt-0.5">
                      Building diagnostic engineering dashboards and TypeScript UI tooling.
                    </p>
                  </div>
                  <div>
                    <div className="flex justify-between font-semibold text-[#141414]">
                      <span>Kuberns — Lead Product Designer</span>
                      <span className="font-mono text-xs text-[#737373]">2023 — 2024</span>
                    </div>
                    <p className="text-xs text-[#525252] mt-0.5">
                      Architected cloud deployment consoles, CI/CD pipelines, and design tokens.
                    </p>
                  </div>
                  <div>
                    <div className="flex justify-between font-semibold text-[#141414]">
                      <span>InsideFPV &amp; Astrik — Product / UI Designer</span>
                      <span className="font-mono text-xs text-[#737373]">2022 — 2023</span>
                    </div>
                    <p className="text-xs text-[#525252] mt-0.5">
                      Designed drone hardware configurators, restaurant POS workflows, and event ticketing apps.
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h5 className="text-[11px] font-bold uppercase tracking-wider text-[#737373] mb-2">
                  Leadership &amp; Stack
                </h5>
                <p className="text-xs text-[#404040] leading-relaxed">
                  Head of Design at IEEECS Student Chapter (2023–24) · Riviera 23 Design Team.
                  Core stack: TypeScript, React, Next.js, Tailwind CSS, Framer Motion, Three.js, Node.js, MongoDB, Firebase.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
