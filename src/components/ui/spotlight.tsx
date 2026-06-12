"use client";

import type { PointerEvent, ReactNode } from "react";

/**
 * Cursor-tracked spotlight surface. Writes --mx/--my CSS vars directly on the
 * element (no React re-render); the visual lives in the `.spotlight` CSS
 * utility, which is gated to fine pointers + motion-enabled users.
 */
export function Spotlight({
  as: Tag = "div",
  className = "",
  children,
}: {
  /** Rendered element — extend the union as call sites need. */
  as?: "div" | "article";
  className?: string;
  children: ReactNode;
}) {

  const track = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <Tag className={`spotlight ${className}`} onPointerMove={track}>
      {children}
    </Tag>
  );
}
