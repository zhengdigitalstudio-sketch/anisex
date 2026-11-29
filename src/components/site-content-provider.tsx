"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";
import {
  DEFAULT_SITE_CONTENT,
  mergeSiteContent,
  type SiteContent,
} from "@/lib/site-data";

type SiteContentContextValue = {
  content: SiteContent;
  /** Re-fetch /api/site-content and apply (used by the CMS after a save). */
  refresh: () => Promise<void>;
  loading: boolean;
};

const SiteContentContext = createContext<SiteContentContextValue>({
  content: DEFAULT_SITE_CONTENT,
  refresh: async () => {},
  loading: false,
});

/** Read the editable site content. Falls back to defaults until hydrated. */
export function useSiteContent(): SiteContent {
  return useContext(SiteContentContext).content;
}

/** Get the refresh function (to push live updates after CMS saves). */
export function useSiteContentRefresh() {
  return useContext(SiteContentContext).refresh;
}

/**
 * Wraps the page tree. `initialContent` is loaded server-side by the homepage
 * (loadSiteContent) so the very first paint already reflects CMS edits — no
 * flash of default content. `refresh()` re-fetches after the CMS saves so
 * edits appear live without a full reload.
 */
export function SiteContentProvider({
  initialContent,
  children,
}: {
  initialContent: SiteContent;
  children: ReactNode;
}) {
  const [content, setContent] = useState<SiteContent>(initialContent);
  const [loading, setLoading] = useState(false);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/site-content", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        if (data?.content) setContent(mergeSiteContent(data.content));
      }
    } catch {
      // keep current content on failure
    } finally {
      setLoading(false);
    }
  }, []);

  return (
    <SiteContentContext.Provider value={{ content, refresh, loading }}>
      {children}
    </SiteContentContext.Provider>
  );
}
