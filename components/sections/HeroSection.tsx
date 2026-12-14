import Link from 'next/link';
import ArrowIcon from './ArrowIcon';

export default function HeroSection() {
  return (
    <section className="video-hero" id="top" aria-labelledby="hero-title">
      <video
        className="video-hero__video"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      >
        <source src="/banner-video.mp4" type="video/mp4" />
      </video>
      <div className="video-hero__overlay hidden" aria-hidden="true" />
      <div className="video-hero__content hidden">
        <p className="video-hero__eyebrow">
          <span className="video-hero__eyebrow-line" aria-hidden="true" />
          Advanced concrete fiber technology
        </p>
        <h1 className="video-hero__title" id="hero-title">
          Stronger by design.
          <span>Built to last.</span>
        </h1>
        <p className="video-hero__description">
          High-performance fibers for more durable, resilient concrete.
        </p>
        <Link className="video-hero__cta liquid-button" href="#offerings">
          <span>Discover Fibercrete</span>
          <ArrowIcon />
        </Link>
      </div>
      <a
        className="video-hero__scroll !hidden"
        href="#about"
        aria-label="Scroll to About Fibercrete"
      >
        <span>Scroll to discover</span>
        <span className="video-hero__scroll-line" aria-hidden="true" />
      </a>
    </section>
  );
}
