import Image from 'next/image';
import ArrowIcon from './ArrowIcon';

const aboutPointers = [
  {
    num: '01',
    title: 'The origin story',
    desc: 'A polymer extrusion legacy built over decades.',
    href: 'https://www.fibercrete.in/who-is-fibercete.html',
  },
  {
    num: '02',
    title: 'Infrastructure',
    desc: "Fiber reinforcement for tomorrow's infrastructure.",
    href: 'https://www.fibercrete.in/infrastructure.html',
  },
  {
    num: '03',
    title: 'Quality promise',
    desc: 'ISO 9001-led quality and consistent performance.',
    href: 'https://www.fibercrete.in/infrastructure.html#section3',
  },
  {
    num: '04',
    title: 'Accreditations',
    desc: 'Approvals from trusted industry bodies.',
    href: 'https://www.fibercrete.in/approvals.html',
  },
];

export default function AboutSection() {
  return (
    <section className="about-section" id="about" aria-labelledby="about-title">
      <div className="about-section__inner">
        <div className="about-section__intro" data-reveal-group>
          <p className="section-eyebrow" data-reveal>
            <span className="section-eyebrow__mark" aria-hidden="true" />
            A legacy of better building
          </p>
          <h2 className="about-section__title" id="about-title" data-reveal>
            Built on experience.
            <span>Made for what comes next.</span>
          </h2>
          <p className="about-section__lead" data-reveal>
            From the Kalyani legacy, Fibercrete pairs advanced polymer science
            with practical engineering to reinforce concrete from within.
          </p>
          <a
            className="about-section__legacy"
            href="#"
            target="_blank"
            rel="noreferrer"
            data-reveal
          >
            <span className="about-section__legacy-year">1995</span>
            <span>
              <strong>Rooted in experience</strong>
              <small>Kalyani Polymers&apos; extrusion expertise</small>
            </span>
            <ArrowIcon />
          </a>
        </div>

        <div className="about-section__visual" data-reveal-group>
          <div className="about-section__image-frame" data-reveal>
            <Image
              src="/images/aboutimage2.png"
              alt="A comparison of salt in food and fibers in concrete, beside a concrete plant"
              width={1024}
              height={986}
              priority={false}
              sizes="(max-width: 900px) 100vw, (max-width: 1000px) 48vw, 34vw"
              className="about-section__image"
            />
          </div>
          <div className="about-section__image-copy">
            <span className="about-section__image-label">
              Reinforcement, reimagined
            </span>
            <p className="about-section__image-caption">
              Advanced fibers. Stronger foundations.
            </p>
          </div>
          <span className="about-section__visual-note">
            ENGINEERED FOR THE LONG VIEW
          </span>
        </div>

        <div className="about-section__links" data-reveal-group>
          {aboutPointers.map((pointer) => (
            <a
              className="about-section__link"
              href={pointer.href}
              key={pointer.num}
              target="_blank"
              rel="noreferrer"
              data-reveal
            >
              <span className="about-section__link-number">{pointer.num}</span>
              <span className="about-section__link-copy">
                <strong>{pointer.title}</strong>
                <small>{pointer.desc}</small>
              </span>
              <span className="about-section__link-icon">
                <ArrowIcon />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
