"use client";

import { useEffect, useState } from "react";

export default function ReadingProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frameId = 0;

    function updateProgress() {
      frameId = 0;

      const article = document.querySelector<HTMLElement>("[data-reading-root]");

      if (!article) {
        setProgress(0);
        return;
      }

      const rect = article.getBoundingClientRect();
      const articleTop = rect.top + window.scrollY;
      const articleBottom = articleTop + article.offsetHeight;
      const start = articleTop - 112;
      const end = articleBottom - window.innerHeight;

      let nextProgress = 0;

      if (end <= start) {
        nextProgress = window.scrollY >= start ? 100 : 0;
      } else if (window.scrollY <= start) {
        nextProgress = 0;
      } else if (window.scrollY >= end) {
        nextProgress = 100;
      } else {
        nextProgress = ((window.scrollY - start) / (end - start)) * 100;
      }

      setProgress(Math.min(100, Math.max(0, nextProgress)));
    }

    function requestUpdate() {
      if (frameId !== 0) {
        return;
      }

      frameId = window.requestAnimationFrame(updateProgress);
    }

    requestUpdate();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);

    return () => {
      if (frameId !== 0) {
        window.cancelAnimationFrame(frameId);
      }

      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
    };
  }, []);

  if (progress <= 0) return null;

  return (
    <div
      className="pointer-events-none fixed left-0 right-0 top-0 z-50 h-[3px] bg-transparent"
      aria-hidden="true"
    >
      <div
        className="h-full bg-gradient-to-r from-[var(--accent)] to-[var(--forest)] transition-[width] duration-150 ease-out"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}
