"use client";

import { useEffect, useId, useState } from "react";
import type { TocItem } from "@/lib/sanitize-post-html";

type TableOfContentsProps = {
  items: TocItem[];
};

function getHashIdFromLocation() {
  const rawHash = window.location.hash.replace(/^#/, "");

  if (!rawHash) {
    return "";
  }

  try {
    return decodeURIComponent(rawHash);
  } catch {
    return rawHash;
  }
}

export default function TableOfContents({ items }: TableOfContentsProps) {
  const listId = useId();
  const [isOpen, setIsOpen] = useState(items.length <= 6);
  const [activeId, setActiveId] = useState(items[0]?.id ?? "");

  useEffect(() => {
    if (items.length < 3) {
      return;
    }

    let frameId = 0;

    const updateActiveHeading = () => {
      frameId = 0;

      const hash = getHashIdFromLocation();
      let nextActiveId = items[0]?.id ?? "";

      for (const item of items) {
        const heading = document.getElementById(item.id);

        if (!heading) {
          continue;
        }

        if (heading.getBoundingClientRect().top <= 132) {
          nextActiveId = item.id;
          continue;
        }

        break;
      }

      setActiveId(hash || nextActiveId);
    };

    const requestUpdate = () => {
      if (frameId !== 0) {
        return;
      }

      frameId = window.requestAnimationFrame(updateActiveHeading);
    };

    requestUpdate();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    window.addEventListener("hashchange", requestUpdate);

    return () => {
      if (frameId !== 0) {
        window.cancelAnimationFrame(frameId);
      }

      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      window.removeEventListener("hashchange", requestUpdate);
    };
  }, [items]);

  if (items.length < 3) return null;

  return (
    <nav
      className="my-8 rounded-[1.5rem] border border-[var(--line)] bg-[rgba(255,250,242,0.6)] px-6 py-5"
      aria-label="目次"
    >
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between text-left"
        aria-expanded={isOpen}
        aria-controls={listId}
      >
        <span className="text-sm font-bold tracking-[0.14em] text-[var(--accent)]">
          目次
        </span>
        <span
          className={`text-[var(--ink-muted)] transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M6 9l6 6 6-6" />
          </svg>
        </span>
      </button>

      {isOpen && (
        <ol
          id={listId}
          className="mt-4 space-y-2 border-l-2 border-[var(--line)] pl-4"
        >
          {items.map((item, index) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={`group flex items-baseline gap-2 rounded-[0.85rem] px-2 py-1 text-sm leading-7 transition ${
                  activeId === item.id
                    ? "bg-[rgba(165,75,42,0.08)] text-[var(--accent)]"
                    : "text-[var(--ink-muted)] hover:text-[var(--accent)]"
                }`}
                aria-current={activeId === item.id ? "location" : undefined}
                onClick={() => {
                  if (window.matchMedia("(max-width: 1023px)").matches) {
                    setIsOpen(false);
                  }
                }}
              >
                <span
                  className={`shrink-0 text-xs font-bold ${
                    activeId === item.id
                      ? "text-[var(--accent)]"
                      : "text-[var(--ink-subtle)] group-hover:text-[var(--accent)]"
                  }`}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{item.text}</span>
              </a>
            </li>
          ))}
        </ol>
      )}
    </nav>
  );
}
