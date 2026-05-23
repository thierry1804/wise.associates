import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Linkedin, Twitter } from 'lucide-react';

const columns = [
  {
    title: 'À propos',
    links: [
      { label: 'Notre histoire', href: '/#about' },
      { label: 'Notre équipe', href: '/#about' },
      { label: 'Nos valeurs', href: '/#about' },
      { label: 'Actualités', href: '/#publications' },
    ],
  },
  {
    title: 'Nos expertises',
    links: [
      { label: 'Risks & Finance', href: '/expertises/risks-finance' },
      { label: 'Compliance', href: '/expertises/compliance' },
      { label: 'Data Management', href: '/expertises/data-management' },
      { label: 'Digital Transformation', href: '/expertises/digital-transformation' },
    ],
  },
  {
    title: 'Recrutement',
    links: [
      { label: "Offres d'emploi", href: '/recrutement' },
      { label: 'Candidature spontanée', href: '/recrutement/candidature' },
      { label: 'Notre culture', href: '/recrutement#culture' },
      { label: 'Témoignages', href: '/recrutement' },
    ],
  },
  {
    title: 'Contact',
    links: [
      { label: 'Nous écrire', href: 'mailto:contact@wise-associates.fr' },
      { label: 'Nous appeler', href: 'tel:+33184207958' },
      { label: 'Publications', href: '/#publications' },
      { label: 'Espace client', href: '/portal' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-navy-900 text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-8 mb-14">

          {/* Brand column */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-flex items-center mb-6">
              <div className="bg-white/95 rounded-xl px-3 py-2">
                <img
                  src="https://wise-associates.fr/wp-content/uploads/2022/04/wise-logo01-01.png"
                  alt="Wise Associates"
                  className="h-7 w-auto"
                />
              </div>
            </Link>

            <p className="text-white/40 text-sm leading-relaxed mb-6" style={{ maxWidth: '28ch' }}>
              Cabinet de conseil en management spécialisé dans les services financiers.
            </p>

            <div className="space-y-2.5 mb-6">
              {[
                { icon: Mail, text: 'contact@wise-associates.fr' },
                { icon: Phone, text: '01 84 20 79 58' },
                { icon: MapPin, text: '66 Av. Champs-Élysées, Paris' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2 text-white/35 text-xs">
                  <Icon size={12} className="text-gold/60 shrink-0" />
                  {text}
                </div>
              ))}
            </div>

            <div className="flex gap-2">
              {[
                { icon: Linkedin, href: '#' },
                { icon: Twitter, href: '#' },
              ].map(({ icon: Icon, href }) => (
                <a
                  key={href + Icon.name}
                  href={href}
                  className="w-8 h-8 rounded-lg bg-white/6 border border-white/8 flex items-center justify-center hover:bg-gold/15 hover:border-gold/30 hover:text-gold transition-all duration-200 text-white/35"
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>

          </div>

          {/* Link columns */}
          <div className="lg:col-span-4 grid grid-cols-2 md:grid-cols-4 gap-8">
            {columns.map((col) => (
              <div key={col.title}>
                <h4 className="text-white/60 text-xs font-semibold tracking-[0.18em] uppercase mb-4">
                  {col.title}
                </h4>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      {link.href.startsWith('/expertises') || link.href.startsWith('/recrutement') || link.href.startsWith('/portal') ? (
                        <Link
                          to={link.href}
                          className="text-white/40 text-sm hover:text-gold transition-colors duration-200"
                        >
                          {link.label}
                        </Link>
                      ) : (
                        <a
                          href={link.href}
                          className="text-white/40 text-sm hover:text-gold transition-colors duration-200"
                        >
                          {link.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-white/8 mb-8" />

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-white/25 text-xs">
          <span>© {new Date().getFullYear()} Wise Associates. Tous droits réservés.</span>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-white/50 transition-colors">Politique de confidentialité</a>
            <a href="#" className="hover:text-white/50 transition-colors">Mentions légales</a>
            <a href="#" className="hover:text-white/50 transition-colors">CGU</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
