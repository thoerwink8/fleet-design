import { useEffect, useState } from 'react';
import { cn } from './cn.js';

type Tip = { text: string; x: number; y: number; up: boolean };

/** Takes over every `title` attribute so hovering shows our tip instead of the browser's. Mount once. */
export function Tips() {
  const [tip, setTip] = useState<Tip | null>(null);
  useEffect(() => {
    let el: HTMLElement | null = null;
    let text = '';
    let timer = 0;
    const off = () => {
      clearTimeout(timer);
      if (el && !el.title) el.title = text;
      el = null;
      setTip(null);
    };
    const on = (e: Event) => {
      const to = (e.target as Element).closest?.<HTMLElement>('[title]');
      if (el?.contains(e.target as Node)) return;
      off();
      if (!to?.title) return;
      el = to;
      text = to.title;
      to.title = '';
      if (!to.textContent?.trim() && !to.getAttribute('aria-label')) to.setAttribute('aria-label', text);
      timer = window.setTimeout(() => {
        if (!el?.isConnected) return;
        const r = el.getBoundingClientRect();
        const up = r.top > 60;
        setTip({ text, x: Math.min(innerWidth - 150, Math.max(150, r.left + r.width / 2)), y: up ? r.top - 8 : r.bottom + 8, up });
      }, 260);
    };
    const out = (e: MouseEvent) => {
      if (el && !el.contains(e.relatedTarget as Node)) off();
    };
    document.addEventListener('mouseover', on);
    document.addEventListener('mouseout', out);
    document.addEventListener('focusin', on);
    document.addEventListener('focusout', off);
    document.addEventListener('pointerdown', off);
    window.addEventListener('scroll', off, true);
    return () => {
      off();
      document.removeEventListener('mouseover', on);
      document.removeEventListener('mouseout', out);
      document.removeEventListener('focusin', on);
      document.removeEventListener('focusout', off);
      document.removeEventListener('pointerdown', off);
      window.removeEventListener('scroll', off, true);
    };
  }, []);
  return tip ? (
    <div
      role="tooltip"
      data-slot="tip"
      style={{ left: tip.x, top: tip.y }}
      className={cn(
        'pointer-events-none fixed z-95 max-w-[290px] -translate-x-1/2 animate-fade-in rounded-lg bg-night-2 px-2.5 py-1.5 text-caption leading-normal break-words text-card',
        tip.up && '-translate-y-full',
      )}
    >
      {tip.text}
    </div>
  ) : null;
}
