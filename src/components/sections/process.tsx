"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useSiteContent } from "@/components/site-content-provider";
import { ClipboardList, Truck, Anchor } from "lucide-react";

const ICONS = [ClipboardList, Truck, Anchor];

export function Process() {
  const { process } = useSiteContent();

  return (
    <section className="py-20 sm:py-28 bg-primary relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 2px 2px, #fff 1.5px, transparent 0)",
          backgroundSize: "28px 28px",
        }}
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <div className="flex items-center gap-4">
            <span className="font-serif italic text-accent text-lg leading-none">{process.number}</span>
            <span className="h-px w-10 bg-accent" aria-hidden="true" />
            <span className="text-xs uppercase tracking-[0.25em] text-primary-foreground/70 font-medium">
              {process.eyebrow}
            </span>
          </div>
          <h2 className="mt-4 font-serif font-medium text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.08] tracking-tight text-primary-foreground">
            {process.title}
          </h2>
        </motion.div>

        <div className="mt-14 grid md:grid-cols-3 gap-6 lg:gap-8">
          {process.steps.map((step, i) => {
            const Icon = ICONS[i] ?? ClipboardList;
            return (
              <motion.div
                key={step.step + i}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="group rounded-md border border-border bg-card text-foreground overflow-hidden hover:border-primary/40 transition-colors"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={step.image}
                    alt={step.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className={`object-cover ${step.imagePosition ?? ""} group-hover:scale-105 transition-transform duration-500`}
                  />
                </div>
                <div className="p-6 sm:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <span
                      className="font-serif text-5xl sm:text-6xl text-primary/15 leading-none"
                      aria-hidden="true"
                    >
                      {String(step.step).padStart(2, "0")}
                    </span>
                    <Icon className="h-5 w-5 text-accent shrink-0" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-serif text-xl font-medium tracking-tight">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
