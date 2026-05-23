import { useEffect, useState } from 'react';
import { Download, CreditCard, X, FileText, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { invoices, justificatifs, type Invoice } from '../../data/portalData';
import { usePortal } from '../PortalContext';

function Skeleton({ className }: { className?: string }) {
  return <div className={`animate-pulse bg-gray-200 rounded-lg ${className ?? ''}`} />;
}

const statusStyle: Record<string, string> = {
  'Payée': 'bg-emerald-50 text-emerald-700',
  'En attente': 'bg-amber-50 text-amber-700',
  'En retard': 'bg-red-50 text-red-700',
};

function PaymentModal({ invoice, onClose, onSuccess }: { invoice: Invoice; onClose: () => void; onSuccess: () => void }) {
  const [form, setForm] = useState({ titulaire: 'Banque Centrale du Maroc', iban: '', bic: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.iban.trim()) e.iban = "L'IBAN est requis";
    if (!form.bic.trim()) e.bic = "Le BIC est requis";
    return e;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    onSuccess();
    onClose();
  };

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      >
        <motion.div
          className="bg-white rounded-2xl w-full max-w-md shadow-2xl"
          initial={{ scale: 0.95, opacity: 0, y: 16 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 16 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex items-center justify-between px-7 py-5 border-b border-gray-100">
            <div>
              <h2 className="text-navy-600 font-bold text-lg">Paiement en ligne</h2>
              <p className="text-gray-400 text-xs mt-0.5">{invoice.ref} — {invoice.amount.toLocaleString('fr-FR')} € HT</p>
            </div>
            <button onClick={onClose} className="text-gray-400 hover:text-navy-600 transition-colors"><X size={20} /></button>
          </div>
          <form onSubmit={handleSubmit} className="px-7 py-6 space-y-4">
            <div>
              <label className="block text-navy-600 text-xs font-semibold mb-1.5 tracking-wide uppercase">Titulaire du compte</label>
              <input
                type="text"
                value={form.titulaire}
                onChange={(e) => setForm({ ...form, titulaire: e.target.value })}
                className="w-full px-4 py-3 rounded-lg border border-gray-200 text-navy-600 text-sm focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/15 transition-all"
              />
            </div>
            <div>
              <label className="block text-navy-600 text-xs font-semibold mb-1.5 tracking-wide uppercase">IBAN *</label>
              <input
                type="text"
                placeholder="FR76 xxxx xxxx xxxx xxxx xxxx xxx"
                value={form.iban}
                onChange={(e) => { setForm({ ...form, iban: e.target.value }); setErrors({ ...errors, iban: '' }); }}
                className={`w-full px-4 py-3 rounded-lg border text-navy-600 text-sm focus:outline-none focus:ring-2 transition-all ${errors.iban ? 'border-red-400 focus:ring-red-200' : 'border-gray-200 focus:border-gold focus:ring-gold/15'}`}
              />
              {errors.iban && <p className="text-red-500 text-xs mt-1">{errors.iban}</p>}
            </div>
            <div>
              <label className="block text-navy-600 text-xs font-semibold mb-1.5 tracking-wide uppercase">BIC *</label>
              <input
                type="text"
                placeholder="BKAMMAMC"
                value={form.bic}
                onChange={(e) => { setForm({ ...form, bic: e.target.value }); setErrors({ ...errors, bic: '' }); }}
                className={`w-full px-4 py-3 rounded-lg border text-navy-600 text-sm focus:outline-none focus:ring-2 transition-all ${errors.bic ? 'border-red-400 focus:ring-red-200' : 'border-gray-200 focus:border-gold focus:ring-gold/15'}`}
              />
              {errors.bic && <p className="text-red-500 text-xs mt-1">{errors.bic}</p>}
            </div>
            <div className="pt-2 flex gap-3">
              <button type="button" onClick={onClose} className="flex-1 px-4 py-3 rounded-lg border border-gray-200 text-navy-600 font-semibold text-sm hover:bg-gray-50 transition-colors">Annuler</button>
              <button type="submit" className="flex-1 px-4 py-3 rounded-lg bg-gold text-navy-600 font-bold text-sm hover:bg-gold-400 transition-colors">Valider le paiement</button>
            </div>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default function Facturation() {
  const { addToast } = usePortal();
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<'factures' | 'justificatifs'>('factures');
  const [payingInvoice, setPayingInvoice] = useState<Invoice | null>(null);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 300);
    return () => clearTimeout(t);
  }, []);

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="flex gap-2 mb-6"><Skeleton className="h-9 w-28" /><Skeleton className="h-9 w-40" /></div>
        {[1, 2, 3].map((i) => <Skeleton key={i} className="h-16" />)}
      </div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}>
      {/* Tabs */}
      <div className="flex gap-2 mb-6">
        {[{ key: 'factures', label: 'Factures' }, { key: 'justificatifs', label: 'Justificatifs comptables' }].map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setTab(key as typeof tab)}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${tab === key ? 'bg-navy-600 text-white' : 'bg-white border border-gray-200 text-navy-600 hover:bg-gray-50'}`}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === 'factures' && (
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100">
                  {['N° Facture', 'Mission', 'Montant HT', "Date d'émission", 'Échéance', 'Statut', 'Actions'].map((h) => (
                    <th key={h} className="px-5 py-3.5 text-left text-gray-400 text-xs font-semibold uppercase tracking-wide whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {invoices.map((inv) => (
                  <tr key={inv.ref} className="hover:bg-[#F5F6FA] transition-colors">
                    <td className="px-5 py-4 text-navy-600 font-mono text-xs font-semibold whitespace-nowrap">{inv.ref}</td>
                    <td className="px-5 py-4 text-gray-500 text-sm whitespace-nowrap">{inv.mission}</td>
                    <td className="px-5 py-4 text-navy-600 font-bold text-sm whitespace-nowrap">{inv.amount.toLocaleString('fr-FR')} €</td>
                    <td className="px-5 py-4 text-gray-500 text-sm whitespace-nowrap">{inv.issued}</td>
                    <td className="px-5 py-4 text-gray-500 text-sm whitespace-nowrap">{inv.due}</td>
                    <td className="px-5 py-4 whitespace-nowrap">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${statusStyle[inv.status] ?? ''}`}>{inv.status}</span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => addToast(`Téléchargement de la facture ${inv.ref}`, 'info')}
                          className="p-1.5 rounded-lg bg-[#F5F6FA] text-gray-400 hover:text-navy-600 hover:bg-gray-200 transition-colors"
                          title="Télécharger"
                        >
                          <Download size={14} />
                        </button>
                        {inv.status !== 'Payée' && (
                          <button
                            onClick={() => setPayingInvoice(inv)}
                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gold text-navy-600 text-xs font-bold hover:bg-gold-400 transition-colors"
                          >
                            <CreditCard size={12} />
                            Payer
                          </button>
                        )}
                        {inv.status === 'Payée' && (
                          <span className="flex items-center gap-1 text-emerald-600 text-xs font-semibold">
                            <CheckCircle size={12} />
                            Soldée
                          </span>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'justificatifs' && (
        <div className="bg-white rounded-2xl border border-gray-100 divide-y divide-gray-50">
          {justificatifs.map((doc) => (
            <div key={doc.name} className="flex items-center gap-4 px-5 py-4 hover:bg-[#F5F6FA] transition-colors">
              <div className="w-9 h-9 rounded-lg bg-navy-600/8 flex items-center justify-center shrink-0">
                <FileText size={16} className="text-navy-600" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-navy-600 font-semibold text-sm truncate">{doc.name}</div>
                <div className="text-gray-400 text-xs mt-0.5">{doc.type} · {doc.date}</div>
              </div>
              <button
                onClick={() => addToast(`Téléchargement de ${doc.name}`, 'info')}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F5F6FA] text-navy-600 text-xs font-semibold hover:bg-navy-600 hover:text-white transition-colors shrink-0"
              >
                <Download size={12} />
                Télécharger
              </button>
            </div>
          ))}
        </div>
      )}

      {payingInvoice && (
        <PaymentModal
          invoice={payingInvoice}
          onClose={() => setPayingInvoice(null)}
          onSuccess={() => addToast(`Paiement de ${payingInvoice.ref} validé avec succès`)}
        />
      )}
    </motion.div>
  );
}
