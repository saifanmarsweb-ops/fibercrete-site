import ArrowIcon from './ArrowIcon';

export default function HeroBanner() {
  return (
    <section
      className="fc-hero"
      id="home"
      aria-labelledby="fc-hero-title"
    >
      <style>{`
        .fc-hero {
          position: relative;
          background:
            radial-gradient(
              circle at 82% 28%,
              rgba(73, 168, 215, 0.14),
              transparent 46%
            ),
            linear-gradient(180deg, #f8fbfe 0%, #f1f6fa 100%);
          color: var(--text-color, #272729);
          font-family: var(--font-outfit), "Segoe UI", system-ui, -apple-system, sans-serif;
          padding: clamp(4rem, 7vw, 6.5rem) clamp(1.25rem, 5vw, 4rem)
            clamp(4.5rem, 8vw, 7rem);
          overflow: hidden;
        }

        .fc-hero::before {
          content: "";
          position: absolute;
          inset: 0;
          background: url("/images/Herobanner.png") center / cover no-repeat;
          opacity: 0.15;
          pointer-events: none;
        }

        .fc-hero__inner {
          max-width: 1280px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.15fr);
          align-items: center;
          gap: clamp(2.5rem, 4vw, 4rem);
          position: relative;
          z-index: 2;
        }

        /* Left Content Column */
        .fc-hero__pill {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.4rem 0.85rem;
          border-radius: 999px;
          background: #ffffff;
          border: 1px solid rgba(39, 39, 41, 0.1);
          font-size: 0.8125rem;
          font-weight: 500;
          color: var(--text-color, #272729);
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.03);
        }

        .fc-hero__pill-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--brand, #278bc4);
        }

        .fc-hero__title {
          margin: 1.25rem 0 1rem;
          font-size: 4.5rem;
          line-height: 1.04;
          font-weight: 700;
          letter-spacing: -0.025em;
          color: var(--text-color, #272729);
        }

        .fc-hero__title span {
          display: block;
          color: var(--brand, #278bc4);
        }

        .fc-hero__lead {
          margin: 0 0 2rem;
          max-width: 40ch;
          font-size: clamp(1rem, 1.15vw, 1.125rem);
          line-height: 1.6;
          color: #4a5568;
        }

        .fc-hero__footer {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 1.25rem 1.75rem;
        }

        .fc-hero__cta-icon {
          display: inline-flex;
          transition: transform 0.22s ease;
        }

        .fc-hero__cta:hover .fc-hero__cta-icon {
          transform: translateX(2px);
        }

        .fc-hero__stat {
          display: flex;
          flex-direction: column;
          padding-left: 1.5rem;
          border-left: 1px solid rgba(39, 39, 41, 0.14);
        }

        .fc-hero__stat strong {
          font-size: var(--heading-card-size, 1.15rem);
          font-weight: 700;
          color: var(--brand-dark, #1b6f9e);
          line-height: 1.2;
        }

        .fc-hero__stat small {
          font-size: 0.8125rem;
          color: #5a6577;
        }

        /* Right Visual + Centered Rotating & Zooming Global Light */
        .fc-hero__visual {
          position: relative;
          width: 100%;
          display: grid;
          place-items: center;
        }

        .fc-hero__global-light {
          position: absolute;
          top: 50%;
          left: 50%;
          width: min(115%, 640px);
          aspect-ratio: 1 / 1;
          border-radius: 50%;
          pointer-events: none;
          z-index: 0;
          background:
            conic-gradient(
              from 0deg,
              rgba(73, 168, 215, 0.03),
              rgba(39, 139, 196, 0.24),
              rgba(255, 255, 255, 0.45),
              rgba(27, 111, 158, 0.2),
              rgba(73, 168, 215, 0.03)
            );
          filter: blur(44px);
          transform: translate(-50%, -50%) rotate(0deg) scale(0.92);
          animation: fcGlobalLightSpinZoom 18s ease-in-out infinite;
          will-change: transform;
        }

        .fc-diagram {
          position: relative;
          z-index: 1;
          width: 100%;
          height: auto;
          display: block;
          overflow: visible;
        }

        .fc-orbit-ring {
          transform-box: fill-box;
          transform-origin: center;
          animation: fcOrbitSpin 32s linear infinite;
        }

        .fc-spoke-flow {
          stroke-dasharray: 6 10;
          animation: fcSpokeDash 3.6s linear infinite;
        }

        .fc-app-node {
          transform-box: fill-box;
          transform-origin: center;
          animation: fcNodeFloat 5s ease-in-out infinite;
        }

        .fc-app-node--2 { animation-delay: -1s; }
        .fc-app-node--3 { animation-delay: -2s; }
        .fc-app-node--4 { animation-delay: -3s; }
        .fc-app-node--5 { animation-delay: -4s; }

        .fc-app-label {
          font-family: var(--font-outfit), "Segoe UI", system-ui, sans-serif;
          font-size: 11px;
          font-weight: 600;
          fill: var(--text-color, #272729);
        }

        .fc-core-title {
          font-family: var(--font-outfit), "Segoe UI", system-ui, sans-serif;
          font-size: 13px;
          font-weight: 700;
          fill: #ffffff;
          letter-spacing: 0.02em;
        }

        .fc-core-sub {
          font-family: var(--font-outfit), "Segoe UI", system-ui, sans-serif;
          font-size: 9px;
          font-weight: 500;
          fill: #dff2fc;
          letter-spacing: 0.08em;
        }

        @keyframes fcGlobalLightSpinZoom {
          0% {
            transform: translate(-50%, -50%) rotate(0deg) scale(0.9);
          }
          50% {
            transform: translate(-50%, -50%) rotate(180deg) scale(1.12);
          }
          100% {
            transform: translate(-50%, -50%) rotate(360deg) scale(0.9);
          }
        }

        @keyframes fcOrbitSpin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes fcSpokeDash {
          from {
            stroke-dashoffset: 32;
          }
          to {
            stroke-dashoffset: 0;
          }
        }

        @keyframes fcNodeFloat {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-5px);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .fc-hero__global-light,
          .fc-orbit-ring,
          .fc-spoke-flow,
          .fc-app-node {
            animation: none;
          }
        }

        @media (max-width: 960px) {
          .fc-hero__inner {
            grid-template-columns: 1fr;
          }

          .fc-hero__title {
            font-size: 2.75rem;
            }

          .fc-hero__stat {
            padding-left: 0;
            padding-top: 0.75rem;
            border-left: 0;
            border-top: 1px solid rgba(39, 39, 41, 0.14);
          }
        }
      `}</style>

      <div className="fc-hero__inner">
        {/* Left Content */}
        <div className="" data-reveal-group>
          <div className="fc-hero__pill" data-reveal>
            <span className="fc-hero__pill-dot" aria-hidden="true" />
            <span>Concrete Reinforcement Engineering</span>
          </div>

          <h1 className="fc-hero__title" id="fc-hero-title" data-reveal>
            Stronger by design.
            <span>Built to last.</span>
          </h1>

          <p className="fc-hero__lead" data-reveal>
            High-performance fibers for more durable, resilient concrete.
          </p>

          <div className="fc-hero__footer" data-reveal>
            <a
              className="fc-hero__cta liquid-button group inline-flex items-center gap-2 whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-semibold tracking-wide text-white shadow-[0_4px_14px_rgba(39,139,196,0.25)] hover:shadow-[0_6px_20px_rgba(39,139,196,0.35)]"
              href="#about"
            >
              <span>Discover Fibercrete</span>
              <span className="fc-hero__cta-icon" aria-hidden="true">
                <ArrowIcon />
              </span>
            </a>

            <div className="fc-hero__stat">
              <strong>Since 1995</strong>
              <small>Polymer extrusion heritage</small>
            </div>
          </div>
        </div>

        {/* Right Applications Illustration Hub Centered Over Rotating & Zooming Global Light */}
        <div
          className="fc-hero__visual"
          aria-hidden="true"
          data-reveal-group
          data-reveal
        >
          <div className="fc-hero__global-light" />

          <svg
            className="fc-diagram"
            viewBox="0 0 600 480"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <filter id="fcTileShadow" x="-20%" y="-20%" width="140%" height="145%">
                <feDropShadow
                  dx="0"
                  dy="10"
                  stdDeviation="12"
                  floodColor="#1b6f9e"
                  floodOpacity="0.14"
                />
              </filter>
            </defs>

            {/* Subtle Rotating Orbit Guide Ring */}
            <circle
              className="fc-orbit-ring"
              cx="300"
              cy="240"
              r="162"
              stroke="#278bc4"
              strokeOpacity="0.22"
              strokeWidth="1.5"
              strokeDasharray="6 8"
            />
            <circle
              cx="300"
              cy="240"
              r="112"
              stroke="#49a8d7"
              strokeOpacity="0.16"
              strokeWidth="1"
            />

            {/* Animated Connecting Fiber Spokes from Center Hub to 5 Sectors */}
            <g stroke="#278bc4" strokeOpacity="0.5" strokeWidth="2" strokeLinecap="round">
              {/* To Roads (Top) */}
              <line className="fc-spoke-flow" x1="300" y1="240" x2="300" y2="78" />
              {/* To Flooring (Top Right) */}
              <line className="fc-spoke-flow" x1="300" y1="240" x2="462" y2="176" />
              {/* To Precast (Bottom Right) */}
              <line className="fc-spoke-flow" x1="300" y1="240" x2="412" y2="378" />
              {/* To Tunneling (Bottom Left) */}
              <line className="fc-spoke-flow" x1="300" y1="240" x2="188" y2="378" />
              {/* To Mining (Top Left) */}
              <line className="fc-spoke-flow" x1="300" y1="240" x2="138" y2="176" />
            </g>

            {/* Center Core: Fibercrete Matrix */}
            <g filter="url(#fcTileShadow)">
              <circle cx="300" cy="240" r="64" fill="#ffffff" />
              <circle cx="300" cy="240" r="54" fill="#278bc4" />
              <circle
                cx="300"
                cy="240"
                r="46"
                fill="none"
                stroke="#ffffff"
                strokeOpacity="0.25"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
              {/* Fiber Strands Graphic */}
              <path
                d="M278 220 Q 294 210, 314 219 M284 260 Q 304 268, 322 257"
                stroke="#ffffff"
                strokeOpacity="0.7"
                strokeWidth="1.75"
                strokeLinecap="round"
              />
              <text x="300" y="238" textAnchor="middle" className="fc-core-title">
                FIBERCRETE
              </text>
              <text x="300" y="251" textAnchor="middle" className="fc-core-sub">
                FIBER MATRIX
              </text>
            </g>

            {/* 1. Construction & Roads (Top Center) */}
            <g className="fc-app-node" filter="url(#fcTileShadow)">
              <rect
                x="236"
                y="26"
                width="128"
                height="94"
                rx="16"
                fill="#ffffff"
                stroke="#278bc4"
                strokeOpacity="0.25"
                strokeWidth="1.25"
              />
              {/* Perspective Highway Icon */}
              <polygon points="274,82 326,82 312,46 288,46" fill="#e8f3fa" />
              <line x1="274" y1="82" x2="288" y2="46" stroke="#1b6f9e" strokeWidth="2.2" strokeLinecap="round" />
              <line x1="326" y1="82" x2="312" y2="46" stroke="#1b6f9e" strokeWidth="2.2" strokeLinecap="round" />
              <line x1="300" y1="50" x2="300" y2="57" stroke="#278bc4" strokeWidth="2" strokeLinecap="round" />
              <line x1="300" y1="63" x2="300" y2="71" stroke="#278bc4" strokeWidth="2.2" strokeLinecap="round" />
              <line x1="300" y1="76" x2="300" y2="81" stroke="#278bc4" strokeWidth="2.5" strokeLinecap="round" />
              <text x="300" y="103" textAnchor="middle" className="fc-app-label">
                Construction &amp; Roads
              </text>
            </g>

            {/* 2. Industrial Flooring (Right) */}
            <g className="fc-app-node fc-app-node--2" filter="url(#fcTileShadow)">
              <rect
                x="412"
                y="132"
                width="122"
                height="92"
                rx="16"
                fill="#ffffff"
                stroke="#278bc4"
                strokeOpacity="0.25"
                strokeWidth="1.25"
              />
              {/* Isometric Reinforced Slab Grid Icon */}
              <polygon
                points="473,152 503,166 473,180 443,166"
                fill="#e8f3fa"
                stroke="#278bc4"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <polygon
                points="443,166 473,180 473,188 443,174"
                fill="#1b6f9e"
              />
              <polygon
                points="473,180 503,166 503,174 473,188"
                fill="#278bc4"
              />
              <line x1="458" y1="159" x2="488" y2="173" stroke="#49a8d7" strokeWidth="1.2" />
              <line x1="488" y1="159" x2="458" y2="173" stroke="#49a8d7" strokeWidth="1.2" />
              <text x="473" y="208" textAnchor="middle" className="fc-app-label">
                Flooring
              </text>
            </g>

            {/* 3. Precast (Bottom Right) */}
            <g className="fc-app-node fc-app-node--3" filter="url(#fcTileShadow)">
              <rect
                x="356"
                y="334"
                width="122"
                height="92"
                rx="16"
                fill="#ffffff"
                stroke="#278bc4"
                strokeOpacity="0.25"
                strokeWidth="1.25"
              />
              {/* Precast Box Culvert / Segment Icon */}
              <rect
                x="394"
                y="354"
                width="46"
                height="34"
                rx="4"
                fill="#e8f3fa"
                stroke="#1b6f9e"
                strokeWidth="2"
              />
              <rect
                x="404"
                y="364"
                width="26"
                height="16"
                rx="2"
                fill="#ffffff"
                stroke="#278bc4"
                strokeWidth="1.75"
              />
              <line x1="394" y1="360" x2="440" y2="360" stroke="#49a8d7" strokeWidth="1.25" />
              <text x="417" y="409" textAnchor="middle" className="fc-app-label">
                Precast
              </text>
            </g>

            {/* 4. Tunneling (Bottom Left) */}
            <g className="fc-app-node fc-app-node--4" filter="url(#fcTileShadow)">
              <rect
                x="122"
                y="334"
                width="122"
                height="92"
                rx="16"
                fill="#ffffff"
                stroke="#278bc4"
                strokeOpacity="0.25"
                strokeWidth="1.25"
              />
              {/* Shotcrete Tunnel Arch Icon */}
              <path
                d="M156 388 V372 A27 27 0 0 1 210 372 V388"
                fill="#e8f3fa"
                stroke="#1b6f9e"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <path
                d="M167 388 V374 A16 16 0 0 1 199 374 V388"
                fill="#ffffff"
                stroke="#278bc4"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <line x1="152" y1="388" x2="214" y2="388" stroke="#1b6f9e" strokeWidth="2" strokeLinecap="round" />
              <text x="183" y="409" textAnchor="middle" className="fc-app-label">
                Tunneling
              </text>
            </g>

            {/* 5. Mining (Left) */}
            <g className="fc-app-node fc-app-node--5" filter="url(#fcTileShadow)">
              <rect
                x="66"
                y="132"
                width="122"
                height="92"
                rx="16"
                fill="#ffffff"
                stroke="#278bc4"
                strokeOpacity="0.25"
                strokeWidth="1.25"
              />
              {/* Underground Mining Portal / Rock Support Icon */}
              <polygon
                points="100,186 112,154 142,154 154,186"
                fill="#e8f3fa"
                stroke="#1b6f9e"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path
                d="M113 186 V170 A14 14 0 0 1 141 170 V186"
                fill="#ffffff"
                stroke="#278bc4"
                strokeWidth="2"
              />
              <line x1="118" y1="154" x2="121" y2="160" stroke="#1b6f9e" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="136" y1="154" x2="133" y2="160" stroke="#1b6f9e" strokeWidth="1.5" strokeLinecap="round" />
              <text x="127" y="208" textAnchor="middle" className="fc-app-label">
                Mining
              </text>
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
}