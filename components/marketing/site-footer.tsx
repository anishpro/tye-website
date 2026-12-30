import Image from "next/image";
import Link from "next/link";
import { WaitlistButton } from "@/components/marketing/marketing-provider";

const exploreLinks = [
  { label: "Features", hash: "#features" },
  { label: "Tye Assist", hash: "#intelligence" },
  { label: "The Tye App", hash: "#app" },
  { label: "Our Vision", hash: "#vision" },
  { label: "FAQ", hash: "#faq" },
];

const moduleLinks = ["Family Calendar", "Tasks & Chores", "Shared Groceries", "School & Travel"];

export function SiteFooter({ isHome = false }: { isHome?: boolean }) {
  const hrefFor = (hash: string) => (isHome ? hash : `/${hash}`);

  return (
    <footer className="site-footer">
      <div className="tye-container">
        <div className="footer-grid">
          <div className="footer-brand">
            {isHome ? (
              <a href="#top" className="brand-link" aria-label="Back to top">
                <Image src="/logo/tye-logo.png" alt="" width={629} height={527} className="brand-logo" sizes="40px" />
                <span>Tye</span>
              </a>
            ) : (
              <Link href="/" className="brand-link" aria-label="Tye home">
                <Image src="/logo/tye-logo.png" alt="" width={629} height={527} className="brand-logo" sizes="40px" />
                <span>Tye</span>
              </Link>
            )}
            <p>The Family OS. A calmer, more connected way to bring everyday family life together.</p>
          </div>

          <div className="footer-col">
            <h4>Explore</h4>
            <ul className="footer-links">
              {exploreLinks.map((item) => (
                <li key={item.label}>
                  {isHome ? <a href={hrefFor(item.hash)}>{item.label}</a> : <Link href={hrefFor(item.hash)}>{item.label}</Link>}
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Connected Modules</h4>
            <ul className="footer-links">
              {moduleLinks.map((label) => (
                <li key={label}>
                  {isHome ? <a href={hrefFor("#features")}>{label}</a> : <Link href={hrefFor("#features")}>{label}</Link>}
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Say Hello</h4>
            <ul className="footer-links">
              <li>
                <a href="mailto:help@gettye.com">help@gettye.com</a>
              </li>
              <li>
                <WaitlistButton>Join Early Access</WaitlistButton>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>&copy; 2026 Tye &middot; GetTye.com &middot; Tie everything together.</span>
          <nav className="footer-legal" aria-label="Legal">
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/terms-of-use">Terms of Use</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
