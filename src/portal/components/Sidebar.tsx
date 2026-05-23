import { LayoutDashboard, FileText, CreditCard, AlertTriangle, MessageSquare, BarChart2, LogOut, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePortal, type SectionId } from '../PortalContext';
import { portalUser, conversations, invoices } from '../../data/portalData';

const navItems: { id: SectionId; icon: React.ElementType; label: string }[] = [
  { id: 'dashboard', icon: LayoutDashboard, label: 'Tableau de bord' },
  { id: 'missions', icon: FileText, label: 'Mes missions' },
  { id: 'facturation', icon: CreditCard, label: 'Facturation' },
  { id: 'incidents', icon: AlertTriangle, label: 'Incidents & Escalades' },
  { id: 'messagerie', icon: MessageSquare, label: 'Messagerie' },
  { id: 'devis', icon: BarChart2, label: 'Devis & Nouvelles missions' },
];

const unreadMessages = conversations.reduce((acc, c) => acc + c.unread, 0);
const pendingInvoices = invoices.filter((i) => i.status !== 'Payée').length;

const badges: Partial<Record<SectionId, number>> = {
  messagerie: unreadMessages,
  facturation: pendingInvoices,
};

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const { section, setSection } = usePortal();

  const navigate = (id: SectionId) => {
    setSection(id);
    onNavigate?.();
  };

  return (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 py-5 border-b border-white/10 shrink-0">
        <div className="bg-white/95 rounded-lg px-2 py-1">
          <img
            src="https://wise-associates.fr/wp-content/uploads/2022/04/wise-logo01-01.png"
            alt="Wise Associates"
            className="h-6 w-auto"
          />
        </div>
        <div>
          <div className="text-white/40 text-[10px] tracking-wide">Espace client</div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 py-4 overflow-y-auto">
        <div className="px-3 space-y-0.5">
          {navItems.map(({ id, icon: Icon, label }) => {
            const active = section === id;
            const badge = badges[id];
            return (
              <button
                key={id}
                onClick={() => navigate(id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all duration-200 group relative ${
                  active
                    ? 'bg-gold text-navy-600 font-semibold'
                    : 'text-white/60 hover:text-white hover:bg-white/8'
                }`}
              >
                <Icon size={17} className={active ? 'text-navy-600' : 'text-white/50 group-hover:text-white'} />
                <span className="text-sm flex-1">{label}</span>
                {badge && badge > 0 && (
                  <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${active ? 'bg-navy-600 text-gold' : 'bg-gold text-navy-600'}`}>
                    {badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </nav>

      {/* User + logout */}
      <div className="shrink-0 border-t border-white/10 p-4">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-9 h-9 rounded-full bg-gold/20 border border-gold/30 flex items-center justify-center shrink-0">
            <span className="text-gold font-bold text-sm">{portalUser.avatar}</span>
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-white font-semibold text-xs truncate">{portalUser.name}</div>
            <div className="text-white/40 text-[10px] truncate">{portalUser.org}</div>
          </div>
        </div>
        <button className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-white/40 hover:text-red-400 hover:bg-red-500/10 transition-colors text-xs">
          <LogOut size={14} />
          Se déconnecter
        </button>
      </div>
    </div>
  );
}

export default function Sidebar() {
  const { sidebarOpen, setSidebarOpen } = usePortal();

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex flex-col fixed left-0 top-0 bottom-0 w-64 bg-navy-600 z-30">
        <SidebarContent />
      </aside>

      {/* Mobile overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/50 z-40 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSidebarOpen(false)}
            />
            <motion.aside
              className="fixed left-0 top-0 bottom-0 w-72 bg-navy-600 z-50 lg:hidden flex flex-col"
              initial={{ x: -288 }}
              animate={{ x: 0 }}
              exit={{ x: -288 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            >
              <button
                className="absolute top-4 right-4 text-white/50 hover:text-white"
                onClick={() => setSidebarOpen(false)}
              >
                <X size={20} />
              </button>
              <SidebarContent onNavigate={() => setSidebarOpen(false)} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
