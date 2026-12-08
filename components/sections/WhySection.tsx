import Link from 'next/link';
import ArrowIcon from './ArrowIcon';
import BenefitIcon, { type BenefitIconName } from './BenefitIcon';

const reasons: {
  title: string;
  description: string;
  icon: BenefitIconName;
}[] = [
  {
    title: 'Three-dimensional reinforcement',
    description:
      'Fibers reinforce structural elements across the X, Y and Z planes.',
    icon: 'reinforcement',
  },
  {
    title: 'A more cohesive mix',
    description: 'Fibers distribute through the mix for consistent reinforcement.',
    icon: 'cohesion',
  },
  {
    title: 'Crack control',
    description: 'Help limit shrinkage cracking as concrete cures and dries.',
    icon: 'crack-control',
  },
  {
    title: 'Corrosion resistance',
    description:
      'Reduce reliance on steel reinforcement and its associated corrosion.',
    icon: 'corrosion',
  },
  {
    title: 'Long-term durability',
    description:
      'Support the physical and mechanical performance of concrete.',
    icon: 'durability',
  },
  {
    title: 'A cleaner finish',
    description:
      'Promote a more uniform surface that is easier to finish.',
    icon: 'finish',
  },
  {
    title: 'Faster construction',
    description:
      'Simplify reinforcement and help reduce labour-intensive steps.',
    icon: 'construction',
  },
  {
    title: 'Lightweight by nature',
    description:
      'Easy to handle, transport and add at the batching stage.',
    icon: 'lightweight',
  },
];

export default function WhySection() {
  return (
    <section
      className="why-section"
      id="why-fibercrete"
      aria-labelledby="why-title"
    >
      <div className="why-section__inner">
        <div className="why-section__intro" data-reveal-group>
          <p className="section-eyebrow section-eyebrow--light" data-reveal>
            <span className="section-eyebrow__mark" aria-hidden="true" />
            Benefits of Fibercrete
          </p>
          <h2 id="why-title" data-reveal>
            Stronger concrete,
            <span>from every angle.</span>
          </h2>
          <p data-reveal>
            Fibers are a small addition with a meaningful role in the
            performance and finish of concrete.
          </p>
          <Link
            className="text-link text-link--light"
            href="https://www.fibercrete.in/why-fibercete.html"
            target="_blank"
            rel="noreferrer"
            data-reveal
          >
            Explore the benefits <ArrowIcon />
          </Link>
        </div>

        <div className="why-list" data-reveal-group>
          {reasons.map((reason, index) => (
            <article
              className="why-list__item"
              key={reason.title}
              data-reveal
            >
              <span className="why-list__number">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="why-list__icon" aria-hidden="true">
                <BenefitIcon name={reason.icon} />
              </span>
              <div>
                <h3>{reason.title}</h3>
                <p>{reason.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
