import Image from 'next/image';
import ArrowIcon from './ArrowIcon';

const mediaItems = [
  {
    title: 'News',
    image: 'event-img2.jpg',
    alt: 'Fibercrete in the construction and concrete industry',
    className: 'media-card--feature',
  },
  {
    title: 'Events',
    image: 'event-img1.jpg',
    alt: 'Fibercrete at an industry event',
    className: 'media-card--events',
  },
  {
    title: 'R & D Updates',
    image: 'event-img3.jpg',
    alt: 'Fibercrete research and development',
    className: 'media-card--research',
  },
];

export default function MediaSection() {
  return (
    <section className="media-section" aria-labelledby="media-title">
      <div className="media-section__inner">
        <div className="media-section__heading" data-reveal-group>
          <p className="section-eyebrow" data-reveal>
            <span className="section-eyebrow__mark" aria-hidden="true" />
            Latest from Fibercrete
          </p>
          <h2 id="media-title" data-reveal>
            Media
          </h2>
        </div>

        <div className="media-grid" data-reveal-group>
          {mediaItems.map((item) => (
            <a
              className={`media-card ${item.className}`}
              href="https://www.fibercrete.in/media.html"
              target="_blank"
              rel="noreferrer"
              key={item.title}
              data-reveal
            >
              <span className="media-card__image">
                <Image
                  src={`https://www.fibercrete.in/images/${item.image}`}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 58vw"
                />
              </span>
              <span className="media-card__footer">
                <strong>{item.title}</strong>
                <span className="media-card__arrow" aria-hidden="true">
                  <ArrowIcon />
                </span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
