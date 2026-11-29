"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useSiteContent } from "@/components/site-content-provider";
import { Button } from "@/components/ui/button";
import { Eye } from "lucide-react";

export function About() {
  const { about } = useSiteContent();

  return (
    <section id="about" className="py-20 sm:py-28 bg-background section-leaf-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Real company photos */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative rounded-md overflow-hidden border border-border aspect-[4/3]">
              <Image
                src={about.images.main}
                alt="Company discussion at the PT. Anis Export Indonesia office"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -right-4 sm:right-8 w-40 sm:w-56 aspect-square overflow-hidden border-[6px] border-background hidden sm:block">
              <Image
                src={about.images.secondary}
                alt="Packed export product ready in the warehouse"
                fill
                sizes="224px"
                className="object-cover"
              />
            </div>
            <div className="absolute -top-4 -left-4 sm:-left-6 border border-border bg-background px-4 py-3">
              <p className="font-serif text-2xl leading-none">{about.badge.year}</p>
              <p className="mt-1.5 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                {about.badge.label}
              </p>
            </div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center gap-4">
              <span className="font-serif italic text-accent text-lg leading-none">{about.number}</span>
              <span className="h-px w-10 bg-accent" aria-hidden="true" />
              <span className="text-xs uppercase tracking-[0.25em] text-muted-foreground font-medium">
                {about.eyebrow}
              </span>
            </div>
            <h2 className="mt-4 font-serif font-medium text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.08] tracking-tight">
              {about.title}
            </h2>
            <p className="mt-5 text-muted-foreground leading-relaxed">{about.text}</p>
            <ul className="mt-6 space-y-3">
              {about.highlights.map((h) => (
                <li key={h} className="flex items-start gap-3 text-sm sm:text-base">
                  <span className="mt-1 h-px w-6 bg-accent shrink-0" aria-hidden="true" />
                  <span className="text-foreground/90">{h}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href={about.primaryCta.href}>
                <Button size="lg" className="px-7 font-semibold">
                  {about.primaryCta.label}
                </Button>
              </a>
              <a
                href={about.secondaryCta.href}
                className="text-xs uppercase tracking-[0.2em] font-semibold text-primary hover:text-accent inline-flex items-center gap-2"
              >
                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                {about.secondaryCta.label}
              </a>
            </div>
          </motion.div>
        </div>

        {/* Vision & Mission — from the original company profile */}
        <div className="mt-16 sm:mt-20 grid md:grid-cols-2 gap-6 lg:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="rounded-md border border-border bg-card p-6 sm:p-8 hover:border-primary/40 transition-colors"
          >
            <span className="block h-px w-10 bg-accent mb-4" aria-hidden="true" />
            <h3 className="font-serif text-xl font-medium tracking-tight">Vision</h3>
            <p className="mt-3 text-muted-foreground leading-relaxed">{about.vision}</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="rounded-md border border-border bg-card p-6 sm:p-8 hover:border-primary/40 transition-colors"
          >
            <span className="block h-px w-10 bg-accent mb-4" aria-hidden="true" />
            <h3 className="font-serif text-xl font-medium tracking-tight">Mission</h3>
            <ul className="mt-3 space-y-2.5">
              {about.mission.map((m, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2.5 text-sm text-muted-foreground leading-relaxed"
                >
                  <span className="mt-2 h-px w-5 bg-accent shrink-0" aria-hidden="true" />
                  <span>{m}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
