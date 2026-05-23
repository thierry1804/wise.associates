import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Briefcase, ArrowRight, MapPin, Clock, Users, TrendingUp, Star, Send } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { offers, getSortedOffers } from '../data/offers';
import type { OfferDept } from '../data/offers';
import { EASE_EXPO, fadeUp, staggerContainer, VIEWPORT } from '../lib/motion';

const pageVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.35, ease: 'easeOut' } },
  exit: { opacity: 0, transition: { duration: 0.2, ease: 'easeIn' } },
};

const depts: { label: string; value: OfferDept | 'all' }[] = [
  { label: 'Tous les postes', value: 'all' },
  { label: 'Risk & Finance', value: 'Risk & Finance' },
  { label: 'Compliance', value: 'Compliance' },
  { label: 'Data Management', value: 'Data Management' },
  { label: 'Digital Transformation', value: 'Digital Transformation' },
];

const perks = [
  { icon: TrendingUp, title: 'Évolution rapide', desc: 'Progression accélérée sur des missions à haute valeur ajoutée.' },
  { icon: Star, title: 'Excellence reconnue', desc: 'Travaillez aux côtés d\'experts reconnus du secteur financier.' },
  { icon: Users, title: 'Équipes soudées', desc: 'Une culture de collaboration, d\'entraide et de partage du savoir.' },
  { icon: MapPin, title: 'Mobilité internationale', desc: 'Interventions en France et en région MEA (Maroc, UAE, KSA…).' },
];

const levelColor: Record<string, string> = {
  Junior: 'bg-emerald-50 text-emerald-700',
  Senior: 'bg-blue-50 text-blue-700',
  Manager: 'bg-purple-50 text-purple-700',
  Director: 'bg-amber-50 text-amber-700',
};

const typeColor: Record<string, string> = {
  CDI: 'bg-navy-600/8 text-navy-600',
  Stage: 'bg-gold/10 text-amber-700',
  Alternance: 'bg-gold/10 text-amber-700',
};

export default function RecrutementPage() {
  const [activeDept, setActiveDept] = useState<OfferDept | 'all'>('all');
  const filtered = activeDept === 'all' ? getSortedOffers() : getSortedOffers(activeDept);

  return (
    <motion.div
      className="min-h-screen bg-white"
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <Navbar />

      {/* Hero */}
      <section className="relative bg-navy-600 pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <svg className="absolute inset-0 w-full h-full" aria-hidden="true">
            <defs>
              <pattern id="rec-grid" x="0" y="0" width="64" height="64" patternUnits="userSpaceOnUse">
                <path d="M64 0L0 0 0 64" fill="none" stroke="white" strokeWidth="0.4" strokeOpacity="0.05" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#rec-grid)" />
          </svg>
          <div className="absolute top-0 left-0 w-full h-[2px] bg-gold" />
          <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-navy-500 opacity-20" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, x: -14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: EASE_EXPO, delay: 0.1 }}
            className="flex items-center gap-3 mb-8"
          >
            <div className="w-8 h-px bg-gold" />
            <span className="text-gold/70 text-xs font-semibold tracking-[0.22em] uppercase">Rejoignez-nous</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: EASE_EXPO, delay: 0.2 }}
          >
            <h1
              className="text-white font-extrabold leading-[0.9] tracking-[-0.02em] mb-6"
              style={{ fontSize: 'clamp(2.75rem, 6vw, 6rem)' }}
            >
              Construisez votre<br />
              <span className="text-gold">carrière</span> avec nous
            </h1>
            <p className="text-white/55 text-lg leading-relaxed mb-10" style={{ maxWidth: '52ch' }}>
              Rejoignez une équipe d'experts passionnés et contribuez à la transformation
              des institutions financières les plus exigeantes.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="#offres"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-gold text-navy-600 font-bold text-sm rounded-lg hover:bg-gold-400 transition-colors group"
              >
                <Briefcase size={15} />
                Voir les offres
                <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
              </a>
              <Link
                to="/recrutement/candidature"
                className="inline-flex items-center gap-2 px-7 py-3.5 border border-white/20 text-white font-semibold text-sm rounded-lg hover:bg-white/10 transition-colors"
              >
                <Send size={14} />
                Candidature spontanée
              </Link>
            </div>
          </motion.div>

          {/* Stats strip */}
          <motion.div
            className="mt-16 pt-8 border-t border-white/10 grid grid-cols-3 gap-6 max-w-lg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.7 }}
          >
            {[
              { val: `${offers.length}`, label: 'postes ouverts' },
              { val: '2', label: 'zones géographiques' },
              { val: '15+', label: "années d'expertise" },
            ].map(({ val, label }) => (
              <div key={label}>
                <div className="text-gold font-extrabold text-3xl leading-none">{val}</div>
                <div className="text-white/40 text-xs mt-1">{label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Why Wise */}
      <section id="culture" className="py-24 bg-[#F5F6FA]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            className="mb-14"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.6, ease: EASE_EXPO }}
          >
            <p className="text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-3">Notre culture</p>
            <h2
              className="text-navy-600 font-extrabold leading-tight tracking-tight"
              style={{ fontSize: 'clamp(1.875rem, 3.5vw, 3rem)' }}
            >
              Pourquoi choisir<br />
              <span className="text-gold">Wise Associates ?</span>
            </h2>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
            variants={staggerContainer(0.08)}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT}
          >
            {perks.map(({ icon: Icon, title, desc }) => (
              <motion.div
                key={title}
                className="bg-white rounded-2xl p-6 border border-gray-100"
                variants={fadeUp}
              >
                <div className="w-10 h-10 rounded-xl bg-navy-600/6 flex items-center justify-center mb-4">
                  <Icon size={18} className="text-navy-600" />
                </div>
                <h3 className="text-navy-600 font-bold text-base mb-2">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Offers */}
      <section id="offres" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            className="mb-10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.6, ease: EASE_EXPO }}
          >
            <p className="text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-3">Offres d'emploi</p>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <h2
                className="text-navy-600 font-extrabold leading-tight tracking-tight"
                style={{ fontSize: 'clamp(1.875rem, 3.5vw, 3rem)' }}
              >
                {filtered.length} poste{filtered.length > 1 ? 's' : ''} ouvert{filtered.length > 1 ? 's' : ''}
              </h2>
              {/* Filter tabs */}
              <div className="flex flex-wrap gap-2">
                {depts.map((d) => (
                  <button
                    key={d.value}
                    onClick={() => setActiveDept(d.value as OfferDept | 'all')}
                    className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all duration-200 ${
                      activeDept === d.value
                        ? 'bg-navy-600 text-white'
                        : 'bg-[#F5F6FA] text-navy-600 hover:bg-navy-600/8'
                    }`}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            className="divide-y divide-gray-100 border-t border-gray-100"
            variants={staggerContainer(0.07)}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT}
            key={activeDept}
          >
            {filtered.map((offer) => (
              <motion.div key={offer.id} variants={fadeUp}>
                <Link
                  to={`/recrutement/offres/${offer.id}`}
                  className="group flex flex-col md:flex-row md:items-center gap-4 md:gap-8 py-6 hover:bg-[#F5F6FA] transition-colors duration-200 px-4 -mx-4 rounded-xl"
                >
                  {/* Icon */}
                  <div className="w-10 h-10 rounded-lg bg-navy-600/6 flex items-center justify-center shrink-0 group-hover:bg-navy-600 transition-colors duration-300">
                    <Briefcase size={16} className="text-navy-600 group-hover:text-gold transition-colors duration-300" />
                  </div>

                  {/* Role */}
                  <div className="md:w-56 shrink-0">
                    <h3 className="text-navy-600 font-bold text-base leading-tight">{offer.role}</h3>
                    <div className="flex items-center gap-1.5 mt-1 text-gray-400 text-xs">
                      <Clock size={11} />
                      {offer.posted}
                    </div>
                  </div>

                  {/* Badges */}
                  <div className="flex flex-wrap gap-2 flex-1">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${levelColor[offer.level] ?? 'bg-gray-100 text-gray-600'}`}>
                      {offer.level}
                    </span>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${typeColor[offer.type] ?? 'bg-gray-100 text-gray-600'}`}>
                      {offer.type}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[#F5F6FA] text-navy-600 text-xs font-medium">
                      {offer.department}
                    </span>
                  </div>

                  {/* Location + arrow */}
                  <div className="flex items-center gap-6 shrink-0">
                    <div className="flex items-center gap-1.5 text-gray-400 text-sm">
                      <MapPin size={13} />
                      {offer.location}
                    </div>
                    <div className="flex items-center gap-1.5 text-gold text-sm font-semibold group-hover:gap-2.5 transition-all duration-200">
                      <span className="hidden lg:inline text-xs">Voir l'offre</span>
                      <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Spontaneous CTA */}
      <section className="py-20 bg-navy-600 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <svg className="absolute inset-0 w-full h-full opacity-[0.04]" aria-hidden="true">
            <defs>
              <pattern id="dots-rec-cta" x="0" y="0" width="28" height="28" patternUnits="userSpaceOnUse">
                <circle cx="1.5" cy="1.5" r="1.5" fill="white" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#dots-rec-cta)" />
          </svg>
        </div>
        <motion.div
          className="relative max-w-7xl mx-auto px-6 lg:px-8 text-center"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.65, ease: EASE_EXPO }}
        >
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
            Votre profil ne correspond pas<br />à une offre ?
          </h2>
          <p className="text-white/55 text-lg mb-8 max-w-xl mx-auto">
            Envoyez-nous votre candidature spontanée. Nous étudions chaque dossier avec attention.
          </p>
          <Link
            to="/recrutement/candidature"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gold text-navy-600 font-bold text-base hover:bg-gold-400 transition-all hover:shadow-xl hover:-translate-y-0.5"
          >
            <Send size={16} />
            Candidature spontanée
          </Link>
        </motion.div>
      </section>

      <Footer />
    </motion.div>
  );
}
