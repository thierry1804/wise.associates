import { ArrowRight, ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';
import { EASE_EXPO } from '../lib/motion';

const expertiseStrip = [
  { num: '01', label: 'Risks & Finance' },
  { num: '02', label: 'Compliance' },
  { num: '03', label: 'Data Management' },
  { num: '04', label: 'Digital Transformation' },
];

const headlineLines: (string | React.ReactNode)[] = [
  "L'expertise",
  'financière',
  <em key="au" className="not-italic text-gold">au service</em>,
  'de votre',
  'transformation',
];

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } },
};

const lineVariants = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: EASE_EXPO } },
};

const fadeVariants = {
  hidden: { opacity: 0, y: 18 },
  show: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE_EXPO, delay },
  }),
};

function AbstractChart() {
  const bars = [
    { x: 18, h: 110, o: 0.45 },
    { x: 62, h: 155, o: 0.65 },
    { x: 106, h: 200, o: 0.85 },
    { x: 150, h: 135, o: 0.55 },
    { x: 194, h: 225, o: 0.95 },
    { x: 238, h: 175, o: 0.7 },
    { x: 282, h: 245, o: 1 },
    { x: 326, h: 190, o: 0.75 },
  ];
  const trendPoints = bars.map((b) => `${b.x + 16},${270 - b.h}`).join(' ');

  return (
    <motion.svg
      width="380"
      height="290"
      viewBox="0 0 380 290"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.9, ease: EASE_EXPO, delay: 0.5 }}
    >
      {[0, 72, 144, 216, 288].map((y) => (
        <line key={y} x1="0" y1={y} x2="380" y2={y} stroke="white" strokeOpacity="0.06" strokeWidth="0.5" />
      ))}
      {[0, 76, 152, 228, 304, 380].map((x) => (
        <line key={x} x1={x} y1="0" x2={x} y2="290" stroke="white" strokeOpacity="0.06" strokeWidth="0.5" />
      ))}
      {bars.map((bar, i) => (
        <rect key={i} x={bar.x} y={270 - bar.h} width="28" height={bar.h} fill="#D4A843" fillOpacity={bar.o * 0.55} rx="2" />
      ))}
      <polyline points={trendPoints} stroke="#D4A843" strokeWidth="2" fill="none" strokeOpacity="0.85" strokeLinejoin="round" />
      {bars.map((bar, i) => (
        <circle key={i} cx={bar.x + 16} cy={270 - bar.h} r="3.5" fill="#D4A843" fillOpacity={0.9} />
      ))}
      <line x1="0" y1="270" x2="380" y2="270" stroke="white" strokeOpacity="0.15" strokeWidth="1" />
      <rect x="296" y="8" width="76" height="32" rx="4" fill="#D4A843" fillOpacity="0.12" />
      <text x="334" y="28" textAnchor="middle" fill="#D4A843" fontSize="11" fontWeight="600" opacity="0.9">+18.4%</text>
    </motion.svg>
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-navy-600">
      <div className="absolute inset-0 pointer-events-none select-none">
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gold" />
        <svg className="absolute inset-0 w-full h-full" aria-hidden="true">
          <defs>
            <pattern id="eng-grid" x="0" y="0" width="64" height="64" patternUnits="userSpaceOnUse">
              <path d="M64 0L0 0 0 64" fill="none" stroke="white" strokeWidth="0.4" strokeOpacity="0.05" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#eng-grid)" />
        </svg>
        <div className="absolute inset-y-0 right-0 w-[40%] bg-gradient-to-l from-navy-800/40 to-transparent" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 w-full pt-28 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] xl:grid-cols-[1fr_440px] gap-16 items-center">

          <div>
            <motion.div
              className="flex items-center gap-3 mb-10"
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, ease: EASE_EXPO, delay: 0.05 }}
            >
              <div className="w-10 h-px bg-gold shrink-0" />
              <span className="text-gold/70 text-xs font-semibold tracking-[0.22em] uppercase">
                Cabinet de conseil en management — Paris
              </span>
            </motion.div>

            <motion.h1
              className="text-white font-extrabold leading-[0.88] tracking-[-0.02em] mb-8"
              style={{ fontSize: 'clamp(3.25rem, 7vw, 7.5rem)' }}
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              {headlineLines.map((line, i) => (
                <motion.span key={i} className="block" variants={lineVariants}>
                  {line}
                </motion.span>
              ))}
            </motion.h1>

            <motion.p
              className="text-white/55 font-normal leading-relaxed mb-10"
              style={{ fontSize: 'clamp(1rem, 1.5vw, 1.2rem)', maxWidth: '52ch' }}
              custom={0.7}
              variants={fadeVariants}
              initial="hidden"
              animate="show"
            >
              Wise Associates accompagne les institutions financières dans leurs
              projets de transformation réglementaire, technologique et stratégique.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-3"
              custom={0.85}
              variants={fadeVariants}
              initial="hidden"
              animate="show"
            >
              <a
                href="/#expertises"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-gold text-navy-600 font-bold text-sm rounded-lg hover:bg-gold-400 transition-colors duration-200 group"
              >
                Nos expertises
                <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform duration-200" />
              </a>
              <a
                href="/#contact"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 border border-white/20 text-white font-semibold text-sm rounded-lg hover:bg-white/10 hover:border-white/35 transition-colors duration-200"
              >
                Nous contacter
              </a>
            </motion.div>
          </div>

          <div className="hidden lg:flex items-center justify-end pr-4">
            <AbstractChart />
          </div>
        </div>

        <motion.div
          className="mt-16 pt-8 border-t border-white/10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 1.1 }}
        >
          <div className="flex flex-wrap">
            {expertiseStrip.map((item, i) => (
              <a
                key={item.num}
                href="/#expertises"
                className={`flex items-center gap-2.5 px-5 py-3 text-white/35 text-xs font-semibold tracking-wide hover:text-white/75 transition-colors duration-200 ${
                  i < expertiseStrip.length - 1 ? 'border-r border-white/10' : ''
                } ${i === 0 ? 'pl-0' : ''}`}
              >
                <span className="text-gold/50 font-mono text-[10px]">{item.num}</span>
                {item.label}
              </a>
            ))}
          </div>
        </motion.div>
      </div>

      <a
        href="/#expertises"
        className="absolute bottom-7 left-1/2 -translate-x-1/2 text-white/25 hover:text-white/50 transition-colors animate-bounce-slow"
        aria-label="Défiler vers le bas"
      >
        <ChevronDown size={22} />
      </a>
    </section>
  );
}
