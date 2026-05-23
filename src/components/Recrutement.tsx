import { Briefcase, Send, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { EASE_EXPO, fadeUp, slideLeft, slideRight, staggerContainer, VIEWPORT } from '../lib/motion';
import { getSortedOffers } from '../data/offers';

const featuredOffers = getSortedOffers().slice(0, 3);

const perks = [
  'Projets à forte valeur ajoutée',
  'Équipes expertes et soudées',
  "Culture d'excellence",
];

export default function Recrutement() {
  return (
    <section id="recrutement" className="py-32 bg-navy-600 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <svg className="absolute inset-0 w-full h-full opacity-[0.04]" aria-hidden="true">
          <defs>
            <pattern id="dots-r" x="0" y="0" width="28" height="28" patternUnits="userSpaceOnUse">
              <circle cx="1.5" cy="1.5" r="1.5" fill="white" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dots-r)" />
        </svg>
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-navy-500 opacity-25" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gold/20" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

          {/* Left */}
          <motion.div
            variants={slideLeft}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT}
          >
            <p className="text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-4">
              Recrutement
            </p>

            <h2
              className="text-white font-extrabold leading-tight tracking-tight mb-5"
              style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)' }}
            >
              Rejoignez<br />
              <span className="text-gold">Wise Associates</span>
            </h2>

            <p className="text-white/55 text-base leading-relaxed mb-8" style={{ maxWidth: '48ch' }}>
              Évoluez dans un environnement dynamique et stimulant, aux côtés d'experts reconnus,
              sur des missions à fort impact dans le secteur financier.
            </p>

            <motion.div
              className="space-y-2.5 mb-10"
              variants={staggerContainer(0.07, 0.15)}
              initial="hidden"
              whileInView="show"
              viewport={VIEWPORT}
            >
              {perks.map((perk) => (
                <motion.div key={perk} className="flex items-center gap-3" variants={fadeUp}>
                  <div className="w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                  <span className="text-white/70 text-sm">{perk}</span>
                </motion.div>
              ))}
            </motion.div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                to="/recrutement"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-gold text-navy-600 font-bold text-sm rounded-full hover:bg-gold-400 transition-colors duration-200 group shadow-lg shadow-gold/20"
              >
                <Briefcase size={15} />
                Parcourir les offres
              </Link>
              <Link
                to="/recrutement/candidature"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 border border-white/20 text-white font-semibold text-sm rounded-full hover:bg-white/8 hover:border-white/35 transition-colors duration-200"
              >
                <Send size={14} />
                Candidature spontanée
              </Link>
            </div>
          </motion.div>

          {/* Right — job listing */}
          <motion.div
            className="bg-navy-700 rounded-3xl p-8 border border-white/8"
            variants={slideRight}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT}
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <div className="text-white font-bold text-lg">Offres ouvertes</div>
                <div className="text-white/40 text-xs mt-0.5">Paris & MEA</div>
              </div>
              <div className="w-10 h-10 rounded-lg bg-gold/15 flex items-center justify-center">
                <Briefcase size={18} className="text-gold" />
              </div>
            </div>

            <motion.div
              className="space-y-2"
              variants={staggerContainer(0.07, 0.2)}
              initial="hidden"
              whileInView="show"
              viewport={VIEWPORT}
            >
              {featuredOffers.map((offer) => (
                <motion.div key={offer.id} variants={fadeUp}>
                  <Link
                    to={`/recrutement/offres/${offer.id}`}
                    className="group flex items-center justify-between px-5 py-4 bg-navy-600 rounded-xl hover:bg-navy-500/50 transition-colors duration-200"
                  >
                    <div>
                      <div className="text-white text-sm font-semibold">{offer.role}</div>
                      <div className="text-white/40 text-xs mt-0.5">
                        {offer.level} · {offer.location}
                      </div>
                    </div>
                    <ArrowRight
                      size={15}
                      className="text-white/30 group-hover:text-gold group-hover:translate-x-0.5 transition-all duration-200 shrink-0"
                    />
                  </Link>
                </motion.div>
              ))}
            </motion.div>

            <div className="mt-6 pt-5 border-t border-white/8 text-center">
              <Link
                to="/recrutement"
                className="text-gold text-sm font-semibold hover:text-gold-300 transition-colors"
              >
                Voir toutes les offres →
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
