"use client";

import Image from "next/image";
import { useState, type FormEvent, type ReactNode } from "react";
import { Check, Plus } from "lucide-react";
import { WaitlistButton } from "@/components/marketing/marketing-provider";

/* -------------------------------------------------------------------------
   Interactive checklists (02/06 Tasks & 03/06 Groceries)
------------------------------------------------------------------------- */

type CheckItem = { label: string; done: boolean; avatar?: { initial: string; color: string } };

function useChecklist(initial: CheckItem[]) {
  const [items, setItems] = useState(initial);
  const toggle = (index: number) =>
    setItems((prev) => prev.map((item, i) => (i === index ? { ...item, done: !item.done } : item)));
  const done = items.filter((item) => item.done).length;
  return { items, toggle, done };
}

function CheckRow({ item, onToggle }: { item: CheckItem; onToggle: () => void }) {
  return (
    <button type="button" role="checkbox" aria-checked={item.done} className={`check-item${item.done ? " done" : ""}`} onClick={onToggle}>
      <span className="check-left">
        <span className="check-box" aria-hidden="true">
          <Check size={12} strokeWidth={3} />
        </span>
        <span className="check-text">{item.label}</span>
      </span>
      {item.avatar && (
        <span className="avatar-tag" style={{ background: item.avatar.color }} aria-hidden="true">
          {item.avatar.initial}
        </span>
      )}
    </button>
  );
}

export function ChoreChecklist() {
  const { items, toggle, done } = useChecklist([
    { label: "Pack soccer bag", done: true, avatar: { initial: "S", color: "#021849" } },
    { label: "Water the plants", done: false, avatar: { initial: "D", color: "#034C81" } },
    { label: "Read together before bed", done: false, avatar: { initial: "E", color: "#0F8A5F" } },
  ]);
  return (
    <div className="ui-preview">
      <div className="ui-preview-head">
        <span>Today&apos;s household chores</span>
        <span className="ui-pill" aria-live="polite">
          {done} of {items.length} done
        </span>
      </div>
      <div className="check-list">
        {items.map((item, i) => (
          <CheckRow key={item.label} item={item} onToggle={() => toggle(i)} />
        ))}
      </div>
    </div>
  );
}

export function GroceryChecklist() {
  const { items, toggle, done } = useChecklist([
    { label: "Avocados (3)", done: true },
    { label: "Oat milk (2)", done: true },
    { label: "Sourdough bread", done: true },
    { label: "Cherry tomatoes", done: false },
    { label: "Fresh berries", done: false },
    { label: "Sparkling water", done: false },
  ]);
  return (
    <div className="ui-preview">
      <div className="ui-preview-head">
        <span>Weekend groceries</span>
        <span className="ui-pill sage" aria-live="polite">
          {done} of {items.length}
        </span>
      </div>
      <div className="progress-track" aria-hidden="true">
        <div className="progress-fill" style={{ width: `${Math.round((done / items.length) * 100)}%` }} />
      </div>
      <div className="grocery-grid">
        {items.map((item, i) => (
          <CheckRow key={item.label} item={item} onToggle={() => toggle(i)} />
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------
   Interactive Tye Assist playground
------------------------------------------------------------------------- */

type AssistReply = { q: string; heading: string; lines: ReactNode[]; tags: string[] };

const AI_PRESETS: Record<string, { chip: string } & AssistReply> = {
  weekend: {
    chip: "Help me plan our weekend",
    q: "Help me plan our weekend.",
    heading: "Here's a connected weekend draft for your family:",
    lines: [
      <><strong>Saturday 11:00 AM:</strong> Park picnic &amp; soccer warm-up</>,
      <><strong>Chores staged:</strong> Pack picnic basket &amp; soccer gear</>,
      <><strong>Groceries added:</strong> Fresh fruit, sourdough, oat milk &amp; snacks</>,
    ],
    tags: ["Calendar Event Staged", "2 Chores Assigned", "4 Grocery Items Ready"],
  },
  clash: {
    chip: "Check Thursday clashes",
    q: "Are there any schedule clashes this Thursday?",
    heading: "I spotted one overlap on Thursday:",
    lines: [
      <>Soccer practice (5:00 PM) overlaps with Dr. Patel&apos;s appointment (4:30&ndash;5:30 PM).</>,
      <>You also have a <strong>45-minute window at 2:15 PM</strong> before school pickup to grab groceries.</>,
    ],
    tags: ["1 Clash Detected", "Smart Shopping Window", "Reschedule Suggested"],
  },
  groceries: {
    chip: "Build a party shopping list",
    q: "Build a shopping list for Saturday's family dinner.",
    heading: "Staged a shared shopping list called Family Dinner Supplies:",
    lines: [<>2 packs sourdough bread &middot; 3 ripe avocados</>, <>Pasta, fresh basil, cherry tomatoes &amp; sparkling water</>],
    tags: ["6 Items Staged", "Synced to All Members", "Ready to Confirm"],
  },
  nye: {
    chip: "Plan New Year's Eve",
    q: "Help me plan New Year's Eve as a family in 7 days.",
    heading: "I've prepared a Family New Year's Eve draft for Dec 31 (6:00–11:59 PM):",
    lines: [
      <><strong>Event:</strong> Family New Year&apos;s Eve Plan (dinner, board games &amp; countdown)</>,
      <><strong>Checklist:</strong> Decorations, playlist &amp; snack prep</>,
      <>Tap <em>Confirm All</em> in Tye to add everything at once.</>,
    ],
    tags: ["NYE Event Drafted", "Prep Checklist Ready", "Family Invited"],
  },
};

export function AssistDemo() {
  const [active, setActive] = useState<string | null>("weekend");
  const [reply, setReply] = useState<AssistReply>(AI_PRESETS.weekend);
  const [input, setInput] = useState("");

  function choosePreset(key: string) {
    setActive(key);
    setReply(AI_PRESETS[key]);
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const value = input.trim();
    if (!value) return;
    setActive(null);
    setReply({
      q: value,
      heading: "Got it! Here's how Tye Assist connects that for your family:",
      lines: [
        <>Checked everyone&apos;s open calendar slots for conflicts</>,
        <>Staged a shared event, assigned prep chores, and added supplies to your family grocery list—ready for one-tap confirmation.</>,
      ],
      tags: ["Calendar Checked", "Tasks Staged", "Groceries Linked"],
    });
    setInput("");
  }

  return (
    <div className="ai-demo-box">
      <div className="ai-demo-label">Try Tye Assist interactively</div>

      <div className="prompt-chips" role="group" aria-label="Sample Tye Assist prompts">
        {Object.entries(AI_PRESETS).map(([key, preset]) => (
          <button
            key={key}
            type="button"
            className={`prompt-chip${active === key ? " active" : ""}`}
            aria-pressed={active === key}
            onClick={() => choosePreset(key)}
          >
            {preset.chip}
          </button>
        ))}
      </div>

      <div className="ai-conversation" aria-live="polite">
        <div className="msg-user">{reply.q}</div>
        <div className="msg-ai">
          <strong>{reply.heading}</strong>
          <ul>
            {reply.lines.map((line, i) => (
              <li key={i}>{line}</li>
            ))}
          </ul>
          <div className="msg-ai-tags">
            {reply.tags.map((tag) => (
              <span key={tag} className="msg-ai-tag">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      <form className="ai-input-bar" onSubmit={handleSubmit}>
        <label htmlFor="aiCustomInput" className="sr-only">
          Ask Tye Assist
        </label>
        <input
          id="aiCustomInput"
          type="text"
          placeholder="Ask about the week, groceries, or a family plan..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button type="submit" className="btn btn-primary">
          Ask <span aria-hidden="true">&rarr;</span>
        </button>
      </form>
    </div>
  );
}

/* -------------------------------------------------------------------------
   Real mobile app screenshot switcher ("The Tye App")
------------------------------------------------------------------------- */

const APP_SCREENS = [
  {
    title: "Family Dashboard",
    desc: "Proactive suggestions, today's events, chores, and groceries at a glance.",
    src: "/app-screenshots/screen-dashboard.webp",
    alt: "Tye home dashboard showing proactive suggestions, events, and chores",
  },
  {
    title: "Weekly & Monthly Calendar",
    desc: "Color-coded family schedules with Today and Upcoming views.",
    src: "/app-screenshots/screen-calendar.webp",
    alt: "Tye weekly and monthly family calendar with color-coded events",
  },
  {
    title: "Chores & Shared Groceries",
    desc: "Check off supplies and chores together with live quantities.",
    src: "/app-screenshots/screen-groceries.webp",
    alt: "Tye shared chores and party grocery list with checkable items and quantities",
  },
  {
    title: "Connected Event Plans",
    desc: "Alarms, family members, locations, and comments right inside every plan.",
    src: "/app-screenshots/screen-nye.webp",
    alt: "Tye event detail screen for a Family New Year's Eve Plan with reminder alarm and comments",
  },
  {
    title: "My Family Space",
    desc: "Invite parents, kids, and caregivers into one shared household space.",
    src: "/app-screenshots/screen-family.webp",
    alt: "Tye My Family screen listing connected household members",
  },
];

export function AppShowcase({ children }: { children: ReactNode }) {
  const [index, setIndex] = useState(0);
  const screen = APP_SCREENS[index];

  return (
    <div className="app-showcase-grid">
      <div>
        {children}

        <div className="app-tabs" role="tablist" aria-label="Real Tye app screens">
          {APP_SCREENS.map((s, i) => (
            <button
              key={s.title}
              type="button"
              role="tab"
              id={`app-tab-${i}`}
              aria-selected={i === index}
              aria-controls="app-screen-panel"
              className={`app-tab${i === index ? " active" : ""}`}
              onClick={() => setIndex(i)}
            >
              <span className="app-tab-title">{s.title}</span>
              <span className="app-tab-desc">{s.desc}</span>
            </button>
          ))}
        </div>

        <StoreBadges />
      </div>

      <div className="app-phone-column" id="app-screen-panel" role="tabpanel" aria-labelledby={`app-tab-${index}`}>
        <div className="phone-frame is-large">
          <div className="phone-screen">
            <Image key={screen.src} src={screen.src} alt={screen.alt} width={440} height={766} sizes="320px" />
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------
   FAQ accordion
------------------------------------------------------------------------- */

export function FaqAccordion({ items }: { items: { question: string; answer: string }[] }) {
  const [open, setOpen] = useState<Set<number>>(() => new Set([0]));
  const toggle = (i: number) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
    <div className="faq-list">
      {items.map((item, i) => {
        const expanded = open.has(i);
        return (
          <div className="faq-item" key={item.question}>
            <button type="button" className="faq-trigger" aria-expanded={expanded} aria-controls={`faq-${i}`} id={`faq-trigger-${i}`} onClick={() => toggle(i)}>
              <span>{item.question}</span>
              <span className="faq-icon" aria-hidden="true">
                <Plus size={18} strokeWidth={2.4} />
              </span>
            </button>
            <div className="faq-panel" id={`faq-${i}`} role="region" aria-labelledby={`faq-trigger-${i}`} hidden={!expanded}>
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* Store badges live here so they can open the waitlist modal with a platform pre-selected. */

function StoreBadges() {
  return (
    <div className="store-badges">
      <WaitlistButton platform="iOS" className="store-btn">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
        </svg>
        <span>
          <small>Notify me for</small>
          <strong>App Store</strong>
        </span>
      </WaitlistButton>
      <WaitlistButton platform="Android" className="store-btn">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M3 20.5v-17c0-.83.67-1.5 1.5-1.5.31 0 .61.1.86.28l14.18 8.5c.71.42.94 1.34.52 2.05-.13.21-.31.39-.52.52l-14.18 8.5c-.71.42-1.63.19-2.05-.52-.2-.33-.31-.71-.31-1.1z" />
        </svg>
        <span>
          <small>Notify me for</small>
          <strong>Google Play</strong>
        </span>
      </WaitlistButton>
    </div>
  );
}
