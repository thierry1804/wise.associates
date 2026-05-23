import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Linkedin, Twitter } from 'lucide-react';

const columns = [
  {
    title: 'À propos',
    links: [
      { label: 'Notre histoire', href: '#about' },
      { label: 'Notre équipe', href: '#about' },
      { label: 'Nos valeurs', href: '#about' },
      { label: 'Actualités', href: '#publications' },
    ],
  },
  {
    title: 'Nos expertises',
    links: [
      { label: 'Risks & Finance', href: '#expertises' },
      { label: 'Compliance', href: '#expertises' },
      { label: 'Data Management', href: '#expertises' },
      { label: 'Digital Transformation', href: '#expertises' },
    ],
  },
  {
    title: 'Recrutement',
    links: [
      { label: "Offres d'emploi", href: '#recrutement' },
      { label: 'Candidature spontanée', href: '#recrutement' },
      { label: 'Notre culture', href: '#recrutement' },
      { label: 'Témoignages', href: '#recrutement' },
    ],
  },
  {
    title: 'Contact',
    links: [
      { label: 'Nous écrire', href: 'mailto:contact@wise-associates.fr' },
      { label: 'Nous appeler', href: 'tel:+33184207958' },
      { label: 'Publications', href: '#publications' },
      { label: 'Mentions légales', href: '#' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-navy-900 text-white">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-6 mb-14">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-5">
              <div className="w-9 h-9 rounded-lg bg-navy-600 flex items-center justify-center">
                <span className="text-gold font-bold text-base leading-none">W</span>
              </div>
              <span className="font-bold text-lg tracking-tight text-white">Wise Associates</span>
            </Link>
            <p className="text-white/50 text-sm leading-relaxed mb-6">
              Cabinet de conseil en management spécialisé dans les services financiers. Paris & MEA.
            </p>

            {/* Contact info */}
            <div className="space-y-3 mb-6">
              {[
                { icon: Mail, text: 'contact@wise-associates.fr' },
                { icon: Phone, text: '01 84 20 79 58' },
                { icon: MapPin, text: '66 Av. Champs-Élysées, Paris' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2.5 text-white/50 text-xs">
                  <Icon size={13} className="text-gold shrink-0" />
                  {text}
                </div>
              ))}
            </div>

            {/* Social icons */}
            <div className="flex gap-3">
              {[
                { icon: Linkedin, href: '#' },
                { icon: Twitter, href: '#' },
              ].map(({ icon: Icon, href }) => (
                <a
                  key={href}
                  href={href}
                  className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center hover:bg-gold/20 hover:text-gold transition-colors text-white/50"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          <div className="lg:col-span-4 grid grid-cols-2 md:grid-cols-4 gap-8">
            {columns.map((col) => (
              <div key={col.title}>
                <h4 className="text-white font-semibold text-sm mb-4 tracking-wide">
                  {col.title}
                </h4>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-white/50 text-sm hover:text-gold transition-colors"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Gold divider */}
        <div className="h-px bg-gradient-to-r from-gold/30 via-gold/10 to-transparent mb-8" />

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-white/30 text-xs">
          <span>© {new Date().getFullYear()} Wise Associates. Tous droits réservés.</span>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-white/60 transition-colors">
              Politique de confidentialité
            </a>
            <a href="#" className="hover:text-white/60 transition-colors">
              Mentions légales
            </a>
            <a href="#" className="hover:text-white/60 transition-colors">
              CGU
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
