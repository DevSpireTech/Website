"use client";

import React, { useEffect, useState } from 'react';
import { useTheme } from 'next-themes';
import { Sparkles, X } from 'lucide-react';

export function ThemeHotkeyListener() {
  const { setTheme, resolvedTheme } = useTheme();
  const [visible, setVisible] = useState(true);

  // Auto-hide toast after 5s on initial load, then show briefly every 60s
  useEffect(() => {
    // Hide after initial 5 seconds
    const initialTimer = setTimeout(() => {
      setVisible(false);
    }, 5000);

    // Periodic reminder every 60s (shows for 4s then hides)
    const interval = setInterval(() => {
      setVisible(true);
      setTimeout(() => {
        setVisible(false);
      }, 4000);
    }, 60000);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(interval);
    };
  }, []);

  // Listen for keyboard shortcut 'T'
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.tagName === 'SELECT' ||
        target.isContentEditable
      ) {
        return;
      }

      if (e.key.toLowerCase() === 't' && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        setTheme(resolvedTheme === 'dark' ? 'light' : 'dark');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [resolvedTheme, setTheme]);

  if (!visible) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 flex items-center gap-2 rounded-full border border-border/60 bg-card/90 backdrop-blur-xl px-3.5 py-1.5 text-xs font-medium text-foreground shadow-xl animate-in fade-in slide-in-from-bottom-2 duration-300">
      <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-pulse shrink-0" />
      <span>Tip: Press <kbd className="px-1.5 py-0.5 text-[10px] font-mono bg-muted border border-border/80 rounded shadow-xs font-bold text-primary">T</kbd> to toggle theme</span>
      <button
        onClick={() => setVisible(false)}
        className="ml-1 text-muted-foreground hover:text-foreground rounded-full p-0.5 transition-colors"
        aria-label="Dismiss theme hotkey tip"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}

export default ThemeHotkeyListener;
