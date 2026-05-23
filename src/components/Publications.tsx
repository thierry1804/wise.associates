import { ArrowRight, BookOpen, Calendar, TrendingUp, Droplets } from 'lucide-react';
import { motion } from 'framer-motion';
import { EASE_EXPO, fadeUp, staggerContainer, VIEWPORT } from '../lib/motion';

const publications = [
  {
    category: 'Risque de Marché',
    date: 'Décembre 2021',
    title: 'CRR2 – Focus Risque de Contrepartie SA-CCR',
    excerpt:
      "Analyse approfondie des nouvelles exigences CRR2 relatives au calcul du risque de contrepartie selon l'approche standard SA-CCR. Impacts sur les RWA et les fonds propres réglementaires.",
    featured: true,
    icon: TrendingUp,
    color: 'bg-blue-50 text-blue-700',
    accent: '#3B82F6',
  },
  {
    category: 'Risque de Liquidité',
    date: 'Novembre 2021',
    title: 'Risque de Liquidité – NSFR 2021',
    excerpt:
      'Décryptage du Net Stable Funding Ratio et des implications pratiques pour les institutions financières européennes.',
    featured: false,
    icon: Droplets,
    color: 'bg-amber-50 text-amber-700',
    accent: '#F59E0B',
  },
  {
    category: 'Finance Durable',
    date: 'Octobre 2021',
    title: 'La mobilisation de la recherche économique contre le changement climatique',
    excerpt:
      'Comment la recherche économique se mobilise pour quantifier et atténuer les risques financiers liés au changement climatique.',
    featured: false,
    icon: BookOpen,
    color: 'bg-emerald-50 text-emerald-700',
    accent: '#10B981',
  },
];

export default function Publications() {
  const featured = publications[0];
  const rest = publications.slice(1);

  return (
    <section id="publications" className="py-32 bg-[#F5F6FA]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.6, ease: EASE_EXPO }}
          >
            <p className="text-gold text-xs font-bold tracking-[0.2em] uppercase mb-3">
              Publications
            </p>
            <h2
              className="text-navy-600 font-extrabold leading-tight tracking-tight"
              style={{ fontSize: 'clamp(1.875rem, 3.5vw, 3rem)' }}
            >
              Nos dernières<br />publications
            </h2>
          </motion.div>
          <motion.a
            href="#publications"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-navy-600/20 text-navy-600 font-semibold text-sm hover:bg-navy-600 hover:text-white hover:border-navy-600 transition-all duration-200 group shrink-0"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            Voir toutes nos publications
            <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
          </motion.a>
        </div>

        <motion.div
          className="space-y-4"
          variants={staggerContainer(0.1, 0.05)}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
        >
          {/* Featured */}
          <motion.a
            href="#publications"
            className="group grid grid-cols-1 bg-white rounded-3xl overflow-hidden hover:shadow-xl hover:shadow-navy-600/5 hover:-translate-y-0.5 transition-all duration-300 border border-gray-100"
            variants={fadeUp}
          >
            <div className="p-8 md:p-10 flex flex-col md:flex-row md:items-start gap-8">
              <div className="w-12 h-12 rounded-2xl bg-[#F5F6FA] flex items-center justify-center shrink-0 group-hover:bg-navy-600 transition-colors duration-300">
                <featured.icon size={20} className="text-navy-600 group-hover:text-gold transition-colors duration-300" />
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span className={`px-3 py-1.5 rounded-full text-xs font-semibold ${featured.color}`}>
                    {featured.category}
                  </span>
                  <div className="flex items-center gap-1.5 text-gray-400 text-xs">
                    <Calendar size={11} />
                    {featured.date}
                  </div>
                  <span className="ml-auto text-xs font-semibold text-navy-600/30 uppercase tracking-wider">À la une</span>
                </div>
                <h3 className="text-navy-600 font-bold text-xl leading-snug mb-3 group-hover:text-gold transition-colors duration-200">
                  {featured.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-5 max-w-2xl">{featured.excerpt}</p>
                <div className="flex items-center gap-1.5 text-gold text-sm font-bold group-hover:gap-3 transition-all duration-200">
                  Lire la publication <ArrowRight size={13} />
                </div>
              </div>
            </div>
          </motion.a>

          {/* Two smaller cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {rest.map((pub) => {
              const Icon = pub.icon;
              return (
                <motion.a
                  key={pub.title}
                  href="#publications"
                  className="group bg-white rounded-3xl p-7 border border-gray-100 hover:shadow-xl hover:shadow-navy-600/5 hover:-translate-y-0.5 transition-all duration-300 flex flex-col"
                  variants={fadeUp}
                >
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-[#F5F6FA] flex items-center justify-center group-hover:bg-navy-600 transition-colors duration-300">
                        <Icon size={16} className="text-navy-600 group-hover:text-gold transition-colors duration-300" />
                      </div>
                      <span className={`px-3 py-1.5 rounded-full text-xs font-semibold ${pub.color}`}>
                        {pub.category}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 text-gray-400 text-xs">
                      <Calendar size={11} />
                      {pub.date}
                    </div>
                  </div>
                  <h3 className="text-navy-600 font-bold text-base leading-snug mb-3 group-hover:text-gold transition-colors duration-200">
                    {pub.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed flex-1">{pub.excerpt}</p>
                  <div className="mt-5 pt-4 border-t border-gray-100 flex items-center gap-1.5 text-gold text-sm font-bold group-hover:gap-3 transition-all duration-200">
                    Lire la publication <ArrowRight size={13} />
                  </div>
                </motion.a>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
