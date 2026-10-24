"use client";

import { useEffect } from "react";

/** The soft edge of the circle in `button.tsx` (1.25rem), which has to sit outside the corners. */
const FADE = 20;

/**
 * Moves the hover circle of `.hover-fill` buttons (see `button.tsx`) to where the
 * cursor crosses the edge, and sizes it so its solid part just reaches the farthest
 * corner, so it grows in from the entry point and shrinks back out through the exit point.
 */
export function HoverFill() {
  useEffect(() => {
    const place = (event: PointerEvent) => {
      const el = (event.target as Element | null)?.closest<HTMLElement>(
        ".hover-fill"
      );
      if (!el || el.contains(event.relatedTarget as Node | null)) return;
      const { left, top, width, height } = el.getBoundingClientRect();
      const x = Math.min(Math.max(event.clientX - left, 0), width);
      const y = Math.min(Math.max(event.clientY - top, 0), height);
      const radius = Math.max(
        Math.hypot(x, y),
        Math.hypot(width - x, y),
        Math.hypot(x, height - y),
        Math.hypot(width - x, height - y)
      );
      el.style.setProperty("--fill-x", `${x}px`);
      el.style.setProperty("--fill-y", `${y}px`);
      el.style.setProperty(
        "--fill-d",
        `${Math.ceil((radius + FADE) * 2) + 2}px`
      );
    };
    document.addEventListener("pointerover", place);
    document.addEventListener("pointerout", place);
    return () => {
      document.removeEventListener("pointerover", place);
      document.removeEventListener("pointerout", place);
    };
  }, []);

  return null;
}
