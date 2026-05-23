import { Bell, Menu, Search } from 'lucide-react';
import { usePortal, type SectionId } from '../PortalContext';
import { portalUser, conversations, invoices } from '../../data/portalData';

const sectionLabels: Record<SectionId, string> = {
  dashboard: 'Tableau de bord',
  missions: 'Mes missions',
  facturation: 'Facturation & Paiements',
  incidents: 'Incidents & Escalades',
  messagerie: 'Messagerie',
  devis: 'Devis & Nouvelles missions',
};

const unread = conversations.reduce((acc, c) => acc + c.unread, 0);

export default function Topbar() {
  const { section, setSidebarOpen } = usePortal();

  return (
    <header className="fixed top-0 right-0 left-0 lg:left-64 h-16 bg-white border-b border-gray-100 z-20 flex items-center px-5 gap-4">
      {/* Mobile hamburger */}
      <button
        className="lg:hidden p-2 rounded-lg text-gray-400 hover:text-navy-600 hover:bg-gray-50 transition-colors"
        onClick={() => setSidebarOpen(true)}
      >
        <Menu size={20} />
      </button>

      {/* Logo on mobile */}
      <div className="lg:hidden flex items-center gap-2">
        <div className="w-7 h-7 rounded-lg bg-navy-600 flex items-center justify-center">
          <span className="text-gold font-extrabold text-xs">W</span>
        </div>
      </div>

      {/* Section title */}
      <div className="flex-1">
        <h1 className="text-navy-600 font-bold text-base hidden lg:block">{sectionLabels[section]}</h1>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2">
        <button className="p-2 rounded-lg text-gray-400 hover:text-navy-600 hover:bg-gray-50 transition-colors hidden md:block">
          <Search size={18} />
        </button>

        <button className="relative p-2 rounded-lg text-gray-400 hover:text-navy-600 hover:bg-gray-50 transition-colors">
          <Bell size={18} />
          {unread > 0 && (
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-gold" />
          )}
        </button>

        <div className="flex items-center gap-2.5 pl-3 border-l border-gray-100">
          <div className="hidden md:block text-right">
            <div className="text-navy-600 font-semibold text-xs">{portalUser.name}</div>
            <div className="text-gray-400 text-[10px] truncate max-w-[160px]">{portalUser.org}</div>
          </div>
          <div className="w-8 h-8 rounded-full bg-navy-600 flex items-center justify-center shrink-0">
            <span className="text-gold font-bold text-xs">{portalUser.avatar}</span>
          </div>
        </div>
      </div>
    </header>
  );
}
