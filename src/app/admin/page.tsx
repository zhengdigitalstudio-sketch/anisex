import type { Metadata } from "next";
import { SiteContentProvider } from "@/components/site-content-provider";
import { loadSiteContent } from "@/lib/load-site-content";
import { AdminDashboard } from "@/components/admin/admin-dashboard";

// Hidden admin dashboard at /admin. Not indexed by search engines.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin · PT. Anis Export Indonesia",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const content = await loadSiteContent();
  return (
    <SiteContentProvider initialContent={content}>
      <AdminDashboard />
    </SiteContentProvider>
  );
}
