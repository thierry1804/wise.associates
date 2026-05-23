import { MapPin, Globe, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';
import { EASE_EXPO, VIEWPORT } from '../lib/motion';

const facts = [
  { value: '15+', label: "années d'expérience", icon: TrendingUp },
  { value: '100+', label: 'projets réalisés' },
  { value: '2', label: 'zones géographiques' },
];

const checkmarks = [
  'Expertise pointue en Risk & Finance, Compliance et Data',
  'Équipes séniors avec une forte culture financière',
  'Présence France & Middle East Africa',
];

export default function About() {
  return (
    <section id="about" className="py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 xl:gap-24 items-center">

          {/* Left — Visual */}
          <motion.div
            className="order-2 lg:order-1"
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.75, ease: EASE_EXPO }}
          >
            <div className="relative rounded-3xl overflow-hidden bg-navy-600 aspect-[4/3]">
              {/* Dot pattern */}
              <svg className="absolute inset-0 w-full h-full opacity-[0.06]" aria-hidden="true">
                <defs>
                  <pattern id="about-dots" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                    <circle cx="1" cy="1" r="1" fill="white" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#about-dots)" />
              </svg>

              {/* Gold corner accent */}
              <div className="absolute top-0 left-0 w-24 h-24 bg-gold/10 rounded-br-[48px]" />
              <div className="absolute top-6 left-6 w-10 h-10 rounded-2xl bg-gold/20 flex items-center justify-center">
                <div className="w-4 h-4 rounded-full bg-gold" />
              </div>

              {/* Content */}
              <div className="absolute inset-0 p-8 flex flex-col justify-between">
                <div className="mt-12">
                  <div className="text-white/30 text-xs font-semibold tracking-[0.2em] uppercase mb-2">
                    Fondé à Paris
                  </div>
                  <div
                    className="text-gold font-extrabold leading-none tracking-tight"
                    style={{ fontSize: 'clamp(4rem, 8vw, 6rem)' }}
                  >
                    2009
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10">
                  {facts.map((f) => (
                    <div key={f.label}>
                      <div className="text-white font-extrabold text-2xl leading-none mb-1.5">{f.value}</div>
                      <div className="text-white/35 text-xs leading-snug">{f.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom right decorative circle */}
              <div className="absolute bottom-0 right-0 w-48 h-48 rounded-full border border-white/5 translate-x-1/3 translate-y-1/3" />
              <div className="absolute bottom-0 right-0 w-32 h-32 rounded-full border border-white/5 translate-x-1/3 translate-y-1/3" />
            </div>

            <div className="flex gap-3 mt-4">
              <div className="flex items-center gap-2 px-4 py-3 bg-[#F5F6FA] rounded-2xl text-sm text-navy-600 font-medium flex-1">
                <MapPin size={14} className="text-gold shrink-0" />
                66 Av. Champs-Élysées, Paris
              </div>
              <div className="flex items-center gap-2 px-4 py-3 bg-[#F5F6FA] rounded-2xl text-sm text-navy-600 font-medium shrink-0">
                <Globe size={14} className="text-gold" />
                France & MEA
              </div>
            </div>
          </motion.div>

          {/* Right — Text */}
          <motion.div
            className="order-1 lg:order-2"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.7, ease: EASE_EXPO, delay: 0.1 }}
          >
            <p className="text-gold text-xs font-bold tracking-[0.2em] uppercase mb-4">À propos</p>

            <h2
              className="text-navy-600 font-extrabold leading-tight tracking-tight mb-6"
              style={{ fontSize: 'clamp(1.875rem, 3.5vw, 3rem)' }}
            >
              Une expertise reconnue<br />
              <span className="text-gold">dans la finance</span>
            </h2>

            <p className="text-gray-500 text-base leading-relaxed mb-4">
              Wise Associates est un cabinet de conseil en management spécialisé dans les services
              financiers. Fondé à Paris, nous accompagnons les banques, assurances et institutions
              financières dans leurs transformations les plus complexes.
            </p>

            <p className="text-gray-500 text-base leading-relaxed mb-8">
              Implantés au coeur des Champs-Élysées, nous intervenons en France et en Afrique du
              Nord et Moyen-Orient (MEA), avec une approche sur mesure alliant expertise sectorielle
              et proximité client.
            </p>

            <div className="space-y-3 mb-10">
              {checkmarks.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <div className="mt-0.5 w-5 h-5 shrink-0 rounded-full bg-gold/12 flex items-center justify-center">
                    <svg width="9" height="9" viewBox="0 0 9 9" fill="none" aria-hidden="true">
                      <path d="M1.5 4.5l2 2L7.5 2" stroke="#D4A843" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <span className="text-gray-600 text-sm leading-relaxed">{item}</span>
                </div>
              ))}
            </div>

            <a
              href="/#contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-navy-600 text-white font-bold text-sm rounded-full hover:bg-navy-700 transition-colors duration-200 shadow-lg shadow-navy-600/20 group"
            >
              Prendre contact
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="group-hover:translate-x-0.5 transition-transform" aria-hidden="true">
                <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
