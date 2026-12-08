'use client';

import ArrowIcon from './ArrowIcon';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const applications = [
  {
    number: '01',
    title: 'Paving',
    description: 'Durable, crack-resistant concrete for roads and hardstanding.',
    image: 'https://barchip.com/wp-content/uploads/2016/07/Concrete-Paving-with-EPCs-Synthetic-Fibre-Reinforcement-5_web.jpg',
    href: 'https://barchip.com/fiber-reinforced-concrete-for-paving/',
  },
  {
    number: '02',
    title: 'Mining',
    description: 'Reliable fibre reinforcement for demanding ground support.',
    image: 'https://barchip.com/wp-content/uploads/2016/07/mining2.jpg',
    href: 'https://barchip.com/fiber-shotcrete-reinforcement-mining/',
  },
  {
    number: '03',
    title: 'Flooring',
    description: 'Consistent performance for industrial and commercial floors.',
    image: 'https://barchip.com/wp-content/uploads/2026/06/fibre-reinforced-concrete-flooring.jpg',
    href: 'https://barchip.com/fiber-concrete-reinforcement-tr34-flooring/',
  },
  {
    number: '04',
    title: 'Precast',
    description: 'Reinforcement for repeatable, high-quality precast elements.',
    image: 'https://barchip.com/wp-content/uploads/2016/08/EPC-Synthetic-Fibre-Reinforced-Precast-Concrete-Tunnel-Segments-1.jpg',
    href: 'https://barchip.com/fiber-reinforced-precast-concrete/',
  },
  {
    number: '05',
    title: 'Shotcrete',
    description: 'Three-dimensional support for sprayed concrete applications.',
    image: 'https://barchip.com/wp-content/uploads/2024/02/BarChip-Fibre-Cross-River-Rail-Shotcrete-Lining-2.jpg',
    href: 'https://barchip.com/fibre-reinforced-shotcrete/',
  },
  {
    number: '06',
    title: 'Tunnelling',
    description: 'Corrosion-free reinforcement for tunnel linings and infrastructure.',
    image: 'https://barchip.com/wp-content/uploads/2024/10/TUNNELLING.webp',
    href: 'https://barchip.com/fiber-reinforced-tunnel-linings/',
  },
];

export default function ApplicationsSection() {
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const media = gsap.matchMedia();
    media.add(
      '(prefers-reduced-motion: no-preference)',
      () => {
        const list = listRef.current;
        if (!list) return;

        const cards = list.querySelectorAll<HTMLElement>('.applications-card');

        cards.forEach((card, index) => {
          const imageFrame = card.querySelector<HTMLElement>(
            '.applications-card__image',
          );
          const image = card.querySelector<HTMLElement>(
            '.applications-card__image img',
          );
          const content = card.querySelector<HTMLElement>(
            '.applications-card__content',
          );
          if (!imageFrame || !image || !content) return;

          gsap.fromTo(
            imageFrame,
            { clipPath: 'inset(8% 8% 8% 8% round 20px)' },
            {
              clipPath: 'inset(0% 0% 0% 0% round 20px)',
              duration: 1.1,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 78%',
                once: true,
              },
            },
          );

          gsap.fromTo(
            content,
            { autoAlpha: 0, x: index % 2 === 0 ? 32 : -32 },
            {
              autoAlpha: 1,
              x: 0,
              duration: 0.8,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 72%',
                once: true,
              },
            },
          );

          gsap.fromTo(
            image,
            { scale: 1.12, yPercent: -4 },
            {
              scale: 1,
              yPercent: 4,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            },
          );
        });
      },
    );

    return () => media.revert();
  }, []);

  return (
    <section
      className="applications-section"
      id="applications"
      aria-labelledby="applications-title"
    >
      <div className="applications-section__glow" aria-hidden="true" />
      <div className="applications-section__inner">
        <div className="applications-section__heading" data-reveal-group>
          <p className="section-eyebrow section-eyebrow--light" data-reveal>
            <span className="section-eyebrow__mark" aria-hidden="true" />
            Built for every application
          </p>
          <h2 id="applications-title" data-reveal>
            Fibre concrete,
            <span>used across all industries.</span>
          </h2>
          <p data-reveal>
            Fibre concrete reinforcement is used in nearly every sector of the
            construction industry. If it is made from concrete, Fibercrete can
            reinforce it.
          </p>
          <Link
            className="text-link text-link--light applications-section__link"
            href="https://barchip.com/core-applications-of-macro-synthetic-fibre-reinforced-concrete/"
            target="_blank"
            rel="noreferrer"
            data-reveal
          >
            Explore all applications <ArrowIcon />
          </Link>
        </div>

        <div className="applications-list" ref={listRef}>
          {applications.map((application) => (
            <Link
              className="applications-card"
              href={application.href}
              target="_blank"
              rel="noreferrer"
              aria-label={`Learn about fiber-reinforced concrete for ${application.title}`}
              key={application.title}
            >
              <div className="applications-card__image">
                <Image
                  src={application.image}
                  alt={`${application.title} fiber-reinforced concrete application`}
                  fill
                  sizes="(max-width: 640px) 100vw, 56vw"
                />
                <span className="applications-card__number">
                  {application.number}
                </span>
                <span className="applications-card__arrow" aria-hidden="true">
                  <ArrowIcon />
                </span>
              </div>
              <div className="applications-card__content">
                <span className="applications-card__eyebrow">
                  Application {application.number}
                </span>
                <h3>{application.title}</h3>
                <p>{application.description}</p>
                <span className="applications-card__more">
                  View application <ArrowIcon />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
