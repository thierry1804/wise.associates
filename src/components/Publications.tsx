import { ArrowRight, BookOpen, Calendar } from 'lucide-react';

const publications = [
  {
    category: 'Risque de Marché',
    date: 'Décembre 2021',
    title: 'CRR2 – Focus Risque de Contrepartie SA-SSR',
    excerpt:
      "Analyse approfondie des nouvelles exigences CRR2 relatives au calcul du risque de contrepartie selon l'approche standard SA-SSR.",
  },
  {
    category: 'Risque de Liquidité',
    date: 'Novembre 2021',
    title: 'Risque de Liquidité – NSFR 2021',
    excerpt:
      'Décryptage du Net Stable Funding Ratio et des implications pratiques pour les institutions financières européennes.',
  },
  {
    category: 'Finance Durable',
    date: 'Octobre 2021',
    title: 'La mobilisation de la recherche économique contre le changement climatique',
    excerpt:
      'Comment la recherche économique se mobilise pour quantifier et atténuer les risques financiers liés au changement climatique.',
  },
];

const categoryColors: Record<string, string> = {
  'Risque de Marché': 'bg-blue-50 text-blue-700',
  'Risque de Liquidité': 'bg-amber-50 text-amber-700',
  'Finance Durable': 'bg-green-50 text-green-700',
};

export default function Publications() {
  return (
    <section id="publications" className="py-24 bg-[#F5F6FA]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-navy-600/8 border border-navy-600/15 mb-5">
              <div className="w-1.5 h-1.5 rounded-full bg-gold" />
              <span className="text-navy-600 text-xs font-semibold tracking-widest uppercase">
                Publications
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-navy-600 tracking-tight">
              Nos dernières
              <br />
              <span className="text-gold">publications</span>
            </h2>
          </div>
          <a
            href="#publications"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border-2 border-navy-600 text-navy-600 font-semibold text-sm hover:bg-navy-600 hover:text-white transition-all duration-200 group shrink-0"
          >
            Voir toutes nos publications
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {publications.map((pub) => (
            <a
              key={pub.title}
              href="#publications"
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100 flex flex-col"
            >
              {/* Top color strip */}
              <div className="h-1.5 bg-gradient-to-r from-navy-600 to-gold" />

              <div className="p-7 flex flex-col flex-1">
                {/* Meta */}
                <div className="flex items-center justify-between mb-5">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${categoryColors[pub.category] ?? 'bg-gray-100 text-gray-600'}`}
                  >
                    {pub.category}
                  </span>
                  <div className="flex items-center gap-1.5 text-gray-400 text-xs">
                    <Calendar size={12} />
                    {pub.date}
                  </div>
                </div>

                {/* Icon */}
                <div className="w-10 h-10 rounded-xl bg-[#F5F6FA] flex items-center justify-center mb-4">
                  <BookOpen size={18} className="text-navy-600" />
                </div>

                {/* Content */}
                <h3 className="text-navy-600 font-bold text-lg leading-snug mb-3 group-hover:text-gold transition-colors">
                  {pub.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed flex-1">{pub.excerpt}</p>

                {/* Footer */}
                <div className="mt-6 pt-4 border-t border-gray-100 flex items-center gap-1.5 text-gold text-sm font-semibold group-hover:gap-3 transition-all">
                  Lire la publication
                  <ArrowRight size={14} />
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
