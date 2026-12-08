import Image from 'next/image';

const clientLogos = [
  '/images/clients/client-img4.png',
  '/images/clients/client-img2.png',
  '/images/clients/client-img13.png',
  '/images/clients/client-img9.png',
  '/images/clients/client-img1.png',
  '/images/clients/client-img7.png',
  '/images/clients/client-img6.png',
  '/images/clients/client-img5.png',
  '/images/clients/client-img8.png',
  '/images/clients/client-img2b.png',
  '/images/clients/client-img11.png',
  '/images/clients/client-img3.png',
  '/images/clients/client-img12.png',
];

export default function ClientsSection() {
  return (
    <section className="clients-section" aria-labelledby="clients-title">
      <div className="clients-section__heading" data-reveal-group>
        <p className="section-eyebrow" data-reveal>
          <span className="section-eyebrow__mark" aria-hidden="true" />
          A network built on trust
        </p>
        <h2 id="clients-title" data-reveal>
          Chosen by teams <span>building what matters.</span>
        </h2>
      </div>
      <div
        className="logo-marquee"
        aria-label="Fibercrete client logos"
        data-reveal-group
      >
        {[0, 1].map((copy) => (
          <div
            className="logo-marquee__track"
            key={copy}
            aria-hidden={copy === 1}
          >
            {clientLogos.map((logo, index) => (
              <div
                className="logo-marquee__item"
                key={`${copy}-${logo}`}
                data-reveal
              >
                <Image
                  src={logo}
                  alt={copy === 0 ? `Fibercrete client ${index + 1}` : ''}
                  width={160}
                  height={76}
                  sizes="160px"
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
