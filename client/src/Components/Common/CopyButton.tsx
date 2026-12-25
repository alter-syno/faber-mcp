"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import type { ToastNotice } from "@/Types/Catalog";

export function CopyButton({
  text,
  label = "Copy",
  copiedLabel = "Copied",
  toastLabel,
  onNotify,
  variant = "ghost",
  className = "",
}: {
  text: string;
  label?: string;
  copiedLabel?: string;
  toastLabel?: string;
  onNotify?: (kind: ToastNotice["kind"], text: string) => void;
  variant?: "ghost" | "primary" | "outline";
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      onNotify?.("success", toastLabel || "Copied to clipboard");
      window.setTimeout(() => setCopied(false), 1400);
    } catch {
      onNotify?.("error", "Clipboard permission blocked");
    }
  };

  const cls =
    variant === "primary"
      ? "bg-[var(--text)] text-[var(--bg)] hover:opacity-90"
      : variant === "outline"
        ? "border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--text)] hover:bg-[var(--bg-hover)]"
        : "text-[var(--text-secondary)] hover:text-[var(--text)] hover:bg-[var(--bg-hover)]";

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${cls} ${className}`}
      aria-label={label}
    >
      {copied ? (
        <Check className="h-3.5 w-3.5 text-emerald-500" />
      ) : (
        <Copy className="h-3.5 w-3.5" />
      )}
      <span>{copied ? copiedLabel : label}</span>
    </button>
  );
}
