import Link from "next/link";
import { MarketingProvider } from "@/components/marketing/marketing-provider";
import { SiteHeader } from "@/components/marketing/site-header";
import { SiteFooter } from "@/components/marketing/site-footer";

export default function NotFound() {
  return (
    <div className="tye-site">
      <MarketingProvider>
        <SiteHeader />

        <main className="not-found-main">
          <div className="tye-container">
            <div className="final-cta-card">
              <span className="eyebrow">404 &middot; Page not found</span>
              <h1 className="not-found-title">
                Looks like this page wandered <span className="serif-italic">off schedule.</span>
              </h1>
              <p className="section-lead">
                The page you&apos;re looking for doesn&apos;t exist or has moved. Let&apos;s bring you back to Tye.
              </p>
              <div className="not-found-actions">
                <Link href="/" className="btn btn-primary">
                  Back to Tye <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </div>
          </div>
        </main>

        <SiteFooter />
      </MarketingProvider>
    </div>
  );
}
