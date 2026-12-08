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
