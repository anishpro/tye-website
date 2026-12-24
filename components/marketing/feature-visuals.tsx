import {
  ArrowUpRight,
  Check,
  Clock3,
  MapPin,
  Sparkles,
  School,
  ShoppingBasket,
} from "lucide-react";

export function CalendarVisual() {
  return (
    <div className="mt-7 overflow-hidden rounded-xl border border-white/90 bg-white/90 p-3.5 shadow-[0_10px_28px_rgba(66,58,118,.07)] sm:p-4">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-[9px] font-semibold text-[#4d4d59]">A week with the Harpers</span>
        <span className="text-[8px] text-[#9695a0]">Dec 21 – 27</span>
      </div>
      <div className="grid grid-cols-7 gap-1.5">
        {["M", "T", "W", "T", "F", "S", "S"].map((day, index) => (
          <div key={`${day}-${index}`} className="text-center">
            <span className="block text-[7px] text-[#a2a1aa]">{day}</span>
            <span className={`mx-auto mt-1 flex h-5 w-5 items-center justify-center rounded-full text-[8px] ${index === 3 ? "bg-[#6f61c7] font-semibold text-white" : "text-[#696a75]"}`}>{21 + index}</span>
            <span className={`mx-auto mt-2 block h-[35px] rounded-[4px] ${index === 3 ? "bg-[#eeeaff]" : index === 5 ? "bg-[#e8f1e9]" : "bg-[#f7f6f7]"}`} />
            {index === 3 && <span className="mx-auto mt-1 block h-4 w-full rounded-[4px] bg-[#fff0e7]" />}
          </div>
        ))}
      </div>
    </div>
  );
}

export function ChoresVisual() {
  const items = [
    { name: "Pack soccer bag", who: "S", done: true, color: "bg-[#f3e0e7] text-[#a05c73]" },
    { name: "Water the plants", who: "D", done: false, color: "bg-[#dcecf4] text-[#587a91]" },
    { name: "Read together", who: "E", done: false, color: "bg-[#f2e9d2] text-[#8d7449]" },
  ];
  return (
    <div className="mt-7 rounded-xl border border-[#f0edf0] bg-white p-3.5 shadow-[0_10px_28px_rgba(66,58,118,.055)] sm:p-4">
      <div className="mb-2 flex items-center justify-between"><span className="text-[9px] font-semibold text-[#4c4c58]">Today&apos;s little wins</span><span className="rounded-full bg-[#f2efff] px-2 py-1 text-[7px] font-semibold text-[#756bc0]">2 left</span></div>
      <div className="space-y-1">
        {items.map((item) => (
          <div key={item.name} className="flex min-h-9 items-center gap-2 border-t border-[#f3f1f3]">
            <span className={`flex h-3.5 w-3.5 items-center justify-center rounded-[4px] border ${item.done ? "border-[#8274cf] bg-[#8274cf] text-white" : "border-[#d8d6df] text-transparent"}`}><Check size={9} /></span>
            <span className={`flex-1 text-[8px] ${item.done ? "text-[#a1a0a9] line-through" : "text-[#5f6069]"}`}>{item.name}</span>
            <span className={`flex h-5 w-5 items-center justify-center rounded-full text-[7px] font-semibold ${item.color}`}>{item.who}</span>
          </div>
        ))}
      </div>
      <div className="mt-2 flex items-center gap-1.5 text-[7px] text-[#9b9aa3]"><Clock3 size={11} /> Your family, sharing the load</div>
    </div>
  );
}

export function GroceriesVisual() {
  return (
    <div className="mt-7 rounded-xl border border-[#e7ede5] bg-white/85 p-3.5 shadow-[0_10px_28px_rgba(66,58,118,.05)] sm:p-4">
      <div className="mb-2 flex items-center justify-between"><span className="flex items-center gap-1.5 text-[9px] font-semibold text-[#4c5550]"><ShoppingBasket size={13} className="text-[#72927a]" /> Weekend groceries</span><span className="text-[7px] text-[#929c94]">3 of 6</span></div>
      <div className="mb-3 h-1 overflow-hidden rounded-full bg-[#edf1eb]"><span className="block h-full w-1/2 rounded-full bg-[#88a991]" /></div>
      <div className="grid grid-cols-2 gap-x-4">
        {[
          ["Avocados", true],
          ["Cherry tomatoes", false],
          ["Oat milk", true],
          ["Something sweet", false],
        ].map(([name, done]) => (
          <div className="flex min-h-8 items-center gap-2 border-t border-[#eff1ed]" key={String(name)}>
            <span className={`flex h-3.5 w-3.5 items-center justify-center rounded-full border ${done ? "border-[#7eaa88] bg-[#7eaa88] text-white" : "border-[#d8ddd7] text-transparent"}`}><Check size={8} /></span>
            <span className={`text-[8px] ${done ? "text-[#a4aaa4] line-through" : "text-[#626861]"}`}>{name}</span>
          </div>
        ))}
      </div>
      <div className="mt-2 flex items-center gap-1.5 text-[7px] text-[#849887]"><Sparkles size={10} /> Shared by everyone</div>
    </div>
  );
}

export function TripVisual() {
  return (
    <div className="trip-artwork relative mt-6 h-[150px] overflow-hidden rounded-xl">
      <span className="absolute right-[17%] top-[18px] h-12 w-12 rounded-full bg-[#fff0cb]/90 shadow-[0_0_34px_rgba(255,241,205,.55)]" />
      <span className="trip-hill-back absolute -bottom-12 -left-[12%] h-[120px] w-[83%] rounded-[50%] bg-[#bac1a1]" />
      <span className="trip-hill-front absolute -bottom-[68px] -right-[13%] h-[160px] w-[98%] rounded-[50%] bg-[#6c8574]" />
      <div className="absolute inset-x-4 bottom-3 flex items-end justify-between">
        <span><span className="block text-[7px] font-bold tracking-[.16em] text-white/70">NEXT FAMILY ADVENTURE</span><strong className="mt-1 block font-serif text-[24px] font-normal tracking-[-.04em] text-white">Cannon Beach</strong></span>
        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/60 text-white"><MapPin size={15} /></span>
      </div>
    </div>
  );
}

export function SchoolVisual() {
  return (
    <div className="mt-7 flex items-center gap-3 rounded-xl border border-[#eae7f4] bg-white/80 p-3.5 sm:p-4">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#efedfb] text-[#776cc3]"><School size={19} /></span>
      <div className="min-w-0 flex-1">
        <div className="mb-2 flex items-center justify-between"><span className="truncate text-[8px] font-semibold text-[#535360]">Harper Elementary</span><span className="flex items-center gap-1 text-[7px] text-[#739479]"><i className="h-1.5 w-1.5 rounded-full bg-[#7eaf87]" /> Synced</span></div>
        <div className="flex gap-1.5">
          <div className="flex-1 rounded-md bg-[#f7f4fd] px-2 py-1.5"><span className="block text-[6px] font-bold tracking-wider text-[#958abf]">DEC 24</span><span className="mt-1 block truncate text-[7px] text-[#696875]">Winter sing-along</span></div>
          <div className="flex-1 rounded-md bg-[#fff4ed] px-2 py-1.5"><span className="block text-[6px] font-bold tracking-wider text-[#ba8c76]">JAN 05</span><span className="mt-1 block truncate text-[7px] text-[#696875]">Back to school</span></div>
        </div>
      </div>
      <ArrowUpRight size={13} className="shrink-0 text-[#a6a2b5]" />
    </div>
  );
}

export function AiFeatureVisual() {
  return (
    <div className="mt-7 space-y-2.5">
      <div className="ml-auto max-w-[84%] rounded-[14px] rounded-br-[4px] bg-[#f1efff] px-3.5 py-2.5 text-[8px] leading-relaxed text-[#625b86]">Can you help us make Thursday feel less rushed?</div>
      <div className="flex max-w-[94%] gap-2 rounded-[14px] rounded-bl-[4px] border border-white/80 bg-white/85 px-3.5 py-3 shadow-[0_8px_20px_rgba(66,58,118,.05)]">
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#6d5fc9] text-white"><Sparkles size={12} /></span>
        <p className="m-0 text-[8px] leading-[1.65] text-[#676773]">I found a 45-minute window before pickup. Want a reminder to grab groceries then?</p>
      </div>
    </div>
  );
}
