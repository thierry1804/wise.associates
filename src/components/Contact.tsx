import { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { EASE_EXPO, fadeUp, slideLeft, slideRight, staggerContainer, VIEWPORT } from '../lib/motion';

const contactCards = [
  {
    icon: Mail,
    title: 'Email',
    value: 'contact@wise-associates.fr',
    href: 'mailto:contact@wise-associates.fr',
    label: 'Envoyer un email',
  },
  {
    icon: Phone,
    title: 'Téléphone',
    value: '01 84 20 79 58',
    href: 'tel:+33184207958',
    label: 'Appeler maintenant',
  },
  {
    icon: MapPin,
    title: 'Adresse',
    value: '66 Avenue des Champs-Élysées, 75008 Paris',
    href: 'https://maps.google.com/?q=66+Avenue+des+Champs-Élysées+75008+Paris',
    label: 'Voir sur la carte',
  },
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', company: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 bg-[#F5F6FA]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        <motion.div
          className="mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.6, ease: EASE_EXPO }}
        >
          <p className="text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-3">Contact</p>
          <h2
            className="text-navy-600 font-extrabold leading-tight tracking-tight"
            style={{ fontSize: 'clamp(1.875rem, 3.5vw, 3rem)' }}
          >
            Parlons de votre<br />
            <span className="text-gold">projet</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-12">

          {/* Left: form */}
          <motion.div
            className="bg-white rounded-2xl p-8 md:p-10 border border-gray-100 shadow-sm"
            variants={slideLeft}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT}
          >
            {submitted ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-12">
                <motion.div
                  initial={{ scale: 0.7, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.45, ease: EASE_EXPO }}
                  className="w-14 h-14 rounded-full bg-emerald-50 flex items-center justify-center mb-5"
                >
                  <CheckCircle size={28} className="text-emerald-600" />
                </motion.div>
                <h3 className="text-xl font-bold text-navy-600 mb-2">Message envoyé</h3>
                <p className="text-gray-500 text-sm max-w-xs">
                  Merci. Notre équipe vous contactera dans les plus brefs délais.
                </p>
              </div>
            ) : (
              <>
                <h3 className="text-navy-600 font-bold text-xl mb-6">Envoyez-nous un message</h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                        placeholder="jean@banque.fr"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white text-navy-600 placeholder-gray-300 text-sm focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/15 transition-all"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-navy-600 text-xs font-semibold mb-1.5 tracking-wide uppercase">
                      Entreprise
                    </label>
                    <input
                      type="text"
                      placeholder="Nom de votre institution"
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white text-navy-600 placeholder-gray-300 text-sm focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/15 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-navy-600 text-xs font-semibold mb-1.5 tracking-wide uppercase">
                      Votre message
                    </label>
                    <textarea
                      required
                      rows={5}
                      placeholder="Décrivez votre projet ou votre besoin..."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white text-navy-600 placeholder-gray-300 text-sm focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/15 transition-all resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-lg bg-navy-600 text-white font-bold text-sm hover:bg-navy-700 transition-colors duration-200 group"
                  >
                    Envoyer le message
                    <Send size={14} className="group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </form>
              </>
            )}
          </motion.div>

          {/* Right: contact info */}
          <motion.div
            className="flex flex-col gap-4"
            variants={slideRight}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT}
          >
            <p className="text-gray-500 text-sm leading-relaxed mb-2">
              Nos experts sont disponibles pour vous accompagner dans vos projets de transformation.
              N'hésitez pas à nous contacter directement.
            </p>

            <motion.div
              className="flex flex-col gap-4"
              variants={staggerContainer(0.08, 0.1)}
              initial="hidden"
              whileInView="show"
              viewport={VIEWPORT}
            >
              {contactCards.map(({ icon: Icon, title, value, href, label }) => (
                <motion.a
                  key={title}
                  href={href}
                  target={title === 'Adresse' ? '_blank' : undefined}
                  rel="noreferrer"
                  className="group flex items-center gap-4 bg-white rounded-xl p-5 border border-gray-100 hover:border-navy-600/20 hover:shadow-sm transition-all duration-200"
                  variants={fadeUp}
                >
                  <div className="w-10 h-10 rounded-lg bg-[#F5F6FA] flex items-center justify-center shrink-0 group-hover:bg-navy-600 transition-colors duration-300">
                    <Icon size={18} className="text-navy-600 group-hover:text-gold transition-colors duration-300" />
                  </div>
                  <div>
                    <div className="text-navy-600 font-bold text-sm">{title}</div>
                    <div className="text-gray-500 text-xs mt-0.5 leading-snug">{value}</div>
                  </div>
                  <div className="ml-auto text-gold text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    {label} →
                  </div>
                </motion.a>
              ))}
            </motion.div>

            <div className="mt-2 rounded-xl overflow-hidden border border-gray-100 h-40 bg-navy-600/5 flex items-center justify-center">
              <div className="text-center">
                <MapPin size={20} className="text-gold mx-auto mb-2" />
                <p className="text-navy-600/50 text-xs font-medium">66 Av. des Champs-Élysées</p>
                <p className="text-navy-600/30 text-xs">75008 Paris</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
