import { useEffect, useState } from 'react';
import { Eye, Download, Edit, X, FileText, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { missions, type Mission } from '../../data/portalData';
import { usePortal } from '../PortalContext';

function Skeleton({ className }: { className?: string }) {
  return <div className={`animate-pulse bg-gray-200 rounded-lg ${className ?? ''}`} />;
}

const statusStyle: Record<string, string> = {
  'En cours': 'bg-blue-50 text-blue-700',
  'Terminée': 'bg-emerald-50 text-emerald-700',
  'Suspendue': 'bg-amber-50 text-amber-700',
};

const domainStyle: Record<string, string> = {
  'Compliance': 'bg-purple-50 text-purple-700',
  'Risk & Finance': 'bg-blue-50 text-blue-700',
  'Data Management': 'bg-emerald-50 text-emerald-700',
  'Digital Transformation': 'bg-orange-50 text-orange-700',
};

function Modal({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: React.ReactNode }) {
  if (!open) return null;
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl"
            initial={{ scale: 0.95, opacity: 0, y: 16 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 16 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center justify-between px-7 py-5 border-b border-gray-100">
              <h2 className="text-navy-600 font-bold text-lg">{title}</h2>
              <button onClick={onClose} className="text-gray-400 hover:text-navy-600 transition-colors">
                <X size={20} />
              </button>
            </div>
            <div className="px-7 py-6">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function DetailModal({ mission, onClose }: { mission: Mission; onClose: () => void }) {
  return (
    <Modal open title={`Mission — ${mission.ref}`} onClose={onClose}>
      <div className="space-y-6">
        <div>
          <h3 className="text-xl font-extrabold text-navy-600 mb-1">{mission.title}</h3>
          <p className="text-gray-500 text-sm leading-relaxed">{mission.description}</p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {[
            { label: 'Domaine', value: mission.domain },
            { label: 'Consultant', value: mission.consultant },
            { label: 'Date de début', value: mission.startDate },
            { label: "Date de fin", value: mission.endDate },
            { label: 'Budget', value: `${mission.budget.toLocaleString('fr-FR')} € HT` },
            { label: 'Statut', value: mission.status },
          ].map(({ label, value }) => (
            <div key={label} className="bg-[#F5F6FA] rounded-xl p-4">
              <div className="text-gray-400 text-xs font-semibold uppercase tracking-wide mb-1">{label}</div>
              <div className="text-navy-600 font-semibold text-sm">{value}</div>
            </div>
          ))}
        </div>
        {mission.status === 'En cours' && (
          <div>
            <div className="flex justify-between text-sm text-gray-500 mb-2">
              <span>Avancement global</span>
              <span className="font-bold text-navy-600">{mission.progress}%</span>
            </div>
            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
              <div className="h-full bg-gold rounded-full" style={{ width: `${mission.progress}%` }} />
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
}

function EditModal({ mission, onClose, onSave }: { mission: Mission; onClose: () => void; onSave: () => void }) {
  const [form, setForm] = useState({
    domain: mission.domain,
    budget: String(mission.budget),
    endDate: mission.endDate,
    comment: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave();
    onClose();
  };

  return (
    <Modal open title={`Modifier le périmètre — ${mission.ref}`} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-navy-600 text-xs font-semibold mb-1.5 tracking-wide uppercase">Domaine d'expertise</label>
          <select
            value={form.domain}
            onChange={(e) => setForm({ ...form, domain: e.target.value })}
            className="w-full px-4 py-3 rounded-lg border border-gray-200 text-navy-600 text-sm focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/15 transition-all bg-white"
          >
            {['Risk & Finance', 'Compliance', 'Data Management', 'Digital Transformation'].map((d) => (
              <option key={d}>{d}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-navy-600 text-xs font-semibold mb-1.5 tracking-wide uppercase">Budget alloué (€)</label>
          <input
            type="number"
            value={form.budget}
            onChange={(e) => setForm({ ...form, budget: e.target.value })}
            className="w-full px-4 py-3 rounded-lg border border-gray-200 text-navy-600 text-sm focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/15 transition-all"
          />
        </div>
        <div>
          <label className="block text-navy-600 text-xs font-semibold mb-1.5 tracking-wide uppercase">Date de fin souhaitée</label>
          <input
            type="text"
            placeholder="JJ/MM/AAAA"
            value={form.endDate}
            onChange={(e) => setForm({ ...form, endDate: e.target.value })}
            className="w-full px-4 py-3 rounded-lg border border-gray-200 text-navy-600 text-sm focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/15 transition-all"
          />
        </div>
        <div>
          <label className="block text-navy-600 text-xs font-semibold mb-1.5 tracking-wide uppercase">Commentaire</label>
          <textarea
            rows={3}
            placeholder="Précisez les modifications souhaitées..."
            value={form.comment}
            onChange={(e) => setForm({ ...form, comment: e.target.value })}
            className="w-full px-4 py-3 rounded-lg border border-gray-200 text-navy-600 text-sm focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/15 transition-all resize-none"
          />
        </div>
        <div className="flex gap-3 pt-2">
          <button type="button" onClick={onClose} className="flex-1 px-4 py-3 rounded-lg border border-gray-200 text-navy-600 font-semibold text-sm hover:bg-gray-50 transition-colors">
            Annuler
          </button>
          <button type="submit" className="flex-1 px-4 py-3 rounded-lg bg-navy-600 text-white font-bold text-sm hover:bg-navy-700 transition-colors">
            Enregistrer
          </button>
        </div>
      </form>
    </Modal>
  );
}

export default function Missions() {
  const { addToast } = usePortal();
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<'active' | 'archived'>('active');
  const [detailMission, setDetailMission] = useState<Mission | null>(null);
  const [editMission, setEditMission] = useState<Mission | null>(null);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 300);
    return () => clearTimeout(t);
  }, []);

  const active = missions.filter((m) => m.status === 'En cours');
  const archived = missions.filter((m) => m.status !== 'En cours');
  const displayed = tab === 'active' ? active : archived;

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="flex gap-2 mb-6"><div className="h-9 w-28 animate-pulse bg-gray-200 rounded-lg" /><div className="h-9 w-28 animate-pulse bg-gray-200 rounded-lg" /></div>
        {[1, 2, 3].map((i) => <div key={i} className="h-16 animate-pulse bg-gray-200 rounded-xl" />)}
      </div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}>
      {/* Tabs */}
      <div className="flex gap-2 mb-6">
        {[{ key: 'active', label: `Actives (${active.length})` }, { key: 'archived', label: `Archivées (${archived.length})` }].map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setTab(key as 'active' | 'archived')}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${tab === key ? 'bg-navy-600 text-white' : 'bg-white border border-gray-200 text-navy-600 hover:bg-gray-50'}`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100">
                {['Réf.', 'Intitulé', 'Domaine', 'Consultant assigné', 'Statut', 'Actions'].map((h) => (
                  <th key={h} className="px-5 py-3.5 text-left text-gray-400 text-xs font-semibold uppercase tracking-wide whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {displayed.map((m) => (
                <tr key={m.ref} className="hover:bg-[#F5F6FA] transition-colors">
                  <td className="px-5 py-4 text-navy-600 font-mono text-xs font-semibold whitespace-nowrap">{m.ref}</td>
                  <td className="px-5 py-4">
                    <div className="text-navy-600 font-semibold text-sm">{m.title}</div>
                    {m.status === 'En cours' && (
                      <div className="mt-1 flex items-center gap-2">
                        <div className="flex-1 h-1 bg-gray-100 rounded-full max-w-[80px]">
                          <div className="h-full bg-gold rounded-full" style={{ width: `${m.progress}%` }} />
                        </div>
                        <span className="text-gray-400 text-[10px]">{m.progress}%</span>
                      </div>
                    )}
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${domainStyle[m.domain] ?? 'bg-gray-100 text-gray-600'}`}>{m.domain}</span>
                  </td>
                  <td className="px-5 py-4 text-gray-500 text-sm whitespace-nowrap">{m.consultant}</td>
                  <td className="px-5 py-4 whitespace-nowrap">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${statusStyle[m.status] ?? ''}`}>{m.status}</span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setDetailMission(m)}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F5F6FA] text-navy-600 text-xs font-semibold hover:bg-navy-600 hover:text-white transition-colors"
                      >
                        <Eye size={12} />
                        Détail
                      </button>
                      <button
                        onClick={() => addToast('Téléchargement de la lettre de mission...', 'info')}
                        className="p-1.5 rounded-lg bg-[#F5F6FA] text-gray-400 hover:text-navy-600 hover:bg-gray-200 transition-colors"
                        title="Télécharger la lettre de mission"
                      >
                        <Download size={14} />
                      </button>
                      {m.status === 'En cours' && (
                        <button
                          onClick={() => setEditMission(m)}
                          className="p-1.5 rounded-lg bg-[#F5F6FA] text-gray-400 hover:text-gold hover:bg-gold/10 transition-colors"
                          title="Modifier le périmètre"
                        >
                          <Edit size={14} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {displayed.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <FileText size={36} className="text-gray-200 mb-3" />
            <p className="text-gray-400 text-sm">Aucune mission dans cette catégorie.</p>
          </div>
        )}
      </div>

      {/* Modals */}
      {detailMission && <DetailModal mission={detailMission} onClose={() => setDetailMission(null)} />}
      {editMission && (
        <EditModal
          mission={editMission}
          onClose={() => setEditMission(null)}
          onSave={() => addToast('Demande de modification envoyée avec succès')}
        />
      )}
    </motion.div>
  );
}
