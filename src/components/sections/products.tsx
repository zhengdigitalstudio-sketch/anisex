"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import { PRODUCT_CATEGORIES } from "@/lib/site-data";
import { PackageSearch, ArrowRight } from "lucide-react";

type Product = {
  id: string;
  name: string;
  category: string;
  image: string;
};

export function Products() {
  const [products, setProducts] = useState<Product[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  const loadProducts = useCallback(() => {
    fetch("/api/products")
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => setProducts(data.products ?? []))
      .catch((e) => setError(e.message));
  }, []);

  useEffect(() => {
    loadProducts();
    // Live refresh when products are changed from the CMS panel
    window.addEventListener("products:changed", loadProducts);
    return () => window.removeEventListener("products:changed", loadProducts);
  }, [loadProducts]);

  const byCategory = (slug: string) =>
    (products ?? []).filter((p) => p.category === slug);

  return (
    <section id="products" className="py-20 sm:py-28 bg-secondary/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4">
            <span className="font-serif italic text-accent text-lg leading-none">
              02
            </span>
            <span className="h-px w-10 bg-accent" aria-hidden="true" />
            <span className="text-xs uppercase tracking-[0.25em] text-muted-foreground font-medium">
              Our Products
            </span>
          </div>
          <h2 className="mt-4 max-w-2xl font-serif text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.08] tracking-tight">
            Premium Indonesian Commodity Products
          </h2>
          <p className="mt-4 max-w-xl text-muted-foreground text-sm sm:text-base leading-relaxed">
            Six categories of export-ready products, prepared carefully to meet
            the needs of importers from all over the world.
          </p>
        </motion.div>

        {error && (
          <div className="mt-10 rounded-md border border-destructive/30 bg-destructive/10 text-destructive px-4 py-3 text-sm max-w-xl">
            Failed to load products: {error}. Please try again later.
          </div>
        )}

        {!products && !error && (
          <div className="mt-12 space-y-6">
            <Skeleton className="h-11 w-full rounded-md" />
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <Skeleton key={i} className="h-44 rounded-md" />
              ))}
            </div>
          </div>
        )}

        {products && (
          <Tabs defaultValue={PRODUCT_CATEGORIES[0].slug} className="mt-12">
            <TabsList className="flex flex-wrap justify-start gap-0 h-auto w-full rounded-none bg-transparent p-0 border-b border-border">
              {PRODUCT_CATEGORIES.map((c) => (
                <TabsTrigger
                  key={c.slug}
                  value={c.slug}
                  className="rounded-none bg-transparent px-4 sm:px-5 py-3 text-xs sm:text-sm uppercase tracking-[0.15em] font-medium text-muted-foreground border border-transparent border-b-2 border-b-transparent data-[state=active]:bg-transparent data-[state=active]:text-foreground data-[state=active]:border-b-accent data-[state=active]:shadow-none focus-visible:ring-0 focus-visible:border-b-accent/40 transition-colors"
                >
                  {c.label}
                </TabsTrigger>
              ))}
            </TabsList>

            {PRODUCT_CATEGORIES.map((cat) => {
              const items = byCategory(cat.slug);
              return (
                <TabsContent key={cat.slug} value={cat.slug} className="mt-8">
                  <div className="grid md:grid-cols-[280px_1fr] gap-6 lg:gap-8 items-start">
                    {/* Category intro card */}
                    <div className="rounded-md overflow-hidden bg-card border border-border">
                      <div className="relative aspect-[4/3]">
                        <Image
                          src={cat.image}
                          alt={cat.label}
                          fill
                          sizes="(max-width: 768px) 100vw, 280px"
                          className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.2_0.03_155/0.85)] to-transparent" />
                        <p className="absolute bottom-3 left-4 right-4 text-white font-semibold">
                          {cat.label}
                        </p>
                      </div>
                      <div className="p-4">
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {cat.description}
                        </p>
                        <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground mt-3">
                          {items.length} product variants
                        </p>
                        <a
                          href="#contact"
                          className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-accent transition-colors"
                        >
                          Request quotation <ArrowRight className="h-4 w-4" />
                        </a>
                      </div>
                    </div>

                    {/* Product grid */}
                    {items.length > 0 ? (
                      <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4 max-h-[560px] overflow-y-auto scrollbar-thin pr-1">
                        {items.map((p) => (
                          <div
                            key={p.id}
                            className="group rounded-md bg-card border border-border overflow-hidden hover:border-accent/60 transition-colors"
                          >
                            <div className="relative aspect-square overflow-hidden">
                              <Image
                                src={p.image}
                                alt={p.name}
                                fill
                                sizes="(max-width: 640px) 50vw, (max-width: 1280px) 33vw, 25vw"
                                className="object-cover opacity-90 group-hover:opacity-100 transition-opacity"
                              />
                            </div>
                            <p className="px-3 py-2.5 text-xs sm:text-sm font-serif font-medium leading-snug group-hover:text-primary transition-colors">
                              {p.name}
                            </p>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="flex flex-col items-center justify-center rounded-md border border-dashed border-border py-16 text-muted-foreground">
                        <PackageSearch className="h-10 w-10 mb-3 opacity-50" />
                        <p className="text-sm">No products available in this category yet.</p>
                      </div>
                    )}
                  </div>
                </TabsContent>
              );
            })}
          </Tabs>
        )}
      </div>
    </section>
  );
}
