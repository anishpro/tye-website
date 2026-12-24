import {
  ArrowUpRight,
  CalendarDays,
  Check,
  Clock3,
  Sparkles,
  ShoppingBasket,
} from "lucide-react";

const schedule = [
  { time: "3:00", label: "School pickup", tint: "bg-[#eeeaff] text-[#6f61c7]" },
  { time: "4:30", label: "Doctor appointment", tint: "bg-[#fff0e7] text-[#c17b60]" },
  { time: "5:30", label: "Soccer practice", tint: "bg-[#eaf3ec] text-[#648a72]" },
];

export function HeroIllustration() {
  return (
    <div className="hero-stage relative mx-auto aspect-[1.02] w-full max-w-[610px]" role="img" aria-label="A preview of Tye connecting a family calendar, tasks, groceries, and an AI suggestion">
      <div className="hero-halo absolute inset-[5%] rounded-full bg-[#e9e5fb]" />
      <div className="hero-sun absolute right-[11%] top-[5%] h-20 w-20 rounded-full bg-[#f4d9bd]" />
      <svg className="absolute inset-0 z-0 h-full w-full" viewBox="0 0 600 590" fill="none" aria-hidden="true">
        <path d="M111 198C173 127 235 181 276 230C330 296 394 320 492 235" stroke="#a49adf" strokeWidth="1.5" strokeDasharray="4 7" />
        <path d="M118 395C193 437 265 413 316 357C381 286 437 315 501 393" stroke="#d8a98b" strokeWidth="1.5" strokeDasharray="4 7" />
        <circle cx="111" cy="198" r="4" fill="#897bd1" />
        <circle cx="492" cy="235" r="4" fill="#897bd1" />
        <circle cx="118" cy="395" r="4" fill="#d89d7d" />
        <circle cx="501" cy="393" r="4" fill="#d89d7d" />
      </svg>

      <div className="hero-calendar float-gently absolute left-[8%] top-[13%] z-10 w-[76%] rounded-[20px] border border-white/80 bg-white p-5 shadow-[0_22px_65px_rgba(53,48,100,.13)] sm:p-6">
        <div className="mb-5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#f0edff] text-[#7062c9]"><CalendarDays size={17} /></span>
            <div>
              <p className="m-0 text-[8px] font-bold tracking-[.16em] text-[#9896a3]">THE HARPER FAMILY</p>
              <p className="mb-0 mt-1 text-[12px] font-semibold text-[#31313d]">Thursday, December 24</p>
            </div>
          </div>
          <span className="rounded-full bg-[#f4f2fc] px-2.5 py-1 text-[8px] font-semibold text-[#766bc3]">TODAY</span>
        </div>
        <div className="space-y-2.5">
          {schedule.map((event, index) => (
            <div key={event.label} className="flex items-center gap-3">
              <span className="w-[37px] shrink-0 text-[9px] font-medium tabular-nums text-[#9999a3]">{event.time}<small className="ml-0.5 text-[7px]">PM</small></span>
              <span className={`flex min-h-[39px] flex-1 items-center justify-between rounded-lg px-3 ${event.tint}`}>
                <span className="text-[9px] font-medium">{event.label}</span>
                <span className={`h-5 w-5 rounded-full border border-white/90 ${index === 0 ? "bg-[#f2dce5]" : index === 1 ? "bg-[#dcebf5]" : "bg-[#f2e8ce]"}`} />
              </span>
            </div>
          ))}
        </div>
        <div className="mt-4 flex items-center justify-between border-t border-[#f1eff3] pt-3">
          <span className="flex items-center gap-1.5 text-[8px] text-[#9999a3]"><Clock3 size={12} /> 4 plans today</span>
          <span className="flex -space-x-1.5">
            <i className="h-5 w-5 rounded-full border-2 border-white bg-[#f3dfe5]" />
            <i className="h-5 w-5 rounded-full border-2 border-white bg-[#dcebf4]" />
            <i className="h-5 w-5 rounded-full border-2 border-white bg-[#f2e8ce]" />
          </span>
        </div>
      </div>

      <div className="hero-tasks float-gently-late absolute bottom-[9%] left-[1%] z-20 w-[47%] rounded-[16px] border border-white/80 bg-white p-4 shadow-[0_18px_45px_rgba(53,48,100,.12)] sm:p-5">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-[10px] font-semibold text-[#373743]">Little things, handled</span>
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#fff0e8] text-[#c17f63]"><Check size={13} /></span>
        </div>
        <div className="space-y-2.5">
          <div className="flex items-center gap-2"><span className="flex h-3.5 w-3.5 items-center justify-center rounded border border-[#8c80d8] bg-[#8c80d8] text-white"><Check size={9} /></span><span className="text-[8px] text-[#9b9ba4] line-through">Pack soccer bag</span></div>
          <div className="flex items-center gap-2"><span className="h-3.5 w-3.5 rounded border border-[#d9d7e0]" /><span className="text-[8px] text-[#5c5d68]">Water the plants</span></div>
        </div>
      </div>

      <div className="hero-groceries float-gently absolute bottom-[13%] right-[1%] z-20 w-[43%] rounded-[16px] border border-white/80 bg-[#fdfbf5] p-4 shadow-[0_18px_45px_rgba(53,48,100,.11)] sm:p-5">
        <div className="mb-3 flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#eaf2eb] text-[#66866e]"><ShoppingBasket size={14} /></span>
          <span className="text-[10px] font-semibold text-[#484a4c]">Shared groceries</span>
        </div>
        <div className="flex items-center justify-between border-t border-[#eeece5] py-2 text-[8px] text-[#666772]"><span>Avocados</span><span className="text-[#a1a09a]">3 ripe</span></div>
        <div className="flex items-center justify-between border-t border-[#eeece5] py-2 text-[8px] text-[#666772]"><span>Oat milk</span><span className="text-[#a1a09a]">2 cartons</span></div>
        <div className="mt-1 flex items-center gap-1 text-[8px] font-medium text-[#6c9a76]"><Sparkles size={11} /> 4 things on your list</div>
      </div>

      <div className="hero-ai absolute right-[1%] top-[3%] z-30 flex max-w-[220px] items-start gap-2.5 rounded-2xl border border-white/80 bg-white/95 p-3.5 shadow-[0_16px_40px_rgba(53,48,100,.12)] sm:right-0 sm:p-4">
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#6c5ec8] text-white"><Sparkles size={14} /></span>
        <div><p className="m-0 text-[7px] font-bold tracking-[.12em] text-[#8176c6]">A LITTLE HELP FROM TYE</p><p className="mb-0 mt-1.5 text-[9px] leading-[1.55] text-[#5b5c67]">You have a 45-minute window before pickup. Need a grocery reminder?</p></div>
        <ArrowUpRight className="mt-0.5 shrink-0 text-[#a09ac5]" size={13} />
      </div>

      <span className="absolute left-[13%] top-[5%] z-20 h-2 w-2 rounded-full bg-[#c9a287]" />
      <span className="absolute bottom-[29%] right-[9%] z-20 h-2.5 w-2.5 rounded-full bg-[#8f83d4]" />
    </div>
  );
}
