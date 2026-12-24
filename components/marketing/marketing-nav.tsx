"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Get the app", href: "#download" },
  { label: "Our vision", href: "#vision" },
  { label: "FAQ", href: "#faq" },
];

export function MarketingNav() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#eae8e2]/80 bg-[#faf9f6]/90 backdrop-blur-xl">
      <nav className="mx-auto flex h-[74px] max-w-[1320px] items-center justify-between px-5 sm:px-8 lg:px-12" aria-label="Main navigation">
        <a href="#top" className="flex items-center gap-2.5" aria-label="Tye home">
          <Image src="/images/tye-logo.png" alt="" width={36} height={31} priority className="h-[31px] w-9 object-contain" />
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="text-[14px] font-medium text-[#696a76] transition-colors hover:text-[#5547b8]">
              {link.label}
            </a>
          ))}
        </div>

        <a href="#get-started" className="hidden items-center gap-2 rounded-full bg-[#6255c4] px-5 py-2.5 text-[14px] font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#5144b3] md:inline-flex">
          Get started <ArrowUpRight size={14} />
        </a>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#e8e6e1] text-[#333543] md:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      {menuOpen && (
        <div className="absolute inset-x-0 top-full border-b border-[#eae8e2] bg-[#faf9f6] px-5 pb-5 pt-2 shadow-[0_16px_30px_rgba(36,35,55,.08)] md:hidden">
          <div className="mx-auto flex max-w-[1320px] flex-col">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="border-t border-[#eae8e2] py-3.5 text-sm font-medium text-[#555661]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#get-started"
              onClick={() => setMenuOpen(false)}
              className="mt-2 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#6255c4] text-sm font-semibold text-white"
            >
              Get started <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
