import Image from "next/image";
import Link from "next/link";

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
  return (
    <div className="min-h-screen bg-[#faf9f6] text-[#202232]">
      <header className="border-b border-[#eae8e2]">
        <div className="mx-auto flex max-w-[1080px] items-center justify-between px-5 py-5 sm:px-8">
          <Link href="/" className="inline-flex items-center gap-2" aria-label="Tye home">
            <Image src="/images/tye-logo.png" alt="" width={34} height={29} className="h-[29px] w-[34px] object-contain" />
          </Link>
          <Link href="/" className="text-[14px] font-medium text-[#6658be] transition-colors hover:text-[#4e42ac]">
            Back to Tye
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-[820px] px-5 pb-20 pt-12 sm:px-8 sm:pt-16">
        <p className="mb-3 text-[9px] font-bold tracking-[.18em] text-[#8e8996]">TYE LEGAL</p>
        <h1 className="text-[clamp(2.5rem,7vw,4rem)] font-medium leading-[1.05] tracking-[-.065em]">{title}</h1>
        {effectiveDate && <p className="mt-5 text-[13px] text-[#777681]">Effective date: {effectiveDate}</p>}

        <aside className="mt-8 rounded-2xl border border-[#e8dcbf] bg-[#fff9eb] p-5 text-[12px] leading-[1.8] text-[#615746]" role="note">
          <p className="mb-1 font-semibold text-[#493d2b]">Draft for review</p>
          <p className="m-0">
            This page is adapted from legacy Tye materials and has not been approved as a final legal notice. The
            Privacy Policy describes an application that this marketing website does not currently offer. The Terms
            of Use contain an unresolved governing-law placeholder. Please review and update these details before
            relying on either page.
          </p>
        </aside>

        <div className="mt-10 space-y-9">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="mb-3 text-[19px] font-semibold tracking-[-.03em] text-[#30313c]">{section.title}</h2>
              {section.paragraphs?.map((paragraph, index) => (
                <LegalText key={`${section.title}-${index}`} paragraph={paragraph} />
              ))}
              {section.subsections?.map((subsection) => (
                <div key={subsection.title} className="mt-6">
                  <h3 className="mb-3 text-[15px] font-semibold tracking-[-.02em] text-[#454550]">{subsection.title}</h3>
                  {subsection.paragraphs.map((paragraph, index) => (
                    <LegalText key={`${subsection.title}-${index}`} paragraph={paragraph} />
                  ))}
                </div>
              ))}
            </section>
          ))}
        </div>
      </main>

      <footer className="border-t border-[#eae8e2] bg-[#f5f3ee]">
        <div className="mx-auto flex max-w-[1080px] flex-col gap-3 px-5 py-6 text-[12px] text-[#777681] sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <span>© 2026 Tye. Tie everything together.</span>
          <nav aria-label="Legal pages" className="flex gap-5">
            <Link href="/privacy-policy" className="transition-colors hover:text-[#6658be]">Privacy policy</Link>
            <Link href="/terms-of-use" className="transition-colors hover:text-[#6658be]">Terms of use</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}

function LegalText({ paragraph }: { paragraph: LegalParagraph }) {
  return (
    <p className="mb-3 text-[13px] leading-[1.85] text-[#666571]">
      {paragraph.lead && <strong className="font-semibold text-[#484752]">{paragraph.lead} </strong>}
      {paragraph.text}
    </p>
  );
}
