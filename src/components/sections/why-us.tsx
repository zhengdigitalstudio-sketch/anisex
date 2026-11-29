"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useSiteContent } from "@/components/site-content-provider";

export function WhyUs() {
  const { whyUs } = useSiteContent();
  const [animate, setAnimate] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setAnimate(true);
          obs.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="py-20 sm:py-28 bg-secondary/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Progress bars */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="order-2 lg:order-1 divide-y divide-border border-y border-border"
          >
            {whyUs.items.map((w, i) => (
              <div key={w.title + i} className="py-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-serif text-lg font-medium leading-[1.08] tracking-tight">
                    {w.title}
                  </h3>
                  <span className="font-serif text-xl">{w.percent}%</span>
                </div>
                <div className="h-1 bg-secondary w-full">
                  <div
                    className="h-1 bg-primary transition-[width] duration-1000 ease-out"
                    style={{ width: animate ? `${w.percent}%` : "0%", transitionDelay: `${i * 120}ms` }}
                    role="progressbar"
                    aria-valuenow={w.percent}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={`${w.title} ${w.percent} percent`}
                  />
                </div>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {w.description}
                </p>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="order-1 lg:order-2"
          >
            <div className="flex items-center gap-4">
              <span className="font-serif italic text-accent text-lg leading-none">
                {whyUs.number}
              </span>
              <span className="h-px w-10 bg-accent" aria-hidden="true" />
              <span className="text-xs uppercase tracking-[0.25em] text-muted-foreground font-medium">
                {whyUs.eyebrow}
              </span>
            </div>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.08] tracking-tight">
              {whyUs.title}
            </h2>
            <p className="mt-5 max-w-xl text-muted-foreground text-sm sm:text-base leading-relaxed">
              {whyUs.subtitle}
            </p>
            <div className="mt-7 relative rounded-md overflow-hidden border border-border aspect-[4/3]">
              <Image
                src={whyUs.image}
                alt="Partnership handshake with our client"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 border-t border-border bg-background/90 backdrop-blur px-5 py-4">
                <p className="text-sm font-medium">{whyUs.badge.title}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  {whyUs.badge.caption}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
