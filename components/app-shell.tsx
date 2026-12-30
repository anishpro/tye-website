"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import {
  Bell,
  CalendarDays,
  Check,
  ChevronDown,
  CircleHelp,
  House,
  ListChecks,
  Menu,
  PanelLeftClose,
  Plane,
  School,
  Settings,
  ShoppingBasket,
  Sparkles,
  UsersRound,
  X,
} from "lucide-react";
import { familyMembers } from "@/lib/mock-data";

const mainLinks = [
  { label: "Overview", href: "/", icon: House },
  { label: "Calendar", href: "/calendar", icon: CalendarDays },
  { label: "Tasks & chores", href: "/tasks", icon: ListChecks },
  { label: "Groceries", href: "/groceries", icon: ShoppingBasket, count: "4" },
  { label: "Vacations & trips", href: "/trips", icon: Plane },
  { label: "School calendars", href: "/school", icon: School },
  { label: "AI assistant", href: "/assistant", icon: Sparkles },
];

const sectionNames: Record<string, string> = {
  "/": "Overview",
  "/calendar": "Calendar",
  "/tasks": "Tasks & chores",
  "/groceries": "Groceries",
  "/trips": "Vacations & trips",
  "/school": "School calendars",
  "/assistant": "AI assistant",
  "/settings": "Family settings",
};

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [inviteOpen, setInviteOpen] = useState(false);
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteSent, setInviteSent] = useState(false);
  const activePage = sectionNames[pathname] ?? "Overview";
  const [date, setDate] = useState("");
  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setDate(new Intl.DateTimeFormat("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
      }).format(new Date()));
    }, 0);
    return () => window.clearTimeout(timeout);
  }, []);

  return (
    <div className={`app-shell${collapsed ? " sidebar-collapsed" : ""}`}>
      {mobileOpen && <button className="mobile-scrim" aria-label="Close navigation" onClick={() => setMobileOpen(false)} />}
      <aside className={`sidebar${mobileOpen ? " sidebar-open" : ""}`}>
        <div className="brand-row">
          <Link href="/" className="brand-lockup" onClick={() => setMobileOpen(false)} aria-label="Tye home">
            <Image src="/logo/tye-logo.png" alt="Tye" width={48} height={40} loading="eager" />
          </Link>
          <button className="icon-button sidebar-toggle" aria-label="Collapse sidebar" onClick={() => setCollapsed(!collapsed)}>
            <PanelLeftClose size={17} />
          </button>
          <button className="icon-button mobile-close" aria-label="Close navigation" onClick={() => setMobileOpen(false)}>
            <X size={18} />
          </button>
        </div>
        <p className="brand-tagline">Tie everything together.</p>

        <button className="workspace-switcher">
          <span className="workspace-icon">H</span>
          <span className="workspace-copy"><strong>The Harper family</strong><small>Family space</small></span>
          <ChevronDown size={15} />
        </button>

        <div className="nav-label">YOUR SPACE</div>
        <nav className="primary-nav" aria-label="Main navigation">
          {mainLinks.map(({ label, href, icon: Icon, count }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setMobileOpen(false)}
              className={`nav-link${pathname === href ? " nav-link-active" : ""}${href === "/assistant" ? " nav-link-ai" : ""}`}
              title={collapsed ? label : undefined}
            >
              <Icon size={18} strokeWidth={1.8} />
              <span className="nav-text">{label}</span>
              {count && <span className="nav-count">{count}</span>}
            </Link>
          ))}
        </nav>

        <div className="family-heading">
          <span className="nav-label">FAMILY</span>
          <button className="tiny-icon-button" aria-label="Add family member" title="Invite a family member" onClick={() => { setInviteOpen(true); setInviteSent(false); }}><UsersRound size={14} /></button>
        </div>
        <div className="family-list">
          {familyMembers.map((member) => (
            <button className="family-member" key={member.name} title={member.name}>
              <span className={`avatar avatar-${member.color}`}>{member.initials}</span>
              <span className="nav-text">{member.name}</span>
              {member.name === "Emma" && <span className="member-status" />}
            </button>
          ))}
          <button className="family-member invite-member" onClick={() => { setInviteOpen(true); setInviteSent(false); setMobileOpen(false); }}>
            <span className="invite-avatar">+</span><span className="nav-text">Invite someone</span>
          </button>
        </div>

        <div className="sidebar-spacer" />
        <div className="sidebar-bottom">
          <Link className="nav-link" href="/settings"><Settings size={18} strokeWidth={1.8} /><span className="nav-text">Settings</span></Link>
          <Link className="nav-link" href="/assistant"><CircleHelp size={18} strokeWidth={1.8} /><span className="nav-text">Help & support</span></Link>
          <div className="sidebar-profile">
            <span className="avatar avatar-rose">S</span>
            <span className="profile-copy nav-text"><strong>Sarah Harper</strong><small>Family admin</small></span>
            <button className="tiny-icon-button profile-more" aria-label="Account options"><ChevronDown size={15} /></button>
          </div>
        </div>
      </aside>

      <section className="app-main">
        <header className="topbar">
          <div className="topbar-left">
            <button className="icon-button mobile-menu" onClick={() => setMobileOpen(true)} aria-label="Open navigation"><Menu size={20} /></button>
            <div className="breadcrumb"><span>The Harper family</span><span className="breadcrumb-separator">/</span><strong>{activePage}</strong></div>
          </div>
          <div className="topbar-actions">
            <span className="topbar-date">{date}</span>
            <div className="popover-wrap">
              <button className={`icon-button notification-button${notificationsOpen ? " button-selected" : ""}`} aria-label="Notifications" onClick={() => setNotificationsOpen(!notificationsOpen)}>
                <Bell size={18} /><span className="notification-dot" />
              </button>
              {notificationsOpen && (
                <div className="popover notifications-popover">
                  <div className="popover-heading"><strong>Notifications</strong><button className="text-action" onClick={() => setNotificationsOpen(false)}>Mark all read</button></div>
                  <div className="notification-item"><span className="notice-icon notice-purple"><CalendarDays size={15} /></span><span><strong>School concert added</strong><small>Emma&apos;s spring concert · 2:14 PM</small></span><i /></div>
                  <div className="notification-item"><span className="notice-icon notice-peach"><ShoppingBasket size={15} /></span><span><strong>Shopping list updated</strong><small>David added 2 items · 11:48 AM</small></span></div>
                </div>
              )}
            </div>
            <div className="popover-wrap">
              <button className="header-profile" onClick={() => setProfileOpen(!profileOpen)} aria-label="Open profile menu"><span className="avatar avatar-rose">S</span><ChevronDown size={14} /></button>
              {profileOpen && (
                <div className="popover profile-popover">
                  <strong>Sarah Harper</strong><small>sarah@harper.family</small><hr />
                  <button><Settings size={15} /> Account settings</button>
                  <button><Check size={15} /> Switch family</button>
                </div>
              )}
            </div>
          </div>
        </header>
        <main className="page-content">{children}</main>
      </section>
      {inviteOpen && <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setInviteOpen(false); }}><form className="modal-card" onSubmit={(event: FormEvent<HTMLFormElement>) => { event.preventDefault(); setInviteSent(true); }}><div className="modal-heading"><div><span className="modal-icon"><UsersRound size={18} /></span><h2>Bring someone into the loop</h2><p>Family life works better when everyone has a place here.</p></div><button type="button" className="icon-button" onClick={() => setInviteOpen(false)} aria-label="Close"><X size={18} /></button></div>{inviteSent ? <div className="invite-success"><span className="notice-icon notice-purple"><Check size={16} /></span><span><strong>Invite ready to go</strong><small>We&apos;ve prepared an invitation for {inviteEmail}.</small></span></div> : <label className="field-label">Their email address<input className="text-input" type="email" placeholder="someone@example.com" value={inviteEmail} onChange={(event) => setInviteEmail(event.target.value)} required autoFocus /></label>}<div className="modal-actions"><button type="button" className="button button-secondary" onClick={() => setInviteOpen(false)}>{inviteSent ? "Done" : "Cancel"}</button>{!inviteSent && <button type="submit" className="button button-primary"><UsersRound size={15} /> Prepare invite</button>}</div></form></div>}
    </div>
  );
}
