'use client';

import { useEffect, useState } from 'react';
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
  const [visibleCount, setVisibleCount] = useState(3);
  const lastIndex = testimonials.length - visibleCount;

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1024px)');
    const tablet = window.matchMedia(
      '(min-width: 641px) and (max-width: 1023px)',
    );

    const updateVisibleCount = () => {
      const count = desktop.matches ? 3 : tablet.matches ? 2 : 1;
      setVisibleCount(count);
      setActiveIndex((index) =>
        Math.min(index, testimonials.length - count),
      );
    };

    updateVisibleCount();
    desktop.addEventListener('change', updateVisibleCount);
    tablet.addEventListener('change', updateVisibleCount);

    return () => {
      desktop.removeEventListener('change', updateVisibleCount);
      tablet.removeEventListener('change', updateVisibleCount);
    };
  }, []);

  const changeSlide = (offset: 1 | -1) => {
    setActiveIndex((index) =>
      Math.min(lastIndex, Math.max(0, index + offset)),
    );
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
          <div className="testimonial-viewport">
            <div
              className="testimonial-track"
              id="testimonial-cards"
              style={{
                transform: `translateX(-${(activeIndex * 100) / testimonials.length}%)`,
              }}
            >
              {testimonials.map((testimonial, index) => (
                <div
                  className="testimonial-slide"
                  key={testimonial.name}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${index + 1} of ${testimonials.length}`}
                  aria-hidden={
                    index < activeIndex || index >= activeIndex + visibleCount
                  }
                >
                  <figure className="testimonial">
                    <blockquote>{testimonial.quote}</blockquote>
                    <figcaption>
                      <strong>{testimonial.name}</strong>
                      <span>{testimonial.role}</span>
                    </figcaption>
                  </figure>
                </div>
              ))}
            </div>
          </div>

          <div className="testimonial-controls">
            <span
              className="testimonial-controls__count"
              aria-live="polite"
              aria-atomic="true"
            >
              {String(activeIndex + 1).padStart(2, '0')}
              <span> / {String(testimonials.length).padStart(2, '0')}</span>
            </span>
            <div className="testimonial-controls__buttons">
              <button
                type="button"
                aria-label="Previous testimonial"
                aria-controls="testimonial-cards"
                disabled={activeIndex === 0}
                onClick={() => changeSlide(-1)}
              >
                <ArrowIcon />
              </button>
              <button
                type="button"
                aria-label="Next testimonial"
                aria-controls="testimonial-cards"
                disabled={activeIndex === lastIndex}
                onClick={() => changeSlide(1)}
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
