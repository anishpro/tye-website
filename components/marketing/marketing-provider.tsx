"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { X } from "lucide-react";
import { WaitlistForm } from "@/components/marketing/waitlist-form";

export type Platform = "iOS" | "Android" | "Both";
export type VideoKey = "explainer" | "walkthrough";

export const VIDEOS: Record<VideoKey, { title: string; label: string; src: string; poster: string }> = {
  explainer: {
    title: "Tye — The Family OS (Launch Film · 1:40)",
    label: "Launch film · 1:40",
    src: "/videos/Tye-The-Family-OS-Explainer-v2.mp4",
    poster: "/images/video-reveal.webp",
  },
  walkthrough: {
    title: "Tye — Narrated App Walkthrough (7 min)",
    label: "App walkthrough · 7 min",
    src: "/videos/tye-basic-work-flow%20Narrated.mp4",
    poster: "/images/video-reveal.webp",
  },
};

interface MarketingContextValue {
  openWaitlist: (platform?: Platform) => void;
  openVideo: (video?: VideoKey) => void;
}

const MarketingContext = createContext<MarketingContextValue | null>(null);

export function useMarketing() {
  const ctx = useContext(MarketingContext);
  if (!ctx) throw new Error("useMarketing must be used inside <MarketingProvider>");
  return ctx;
}

export function MarketingProvider({ children }: { children: ReactNode }) {
  const [waitlistPlatform, setWaitlistPlatform] = useState<Platform | null>(null);
  const [video, setVideo] = useState<VideoKey | null>(null);

  const openWaitlist = useCallback((platform: Platform = "Both") => setWaitlistPlatform(platform), []);
  const openVideo = useCallback((key: VideoKey = "explainer") => setVideo(key), []);
  const closeAll = useCallback(() => {
    setWaitlistPlatform(null);
    setVideo(null);
  }, []);

  const anyOpen = waitlistPlatform !== null || video !== null;

  useEffect(() => {
    if (!anyOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeAll();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [anyOpen, closeAll]);

  const value = useMemo(() => ({ openWaitlist, openVideo }), [openWaitlist, openVideo]);

  return (
    <MarketingContext.Provider value={value}>
      {children}
      {waitlistPlatform !== null && (
        <WaitlistModal platform={waitlistPlatform} onPlatformChange={setWaitlistPlatform} onClose={closeAll} />
      )}
      {video !== null && <VideoModal video={video} onVideoChange={setVideo} onClose={closeAll} />}
    </MarketingContext.Provider>
  );
}

function ModalShell({
  labelledBy,
  wide,
  onClose,
  closeLabel,
  children,
}: {
  labelledBy: string;
  wide?: boolean;
  onClose: () => void;
  closeLabel: string;
  children: ReactNode;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    closeRef.current?.focus();
  }, []);

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby={labelledBy}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className={`modal-dialog${wide ? " wide" : ""}`}>
        <button ref={closeRef} type="button" className="modal-close" aria-label={closeLabel} onClick={onClose}>
          <X size={18} aria-hidden="true" />
        </button>
        {children}
      </div>
    </div>
  );
}

const PLATFORM_OPTIONS: { value: Platform; label: string }[] = [
  { value: "iOS", label: "iPhone (iOS)" },
  { value: "Android", label: "Android" },
  { value: "Both", label: "Both" },
];

function WaitlistModal({
  platform,
  onPlatformChange,
  onClose,
}: {
  platform: Platform;
  onPlatformChange: (p: Platform) => void;
  onClose: () => void;
}) {
  return (
    <ModalShell labelledBy="waitlistModalTitle" onClose={onClose} closeLabel="Close early access form">
      <span className="eyebrow">Early Access</span>
      <h3 id="waitlistModalTitle" className="modal-title">
        Be first to try Tye
      </h3>
      <p className="modal-copy">
        Tell us which platform your family uses and we&apos;ll send your early-access invite as soon as doors open.
      </p>
      <div className="platform-pills" role="group" aria-label="Preferred mobile platform">
        {PLATFORM_OPTIONS.map((option) => (
          <button
            key={option.value}
            type="button"
            className={`platform-pill${platform === option.value ? " active" : ""}`}
            aria-pressed={platform === option.value}
            onClick={() => onPlatformChange(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>
      <WaitlistForm
        id="modalEmail"
        placeholder="you@family.com"
        buttonLabel="Notify me"
        platform={platform}
        source="modal"
        fullWidth
      />
    </ModalShell>
  );
}

function VideoModal({
  video,
  onVideoChange,
  onClose,
}: {
  video: VideoKey;
  onVideoChange: (v: VideoKey) => void;
  onClose: () => void;
}) {
  const data = VIDEOS[video];
  return (
    <ModalShell labelledBy="videoModalTitle" wide onClose={onClose} closeLabel="Close video">
      <h3 id="videoModalTitle" className="modal-title">
        {data.title}
      </h3>
      <video key={video} className="modal-video" src={data.src} poster={data.poster} controls autoPlay playsInline preload="metadata">
        Your browser does not support embedded video. <a href={data.src}>Download the video</a> instead.
      </video>
      <div className="modal-video-switch" role="group" aria-label="Choose a video">
        {(Object.keys(VIDEOS) as VideoKey[]).map((key) => (
          <button
            key={key}
            type="button"
            className={`prompt-chip${key === video ? " active" : ""}`}
            aria-pressed={key === video}
            onClick={() => onVideoChange(key)}
          >
            {VIDEOS[key].label}
          </button>
        ))}
      </div>
    </ModalShell>
  );
}

/* Small client trigger components so server components can open the modals. */

export function WaitlistButton({
  platform = "Both",
  className,
  children,
  onClick,
}: {
  platform?: Platform;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
}) {
  const { openWaitlist } = useMarketing();
  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        onClick?.();
        openWaitlist(platform);
      }}
    >
      {children}
    </button>
  );
}

export function VideoButton({
  video = "explainer",
  className,
  children,
  ariaLabel,
}: {
  video?: VideoKey;
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
}) {
  const { openVideo } = useMarketing();
  return (
    <button type="button" className={className} aria-label={ariaLabel} onClick={() => openVideo(video)}>
      {children}
    </button>
  );
}
