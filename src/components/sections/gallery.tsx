"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import { GALLERY_ITEMS } from "@/lib/site-data";

export function Gallery() {
  return (
    <section id="gallery" className="py-20 sm:py-28 bg-secondary/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4">
            <span className="font-serif italic text-accent text-lg leading-none">06</span>
            <span className="h-px w-10 bg-accent" aria-hidden="true" />
            <span className="text-xs uppercase tracking-[0.25em] text-muted-foreground font-medium">Gallery</span>
          </div>
          <h2 className="mt-4 font-serif font-medium text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.08] tracking-tight">
            Moments from Our Export Journey
          </h2>
          <p className="mt-4 max-w-2xl text-muted-foreground">
            From meetings, factories and warehouses to the ports — real photos
            of our daily operations.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8 }}
          className="mt-12 grid grid-cols-2 md:grid-cols-4 auto-rows-[150px] sm:auto-rows-[180px] gap-3 sm:gap-4"
        >
          {GALLERY_ITEMS.map((g) => (
            <Dialog key={g.src + g.caption}>
              <DialogTrigger asChild>
                <button
                  className={`group relative overflow-hidden border border-border focus-visible:outline-2 focus-visible:outline-primary ${g.span ?? ""}`}
                  aria-label={`Open photo: ${g.caption}`}
                >
                  <Image
                    src={g.src}
                    alt={g.caption}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[oklch(0.2_0.03_155/0.85)] to-transparent p-3">
                    <p className="text-xs text-white/90">{g.caption}</p>
                  </div>
                </button>
              </DialogTrigger>
              <DialogContent aria-describedby={undefined} className="max-w-3xl p-2">
                <VisuallyHidden>
                  <DialogTitle>{g.caption}</DialogTitle>
                </VisuallyHidden>
                <div className="relative aspect-[16/10] rounded-md overflow-hidden bg-secondary">
                  <Image
                    src={g.src}
                    alt={g.caption}
                    fill
                    sizes="90vw"
                    className="object-contain"
                  />
                </div>
                <p className="py-2 text-center text-sm font-medium">{g.caption}</p>
              </DialogContent>
            </Dialog>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
