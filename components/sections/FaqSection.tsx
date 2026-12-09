import Link from 'next/link';
import ArrowIcon from './ArrowIcon';

const faqs = [
  {
    question: 'What is Fibercrete?',
    answer:
      'Fibercrete is Kalyani Polymers’ range of synthetic fibers for reinforcing concrete.',
  },
  {
    question: 'Which Fibercrete products are available?',
    answer:
      'Fibercrete includes different fiber formats, including fibrillated mesh and monofilament fibers such as Fibercrete FF and MF. The right option depends on your application and performance requirements.',
  },
  {
    question: 'Which applications can use fiber reinforcement?',
    answer:
      'Fiber-reinforced concrete is used across applications such as paving, industrial flooring, mining, precast, shotcrete and tunnelling.',
  },
  {
    question: 'Can synthetic fibers replace steel reinforcement?',
    answer:
      'There is no one-size-fits-all replacement. The reinforcement system must be selected by the project engineer to meet the structural design, specifications and performance requirements.',
  },
  {
    question: 'How do fibers help control cracking?',
    answer:
      'Fibers are distributed through the concrete mix and can help limit crack development and support post-crack performance. Results depend on the fiber, dosage and mix design.',
  },
  {
    question: 'How much fiber should be added to a mix?',
    answer:
      'Dosage depends on the product, mix design and project requirements. Follow the relevant product guidance and consult the Fibercrete team for application-specific advice.',
  },
];

export default function FaqSection() {
  return (
    <section className="faq-section" aria-labelledby="faq-title">
      <div className="faq-section__inner">
        <div className="faq-section__intro" data-reveal-group>
          <p className="section-eyebrow" data-reveal>
            <span className="section-eyebrow__mark" aria-hidden="true" />
            Fibercrete FAQs
          </p>
          <h2 id="faq-title" data-reveal>
            Clear answers,
            <span>stronger decisions.</span>
          </h2>
          <p data-reveal>
            A quick guide to fiber selection, applications and concrete
            reinforcement.
          </p>
          <Link
            className="text-link faq-section__link"
            href="https://www.fibercrete.in/contact-us.html"
            target="_blank"
            rel="noreferrer"
            data-reveal
          >
            Ask our team <ArrowIcon />
          </Link>
        </div>

        <div className="faq-list" data-reveal-group>
          {faqs.map((faq, index) => (
            <details className="faq-item" key={faq.question} data-reveal>
              <summary>
                <span className="faq-item__number">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="faq-item__question">{faq.question}</span>
                <span className="faq-item__toggle" aria-hidden="true" />
              </summary>
              <div className="faq-item__answer">
                <p>{faq.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
