import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { expertises } from '../data/expertises';
import { EASE_EXPO, VIEWPORT } from '../lib/motion';

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
};

const cardVariant = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE_EXPO } },
};

export default function Expertises() {
  return (
    <section id="expertises" className="py-32 bg-[#F5F6FA]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Header */}
        <div className="mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.6, ease: EASE_EXPO }}
          >
            <p className="text-gold text-xs font-bold tracking-[0.2em] uppercase mb-3">
              Nos expertises
            </p>
            <h2
              className="text-navy-600 font-extrabold leading-tight tracking-tight"
              style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}
            >
              Une couverture complète<br />
              de vos enjeux
            </h2>
          </motion.div>
          <motion.div
            className="flex flex-col items-start md:items-end gap-3"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.6, ease: EASE_EXPO, delay: 0.1 }}
          >
            <p className="text-gray-500 text-sm leading-relaxed md:max-w-xs lg:max-w-sm md:text-right">
              Nos équipes accompagnent les institutions financières sur l'ensemble
              de leurs transformations stratégiques et réglementaires.
            </p>
            <a
              href="/#expertises"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-navy-600/20 text-navy-600 font-semibold text-sm hover:bg-navy-600 hover:text-white hover:border-navy-600 transition-all duration-200"
            >
              Voir tout
              <ArrowRight size={13} />
            </a>
          </motion.div>
        </div>

        {/* Card grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
        >
          {expertises.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div key={service.slug} variants={cardVariant}>
                <Link
                  to={`/expertises/${service.slug}`}
                  className="group flex flex-col bg-white rounded-3xl p-7 border border-gray-100 hover:border-navy-600/15 hover:shadow-xl hover:shadow-navy-600/5 hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="flex items-start justify-between mb-5">
                    <div className="w-11 h-11 rounded-2xl bg-[#F5F6FA] flex items-center justify-center group-hover:bg-navy-600 transition-colors duration-300">
                      <Icon size={20} className="text-navy-600 group-hover:text-gold transition-colors duration-300" />
                    </div>
                    <span className="text-gold font-mono text-xs font-bold tabular-nums">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <h3 className="text-navy-600 font-bold text-xl leading-tight mb-2.5 group-hover:text-navy-700 transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-gray-500 text-sm leading-relaxed flex-1">
                    {service.description}
                  </p>

                  <div className="mt-5 pt-5 border-t border-gray-100 flex items-center justify-between">
                    <div className="flex flex-wrap gap-1.5">
                      {service.tags.slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-full bg-[#F5F6FA] text-navy-600/60 text-xs font-medium group-hover:bg-navy-50 transition-colors"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-1 text-gold text-xs font-bold group-hover:gap-2 transition-all duration-200">
                      En savoir plus
                      <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
