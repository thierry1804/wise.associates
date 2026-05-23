import { createContext, useContext, useState, useCallback } from 'react';

export type SectionId = 'dashboard' | 'missions' | 'facturation' | 'incidents' | 'messagerie' | 'devis';

export interface Toast {
  id: number;
  message: string;
  type: 'success' | 'error' | 'info';
}

interface PortalCtx {
  section: SectionId;
  setSection: (s: SectionId) => void;
  sidebarOpen: boolean;
  setSidebarOpen: (b: boolean) => void;
  toasts: Toast[];
  addToast: (message: string, type?: Toast['type']) => void;
  removeToast: (id: number) => void;
}

const PortalContext = createContext<PortalCtx>({
  section: 'dashboard',
  setSection: () => {},
  sidebarOpen: false,
  setSidebarOpen: () => {},
  toasts: [],
  addToast: () => {},
  removeToast: () => {},
});

let toastId = 0;

export function PortalProvider({ children }: { children: React.ReactNode }) {
  const [section, setSection] = useState<SectionId>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);

  const addToast = useCallback((message: string, type: Toast['type'] = 'success') => {
    const id = ++toastId;
    setToasts((t) => [...t, { id, message, type }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3500);
  }, []);

  const removeToast = useCallback((id: number) => {
    setToasts((t) => t.filter((x) => x.id !== id));
  }, []);

  return (
    <PortalContext.Provider value={{ section, setSection, sidebarOpen, setSidebarOpen, toasts, addToast, removeToast }}>
      {children}
    </PortalContext.Provider>
  );
}

export function usePortal() {
  return useContext(PortalContext);
}
