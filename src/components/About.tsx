import { MapPin, Globe } from 'lucide-react';
import { motion } from 'framer-motion';
import { EASE_EXPO, slideLeft, VIEWPORT } from '../lib/motion';

const facts = [
  { value: '15+', label: "années d'expérience" },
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
    <section id="about" className="py-24 bg-[#F5F6FA] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left — Visual panel */}
          <motion.div
            className="order-2 lg:order-1"
            variants={slideLeft}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT}
          >
            <div className="relative rounded-2xl overflow-hidden bg-navy-600 aspect-[4/3]">
              <svg className="absolute inset-0 w-full h-full opacity-[0.07]" aria-hidden="true">
                <defs>
                  <pattern id="about-grid" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#about-grid)" />
              </svg>

              <div className="absolute top-0 left-0 bottom-0 w-1 bg-gold" />
              <div className="absolute top-0 right-0 w-48 h-48 bg-navy-500 opacity-30 rounded-full -translate-y-1/3 translate-x-1/4" />

              <div className="absolute inset-0 p-8 flex flex-col justify-between">
                <div>
                  <div className="text-white/30 text-xs font-semibold tracking-[0.2em] uppercase mb-1">Fondé à Paris</div>
                  <div className="text-gold font-extrabold leading-none tracking-tight" style={{ fontSize: 'clamp(4rem, 8vw, 6rem)' }}>2009</div>
                </div>

                <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10">
                  {facts.map((f) => (
                    <div key={f.label}>
                      <div className="text-white font-extrabold text-2xl leading-none mb-1">{f.value}</div>
                      <div className="text-white/40 text-xs leading-snug">{f.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex gap-3 mt-4">
              <div className="flex items-center gap-2 px-4 py-2.5 bg-white rounded-xl border border-gray-100 text-sm text-navy-600 font-medium shadow-sm">
                <MapPin size={14} className="text-gold" />
                66 Av. Champs-Élysées, Paris
              </div>
              <div className="flex items-center gap-2 px-4 py-2.5 bg-white rounded-xl border border-gray-100 text-sm text-navy-600 font-medium shadow-sm">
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
            <p className="text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-4">À propos</p>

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
                  <div className="mt-1 w-4 h-4 shrink-0 rounded-full bg-gold/15 flex items-center justify-center">
                    <svg width="8" height="8" viewBox="0 0 8 8" fill="none" aria-hidden="true">
                      <path d="M1.5 4l1.75 1.75L6.5 2" stroke="#D4A843" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <span className="text-gray-600 text-sm leading-relaxed">{item}</span>
                </div>
              ))}
            </div>

            <a
              href="/#contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-navy-600 text-white font-semibold text-sm rounded-lg hover:bg-navy-700 transition-colors duration-200 group"
            >
              Prendre contact
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
