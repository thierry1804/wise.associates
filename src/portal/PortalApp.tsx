import { motion, AnimatePresence } from 'framer-motion';
import { PortalProvider, usePortal } from './PortalContext';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import ToastStack from './components/ToastStack';
import Dashboard from './sections/Dashboard';
import Missions from './sections/Missions';
import Facturation from './sections/Facturation';
import Incidents from './sections/Incidents';
import Messagerie from './sections/Messagerie';
import Devis from './sections/Devis';

function PortalContent() {
  const { section } = usePortal();

  const sections = {
    dashboard: <Dashboard />,
    missions: <Missions />,
    facturation: <Facturation />,
    incidents: <Incidents />,
    messagerie: <Messagerie />,
    devis: <Devis />,
  };

  return (
    <div className="min-h-screen bg-[#F5F6FA]">
      <Sidebar />
      <Topbar />
      <ToastStack />

      {/* Main content */}
      <main className="lg:pl-64 pt-16">
        <div className="p-5 lg:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={section}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            >
              {sections[section]}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}

export default function PortalApp() {
  return (
    <PortalProvider>
      <PortalContent />
    </PortalProvider>
  );
}
