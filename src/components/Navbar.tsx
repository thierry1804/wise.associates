import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, ChevronDown, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { expertises } from '../data/expertises';
import { EASE_EXPO } from '../lib/motion';

const recrutementLinks = [
  { label: "Offres d'emploi", to: '/recrutement', desc: 'Postes ouverts Paris & MEA' },
  { label: 'Candidature spontanée', to: '/recrutement/candidature', desc: 'Envoyez votre CV' },
  { label: 'Notre culture', to: '/recrutement#culture', desc: "Valeurs et environnement de travail" },
];

const dropdownVariants = {
  hidden: { opacity: 0, y: -8, scale: 0.97 },
  show: {
    opacity: 1, y: 0, scale: 1,
    transition: { duration: 0.22, ease: EASE_EXPO },
  },
  exit: {
    opacity: 0, y: -6, scale: 0.97,
    transition: { duration: 0.15, ease: 'easeIn' },
  },
};

const itemVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.04 } },
};

const rowVariants = {
  hidden: { opacity: 0, x: -8 },
  show: { opacity: 1, x: 0, transition: { duration: 0.2, ease: 'easeOut' } },
};

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useState(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  });

  const openDropdown = (key: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setActiveDropdown(key);
  };

  const scheduleClose = () => {
    closeTimer.current = setTimeout(() => setActiveDropdown(null), 120);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 overflow-visible transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-sm shadow-sm border-b border-gray-100'
          : 'bg-transparent'
      }`}
    >
      {!scrolled && <div className="absolute top-0 inset-x-0 h-[2px] bg-gold" />}

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between py-4">

          {/* Logo */}
          <Link to="/" className="flex items-center group">
            <div className={`rounded-2xl transition-all duration-300 ${
              !scrolled
                ? 'bg-white/96 px-5 py-3 shadow-lg translate-y-3'
                : 'px-1 py-0.5'
            }`}>
              <img
                src="https://wise-associates.fr/wp-content/uploads/2022/04/wise-logo01-01.png"
                alt="Wise Associates"
                className={`w-auto transition-all duration-300 ${!scrolled ? 'h-11' : 'h-8'}`}
              />
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">

            {/* Nos expertises */}
            <div
              className="relative"
              onMouseEnter={() => openDropdown('expertises')}
              onMouseLeave={scheduleClose}
            >
              <a
                href="/#expertises"
                className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 hover:text-gold ${
                  scrolled ? 'text-navy-600' : 'text-white/80'
                } ${activeDropdown === 'expertises' ? (scrolled ? 'bg-gray-50' : 'bg-white/8') : ''}`}
              >
                Nos expertises
                <ChevronDown
                  size={13}
                  className={`transition-transform duration-200 ${activeDropdown === 'expertises' ? 'rotate-180' : ''}`}
                />
              </a>

              <AnimatePresence>
                {activeDropdown === 'expertises' && (
                  <motion.div
                    className="absolute top-full left-0 mt-2 w-72 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden"
                    variants={dropdownVariants}
                    initial="hidden"
                    animate="show"
                    exit="exit"
                    onMouseEnter={() => openDropdown('expertises')}
                    onMouseLeave={scheduleClose}
                  >
                    <div className="p-2">
                      <div className="px-3 py-2 mb-1">
                        <span className="text-gold text-[10px] font-semibold tracking-[0.18em] uppercase">
                          Expertises
                        </span>
                      </div>
                      <motion.div variants={itemVariants} initial="hidden" animate="show">
                        {expertises.map((exp) => {
                          const Icon = exp.icon;
                          return (
                            <motion.div key={exp.slug} variants={rowVariants}>
                              <Link
                                to={`/expertises/${exp.slug}`}
                                className="group flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-[#F5F6FA] transition-colors duration-150"
                              >
                                <div className="w-8 h-8 rounded-lg bg-navy-600/6 flex items-center justify-center shrink-0 group-hover:bg-navy-600 transition-colors duration-200">
                                  <Icon size={15} className="text-navy-600 group-hover:text-gold transition-colors duration-200" />
                                </div>
                                <div className="flex-1 min-w-0">
                                  <div className="text-navy-600 font-semibold text-sm leading-tight">{exp.title}</div>
                                  <div className="text-gray-400 text-xs mt-0.5 truncate">{exp.tagline}</div>
                                </div>
                                <ArrowRight size={13} className="text-gray-300 group-hover:text-gold shrink-0 transition-colors" />
                              </Link>
                            </motion.div>
                          );
                        })}
                      </motion.div>
                      <div className="mt-2 pt-2 border-t border-gray-100 px-3 pb-1">
                        <a
                          href="/#expertises"
                          className="text-xs text-gold font-semibold hover:text-navy-600 transition-colors"
                        >
                          Voir toutes nos expertises →
                        </a>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Recrutement */}
            <div
              className="relative"
              onMouseEnter={() => openDropdown('recrutement')}
              onMouseLeave={scheduleClose}
            >
              <Link
                to="/recrutement"
                className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 hover:text-gold ${
                  scrolled ? 'text-navy-600' : 'text-white/80'
                } ${activeDropdown === 'recrutement' ? (scrolled ? 'bg-gray-50' : 'bg-white/8') : ''}`}
              >
                Recrutement
                <ChevronDown
                  size={13}
                  className={`transition-transform duration-200 ${activeDropdown === 'recrutement' ? 'rotate-180' : ''}`}
                />
              </Link>

              <AnimatePresence>
                {activeDropdown === 'recrutement' && (
                  <motion.div
                    className="absolute top-full left-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden"
                    variants={dropdownVariants}
                    initial="hidden"
                    animate="show"
                    exit="exit"
                    onMouseEnter={() => openDropdown('recrutement')}
                    onMouseLeave={scheduleClose}
                  >
                    <div className="p-2">
                      <div className="px-3 py-2 mb-1">
                        <span className="text-gold text-[10px] font-semibold tracking-[0.18em] uppercase">
                          Recrutement
                        </span>
                      </div>
                      <motion.div variants={itemVariants} initial="hidden" animate="show">
                        {recrutementLinks.map((link) => (
                          <motion.div key={link.label} variants={rowVariants}>
                            <Link
                              to={link.to}
                              className="group flex flex-col px-3 py-2.5 rounded-xl hover:bg-[#F5F6FA] transition-colors duration-150"
                            >
                              <span className="text-navy-600 font-semibold text-sm group-hover:text-gold transition-colors">{link.label}</span>
                              <span className="text-gray-400 text-xs mt-0.5">{link.desc}</span>
                            </Link>
                          </motion.div>
                        ))}
                      </motion.div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Simple links */}
            {[
              { label: 'Publications', href: '/#publications' },
              { label: 'Contact', href: '/#contact' },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 hover:text-gold ${
                  scrolled ? 'text-navy-600' : 'text-white/80'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-2">
            <Link
              to="/portal"
              className={`inline-flex items-center px-4 py-2.5 rounded-lg text-sm font-semibold border transition-colors duration-200 ${
                scrolled ? 'border-navy-600/20 text-navy-600 hover:bg-navy-600 hover:text-white hover:border-navy-600' : 'border-white/25 text-white hover:bg-white/10'
              }`}
            >
              Espace client
            </Link>
            <a
              href="/#contact"
              className="inline-flex items-center px-5 py-2.5 rounded-lg bg-gold text-navy-600 text-sm font-bold hover:bg-gold-400 transition-colors duration-200"
            >
              Nous contacter
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            className={`md:hidden p-2 rounded-lg transition-colors ${
              scrolled ? 'text-navy-600' : 'text-white'
            }`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="md:hidden bg-white border-t border-gray-100 shadow-lg"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: EASE_EXPO }}
          >
            <div className="px-6 py-5 flex flex-col gap-1">

              {/* Expertises group */}
              <button
                className="flex items-center justify-between w-full py-2.5 text-navy-600 font-medium text-left"
                onClick={() => setMobileExpanded(mobileExpanded === 'expertises' ? null : 'expertises')}
              >
                Nos expertises
                <ChevronDown
                  size={15}
                  className={`text-gray-400 transition-transform duration-200 ${mobileExpanded === 'expertises' ? 'rotate-180' : ''}`}
                />
              </button>
              <AnimatePresence>
                {mobileExpanded === 'expertises' && (
                  <motion.div
                    className="pl-4 mb-1 flex flex-col gap-0.5 overflow-hidden"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2, ease: 'easeOut' }}
                  >
                    {expertises.map((exp) => (
                      <Link
                        key={exp.slug}
                        to={`/expertises/${exp.slug}`}
                        className="flex items-center gap-2 py-2 text-gray-500 hover:text-gold text-sm transition-colors"
                        onClick={() => setMenuOpen(false)}
                      >
                        <ArrowRight size={12} className="text-gold/60 shrink-0" />
                        {exp.title}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Recrutement group */}
              <button
                className="flex items-center justify-between w-full py-2.5 text-navy-600 font-medium text-left"
                onClick={() => setMobileExpanded(mobileExpanded === 'recrutement' ? null : 'recrutement')}
              >
                Recrutement
                <ChevronDown
                  size={15}
                  className={`text-gray-400 transition-transform duration-200 ${mobileExpanded === 'recrutement' ? 'rotate-180' : ''}`}
                />
              </button>
              <AnimatePresence>
                {mobileExpanded === 'recrutement' && (
                  <motion.div
                    className="pl-4 mb-1 flex flex-col gap-0.5 overflow-hidden"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2, ease: 'easeOut' }}
                  >
                    {recrutementLinks.map((link) => (
                      <Link
                        key={link.label}
                        to={link.to}
                        className="flex items-center gap-2 py-2 text-gray-500 hover:text-gold text-sm transition-colors"
                        onClick={() => setMenuOpen(false)}
                      >
                        <ArrowRight size={12} className="text-gold/60 shrink-0" />
                        {link.label}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Simple links */}
              {[
                { label: 'Publications', href: '/#publications' },
                { label: 'Contact', href: '/#contact' },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="py-2.5 text-navy-600 font-medium hover:text-gold transition-colors"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}

              <Link
                to="/portal"
                className="mt-1 inline-flex items-center justify-center px-5 py-3 rounded-lg border border-navy-600/20 text-navy-600 text-sm font-semibold hover:bg-navy-600 hover:text-white transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                Espace client
              </Link>
              <a
                href="/#contact"
                className="inline-flex items-center justify-center px-5 py-3 rounded-lg bg-gold text-navy-600 text-sm font-bold hover:bg-gold-400 transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                Nous contacter
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
