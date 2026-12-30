import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { MarketingProvider } from "@/components/marketing/marketing-provider";
import { SiteHeader } from "@/components/marketing/site-header";
import { SiteFooter } from "@/components/marketing/site-footer";

export interface LegalParagraph {
  lead?: string;
  text: string;
}

export interface LegalSubsection {
  title: string;
  paragraphs: LegalParagraph[];
}

export interface LegalSection {
  title: string;
  paragraphs?: LegalParagraph[];
  subsections?: LegalSubsection[];
}

interface LegalPageProps {
  title: string;
  effectiveDate?: string;
  sections: LegalSection[];
}

export function LegalPage({ title, effectiveDate, sections }: LegalPageProps) {
  const isPrivacy = title.toLowerCase().includes("privacy");

  return (
    <div className="tye-site">
      <MarketingProvider>
        <SiteHeader />

        <main className="legal-main">
          <div className="tye-container">
            <div className="legal-shell">
              <div className="legal-top">
                <Link href="/" className="legal-back-link">
                  <ArrowLeft size={15} aria-hidden="true" />
                  Back to Tye
                </Link>

                <span className="eyebrow">Tye &middot; Legal</span>
                <h1 className="legal-title">{title}</h1>

                <div className="legal-meta-row">
                  <nav className="legal-switcher" aria-label="Legal documents">
                    <Link href="/privacy-policy" className={`legal-switch-pill${isPrivacy ? " active" : ""}`} aria-current={isPrivacy ? "page" : undefined}>
                      Privacy Policy
                    </Link>
                    <Link href="/terms-of-use" className={`legal-switch-pill${!isPrivacy ? " active" : ""}`} aria-current={!isPrivacy ? "page" : undefined}>
                      Terms of Use
                    </Link>
                  </nav>
                  {effectiveDate && <span className="legal-date-pill">Effective {effectiveDate}</span>}
                </div>
              </div>

              <aside className="legal-notice" role="note">
                <strong>Draft for review</strong>
                <p>
                  This page is adapted from legacy Tye materials and has not been approved as a final legal notice. The Privacy Policy describes an
                  application currently in early-access preview, and the Terms of Use contain an unresolved governing-law placeholder. Please review
                  and update these details before relying on either page.
                </p>
              </aside>

              <article className="legal-card">
                {sections.map((section) => (
                  <section key={section.title} className="legal-section">
                    <h2>{section.title}</h2>
                    {section.paragraphs?.map((paragraph, index) => (
                      <LegalText key={`${section.title}-${index}`} paragraph={paragraph} />
                    ))}
                    {section.subsections?.map((subsection) => (
                      <div key={subsection.title} className="legal-subsection">
                        <h3>{subsection.title}</h3>
                        {subsection.paragraphs.map((paragraph, index) => (
                          <LegalText key={`${subsection.title}-${index}`} paragraph={paragraph} />
                        ))}
                      </div>
                    ))}
                  </section>
                ))}
              </article>

              <div className="legal-contact-card">
                <div>
                  <strong>Questions about privacy or terms?</strong>
                  <p>Reach out anytime and our team will be happy to help.</p>
                </div>
                <a href="mailto:help@gettye.com" className="btn btn-primary">
                  Email help@gettye.com <span aria-hidden="true">&rarr;</span>
                </a>
              </div>
            </div>
          </div>
        </main>

        <SiteFooter />
      </MarketingProvider>
    </div>
  );
}

function LegalText({ paragraph }: { paragraph: LegalParagraph }) {
  return (
    <p className="legal-paragraph">
      {paragraph.lead && <strong>{paragraph.lead} </strong>}
      {paragraph.text}
    </p>
  );
}
