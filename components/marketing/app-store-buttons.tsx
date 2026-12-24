"use client";

import { useEffect, useRef, useState } from "react";
import { Apple } from "lucide-react";

type Store = "App Store" | "Google Play";

interface AppStoreButtonsProps {
  variant?: "section" | "footer";
}

export function AppStoreButtons({ variant = "section" }: AppStoreButtonsProps) {
  const [message, setMessage] = useState("");
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const compact = variant === "footer";

  useEffect(() => {
    return () => {
      if (timeout.current) clearTimeout(timeout.current);
    };
  }, []);

  function showComingSoon(store: Store) {
    if (timeout.current) clearTimeout(timeout.current);
    setMessage(`${store} is coming soon.`);
    timeout.current = setTimeout(() => setMessage(""), 3500);
  }

  return (
    <div>
      <div className={`flex flex-wrap gap-3 ${compact ? "flex-col" : "sm:flex-row"}`}>
        <button
          type="button"
          onClick={() => showComingSoon("App Store")}
          className={`inline-flex items-center gap-3 rounded-xl border border-white/15 bg-[#17171b] text-left text-white transition-colors hover:bg-[#2a2930] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7669c7] ${compact ? "min-h-12 w-full max-w-[220px] px-3" : "min-h-[58px] px-4"}`}
        >
          <Apple aria-hidden="true" size={compact ? 24 : 30} strokeWidth={1.8} />
          <span className="flex flex-col">
            <span className={`leading-tight text-white/75 ${compact ? "text-[9px]" : "text-[10px]"}`}>Download on the</span>
            <span className={`font-semibold leading-tight ${compact ? "text-[14px]" : "text-[16px]"}`}>App Store</span>
          </span>
        </button>

        <button
          type="button"
          onClick={() => showComingSoon("Google Play")}
          className={`inline-flex items-center gap-3 rounded-xl border border-white/15 bg-[#17171b] text-left text-white transition-colors hover:bg-[#2a2930] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7669c7] ${compact ? "min-h-12 w-full max-w-[220px] px-3" : "min-h-[58px] px-4"}`}
        >
          <GooglePlayMark compact={compact} />
          <span className="flex flex-col">
            <span className={`leading-tight text-white/75 ${compact ? "text-[9px]" : "text-[10px]"}`}>GET IT ON</span>
            <span className={`font-semibold leading-tight ${compact ? "text-[14px]" : "text-[16px]"}`}>Google Play</span>
          </span>
        </button>
      </div>
      <p className="mt-3 min-h-5 text-[13px] font-medium text-[#5c50b4]" role="status" aria-live="polite" aria-atomic="true">
        {message}
      </p>
    </div>
  );
}

function GooglePlayMark({ compact }: { compact: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={compact ? "h-6 w-6 shrink-0" : "h-[30px] w-[30px] shrink-0"}>
      <path fill="#34A853" d="M3.5 2.5c-.3.3-.5.8-.5 1.4v16.2c0 .6.2 1.1.5 1.4l9-9z" />
      <path fill="#4285F4" d="m3.5 2.5 10.2 10.2 3.1-3.1z" />
      <path fill="#EA4335" d="m13.7 12.7 3.1 3.1 3.7-2.1c.9-.5.9-1.3 0-1.8l-3.7-2.1z" />
      <path fill="#FBBC04" d="m3.5 21.5 10.2-10.2 3.1 3.1z" />
    </svg>
  );
}
