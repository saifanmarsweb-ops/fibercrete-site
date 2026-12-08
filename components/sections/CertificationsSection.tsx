import Image from 'next/image';

const certificationColumns = [
  ['1', '8', '2', '10'],
  ['5', '9', '3'],
  ['7', '6', '11'],
];

export default function CertificationsSection() {
  return (
    <section
      className="certifications-section"
      aria-labelledby="certifications-title"
    >
      <div className="certifications-section__inner">
        <div className="certifications-section__copy" data-reveal-group>
          <p className="section-eyebrow" data-reveal>
            <span className="section-eyebrow__mark" aria-hidden="true" />
            Designed with confidence
          </p>
          <h2 id="certifications-title" data-reveal>
            The standard in
            <span>fibre-reinforced concrete design.</span>
          </h2>
          <p data-reveal>
            Fibre-reinforced concrete is a trusted reinforcement solution
            across construction. Macro synthetic fibres support
            high-performance, lower-carbon concrete design.
          </p>
          <p data-reveal>
            Fibercrete brings research, testing, and real-world experience
            together to support design decisions against international standards
            and guidelines.
          </p>
        </div>

        <div
          className="certification-marquee"
          role="group"
          aria-label="Fibercrete certifications and standards"
        >
          {certificationColumns.map((column, columnIndex) => (
            <div
              className={`certification-marquee__column certification-marquee__column--${columnIndex + 1}`}
              key={column.join('-')}
            >
              <div className="certification-marquee__track">
                {[0, 1].map((copy) => (
                  <div
                    className="certification-marquee__group"
                    key={copy}
                    aria-hidden={copy === 1}
                  >
                    {column.map((logo) => (
                      <div
                        className="certification-logo"
                        key={`${copy}-${logo}`}
                      >
                        <Image
                          src={`https://www.fibercrete.in/images/certification/${logo}.jpg`}
                          alt={copy === 0 ? `Fibercrete certification ${logo}` : ''}
                          width={180}
                          height={100}
                          sizes="(max-width: 640px) 28vw, 180px"
                        />
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
