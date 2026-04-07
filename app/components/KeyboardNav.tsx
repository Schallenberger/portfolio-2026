"use client";

import { useEffect } from "react";

function isEditableTarget(target: EventTarget | null) {
  if (!target || !(target instanceof HTMLElement)) return false;
  const tag = target.tagName.toLowerCase();
  return (
    tag === "input" ||
    tag === "textarea" ||
    tag === "select" ||
    target.isContentEditable
  );
}

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
  (el.querySelector("h2, h3, a, button") as HTMLElement | null)?.focus?.();
}

export function KeyboardNav({
  sectionIds,
  onToggleHelp,
  onToggleLanguage,
}: {
  sectionIds: string[];
  onToggleHelp: () => void;
  onToggleLanguage: () => void;
}) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (isEditableTarget(e.target)) return;

      const key = e.key;
      if (key === "?") {
        e.preventDefault();
        onToggleHelp();
        return;
      }
      if (key === "l" || key === "L") {
        e.preventDefault();
        onToggleLanguage();
        return;
      }

      const visibleIdx = (() => {
        let bestIdx = 0;
        let bestTop = Number.NEGATIVE_INFINITY;
        for (let i = 0; i < sectionIds.length; i++) {
          const el = document.getElementById(sectionIds[i]);
          if (!el) continue;
          const top = el.getBoundingClientRect().top;
          if (top <= 120 && top > bestTop) {
            bestTop = top;
            bestIdx = i;
          }
        }
        return bestIdx;
      })();

      const go = (idx: number) => {
        const clamped = Math.max(0, Math.min(sectionIds.length - 1, idx));
        scrollToId(sectionIds[clamped]);
      };

      if (key === "ArrowDown") {
        e.preventDefault();
        go(visibleIdx + 1);
      } else if (key === "ArrowUp") {
        e.preventDefault();
        go(visibleIdx - 1);
      } else if (key === "PageDown") {
        e.preventDefault();
        go(visibleIdx + 2);
      } else if (key === "PageUp") {
        e.preventDefault();
        go(visibleIdx - 2);
      } else if (key === "Home") {
        e.preventDefault();
        scrollToId(sectionIds[0]);
      } else if (key === "End") {
        e.preventDefault();
        scrollToId(sectionIds[sectionIds.length - 1]);
      } else if (key === "Escape") {
        // Let parent decide what to do; we reuse help toggle as a close.
        onToggleHelp();
      }
    };

    window.addEventListener("keydown", handler, { passive: false });
    return () => window.removeEventListener("keydown", handler as EventListener);
  }, [onToggleHelp, onToggleLanguage, sectionIds]);

  return null;
}

