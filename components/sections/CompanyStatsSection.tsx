'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const statistics = [
  { value: 31, label: 'Years in Industry' },
  { value: 57, label: 'Exporting Countries' },
  { value: 318, label: 'Client Locations' },
  { value: 1742, label: 'Successful Projects' },
];

export default function CompanyStatsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    if (!section) return;

    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const context = gsap.context(() => {
        const counters = gsap.utils.toArray<HTMLElement>('[data-count]');

        ScrollTrigger.create({
          trigger: section,
          start: 'top 80%',
          once: true,
          onEnter: () => {
            counters.forEach((counter) => {
              const target = Number(counter.dataset.count);
              const value = { current: 0 };

              counter.textContent = '0';
              gsap.to(value, {
                current: target,
                duration: 1.6,
                ease: 'power2.out',
                onUpdate: () => {
                  counter.textContent = Math.round(value.current).toLocaleString(
                    'en-US',
                  );
                },
              });
            });
          },
        });
      }, section);

      return () => context.revert();
    });

    return () => media.revert();
  }, []);

  return (
    <section
      className="company-stats-section"
      aria-label="Fibercrete at a glance"
      ref={sectionRef}
    >
      <div className="company-stats-section__globe" aria-hidden="true">
        <svg viewBox="0 0 400 400" focusable="false">
          <defs>
            <radialGradient id="company-globe-surface" cx="34%" cy="28%" r="74%">
              <stop offset="0%" stopColor="#52bde4" />
              <stop offset="62%" stopColor="#176b9c" />
              <stop offset="100%" stopColor="#0d3458" />
            </radialGradient>
            <clipPath id="company-globe-clip">
              <circle cx="200" cy="200" r="166" />
            </clipPath>
          </defs>
          <circle
            className="company-stats-globe__surface"
            cx="200"
            cy="200"
            r="166"
            fill="url(#company-globe-surface)"
          />
          <g clipPath="url(#company-globe-clip)">
            <g className="company-stats-globe__rotation">
              <g className="company-stats-globe__land">
                <path d="m75 137 15-24 26-9 22-18 25 4 14 17 20 5 8 19-11 17-17 8-7 21-19 8-10 19-24-5-8-17-20-4-12-19-17-4z" />
                <path d="m170 226 22 7 11 22-5 24-13 22-9 31-13-7-7-24-14-19 5-24 11-18z" />
                <path d="m202 124 22-17 24 6 19-13 33 8 18 18 28 5 9 17-17 15-22-3-15 16-21-5-16 13-21-8-14 17-17-8-13-21-20-7-5-17z" />
                <path d="m223 195 19-5 15 13 4 24-11 24-9 31-16 24-14-10-4-27-12-20 4-28 12-17z" />
                <path d="m301 276 19-9 22 8 9 16-13 15-21 2-17-13z" />
              </g>
              <g className="company-stats-globe__graticule">
                <ellipse cx="200" cy="200" rx="56" ry="165" />
                <ellipse cx="200" cy="200" rx="112" ry="165" />
                <path d="M37 200h326M50 145c84 39 216 39 300 0M50 255c84-39 216-39 300 0" />
                <path d="M71 101c71 34 187 34 258 0M71 299c71-34 187-34 258 0" />
              </g>
            </g>
          </g>
          <circle
            className="company-stats-globe__outline"
            cx="200"
            cy="200"
            r="166"
          />
        </svg>
      </div>
      <div className="company-stats-section__inner" data-reveal-group>
        {statistics.map((statistic, index) => (
          <div
            className="company-stat"
            key={statistic.label}
            data-reveal
          >
            <span className="company-stat__index">
              {String(index + 1).padStart(2, '0')}
            </span>
            <span className="company-stat__value" data-count={statistic.value}>
              {statistic.value.toLocaleString('en-US')}
            </span>
            <h2>{statistic.label}</h2>
          </div>
        ))}
      </div>
    </section>
  );
}
