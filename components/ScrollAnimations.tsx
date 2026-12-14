'use client';

import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function ScrollAnimations() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const groups = gsap.utils.toArray<HTMLElement>('[data-reveal-group]');

      groups.forEach(group => {
        if (group.getBoundingClientRect().top <= window.innerHeight * 0.88) return;

        const targets = Array.from(
          group.querySelectorAll<HTMLElement>('[data-reveal]'),
        );
        if (group.matches('[data-reveal]')) targets.unshift(group);
        if (!targets.length) return;

        gsap.fromTo(
          targets,
          { autoAlpha: 0, y: 18 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.7,
            ease: 'power2.out',
            stagger: 0.08,
            immediateRender: false,
            clearProps: 'opacity,visibility,transform',
            scrollTrigger: {
              trigger: group,
              start: 'top 88%',
              once: true,
            },
          },
        );
      });
    });

    return () => media.revert();
  }, []);

  return null;
}
