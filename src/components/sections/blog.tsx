"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowRight, Newspaper } from "lucide-react";

type BlogPost = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  image: string;
  category: string;
  publishedAt: string;
};

function formatDate(iso: string) {
  try {
    return new Date(iso).toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  } catch {
    return iso;
  }
}

export function Blog() {
  const [posts, setPosts] = useState<BlogPost[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  const loadPosts = useCallback(() => {
    fetch("/api/blog", { cache: "no-store" })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => setPosts(data.posts ?? []))
      .catch((e) => setError(e.message));
  }, []);

  useEffect(() => {
    loadPosts();
    // Refresh when the CMS creates/updates/deletes an article.
    window.addEventListener("blog:changed", loadPosts);
    return () => window.removeEventListener("blog:changed", loadPosts);
  }, [loadPosts]);

  return (
    <section id="blog" className="py-20 sm:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4">
            <span className="font-serif italic text-accent text-lg leading-none">08</span>
            <span className="h-px w-10 bg-accent" aria-hidden="true" />
            <span className="text-xs uppercase tracking-[0.25em] text-muted-foreground font-medium">Journal</span>
          </div>
          <h2 className="mt-4 font-serif font-medium text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.08] tracking-tight">
            Latest News &amp; Articles
          </h2>
          <p className="mt-4 max-w-2xl text-muted-foreground">
            Insights about Indonesian export products, market trends and our
            company activities.
          </p>
        </motion.div>

        {error && (
          <div className="mt-10 rounded-md border border-destructive/30 bg-destructive/10 text-destructive px-4 py-3 text-sm text-center max-w-xl mx-auto">
            Failed to load articles: {error}. Please try again later.
          </div>
        )}

        {!posts && !error && (
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="rounded-md border border-border overflow-hidden">
                <Skeleton className="aspect-[16/10] rounded-none" />
                <CardContent className="p-5 space-y-3">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-5 w-full" />
                  <Skeleton className="h-4 w-4/5" />
                  <Skeleton className="h-4 w-3/5" />
                </CardContent>
              </div>
            ))}
          </div>
        )}

        {posts && posts.length === 0 && (
          <div className="mt-12 flex flex-col items-center justify-center rounded-md border border-dashed py-16 text-muted-foreground">
            <Newspaper className="h-10 w-10 mb-3 opacity-50" />
            <p className="text-sm">No articles published yet.</p>
          </div>
        )}

        {posts && posts.length > 0 && (
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {posts.map((post, i) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: i * 0.12 }}
              >
                <Link
                  href={`/blog/${post.slug}`}
                  className="group block h-full rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
                >
                <Card className="rounded-md border border-border bg-card overflow-hidden shadow-none hover:border-accent/50 transition-colors py-0 gap-0 h-full flex flex-col">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <CardContent className="p-5 flex flex-col flex-1">
                    <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                      {post.category} · <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
                    </p>
                    <h3 className="mt-2.5 font-serif text-lg leading-snug tracking-tight group-hover:text-primary transition-colors">
                      {post.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed line-clamp-3 flex-1">
                      {post.excerpt}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] font-medium text-primary">
                      Read more
                      <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </CardContent>
                </Card>
                </Link>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
