"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { TEAM_MEMBERS } from "@/lib/site-data";

export function Team() {
  return (
    <section id="team" className="py-20 sm:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4">
            <span className="font-serif italic text-accent text-lg leading-none">07</span>
            <span className="h-px w-10 bg-accent" aria-hidden="true" />
            <span className="text-xs uppercase tracking-[0.25em] text-muted-foreground font-medium">Team</span>
          </div>
          <h2 className="mt-4 font-serif font-medium text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.08] tracking-tight">
            People Behind Every Successful Shipment
          </h2>
          <p className="mt-4 max-w-2xl text-muted-foreground">
            A dedicated team with deep experience in export operations,
            product quality and customer relations.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5">
          {TEAM_MEMBERS.map((m, i) => (
            <motion.div
              key={m.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.12 }}
              className="group rounded-md border border-border bg-card p-3 hover:border-primary/40 transition-colors"
            >
              <div className="relative aspect-[4/5] overflow-hidden border border-border bg-secondary">
                <Image
                  src={m.photo}
                  alt={m.name}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                  className="object-cover grayscale-[20%] group-hover:grayscale-0 transition duration-500"
                />
              </div>
              <h3 className="mt-4 font-serif text-lg leading-snug">{m.name}</h3>
              <p className="mt-1 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                {m.role}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
