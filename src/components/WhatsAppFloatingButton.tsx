import React, { useEffect, useCallback } from 'react';
import { MessageSquare } from 'lucide-react';

declare global {
  interface Window {
    chatbase?: any;
  }
}

export const WhatsAppFloatingButton: React.FC = () => {
  const ensureChatbaseLoaded = useCallback(() => {
    if (typeof window === 'undefined') return;

    if (!window.chatbase) {
      window.chatbase = (...args: any[]) => {
        if (!window.chatbase.q) {
          window.chatbase.q = [];
        }
        window.chatbase.q.push(args);
      };
      window.chatbase = new Proxy(window.chatbase, {
        get(target, prop) {
          if (prop === "q") {
            return target.q;
          }
          return (...args: any[]) => target(prop, ...args);
        }
      });
    }

    const scriptId = "HnJnZuEoxVij1YY7Gmd5X";
    if (!document.getElementById(scriptId)) {
      const script = document.createElement("script");
      script.src = "https://www.chatbase.co/embed.min.js";
      script.id = scriptId;
      script.async = true;
      script.setAttribute("domain", "www.chatbase.co");
      document.body.appendChild(script);
    }
  }, []);

  useEffect(() => {
    // Delay chatbase script loading until browser is idle to optimize FCP/LCP & TBT
    const timer = setTimeout(() => {
      ensureChatbaseLoaded();
    }, 5000);
    return () => clearTimeout(timer);
  }, [ensureChatbaseLoaded]);

  const handleToggleChat = () => {
    ensureChatbaseLoaded();
    if (window.chatbase) {
      try {
        if (Array.isArray(window.chatbase.q)) {
          // Script is queued, push open command
          if (typeof window.chatbase === 'function') {
            window.chatbase('open');
          }
        } else {
          // Script is initialized
          const getState = typeof window.chatbase.getState === 'function'
            ? window.chatbase.getState
            : (typeof window.chatbase === 'function' ? () => window.chatbase('getState') : null);

          const state = getState ? getState() : null;

          if (state === 'open') {
            if (typeof window.chatbase.close === 'function') {
              window.chatbase.close();
            } else if (typeof window.chatbase === 'function') {
              window.chatbase('close');
            }
          } else {
            if (typeof window.chatbase.open === 'function') {
              window.chatbase.open();
            } else if (typeof window.chatbase === 'function') {
              window.chatbase('open');
            }
          }
        }
      } catch (e) {
        if (typeof window.chatbase === 'function') {
          window.chatbase('open');
        } else if (window.chatbase && typeof window.chatbase.open === 'function') {
          window.chatbase.open();
        }
      }
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Floating Toggle Button - Opens Chatbase AI */}
      <button
        onClick={handleToggleChat}
        onMouseEnter={ensureChatbaseLoaded}
        onTouchStart={ensureChatbaseLoaded}
        type="button"
        className="group relative min-w-[48px] min-h-[48px] px-5 py-3.5 rounded-full bg-[#0F3D4E] text-white border border-[#1FA6A6]/40 shadow-xl hover:shadow-2xl hover:bg-[#1FA6A6] transition-all duration-300 flex items-center gap-2.5 cursor-pointer hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F3D4E]"
        aria-label="Konsultasi AI Assistant"
        title="Konsultasi AI Assistant"
      >
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#18A67E] opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-[#18A67E]"></span>
        </span>
        <MessageSquare className="w-5 h-5 text-white" />
        <span className="font-semibold text-xs tracking-wide hidden sm:inline-block">
          Konsultasi AI
        </span>
      </button>
    </div>
  );
};
