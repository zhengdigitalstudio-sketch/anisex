"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { STATS, HERO_TEXT, COMPANY, HERO_SLIDES } from "@/lib/site-data";
import { ChevronDown, Leaf, Ship, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

export function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setIndex((i) => (i + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(t);
  }, []);

  const slide = HERO_SLIDES[index];

  return (
    <section id="home" className="relative min-h-[100svh] flex items-center overflow-hidden">
      {/* Real photo slider from the company */}
      <AnimatePresence mode="sync">
        <motion.div
          key={slide.src}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <Image
            src={slide.src}
            alt={slide.alt}
            fill
            priority={index === 0}
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-r from-[oklch(0.2_0.03_155/0.92)] via-[oklch(0.2_0.03_155/0.62)] to-[oklch(0.2_0.03_155/0.25)]" />
      <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.2_0.03_155/0.85)] via-transparent to-[oklch(0.2_0.03_155/0.35)]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 w-full">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-4"
          >
            <span className="h-px w-12 bg-accent" aria-hidden="true" />
            <span className="text-[11px] sm:text-xs uppercase tracking-[0.3em] text-white/80 font-medium">Trusted Indonesian Export Partner</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mt-6 font-serif text-5xl sm:text-6xl lg:text-7xl font-medium text-white leading-[1.05] tracking-tight"
          >
            We take your business to{" "}
            <em className="italic text-accent">next level</em>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-6 max-w-xl text-white/75 text-sm sm:text-base leading-relaxed line-clamp-6"
          >
            {HERO_TEXT}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <a href="#products">
              <Button size="lg" className="px-8 uppercase tracking-[0.15em] text-xs sm:text-sm font-semibold bg-accent text-accent-foreground hover:bg-accent/90">
                Explore Products
              </Button>
            </a>
            <a href="#contact">
              <Button
                size="lg"
                variant="outline"
                className="border-white/40 bg-transparent text-white hover:bg-white/10 hover:text-white uppercase tracking-[0.15em] text-xs sm:text-sm font-semibold px-8"
              >
                <Ship className="h-4 w-4 mr-2" />
                Start Exporting
              </Button>
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-[11px] uppercase tracking-[0.2em] text-white/60"
          >
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="h-3.5 w-3.5 text-accent" /> Certified & Trusted
            </span>
            <span className="inline-flex items-center gap-2">
              <Leaf className="h-3.5 w-3.5 text-accent" /> 100% Natural Products
            </span>
            <span className="inline-flex items-center gap-2">
              <Ship className="h-3.5 w-3.5 text-accent" /> Worldwide Shipping
            </span>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.dl
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.85 }}
          className="mt-14 max-w-3xl grid grid-cols-2 sm:grid-cols-4 border-t border-white/25"
        >
          {STATS.map((s) => (
            <div
              key={s.label}
              className="px-4 py-4 sm:py-5 border-b sm:border-b-0 border-white/15 sm:not-last:border-r sm:not-last:border-r-white/15"
            >
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-serif text-2xl sm:text-3xl text-white">{s.value}</dd>
              <dd className="mt-1 text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-white/55">{s.label}</dd>
            </div>
          ))}
        </motion.dl>

        {/* Slide dots */}
        <div className="mt-8 flex items-center gap-2" role="tablist" aria-label="Hero slides">
          {HERO_SLIDES.map((s, i) => (
            <button
              key={s.src}
              role="tab"
              aria-selected={i === index}
              aria-label={`Show slide ${i + 1}`}
              onClick={() => setIndex(i)}
              className={cn(
                "h-[3px] transition-all",
                i === index ? "w-10 bg-accent" : "w-5 bg-white/30 hover:bg-white/60"
              )}
            />
          ))}
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to about section"
        className="absolute bottom-5 left-1/2 -translate-x-1/2 text-white/70 hover:text-white animate-bounce z-10"
      >
        <ChevronDown className="h-7 w-7" />
      </a>
      <span className="sr-only">{COMPANY.tagline}</span>
    </section>
  );
}
