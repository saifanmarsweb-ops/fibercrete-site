'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ArrowIcon from './ArrowIcon';

const applications = [
  {
    title: 'Paving',
    category: 'Roads and infrastructure',
    description:
      'Fibre reinforcement for concrete pavements, roads, yards and hardstanding.',
    image: '/images/applications/Paving.webp',
    alt: 'Concrete paving application',
  },
  {
    title: 'Mining',
    category: 'Underground support',
    description:
      'Distributed reinforcement for sprayed concrete in demanding underground conditions.',
    image: '/images/applications/Mining.webp',
    alt: 'Fiber-reinforced concrete used in mining',
  },
  {
    title: 'Flooring',
    category: 'Industrial floors',
    description:
      'Fibre-reinforced concrete for industrial and commercial floor slabs.',
    image: '/images/applications/Flooring.webp',
    alt: 'Industrial concrete flooring',
  },
  {
    title: 'Precast',
    category: 'Concrete components',
    description:
      'Fibre reinforcement for selected precast elements and repeatable production.',
    image: '/images/applications/Precast.webp',
    alt: 'Precast concrete application',
  },
  {
    title: 'Shotcrete',
    category: 'Sprayed concrete',
    description:
      'Fibre-reinforced shotcrete for sprayed linings and support structures.',
    image: '/images/applications/Shotcrete.webp',
    alt: 'Shotcrete concrete application',
  },
  {
    title: 'Tunnelling',
    category: 'Tunnel linings',
    description:
      'Fibre reinforcement for tunnel linings and precast segments.',
    image: '/images/applications/Tunnelling.webp',
    alt: 'Concrete tunnel lining application',
  },
];

export default function AppScrollSection() {
  const pinRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const pin = pinRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!pin || !viewport || !track) return;

    const media = gsap.matchMedia();
    media.add(
      '(min-width: 769px) and (prefers-reduced-motion: no-preference)',
      () => {
        const getDistance = () =>
          Math.max(0, track.scrollWidth - viewport.clientWidth);
        if (getDistance() === 0) return;

        viewport.classList.add('app-scroll-viewport--pinned');
        gsap.to(track, {
          x: () => -getDistance(),
          ease: 'none',
          scrollTrigger: {
            trigger: pin,
            start: 'top top+=68',
            end: () => `+=${getDistance()}`,
            pin,
            pinSpacing: true,
            scrub: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        return () => {
          viewport.classList.remove('app-scroll-viewport--pinned');
        };
      },
    );

    return () => media.revert();
  }, []);

  return (
    <section
      className="app-scroll-section"
      aria-labelledby="app-scroll-title"
    >
      <div className="app-scroll-inner">
        <div className="app-scroll-heading" data-reveal-group>
          <p className="section-eyebrow" data-reveal>
            <span className="section-eyebrow__mark" aria-hidden="true" />
            Applications in focus
          </p>
          <h2 id="app-scroll-title" data-reveal>
            Built for real-world demands.
            <span>Across diverse industries.</span>
          </h2>
          <p data-reveal>
            From pavements and industrial floors to underground works, fibre
            reinforcement can be specified for a wide range of concrete
            applications.
          </p>
          <Link
            className="text-link text-link--light app-scroll-link"
            href="#applications"
            data-reveal
          >
            Explore all applications <ArrowIcon />
          </Link>
        </div>

        <div className="app-scroll-pin" ref={pinRef}>
          <div
            className="app-scroll-viewport"
            ref={viewportRef}
            role="region"
            aria-label="Fibercrete application highlights"
            tabIndex={0}
          >
            <div className="app-scroll-track" ref={trackRef}>
              {applications.map((application, index) => (
                <Link
                  className="app-scroll-card"
                  href="#applications"
                  aria-label={`Learn about ${application.title} applications`}
                  key={application.title}
                  data-reveal
                >
                  <span className="app-scroll-card__image">
                    <Image
                      src={application.image}
                      alt={application.alt}
                      fill
                      sizes="(max-width: 768px) 78vw, (max-width: 1280px) 30vw, 380px"
                    />
                    <span className="app-scroll-card__number">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="app-scroll-card__arrow" aria-hidden="true">
                      <ArrowIcon />
                    </span>
                  </span>
                  <div className="app-scroll-card__content">
                    <span className="app-scroll-card__eyebrow">
                      {application.category}
                    </span>
                    <h3>{application.title}</h3>
                    <p>{application.description}</p>
                    <span className="app-scroll-card__more">
                      View application <ArrowIcon />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
