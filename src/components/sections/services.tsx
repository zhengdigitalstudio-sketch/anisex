"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useSiteContent } from "@/components/site-content-provider";
import { BadgeCheck, FileCheck2, Ship } from "lucide-react";

const ICONS = [BadgeCheck, FileCheck2, Ship];

export function Services() {
  const { services } = useSiteContent();

  return (
    <section id="services" className="py-20 sm:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4">
            <span className="font-serif italic text-accent text-lg leading-none">{services.number}</span>
            <span className="h-px w-10 bg-accent" aria-hidden="true" />
            <span className="text-xs uppercase tracking-[0.25em] text-muted-foreground font-medium">
              {services.eyebrow}
            </span>
          </div>
          <h2 className="mt-4 font-serif font-medium text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.08] tracking-tight">
            {services.title}
          </h2>
          <p className="mt-4 max-w-2xl text-muted-foreground leading-relaxed">
            {services.subtitle}
          </p>
        </motion.div>

        <div className="mt-14 grid md:grid-cols-3 gap-6 lg:gap-8">
          {services.items.map((s, i) => {
            const Icon = ICONS[i] ?? BadgeCheck;
            return (
              <motion.article
                key={s.title + i}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="group rounded-md border border-border bg-card overflow-hidden hover:border-primary/40 transition-colors"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={s.image}
                    alt={s.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 sm:p-8">
                  <span className="inline-flex rounded-md bg-secondary p-3 text-primary">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-serif text-xl font-medium tracking-tight">
                    {s.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-muted-foreground leading-relaxed">
                    {s.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
