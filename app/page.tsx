import Image from "next/image";
import Link from "next/link";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Clock3,
  Heart,
  ListChecks,
  Map,
  MessageCircle,
  School,
  ShoppingBasket,
  Sparkles,
  UsersRound,
} from "lucide-react";
import { MarketingNav } from "@/components/marketing/marketing-nav";
import { AppStoreButtons } from "@/components/marketing/app-store-buttons";
import { HeroIllustration } from "@/components/marketing/hero-illustration";
import {
  AiFeatureVisual,
  CalendarVisual,
  ChoresVisual,
  GroceriesVisual,
  SchoolVisual,
  TripVisual,
} from "@/components/marketing/feature-visuals";

const painPoints = [
  "Schedules scattered across different calendars",
  "Household responsibilities that are hard to share",
  "Grocery lists that change by the minute",
  "School dates that sneak up on everyone",
  "Family plans that take too much planning",
];

const aiExamples = [
  "Your Thursday looks busy. Want me to help coordinate everyone's schedules?",
  "You're running low on groceries. Here are the things your family usually needs.",
  "The kids have a school holiday next Friday. Want to plan something together?",
  "Soccer practice overlaps with your appointment. Want to find another time?",
];

const faqs = [
  {
    question: "What is Tye?",
    answer: "Tye is a vision for a more thoughtful family organizer: one shared place for calendars, chores, groceries, school dates, and the plans that make a family.",
  },
  {
    question: "How is Tye different from a calendar app?",
    answer: "A calendar shows what is happening. Tye is being imagined as the connective layer between schedules, responsibilities, routines, and all the small decisions around them.",
  },
  {
    question: "How does the AI fit in?",
    answer: "Tye is designed to offer context-aware help: spot a schedule clash, suggest a good time to shop, or make it easier to plan around the people and routines your family cares about.",
  },
  {
    question: "Can everyone in the family use it?",
    answer: "The idea is a shared family space that brings the people who help make everyday life happen together, with a view that works for the whole household.",
  },
  {
    question: "When can I try Tye?",
    answer: "Tye is still taking shape. Get in touch and we can keep you in the loop as the product develops.",
  },
];

export default function Home() {
  return (
    <>
      <MarketingNav />
      <main id="top" className="overflow-hidden">
        <section className="relative mx-auto grid min-h-[650px] max-w-[1320px] items-center gap-2 px-5 pb-16 pt-12 sm:px-8 md:min-h-[680px] md:grid-cols-[.92fr_1.08fr] md:gap-2 md:py-14 lg:px-12 lg:py-16">
          <div className="relative z-10 max-w-[580px] pb-2 pt-2 md:pb-10">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#e9e5dc] bg-white/75 px-3 py-1.5 text-[9px] font-semibold tracking-[.075em] text-[#766d92]">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#efecff] text-[#7769cb]"><Sparkles size={11} /></span>
              A LITTLE LESS CHAOS. A LOT MORE TOGETHER.
            </div>
            <h1 className="max-w-[620px] text-[clamp(3.25rem,6.5vw,5.8rem)] font-medium leading-[.99] tracking-[-.075em] text-[#171a2e]">
              Everything your family needs. <span className="font-serif font-normal italic tracking-[-.065em] text-[#7062c9]">All tied together.</span>
            </h1>
            <p className="mt-7 max-w-[460px] text-[14px] leading-[1.85] text-[#73737f] sm:text-[15px]">
              Meet Tye, your AI-powered family organizer. Bring schedules, tasks, groceries, school events, and family plans together in one intelligent space.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#get-started" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#6255c4] px-6 text-[12px] font-semibold text-white shadow-[0_7px_20px_rgba(98,85,196,.17)] transition-all hover:-translate-y-0.5 hover:bg-[#5144b3]">
                Get started <ArrowRight size={15} />
              </a>
              <a href="#features" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[#e7e4dd] bg-white/60 px-6 text-[12px] font-semibold text-[#565764] transition-all hover:border-[#d8d2f3] hover:bg-white">
                Discover Tye <ArrowDownRight size={15} />
              </a>
            </div>
            <div className="mt-9 flex items-center gap-3">
              <span className="flex -space-x-2">
                <i className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#faf9f6] bg-[#f4dfe6] text-[8px] font-semibold not-italic text-[#975b70]">S</i>
                <i className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#faf9f6] bg-[#dcecf4] text-[8px] font-semibold not-italic text-[#4e7189]">D</i>
                <i className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#faf9f6] bg-[#f3e8cb] text-[8px] font-semibold not-italic text-[#907444]">E</i>
                <i className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#faf9f6] bg-[#deeee5] text-[8px] font-semibold not-italic text-[#507763]">L</i>
              </span>
              <span className="text-[9px] text-[#8a8993]">Made for all the people who make a family.</span>
            </div>
          </div>

          <div className="relative -mx-2 mt-3 md:mx-0 md:mt-0">
            <HeroIllustration />
          </div>
          <a href="#why-tye" className="absolute bottom-6 left-12 hidden items-center gap-2 text-[9px] font-medium tracking-[.08em] text-[#a09da6] transition-colors hover:text-[#6255c4] md:inline-flex">
            SCROLL A LITTLE <span className="h-px w-8 bg-[#c9c5cf]" />
          </a>
        </section>

        <section id="why-tye" className="scroll-mt-24 border-y border-[#ece9e2] bg-[#f4f1eb]">
          <div className="mx-auto grid max-w-[1240px] gap-12 px-5 py-20 sm:px-8 md:grid-cols-[.83fr_1.17fr] md:items-center md:gap-16 md:py-28 lg:px-12">
            <div>
              <p className="section-eyebrow"><span /> WHY FAMILIES NEED A LITTLE HELP</p>
              <h2 className="mt-5 max-w-[490px] text-[clamp(2.5rem,4.6vw,4.1rem)] font-medium leading-[1.06] tracking-[-.065em] text-[#222333]">
                Family life is busy enough. <span className="font-serif font-normal italic text-[#786bc9]">Staying organized shouldn&apos;t be.</span>
              </h2>
              <p className="mt-6 max-w-[410px] text-[12px] leading-[1.85] text-[#7d7b80]">
                The plans that hold a family together are everywhere. In apps, on notes, in texts, and in someone&apos;s head. No wonder it&apos;s hard to keep up.
              </p>
              <ul className="mt-7 space-y-3.5">
                {painPoints.map((point) => (
                  <li key={point} className="flex items-center gap-3 text-[10px] text-[#62626d] sm:text-[11px]">
                    <span className="flex h-[19px] w-[19px] shrink-0 items-center justify-center rounded-full bg-white text-[#b67d69]"><span className="h-1.5 w-1.5 rounded-full bg-[#d39179]" /></span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative min-h-[370px] overflow-hidden rounded-[24px] border border-[#e8e3d8] bg-[#fbfaf7] p-6 sm:min-h-[440px] sm:p-9">
              <div className="absolute right-[-35px] top-[-66px] h-52 w-52 rounded-full border border-[#eee9e0]" />
              <div className="absolute right-[-12px] top-[-42px] h-40 w-40 rounded-full border border-[#eee9e0]" />
              <p className="relative z-10 text-[8px] font-bold tracking-[.17em] text-[#a09ba0]">A FAMILIAR KIND OF TANGLE</p>
              <div className="relative mx-auto mt-6 h-[245px] max-w-[510px] sm:mt-8 sm:h-[300px]">
                <svg className="absolute inset-0 h-full w-full" viewBox="0 0 520 300" fill="none" aria-hidden="true">
                  <path d="M111 73C173 74 187 135 256 151M399 57C349 74 347 130 270 151M108 226C165 208 192 173 256 153M412 223C350 208 328 173 270 153" stroke="#d7d1c8" strokeWidth="1.5" strokeDasharray="4 6" />
                  <path d="M260 153C315 163 338 201 379 231" stroke="#9588d5" strokeWidth="1.6" strokeDasharray="4 6" />
                  <circle cx="260" cy="153" r="4" fill="#897bd1" />
                </svg>
                <div className="absolute left-[1%] top-[5%] rotate-[-6deg] rounded-xl border border-[#ece9e4] bg-white px-3 py-2.5 shadow-[0_8px_20px_rgba(54,50,45,.05)] sm:px-4">
                  <div className="flex items-center gap-2"><CalendarDays size={14} className="text-[#8d80d1]" /><span className="text-[8px] font-medium text-[#65656e]">Work calendar</span></div>
                </div>
                <div className="absolute right-[1%] top-[2%] rotate-[5deg] rounded-xl border border-[#ece9e4] bg-white px-3 py-2.5 shadow-[0_8px_20px_rgba(54,50,45,.05)] sm:px-4">
                  <div className="flex items-center gap-2"><School size={14} className="text-[#c48669]" /><span className="text-[8px] font-medium text-[#65656e]">School emails</span></div>
                </div>
                <div className="absolute bottom-[6%] left-[0%] rotate-[4deg] rounded-xl border border-[#ece9e4] bg-white px-3 py-2.5 shadow-[0_8px_20px_rgba(54,50,45,.05)] sm:px-4">
                  <div className="flex items-center gap-2"><ShoppingBasket size={14} className="text-[#729377]" /><span className="text-[8px] font-medium text-[#65656e]">A note on the fridge</span></div>
                </div>
                <div className="absolute bottom-[6%] right-[0%] rotate-[-4deg] rounded-xl border border-[#ece9e4] bg-white px-3 py-2.5 shadow-[0_8px_20px_rgba(54,50,45,.05)] sm:px-4">
                  <div className="flex items-center gap-2"><MessageCircle size={14} className="text-[#d19179]" /><span className="text-[8px] font-medium text-[#65656e]">“Did you remember...?”</span></div>
                </div>
                <div className="absolute left-1/2 top-1/2 z-10 flex h-[116px] w-[116px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-[27px] border border-white/80 bg-[#6c5ec8] text-white shadow-[0_12px_35px_rgba(89,75,177,.22)] sm:h-[136px] sm:w-[136px]">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15"><Heart size={17} /></span>
                  <span className="mt-2 text-[12px] font-semibold tracking-[-.04em]">One family.</span>
                  <span className="text-[8px] text-white/70">Many moving pieces.</span>
                </div>
                <span className="absolute left-[26%] top-[35%] h-2 w-2 rounded-full bg-[#d8a286]" />
                <span className="absolute right-[25%] bottom-[30%] h-2 w-2 rounded-full bg-[#8f83d1]" />
              </div>
              <div className="relative z-10 mx-auto flex max-w-[430px] items-center justify-center gap-2 border-t border-[#ece9e2] pt-4 text-center">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#eeebfb] text-[#7062c7]"><Sparkles size={12} /></span>
                <p className="m-0 text-[9px] leading-relaxed text-[#777681]">Tye brings the scattered pieces into one shared picture.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="scroll-mt-20 mx-auto max-w-[1320px] px-5 py-20 sm:px-8 md:py-28 lg:px-12">
          <div className="mx-auto max-w-[680px] text-center">
            <p className="section-eyebrow justify-center"><span /> THE WHOLE PICTURE</p>
            <h2 className="mt-5 text-[clamp(2.5rem,4.8vw,4.25rem)] font-medium leading-[1.04] tracking-[-.065em] text-[#202232]">
              One place for everything that makes a family, <span className="font-serif font-normal italic text-[#7467c7]">a family.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-[500px] text-[12px] leading-[1.8] text-[#85848e]">
              All the little things that make up a lot of life, thoughtfully brought together.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-4 sm:mt-16 sm:grid-cols-2 lg:grid-cols-12">
            <article className="feature-card bg-[#f0edff] lg:col-span-7">
              <div className="flex items-center gap-2 text-[#7467c9]"><CalendarDays size={15} /><span className="feature-index">01 / 06</span></div>
              <h3>Family calendar & events</h3>
              <p>Everyone&apos;s plans, connected. From the school run to the Saturday things you don&apos;t want to miss.</p>
              <CalendarVisual />
            </article>
            <article className="feature-card bg-[#fbf4ef] lg:col-span-5">
              <div className="flex items-center gap-2 text-[#bf8066]"><ListChecks size={15} /><span className="feature-index">02 / 06</span></div>
              <h3>Tasks & chores</h3>
              <p>Share the load, keep little routines moving, and let everyone have a hand in home.</p>
              <ChoresVisual />
            </article>
            <article className="feature-card bg-[#eff5ef] lg:col-span-5">
              <div className="flex items-center gap-2 text-[#698c72]"><ShoppingBasket size={15} /><span className="feature-index">03 / 06</span></div>
              <h3>Shared groceries</h3>
              <p>One list for everyone. Add what&apos;s running low, and pick things up together.</p>
              <GroceriesVisual />
            </article>
            <article className="feature-card bg-[#f8efe5] lg:col-span-7">
              <div className="flex items-center gap-2 text-[#b6805e]"><Map size={15} /><span className="feature-index">04 / 06</span></div>
              <h3>Vacations & travel</h3>
              <p>Keep the dates, the little details, and the daydreaming in one place.</p>
              <TripVisual />
            </article>
            <article className="feature-card bg-[#f1f0f8] lg:col-span-6">
              <div className="flex items-center gap-2 text-[#756ab4]"><School size={15} /><span className="feature-index">05 / 06</span></div>
              <h3>School calendars</h3>
              <p>Bring school days, holidays, and important dates into the family picture with calendar connections.</p>
              <SchoolVisual />
            </article>
            <article className="feature-card bg-[#f6f3ee] lg:col-span-6">
              <div className="flex items-center gap-2 text-[#796cc3]"><Sparkles size={15} /><span className="feature-index">06 / 06</span></div>
              <h3>AI-powered recommendations</h3>
              <p>Helpful ideas that connect what&apos;s happening with what your family needs next.</p>
              <AiFeatureVisual />
            </article>
          </div>
        </section>

        <section className="relative overflow-hidden bg-[#201d45] text-white">
          <div className="ai-glow absolute -right-32 -top-44 h-[480px] w-[480px] rounded-full bg-[#7467d1]/25 blur-3xl" />
          <div className="ai-glow-secondary absolute -bottom-60 left-[18%] h-[440px] w-[440px] rounded-full bg-[#c28d77]/10 blur-3xl" />
          <div className="relative mx-auto grid max-w-[1240px] gap-12 px-5 py-20 sm:px-8 md:grid-cols-[.9fr_1.1fr] md:items-center md:gap-16 md:py-28 lg:px-12">
            <div>
              <p className="section-eyebrow section-eyebrow-light"><span /> THE INTELLIGENCE BEHIND TYE</p>
              <h2 className="mt-5 max-w-[570px] text-[clamp(2.65rem,5vw,4.5rem)] font-medium leading-[1.03] tracking-[-.065em]">
                More than organization. <span className="font-serif font-normal italic text-[#c4b9ff]">A little intelligence</span> behind every family decision.
              </h2>
              <p className="mt-6 max-w-[470px] text-[12px] leading-[1.9] text-white/65">
                Tye is designed to understand the rhythm of your family: the routines, preferences, responsibilities, and plans that shape everyday life.
              </p>
              <div className="mt-7 flex items-start gap-3 border-l border-[#b9aefa]/60 pl-4">
                <Sparkles size={15} className="mt-0.5 shrink-0 text-[#c4b9ff]" />
                <p className="m-0 max-w-[420px] text-[10px] leading-[1.75] text-white/75">Not another thing to manage. A thoughtful companion that helps the things you already manage make more sense together.</p>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[570px]">
              <div className="absolute -left-5 top-[14%] hidden h-16 w-16 rounded-full border border-white/10 sm:block" />
              <div className="relative rounded-[22px] border border-white/10 bg-white/[.075] p-4 shadow-[0_30px_80px_rgba(0,0,0,.22)] backdrop-blur-xl sm:p-6">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#7769d2] text-white"><Sparkles size={15} /></span>
                    <span><strong className="block text-[10px] font-semibold">A little help from Tye</strong><small className="mt-0.5 block text-[8px] text-white/45">A more connected kind of thinking</small></span>
                  </div>
                  <span className="flex items-center gap-1.5 text-[8px] text-white/45"><i className="h-1.5 w-1.5 rounded-full bg-[#8fc89d]" /> Here when you need me</span>
                </div>
                <div className="space-y-3 py-5">
                  {aiExamples.map((example, index) => (
                    <div key={example} className={`flex items-start gap-2.5 ${index % 2 === 0 ? "" : "pl-5 sm:pl-10"}`}>
                      <span className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg ${index === 0 ? "bg-[#f2e8ff] text-[#7565c5]" : index === 1 ? "bg-[#e6f0e8] text-[#648b70]" : index === 2 ? "bg-[#fff0e7] text-[#bc7b61]" : "bg-[#e4edf3] text-[#62819a]"}`}>
                        {index === 0 ? <Clock3 size={12} /> : index === 1 ? <ShoppingBasket size={12} /> : index === 2 ? <School size={12} /> : <CalendarDays size={12} />}
                      </span>
                      <p className="m-0 rounded-xl border border-white/[.08] bg-white/[.065] px-3 py-2.5 text-[8px] leading-[1.7] text-white/75 sm:text-[9px]">{example}</p>
                    </div>
                  ))}
                </div>
                <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#161433]/55 px-3 py-2.5 text-[8px] text-white/35">
                  <MessageCircle size={13} /> Ask about the week, the list, or anything in between...
                  <span className="ml-auto flex h-6 w-6 items-center justify-center rounded-lg bg-[#7567ce] text-white"><ArrowUpRight size={12} /></span>
                </div>
              </div>
              <p className="mt-4 flex items-center justify-center gap-2 text-center text-[8px] tracking-[.06em] text-white/40"><Sparkles size={11} className="text-[#b8adf2]" /> PROACTIVE BY DESIGN. ALWAYS ON YOUR FAMILY&apos;S SIDE.</p>
            </div>
          </div>
        </section>

        <section id="how-it-works" className="scroll-mt-20 mx-auto max-w-[1240px] px-5 py-20 sm:px-8 md:py-28 lg:px-12">
          <div className="text-center">
            <p className="section-eyebrow justify-center"><span /> SIMPLE BY DESIGN</p>
            <h2 className="mt-5 text-[clamp(2.5rem,4.6vw,4rem)] font-medium leading-[1.05] tracking-[-.065em] text-[#202232]">A simpler way to manage family life.</h2>
            <p className="mx-auto mt-4 max-w-[430px] text-[11px] leading-[1.8] text-[#86858e]">A little less keeping track. A little more being together.</p>
          </div>
          <div className="relative mt-14 grid gap-10 md:grid-cols-3 md:gap-7">
            <div className="absolute left-[17%] right-[17%] top-7 hidden h-px bg-[#e7e3da] md:block" />
            {[
              { number: "01", icon: <UsersRound size={18} />, title: "Bring everyone together", text: "Create a shared family space for the people and plans that matter.", tone: "bg-[#f0edff] text-[#7163c8]" },
              { number: "02", icon: <CalendarDays size={18} />, title: "Keep life organized", text: "Bring schedules, responsibilities, shopping, and plans into one place.", tone: "bg-[#fbefe7] text-[#bd8066]" },
              { number: "03", icon: <Sparkles size={18} />, title: "Let Tye help", text: "Get thoughtful suggestions that make the next little decision easier.", tone: "bg-[#eaf2eb] text-[#698e74]" },
            ].map((step) => (
              <article key={step.number} className="relative z-10 flex flex-col items-center text-center">
                <span className={`flex h-14 w-14 items-center justify-center rounded-[18px] border-[5px] border-[#faf9f6] ${step.tone}`}>{step.icon}</span>
                <span className="mt-5 text-[8px] font-bold tracking-[.14em] text-[#a19fa8]">STEP {step.number}</span>
                <h3 className="mb-0 mt-2 text-[15px] font-semibold tracking-[-.03em] text-[#333440]">{step.title}</h3>
                <p className="mb-0 mt-2 max-w-[260px] text-[10px] leading-[1.8] text-[#85848e]">{step.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="download" className="scroll-mt-20 border-y border-[#e8e3f0] bg-[#f1eff9]">
          <div className="mx-auto grid max-w-[1240px] items-center gap-10 px-5 py-16 sm:px-8 md:grid-cols-[1.1fr_.9fr] md:gap-16 md:py-20 lg:px-12">
            <div>
              <p className="section-eyebrow"><span /> THE TYE APP</p>
              <h2 className="mt-5 max-w-[620px] text-[clamp(2.4rem,4.5vw,3.8rem)] font-medium leading-[1.05] tracking-[-.065em] text-[#202232]">
                Your family, a little closer—wherever you are.
              </h2>
              <p className="mt-5 max-w-[520px] text-[15px] leading-[1.8] text-[#686773]">
                Tye is coming soon to iPhone and Android. We&apos;ll share the App Store and Google Play links here as soon as they&apos;re ready.
              </p>
            </div>
            <div className="rounded-[24px] border border-[#e3dfed] bg-[#faf9f6] p-6 sm:p-8">
              <p className="mb-5 text-[11px] font-bold tracking-[.14em] text-[#777681]">COMING SOON TO</p>
              <AppStoreButtons />
            </div>
          </div>
        </section>

        <section id="vision" className="scroll-mt-20 border-y border-[#e8e3f0] bg-[#f1eff9]">
          <div className="mx-auto grid max-w-[1240px] gap-12 px-5 py-20 sm:px-8 md:grid-cols-[.7fr_1.3fr] md:items-center md:gap-20 md:py-28 lg:px-12">
            <div className="relative mx-auto flex h-[245px] w-[245px] items-center justify-center md:h-[310px] md:w-[310px]">
              <span className="absolute inset-0 rounded-full border border-[#d9d4e8]" />
              <span className="absolute inset-[13%] rounded-full border border-[#d9d4e8]" />
              <span className="absolute inset-[26%] rounded-full border border-[#d9d4e8]" />
              <span className="absolute inset-[39%] rounded-full border border-[#d9d4e8]" />
              <span className="relative flex h-16 w-16 items-center justify-center rounded-[20px] bg-[#6d5fc9] shadow-[0_12px_30px_rgba(92,78,177,.2)]"><Image src="/images/tye-logo.png" alt="" width={36} height={30} className="h-8 w-9 object-contain brightness-0 invert" /></span>
              <span className="absolute right-[6%] top-[23%] h-3 w-3 rounded-full bg-[#d99c7f]" />
              <span className="absolute bottom-[12%] left-[19%] h-2 w-2 rounded-full bg-[#849e8a]" />
            </div>
            <div>
              <p className="section-eyebrow"><span /> A BIGGER PICTURE</p>
              <h2 className="mt-5 max-w-[720px] text-[clamp(2.6rem,5vw,4.5rem)] font-medium leading-[1.02] tracking-[-.07em] text-[#222333]">
                We&apos;re building the <span className="font-serif font-normal italic text-[#7669c7]">operating system</span> for family life.
              </h2>
              <div className="mt-7 grid gap-5 sm:grid-cols-2">
                <p className="m-0 text-[11px] leading-[1.9] text-[#75747f]">Tye is built around a simple belief: managing family life should not feel like managing a dozen different apps.</p>
                <p className="m-0 text-[11px] leading-[1.9] text-[#75747f]">We envision a future where schedules, routines, responsibilities, and preferences come together in one intelligent space.</p>
              </div>
              <p className="mt-5 max-w-[640px] text-[11px] leading-[1.9] text-[#75747f]">A place that doesn&apos;t just help you organize life, but understands it, anticipates what comes next, and helps bring everything together.</p>
              <div className="mt-7 flex items-center gap-2 text-[9px] font-semibold tracking-[.08em] text-[#7164c1]"><span className="h-px w-7 bg-[#aa9fe0]" /> TYE — TIE EVERYTHING TOGETHER.</div>
            </div>
          </div>
        </section>

        <section id="faq" className="scroll-mt-20 mx-auto grid max-w-[1240px] gap-12 px-5 py-20 sm:px-8 md:grid-cols-[.7fr_1.3fr] md:gap-20 md:py-28 lg:px-12">
          <div>
            <p className="section-eyebrow"><span /> GOOD QUESTIONS</p>
            <h2 className="mt-5 max-w-[400px] text-[clamp(2.5rem,4.5vw,3.9rem)] font-medium leading-[1.04] tracking-[-.065em] text-[#202232]">A few things you might be wondering.</h2>
            <p className="mt-5 max-w-[340px] text-[11px] leading-[1.8] text-[#85848e]">Still curious? We&apos;d love to hear what matters to your family.</p>
            <a href="mailto:help@gettye.com?subject=A%20question%20about%20Tye" className="mt-5 inline-flex items-center gap-2 text-[10px] font-semibold text-[#6b5ec2] hover:text-[#4e42ac]">Talk to us <ArrowUpRight size={13} /></a>
          </div>
          <div className="divide-y divide-[#eae8e5] border-y border-[#eae8e5]">
            {faqs.map((faq) => (
              <details key={faq.question} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[12px] font-semibold text-[#383944] marker:hidden">
                  {faq.question}
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#e7e5e9] text-[#8176c8] transition-transform group-open:rotate-45"><ArrowUpRight size={14} /></span>
                </summary>
                <p className="mb-0 mt-3 max-w-[620px] pr-10 text-[10px] leading-[1.85] text-[#7c7b85]">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section id="get-started" className="scroll-mt-20 px-5 pb-16 sm:px-8 md:pb-20 lg:px-12">
          <div className="closing-panel relative mx-auto max-w-[1320px] overflow-hidden rounded-[28px] bg-[#6255c4] px-6 py-16 text-center text-white sm:px-12 sm:py-20">
            <span className="closing-orbit absolute -left-16 -top-32 h-72 w-72 rounded-full border border-white/10" />
            <span className="closing-orbit absolute -right-14 -bottom-44 h-[390px] w-[390px] rounded-full border border-white/10" />
            <span className="closing-orbit absolute right-[14%] top-[-170px] h-[300px] w-[300px] rounded-full border border-white/[.07]" />
            <span className="relative mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-white/10"><Sparkles size={19} /></span>
            <p className="relative mt-5 text-[8px] font-bold tracking-[.18em] text-white/60">A LITTLE MORE ROOM FOR WHAT MATTERS</p>
            <h2 className="relative mx-auto mt-4 max-w-[750px] text-[clamp(2.7rem,6vw,5.2rem)] font-medium leading-[1] tracking-[-.07em]">Bring your family life <span className="font-serif font-normal italic text-[#dcd6ff]">together.</span></h2>
            <p className="relative mx-auto mt-5 max-w-[420px] text-[12px] leading-[1.8] text-white/75">Less coordination. Less confusion. More time for what matters.</p>
            <a href="mailto:help@gettye.com?subject=I%27d%20like%20to%20learn%20about%20Tye" className="relative mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 text-[11px] font-semibold text-[#5548b5] transition-all hover:-translate-y-0.5 hover:bg-[#f4f1ff]">Get started <ArrowRight size={15} /></a>
            <p className="relative mb-0 mt-4 text-[8px] text-white/45">Tye is taking shape. Say hello and we&apos;ll keep you in the loop.</p>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#eae8e2] bg-[#f5f3ee]">
        <div className="mx-auto max-w-[1320px] px-5 pb-7 pt-12 sm:px-8 lg:px-12">
          <div className="grid gap-10 border-b border-[#e4e1da] pb-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr_1.2fr]">
            <div className="max-w-[290px]">
              <a href="#top" className="inline-flex items-center gap-2" aria-label="Tye home">
                <Image src="/images/tye-logo.png" alt="" width={34} height={29} className="h-[29px] w-[34px] object-contain" />
              </a>
              <p className="mt-4 text-[14px] leading-[1.8] text-[#72717c]">A more thoughtful way to bring family life together. The everyday, all in one place.</p>
              <p className="mt-4 flex items-center gap-1.5 text-[12px] text-[#777681]"><Heart size={13} className="text-[#c78874]" /> Made for the people who make a family.</p>
            </div>
            <FooterGroup title="EXPLORE" links={[["Features", "#features"], ["How it works", "#how-it-works"], ["Our vision", "#vision"], ["FAQ", "#faq"]]} />
            <FooterGroup title="WHAT TYE BRINGS TOGETHER" links={[["Family calendar", "#features"], ["Tasks & chores", "#features"], ["Shared groceries", "#features"], ["School & travel", "#features"]]} />
            <div>
              <p className="mb-4 text-[11px] font-bold tracking-[.15em] text-[#777681]">SAY HELLO</p>
              <a href="mailto:help@gettye.com" className="flex items-center gap-2 text-[14px] text-[#6b5ec2] hover:text-[#4e42ac]">help@gettye.com <ArrowUpRight size={14} /></a>
              <p className="mt-4 max-w-[230px] text-[12px] leading-[1.7] text-[#777681]">Questions, ideas, or a family story? We&apos;re listening.</p>
            </div>
            <div>
              <p className="mb-4 text-[11px] font-bold tracking-[.15em] text-[#777681]">GET THE APP</p>
              <AppStoreButtons variant="footer" />
            </div>
          </div>
          <div className="flex flex-col gap-3 pt-5 text-[12px] text-[#777681] sm:flex-row sm:items-center sm:justify-between">
            <span>© 2026 Tye. Tie everything together.</span>
            <div className="flex items-center gap-5">
              <Link className="transition-colors hover:text-[#6658be]" href="/privacy-policy">Privacy policy</Link>
              <Link className="transition-colors hover:text-[#6658be]" href="/terms-of-use">Terms of use</Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

function FooterGroup({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <p className="mb-4 text-[11px] font-bold tracking-[.15em] text-[#777681]">{title}</p>
      <ul className="m-0 list-none space-y-3 p-0">
        {links.map(([label, href]) => <li key={label}><a href={href} className="text-[14px] leading-[1.6] text-[#62626d] transition-colors hover:text-[#6658be]">{label}</a></li>)}
      </ul>
    </div>
  );
}
