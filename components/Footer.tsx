import Image from 'next/image';
import Link from 'next/link';
import FooterInquiryForm from './FooterInquiryForm';

const fiberLinks = [
  ['FIBERCRETE FF', 'fibrillate-ff.html'],
  ['FIBERCRETE MF', 'fibrillate-mf.html'],
  ['FIBERCRETE WF', 'fibrillate-wf.html'],
  ['All offerings', '#offerings'],
] as const;

function ArrowIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M5 12h14M13 6l6 6-6 6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <section className="site-footer__cta" aria-labelledby="footer-cta-title" data-reveal-group>
          <div className="site-footer__cta-left">
            <div className="site-footer__cta-copy" data-reveal>
              <p className="site-footer__eyebrow">
                <span aria-hidden="true" />
                Have a project in mind?
              </p>
              <h2 id="footer-cta-title">
                Let&apos;s make concrete
                <span>do more.</span>
              </h2>
            </div>
            <div className="site-footer__cta-action" data-reveal>
              <p>
                Tell us what you&apos;re building. We&apos;ll help you find the
                right fiber solution.
              </p>
              <a
                className="site-footer__cta-link liquid-button"
                href="https://www.fibercrete.in/contact-us.html"
                target="_blank"
                rel="noreferrer"
              >
                <span>Talk to our team</span> <ArrowIcon />
              </a>
            </div>
          </div>
          <FooterInquiryForm />
          <span className="site-footer__watermark" aria-hidden="true">
            F
          </span>
        </section>

        <div className="site-footer__main" data-reveal-group>
          <div className="site-footer__brand" data-reveal>
            <Link className="site-footer__logo" href="/" aria-label="Fibercrete home">
              <Image
                src="/images/logo1.png"
                alt="Fibercrete"
                width={180}
                height={52}
              />
            </Link>
            <p>
              High-performance concrete fibers, backed by decades of polymer
              expertise.
            </p>
            <a
              className="site-footer__company"
              href="https://www.kalyanipolymers.com/"
              target="_blank"
              rel="noreferrer"
            >
              A Kalyani Polymers company <ArrowIcon />
            </a>
          </div>

          <nav className="site-footer__column" aria-label="Explore Fibercrete" data-reveal>
            <h3>Explore</h3>
            <Link href="#about">About Fibercrete</Link>
            <Link href="#offerings">Our offerings</Link>
            <Link href="#why-fibercrete">Why Fibercrete</Link>
            <a href="https://www.fibercrete.in/applications.html" target="_blank" rel="noreferrer">
              Applications
            </a>
          </nav>

          <nav className="site-footer__column" aria-label="Fibercrete products" data-reveal>
            <h3>Our fibers</h3>
            {fiberLinks.map(([label, href]) =>
              href.startsWith('#') ? (
                <Link href={href} key={label}>{label}</Link>
              ) : (
                <a
                  href={`https://www.fibercrete.in/${href}`}
                  target="_blank"
                  rel="noreferrer"
                  key={label}
                >
                  {label}
                </a>
              ),
            )}
          </nav>

          <div className="site-footer__column site-footer__contact" data-reveal>
            <h3>Get in touch</h3>
            <address>
              Kalyani Polymers Private Limited
              <br />
              #46/1, 11 km off Kanakapura Road,
              <br />
              Doddakallasandra, Bengaluru 560 062, India
            </address>
            <a href="tel:+918040991001">+91 80 4099 1001</a>
            <a href="mailto:info@fibercrete.in">info@fibercrete.in</a>
          </div>
        </div>

        <div className="site-footer__bottom" data-reveal-group>
          <span data-reveal>© Fibercrete. All rights reserved.</span>
          <span className="site-footer__bottom-note" data-reveal>Engineered for what&apos;s next.</span>
          <a
            className="site-footer__credit"
            href="https://www.marswebsolution.com/"
            target="_blank"
            rel="noreferrer"
            data-reveal
          >
            Design &amp; Developed By Mars Web Solution
          </a>
        </div>
      </div>
    </footer>
  );
}
