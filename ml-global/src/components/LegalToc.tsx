"use client";

import { useEffect, useState } from "react";

export type TocItem = { id: string; label: string };

/** Índice de la página legal que resalta la sección visible. */
export function LegalToc({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState(items[0]?.id ?? "");

  useEffect(() => {
    const targets = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => !!el);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -65% 0px" },
    );
    targets.forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, [items]);

  return (
    <ol className="relative mt-4 space-y-1 border-l border-fg/10 text-sm">
      {items.map((item) => {
        const on = item.id === active;
        return (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              aria-current={on ? "location" : undefined}
              className={`-ml-px block border-l-2 py-1.5 pl-4 leading-snug transition ${
                on
                  ? "border-accent font-semibold text-fg"
                  : "border-transparent text-fg-muted hover:border-fg/30 hover:text-fg"
              }`}
            >
              {item.label}
            </a>
          </li>
        );
      })}
    </ol>
  );
}
