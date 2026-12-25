"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Info } from "lucide-react";

export function InfoTooltip({
  text,
  label = "More info",
  align = "center",
  side = "top",
}: {
  text: string;
  label?: string;
  align?: "left" | "center" | "right";
  side?: "top" | "bottom";
}) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onOutside = (e: MouseEvent | TouchEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onOutside);
    document.addEventListener("touchstart", onOutside);
    document.addEventListener("keydown", onEsc);
    return () => {
      document.removeEventListener("mousedown", onOutside);
      document.removeEventListener("touchstart", onOutside);
      document.removeEventListener("keydown", onEsc);
    };
  }, [open]);

  const alignCls =
    align === "left"
      ? "left-0"
      : align === "right"
        ? "right-0"
        : "left-1/2 -translate-x-1/2";

  const sideCls = side === "bottom" ? "top-full mt-2" : "bottom-full mb-2";
  const initialY = side === "bottom" ? -4 : 4;

  return (
    <span
      ref={wrapRef}
      className="relative inline-flex items-center align-middle"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onClick={(e) => e.stopPropagation()}
    >
      <button
        type="button"
        aria-label={label}
        aria-expanded={open}
        onClick={(e) => {
          e.stopPropagation();
          setOpen((v) => !v);
        }}
        className="inline-flex h-5 w-5 items-center justify-center rounded-full text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-hover)] hover:text-[var(--text)] focus:outline-none focus:ring-2 focus:ring-[var(--border-strong)] cursor-pointer"
      >
        <Info className="h-3.5 w-3.5" />
      </button>

      <AnimatePresence>
        {open && (
          <motion.span
            role="tooltip"
            initial={{ opacity: 0, y: initialY, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: initialY, scale: 0.96 }}
            transition={{ duration: 0.14 }}
            className={`pointer-events-none absolute z-[80] w-56 max-w-[min(14rem,calc(100vw-2rem))] rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-2 text-left text-[11px] font-normal leading-relaxed text-[var(--text-secondary)] shadow-2xl ${sideCls} ${alignCls}`}
          >
            {text}
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );
}
