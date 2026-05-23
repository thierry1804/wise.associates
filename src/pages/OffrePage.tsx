import { useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, MapPin, Clock, Briefcase, CheckCircle, Send, User } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { getOfferById, offers } from '../data/offers';
import { EASE_EXPO, fadeUp, staggerContainer, VIEWPORT } from '../lib/motion';

const pageVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.35, ease: 'easeOut' } },
  exit: { opacity: 0, transition: { duration: 0.2, ease: 'easeIn' } },
};

const levelColor: Record<string, string> = {
  Junior: 'bg-emerald-50 text-emerald-700 border-emerald-100',
  Senior: 'bg-blue-50 text-blue-700 border-blue-100',
  Manager: 'bg-purple-50 text-purple-700 border-purple-100',
  Director: 'bg-amber-50 text-amber-700 border-amber-100',
};

const typeColor: Record<string, string> = {
  CDI: 'bg-navy-600/8 text-navy-600 border-navy-600/15',
  Stage: 'bg-gold/10 text-amber-700 border-gold/20',
  Alternance: 'bg-gold/10 text-amber-700 border-gold/20',
};

export default function OffrePage() {
  const { id } = useParams<{ id: string }>();
  const offer = getOfferById(id ?? '');

  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '', cv: '' });

  if (!offer) return <Navigate to="/recrutement" replace />;

  const others = offers.filter((o) => o.id !== id && o.department === offer.department).slice(0, 3);

  const heroContainer = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08, delayChildren: 0.2 } },
  };
  const heroLine = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE_EXPO } },
  };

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
          <div className="absolute top-0 left-0 w-full h-[2px] bg-gold" />
          <svg className="absolute inset-0 w-full h-full opacity-5" aria-hidden="true">
            <defs>
              <pattern id="dots-offre" x="0" y="0" width="30" height="30" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1.5" fill="white" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#dots-offre)" />
          </svg>
          <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-navy-500 opacity-25" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: EASE_EXPO, delay: 0.1 }}
          >
            <Link
              to="/recrutement"
              className="inline-flex items-center gap-2 text-white/60 hover:text-white text-sm mb-8 transition-colors"
            >
              <ArrowLeft size={16} />
              Retour aux offres
            </Link>
          </motion.div>

          <motion.div variants={heroContainer} initial="hidden" animate="show">
            <motion.div className="flex flex-wrap gap-2 mb-5" variants={heroLine}>
              <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${levelColor[offer.level] ?? ''}`}>
                {offer.level}
              </span>
              <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${typeColor[offer.type] ?? ''}`}>
                {offer.type}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold border border-white/20 bg-white/10 text-white">
                {offer.department}
              </span>
            </motion.div>

            <motion.h1
              className="text-white font-extrabold leading-tight tracking-tight mb-4"
              style={{ fontSize: 'clamp(2rem, 5vw, 4.5rem)' }}
              variants={heroLine}
            >
              {offer.role}
            </motion.h1>

            <motion.div className="flex flex-wrap items-center gap-5 text-white/50 text-sm" variants={heroLine}>
              <span className="flex items-center gap-1.5">
                <MapPin size={14} className="text-gold/70" />
                {offer.location}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock size={14} className="text-gold/70" />
                Publié en {offer.posted}
              </span>
              <span className="flex items-center gap-1.5">
                <Briefcase size={14} className="text-gold/70" />
                {offer.type}
              </span>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Content + Form */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-12">

            {/* Left: job details */}
            <div>
              <motion.p
                className="text-xl text-gray-600 leading-relaxed mb-12"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT}
                transition={{ duration: 0.6, ease: EASE_EXPO }}
              >
                {offer.summary}
              </motion.p>

              {/* Missions */}
              <motion.div
                className="mb-10"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT}
                transition={{ duration: 0.6, ease: EASE_EXPO }}
              >
                <h2 className="text-navy-600 font-extrabold text-2xl mb-6 tracking-tight">Vos missions</h2>
                <motion.ul
                  className="space-y-3"
                  variants={staggerContainer(0.07)}
                  initial="hidden"
                  whileInView="show"
                  viewport={VIEWPORT}
                >
                  {offer.missions.map((m) => (
                    <motion.li key={m} className="flex items-start gap-3" variants={fadeUp}>
                      <div className="mt-1.5 w-3.5 h-3.5 shrink-0 rounded-full bg-gold/15 flex items-center justify-center">
                        <div className="w-1.5 h-1.5 rounded-full bg-gold" />
                      </div>
                      <span className="text-gray-600 text-base leading-relaxed">{m}</span>
                    </motion.li>
                  ))}
                </motion.ul>
              </motion.div>

              {/* Profile */}
              <motion.div
                className="mb-10"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT}
                transition={{ duration: 0.6, ease: EASE_EXPO }}
              >
                <h2 className="text-navy-600 font-extrabold text-2xl mb-6 tracking-tight">Profil recherché</h2>
                <motion.ul
                  className="space-y-3"
                  variants={staggerContainer(0.07)}
                  initial="hidden"
                  whileInView="show"
                  viewport={VIEWPORT}
                >
                  {offer.profile.map((p) => (
                    <motion.li key={p} className="flex items-start gap-3" variants={fadeUp}>
                      <CheckCircle size={16} className="text-gold mt-1 shrink-0" />
                      <span className="text-gray-600 text-base leading-relaxed">{p}</span>
                    </motion.li>
                  ))}
                </motion.ul>
              </motion.div>

              {/* Skills */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT}
                transition={{ duration: 0.6, ease: EASE_EXPO }}
              >
                <h2 className="text-navy-600 font-extrabold text-2xl mb-6 tracking-tight">Compétences clés</h2>
                <div className="flex flex-wrap gap-2.5">
                  {offer.skills.map((s) => (
                    <span
                      key={s}
                      className="px-4 py-2 rounded-full bg-navy-600/6 border border-navy-600/12 text-navy-600 font-semibold text-sm"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Right: application form */}
            <motion.div
              className="lg:sticky lg:top-28 self-start"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65, ease: EASE_EXPO, delay: 0.35 }}
            >
              <div className="bg-[#F5F6FA] rounded-2xl p-7 border border-gray-100">
                {submitted ? (
                  <div className="text-center py-8">
                    <motion.div
                      initial={{ scale: 0.7, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.45, ease: EASE_EXPO }}
                      className="w-14 h-14 rounded-full bg-emerald-50 flex items-center justify-center mx-auto mb-5"
                    >
                      <CheckCircle size={28} className="text-emerald-600" />
                    </motion.div>
                    <h3 className="text-navy-600 font-bold text-lg mb-2">Candidature envoyée</h3>
                    <p className="text-gray-500 text-sm">Notre équipe RH vous contactera dans les meilleurs délais.</p>
                  </div>
                ) : (
                  <>
                    <div className="flex items-center gap-2 mb-1">
                      <User size={16} className="text-gold" />
                      <h3 className="text-navy-600 font-bold text-lg">Postuler</h3>
                    </div>
                    <p className="text-gray-400 text-xs mb-6">Candidature pour : <span className="text-navy-600 font-semibold">{offer.role}</span></p>

                    <form
                      onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
                      className="space-y-4"
                    >
                      <div>
                        <label className="block text-navy-600 text-xs font-semibold mb-1.5 tracking-wide uppercase">
                          Nom complet
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Jean Dupont"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white text-navy-600 placeholder-gray-300 text-sm focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/15 transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-navy-600 text-xs font-semibold mb-1.5 tracking-wide uppercase">
                          Email professionnel
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="jean@email.com"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white text-navy-600 placeholder-gray-300 text-sm focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/15 transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-navy-600 text-xs font-semibold mb-1.5 tracking-wide uppercase">
                          CV (lien ou nom du fichier)
                        </label>
                        <input
                          type="text"
                          placeholder="Lien LinkedIn ou nom du fichier"
                          value={form.cv}
                          onChange={(e) => setForm({ ...form, cv: e.target.value })}
                          className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white text-navy-600 placeholder-gray-300 text-sm focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/15 transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-navy-600 text-xs font-semibold mb-1.5 tracking-wide uppercase">
                          Message de motivation
                        </label>
                        <textarea
                          required
                          rows={4}
                          placeholder="Pourquoi ce poste vous intéresse-t-il ?"
                          value={form.message}
                          onChange={(e) => setForm({ ...form, message: e.target.value })}
                          className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white text-navy-600 placeholder-gray-300 text-sm focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/15 transition-all resize-none"
                        />
                      </div>
                      <button
                        type="submit"
                        className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-navy-600 text-white font-bold text-sm hover:bg-navy-700 transition-colors group"
                      >
                        Envoyer ma candidature
                        <Send size={14} className="group-hover:translate-x-0.5 transition-transform" />
                      </button>
                    </form>
                  </>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Other offers in same dept */}
      {others.length > 0 && (
        <section className="py-16 bg-[#F5F6FA]">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <motion.h2
              className="text-navy-600 font-extrabold text-2xl mb-8 tracking-tight"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ duration: 0.55, ease: EASE_EXPO }}
            >
              Autres postes en {offer.department}
            </motion.h2>
            <motion.div
              className="grid grid-cols-1 sm:grid-cols-3 gap-5"
              variants={staggerContainer(0.08)}
              initial="hidden"
              whileInView="show"
              viewport={VIEWPORT}
            >
              {others.map((o) => (
                <motion.div key={o.id} variants={fadeUp}>
                  <Link
                    to={`/recrutement/offres/${o.id}`}
                    className="group bg-white rounded-2xl p-6 border border-gray-100 hover:shadow-md hover:-translate-y-0.5 transition-all flex flex-col gap-3"
                  >
                    <div className="flex items-center gap-2">
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${levelColor[o.level] ?? ''}`}>
                        {o.level}
                      </span>
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${typeColor[o.type] ?? ''}`}>
                        {o.type}
                      </span>
                    </div>
                    <h3 className="text-navy-600 font-bold text-base group-hover:text-gold transition-colors">{o.role}</h3>
                    <div className="flex items-center gap-1.5 text-gray-400 text-xs">
                      <MapPin size={11} />
                      {o.location}
                    </div>
                    <div className="flex items-center gap-1 text-gold text-xs font-semibold mt-auto">
                      Voir l'offre <ArrowRight size={12} />
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      )}

      <Footer />
    </motion.div>
  );
}
