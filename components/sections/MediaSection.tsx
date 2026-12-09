import Image from 'next/image';
import ArrowIcon from './ArrowIcon';

const newsItems = [
  {
    title: 'Fiber Reinforced Concrete for Crack Reduction',
    source: 'Constro Facilitator',
    date: 'Jan 7, 2020',
    dateTime: '2020-01-07',
    description:
      'A feature on how fiber reinforcement helps control cracking in concrete.',
    image: '/images/media/news-img-1.jpg',
    alt: 'Cracked concrete surface featured in the article',
    href: 'https://www.fibercrete.in/images/news/Fiber-Reinforced-concrete-for-crack-reduction.pdf',
  },
  {
    title: 'The Use of Concrete Fiber for Construction',
    source: 'Constro Facilitator',
    date: 'Dec 6, 2020',
    dateTime: '2020-12-06',
    description:
      'An article about the role of concrete fibers in construction.',
    image: '/images/media/news-img-2.jpg',
    alt: 'Fibers visible in a concrete sample',
    href: 'https://www.fibercrete.in/images/news/The-use-of-concrete-fiber-for-construction.pdf',
  },
];

const mediaHighlights = [
  {
    title: 'Events',
    image: '/images/media/events-biec.jpg',
    alt: 'Fibercrete exhibition stand at the Bangalore International Exhibition Center',
    className: 'media-card--events',
  },
  {
    title: 'R & D Updates',
    image: '/images/media/rnd-update-1.jpg',
    alt: 'Fibercrete drilling fluid fiber research application',
    className: 'media-card--research',
  },
];

const mediaPageUrl = 'https://www.fibercrete.in/media.html';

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
          <a
            className="media-section__all-link"
            href={mediaPageUrl}
            target="_blank"
            rel="noreferrer"
            data-reveal
          >
            View all media <ArrowIcon />
          </a>
        </div>

        <div className="media-grid" data-reveal-group>
          <div className="media-highlights" aria-label="Events and research updates">
            {mediaHighlights.map((item) => (
              <a
                className={`media-card media-highlight-card ${item.className}`}
                href={mediaPageUrl}
                target="_blank"
                rel="noreferrer"
                key={item.title}
                data-reveal
              >
                <span className="media-card__image">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 900px) 100vw, 30vw"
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

          <div className="media-news-column">
            <h3 className="media-news-column__title" data-reveal>
              News
            </h3>
            <div className="media-news-list">
              {newsItems.map((item) => (
                <article className="media-news-card" key={item.title} data-reveal>
                  <a
                    className="media-news-card__image"
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Read ${item.title}`}
                  >
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 900px) 100vw, 22vw"
                    />
                  </a>
                  <div className="media-news-card__content">
                    <div className="media-card__meta">
                      <span>{item.source}</span>
                      <time dateTime={item.dateTime}>{item.date}</time>
                    </div>
                    <h4>
                      <a href={item.href} target="_blank" rel="noreferrer">
                        {item.title}
                      </a>
                    </h4>
                    <p>{item.description}</p>
                    <a
                      className="media-card__read"
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Read article <ArrowIcon />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
