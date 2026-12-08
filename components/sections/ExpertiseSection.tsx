import BenefitIcon, { type BenefitIconName } from './BenefitIcon';

const benefits: {
  number: string;
  title: string;
  description: string;
  icon: BenefitIconName;
}[] = [
  {
    number: '01',
    title: '3D Reinforcement',
    description:
      'Fibers reinforce structural elements across the X, Y, and Z planes.',
    icon: 'reinforcement',
  },
  {
    number: '02',
    title: 'Cohesion of Mix',
    description:
      'Fibers blend uniformly with concrete ingredients during mixing.',
    icon: 'cohesion',
  },
  {
    number: '03',
    title: 'Corrosion Resistance',
    description:
      'Fibers can reduce steel consumption and its associated corrosion.',
    icon: 'corrosion',
  },
  {
    number: '04',
    title: 'Crack Control',
    description:
      'Fibers help hold concrete in position and limit cracks caused by moisture changes.',
    icon: 'crack-control',
  },
  {
    number: '05',
    title: 'Durability',
    description:
      "Fibers help enhance concrete's physical and mechanical properties.",
    icon: 'durability',
  },
  {
    number: '06',
    title: 'Enhance Finish',
    description:
      'Fibers help create a uniform surface texture that is easier to finish.',
    icon: 'finish',
  },
  {
    number: '07',
    title: 'Speed of Construction',
    description:
      'Fiber reinforcement can simplify construction and reduce reliance on rebar, manpower, and machinery.',
    icon: 'construction',
  },
  {
    number: '08',
    title: 'Light Weight',
    description:
      'Fibers are lightweight, easy to handle, and convenient to transport to construction sites.',
    icon: 'lightweight',
  },
];

export default function ExpertiseSection() {
  return (
    <section className="expertise-section" aria-labelledby="expertise-title">
      <div className="expertise-section__inner">
        <div className="expertise-section__heading" data-reveal-group>
          <p className="section-eyebrow" data-reveal>
            <span className="section-eyebrow__mark" aria-hidden="true" />
            The Fibercrete difference
          </p>
          <h2 id="expertise-title" data-reveal>
            Why <span>FIBERCRETE</span>
          </h2>
          <p className="expertise-section__lead" data-reveal>
            Discover how fiber reinforcement can support concrete performance,
            finish, and construction.
          </p>
        </div>

        <div className="expertise-grid" data-reveal-group>
          {benefits.map((benefit) => (
            <article
              className="expertise-card"
              key={benefit.number}
              data-reveal
            >
              <span className="expertise-card__number">{benefit.number}</span>
              <div className="expertise-card__icon" aria-hidden="true">
                <BenefitIcon name={benefit.icon} />
              </div>
              <h3>{benefit.title}</h3>
              <p>{benefit.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
