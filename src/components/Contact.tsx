import { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';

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
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-navy-600/8 border border-navy-600/15 mb-5">
            <div className="w-1.5 h-1.5 rounded-full bg-gold" />
            <span className="text-navy-600 text-xs font-semibold tracking-widest uppercase">
              Contact
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-navy-600 mb-4 tracking-tight">
            Parlons de votre
            <br />
            <span className="text-gold">projet</span>
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            Nos experts sont disponibles pour vous accompagner dans vos projets de transformation.
          </p>
        </div>

        {/* Contact cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {contactCards.map(({ icon: Icon, title, value, href, label }) => (
            <a
              key={title}
              href={href}
              target={title === 'Adresse' ? '_blank' : undefined}
              rel="noreferrer"
              className="group bg-[#F5F6FA] rounded-2xl p-7 text-center hover:bg-navy-600 transition-all duration-300 border border-gray-100 hover:border-navy-600 hover:shadow-xl hover:-translate-y-1"
            >
              <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center mx-auto mb-5 group-hover:bg-white/10 transition-colors shadow-sm">
                <Icon size={24} className="text-navy-600 group-hover:text-gold transition-colors" />
              </div>
              <h3 className="text-navy-600 font-bold text-base mb-2 group-hover:text-white transition-colors">
                {title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed group-hover:text-white/70 transition-colors mb-4">
                {value}
              </p>
              <span className="text-gold text-xs font-semibold uppercase tracking-wider group-hover:text-gold-300 transition-colors">
                {label} →
              </span>
            </a>
          ))}
        </div>

        {/* Contact form */}
        <div className="max-w-2xl mx-auto">
          <div className="bg-[#F5F6FA] rounded-3xl p-8 md:p-10 border border-gray-100">
            {submitted ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle size={32} className="text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-navy-600 mb-2">Message envoyé !</h3>
                <p className="text-gray-500">
                  Merci pour votre message. Notre équipe vous contactera dans les plus brefs délais.
                </p>
              </div>
            ) : (
              <>
                <h3 className="text-2xl font-bold text-navy-600 mb-6">Envoyez-nous un message</h3>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-navy-600 text-sm font-semibold mb-2">
                        Nom complet
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Jean Dupont"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-navy-600 placeholder-gray-400 text-sm focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-navy-600 text-sm font-semibold mb-2">
                        Email professionnel
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="jean@banque.fr"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-navy-600 placeholder-gray-400 text-sm focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-navy-600 text-sm font-semibold mb-2">
                      Entreprise
                    </label>
                    <input
                      type="text"
                      placeholder="Nom de votre institution"
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-navy-600 placeholder-gray-400 text-sm focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-navy-600 text-sm font-semibold mb-2">
                      Votre message
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Décrivez votre projet ou votre besoin..."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-navy-600 placeholder-gray-400 text-sm focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-navy-600 text-white font-bold text-sm hover:bg-navy-700 transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 group"
                  >
                    Envoyer le message
                    <Send size={16} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
