
import React, { useState, useEffect } from 'react';
import { getNotificationLog, EmailNotification } from '../services/notifications';

const EmailSimulator: React.FC = () => {
  const [notifications, setNotifications] = useState<EmailNotification[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [hasNew, setHasNew] = useState(false);

  useEffect(() => {
    // Initial load
    setNotifications(getNotificationLog());

    // Listen for real-time custom events
    const handleNewEmail = () => {
      const updatedLog = getNotificationLog();
      setNotifications(updatedLog);
      setHasNew(true);
      // Auto-open if it's a security/OTP type
      if (updatedLog[0]?.type === 'PasswordReset') {
        setIsOpen(true);
      }
    };

    window.addEventListener('vk-new-email', handleNewEmail);
    
    // Polling as a secondary backup
    const interval = setInterval(() => {
      const currentLog = getNotificationLog();
      setNotifications(prev => {
        if (currentLog.length > prev.length) {
          setHasNew(true);
          return currentLog;
        }
        return prev;
      });
    }, 5000);

    return () => {
      window.removeEventListener('vk-new-email', handleNewEmail);
      clearInterval(interval);
    };
  }, []);

  if (notifications.length === 0) return null;

  return (
    <div className="fixed bottom-6 right-6 z-[200] flex flex-col items-end gap-4 pointer-events-none">
      {isOpen && (
        <div className="w-80 md:w-96 glass rounded-[2.5rem] border-2 border-indigo-600/30 shadow-3xl p-6 pointer-events-auto animate-in slide-in-from-bottom-8 duration-500 overflow-hidden max-h-[550px] flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
              <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-600">Secure Digital Inbox</h3>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-rose-500 transition-colors p-1">✕</button>
          </div>
          
          <div className="space-y-4 overflow-y-auto flex-grow pr-2 custom-scrollbar">
            {notifications.map((notif) => (
              <div 
                key={notif.id} 
                className={`p-4 rounded-2xl border transition-all duration-300 ${
                  notif.type === 'PasswordReset' 
                    ? 'bg-amber-500/5 border-amber-500/20 shadow-lg shadow-amber-500/5' 
                    : 'bg-white dark:bg-white/5 border-black/5 dark:border-white/10'
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <span className={`text-[8px] font-black px-2 py-0.5 rounded uppercase tracking-tighter ${
                    notif.type === 'PasswordReset' ? 'bg-amber-500 text-white' : 'bg-indigo-600 text-white'
                  }`}>
                    {notif.type}
                  </span>
                  <span className="text-[8px] text-slate-400 font-bold">{new Date(notif.timestamp).toLocaleTimeString()}</span>
                </div>
                <h4 className="font-bold text-xs dark:text-white">{notif.subject}</h4>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-relaxed mt-2 whitespace-pre-wrap select-text">{notif.body}</p>
              </div>
            ))}
          </div>
          
          <div className="mt-4 pt-4 border-t border-black/5 dark:border-white/5 text-center">
            <p className="text-[8px] text-slate-400 font-bold uppercase tracking-[0.2em]">Vishwakarma Virtual Mail Server</p>
          </div>
        </div>
      )}

      <button 
        onClick={() => { setIsOpen(!isOpen); setHasNew(false); }}
        className={`w-16 h-16 rounded-[1.5rem] flex items-center justify-center text-2xl shadow-2xl transition-all pointer-events-auto active:scale-90 hover:scale-105 ${
          hasNew ? 'bg-rose-500 text-white animate-bounce ring-4 ring-rose-500/20' : 'bg-indigo-600 text-white'
        }`}
      >
        {hasNew ? '📩' : '✉️'}
        {hasNew && <span className="absolute -top-1 -right-1 w-5 h-5 bg-white rounded-full animate-ping opacity-75"></span>}
      </button>
    </div>
  );
};

export default EmailSimulator;
