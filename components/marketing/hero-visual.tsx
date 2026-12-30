import Image from "next/image";

export function HeroVisual() {
  return (
    <div
      className="hero-stage"
      role="region"
      aria-label="Preview of the Tye mobile app dashboard with proactive suggestions and shared groceries"
    >
      {/* Dotted radial halo & warm sun orb */}
      <div className="hero-halo" aria-hidden="true" />
      <div className="hero-sun" aria-hidden="true" />

      {/* Dashed connector curves linking bottom-left & top-right cards through the center app */}
      <svg className="hero-connectors" viewBox="0 0 600 600" fill="none" aria-hidden="true">
        <path
          d="M112 436 C 188 468, 256 418, 304 320 C 354 218, 418 198, 494 148"
          stroke="#5B9BD5"
          strokeOpacity="0.7"
          strokeWidth="1.6"
          strokeDasharray="4 7"
        />
        <path
          d="M124 196 C 206 142, 386 446, 482 396"
          stroke="#D8A98B"
          strokeOpacity="0.75"
          strokeWidth="1.5"
          strokeDasharray="4 7"
        />
        <circle cx="494" cy="148" r="4.5" fill="#034C81" fillOpacity="0.75" />
        <circle cx="112" cy="436" r="4.5" fill="#034C81" fillOpacity="0.75" />
        <circle cx="124" cy="196" r="4" fill="#D89D7D" />
        <circle cx="482" cy="396" r="4" fill="#D89D7D" />
      </svg>

      {/* Subtle floating accent dots */}
      <span className="hero-dot hero-dot-warm" aria-hidden="true" />
      <span className="hero-dot hero-dot-navy" aria-hidden="true" />

      {/* Center phone frame with real Tye dashboard screenshot */}
      <div className="hero-center-phone">
        <div className="phone-frame hero-phone-frame">
          <div className="phone-screen">
            <Image
              src="/app-screenshots/screen-dashboard.webp"
              alt="Tye mobile app home dashboard showing Plan with Tye suggestions, Events, and Chores"
              width={440}
              height={766}
              sizes="284px"
              preload
              fetchPriority="high"
            />
          </div>
        </div>
      </div>

      {/* Top-right floating box (new template .hero-chip design) */}
      <div className="hero-chip chip-right hero-ai-float">
        <div className="chip-icon" aria-hidden="true">
          &#10022;
        </div>
        <div>
          <div className="chip-title">Proactive help from Tye</div>
          <div className="chip-sub">New Year&apos;s Eve is in 7 days. Ready to draft a family plan?</div>
        </div>
      </div>

      {/* Bottom-left floating box (new template .hero-chip design) */}
      <div className="hero-chip chip-left float-gently-late">
        <div className="chip-icon" aria-hidden="true">
          &#10003;
        </div>
        <div>
          <div className="chip-title">Shared grocery list ready</div>
          <div className="chip-sub">13 items synced across everyone in the household.</div>
        </div>
      </div>
    </div>
  );
}
