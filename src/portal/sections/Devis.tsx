import { useEffect, useState } from 'react';
import { CheckCircle, ArrowRight, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import { usePortal } from '../PortalContext';

function Skeleton({ className }: { className?: string }) {
  return <div className={`animate-pulse bg-gray-200 rounded-lg ${className ?? ''}`} />;
}

const domains = ['Risk & Finance', 'Compliance', 'Data Management', 'Digital Transformation'];
const durations = [
  { label: '1 mois', days: 20 },
  { label: '3 mois', days: 65 },
  { label: '6 mois', days: 130 },
  { label: '12 mois', days: 260 },
];
const seniorityLabels = ['Junior', 'Confirmé', 'Senior', 'Expert'];
const seniorityRates = [800, 1100, 1400, 1800];
const domainFactors: Record<string, number> = {
  'Risk & Finance': 1.2,
  'Compliance': 1.1,
  'Data Management': 1.0,
  'Digital Transformation': 1.15,
};

export default function Devis() {
  const { addToast } = usePortal();
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<'simulateur' | 'comparer' | 'souscrire'>('simulateur');

  // Simulateur
  const [simDomain, setSimDomain] = useState(domains[0]);
  const [simDuration, setSimDuration] = useState(0);
  const [simSeniority, setSimSeniority] = useState(2);

  const calcResult = (domain: string, duration: number, seniority: number) => {
    const rate = seniorityRates[seniority];
    const days = durations[duration].days;
    const factor = domainFactors[domain] ?? 1;
    const base = rate * days * factor;
    return { min: Math.round(base * 0.9), max: Math.round(base * 1.1) };
  };

  const [simResult, setSimResult] = useState(() => calcResult(domains[0], 0, 2));

  // Souscrire multi-step
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [s1, setS1] = useState({ domain: '', duration: '', budget: '', description: '' });
  const [s2, setS2] = useState({ societe: '', siret: '', contact: '', email: '' });
  const [s1errors, setS1errors] = useState<Record<string, string>>({});
  const [s2errors, setS2errors] = useState<Record<string, string>>({});

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 300);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    setSimResult(calcResult(simDomain, simDuration, simSeniority));
  }, [simDomain, simDuration, simSeniority]);

  const validateS1 = () => {
    const e: Record<string, string> = {};
    if (!s1.domain) e.domain = 'Requis';
    if (!s1.duration) e.duration = 'Requis';
    if (!s1.description.trim()) e.description = 'Requis';
    return e;
  };

  const validateS2 = () => {
    const e: Record<string, string> = {};
    if (!s2.societe.trim()) e.societe = 'Requis';
    if (!s2.siret.trim()) e.siret = 'Requis';
    if (!s2.contact.trim()) e.contact = 'Requis';
    if (!s2.email.trim()) e.email = 'Requis';
    return e;
  };

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="flex gap-2 mb-6"><Skeleton className="h-9 w-28" /><Skeleton className="h-9 w-24" /><Skeleton className="h-9 w-28" /></div>
        <Skeleton className="h-64" />
      </div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}>
      <div className="flex flex-wrap gap-2 mb-6">
        {[{ key: 'simulateur', label: 'Simulateur' }, { key: 'comparer', label: 'Comparer' }, { key: 'souscrire', label: 'Souscrire' }].map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setTab(key as typeof tab)}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${tab === key ? 'bg-navy-600 text-white' : 'bg-white border border-gray-200 text-navy-600 hover:bg-gray-50'}`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* SIMULATEUR */}
      {tab === 'simulateur' && (
        <div className="max-w-lg">
          <div className="bg-white rounded-2xl border border-gray-100 p-7 space-y-5">
            <h3 className="text-navy-600 font-bold text-lg">Estimez votre budget</h3>
            <div>
              <label className="block text-navy-600 text-xs font-semibold mb-1.5 tracking-wide uppercase">Domaine d'expertise</label>
              <select value={simDomain} onChange={(e) => setSimDomain(e.target.value)} className="w-full px-4 py-3 rounded-lg border border-gray-200 text-navy-600 text-sm focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/15 transition-all bg-white">
                {domains.map((d) => <option key={d}>{d}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-navy-600 text-xs font-semibold mb-1.5 tracking-wide uppercase">Durée estimée</label>
              <div className="grid grid-cols-4 gap-2">
                {durations.map((d, i) => (
                  <button
                    key={d.label}
                    onClick={() => setSimDuration(i)}
                    className={`py-2.5 rounded-lg text-sm font-semibold border transition-all ${simDuration === i ? 'bg-navy-600 text-white border-navy-600' : 'bg-white text-navy-600 border-gray-200 hover:border-navy-600/30'}`}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-navy-600 text-xs font-semibold mb-2 tracking-wide uppercase">
                Niveau de séniorité — <span className="text-gold">{seniorityLabels[simSeniority]}</span>
              </label>
              <input
                type="range"
                min={0}
                max={3}
                step={1}
                value={simSeniority}
                onChange={(e) => setSimSeniority(Number(e.target.value))}
                className="w-full accent-gold"
              />
              <div className="flex justify-between text-[10px] text-gray-400 mt-1">
                {seniorityLabels.map((l) => <span key={l}>{l}</span>)}
              </div>
            </div>
          </div>

          <motion.div
              className="mt-4 bg-navy-600 rounded-2xl p-6 text-center"
              initial={{ opacity: 0, y: 12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="text-white/60 text-xs font-semibold uppercase tracking-widest mb-2">Budget estimé</div>
              <div className="text-gold font-extrabold text-3xl mb-1">
                {simResult.min.toLocaleString('fr-FR')} € — {simResult.max.toLocaleString('fr-FR')} €
              </div>
              <div className="text-white/40 text-xs">HT · {seniorityLabels[simSeniority]} · {durations[simDuration].label} · {simDomain}</div>
              <button onClick={() => setTab('souscrire')} className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-gold/15 border border-gold/30 text-gold font-semibold text-sm hover:bg-gold hover:text-navy-600 transition-colors">
                Faire une demande <ArrowRight size={14} />
              </button>
            </motion.div>
        </div>
      )}

      {/* COMPARER */}
      {tab === 'comparer' && (
        <div className="overflow-x-auto">
          <table className="w-full bg-white rounded-2xl border border-gray-100 overflow-hidden text-sm">
            <thead>
              <tr>
                <th className="px-6 py-4 text-left text-gray-400 text-xs font-semibold uppercase tracking-wide bg-[#F5F6FA] w-40">Critère</th>
                {[
                  { name: 'Essentiel', highlight: false },
                  { name: 'Stratégique', highlight: true },
                  { name: 'Premium', highlight: false },
                ].map(({ name, highlight }) => (
                  <th key={name} className={`px-6 py-4 text-center font-bold ${highlight ? 'bg-navy-600 text-white' : 'bg-[#F5F6FA] text-navy-600'}`}>
                    {name}
                    {highlight && <div className="text-gold text-[10px] font-normal mt-0.5">Recommandé</div>}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {[
                { label: 'Profil', values: ['Junior', 'Confirmé', 'Senior'] },
                { label: 'Réunions / mois', values: ['2', '4', 'Illimité'] },
                { label: 'Reporting', values: ['Mensuel', 'Bi-mensuel', 'Hebdo'] },
                { label: 'Support', values: ['Email', 'Email + Tél.', 'Dédié'] },
                { label: 'Tarif indicatif', values: ['Sur devis', 'Sur devis', 'Sur devis'] },
              ].map(({ label, values }) => (
                <tr key={label} className="hover:bg-[#F5F6FA] transition-colors">
                  <td className="px-6 py-4 text-gray-500 font-medium">{label}</td>
                  {values.map((val, i) => (
                    <td key={i} className={`px-6 py-4 text-center font-semibold ${i === 1 ? 'bg-navy-600/5 text-navy-600' : 'text-navy-600'}`}>
                      {val}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td className="px-6 py-4 bg-[#F5F6FA]" />
                {['Essentiel', 'Stratégique', 'Premium'].map((name, i) => (
                  <td key={name} className={`px-6 py-4 text-center ${i === 1 ? 'bg-navy-600' : 'bg-[#F5F6FA]'}`}>
                    <button
                      onClick={() => { setTab('souscrire'); }}
                      className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors ${i === 1 ? 'bg-gold text-navy-600 hover:bg-gold-400' : 'bg-white border border-gray-200 text-navy-600 hover:border-navy-600'}`}
                    >
                      Choisir
                    </button>
                  </td>
                ))}
              </tr>
            </tfoot>
          </table>
        </div>
      )}

      {/* SOUSCRIRE */}
      {tab === 'souscrire' && (
        <div className="max-w-2xl">
          {submitted ? (
            <motion.div
              className="bg-white rounded-2xl border border-gray-100 p-12 text-center"
              initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center mx-auto mb-5">
                <CheckCircle size={32} className="text-emerald-500" />
              </div>
              <h3 className="text-navy-600 font-extrabold text-2xl mb-2">Demande envoyée</h3>
              <p className="text-gray-500 text-base max-w-sm mx-auto mb-8">Votre demande de mission a été transmise à notre équipe. Vous recevrez une proposition sous 48 heures ouvrées.</p>
              <button
                onClick={() => { setSubmitted(false); setStep(1); setS1({ domain: '', duration: '', budget: '', description: '' }); setS2({ societe: '', siret: '', contact: '', email: '' }); }}
                className="px-6 py-3 rounded-lg bg-navy-600 text-white font-semibold text-sm hover:bg-navy-700 transition-colors"
              >
                Nouvelle demande
              </button>
            </motion.div>
          ) : (
            <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
              {/* Progress bar */}
              <div className="px-7 py-5 border-b border-gray-100">
                <div className="flex items-center gap-3">
                  {[1, 2, 3].map((s) => (
                    <div key={s} className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${step >= s ? 'bg-navy-600 text-white' : 'bg-gray-100 text-gray-400'}`}>{s}</div>
                      {s < 3 && <div className={`flex-1 h-0.5 w-16 transition-colors ${step > s ? 'bg-navy-600' : 'bg-gray-100'}`} />}
                    </div>
                  ))}
                </div>
                <div className="flex gap-8 mt-2 text-xs text-gray-400">
                  <span className={step === 1 ? 'text-navy-600 font-semibold' : ''}>Votre besoin</span>
                  <span className={`ml-8 ${step === 2 ? 'text-navy-600 font-semibold' : ''}`}>Coordonnées</span>
                  <span className={`ml-8 ${step === 3 ? 'text-navy-600 font-semibold' : ''}`}>Récapitulatif</span>
                </div>
              </div>

              <div className="px-7 py-6">
                {step === 1 && (
                  <div className="space-y-4">
                    <h3 className="text-navy-600 font-bold text-lg mb-5">Décrivez votre besoin</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-navy-600 text-xs font-semibold mb-1.5 tracking-wide uppercase">Domaine *</label>
                        <select value={s1.domain} onChange={(e) => { setS1({ ...s1, domain: e.target.value }); setS1errors({ ...s1errors, domain: '' }); }} className={`w-full px-4 py-3 rounded-lg border text-navy-600 text-sm focus:outline-none focus:ring-2 transition-all bg-white ${s1errors.domain ? 'border-red-400 focus:ring-red-200' : 'border-gray-200 focus:border-gold focus:ring-gold/15'}`}>
                          <option value="">Sélectionner...</option>
                          {domains.map((d) => <option key={d}>{d}</option>)}
                        </select>
                        {s1errors.domain && <p className="text-red-500 text-xs mt-1">{s1errors.domain}</p>}
                      </div>
                      <div>
                        <label className="block text-navy-600 text-xs font-semibold mb-1.5 tracking-wide uppercase">Durée estimée *</label>
                        <select value={s1.duration} onChange={(e) => { setS1({ ...s1, duration: e.target.value }); setS1errors({ ...s1errors, duration: '' }); }} className={`w-full px-4 py-3 rounded-lg border text-navy-600 text-sm focus:outline-none focus:ring-2 transition-all bg-white ${s1errors.duration ? 'border-red-400 focus:ring-red-200' : 'border-gray-200 focus:border-gold focus:ring-gold/15'}`}>
                          <option value="">Sélectionner...</option>
                          {durations.map((d) => <option key={d.label}>{d.label}</option>)}
                        </select>
                        {s1errors.duration && <p className="text-red-500 text-xs mt-1">{s1errors.duration}</p>}
                      </div>
                    </div>
                    <div>
                      <label className="block text-navy-600 text-xs font-semibold mb-1.5 tracking-wide uppercase">Budget indicatif (€)</label>
                      <input type="number" placeholder="Ex : 150000" value={s1.budget} onChange={(e) => setS1({ ...s1, budget: e.target.value })} className="w-full px-4 py-3 rounded-lg border border-gray-200 text-navy-600 text-sm focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/15 transition-all" />
                    </div>
                    <div>
                      <label className="block text-navy-600 text-xs font-semibold mb-1.5 tracking-wide uppercase">Description du besoin *</label>
                      <textarea rows={4} value={s1.description} onChange={(e) => { setS1({ ...s1, description: e.target.value }); setS1errors({ ...s1errors, description: '' }); }} placeholder="Décrivez votre projet, vos enjeux et vos attentes..." className={`w-full px-4 py-3 rounded-lg border text-navy-600 text-sm focus:outline-none focus:ring-2 transition-all resize-none ${s1errors.description ? 'border-red-400 focus:ring-red-200' : 'border-gray-200 focus:border-gold focus:ring-gold/15'}`} />
                      {s1errors.description && <p className="text-red-500 text-xs mt-1">{s1errors.description}</p>}
                    </div>
                    <button onClick={() => { const e = validateS1(); if (Object.keys(e).length) { setS1errors(e); return; } setStep(2); }} className="w-full py-3.5 rounded-lg bg-navy-600 text-white font-bold text-sm hover:bg-navy-700 transition-colors flex items-center justify-center gap-2">
                      Continuer <ArrowRight size={15} />
                    </button>
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-4">
                    <h3 className="text-navy-600 font-bold text-lg mb-5">Vos coordonnées</h3>
                    <div className="grid grid-cols-2 gap-4">
                      {[
                        { key: 'societe', label: 'Société *', placeholder: 'Banque Centrale du Maroc' },
                        { key: 'siret', label: 'SIRET *', placeholder: 'XXX XXX XXX XXXXX' },
                        { key: 'contact', label: 'Contact principal *', placeholder: 'Jean Dupont' },
                        { key: 'email', label: 'Email *', placeholder: 'contact@societe.fr' },
                      ].map(({ key, label, placeholder }) => (
                        <div key={key}>
                          <label className="block text-navy-600 text-xs font-semibold mb-1.5 tracking-wide uppercase">{label}</label>
                          <input type="text" placeholder={placeholder} value={s2[key as keyof typeof s2]} onChange={(e) => { setS2({ ...s2, [key]: e.target.value }); setS2errors({ ...s2errors, [key]: '' }); }} className={`w-full px-4 py-3 rounded-lg border text-navy-600 text-sm focus:outline-none focus:ring-2 transition-all ${s2errors[key] ? 'border-red-400 focus:ring-red-200' : 'border-gray-200 focus:border-gold focus:ring-gold/15'}`} />
                          {s2errors[key] && <p className="text-red-500 text-xs mt-1">{s2errors[key]}</p>}
                        </div>
                      ))}
                    </div>
                    <div className="flex gap-3 pt-2">
                      <button onClick={() => setStep(1)} className="flex-1 py-3.5 rounded-lg border border-gray-200 text-navy-600 font-semibold text-sm hover:bg-gray-50 transition-colors flex items-center justify-center gap-2">
                        <ArrowLeft size={14} /> Retour
                      </button>
                      <button onClick={() => { const e = validateS2(); if (Object.keys(e).length) { setS2errors(e); return; } setStep(3); }} className="flex-1 py-3.5 rounded-lg bg-navy-600 text-white font-bold text-sm hover:bg-navy-700 transition-colors flex items-center justify-center gap-2">
                        Continuer <ArrowRight size={14} />
                      </button>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-5">
                    <h3 className="text-navy-600 font-bold text-lg mb-5">Récapitulatif de votre demande</h3>
                    <div className="grid grid-cols-2 gap-3">
                      {[
                        { label: 'Domaine', value: s1.domain },
                        { label: 'Durée', value: s1.duration },
                        { label: 'Budget indicatif', value: s1.budget ? `${Number(s1.budget).toLocaleString('fr-FR')} €` : 'Non renseigné' },
                        { label: 'Société', value: s2.societe },
                        { label: 'SIRET', value: s2.siret },
                        { label: 'Contact', value: s2.contact },
                        { label: 'Email', value: s2.email },
                      ].map(({ label, value }) => (
                        <div key={label} className="bg-[#F5F6FA] rounded-xl p-4">
                          <div className="text-gray-400 text-xs font-semibold uppercase tracking-wide mb-1">{label}</div>
                          <div className="text-navy-600 font-semibold text-sm">{value || '—'}</div>
                        </div>
                      ))}
                    </div>
                    <div className="bg-[#F5F6FA] rounded-xl p-4">
                      <div className="text-gray-400 text-xs font-semibold uppercase tracking-wide mb-1">Description</div>
                      <div className="text-navy-600 text-sm leading-relaxed">{s1.description}</div>
                    </div>
                    <div className="flex gap-3 pt-2">
                      <button onClick={() => setStep(2)} className="flex-1 py-3.5 rounded-lg border border-gray-200 text-navy-600 font-semibold text-sm hover:bg-gray-50 transition-colors flex items-center justify-center gap-2">
                        <ArrowLeft size={14} /> Retour
                      </button>
                      <button
                        onClick={() => { setSubmitted(true); addToast('Demande de mission envoyée avec succès'); }}
                        className="flex-1 py-3.5 rounded-lg bg-gold text-navy-600 font-bold text-sm hover:bg-gold-400 transition-colors"
                      >
                        Envoyer la demande
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </motion.div>
  );
}
