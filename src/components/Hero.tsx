import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { EASE_EXPO } from '../lib/motion';

const stats = [
  { value: '15+', label: "années d'expérience" },
  { value: '100+', label: 'projets livrés' },
  { value: '2', label: 'zones géographiques' },
  { value: '50+', label: 'experts mobilisés' },
];

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

const lineVariants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_EXPO } },
};

const fadeIn = (delay: number) => ({
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: EASE_EXPO, delay } },
});

function AnalyticsPanel() {
  const bars = [
    { h: 48, active: false },
    { h: 68, active: false },
    { h: 90, active: false },
    { h: 60, active: false },
    { h: 105, active: true },
    { h: 78, active: false },
    { h: 118, active: false },
    { h: 88, active: false },
  ];

  return (
    <motion.div
      className="relative w-full"
      initial={{ opacity: 0, x: 32, y: 16 }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{ duration: 1, ease: EASE_EXPO, delay: 0.4 }}
    >
      {/* Main panel */}
      <div className="relative bg-navy-600 rounded-3xl overflow-hidden p-7 shadow-2xl">
        {/* Subtle grid bg */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.04]" aria-hidden="true">
          <defs>
            <pattern id="hero-dots" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r="1" fill="white" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hero-dots)" />
        </svg>

        {/* Gold accent top */}
        <div className="absolute top-0 left-7 w-16 h-0.5 bg-gold rounded-full" />

        <div className="relative">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <span className="text-white/40 text-[10px] font-mono tracking-widest uppercase">
              Portfolio Analytics
            </span>
            <span className="flex items-center gap-1.5 text-emerald-400 text-xs font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Live
            </span>
          </div>

          {/* Main metric */}
          <div className="mb-6">
            <div className="text-white/40 text-xs mb-0.5">Risk Score</div>
            <div className="flex items-end gap-3">
              <span className="text-white font-extrabold leading-none" style={{ fontSize: '3rem' }}>
                98.4
              </span>
              <span className="text-gold text-sm font-semibold mb-1.5">↑ +2.1 pts</span>
            </div>
          </div>

          {/* Bar chart */}
          <div className="flex items-end gap-1.5 h-28 mb-6">
            {bars.map((bar, i) => (
              <div key={i} className="flex-1 flex flex-col justify-end">
                <div
                  className={`rounded-sm transition-all ${
                    bar.active ? 'bg-gold' : 'bg-white/15'
                  }`}
                  style={{ height: bar.h * 0.85 }}
                />
              </div>
            ))}
          </div>

          {/* Bottom metric cards */}
          <div className="grid grid-cols-2 gap-2.5">
            <div className="bg-white/8 rounded-2xl px-4 py-3">
              <div className="text-white/40 text-[10px] font-medium uppercase tracking-wide mb-1">
                Compliance
              </div>
              <div className="text-white font-bold text-lg leading-none">100%</div>
            </div>
            <div className="bg-white/8 rounded-2xl px-4 py-3">
              <div className="text-white/40 text-[10px] font-medium uppercase tracking-wide mb-1">
                Projets actifs
              </div>
              <div className="text-white font-bold text-lg leading-none">24</div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating card — top right */}
      <motion.div
        className="absolute -top-4 -right-4 bg-white rounded-2xl px-4 py-3 shadow-xl border border-gray-100"
        initial={{ opacity: 0, scale: 0.85, y: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6, ease: EASE_EXPO, delay: 0.85 }}
      >
        <div className="text-gray-400 text-[10px] font-medium uppercase tracking-wide mb-0.5">ROI moyen</div>
        <div className="text-navy-600 font-extrabold text-base leading-none">+18.4%</div>
      </motion.div>

      {/* Floating card — bottom left */}
      <motion.div
        className="absolute -bottom-4 -left-4 bg-white rounded-2xl px-4 py-3 shadow-xl border border-gray-100"
        initial={{ opacity: 0, scale: 0.85, y: -8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6, ease: EASE_EXPO, delay: 1 }}
      >
        <div className="text-gray-400 text-[10px] font-medium uppercase tracking-wide mb-0.5">Satisfaction</div>
        <div className="flex items-center gap-1.5">
          <div className="text-navy-600 font-extrabold text-base leading-none">4.9/5</div>
          <div className="flex gap-0.5">
            {[...Array(5)].map((_, i) => (
              <svg key={i} width="10" height="10" viewBox="0 0 10 10" fill="#D4A843" aria-hidden="true">
                <path d="M5 1l1.12 2.27L9 3.64l-2 1.95.47 2.75L5 7.07 2.53 8.34 3 5.59 1 3.64l2.88-.37z" />
              </svg>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-white">
      {/* Very subtle background tint */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-y-0 right-0 w-[55%] bg-navy-50/30" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 w-full pt-32 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] xl:grid-cols-[1fr_460px] gap-16 xl:gap-24 items-center">

          {/* Left — Copy */}
          <div>
            <motion.div
              className="flex items-center gap-3 mb-8"
              variants={fadeIn(0)}
              initial="hidden"
              animate="show"
            >
              <div className="w-8 h-px bg-gold" />
              <span className="text-gold text-xs font-bold tracking-[0.2em] uppercase">
                Cabinet de conseil — Paris & MEA
              </span>
            </motion.div>

            <motion.h1
              className="text-navy-600 font-extrabold leading-[0.9] tracking-[-0.025em] mb-7"
              style={{ fontSize: 'clamp(3rem, 6.5vw, 7rem)' }}
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              {(['L\'excellence', 'financière'] as const).map((line, i) => (
                <motion.span key={i} className="block" variants={lineVariants}>
                  {line}
                </motion.span>
              ))}
              <motion.span className="block text-gold" variants={lineVariants}>
                au service
              </motion.span>
              {(['de votre', 'transformation'] as const).map((line, i) => (
                <motion.span key={`b${i}`} className="block" variants={lineVariants}>
                  {line}
                </motion.span>
              ))}
            </motion.h1>

            <motion.p
              className="text-gray-500 leading-relaxed mb-10"
              style={{ fontSize: 'clamp(1rem, 1.4vw, 1.15rem)', maxWidth: '50ch' }}
              variants={fadeIn(0.6)}
              initial="hidden"
              animate="show"
            >
              Wise Associates accompagne les institutions financières dans leurs projets
              de transformation réglementaire, technologique et stratégique.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-3"
              variants={fadeIn(0.75)}
              initial="hidden"
              animate="show"
            >
              <a
                href="/#expertises"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-navy-600 text-white font-bold text-sm rounded-full hover:bg-navy-700 transition-colors duration-200 group shadow-lg shadow-navy-600/20"
              >
                Nos expertises
                <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform duration-200" />
              </a>
              <a
                href="/#contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-navy-600/15 text-navy-600 font-semibold text-sm rounded-full hover:border-navy-600/30 hover:bg-navy-50 transition-all duration-200"
              >
                Nous contacter
              </a>
            </motion.div>

            {/* Stats */}
            <motion.div
              className="mt-14 pt-8 border-t border-gray-100 grid grid-cols-2 sm:grid-cols-4 gap-6"
              variants={fadeIn(1)}
              initial="hidden"
              animate="show"
            >
              {stats.map((s) => (
                <div key={s.label}>
                  <div className="text-navy-600 font-extrabold text-2xl leading-none mb-1">
                    {s.value}
                  </div>
                  <div className="text-gray-400 text-xs leading-snug">{s.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — Visual panel */}
          <div className="hidden lg:block relative py-8 pl-4">
            <AnalyticsPanel />
          </div>
        </div>
      </div>
    </section>
  );
}
