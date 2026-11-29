"use client";

import Markdown from "react-markdown";

/**
 * Renders article content (stored as markdown from the MDXEditor) into
 * styled HTML. Kept as a client component so react-markdown hydrates
 * correctly inside the otherwise server-rendered blog detail page.
 *
 * Styling targets the site's design tokens (font-serif headings, accent
 * links, muted-foreground secondary text) rather than relying on the
 * typography plugin, so it matches the rest of the marketing site.
 */
export function MarkdownContent({ content }: { content: string }) {
  return (
    <Markdown
      components={{
        h2: ({ children }) => (
          <h2 className="mt-8 mb-3 font-serif text-2xl tracking-tight text-foreground">
            {children}
          </h2>
        ),
        h3: ({ children }) => (
          <h3 className="mt-6 mb-2 font-serif text-xl tracking-tight text-foreground">
            {children}
          </h3>
        ),
        h4: ({ children }) => (
          <h4 className="mt-5 mb-2 font-serif text-lg tracking-tight text-foreground">
            {children}
          </h4>
        ),
        p: ({ children }) => (
          <p className="my-4 text-base sm:text-lg leading-relaxed text-foreground/90">
            {children}
          </p>
        ),
        a: ({ children, href }) => (
          <a
            href={href}
            target={href?.startsWith("http") ? "_blank" : undefined}
            rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
            className="font-medium text-primary underline underline-offset-4 hover:text-primary/80"
          >
            {children}
          </a>
        ),
        ul: ({ children }) => (
          <ul className="my-4 ml-6 list-disc space-y-1.5 text-base sm:text-lg leading-relaxed text-foreground/90 marker:text-muted-foreground">
            {children}
          </ul>
        ),
        ol: ({ children }) => (
          <ol className="my-4 ml-6 list-decimal space-y-1.5 text-base sm:text-lg leading-relaxed text-foreground/90 marker:text-muted-foreground">
            {children}
          </ol>
        ),
        li: ({ children }) => <li className="pl-1">{children}</li>,
        img: ({ src, alt }) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={typeof src === "string" ? src : undefined}
            alt={alt ?? ""}
            loading="lazy"
            className="my-6 w-full rounded-md border border-border object-cover"
          />
        ),
        blockquote: ({ children }) => (
          <blockquote className="my-5 border-l-2 border-accent pl-4 italic text-muted-foreground">
            {children}
          </blockquote>
        ),
        code: ({ children }) => (
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-sm text-foreground">
            {children}
          </code>
        ),
        pre: ({ children }) => (
          <pre className="my-5 overflow-x-auto rounded-md border border-border bg-muted p-4 font-mono text-sm">
            {children}
          </pre>
        ),
        hr: () => <hr className="my-8 border-border" />,
        strong: ({ children }) => (
          <strong className="font-semibold text-foreground">{children}</strong>
        ),
        em: ({ children }) => <em className="italic">{children}</em>,
      }}
    >
      {content}
    </Markdown>
  );
}
