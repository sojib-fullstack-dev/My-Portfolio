'use client';

import { useEffect, useState } from 'react';

/**
 * Brief branded intro shown only on the first load of a tab session.
 * The inline script in layout.tsx adds `preloader-skip` to <html> before
 * paint when the intro was already seen or the visitor prefers reduced
 * motion, so this overlay never flashes in those cases. Content underneath
 * is server-rendered as usual; the overlay is fixed, so no layout shift.
 * CSS runs the progress + circular reveal (~1.2s total) even without JS
 * hydration; this component just removes the node afterwards.
 */
export function Preloader() {
  const [state, setState] = useState<'show' | 'leave' | 'gone'>('show');

  useEffect(() => {
    // When skipped, CSS already hides the overlay; the timer still removes it.
    const timer = window.setTimeout(() => setState('gone'), 1300);
    return () => window.clearTimeout(timer);
  }, []);

  if (state === 'gone') return null;

  const skip = () => {
    setState('leave');
    window.setTimeout(() => setState('gone'), 300);
  };

  return (
    <div
      className={`preloader${state === 'leave' ? ' preloader-leave' : ''}`}
      aria-hidden="true"
      onClick={skip}
    >
      <div className="preloader-inner">
        <div className="preloader-photo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/profile-face.jpg" alt="" width={512} height={512} fetchPriority="high" />
          <span className="preloader-ring" />
        </div>
        <p className="preloader-name">
          SAMIUL HASAN <span className="serif">Sojib</span>
        </p>
        <p className="preloader-code">
          <span className="preloader-code-text">$ loading portfolio…</span>
          <span className="preloader-caret" />
        </p>
        <div className="preloader-bar">
          <span />
        </div>
      </div>
    </div>
  );
}
