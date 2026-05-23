import { useEffect, useState } from 'react';
import { AlertTriangle, Clock, CheckCircle, ChevronRight, X, Paperclip } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { incidents, missions, type Incident } from '../../data/portalData';
import { usePortal } from '../PortalContext';

function Skeleton({ className }: { className?: string }) {
  return <div className={`animate-pulse bg-gray-200 rounded-lg ${className ?? ''}`} />;
}

const statusStyle: Record<string, string> = {
  'Ouvert': 'bg-red-50 text-red-700',
  "En cours d'analyse": 'bg-amber-50 text-amber-700',
  'Résolu': 'bg-emerald-50 text-emerald-700',
};

const urgencyStyle: Record<string, string> = {
  Low: 'bg-gray-100 text-gray-500',
  Medium: 'bg-amber-50 text-amber-700',
  High: 'bg-red-50 text-red-700',
};

const statusIcon: Record<string, React.ElementType> = {
  'Ouvert': AlertTriangle,
  "En cours d'analyse": Clock,
  'Résolu': CheckCircle,
};

export default function Incidents() {
  const { addToast } = usePortal();
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<'declarer' | 'dossiers'>('dossiers');
  const [selected, setSelected] = useState<Incident | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    mission: '',
    type: '',
    description: '',
    urgency: 'Medium' as 'Low' | 'Medium' | 'High',
    file: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 300);
    return () => clearTimeout(t);
  }, []);

  const activeMissions = missions.filter((m) => m.status === 'En cours');

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.mission) e.mission = 'Sélectionnez une mission';
    if (!form.type) e.type = "Sélectionnez un type d'incident";
    if (!form.description.trim()) e.description = 'La description est requise';
    return e;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setSubmitted(true);
    addToast('Incident déclaré avec succès. Notre équipe prend en charge votre dossier.');
  };

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="flex gap-2 mb-6"><Skeleton className="h-9 w-28" /><Skeleton className="h-9 w-36" /></div>
        {[1, 2].map((i) => <Skeleton key={i} className="h-20" />)}
      </div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}>
      <div className="flex gap-2 mb-6">
        {[{ key: 'declarer', label: 'Déclarer un incident' }, { key: 'dossiers', label: 'Mes dossiers' }].map(({ key, label }) => (
          <button
            key={key}
            onClick={() => { setTab(key as typeof tab); setSubmitted(false); }}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${tab === key ? 'bg-navy-600 text-white' : 'bg-white border border-gray-200 text-navy-600 hover:bg-gray-50'}`}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === 'declarer' && (
        <div className="max-w-xl">
          {submitted ? (
            <motion.div
              className="bg-white rounded-2xl border border-gray-100 p-10 text-center"
              initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="w-14 h-14 rounded-full bg-emerald-50 flex items-center justify-center mx-auto mb-5">
                <CheckCircle size={28} className="text-emerald-500" />
              </div>
              <h3 className="text-navy-600 font-bold text-xl mb-2">Incident déclaré</h3>
              <p className="text-gray-500 text-sm mb-6">Notre équipe analyse votre dossier et vous contactera dans les 24 heures ouvrées.</p>
              <button
                onClick={() => { setSubmitted(false); setForm({ mission: '', type: '', description: '', urgency: 'Medium', file: '' }); setTab('dossiers'); }}
                className="px-6 py-2.5 rounded-lg bg-navy-600 text-white font-semibold text-sm hover:bg-navy-700 transition-colors"
              >
                Voir mes dossiers
              </button>
            </motion.div>
          ) : (
            <div className="bg-white rounded-2xl border border-gray-100 p-7">
              <h3 className="text-navy-600 font-bold text-lg mb-6">Déclarer un incident</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-navy-600 text-xs font-semibold mb-1.5 tracking-wide uppercase">Mission concernée *</label>
                  <select
                    value={form.mission}
                    onChange={(e) => { setForm({ ...form, mission: e.target.value }); setErrors({ ...errors, mission: '' }); }}
                    className={`w-full px-4 py-3 rounded-lg border text-navy-600 text-sm focus:outline-none focus:ring-2 transition-all bg-white ${errors.mission ? 'border-red-400 focus:ring-red-200' : 'border-gray-200 focus:border-gold focus:ring-gold/15'}`}
                  >
                    <option value="">Sélectionner une mission...</option>
                    {activeMissions.map((m) => <option key={m.ref} value={m.ref}>{m.ref} — {m.title}</option>)}
                  </select>
                  {errors.mission && <p className="text-red-500 text-xs mt-1">{errors.mission}</p>}
                </div>
                <div>
                  <label className="block text-navy-600 text-xs font-semibold mb-1.5 tracking-wide uppercase">{"Type d'incident"} *</label>
                  <select
                    value={form.type}
                    onChange={(e) => { setForm({ ...form, type: e.target.value }); setErrors({ ...errors, type: '' }); }}
                    className={`w-full px-4 py-3 rounded-lg border text-navy-600 text-sm focus:outline-none focus:ring-2 transition-all bg-white ${errors.type ? 'border-red-400 focus:ring-red-200' : 'border-gray-200 focus:border-gold focus:ring-gold/15'}`}
                  >
                    <option value="">Sélectionner...</option>
                    {['Retard livrable', 'Problème qualité', 'Désaccord méthodologique', 'Autre'].map((t) => <option key={t}>{t}</option>)}
                  </select>
                  {errors.type && <p className="text-red-500 text-xs mt-1">{errors.type}</p>}
                </div>
                <div>
                  <label className="block text-navy-600 text-xs font-semibold mb-1.5 tracking-wide uppercase">Description *</label>
                  <textarea
                    rows={4}
                    value={form.description}
                    onChange={(e) => { setForm({ ...form, description: e.target.value }); setErrors({ ...errors, description: '' }); }}
                    placeholder="Décrivez l'incident en détail..."
                    className={`w-full px-4 py-3 rounded-lg border text-navy-600 text-sm focus:outline-none focus:ring-2 transition-all resize-none ${errors.description ? 'border-red-400 focus:ring-red-200' : 'border-gray-200 focus:border-gold focus:ring-gold/15'}`}
                  />
                  {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description}</p>}
                </div>
                <div>
                  <label className="block text-navy-600 text-xs font-semibold mb-1.5 tracking-wide uppercase">Pièces jointes</label>
                  <div className="flex items-center gap-2 px-4 py-3 rounded-lg border border-dashed border-gray-200 bg-[#F5F6FA] text-gray-400 text-sm cursor-pointer hover:border-gold/40 transition-colors">
                    <Paperclip size={14} />
                    <span>Cliquer pour joindre un fichier (simulation)</span>
                  </div>
                </div>
                <div>
                  <label className="block text-navy-600 text-xs font-semibold mb-2 tracking-wide uppercase">{"Niveau d'urgence"}</label>
                  <div className="flex gap-3">
                    {(['Low', 'Medium', 'High'] as const).map((u) => (
                      <label key={u} className={`flex items-center gap-2 px-4 py-2.5 rounded-lg border cursor-pointer transition-all text-sm font-semibold ${form.urgency === u ? 'border-navy-600 bg-navy-600/6 text-navy-600' : 'border-gray-200 text-gray-400 hover:border-gray-300'}`}>
                        <input type="radio" name="urgency" value={u} checked={form.urgency === u} onChange={() => setForm({ ...form, urgency: u })} className="sr-only" />
                        {u}
                      </label>
                    ))}
                  </div>
                </div>
                <button type="submit" className="w-full py-3.5 rounded-lg bg-navy-600 text-white font-bold text-sm hover:bg-navy-700 transition-colors mt-2">
                  Soumettre l'incident
                </button>
              </form>
            </div>
          )}
        </div>
      )}

      {tab === 'dossiers' && (
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-6">
          {/* Dossiers list */}
          <div className="space-y-3">
            {incidents.map((inc) => {
              const StatusIcon = statusIcon[inc.status] ?? AlertTriangle;
              return (
                <button
                  key={inc.ref}
                  onClick={() => setSelected(selected?.ref === inc.ref ? null : inc)}
                  className={`w-full bg-white rounded-xl border p-5 text-left transition-all duration-200 hover:shadow-sm ${selected?.ref === inc.ref ? 'border-navy-600/30 shadow-sm' : 'border-gray-100 hover:border-gray-200'}`}
                >
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-navy-600 font-mono text-xs font-bold">{inc.ref}</span>
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${urgencyStyle[inc.urgency]}`}>{inc.urgency}</span>
                      </div>
                      <div className="text-navy-600 font-semibold text-sm">{inc.type}</div>
                      <div className="text-gray-400 text-xs mt-0.5">{inc.mission} · {inc.date}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${statusStyle[inc.status] ?? ''}`}>{inc.status}</span>
                      <ChevronRight size={14} className={`text-gray-400 transition-transform ${selected?.ref === inc.ref ? 'rotate-90' : ''}`} />
                    </div>
                  </div>
                  {/* Progress bar for status */}
                  <div className="flex items-center gap-2">
                    {['Ouvert', "En cours d'analyse", 'Résolu'].map((s, i) => (
                      <div key={s} className="flex items-center gap-1">
                        <div className={`w-2 h-2 rounded-full ${['Ouvert', "En cours d'analyse", 'Résolu'].indexOf(inc.status) >= i ? 'bg-gold' : 'bg-gray-200'}`} />
                        {i < 2 && <div className={`w-8 h-0.5 ${['Ouvert', "En cours d'analyse", 'Résolu'].indexOf(inc.status) > i ? 'bg-gold' : 'bg-gray-200'}`} />}
                      </div>
                    ))}
                    <span className="text-gray-400 text-[10px] ml-1">{inc.status}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Timeline panel */}
          <AnimatePresence>
            {selected && (
              <motion.div
                className="bg-white rounded-xl border border-gray-100 p-6 self-start"
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 16 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="flex items-center justify-between mb-5">
                  <h3 className="text-navy-600 font-bold text-base">Historique — {selected.ref}</h3>
                  <button onClick={() => setSelected(null)} className="text-gray-400 hover:text-navy-600 transition-colors"><X size={16} /></button>
                </div>
                <p className="text-gray-500 text-sm leading-relaxed mb-6">{selected.description}</p>
                <div className="space-y-0">
                  {selected.timeline.map((step, i) => (
                    <div key={i} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className="w-3 h-3 rounded-full bg-gold border-2 border-white ring-2 ring-gold/30 shrink-0 mt-0.5" />
                        {i < selected.timeline.length - 1 && <div className="w-0.5 flex-1 bg-gray-100 my-1" />}
                      </div>
                      <div className={`pb-4 ${i === selected.timeline.length - 1 ? '' : ''}`}>
                        <div className="text-gray-400 text-[10px] font-medium mb-0.5">{step.date}</div>
                        <div className="text-navy-600 font-semibold text-sm leading-snug">{step.action}</div>
                        <div className="text-gray-400 text-xs mt-0.5">{step.person}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {incidents.length === 0 && (
            <div className="flex flex-col items-center py-16 text-center">
              <AlertTriangle size={36} className="text-gray-200 mb-3" />
              <p className="text-gray-400 text-sm">Aucun incident déclaré.</p>
            </div>
          )}
        </div>
      )}
    </motion.div>
  );
}
