"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  CalendarPlus,
  Check,
  CheckCircle2,
  Clock3,
  ListTodo,
  Plus,
  ShoppingBasket,
  Sparkles,
  UsersRound,
  X,
} from "lucide-react";
import { familyEvents, familyTasks, recentActivity, type FamilyEvent, type FamilyTask } from "@/lib/mock-data";

const eventStyles = {
  school: { className: "event-school", label: "School" },
  appointment: { className: "event-appointment", label: "Appointment" },
  activity: { className: "event-activity", label: "Activity" },
  family: { className: "event-family", label: "Family" },
};

export function Dashboard() {
  const [events, setEvents] = useState(familyEvents);
  const [tasks, setTasks] = useState(familyTasks);
  const [showEventForm, setShowEventForm] = useState(false);
  const [toast, setToast] = useState("");
  const remaining = tasks.filter((task) => !task.done).length;

  function notify(message: string) {
    setToast(message);
    window.setTimeout(() => setToast(""), 2600);
  }

  function addEvent(event: FamilyEvent) {
    setEvents((current) => [...current, event].sort((a, b) => timeInMinutes(a.time) - timeInMinutes(b.time)));
    setShowEventForm(false);
    notify("Your family event has been added.");
  }

  function toggleTask(id: number) {
    setTasks((current) => current.map((task) => task.id === id ? { ...task, done: !task.done } : task));
  }

  return (
    <div className="dashboard-page">
      <section className="welcome-row">
        <div>
          <div className="eyebrow"><span className="eyebrow-sparkle"><Sparkles size={13} /></span> THURSDAY, DECEMBER 24</div>
          <h1>Good morning, Sarah<span className="greeting-dot">.</span></h1>
          <p className="welcome-copy">Here&apos;s what&apos;s happening with your family today.</p>
        </div>
        <button className="button button-primary" onClick={() => setShowEventForm(true)}><Plus size={17} /> Add event</button>
      </section>

      <section className="summary-grid" aria-label="Today's overview">
        <SummaryCard icon={<CalendarDays size={18} />} tone="lavender" count={String(events.length)} label="Events today" detail="A full, happy day" />
        <SummaryCard icon={<ListTodo size={18} />} tone="peach" count={String(remaining)} label="Tasks to do" detail={`${tasks.length - remaining} done so far`} />
        <SummaryCard icon={<ShoppingBasket size={18} />} tone="mint" count="4" label="Items to pick up" detail="On your shared list" />
        <SummaryCard icon={<UsersRound size={18} />} tone="butter" count="2" label="Family moments" detail="Coming up this week" />
      </section>

      <div className="dashboard-columns">
        <div className="dashboard-main-column">
          <section className="panel agenda-panel">
            <div className="panel-heading">
              <div><div className="section-kicker">YOUR FAMILY, IN SYNC</div><h2>Today&apos;s schedule</h2></div>
              <Link href="/calendar" className="subtle-link">Full calendar <ArrowUpRight size={15} /></Link>
            </div>
            <div className="agenda-date"><span className="agenda-date-number">24</span><span><strong>Thursday</strong><small>December 2026</small></span><span className="today-pill">TODAY</span></div>
            <div className="agenda-list">
              {events.map((event) => (
                <div className="agenda-item" key={event.id}>
                  <span className="agenda-time">{event.time}</span>
                  <span className={`agenda-marker ${eventStyles[event.category].className}`} />
                  <div className={`agenda-event ${eventStyles[event.category].className}`}>
                    <div className="agenda-event-copy"><strong>{event.title}</strong><span>{event.person} <span className="event-dot">·</span> {eventStyles[event.category].label}</span></div>
                    <span className="event-category">{eventStyles[event.category].label}</span>
                  </div>
                </div>
              ))}
            </div>
            {events.length === 0 && <div className="empty-inline">Nothing on the calendar yet. Add an event to get started.</div>}
            <button className="agenda-add" onClick={() => setShowEventForm(true)}><Plus size={15} /> Add something to the day</button>
          </section>

          <section className="panel tasks-panel">
            <div className="panel-heading">
              <div><div className="section-kicker">LITTLE THINGS, TAKEN CARE OF</div><h2>Tasks & chores <span className="heading-count">{remaining}</span></h2></div>
              <Link href="/tasks" className="subtle-link">See all <ArrowUpRight size={15} /></Link>
            </div>
            <div className="task-list">
              {tasks.map((task) => <TaskRow key={task.id} task={task} onToggle={() => toggleTask(task.id)} />)}
            </div>
            <Link href="/tasks" className="panel-footer-link">Open family task list <ArrowRight size={14} /></Link>
          </section>
        </div>

        <aside className="dashboard-side-column">
          <section className="insight-card">
            <div className="insight-topline"><span className="insight-icon"><Sparkles size={16} /></span><span> A LITTLE HELP FROM TYE</span><span className="live-indicator" /></div>
            <h2>Your Thursday, at a glance</h2>
            <p>Emma has soccer at 5:30, and there are 4 things on your grocery list. Want me to find a good time to shop before pickup?</p>
            <div className="insight-context"><Clock3 size={15} /><span>Looks like a 45-minute window at 1:45 PM</span></div>
            <div className="insight-actions">
              <Link href="/assistant" className="button button-light"><Sparkles size={15} /> Ask Tye</Link>
              <Link href="/calendar" className="button button-ghost-light">See schedule <ArrowRight size={14} /></Link>
            </div>
            <div className="insight-orbit orbit-one" /><div className="insight-orbit orbit-two" />
          </section>

          <section className="panel activity-panel">
            <div className="panel-heading">
              <div><div className="section-kicker">THE LITTLE UPDATES</div><h2>Family activity</h2></div>
              <button className="icon-button small-icon" aria-label="More family activity options"><ArrowUpRight size={15} /></button>
            </div>
            <div className="activity-list">
              {recentActivity.map((item) => (
                <div className="activity-item" key={item.id}>
                  <span className={`avatar avatar-${item.color}`}>{item.initials}</span>
                  <div><p><strong>{item.person}</strong> {item.action}</p><small>{item.time}</small></div>
                </div>
              ))}
            </div>
            <Link href="/calendar" className="panel-footer-link">See what everyone&apos;s up to <ArrowRight size={14} /></Link>
          </section>

          <div className="family-note"><span className="note-sun">✳</span><span><strong>A little reminder</strong><small>Make space for the moments between the plans.</small></span></div>
        </aside>
      </div>

      {showEventForm && <EventDialog onClose={() => setShowEventForm(false)} onAdd={addEvent} />}
      {toast && <div className="toast-message"><CheckCircle2 size={17} />{toast}</div>}
    </div>
  );
}

function SummaryCard({ icon, tone, count, label, detail }: { icon: React.ReactNode; tone: string; count: string; label: string; detail: string }) {
  return <div className="summary-card"><span className={`summary-icon ${tone}`}>{icon}</span><div className="summary-main"><strong>{count}</strong><span>{label}</span></div><small>{detail}</small></div>;
}

function TaskRow({ task, onToggle }: { task: FamilyTask; onToggle: () => void }) {
  return (
    <div className={`task-row${task.done ? " task-done" : ""}`}>
      <button className={`task-checkbox${task.done ? " checked" : ""}`} onClick={onToggle} aria-label={task.done ? `Mark ${task.title} incomplete` : `Complete ${task.title}`}>{task.done && <Check size={13} />}</button>
      <div className="task-title-block"><strong>{task.title}</strong><span className={`priority priority-${task.priority.toLowerCase()}`}><i />{task.priority}</span></div>
      <span className={`avatar avatar-${task.assignee === "Sarah" ? "rose" : task.assignee === "David" ? "blue" : "gold"} task-assignee`}>{task.assignee[0]}</span>
      <span className="task-due">{task.due}</span>
    </div>
  );
}

function EventDialog({ onClose, onAdd }: { onClose: () => void; onAdd: (event: FamilyEvent) => void }) {
  function handleSubmit(formEvent: FormEvent<HTMLFormElement>) {
    formEvent.preventDefault();
    const form = new FormData(formEvent.currentTarget);
    const title = String(form.get("title")).trim();
    if (!title) return;
    onAdd({
      id: Date.now(),
      title,
      time: formatTime(String(form.get("time"))),
      person: String(form.get("person")),
      category: String(form.get("category")) as FamilyEvent["category"],
    });
  }

  return (
    <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <form className="modal-card" onSubmit={handleSubmit}>
        <div className="modal-heading"><div><span className="modal-icon"><CalendarPlus size={18} /></span><h2>Add to the family calendar</h2><p>Make sure everyone is in the loop.</p></div><button type="button" className="icon-button" onClick={onClose} aria-label="Close"><X size={18} /></button></div>
        <label className="field-label">What&apos;s happening?<input name="title" className="text-input" placeholder="e.g. Emma's piano lesson" required autoFocus /></label>
        <div className="form-row">
          <label className="field-label">Time<input name="time" className="text-input" type="time" defaultValue="15:00" required /></label>
          <label className="field-label">For<select name="person" className="text-input"><option>Everyone</option><option>Sarah</option><option>David</option><option>Emma</option><option>Leo</option></select></label>
        </div>
        <label className="field-label">Category<select name="category" className="text-input"><option value="family">Family</option><option value="school">School</option><option value="appointment">Appointment</option><option value="activity">Activity</option></select></label>
        <div className="modal-actions"><button type="button" className="button button-secondary" onClick={onClose}>Cancel</button><button type="submit" className="button button-primary"><Plus size={16} /> Add event</button></div>
      </form>
    </div>
  );
}

function timeInMinutes(value: string) {
  const match = value.match(/^(\d{1,2}):(\d{2})\s(AM|PM)$/);
  if (!match) return Number.MAX_SAFE_INTEGER;
  const hours = Number(match[1]) % 12 + (match[3] === "PM" ? 12 : 0);
  return hours * 60 + Number(match[2]);
}

function formatTime(value: string) {
  const [hours, minutes] = value.split(":").map(Number);
  const hour12 = hours % 12 || 12;
  return `${hour12}:${String(minutes).padStart(2, "0")} ${hours >= 12 ? "PM" : "AM"}`;
}
