import { MapPin, Users, Globe, Award } from 'lucide-react';

const highlights = [
  { icon: Users, label: 'Équipe pluridisciplinaire', value: 'Experts certifiés' },
  { icon: Globe, label: 'Présence internationale', value: 'France & MEA' },
  { icon: MapPin, label: 'Siège social', value: 'Champs-Élysées, Paris' },
  { icon: Award, label: 'Excellence reconnue', value: 'Top secteur financier' },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left — Visual */}
          <div className="relative order-2 lg:order-1">
            {/* Main card */}
            <div className="relative rounded-3xl overflow-hidden bg-navy-600 aspect-[4/3] flex items-end p-8">
              {/* Background geometry */}
              <div className="absolute inset-0">
                <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-navy-500 opacity-40 -translate-y-1/3 translate-x-1/4" />
                <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-navy-800 opacity-60 translate-y-1/3 -translate-x-1/4" />
                {/* Grid lines */}
                <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <pattern id="grid" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#grid)" />
                </svg>
              </div>

              {/* Content overlay */}
              <div className="relative z-10">
                <div className="text-gold text-5xl font-extrabold leading-none mb-2">2009</div>
                <div className="text-white/80 text-sm">Fondé à Paris</div>
              </div>

              {/* Floating badge */}
              <div className="absolute top-8 right-8 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-4 text-center">
                <div className="text-2xl font-extrabold text-gold">MEA</div>
                <div className="text-white/70 text-xs mt-0.5">Expansion</div>
              </div>
            </div>

            {/* Stat cards floating below */}
            <div className="grid grid-cols-2 gap-4 mt-4">
              {highlights.slice(0, 2).map(({ icon: Icon, label, value }) => (
                <div
                  key={label}
                  className="bg-[#F5F6FA] rounded-2xl p-5 flex items-center gap-3 border border-gray-100"
                >
                  <div className="w-10 h-10 rounded-xl bg-navy-600/8 flex items-center justify-center shrink-0">
                    <Icon size={18} className="text-navy-600" />
                  </div>
                  <div>
                    <div className="text-navy-600 font-bold text-sm">{value}</div>
                    <div className="text-gray-500 text-xs">{label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Text */}
          <div className="order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-navy-600/8 border border-navy-600/15 mb-6">
              <div className="w-1.5 h-1.5 rounded-full bg-gold" />
              <span className="text-navy-600 text-xs font-semibold tracking-widest uppercase">
                À propos
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-extrabold text-navy-600 mb-6 tracking-tight leading-tight">
              Une expertise reconnue
              <br />
              <span className="text-gold">dans la finance</span>
            </h2>

            <p className="text-gray-500 text-lg leading-relaxed mb-6">
              Wise Associates est un cabinet de conseil en management spécialisé dans les services
              financiers. Fondé à Paris, nous accompagnons les banques, assurances et institutions
              financières dans leurs transformations les plus complexes.
            </p>

            <p className="text-gray-500 text-base leading-relaxed mb-8">
              Implantés au cœur des Champs-Élysées, nous intervenons en France et en Afrique du
              Nord et Moyen-Orient (MEA), avec une approche sur mesure alliant expertise sectorielle
              et proximité client.
            </p>

            {/* Feature list */}
            <div className="space-y-3 mb-10">
              {[
                'Expertise pointue en Risk & Finance, Compliance et Data',
                'Équipes séniors avec une forte culture financière',
                'Présence France & Middle East Africa',
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-gold/20 flex items-center justify-center shrink-0 mt-0.5">
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                      <path
                        d="M2 5l2.5 2.5L8 3"
                        stroke="#D4A843"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <span className="text-gray-600 text-sm leading-relaxed">{item}</span>
                </div>
              ))}
            </div>

            <div className="flex gap-4">
              {highlights.slice(2, 4).map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center gap-2.5 text-sm">
                  <Icon size={16} className="text-gold" />
                  <div>
                    <span className="font-semibold text-navy-600">{value}</span>
                    <span className="text-gray-400 ml-1">— {label}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
