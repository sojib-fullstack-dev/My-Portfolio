'use client';
import * as React from 'react';
export function CursorChip() {
  const ref = React.useRef<HTMLDivElement | null>(null);
  const [label, setLabel] = React.useState('</>');
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const onMove = (e: MouseEvent) => {
      el.style.transform = `translate3d(${e.clientX + 16}px, ${e.clientY + 16}px, 0)`;
      el.style.opacity = '1';
      const t = e.target as HTMLElement;
      setLabel(t.closest('#projects') ? 'VIEW' : '</>');
    };
    const onLeave = () => { el.style.opacity = '0'; };
    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => { window.removeEventListener('mousemove', onMove); document.removeEventListener('mouseleave', onLeave); };
  }, []);
  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[120] bg-black px-2 py-1 font-mono text-[11px] font-bold text-white opacity-0 transition-opacity duration-150">
      {label}
    </div>
  );
}
