"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { WaitlistButton } from "@/components/marketing/marketing-provider";

const navSections = [
  { label: "Features", hash: "#features" },
  { label: "Tye Assist", hash: "#intelligence" },
  { label: "The App", hash: "#app" },
  { label: "Our Vision", hash: "#vision" },
  { label: "FAQ", hash: "#faq" },
];

export function SiteHeader({ isHome = false }: { isHome?: boolean }) {
  const headerRef = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);

  // Switch the sticky header to its dark-navy theme while it sits over [data-dark-section].
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const header = headerRef.current;
      if (!header) return;
      const probeY = header.getBoundingClientRect().bottom - 10;
      const overDark = Array.from(document.querySelectorAll("[data-dark-section]")).some((section) => {
        const r = section.getBoundingClientRect();
        return r.top <= probeY && r.bottom >= probeY;
      });
      setIsDark(overDark);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);
  const hrefFor = (hash: string) => (isHome ? hash : `/${hash}`);

  return (
    <header ref={headerRef} className={`site-header${isDark && !menuOpen ? " is-dark" : ""}`}>
      <div className="tye-container nav-inner">
        {isHome ? (
          <a href="#top" className="brand-link" aria-label="Tye home">
            <Image src="/logo/tye-logo.png" alt="" width={629} height={527} className="brand-logo" loading="eager" />
            <span>Tye</span>
          </a>
        ) : (
          <Link href="/" className="brand-link" aria-label="Tye home">
            <Image src="/logo/tye-logo.png" alt="" width={629} height={527} className="brand-logo" loading="eager" />
            <span>Tye</span>
          </Link>
        )}

        <nav className="nav-links" aria-label="Primary navigation">
          {navSections.map((item) =>
            isHome ? (
              <a key={item.hash} href={hrefFor(item.hash)}>
                {item.label}
              </a>
            ) : (
              <Link key={item.hash} href={hrefFor(item.hash)}>
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="nav-actions">
          <WaitlistButton className="btn btn-primary">
            Join early access <span aria-hidden="true">&rarr;</span>
          </WaitlistButton>
          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobileDrawer"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div className={`mobile-drawer${menuOpen ? " open" : ""}`} id="mobileDrawer">
        {navSections.map((item) =>
          isHome ? (
            <a key={item.hash} href={hrefFor(item.hash)} onClick={closeMenu}>
              {item.label}
            </a>
          ) : (
            <Link key={item.hash} href={hrefFor(item.hash)} onClick={closeMenu}>
              {item.label}
            </Link>
          ),
        )}
        <WaitlistButton className="btn btn-primary" onClick={closeMenu}>
          Join early access <span aria-hidden="true">&rarr;</span>
        </WaitlistButton>
      </div>
    </header>
  );
}
