"use client";

import { useState } from "react";
import type { FAQItem } from "@/lib/faq";

function FAQAccordionItem({ item }: { item: FAQItem }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-[var(--line)] last:border-b-0">
      <button
        type="button"
        className="flex w-full items-start justify-between gap-4 px-1 py-5 text-left"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <span className="text-sm font-bold leading-7 text-[var(--ink)] sm:text-base">
          {item.question}
        </span>
        <span
          className={`mt-1 shrink-0 text-lg text-[var(--accent)] transition-transform duration-200 ${
            open ? "rotate-45" : ""
          }`}
          aria-hidden="true"
        >
          +
        </span>
      </button>
      <div
        className={`grid transition-[grid-template-rows] duration-200 ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <p className="px-1 pb-5 text-sm leading-7 text-[var(--ink-muted)]">
            {item.answer}
          </p>
        </div>
      </div>
    </div>
  );
}

type FAQSectionProps = {
  items: FAQItem[];
};

export default function FAQSection({ items }: FAQSectionProps) {
  if (items.length === 0) {
    return null;
  }

  return (
    <section className="paper-panel reveal rounded-[2rem] px-6 py-8 sm:px-10 sm:py-10">
      <p className="section-kicker">FAQ</p>
      <h2 className="display-face mt-3 text-2xl font-semibold leading-tight text-[var(--ink)] sm:text-3xl">
        よくある質問
      </h2>
      <div className="mt-6">
        {items.map((item) => (
          <FAQAccordionItem key={item.question} item={item} />
        ))}
      </div>
    </section>
  );
}
