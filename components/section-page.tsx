"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import {
  ArrowDownUp,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Cloud,
  ExternalLink,
  Filter,
  List,
  MapPin,
  MessageCircle,
  MoreHorizontal,
  Plus,
  Send,
  School,
  ShoppingBasket,
  Sparkles,
  X,
} from "lucide-react";
import { familyEvents, familyMembers, familyTasks, groceryItems, type FamilyEvent, type FamilyTask } from "@/lib/mock-data";

export type SectionName = "calendar" | "tasks" | "groceries" | "trips" | "school" | "assistant" | "settings";

const pages: Record<SectionName, { title: string; description: string; eyebrow: string }> = {
  calendar: { title: "Your family calendar", description: "Everyone's plans, all in one happy place.", eyebrow: "A LITTLE MORE IN SYNC" },
  tasks: { title: "Tasks & chores", description: "Share the load, celebrate the little wins.", eyebrow: "TEAMWORK MAKES THE HOME WORK" },
  groceries: { title: "The family grocery list", description: "One list for everyone, wherever they are.", eyebrow: "DON'T FORGET THE OAT MILK" },
  trips: { title: "Time away, together", description: "All the little details for your next big memories.", eyebrow: "ADVENTURES AHEAD" },
  school: { title: "School calendars", description: "School days and family days, finally in sync.", eyebrow: "NO SURPRISE HALF DAYS" },
  assistant: { title: "A little help from Tye", description: "Your family has a lot going on. Let's make it feel lighter.", eyebrow: "YOUR FAMILY'S HELPFUL SIDEKICK" },
  settings: { title: "Family settings", description: "Make this family space work for everyone.", eyebrow: "THE WAY YOUR FAMILY WORKS" },
};

export function SectionPage({ section }: { section: SectionName }) {
  const page = pages[section];
  return (
    <div className={`section-page section-${section}`}>
      {section !== "assistant" && <PageHeading {...page} />}
      {section === "calendar" && <CalendarModule />}
      {section === "tasks" && <TasksModule />}
      {section === "groceries" && <GroceriesModule />}
      {section === "trips" && <TripsModule />}
      {section === "school" && <SchoolModule />}
      {section === "assistant" && <AssistantModule />}
      {section === "settings" && <SettingsModule />}
    </div>
  );
}

function PageHeading({ title, description, eyebrow }: { title: string; description: string; eyebrow: string }) {
  return <div className="section-page-heading"><div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p>{description}</p></div></div>;
}

function CalendarModule() {
  const [view, setView] = useState<"Week" | "Month" | "Day">("Week");
  const [monthOffset, setMonthOffset] = useState(0);
  const [filter, setFilter] = useState("Everyone");
  const [events, setEvents] = useState<FamilyEvent[]>(familyEvents);
  const [showEventDialog, setShowEventDialog] = useState(false);
  const [editingEvent, setEditingEvent] = useState<FamilyEvent | null>(null);
  const visibleEvents = events.filter((event) => filter === "Everyone" || event.person === filter || event.person === "Everyone");
  const monthDate = new Date(2026, 11 + monthOffset, 1);
  const month = monthDate.toLocaleDateString("en-US", { month: "long", year: "numeric" });
  const focusDate = new Date(2026, 11 + monthOffset, 24);
  const weekStart = new Date(focusDate);
  weekStart.setDate(focusDate.getDate() - ((focusDate.getDay() + 6) % 7));
  const weekDays = Array.from({ length: 7 }, (_, index) => new Date(weekStart.getFullYear(), weekStart.getMonth(), weekStart.getDate() + index));

  return (
    <div className="module-layout calendar-layout">
      <section className="panel calendar-panel">
        <div className="calendar-toolbar">
          <div className="calendar-month-control"><button className="icon-button" aria-label="Previous month" onClick={() => setMonthOffset(monthOffset - 1)}><ChevronLeft size={18} /></button><h2>{month}</h2><button className="icon-button" aria-label="Next month" onClick={() => setMonthOffset(monthOffset + 1)}><ChevronRight size={18} /></button><button className="button button-secondary button-small" onClick={() => setMonthOffset(0)}>Today</button></div>
          <div className="calendar-toolbar-right"><div className="view-switch">{(["Week", "Month", "Day"] as const).map((item) => <button key={item} className={view === item ? "view-active" : ""} onClick={() => setView(item)}>{item}</button>)}</div><button className="button button-primary button-small" onClick={() => setShowEventDialog(true)}><Plus size={15} /> Add event</button></div>
        </div>
        <div className="family-filters"><span className="filter-label"><Filter size={14} /> Show</span>{["Everyone", ...familyMembers.map((member) => member.name)].map((name) => <button key={name} className={`filter-chip${filter === name ? " filter-chip-active" : ""}`} onClick={() => setFilter(name)}>{name !== "Everyone" && <span className={`avatar avatar-${familyMembers.find((member) => member.name === name)?.color}`} />}{name}</button>)}</div>
        {view === "Month" ? (
          <div className="month-calendar">
            <div className="month-weekdays">{["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => <span key={day}>{day}</span>)}</div>
            <div className="month-grid">{Array.from({ length: 42 }, (_, index) => {
              const day = index - ((monthDate.getDay() + 6) % 7) + 1;
              const daysInMonth = new Date(monthDate.getFullYear(), monthDate.getMonth() + 1, 0).getDate();
              const inMonth = day >= 1 && day <= daysInMonth;
              const dayLabel = day < 1 ? new Date(monthDate.getFullYear(), monthDate.getMonth(), 0).getDate() + day : day > daysInMonth ? day - daysInMonth : day;
              return <div className={`month-day${day === 24 && monthOffset === 0 ? " month-day-today" : ""}${!inMonth ? " month-day-muted" : ""}`} key={index}><span>{dayLabel}</span>{day === 24 && monthOffset === 0 && <i className="calendar-dot dot-lavender" />}{day === 27 && monthOffset === 0 && <i className="calendar-dot dot-peach" />}</div>;
            })}</div>
          </div>
        ) : (
          <div className={`week-calendar${view === "Day" ? " day-calendar" : ""}`}>
            {(view === "Day" ? [focusDate] : weekDays).map((date) => {
              const day = date.toLocaleDateString("en-US", { weekday: "long" });
              const isEventDay = monthOffset === 0 && date.getDate() === 24 && date.getMonth() === 11;
              const isSaturday = date.getDay() === 6 && monthOffset === 0;
              return <div className={`week-day${isEventDay ? " week-day-today" : ""}`} key={date.toISOString()}><div className="week-day-head"><span>{day.slice(0, 3)}</span><strong>{date.getDate()}</strong></div><div className="week-day-events">{isEventDay ? visibleEvents.map((event) => <button type="button" key={event.id} className={`week-event event-${event.category}`} onClick={() => setEditingEvent(event)}><strong>{event.title}</strong><span>{event.time}</span></button>) : isSaturday ? <div className="week-event event-family"><strong>Leo&apos;s swim lesson</strong><span>10:00 AM</span></div> : null}</div></div>;
            })}
          </div>
        )}
        <div className="calendar-legend"><span><i className="legend-dot dot-lavender" /> School</span><span><i className="legend-dot dot-peach" /> Appointments</span><span><i className="legend-dot dot-mint" /> Activities</span><span><i className="legend-dot dot-blue" /> Family</span></div>
      </section>
      <aside className="module-rail">
        <section className="panel rail-panel"><div className="panel-heading"><div><div className="section-kicker">UP NEXT</div><h2>Coming up</h2></div><button className="tiny-icon-button"><MoreHorizontal size={18} /></button></div><div className="upcoming-date"><span>THU</span><strong>24</strong><small>DEC</small></div><div className="upcoming-list">{visibleEvents.map((event) => <button type="button" className="upcoming-item" key={event.id} onClick={() => setEditingEvent(event)}><i className={`agenda-marker ${event.category}`} /><div><strong>{event.title}</strong><small>{event.time} · {event.person}</small></div></button>)}</div><Link href="/" className="panel-footer-link">See today&apos;s overview <ArrowRight size={14} /></Link></section>
        <div className="small-insight"><span className="insight-mini-icon"><Sparkles size={15} /></span><strong>One less thing to remember</strong><p>Tye can spot schedule overlaps before they sneak up on you.</p><Link href="/assistant">Ask Tye <ArrowRight size={13} /></Link></div>
      </aside>
      {showEventDialog && <SimpleDialog title="Add a family event" description="Put it on everyone's calendar." onClose={() => setShowEventDialog(false)} onSubmit={(value) => { setEvents((items) => [...items, { id: Date.now(), title: value, time: "3:00 PM", person: "Everyone", category: "family" }]); setShowEventDialog(false); }} placeholder="e.g. Movie night" />}
      {editingEvent && <SimpleDialog title="Edit family event" description="Keep everyone's plans up to date." initialValue={editingEvent.title} submitLabel="Save event" onClose={() => setEditingEvent(null)} onSubmit={(value) => { setEvents((items) => items.map((event) => event.id === editingEvent.id ? { ...event, title: value } : event)); setEditingEvent(null); }} onDelete={() => { setEvents((items) => items.filter((event) => event.id !== editingEvent.id)); setEditingEvent(null); }} placeholder="Event name" />}
    </div>
  );
}

function TasksModule() {
  const [tasks, setTasks] = useState(familyTasks);
  const [view, setView] = useState<"List" | "Board">("List");
  const [filter, setFilter] = useState("All tasks");
  const [showTaskDialog, setShowTaskDialog] = useState(false);
  const [showRoutines, setShowRoutines] = useState(false);
  const shown = tasks.filter((task) => filter === "All tasks" || (filter === "To do" ? !task.done : task.done));
  const completed = tasks.filter((task) => task.done).length;

  function toggle(id: number) { setTasks((current) => current.map((task) => task.id === id ? { ...task, done: !task.done } : task)); }
  return (
    <div className="module-layout">
      <div className="module-main-column">
        <div className="progress-card"><div className="progress-copy"><div className="section-kicker">TODAY&apos;S LITTLE WINS</div><h2>You&apos;re getting it done.</h2><p>{completed} of {tasks.length} tasks are checked off. Keep that good thing going.</p></div><div className="progress-ring" style={{ "--progress": `${tasks.length ? completed / tasks.length * 100 : 0}%` } as React.CSSProperties}><div><strong>{tasks.length ? Math.round(completed / tasks.length * 100) : 0}%</strong><small>done</small></div></div></div>
        <section className="panel tasks-module-panel"><div className="module-list-toolbar"><div className="filter-tabs">{["All tasks", "To do", "Done"].map((item) => <button className={filter === item ? "filter-tab-active" : ""} onClick={() => setFilter(item)} key={item}>{item}{item === "To do" && <span>{tasks.filter((task) => !task.done).length}</span>}</button>)}</div><div className="module-toolbar-actions"><div className="view-switch"><button className={view === "List" ? "view-active" : ""} onClick={() => setView("List")} aria-label="List view"><List size={15} /></button><button className={view === "Board" ? "view-active" : ""} onClick={() => setView("Board")} aria-label="Board view"><ArrowDownUp size={15} /></button></div><button className="button button-primary button-small" onClick={() => setShowTaskDialog(true)}><Plus size={15} /> New task</button></div></div>
          {view === "List" ? <><div className="task-table-head"><span>TASK</span><span>ASSIGNED TO</span><span>DUE DATE</span><span>PRIORITY</span></div><div className="task-module-list">{shown.map((task) => <TaskListRow key={task.id} task={task} onToggle={() => toggle(task.id)} onAssign={(name) => setTasks((current) => current.map((item) => item.id === task.id ? { ...item, assignee: name } : item))} />)}{shown.length === 0 && <div className="empty-state"><CheckCircle2 size={24} /><strong>All caught up!</strong><span>Nothing in this view right now.</span></div>}</div></> : <div className="task-board">{(["To do", "Done"] as const).map((column) => <div className="task-board-column" key={column}><div className="board-column-heading"><span className={`board-status ${column === "Done" ? "board-done" : ""}`} />{column}<span>{tasks.filter((task) => task.done === (column === "Done")).length}</span></div>{tasks.filter((task) => task.done === (column === "Done")).map((task) => <div className="board-task" key={task.id}><strong>{task.title}</strong><span><span className={`avatar avatar-${task.assignee === "Sarah" ? "rose" : task.assignee === "David" ? "blue" : "gold"}`}>{task.assignee[0]}</span>{task.assignee}</span><button className="task-checkbox" onClick={() => toggle(task.id)} aria-label="Change task status">{task.done ? <Check size={13} /> : null}</button></div>)}</div>)}</div>}
        </section>
      </div>
      <aside className="module-rail">
        <section className="panel rail-panel"><div className="panel-heading"><div><div className="section-kicker">WHO&apos;S ON IT</div><h2>By family member</h2></div></div>{familyMembers.map((member) => { const count = tasks.filter((task) => task.assignee === member.name && !task.done).length; return <div className="member-task-row" key={member.name}><span className={`avatar avatar-${member.color}`}>{member.initials}</span><span>{member.name}</span><strong>{count} <small>tasks</small></strong></div>; })}<Link href="/settings" className="panel-footer-link">Manage assignments <ArrowRight size={14} /></Link></section>
        <section className="panel recurring-panel"><div className="recurring-icon"><Clock3 size={17} /></div><div><strong>Little routines</strong><p>Some things are better when they just happen.</p><button className="text-action" aria-expanded={showRoutines} onClick={() => setShowRoutines(!showRoutines)}>{showRoutines ? "Hide routines" : "See recurring chores"} <ArrowRight size={13} /></button>{showRoutines && <ul className="routine-list"><li>Water plants <span>Mon & Thu</span></li><li>Take out bins <span>Wednesday</span></li><li>Kitchen reset <span>Every evening</span></li></ul>}</div></section>
      </aside>
      {showTaskDialog && <SimpleDialog title="Add a family task" description="Little jobs are easier when everyone pitches in." onClose={() => setShowTaskDialog(false)} onSubmit={(value) => { setTasks((current) => [{ id: Date.now(), title: value, assignee: "Sarah", due: "Today", priority: "Medium", done: false }, ...current]); setShowTaskDialog(false); }} placeholder="e.g. Take out recycling" />}
    </div>
  );
}

function TaskListRow({ task, onToggle, onAssign }: { task: FamilyTask; onToggle: () => void; onAssign: (name: string) => void }) {
  return <div className={`task-table-row${task.done ? " task-done" : ""}`}><div className="task-table-title"><button className={`task-checkbox${task.done ? " checked" : ""}`} onClick={onToggle} aria-label={task.done ? "Mark incomplete" : "Complete task"}>{task.done && <Check size={13} />}</button><strong>{task.title}</strong></div><label className="assigned-person"><span className={`avatar avatar-${familyMembers.find((member) => member.name === task.assignee)?.color ?? "rose"}`}>{task.assignee[0]}</span><select aria-label={`Assign ${task.title}`} value={task.assignee} onChange={(event) => onAssign(event.target.value)}>{familyMembers.map((member) => <option key={member.name}>{member.name}</option>)}</select></label><span className="task-table-due">{task.due}</span><span className={`priority priority-${task.priority.toLowerCase()}`}><i />{task.priority}</span></div>;
}

function GroceriesModule() {
  const [items, setItems] = useState(groceryItems);
  const [category, setCategory] = useState("All items");
  const [draft, setDraft] = useState("");
  const [sortByName, setSortByName] = useState(false);
  const [shoppingMode, setShoppingMode] = useState(false);
  const checked = items.filter((item) => item.done).length;
  const categories = ["All items", "Produce", "Dairy & eggs", "Bakery", "Household"];
  function addItem(event: FormEvent<HTMLFormElement>) { event.preventDefault(); if (!draft.trim()) return; setItems((current) => [{ id: Date.now(), name: draft.trim(), category: "Produce", quantity: "1", assignee: "Sarah", done: false }, ...current]); setDraft(""); }
  const filtered = items.filter((item) => category === "All items" || item.category === category);
  if (sortByName) filtered.sort((a, b) => a.name.localeCompare(b.name));
  return (
    <div className="module-layout grocery-layout">
      <div className="module-main-column">
        <section className="shopping-progress"><div className="shopping-progress-top"><div><span className="section-kicker">A TEAM EFFORT</span><h2>Your list is coming together</h2></div><span className="shopping-count">{checked} <small>of {items.length} picked up</small></span></div><div className="progress-track"><span style={{ width: `${items.length ? checked / items.length * 100 : 0}%` }} /></div><div className="shopping-progress-bottom"><span>{items.length - checked} still to find</span><span>{items.length ? Math.round(checked / items.length * 100) : 0}% complete</span></div></section>
        {shoppingMode && <div className="shopping-mode-note"><ShoppingBasket size={15} /><span><strong>Shopping mode</strong> — tap each item as it goes in the basket.</span><button onClick={() => setShoppingMode(false)}>Done</button></div>}
        <section className="panel grocery-panel"><div className="grocery-panel-heading"><div className="filter-tabs grocery-categories">{categories.map((item) => <button key={item} className={category === item ? "filter-tab-active" : ""} onClick={() => setCategory(item)}>{item}{item === "All items" && <span>{items.length - checked}</span>}</button>)}</div><button className="icon-button" aria-label={sortByName ? "Sort grocery list by recently added" : "Sort grocery list alphabetically"} onClick={() => setSortByName(!sortByName)}><ArrowDownUp size={16} /></button></div>
          <form className="add-grocery-form" onSubmit={addItem}><Plus size={17} /><input value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Add something to the list..." aria-label="New grocery item" /><button type="submit" disabled={!draft.trim()}>Add item</button></form>
          <div className="grocery-list">{filtered.map((item) => <div key={item.id} className={`grocery-row${item.done ? " grocery-done" : ""}`}><button className={`task-checkbox${item.done ? " checked" : ""}`} onClick={() => setItems((current) => current.map((entry) => entry.id === item.id ? { ...entry, done: !entry.done } : entry))} aria-label={item.done ? `Uncheck ${item.name}` : `Check ${item.name}`}>{item.done && <Check size={13} />}</button><div className="grocery-item-copy"><strong>{item.name}</strong><span>{item.category}</span></div><span className="grocery-quantity">{item.quantity}</span><button type="button" className={`avatar avatar-${familyMembers.find((member) => member.name === item.assignee)?.color ?? "rose"}`} onClick={() => setItems((current) => current.map((entry) => { if (entry.id !== item.id) return entry; const currentIndex = familyMembers.findIndex((member) => member.name === entry.assignee); return { ...entry, assignee: familyMembers[(currentIndex + 1) % familyMembers.length].name }; }))} title={`Assigned to ${item.assignee}; click to reassign`} aria-label={`Reassign ${item.name}`}>{item.assignee[0]}</button><button className="tiny-icon-button" aria-label={`More options for ${item.name}`}><MoreHorizontal size={17} /></button></div>)}{filtered.length === 0 && <div className="empty-state"><ShoppingBasket size={24} /><strong>No items here yet</strong><span>Add something you need to pick up.</span></div>}</div>
        </section>
      </div>
      <aside className="module-rail">
        <section className="panel rail-panel"><div className="panel-heading"><div><div className="section-kicker">A GOOD TIME TO GO</div><h2>Shopping together</h2></div></div><div className="shopping-tip"><span className="tip-icon"><Sparkles size={16} /></span><p>You&apos;re passing by <strong>Harvest Market</strong> around 1:45 PM, before Emma&apos;s pickup.</p></div><button className="button button-primary full-button" onClick={() => { setCategory("All items"); setShoppingMode(!shoppingMode); }}>{shoppingMode ? "Finish shopping" : "Start shopping"} <ArrowRight size={15} /></button><div className="store-note"><MapPin size={14} /> Harvest Market · 8 min away</div></section>
        <section className="shared-list-card"><span className="avatars-overlap"><span className="avatar avatar-rose">S</span><span className="avatar avatar-blue">D</span></span><strong>Made for sharing</strong><p>Everyone in your family can add to this list as things run low.</p><button className="text-action">Invite to the list <ArrowRight size={13} /></button></section>
      </aside>
    </div>
  );
}

type Trip = { id: number; title: string; dates: string; location: string; status: string };

function TripsModule() {
  const [trips, setTrips] = useState<Trip[]>([
    { id: 1, title: "A week by the water", dates: "July 12 – 19, 2026", location: "Cannon Beach, Oregon", status: "Coming up" },
    { id: 2, title: "Grandma & Grandpa's", dates: "August 28 – 31, 2026", location: "Portland, Oregon", status: "Just an idea" },
  ]);
  const [activeTrip, setActiveTrip] = useState(1);
  const [tab, setTab] = useState("Overview");
  const [checked, setChecked] = useState<string[]>(["Sunscreen"]);
  const [showTripDialog, setShowTripDialog] = useState(false);
  const trip = trips.find((item) => item.id === activeTrip) ?? trips[0];
  const packing = ["Sunscreen", "Swimsuits", "Emma's beach toys", "Reusable water bottles", "First-aid kit"];
  return (
    <div className="trips-layout">
      <div className="trip-tabs">{trips.map((item) => <button key={item.id} onClick={() => setActiveTrip(item.id)} className={activeTrip === item.id ? "trip-tab-active" : ""}><span className="trip-tab-icon"><MapPin size={15} /></span>{item.title}</button>)}<button className="trip-add-button" onClick={() => setShowTripDialog(true)}><Plus size={14} /> Plan a trip</button><span className="trip-tabs-spacer" /><button className="trip-tab-more" onClick={() => setTab("Overview")}><MoreHorizontal size={17} /></button></div>
      {trip && <div className="trip-hero"><div className="trip-art"><span className="trip-sun" /><span className="trip-hill hill-back" /><span className="trip-hill hill-front" /><span className="trip-art-label">A HARPER FAMILY ADVENTURE</span><span className="trip-art-title">{trip.location.split(",")[0]}<span>.</span></span><span className="trip-stamp">TYE<br />TRIP<br />NO. 01</span></div><div className="trip-detail"><div className="trip-status"><span className="grocery-sync-dot" />{trip.status}</div><h2>{trip.title}</h2><p><CalendarDays size={16} />{trip.dates}</p><p><MapPin size={16} />{trip.location}</p><div className="trip-members"><div className="avatar-stack">{familyMembers.map((person) => <span key={person.name} className={`avatar avatar-${person.color}`}>{person.initials}</span>)}</div><span>Sarah, David, Emma & Leo</span></div><div className="trip-detail-actions"><button className="button button-primary" onClick={() => setTab("Itinerary")}>Plan the days <ArrowRight size={15} /></button><button className="icon-button" aria-label="Trip options"><MoreHorizontal size={17} /></button></div></div></div>}
      <div className="trip-content">
        <div className="trip-content-tabs">{["Overview", "Itinerary", "Packing list", "Notes"].map((item) => <button key={item} onClick={() => setTab(item)} className={tab === item ? "trip-content-tab-active" : ""}>{item}{item === "Packing list" && <span>5</span>}</button>)}</div>
        <div className="trip-bottom-grid">
          <section className="panel trip-content-panel"><div className="panel-heading"><div><div className="section-kicker">{tab === "Packing list" ? "READY, SET, PACK" : "THE GOOD STUFF"}</div><h2>{tab === "Packing list" ? "The packing list" : tab === "Itinerary" ? "Your days, taking shape" : tab === "Notes" ? "Little things to remember" : "A few things to look forward to"}</h2></div><button className="tiny-icon-button"><Plus size={17} /></button></div>
            {tab === "Packing list" ? <div className="packing-list">{packing.map((item) => <button key={item} onClick={() => setChecked((current) => current.includes(item) ? current.filter((name) => name !== item) : [...current, item])} className={checked.includes(item) ? "packing-done" : ""}><span className={`task-checkbox${checked.includes(item) ? " checked" : ""}`}>{checked.includes(item) && <Check size={13} />}</span>{item}<small>{item.includes("Emma") ? "Emma" : "Sarah"}</small></button>)}</div> : tab === "Notes" ? <textarea className="trip-notes" aria-label="Shared trip notes" defaultValue={"Bring the binoculars — Leo wants to spot whales!\\nBook a table at the little seafood place we loved last time."} /> : <div className="trip-plans">{(tab === "Itinerary" ? [["12", "Settle in & explore", "Check in · Find the best tide pools"], ["13", "A day on the beach", "Picnic lunch · Sunset walk"], ["14", "Slow morning", "Pancakes · Nothing on the calendar"]] : [["01", "A place to call home", "Cozy beach house · 4 nights"], ["02", "Make time for the tide pools", "Low tide is at 10:42 AM on Monday"], ["03", "Leave room for the unexpected", "The best family memories are never on the list"]]).map(([number, title, text]) => <div className="trip-plan-row" key={number}><span>{number}</span><div><strong>{title}</strong><small>{text}</small></div><ArrowUpRight size={15} /></div>)}</div>}
          </section>
          <section className="trip-side-card"><span className="trip-side-icon"><Sparkles size={16} /></span><div className="section-kicker">Tye has a thought</div><h3>It&apos;s a 10-minute walk to the beach.</h3><p>Pack light, take the scenic way, and you&apos;ll be in the sand before the kids ask if you&apos;re there yet.</p><button className="text-action">See nearby spots <ArrowRight size={13} /></button></section>
        </div>
      </div>
      {showTripDialog && <SimpleDialog title="Start planning a trip" description="Every good adventure starts somewhere." onClose={() => setShowTripDialog(false)} onSubmit={(value) => { const trip = { id: Date.now(), title: value, dates: "Dates to be decided", location: "Your next adventure", status: "Dreaming" }; setTrips((current) => [...current, trip]); setActiveTrip(trip.id); setShowTripDialog(false); }} placeholder="Where would you love to go?" />}
    </div>
  );
}

function SchoolModule() {
  const [calendars, setCalendars] = useState(["Emma's school calendar"]);
  const [synced, setSynced] = useState("Just now");
  const [showCalendarDialog, setShowCalendarDialog] = useState(false);
  function addCalendar(value: string) {
    const host = new URL(value).hostname.replace(/^www\./, "");
    setCalendars((current) => [...current, `${host} school calendar`]);
    setShowCalendarDialog(false);
  }
  return (
    <div className="school-layout">
      <section className="school-hero"><div className="school-hero-art"><span className="school-sun" /><span className="school-hill" /><span className="school-book"><School size={52} strokeWidth={1.3} /></span></div><div className="school-hero-copy"><span className="connected-pill"><span />{calendars.length} calendar{calendars.length === 1 ? "" : "s"} connected</span><h2>More room for the fun stuff.</h2><p>School dates flow right into your family plans, so you can spend less time coordinating and more time showing up.</p><button className="button button-primary" onClick={() => setShowCalendarDialog(true)}><Plus size={16} /> Connect a school calendar</button></div></section>
      <div className="school-columns">
        <section className="panel school-calendar-panel"><div className="panel-heading"><div><div className="section-kicker">CONNECTED CALENDARS</div><h2>Emma&apos;s school calendar</h2></div><span className="synced-label"><Cloud size={14} /> Synced {synced}</span></div><div className="school-calendar-card"><span className="school-calendar-icon"><School size={19} /></span><div><strong>{calendars[0]}</strong><small>Harper Elementary · Portland, OR</small><span className="sync-status"><i /> Up to date</span></div><button className="tiny-icon-button"><MoreHorizontal size={17} /></button></div>{calendars.slice(1).map((calendar) => <div className="school-calendar-card" key={calendar}><span className="school-calendar-icon"><CalendarDays size={19} /></span><div><strong>{calendar}</strong><small>Imported iCal calendar</small><span className="sync-status"><i /> Connected</span></div><button className="tiny-icon-button"><MoreHorizontal size={17} /></button></div>)}<div className="calendar-connection-footer"><span>Last updated {synced.toLowerCase()}</span><button className="text-action" onClick={() => setSynced("just now")}>Sync now <ArrowDownUp size={13} /></button></div></section>
        <section className="panel school-dates-panel"><div className="panel-heading"><div><div className="section-kicker">SAVE THE DATE</div><h2>Coming up at school</h2></div><button className="tiny-icon-button"><MoreHorizontal size={17} /></button></div><div className="school-event"><span className="school-event-date"><small>DEC</small><strong>24</strong></span><div><strong>Winter sing-along</strong><small>Harper Elementary · 10:00 AM</small></div><span className="school-event-tag">All school</span></div><div className="school-event"><span className="school-event-date"><small>JAN</small><strong>05</strong></span><div><strong>Back to school</strong><small>First day of spring term</small></div><span className="school-event-tag">No school</span></div><div className="school-event"><span className="school-event-date"><small>JAN</small><strong>16</strong></span><div><strong>Classroom reading day</strong><small>Volunteers welcome · 1:00 PM</small></div><span className="school-event-tag">Emma&apos;s class</span></div></section>
      </div>
      <section className="school-connect-strip"><div className="connect-strip-icon"><ExternalLink size={18} /></div><div><strong>Have a school calendar link?</strong><span>Paste an iCal / .ics URL and Tye will keep it in sync.</span></div><button className="button button-secondary" onClick={() => setShowCalendarDialog(true)}>Add an iCal link <ArrowRight size={14} /></button></section>
      {showCalendarDialog && <SimpleDialog title="Connect a school calendar" description="Paste a school's iCal link to bring important dates into your family calendar." onClose={() => setShowCalendarDialog(false)} onSubmit={addCalendar} inputType="url" placeholder="https://school.edu/calendar.ics" />}
    </div>
  );
}

function AssistantModule() {
  const [messages, setMessages] = useState<{ role: "user" | "tye"; text: string }[]>([]);
  const [draft, setDraft] = useState("");
  const prompts = ["What does our family have planned this week?", "Create a grocery list for the weekend.", "When is Emma's next school holiday?", "Are there any scheduling conflicts?"];
  function responseFor(text: string) {
    const lower = text.toLowerCase();
    if (lower.includes("grocery") || lower.includes("list")) return "I've got you. Your shared list has 4 things waiting: avocados, oat milk, cherry tomatoes, and dish soap. I can add anything else you'd like — what should we pick up?";
    if (lower.includes("holiday") || lower.includes("school")) return "Emma's next school break starts January 1st for winter break, with classes back on January 5th. I've added a little reminder to your family calendar.";
    if (lower.includes("conflict") || lower.includes("schedule")) return "I took a look at Thursday. No overlaps, but it's a full one: pickup at 3, a doctor visit at 4:30, and soccer at 5:30. David is free to help with the grocery run around 1:45.";
    if (lower.includes("planned") || lower.includes("this week")) return "Thursday is your fullest day: school pickup at 3, Emma's doctor visit at 4:30, soccer at 5:30, and family dinner at 7. Saturday is a little slower, with Leo's swim lesson in the morning.";
    if (lower.includes("vacation") || lower.includes("trip")) return "That sounds lovely. You already have Cannon Beach on the calendar for July 12–19. Want me to help sketch out a few low-key days for the family?";
    return "I can help with that. I know your family's plans, shared lists, and routines, so just tell me a little more about what would make things easier.";
  }
  function sendMessage(text = draft) {
    const message = text.trim();
    if (!message) return;
    setMessages((current) => [...current, { role: "user", text: message }, { role: "tye", text: responseFor(message) }]);
    setDraft("");
  }
  return (
    <div className="assistant-layout">
      <h1 className="sr-only">A little help from Tye</h1>
      <aside className="assistant-history"><div className="assistant-history-heading"><div><div className="section-kicker">YOUR TYE</div><h2>Conversations</h2></div><button className="icon-button" onClick={() => setMessages([])} aria-label="Start a new conversation"><Plus size={17} /></button></div><button className="history-new" onClick={() => setMessages([])}><Plus size={15} /> New conversation</button><div className="history-list"><span className="history-label">TODAY</span><button className="history-active"><MessageCircle size={15} /><span>Planning our Thursday</span></button><button><MessageCircle size={15} /><span>Weekend grocery ideas</span></button><span className="history-label">YESTERDAY</span><button><MessageCircle size={15} /><span>Summer trip brainstorm</span></button></div><div className="assistant-memory"><Sparkles size={16} /><strong>Gets to know your family</strong><p>Tye uses the plans and preferences you share to make thoughtful suggestions.</p><button className="text-action">How family memory works <ArrowRight size={12} /></button></div></aside>
      <section className="assistant-chat">
        <div className="assistant-chat-header"><div><span className="assistant-status-orb"><Sparkles size={15} /></span><div><strong>Your family sidekick</strong><small><i /> Here when you need me</small></div></div><button className="icon-button"><MoreHorizontal size={18} /></button></div>
        <div className="chat-scroll">
          {messages.length === 0 ? <div className="assistant-welcome"><span className="welcome-orb"><Sparkles size={22} /></span><div className="section-kicker">A LITTLE HELP, RIGHT ON TIME</div><h2>Hi, Harper family.<br /><span>What can I help with?</span></h2><p>I can help keep your week flowing, find the things you need, or make room for a little more family time.</p><div className="prompt-grid">{prompts.map((prompt) => <button key={prompt} onClick={() => sendMessage(prompt)}>{prompt}<ArrowUpRight size={14} /></button>)}</div></div> : <div className="chat-messages">{messages.map((message, index) => <div className={`chat-message chat-${message.role}`} key={`${index}-${message.text}`}><span className="chat-avatar">{message.role === "tye" ? <Sparkles size={15} /> : "S"}</span><div><strong>{message.role === "tye" ? "Tye" : "Sarah"}</strong><p>{message.text}</p></div></div>)}</div>}
          <div className="chat-context"><Sparkles size={14} /><span>Using your family calendar, shared lists, and routines</span></div>
        </div>
        <form className="chat-composer" onSubmit={(event) => { event.preventDefault(); sendMessage(); }}><textarea value={draft} onChange={(event) => setDraft(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter" && !event.shiftKey) { event.preventDefault(); sendMessage(); } }} placeholder="Ask Tye anything about family life..." rows={1} aria-label="Message Tye" /><div className="composer-footer"><span><Sparkles size={13} /> Thoughtful help for your family</span><button type="submit" className="send-button" disabled={!draft.trim()} aria-label="Send message"><Send size={16} /></button></div></form>
      </section>
    </div>
  );
}

function SettingsModule() {
  const [toggles, setToggles] = useState({ reminders: true, digest: false, suggestions: true });
  return <div className="settings-layout"><div className="settings-nav">{["Family profile", "Members & invites", "Notifications", "Privacy & data"].map((item, index) => <button key={item} className={index === 0 ? "settings-nav-active" : ""}>{item}</button>)}</div><div className="settings-content"><section className="panel settings-panel"><div className="panel-heading"><div><div className="section-kicker">YOUR FAMILY&apos;S SPACE</div><h2>Family profile</h2></div></div><div className="settings-profile"><span className="family-space-icon">H</span><div><strong>The Harper family</strong><small>Created by Sarah Harper · 4 members</small></div><button className="button button-secondary button-small">Edit details</button></div><div className="settings-row"><div><strong>Family reminders</strong><span>Get a gentle nudge before family events.</span></div><Toggle value={toggles.reminders} onChange={() => setToggles({ ...toggles, reminders: !toggles.reminders })} /></div><div className="settings-row"><div><strong>Weekly family wrap-up</strong><span>A Sunday look at the week ahead.</span></div><Toggle value={toggles.digest} onChange={() => setToggles({ ...toggles, digest: !toggles.digest })} /></div><div className="settings-row"><div><strong>Tye&apos;s helpful suggestions</strong><span>Thoughtful ideas based on your family plans.</span></div><Toggle value={toggles.suggestions} onChange={() => setToggles({ ...toggles, suggestions: !toggles.suggestions })} /></div></section><section className="panel settings-panel members-settings"><div className="panel-heading"><div><div className="section-kicker">THE PEOPLE WHO MAKE IT FAMILY</div><h2>Members & invites</h2></div><button className="button button-secondary button-small"><Plus size={14} /> Invite</button></div>{familyMembers.map((member) => <div className="member-task-row" key={member.name}><span className={`avatar avatar-${member.color}`}>{member.initials}</span><span>{member.name}{member.name === "Sarah" && <small> · You</small>}</span><strong>{member.name === "Sarah" ? "Admin" : "Member"}</strong></div>)}</section></div></div>;
}

function Toggle({ value, onChange }: { value: boolean; onChange: () => void }) { return <button role="switch" aria-checked={value} className={`toggle-switch${value ? " toggle-on" : ""}`} onClick={onChange}><span /></button>; }

function SimpleDialog({ title, description, placeholder, onClose, onSubmit, initialValue = "", submitLabel = "Add", inputType = "text", onDelete }: { title: string; description: string; placeholder: string; onClose: () => void; onSubmit: (value: string) => void; initialValue?: string; submitLabel?: string; inputType?: "text" | "url"; onDelete?: () => void }) {
  const [value, setValue] = useState(initialValue);
  return <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}><form className="modal-card" onSubmit={(event) => { event.preventDefault(); if (value.trim()) onSubmit(value.trim()); }}><div className="modal-heading"><div><span className="modal-icon"><Sparkles size={18} /></span><h2>{title}</h2><p>{description}</p></div><button type="button" className="icon-button" onClick={onClose} aria-label="Close"><X size={18} /></button></div><label className="field-label">{inputType === "url" ? "iCal / .ics URL" : "Name"}<input type={inputType} className="text-input" value={value} onChange={(event) => setValue(event.target.value)} placeholder={placeholder} autoFocus required /></label><div className="modal-actions">{onDelete && <button type="button" className="button button-delete" onClick={onDelete}>Delete event</button>}<button type="button" className="button button-secondary" onClick={onClose}>Cancel</button><button type="submit" className="button button-primary"><Plus size={16} /> {submitLabel}</button></div></form></div>;
}
