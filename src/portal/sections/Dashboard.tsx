import { useEffect, useState } from 'react';
import { FileText, CreditCard, MessageSquare, AlertTriangle, Calendar, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { missions, invoices, conversations, recentActivity } from '../../data/portalData';
import { usePortal } from '../PortalContext';

function Skeleton({ className }: { className?: string }) {
  return <div className={`animate-pulse bg-gray-200 rounded-lg ${className ?? ''}`} />;
}

const activityIcons: Record<string, React.ElementType> = {
  mission: FileText,
  invoice: CreditCard,
  message: MessageSquare,
  incident: AlertTriangle,
};

const activityColors: Record<string, string> = {
  mission: 'bg-blue-50 text-blue-600',
  invoice: 'bg-emerald-50 text-emerald-600',
  message: 'bg-gold/10 text-amber-600',
  incident: 'bg-red-50 text-red-600',
};

export default function Dashboard() {
  const { setSection } = usePortal();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 300);
    return () => clearTimeout(t);
  }, []);

  const activeMissions = missions.filter((m) => m.status === 'En cours').length;
  const pendingInvoices = invoices.filter((i) => i.status !== 'Payée').length;
  const unreadMessages = conversations.reduce((acc, c) => acc + c.unread, 0);

  const summaryCards = [
    {
      label: 'Missions en cours',
      value: activeMissions,
      icon: FileText,
      color: 'bg-blue-50 text-blue-600',
      section: 'missions' as const,
    },
    {
      label: 'Prochaine échéance',
      value: '15 juin 2025',
      icon: Calendar,
      color: 'bg-gold/10 text-amber-600',
      section: 'missions' as const,
    },
    {
      label: 'Factures en attente',
      value: pendingInvoices,
      icon: CreditCard,
      color: 'bg-orange-50 text-orange-600',
      section: 'facturation' as const,
    },
    {
      label: 'Messages non lus',
      value: unreadMessages,
      icon: MessageSquare,
      color: 'bg-purple-50 text-purple-600',
      section: 'messagerie' as const,
    },
  ];

  if (loading) {
    return (
      <div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[1, 2, 3, 4].map((i) => <Skeleton key={i} className="h-28" />)}
        </div>
        <Skeleton className="h-6 w-40 mb-4" />
        <div className="space-y-3">
          {[1, 2, 3, 4, 5].map((i) => <Skeleton key={i} className="h-14" />)}
        </div>
      </div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}>
      {/* Summary cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {summaryCards.map((card, i) => {
          const Icon = card.icon;
          return (
            <motion.button
              key={card.label}
              onClick={() => setSection(card.section)}
              className="bg-white rounded-2xl p-5 border border-gray-100 text-left hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 group"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${card.color}`}>
                <Icon size={18} />
              </div>
              <div className="text-2xl font-extrabold text-navy-600 leading-none mb-1">{card.value}</div>
              <div className="text-gray-400 text-xs font-medium">{card.label}</div>
            </motion.button>
          );
        })}
      </div>

      {/* Active missions quick view */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2">
          <h2 className="text-navy-600 font-bold text-base mb-4">Missions actives</h2>
          <div className="space-y-3">
            {missions.filter((m) => m.status === 'En cours').map((m) => (
              <div key={m.ref} className="bg-white rounded-xl p-5 border border-gray-100 flex flex-col gap-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-navy-600 font-semibold text-sm">{m.title}</div>
                    <div className="text-gray-400 text-xs mt-0.5">{m.ref} · {m.consultant}</div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold shrink-0">{m.domain}</span>
                </div>
                <div>
                  <div className="flex justify-between text-xs text-gray-400 mb-1">
                    <span>Avancement</span>
                    <span className="font-semibold text-navy-600">{m.progress}%</span>
                  </div>
                  <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gold rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${m.progress}%` }}
                      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: incidents + quick actions */}
        <div>
          <h2 className="text-navy-600 font-bold text-base mb-4">Actions rapides</h2>
          <div className="space-y-2">
            {[
              { label: 'Voir mes factures', icon: CreditCard, section: 'facturation' as const, color: 'text-emerald-600' },
              { label: 'Déclarer un incident', icon: AlertTriangle, section: 'incidents' as const, color: 'text-red-500' },
              { label: 'Contacter mon conseiller', icon: MessageSquare, section: 'messagerie' as const, color: 'text-blue-600' },
              { label: 'Demander un devis', icon: FileText, section: 'devis' as const, color: 'text-amber-600' },
            ].map(({ label, icon: Icon, section, color }) => (
              <button
                key={label}
                onClick={() => setSection(section)}
                className="w-full flex items-center gap-3 px-4 py-3 bg-white rounded-xl border border-gray-100 text-left hover:border-navy-600/20 hover:shadow-sm transition-all group"
              >
                <Icon size={16} className={color} />
                <span className="text-navy-600 text-sm font-medium group-hover:text-gold transition-colors">{label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Activity feed */}
      <div>
        <h2 className="text-navy-600 font-bold text-base mb-4">Activité récente</h2>
        <div className="bg-white rounded-2xl border border-gray-100 divide-y divide-gray-50">
          {recentActivity.map((item, i) => {
            const Icon = activityIcons[item.type] ?? CheckCircle;
            return (
              <motion.div
                key={item.id}
                className="flex items-center gap-4 px-5 py-3.5"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 + i * 0.05 }}
              >
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${activityColors[item.type] ?? 'bg-gray-100 text-gray-500'}`}>
                  <Icon size={14} />
                </div>
                <span className="text-navy-600 text-sm flex-1">{item.text}</span>
                <span className="text-gray-400 text-xs shrink-0">{item.date}</span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
