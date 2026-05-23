import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { getExpertiseBySlug, expertises } from '../data/expertises';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { EASE_EXPO, fadeUp, staggerContainer, VIEWPORT } from '../lib/motion';

const pageVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.35, ease: 'easeOut' } },
  exit: { opacity: 0, transition: { duration: 0.2, ease: 'easeIn' } },
};

const heroContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.2 } },
};

const heroLine = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: EASE_EXPO } },
};

export default function ExpertisePage() {
  const { slug } = useParams<{ slug: string }>();
  const expertise = getExpertiseBySlug(slug ?? '');

  if (!expertise) return <Navigate to="/" replace />;

  const Icon = expertise.icon;
  const others = expertises.filter((e) => e.slug !== slug);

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
          <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-navy-500 opacity-30" />
          <div className="absolute -bottom-16 -left-16 w-64 h-64 rounded-full bg-navy-800 opacity-40" />
          <svg className="absolute inset-0 w-full h-full opacity-5" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="dots-exp" x="0" y="0" width="30" height="30" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1.5" fill="white" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#dots-exp)" />
          </svg>
          <div className="absolute top-0 left-0 w-full h-1 bg-gold" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: EASE_EXPO, delay: 0.1 }}
          >
            <Link
              to="/#expertises"
              className="inline-flex items-center gap-2 text-white/60 hover:text-white text-sm mb-8 transition-colors"
            >
              <ArrowLeft size={16} />
              Retour aux expertises
            </Link>
          </motion.div>

          <div className="flex items-start gap-6">
            <motion.div
              className="w-16 h-16 rounded-2xl bg-gold/20 flex items-center justify-center shrink-0 mt-1"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: EASE_EXPO, delay: 0.15 }}
            >
              <Icon size={30} className="text-gold" />
            </motion.div>

            <motion.div
              variants={heroContainer}
              initial="hidden"
              animate="show"
            >
              <motion.div
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold/40 bg-gold/10 mb-4"
                variants={heroLine}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-gold" />
                <span className="text-gold text-xs font-semibold tracking-widest uppercase">
                  Expertise
                </span>
              </motion.div>
              <motion.h1
                className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight mb-4"
                variants={heroLine}
              >
                {expertise.title}
              </motion.h1>
              <motion.p
                className="text-white/70 text-xl max-w-2xl leading-relaxed"
                variants={heroLine}
              >
                {expertise.tagline}
              </motion.p>
            </motion.div>
          </div>

          <motion.div
            className="flex flex-wrap gap-3 mt-10"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE_EXPO, delay: 0.55 }}
          >
            {expertise.tags.map((tag) => (
              <span
                key={tag}
                className="px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-white text-sm font-medium"
              >
                {tag}
              </span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Intro */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            className="max-w-3xl"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.65, ease: EASE_EXPO }}
          >
            <p className="text-xl text-gray-600 leading-relaxed">{expertise.intro}</p>
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 bg-[#F5F6FA]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            className="mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.6, ease: EASE_EXPO }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-navy-600/8 border border-navy-600/15 mb-4">
              <div className="w-1.5 h-1.5 rounded-full bg-gold" />
              <span className="text-navy-600 text-xs font-semibold tracking-widest uppercase">
                Nos services
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-navy-600 tracking-tight">
              Ce que nous proposons
            </h2>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
            variants={staggerContainer(0.09)}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT}
          >
            {expertise.services.map((service) => (
              <motion.div
                key={service.title}
                className="bg-white rounded-2xl p-7 border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
                variants={fadeUp}
              >
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-gold/15 flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle size={16} className="text-gold" />
                  </div>
                  <div>
                    <h3 className="text-navy-600 font-bold text-lg mb-2">{service.title}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed">{service.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Frameworks */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            className="mb-10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.6, ease: EASE_EXPO }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-navy-600/8 border border-navy-600/15 mb-4">
              <div className="w-1.5 h-1.5 rounded-full bg-gold" />
              <span className="text-navy-600 text-xs font-semibold tracking-widest uppercase">
                Cadres & réglementations
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-navy-600 tracking-tight">
              Référentiels maîtrisés
            </h2>
          </motion.div>
          <motion.div
            className="flex flex-wrap gap-3"
            variants={staggerContainer(0.05)}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT}
          >
            {expertise.frameworks.map((fw) => (
              <motion.span
                key={fw}
                className="px-5 py-2.5 rounded-full bg-navy-600/8 border border-navy-600/15 text-navy-600 font-semibold text-sm"
                variants={fadeUp}
              >
                {fw}
              </motion.span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Other expertises */}
      <section className="py-16 bg-[#F5F6FA]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.h2
            className="text-2xl font-extrabold text-navy-600 mb-8"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.55, ease: EASE_EXPO }}
          >
            Nos autres expertises
          </motion.h2>
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-3 gap-5"
            variants={staggerContainer(0.08)}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT}
          >
            {others.map((other) => {
              const OtherIcon = other.icon;
              return (
                <motion.div key={other.slug} variants={fadeUp}>
                  <Link
                    to={`/expertises/${other.slug}`}
                    className="group bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all flex items-center gap-4"
                  >
                    <div className="w-11 h-11 rounded-xl bg-navy-600/8 flex items-center justify-center shrink-0 group-hover:bg-navy-600 transition-colors">
                      <OtherIcon size={20} className="text-navy-600 group-hover:text-gold transition-colors" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-navy-600 font-bold text-sm group-hover:text-gold transition-colors">{other.title}</div>
                      <div className="text-gray-400 text-xs mt-0.5 truncate">{other.tagline}</div>
                    </div>
                    <ArrowRight size={16} className="text-gray-300 group-hover:text-gold group-hover:translate-x-1 transition-all shrink-0" />
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-navy-600 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-navy-500 opacity-30" />
          <div className="absolute -bottom-10 -left-10 w-60 h-60 rounded-full bg-navy-800 opacity-40" />
        </div>
        <motion.div
          className="relative max-w-7xl mx-auto px-6 lg:px-8 text-center"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.65, ease: EASE_EXPO }}
        >
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
            {expertise.cta}
          </h2>
          <p className="text-white/60 text-lg mb-8 max-w-xl mx-auto">
            Nos experts sont disponibles pour étudier votre situation et vous proposer un accompagnement sur mesure.
          </p>
          <Link
            to="/#contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gold text-navy-600 font-bold text-base hover:bg-gold-400 transition-all hover:shadow-xl hover:-translate-y-0.5"
          >
            Nous contacter
            <ArrowRight size={18} />
          </Link>
        </motion.div>
      </section>

      <Footer />
    </motion.div>
  );
}
