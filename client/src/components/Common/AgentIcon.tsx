"use client";

import { useState } from "react";

export function AgentIcon({
  src,
  name,
  size = 16,
  mono = false,
}: {
  src: string;
  name: string;
  size?: number;
  mono?: boolean;
}) {
  const [broken, setBroken] = useState(false);

  if (broken) {
    return (
      <span
        className="inline-flex shrink-0 items-center justify-center rounded bg-[var(--bg-surface)] font-mono text-[10px] font-semibold text-[var(--text-secondary)]"
        style={{ width: size, height: size }}
        aria-hidden="true"
      >
        {name.slice(0, 1).toUpperCase()}
      </span>
    );
  }

  return (
    <img
      src={src}
      alt={name}
      width={size}
      height={size}
      className={`shrink-0 object-contain select-none ${mono ? "theme-mono-icon" : ""}`}
      style={{ width: size, height: size }}
      draggable={false}
      onError={() => setBroken(true)}
    />
  );
}
