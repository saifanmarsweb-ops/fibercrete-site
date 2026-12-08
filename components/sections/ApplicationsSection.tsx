'use client';

import ArrowIcon from './ArrowIcon';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const applicationsPageHref = 'https://www.fibercrete.in/applications.html';

const applications = [
  {
    number: '01',
    title: 'Paving',
    description:
      'Fibre reinforcement helps control cracking and support post-crack performance in concrete pavements for roads, yards and hardstanding. Fibre type and dosage are selected to suit the pavement design and traffic demands.',
    image: '/images/applications/Paving.webp',
  },
  {
    number: '02',
    title: 'Mining',
    description:
      'Macro synthetic fibres provide distributed reinforcement in sprayed concrete used for mine development and ground support. They can improve toughness and post-crack behaviour in demanding underground conditions.',
    image: '/images/applications/Mining.webp',
  },
  {
    number: '03',
    title: 'Flooring',
    description:
      'Fibre-reinforced concrete is used in industrial and commercial floors to support crack control and post-crack performance. Fibre choice and slab design can be tailored to the expected loads, joint layout and finish.',
    image: '/images/applications/Flooring.webp',
  },
  {
    number: '04',
    title: 'Precast',
    description:
      'Fibres can simplify reinforcement in selected precast elements, including tunnel segments and drainage products. Consistent batching and fibre distribution support efficient production and repeatable component quality.',
    image: '/images/applications/Precast.webp',
  },
  {
    number: '05',
    title: 'Shotcrete',
    description:
      'Fibre-reinforced shotcrete places distributed reinforcement throughout sprayed linings and support structures. It can improve toughness and residual capacity, while reducing the need to install mesh in suitable designs.',
    image: '/images/applications/Shotcrete.webp',
  },
  {
    number: '06',
    title: 'Tunnelling',
    description:
      "Fibres reinforce tunnel linings and precast segments to help manage cracking and provide post-crack support. Each system is specified to meet the project's design, exposure and performance requirements.",
    image: '/images/applications/Tunnelling.webp',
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
            href={applicationsPageHref}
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
              href={applicationsPageHref}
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
