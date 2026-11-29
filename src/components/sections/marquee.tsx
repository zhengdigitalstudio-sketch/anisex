"use client";

import { useSiteContent } from "@/components/site-content-provider";

export function Marquee() {
  const { categories, marquee } = useSiteContent();

  const items: string[] = [
    ...categories.map((category) => category.label),
    ...marquee.extraTags,
  ];

  return (
    <div className="bg-[oklch(0.2_0.03_155)] border-y border-white/10 overflow-hidden" aria-hidden="true">
      <div className="flex w-max animate-marquee will-change-transform">
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex items-center" aria-hidden={copy === 1}>
            {items.map((label) => (
              <li key={label} className="flex items-center">
                <span className="px-6 text-[11px] uppercase tracking-[0.3em] text-white/65 font-medium whitespace-nowrap">{label}</span>
                <span className="font-serif italic text-accent text-sm leading-none" aria-hidden="true">&#10022;</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
