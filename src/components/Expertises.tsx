import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { expertises } from '../data/expertises';
import { EASE_EXPO, fadeUp, staggerContainer, VIEWPORT } from '../lib/motion';

export default function Expertises() {
  return (
    <section id="expertises" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        <div className="mb-14 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.6, ease: EASE_EXPO }}
          >
            <p className="text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-3">
              Nos expertises
            </p>
            <h2
              className="text-navy-600 font-extrabold leading-tight tracking-tight"
              style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)' }}
            >
              Une couverture complète<br />
              de vos enjeux
            </h2>
          </motion.div>
          <motion.p
            className="text-gray-500 text-base leading-relaxed md:max-w-xs lg:max-w-sm"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.6, ease: EASE_EXPO, delay: 0.1 }}
          >
            Nos équipes accompagnent les institutions financières sur l'ensemble de leurs
            transformations stratégiques et réglementaires.
          </motion.p>
        </div>

        <motion.div
          className="divide-y divide-gray-100 border-t border-gray-100"
          variants={staggerContainer(0.08, 0.05)}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
        >
          {expertises.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div key={service.slug} variants={fadeUp}>
                <Link
                  to={`/expertises/${service.slug}`}
                  className="group flex flex-col md:flex-row md:items-center gap-4 md:gap-8 py-8 hover:bg-[#F5F6FA] transition-colors duration-200 px-4 -mx-4 rounded-xl"
                >
                  <span className="text-gold font-mono text-sm font-bold shrink-0 w-8">
                    {String(i + 1).padStart(2, '0')}
                  </span>

                  <div className="w-10 h-10 rounded-lg bg-navy-600/6 flex items-center justify-center shrink-0 group-hover:bg-navy-600 transition-colors duration-300">
                    <Icon size={18} className="text-navy-600 group-hover:text-gold transition-colors duration-300" />
                  </div>

                  <div className="md:w-52 shrink-0">
                    <h3 className="text-navy-600 font-bold text-lg leading-tight group-hover:text-navy-600 transition-colors">
                      {service.title}
                    </h3>
                  </div>

                  <p className="text-gray-500 text-sm leading-relaxed flex-1 md:max-w-sm lg:max-w-none">
                    {service.description}
                  </p>

                  <div className="hidden lg:flex flex-wrap gap-1.5 shrink-0">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-full bg-[#F5F6FA] text-navy-600 text-xs font-medium group-hover:bg-white transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-1.5 text-gold text-sm font-semibold shrink-0 group-hover:gap-2.5 transition-all duration-200">
                    <span className="hidden md:inline text-xs tracking-wide">En savoir plus</span>
                    <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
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
