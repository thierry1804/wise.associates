import { useEffect, useRef, useState } from 'react';
import { Send, Phone, Bell, BellOff } from 'lucide-react';
import { motion } from 'framer-motion';
import { conversations, portalUser, type Conversation, type ChatMessage } from '../../data/portalData';
import { usePortal } from '../PortalContext';

function Skeleton({ className }: { className?: string }) {
  return <div className={`animate-pulse bg-gray-200 rounded-lg ${className ?? ''}`} />;
}

export default function Messagerie() {
  const { addToast } = usePortal();
  const [loading, setLoading] = useState(true);
  const [activeConv, setActiveConv] = useState<string>('conv-1');
  const [threads, setThreads] = useState<Record<string, ChatMessage[]>>(
    Object.fromEntries(conversations.map((c) => [c.id, c.messages]))
  );
  const [input, setInput] = useState('');
  const [emailNotif, setEmailNotif] = useState(true);
  const [smsNotif, setSmsNotif] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 300);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeConv, threads]);

  const currentConv = conversations.find((c) => c.id === activeConv)!;
  const messages = threads[activeConv] ?? [];

  const sendMessage = () => {
    if (!input.trim()) return;
    const newMsg: ChatMessage = {
      id: Date.now(),
      from: 'client',
      text: input.trim(),
      time: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
    };
    setThreads((t) => ({ ...t, [activeConv]: [...(t[activeConv] ?? []), newMsg] }));
    setInput('');
    // Simulate advisor response
    setTimeout(() => {
      const response: ChatMessage = {
        id: Date.now() + 1,
        from: 'advisor',
        text: "Merci pour votre message. Je prends note et reviendrai vers vous dans les plus brefs délais.",
        time: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
      };
      setThreads((t) => ({ ...t, [activeConv]: [...(t[activeConv] ?? []), response] }));
    }, 1200);
  };

  if (loading) {
    return (
      <div className="flex gap-4 h-[calc(100vh-10rem)]">
        <div className="w-72 space-y-3"><Skeleton className="h-20" /><Skeleton className="h-20" /><Skeleton className="h-20" /></div>
        <div className="flex-1"><Skeleton className="h-full" /></div>
      </div>
    );
  }

  return (
    <motion.div
      className="flex gap-0 bg-white rounded-2xl border border-gray-100 overflow-hidden"
      style={{ height: 'calc(100vh - 9rem)', minHeight: '500px' }}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Conversation list */}
      <div className="w-72 shrink-0 border-r border-gray-100 flex flex-col">
        <div className="px-5 py-4 border-b border-gray-100">
          <h2 className="text-navy-600 font-bold text-sm">Conversations</h2>
        </div>
        <div className="flex-1 overflow-y-auto">
          {conversations.map((conv) => (
            <button
              key={conv.id}
              onClick={() => setActiveConv(conv.id)}
              className={`w-full flex items-start gap-3 px-4 py-4 text-left border-b border-gray-50 transition-colors ${activeConv === conv.id ? 'bg-[#F5F6FA]' : 'hover:bg-gray-50'}`}
            >
              <div className="w-9 h-9 rounded-full bg-navy-600 flex items-center justify-center shrink-0">
                <span className="text-gold font-bold text-xs">{conv.avatar}</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-1 mb-0.5">
                  <span className="text-navy-600 font-semibold text-sm truncate">{conv.advisor}</span>
                  <span className="text-gray-400 text-[10px] shrink-0">{conv.lastTime}</span>
                </div>
                <div className="text-gray-400 text-xs truncate">{conv.lastMessage}</div>
              </div>
              {conv.unread > 0 && (
                <span className="w-5 h-5 rounded-full bg-gold text-navy-600 text-[10px] font-bold flex items-center justify-center shrink-0 mt-1">
                  {conv.unread}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Chat thread */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-navy-600 flex items-center justify-center shrink-0">
              <span className="text-gold font-bold text-xs">{currentConv.avatar}</span>
            </div>
            <div>
              <div className="text-navy-600 font-bold text-sm">{currentConv.advisor}</div>
              <div className="text-gray-400 text-xs">{currentConv.role}</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {/* Notification prefs */}
            <div className="hidden md:flex items-center gap-3 mr-3">
              <button
                onClick={() => { setEmailNotif(!emailNotif); addToast(emailNotif ? 'Notifications email désactivées' : 'Notifications email activées', 'info'); }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${emailNotif ? 'bg-navy-600/8 text-navy-600' : 'bg-gray-100 text-gray-400'}`}
              >
                {emailNotif ? <Bell size={12} /> : <BellOff size={12} />}
                Email
              </button>
              <button
                onClick={() => { setSmsNotif(!smsNotif); addToast(smsNotif ? 'Notifications SMS désactivées' : 'Notifications SMS activées', 'info'); }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${smsNotif ? 'bg-navy-600/8 text-navy-600' : 'bg-gray-100 text-gray-400'}`}
              >
                {smsNotif ? <Bell size={12} /> : <BellOff size={12} />}
                SMS
              </button>
            </div>
            <button
              onClick={() => addToast(`Appel en cours avec ${currentConv.advisor}...`, 'info')}
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-gold text-navy-600 font-bold text-xs hover:bg-gold-400 transition-colors"
            >
              <Phone size={13} />
              Appeler
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {messages.map((msg) => {
            const isClient = msg.from === 'client';
            return (
              <motion.div
                key={msg.id}
                className={`flex items-end gap-2.5 ${isClient ? 'flex-row-reverse' : 'flex-row'}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
              >
                {!isClient && (
                  <div className="w-7 h-7 rounded-full bg-navy-600 flex items-center justify-center shrink-0">
                    <span className="text-gold font-bold text-[10px]">{currentConv.avatar}</span>
                  </div>
                )}
                {isClient && (
                  <div className="w-7 h-7 rounded-full bg-gray-200 flex items-center justify-center shrink-0">
                    <span className="text-gray-600 font-bold text-[10px]">{portalUser.avatar}</span>
                  </div>
                )}
                <div className={`max-w-[75%] ${isClient ? 'items-end' : 'items-start'} flex flex-col gap-1`}>
                  <div className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${isClient ? 'bg-navy-600 text-white rounded-br-sm' : 'bg-[#F5F6FA] text-navy-600 rounded-bl-sm'}`}>
                    {msg.text}
                  </div>
                  <span className="text-gray-400 text-[10px] px-1">{msg.time}</span>
                </div>
              </motion.div>
            );
          })}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="shrink-0 px-6 py-4 border-t border-gray-100">
          <div className="flex gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && sendMessage()}
              placeholder="Votre message..."
              className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 text-navy-600 text-sm focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/15 transition-all"
            />
            <button
              onClick={sendMessage}
              disabled={!input.trim()}
              className="p-2.5 rounded-xl bg-navy-600 text-white hover:bg-navy-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <Send size={16} />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
