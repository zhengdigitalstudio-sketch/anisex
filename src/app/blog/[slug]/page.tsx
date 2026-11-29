import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { db } from "@/lib/db";

// Reads live from Turso (same data source as /api/blog), so every request
// reflects the latest published post. Mirrors the API route's caching policy.
export const dynamic = "force-dynamic";

type Params = { slug: string };

function formatDate(iso: Date | string) {
  const value = iso instanceof Date ? iso.toISOString() : iso;
  try {
    return new Date(value).toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  } catch {
    return value;
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await db.blogPost.findUnique({
    where: { slug },
    select: { title: true, excerpt: true, image: true, category: true },
  });

  if (!post) {
    return { title: "Article not found" };
  }

  const title = `${post.title} | PT. Anis Export Indonesia`;
  const description = post.excerpt;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "article",
      images: [{ url: post.image }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: post.image }],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const post = await db.blogPost.findUnique({ where: { slug } });

  if (!post) {
    notFound();
  }

  // The seed content uses blank-line separated paragraphs. Render each as its
  // own <p> so long export-guide text stays readable on every screen size.
  const paragraphs = post.content
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <article className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <Link
          href="/#blog"
          className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] font-medium text-muted-foreground hover:text-primary transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to journal
        </Link>

        <div className="mt-6 flex items-center gap-3">
          <span className="h-px w-8 bg-accent" aria-hidden="true" />
          <span className="text-xs uppercase tracking-[0.25em] text-muted-foreground font-medium">
            {post.category}
          </span>
        </div>

        <h1 className="mt-4 font-serif font-medium text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.1] tracking-tight">
          {post.title}
        </h1>

        <p className="mt-3 text-sm text-muted-foreground">
          <time dateTime={post.publishedAt.toISOString()}>
            {formatDate(post.publishedAt)}
          </time>
        </p>

        <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-md border border-border">
          <Image
            src={post.image}
            alt={post.title}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 768px"
            className="object-cover"
          />
        </div>

        <div className="mt-10 space-y-6">
          {paragraphs.map((paragraph, i) => (
            <p
              key={i}
              className="text-base sm:text-lg leading-relaxed text-foreground/90"
            >
              {paragraph}
            </p>
          ))}
        </div>

        <div className="mt-12 border-t border-border pt-8">
          <Link
            href="/#blog"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:gap-2.5 transition-all"
          >
            Read more articles
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
