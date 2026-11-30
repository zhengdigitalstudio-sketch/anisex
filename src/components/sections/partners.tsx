"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ExternalLink, ImagePlus } from "lucide-react";
import { useSiteContent } from "@/components/site-content-provider";
import type { PartnerItem } from "@/lib/site-data";

function PartnerCard({ partner }: { partner: PartnerItem }) {
  const hasWebsite = Boolean(partner.website?.trim());

  const card = (
    <div className="group h-full rounded-md border border-border bg-card overflow-hidden shadow-none hover:border-accent/50 transition-colors flex flex-col">
      {partner.photo ? (
        <div className="relative aspect-[16/10] overflow-hidden bg-secondary">
          <Image
            src={partner.photo}
            alt={partner.name || "Partner photo"}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
      ) : (
        <div className="aspect-[16/10] bg-secondary" aria-hidden="true" />
      )}

      <div className="p-5 flex items-center gap-4 flex-1">
        {partner.logo ? (
          <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-md border border-border bg-background">
            <Image
              src={partner.logo}
              alt={`${partner.name || "Partner"} logo`}
              fill
              sizes="48px"
              className="object-contain p-1"
            />
          </div>
        ) : null}
        <div className="min-w-0 flex-1">
          <h3 className="font-serif text-lg leading-snug tracking-tight truncate">
            {partner.name || "Partner"}
          </h3>
          {hasWebsite ? (
            <span className="mt-0.5 inline-flex items-center gap-1 text-xs text-muted-foreground">
              {partner.website.replace(/^https?:\/\//, "")}
              <ExternalLink className="h-3 w-3" />
            </span>
          ) : null}
        </div>
      </div>
    </div>
  );

  if (!hasWebsite) return card;

  return (
    <a
      href={partner.website}
      target="_blank"
      rel="noopener noreferrer"
      className="block h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 rounded-md"
    >
      {card}
    </a>
  );
}

/**
 * Partnership section, managed from the "Partnership" tab of the /admin CMS.
 * Always rendered right after the Team section: while no partner has been
 * added yet, dashed placeholder tiles show where partner photos will appear
 * once they are uploaded from the CMS.
 */
export function Partners() {
  const { partners } = useSiteContent();

  const items = partners?.items ?? [];

  return (
    <section id="partners" className="py-20 sm:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4">
            <span className="h-px w-10 bg-accent" aria-hidden="true" />
            <span className="text-xs uppercase tracking-[0.25em] text-muted-foreground font-medium">
              {partners.eyebrow}
            </span>
          </div>
          <h2 className="mt-4 font-serif font-medium text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.08] tracking-tight">
            {partners.title}
          </h2>
          <p className="mt-4 max-w-2xl text-muted-foreground">{partners.subtitle}</p>
        </motion.div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.length > 0
            ? items.map((partner, i) => (
                <motion.div
                  key={partner.name + i}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.55, delay: (i % 3) * 0.12 }}
                >
                  <PartnerCard partner={partner} />
                </motion.div>
              ))
            : [0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="flex aspect-[16/10] flex-col items-center justify-center gap-3 rounded-md border border-dashed border-border bg-secondary/50 text-muted-foreground"
                >
                  <ImagePlus className="h-8 w-8" aria-hidden="true" />
                  <p className="px-4 text-center text-xs uppercase tracking-[0.2em]">
                    Partner photo coming soon
                  </p>
                </div>
              ))}
        </div>
      </div>
    </section>
  );
}
