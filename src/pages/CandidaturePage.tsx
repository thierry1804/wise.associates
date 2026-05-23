import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Send, CheckCircle, User, Mail, Briefcase, MessageSquare } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { EASE_EXPO, VIEWPORT } from '../lib/motion';

const pageVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.35, ease: 'easeOut' } },
  exit: { opacity: 0, transition: { duration: 0.2, ease: 'easeIn' } },
};

const depts = [
  'Risk & Finance',
  'Compliance',
  'Data Management',
  'Digital Transformation',
  'Autre',
];

const levels = ['Junior (0-3 ans)', 'Intermédiaire (3-6 ans)', 'Senior (6-10 ans)', 'Manager / Director (10+ ans)'];

export default function CandidaturePage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    dept: '',
    level: '',
    cv: '',
    message: '',
  });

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
          <svg className="absolute inset-0 w-full h-full" aria-hidden="true">
            <defs>
              <pattern id="cand-grid" x="0" y="0" width="64" height="64" patternUnits="userSpaceOnUse">
                <path d="M64 0L0 0 0 64" fill="none" stroke="white" strokeWidth="0.4" strokeOpacity="0.05" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#cand-grid)" />
          </svg>
          <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-navy-500 opacity-20" />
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

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: EASE_EXPO, delay: 0.2 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-px bg-gold" />
              <span className="text-gold/70 text-xs font-semibold tracking-[0.22em] uppercase">Recrutement</span>
            </div>
            <h1
              className="text-white font-extrabold leading-[0.9] tracking-[-0.02em] mb-5"
              style={{ fontSize: 'clamp(2.5rem, 5vw, 5rem)' }}
            >
              Candidature<br />
              <span className="text-gold">spontanée</span>
            </h1>
            <p className="text-white/55 text-lg leading-relaxed" style={{ maxWidth: '52ch' }}>
              Aucune offre ne correspond à votre profil ? Envoyez-nous votre dossier.
              Nous étudions chaque candidature avec la plus grande attention.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Form section */}
      <section className="py-20 bg-[#F5F6FA]">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.65, ease: EASE_EXPO }}
          >
            {submitted ? (
              <div className="bg-white rounded-2xl p-12 border border-gray-100 text-center">
                <motion.div
                  initial={{ scale: 0.7, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.5, ease: EASE_EXPO }}
                  className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center mx-auto mb-6"
                >
                  <CheckCircle size={32} className="text-emerald-600" />
                </motion.div>
                <h2 className="text-navy-600 font-extrabold text-2xl mb-3">Candidature reçue</h2>
                <p className="text-gray-500 text-base max-w-sm mx-auto mb-8">
                  Merci, {form.name || 'pour votre candidature'}. Notre équipe RH examinera votre dossier
                  et vous contactera prochainement.
                </p>
                <Link
                  to="/recrutement"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-navy-600 text-white font-semibold text-sm hover:bg-navy-700 transition-colors"
                >
                  <ArrowLeft size={14} />
                  Retour aux offres
                </Link>
              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
                {/* Form header */}
                <div className="bg-navy-600 px-8 py-6">
                  <h2 className="text-white font-bold text-xl">Votre dossier de candidature</h2>
                  <p className="text-white/50 text-sm mt-1">Tous les champs marqués * sont obligatoires.</p>
                </div>

                <form
                  onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
                  className="p-8 md:p-10 space-y-6"
                >
                  {/* Identity */}
                  <div>
                    <h3 className="text-navy-600 font-bold text-sm tracking-widest uppercase mb-4 flex items-center gap-2">
                      <User size={14} className="text-gold" />
                      Identité
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-navy-600 text-xs font-semibold mb-1.5 tracking-wide uppercase">
                          Nom complet *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Jean Dupont"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          className="w-full px-4 py-3 rounded-lg border border-gray-200 text-navy-600 placeholder-gray-300 text-sm focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/15 transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-navy-600 text-xs font-semibold mb-1.5 tracking-wide uppercase">
                          Téléphone
                        </label>
                        <input
                          type="tel"
                          placeholder="+33 6 xx xx xx xx"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          className="w-full px-4 py-3 rounded-lg border border-gray-200 text-navy-600 placeholder-gray-300 text-sm focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/15 transition-all"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Contact */}
                  <div>
                    <h3 className="text-navy-600 font-bold text-sm tracking-widest uppercase mb-4 flex items-center gap-2">
                      <Mail size={14} className="text-gold" />
                      Contact
                    </h3>
                    <div>
                      <label className="block text-navy-600 text-xs font-semibold mb-1.5 tracking-wide uppercase">
                        Email *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="jean@email.com"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 text-navy-600 placeholder-gray-300 text-sm focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/15 transition-all"
                      />
                    </div>
                  </div>

                  {/* Position */}
                  <div>
                    <h3 className="text-navy-600 font-bold text-sm tracking-widest uppercase mb-4 flex items-center gap-2">
                      <Briefcase size={14} className="text-gold" />
                      Poste visé
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-navy-600 text-xs font-semibold mb-1.5 tracking-wide uppercase">
                          Domaine d'expertise *
                        </label>
                        <select
                          required
                          value={form.dept}
                          onChange={(e) => setForm({ ...form, dept: e.target.value })}
                          className="w-full px-4 py-3 rounded-lg border border-gray-200 text-navy-600 text-sm focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/15 transition-all bg-white"
                        >
                          <option value="">Sélectionner...</option>
                          {depts.map((d) => (
                            <option key={d} value={d}>{d}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-navy-600 text-xs font-semibold mb-1.5 tracking-wide uppercase">
                          Niveau d'expérience *
                        </label>
                        <select
                          required
                          value={form.level}
                          onChange={(e) => setForm({ ...form, level: e.target.value })}
                          className="w-full px-4 py-3 rounded-lg border border-gray-200 text-navy-600 text-sm focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/15 transition-all bg-white"
                        >
                          <option value="">Sélectionner...</option>
                          {levels.map((l) => (
                            <option key={l} value={l}>{l}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div className="mt-4">
                      <label className="block text-navy-600 text-xs font-semibold mb-1.5 tracking-wide uppercase">
                        CV (lien LinkedIn ou URL)
                      </label>
                      <input
                        type="text"
                        placeholder="https://linkedin.com/in/... ou lien vers votre CV"
                        value={form.cv}
                        onChange={(e) => setForm({ ...form, cv: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 text-navy-600 placeholder-gray-300 text-sm focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/15 transition-all"
                      />
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <h3 className="text-navy-600 font-bold text-sm tracking-widest uppercase mb-4 flex items-center gap-2">
                      <MessageSquare size={14} className="text-gold" />
                      Lettre de motivation
                    </h3>
                    <textarea
                      required
                      rows={6}
                      placeholder="Présentez-vous, vos motivations et ce que vous apporteriez à Wise Associates..."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 text-navy-600 placeholder-gray-300 text-sm focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/15 transition-all resize-none"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-navy-600 text-white font-bold text-sm hover:bg-navy-700 transition-colors duration-200 group"
                    >
                      Envoyer ma candidature
                      <Send size={15} className="group-hover:translate-x-0.5 transition-transform" />
                    </button>
                    <p className="text-gray-400 text-xs text-center mt-3">
                      Vos données sont traitées conformément à notre{' '}
                      <a href="#" className="text-gold hover:underline">politique de confidentialité</a>.
                    </p>
                  </div>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      <Footer />
    </motion.div>
  );
}
