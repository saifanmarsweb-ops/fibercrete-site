'use client';

import { useEffect, useRef, useState } from 'react';

export default function BackToTopButton() {
  const [isVisible, setIsVisible] = useState(false);
  const progressRef = useRef<SVGCircleElement>(null);

  useEffect(() => {
    let wasVisible = false;
    const updateVisibility = () => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        maxScroll > 0 ? Math.min(window.scrollY / maxScroll, 1) : 0;
      if (progressRef.current) {
        progressRef.current.style.strokeDashoffset = `${100 * (1 - progress)}`;
      }

      const shouldBeVisible = window.scrollY > 400;
      if (shouldBeVisible !== wasVisible) {
        wasVisible = shouldBeVisible;
        setIsVisible(shouldBeVisible);
      }
    };

    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });
    window.addEventListener('resize', updateVisibility);

    return () => {
      window.removeEventListener('scroll', updateVisibility);
      window.removeEventListener('resize', updateVisibility);
    };
  }, []);

  const scrollToTop = () => {
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 'auto'
      : 'smooth';
    window.scrollTo({ top: 0, behavior });
  };

  return (
    <button
      className={`back-to-top${isVisible ? ' back-to-top--visible' : ''}`}
      type="button"
      aria-label="Back to top"
      aria-hidden={!isVisible}
      tabIndex={isVisible ? 0 : -1}
      onClick={scrollToTop}
    >
      <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <circle
          className="back-to-top__progress-track"
          cx="24"
          cy="24"
          r="21"
          pathLength="100"
        />
        <circle
          className="back-to-top__progress"
          cx="24"
          cy="24"
          r="21"
          pathLength="100"
          strokeDasharray="100"
          strokeDashoffset="100"
          transform="rotate(-90 24 24)"
          ref={progressRef}
        />
        <path
          d="M24 33V15m-8 8 8-8 8 8"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
