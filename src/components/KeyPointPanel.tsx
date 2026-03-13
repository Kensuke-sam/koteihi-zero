import type { ContentPair } from "@/lib/site-content";

type KeyPointPanelProps = {
  kicker: string;
  items: ContentPair[];
  className?: string;
};

export default function KeyPointPanel({
  kicker,
  items,
  className,
}: KeyPointPanelProps) {
  const panelClassName = [
    "paper-panel rounded-[1.75rem] px-6 py-7 sm:px-7",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={panelClassName}>
      <p className="section-kicker">{kicker}</p>
      <div className="mt-6 space-y-5">
        {items.map((item, index) => (
          <div
            key={item.title}
            className={
              index < items.length - 1 ? "border-b border-[var(--line)] pb-5" : undefined
            }
          >
            <p className="text-sm font-bold text-[var(--ink)]">{item.title}</p>
            <p className="mt-2 text-sm leading-7 text-[var(--ink-muted)]">
              {item.body}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
