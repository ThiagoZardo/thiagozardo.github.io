"use client";

import { Check, Copy, Menu } from "lucide-react";
import { useEffect, useState } from "react";
import { profile, type PortfolioContent } from "@/lib/content";

export function MobileMenu({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="mobile">
      <button aria-label={label} popoverTarget="menu">
        <Menu />
      </button>
      <div
        id="menu"
        popover="auto"
        onClick={(event) => {
          if ((event.target as Element).closest("a")) event.currentTarget.hidePopover();
        }}
      >
        {children}
      </div>
    </div>
  );
}

export function CopyEmail({ labels }: { labels: PortfolioContent["contact"] }) {
  const [status, setStatus] = useState<"copy" | "copied" | "failed">("copy");
  useEffect(() => {
    if (status !== "copied") return;
    const timer = setTimeout(() => setStatus("copy"), 3000);
    return () => clearTimeout(timer);
  }, [status]);
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }
  return (
    <div className="copy">
      <button onClick={copy} aria-live="polite">
        {status === "copied" ? <Check /> : <Copy />}
        {labels[status]}
      </button>
      <span>{profile.email}</span>
    </div>
  );
}
