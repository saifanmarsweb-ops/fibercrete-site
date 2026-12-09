import Image from 'next/image';
import Link from 'next/link';
import ArrowIcon from './ArrowIcon';

const products = [
  {
    name: 'FIBERCRETE — FF',
    type: 'Synthetic Fibrillated Mesh Fiber',
    tagline: 'Magic mesh.',
    image: 'product-img1.jpg',
    href: 'fibrillate-ff.html',
    alt: 'Fibercrete FF fibrillated fiber product',
  },
  {
    name: 'FIBERCRETE — MF',
    type: 'Synthetic Monofilament Fiber',
    tagline: 'Your plaster partner.',
    image: 'product-img2.jpg',
    href: 'fibrillate-mf.html',
    alt: 'Fibercrete MF monofilament fiber product',
  },{
    name: 'FIBERCRETE — WF',
    type: 'Waved Micro Fiber',
    tagline: 'Mega reinfocercement.',
    image: 'product-img3.jpg',
    href: 'fibercrete-wf.html',
    alt: 'Fibercrete FF fibrillated fiber product',
  },
];

export default function OfferingsSection() {
  return (
    <section className="offerings-section" id="offerings" aria-labelledby="offerings-title">
      <div className="offerings-section__inner">
        <div className="offerings-section__intro" data-reveal-group>
          <div className="offerings-section__heading">
            <p className="section-eyebrow section-eyebrow--light" data-reveal>
              <span className="section-eyebrow__mark" aria-hidden="true" />
              Our offerings
            </p>
            <h2 id="offerings-title" data-reveal>
              Your ideas.
              <span>Our expertise.</span>
            </h2>
          </div>
          <div className="offerings-section__content">
            <p className="offerings-section__description" data-reveal>
              A considered range of fiber solutions, engineered for the demands
              of modern concrete.
            </p>
            <Link
              className="text-link text-link--light"
              href="https://www.fibercrete.in/contact-us.html"
              target="_blank"
              rel="noreferrer"
              data-reveal
            >
              Find the right fiber <ArrowIcon />
            </Link>
          </div>
        </div>

        <div className="offerings-section__list">
          {products.map((product, index) => (
            <article
              className="product-card"
              key={product.name}
              data-reveal-group
            >
              <a
                className="product-card__image"
                href={`https://www.fibercrete.in/${product.href}`}
                target="_blank"
                rel="noreferrer"
                aria-label={`Learn about ${product.name}`}
                data-reveal
              >
                <Image
                  src={`https://www.fibercrete.in/images/${product.image}`}
                  alt={product.alt}
                  fill
                  sizes="(max-width: 800px) 100vw, 50vw"
                />
                <span className="product-card__number">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="product-card__image-link">
                  <ArrowIcon />
                </span>
              </a>
              <div className="product-card__details" data-reveal>
                <div>
                  <h3>{product.name}</h3>
                  <p>{product.type}</p>
                </div>
                <span>{product.tagline}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
