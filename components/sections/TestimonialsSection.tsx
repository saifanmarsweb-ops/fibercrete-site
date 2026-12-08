'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import ArrowIcon from './ArrowIcon';

const testimonials = [
  {
    quote:
      'We would like to appreciate your service for the continuous supply of Synthetic Fibers for our RMC Plants at various locations in India. And we would like to thank the entire Kalyani team for all their major and minor contributions for the same.',
    name: 'Sangamesh Bhama Shetty',
    role: 'Production Officer, ACC Limited RMX Division',
  },
  {
    quote:
      'We appreciate M/s Kalyani Polymers Pvt Ltd. for maintaining quality and timely completion of the delivery job and for their professional approach. We do not hesitate to recommend them for future upcoming construction projects.',
    name: 'Rajesh K A',
    role: 'Purchase Manager, Neptune Readymix Concrete Pvt Ltd',
  },
  {
    quote:
      'The supply of Fibers made us very well managed with appropriate quality control to our entire satisfaction. They are fully equipped with a state of art manufacturing unit, quality unit and delivery system.',
    name: 'Chethan',
    role: 'Head-Quality Control, Qcrete Readymix Concrete Pvt Ltd',
  },
  {
    quote:
      'Finally we found a better product from Kalyani Polymers Pvt Ltd. Keep continuing the same...',
    name: 'Manohar S',
    role: 'QC Manager, ACC CONCRETE LTD.',
  },
  {
    quote:
      "Great experience with Fibercrete and it's very nice dealing with Kalyani Polymers Pvt Ltd.",
    name: 'Varuna',
    role: 'Admin Manager, Road Building International Pvt Ltd',
  },
  {
    quote:
      'We are using Fibercrete Macro Fibers for all our projects. We appreciate them for maintaining quality products. On an overall note, a well structured organisation with most supportive staff.',
    name: 'Jayasri C',
    role: 'Managing Director, Jayasree Techno Solutions',
  },
  {
    quote:
      'The innovation and excellence of FIBERCRETE products and their team has been exceptional and we have no regrets whatsoever and wishing KPPL all the best.',
    name: 'Mitesh Bharadwaj',
    role: 'Business Head, Avaneesh Buildcare',
  },
];

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const quoteRef = useRef<HTMLElement>(null);
  const testimonial = testimonials[activeIndex];

  useEffect(() => {
    const quote = quoteRef.current;
    if (!quote) return;

    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        quote,
        { autoAlpha: 0, y: 12 },
        { autoAlpha: 1, y: 0, duration: 0.4, ease: 'power2.out' },
      );
    });

    return () => media.revert();
  }, [activeIndex]);

  const showPrevious = () => {
    setActiveIndex((index) => (index - 1 + testimonials.length) % testimonials.length);
  };

  const showNext = () => {
    setActiveIndex((index) => (index + 1) % testimonials.length);
  };

  return (
    <section
      className="testimonials-section"
      aria-labelledby="testimonials-title"
    >
      <div className="testimonials-section__inner">
        <div className="testimonials-section__heading" data-reveal-group>
          <p className="section-eyebrow" data-reveal>
            <span className="section-eyebrow__mark" aria-hidden="true" />
            Trusted partnerships
          </p>
          <h2 id="testimonials-title" data-reveal>
            Clients <span>speak.</span>
          </h2>
        </div>

        <div className="testimonial-panel">
          <figure
            className="testimonial"
            id="testimonial-quote"
            aria-live="polite"
            ref={quoteRef}
          >
            <blockquote>{testimonial.quote}</blockquote>
            <figcaption>
              <strong>{testimonial.name}</strong>
              <span>{testimonial.role}</span>
            </figcaption>
          </figure>

          <div className="testimonial-controls">
            <span className="testimonial-controls__count" aria-hidden="true">
              {String(activeIndex + 1).padStart(2, '0')}
              <span> / {String(testimonials.length).padStart(2, '0')}</span>
            </span>
            <div className="testimonial-controls__buttons">
              <button
                type="button"
                aria-label="Previous testimonial"
                aria-controls="testimonial-quote"
                onClick={showPrevious}
              >
                <ArrowIcon />
              </button>
              <button
                type="button"
                aria-label="Next testimonial"
                aria-controls="testimonial-quote"
                onClick={showNext}
              >
                <ArrowIcon />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
