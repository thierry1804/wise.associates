import { Briefcase, Send, Star, TrendingUp, Users } from 'lucide-react';

const perks = [
  { icon: TrendingUp, text: 'Projets à forte valeur ajoutée' },
  { icon: Users, text: 'Équipes expertes et soudées' },
  { icon: Star, text: "Culture d'excellence" },
];

export default function Recrutement() {
  return (
    <section id="recrutement" className="py-24 bg-navy-600 relative overflow-hidden">
      {/* Background shapes */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-navy-500 opacity-40" />
        <div className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full bg-navy-800 opacity-50" />
        <svg className="absolute inset-0 w-full h-full opacity-5" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="dots-recruit" x="0" y="0" width="30" height="30" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.5" fill="white" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dots-recruit)" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Left text */}
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold/40 bg-gold/10 mb-6">
              <div className="w-1.5 h-1.5 rounded-full bg-gold" />
              <span className="text-gold text-xs font-semibold tracking-widest uppercase">
                Recrutement
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4 leading-tight">
              Rejoignez
              <br />
              <span className="text-gold">Wise Associates</span>
            </h2>

            <p className="text-white/70 text-lg leading-relaxed mb-8">
              Évoluez dans un environnement dynamique et stimulant, aux côtés d'experts reconnus,
              sur des missions à fort impact dans le secteur financier.
            </p>

            {/* Perks */}
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              {perks.map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2.5 text-white/80 text-sm">
                  <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                    <Icon size={15} className="text-gold" />
                  </div>
                  {text}
                </div>
              ))}
            </div>

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#recrutement"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-gold text-navy-600 font-bold text-sm hover:bg-gold-400 transition-all duration-200 hover:shadow-xl hover:-translate-y-0.5 group"
              >
                <Briefcase size={16} />
                Parcourir les offres
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full border-2 border-white/30 text-white font-bold text-sm hover:border-white hover:bg-white/10 transition-all duration-200 group"
              >
                <Send size={16} />
                Candidature spontanée
              </a>
            </div>
          </div>

          {/* Right — visual card */}
          <div className="w-full max-w-sm shrink-0">
            <div className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-3xl p-8">
              <div className="text-center mb-6">
                <div className="w-16 h-16 rounded-2xl bg-gold/20 flex items-center justify-center mx-auto mb-4">
                  <Briefcase size={28} className="text-gold" />
                </div>
                <div className="text-white font-bold text-xl mb-1">Offres ouvertes</div>
                <div className="text-white/60 text-sm">Rejoignez nos équipes Paris & MEA</div>
              </div>

              <div className="space-y-3">
                {[
                  { role: 'Consultant Risk & Finance', level: 'Senior', location: 'Paris' },
                  { role: 'Chef de Projet Compliance', level: 'Manager', location: 'Paris' },
                  { role: 'Data Analyst', level: 'Junior', location: 'Casablanca' },
                ].map((offer) => (
                  <div
                    key={offer.role}
                    className="bg-white/10 rounded-xl px-4 py-3 flex items-center justify-between group hover:bg-white/20 transition-colors cursor-pointer"
                  >
                    <div>
                      <div className="text-white text-sm font-semibold">{offer.role}</div>
                      <div className="text-white/50 text-xs mt-0.5">
                        {offer.level} · {offer.location}
                      </div>
                    </div>
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      className="text-gold group-hover:translate-x-1 transition-transform"
                    >
                      <path
                        d="M3 8h10M9 4l4 4-4 4"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
