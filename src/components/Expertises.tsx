import { Link } from 'react-router-dom';
import { expertises } from '../data/expertises';

export default function Expertises() {
  return (
    <section id="expertises" className="py-24 bg-[#F5F6FA]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-navy-600/8 border border-navy-600/15 mb-5">
            <div className="w-1.5 h-1.5 rounded-full bg-gold" />
            <span className="text-navy-600 text-xs font-semibold tracking-widest uppercase">
              Nos expertises
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-navy-600 mb-4 tracking-tight">
            Une couverture complète
            <br />
            <span className="text-gold">de vos enjeux</span>
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto leading-relaxed">
            Nos équipes accompagnent les institutions financières sur l'ensemble de leurs
            transformations stratégiques et réglementaires.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {expertises.map((service, i) => {
            const Icon = service.icon;
            return (
              <Link
                key={service.slug}
                to={`/expertises/${service.slug}`}
                className="group bg-white rounded-2xl p-7 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100 flex flex-col"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                {/* Icon */}
                <div className="w-12 h-12 rounded-xl bg-navy-600/8 flex items-center justify-center mb-5 group-hover:bg-navy-600 transition-colors duration-300">
                  <Icon
                    size={22}
                    className="text-navy-600 group-hover:text-gold transition-colors duration-300"
                  />
                </div>

                {/* Content */}
                <h3 className="text-lg font-bold text-navy-600 mb-3">{service.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed flex-1">{service.description}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mt-5">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-full bg-[#F5F6FA] text-navy-600 text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Hover arrow */}
                <div className="mt-5 pt-4 border-t border-gray-100">
                  <span className="text-gold text-sm font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                    En savoir plus
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path
                        d="M2 7h10M8 3l4 4-4 4"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
