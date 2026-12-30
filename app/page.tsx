import Image from "next/image";
import type { ReactNode } from "react";
import { Check, Play } from "lucide-react";
import { MarketingProvider, VideoButton } from "@/components/marketing/marketing-provider";
import { SiteHeader } from "@/components/marketing/site-header";
import { SiteFooter } from "@/components/marketing/site-footer";
import { WaitlistForm } from "@/components/marketing/waitlist-form";
import { HeroVisual } from "@/components/marketing/hero-visual";
import { AppShowcase, AssistDemo, ChoreChecklist, FaqAccordion, GroceryChecklist } from "@/components/marketing/home-interactive";

const beforeTye = [
  "Work calendars, school emails, and sports schedules in separate apps",
  "Grocery lists changing mid-errand across group texts",
  "Household chores living only in one parent's head",
  "Birthdays, school holidays, and trip details sneaking up last minute",
];

const withTye = [
  "Every calendar, chore, grocery item, and family plan linked in one place",
  "Real-time updates everyone in the household can see and act on",
  "Tye Assist turns everyday requests into ready-to-confirm plans",
  "Less time coordinating logistics, more time enjoying family moments",
];

const faqs = [
  {
    question: "How is Tye different from a regular calendar app?",
    answer:
      "A calendar only shows what's happening. Tye is your Family Operating System—the connected layer linking schedules, household chores, shared groceries, school calendars, travel plans, and AI-assisted planning in one place.",
  },
  {
    question: "How does Tye Assist AI work?",
    answer:
      "Ask Tye Assist in plain English—like planning a weekend or holiday—and it drafts connected events, prep checklists, and grocery lists for your family. Nothing is added until you review and confirm.",
  },
  {
    question: "Can everyone in our family use Tye together?",
    answer:
      "Yes. Tye creates a shared family space where parents, kids, and caregivers stay in sync with role-appropriate access—so everyone sees the same live picture without endless group texts.",
  },
  {
    question: "When can my family try Tye?",
    answer:
      "We're onboarding early-access families ahead of our iOS and Android launch. Join the waitlist below to reserve your spot and get first access when invites open.",
  },
];

type CalendarDay = { day: string; today?: boolean; events: { label: string; tone?: "green" | "amber" }[] };

const calendarWeek: CalendarDay[] = [
  { day: "Mon 21", events: [{ label: "3:00p Pickup" }] },
  { day: "Tue 22", events: [{ label: "5:30p Soccer", tone: "green" }] },
  { day: "Wed 23", events: [{ label: "4:15p Dentist", tone: "amber" }] },
  { day: "Thu 24", today: true, events: [{ label: "3:00p Pickup" }, { label: "6:00p Dinner", tone: "green" }] },
  { day: "Fri 25", events: [{ label: "5:00p Party", tone: "amber" }] },
];

export default function Home() {
  return (
    <div className="tye-site">
      <MarketingProvider>
        <SiteHeader isHome />

        <main id="top">
          {/* HERO — "The Family OS" + inline waitlist + real app preview */}
          <section className="hero">
            <div className="tye-container">
              <div className="hero-grid">
                <div>
                  <span className="eyebrow">Tye &middot; The Family OS</span>
                  <h1>
                    The operating system{" "}
                    <span className="hero-h1-line2">
                      for <span className="serif-italic">family life.</span>
                    </span>
                  </h1>
                  <p className="hero-sub">
                    Not another calendar or grocery list. Tye brings schedules, chores, shopping, school dates, and AI-powered planning into one
                    connected space built around how families actually live.
                  </p>

                  <WaitlistForm id="heroEmail" placeholder="Enter your email for early access" buttonLabel="Join early access" source="hero" />

                  <div className="hero-secondary-row">
                    <VideoButton className="video-trigger-link">
                      <span className="play-dot" aria-hidden="true">
                        <Play size={13} fill="currentColor" />
                      </span>
                      Watch the 1:40 launch film
                    </VideoButton>
                    <span className="hero-trust-note">&middot; Coming soon to iPhone &amp; Android</span>
                  </div>
                </div>

                <HeroVisual />
              </div>
            </div>
          </section>

          {/* LAUNCH EXPLAINER VIDEO SHOWCASE */}
          <section className="video-section" aria-label="Launch explainer video">
            <div className="tye-container">
              <div className="video-card">
                <VideoButton className="video-stage" ariaLabel="Play Tye — The Family OS launch explainer video">
                  <Image
                    src="/images/video-poster.webp"
                    alt=""
                    width={1100}
                    height={618}
                    sizes="(max-width: 1180px) 100vw, 1132px"
                  />
                  <span className="video-overlay">
                    <span className="big-play-btn" aria-hidden="true">
                      <Play size={28} fill="currentColor" style={{ marginLeft: 3 }} />
                    </span>
                    <span className="video-overlay-title">See how Tye ties everything together &middot; 1:40</span>
                  </span>
                </VideoButton>
                <div className="video-caption-bar">
                  <span>
                    <strong>Less chaos. More family.</strong> From scattered apps to one connected Family OS.
                  </span>
                  <VideoButton video="walkthrough" className="walkthrough-link">
                    <Play size={12} fill="currentColor" aria-hidden="true" />
                    Watch the narrated app walkthrough &middot; 7 min
                  </VideoButton>
                </div>
              </div>
            </div>
          </section>

          {/* PROBLEM -> SOLUTION CONTRAST */}
          <section className="section tight-top" id="why-tye">
            <div className="tye-container">
              <div className="section-header">
                <span className="eyebrow">Why families need a little help</span>
                <h2>
                  Family life is busy enough. <span className="serif-italic">Staying organized shouldn&apos;t be.</span>
                </h2>
                <p className="section-lead">
                  Most households juggle five disconnected tools just to get through Tuesday. Tye replaces the tangle with one shared operating layer.
                </p>
              </div>

              <div className="contrast-grid">
                <div className="contrast-card before">
                  <h3>Before Tye: Scattered everywhere</h3>
                  <ul className="clean-list">
                    {beforeTye.map((item) => (
                      <li key={item}>
                        <span className="dot-muted" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="contrast-card after">
                  <h3>With Tye: One connected Family OS</h3>
                  <ul className="clean-list">
                    {withTye.map((item) => (
                      <li key={item}>
                        <span className="dot-navy" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* THE WHOLE PICTURE — 6 FEATURE CARDS */}
          <section className="section" id="features">
            <div className="tye-container">
              <div className="section-header">
                <span className="eyebrow">The whole picture</span>
                <h2>
                  One place for everything that makes a family, <span className="serif-italic">a family.</span>
                </h2>
                <p className="section-lead">All the moving pieces of everyday life, designed to work together seamlessly.</p>
              </div>

              <div className="bento-grid">
                <article className="bento-card tint-sky span-7">
                  <div>
                    <div className="bento-num">01 / 06</div>
                    <h3>Family calendar &amp; events</h3>
                    <p>Everyone&apos;s plans connected—from school pickup to Saturday tournaments you don&apos;t want to miss.</p>
                  </div>
                  <div className="ui-preview">
                    <div className="ui-preview-head">
                      <span>Week with the Harpers</span>
                      <span className="ui-pill">Dec 21 &ndash; 25</span>
                    </div>
                    <div className="cal-week">
                      {calendarWeek.map((d) => (
                        <div key={d.day} className={`cal-day${d.today ? " today" : ""}`}>
                          <span className="cal-day-label">{d.day}</span>
                          {d.events.map((ev) => (
                            <div key={ev.label} className={`cal-event-chip${ev.tone ? ` ${ev.tone}` : ""}`}>
                              {ev.label}
                            </div>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                </article>

                <article className="bento-card tint-sand span-5">
                  <div>
                    <div className="bento-num">02 / 06</div>
                    <h3>Tasks &amp; chores</h3>
                    <p>Share the load, keep daily routines moving, and let everyone lend a hand at home.</p>
                  </div>
                  <ChoreChecklist />
                </article>

                <article className="bento-card tint-sage span-6">
                  <div>
                    <div className="bento-num">03 / 06</div>
                    <h3>Shared groceries</h3>
                    <p>One live list for everyone. Add what&apos;s running low and check items off together in real time.</p>
                  </div>
                  <GroceryChecklist />
                </article>

                <article className="bento-card tint-amber span-6">
                  <div>
                    <div className="bento-num">04 / 06</div>
                    <h3>Vacations &amp; travel</h3>
                    <p>Keep dates, stays, packing lists, and family daydreams organized together in one shared trip hub.</p>
                  </div>
                  <div className="ui-preview">
                    <div className="ui-preview-head">
                      <span>Cannon Beach Family Trip</span>
                      <span className="ui-pill">Jul 18 &ndash; 22</span>
                    </div>
                    <div className="trip-meta-row">
                      <span className="trip-badge">4 family members</span>
                      <span className="trip-badge">Beach cottage confirmed</span>
                      <span className="trip-badge">Packing: 5/8 ready</span>
                    </div>
                    <div className="check-list">
                      <StaticCheck done>Book oceanfront cottage &amp; check-in info</StaticCheck>
                      <StaticCheck>Pack kids&apos; jackets, board games &amp; road snacks</StaticCheck>
                    </div>
                  </div>
                </article>

                <article className="bento-card tint-white span-5">
                  <div>
                    <div className="bento-num">05 / 06</div>
                    <h3>School calendars</h3>
                    <p>Bring school days, holidays, and key dates straight into your shared family picture.</p>
                  </div>
                  <div className="ui-preview">
                    <div className="ui-preview-head">
                      <span>Harper Elementary</span>
                      <span className="ui-pill sage">Synced</span>
                    </div>
                    <div className="check-list">
                      <div className="check-item">
                        <span className="check-left">
                          <span>
                            <strong>Dec 24</strong> &middot; Winter sing-along (10:00 AM)
                          </span>
                        </span>
                      </div>
                      <div className="check-item">
                        <span className="check-left">
                          <span>
                            <strong>Jan 05</strong> &middot; Back to school &amp; lunch prep
                          </span>
                        </span>
                      </div>
                    </div>
                  </div>
                </article>

                <article className="bento-card tint-sky span-7">
                  <div>
                    <div className="bento-num">06 / 06</div>
                    <h3>AI-powered family coordination</h3>
                    <p>Thoughtful suggestions that connect what&apos;s on your calendar with what your family needs next.</p>
                  </div>
                  <div className="ui-preview">
                    <div className="ui-preview-head">
                      <span>Tye Assist</span>
                      <span className="ui-pill">Context-aware</span>
                    </div>
                    <p className="assist-quote">
                      <strong>&ldquo;You have a 45-minute window before school pickup at 3:00 PM.&rdquo;</strong>
                    </p>
                    <p className="assist-follow">Want me to set a reminder to grab the 3 remaining grocery items on your way?</p>
                  </div>
                </article>
              </div>
            </div>
          </section>

          {/* DARK NAVY — THE INTELLIGENCE BEHIND TYE */}
          <section className="dark-section" id="intelligence" data-dark-section>
            <div className="tye-container">
              <div className="section-header">
                <span className="eyebrow eyebrow-light">The intelligence behind Tye</span>
                <h2>
                  More than organization. <span className="serif-italic">A little intelligence</span> behind every family decision.
                </h2>
                <p className="section-lead">
                  Tye Assist understands your family&apos;s rhythm—turning everyday requests into staged events, chores, and shopping lists you approve with
                  one tap.
                </p>
              </div>

              <div className="ai-layout">
                <AssistDemo />

                <div className="ai-phone-column">
                  <div className="phone-frame">
                    <div className="phone-screen">
                      <Image
                        src="/app-screenshots/screen-assist.webp"
                        alt="Real Tye Assist mobile app screen staging a family event with Confirm All button"
                        width={440}
                        height={766}
                        sizes="300px"
                      />
                    </div>
                  </div>
                  <div className="ai-phone-caption">
                    Actual Tye Assist screen &middot; Nothing is created until you tap <strong>Confirm All</strong>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* THE TYE APP — REAL SCREENSHOT GALLERY */}
          <section className="app-showcase-section" id="app">
            <div className="tye-container">
              <AppShowcase>
                <span className="eyebrow">The Tye App</span>
                <h2>
                  See the real app, <span className="serif-italic">built for every member</span> of your household.
                </h2>
                <p className="section-lead">Explore actual screens from Tye—launching soon on iOS and Android.</p>
              </AppShowcase>
            </div>
          </section>

          {/* A BIGGER PICTURE — BRAND VISION */}
          <section className="vision-section" id="vision">
            <div className="tye-container">
              <div className="vision-card" data-dark-section>
                <Image src="/logo/tye-logo.png" alt="Tye logo" width={629} height={527} className="vision-logo" sizes="70px" />
                <span className="eyebrow eyebrow-light">A bigger picture</span>
                <h2>
                  We&apos;re building the <span className="serif-italic">operating system</span> for family life.
                </h2>
                <p>
                  Managing family life shouldn&apos;t feel like managing a dozen disconnected apps. Because the goal isn&apos;t to spend more time
                  organizing—it&apos;s to spend more time enjoying the moments that matter.
                </p>
                <div className="vision-tagline">Less chaos. More family. &middot; Tie everything together.</div>
              </div>
            </div>
          </section>

          {/* FAQ */}
          <section className="section tight-top" id="faq">
            <div className="tye-container">
              <div className="section-header centered">
                <span className="eyebrow">Good questions</span>
                <h2>
                  A few things you might be <span className="serif-italic">wondering.</span>
                </h2>
              </div>
              <FaqAccordion items={faqs} />
            </div>
          </section>

          {/* FINAL INLINE WAITLIST CTA */}
          <section className="final-cta" id="get-started">
            <div className="tye-container">
              <div className="final-cta-card">
                <span className="eyebrow">A little more room for what matters</span>
                <h2>
                  Bring your family life <span className="serif-italic">together.</span>
                </h2>
                <p className="section-lead">
                  Less coordination. Less confusion. More time for what matters. Reserve early access for your family today.
                </p>
                <WaitlistForm id="footerEmail" placeholder="you@family.com" buttonLabel="Reserve early access" source="final-cta" />
              </div>
            </div>
          </section>
        </main>

        <SiteFooter isHome />
      </MarketingProvider>
    </div>
  );
}

function StaticCheck({ done, children }: { done?: boolean; children: ReactNode }) {
  return (
    <div className={`check-item${done ? " done" : ""}`}>
      <span className="check-left">
        <span className="check-box" aria-hidden="true">
          <Check size={12} strokeWidth={3} />
        </span>
        <span className="check-text">{children}</span>
      </span>
    </div>
  );
}
