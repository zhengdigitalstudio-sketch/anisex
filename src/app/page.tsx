import { Navbar } from "@/components/sections/navbar";
import { Hero } from "@/components/sections/hero";
import { Marquee } from "@/components/sections/marquee";
import { About } from "@/components/sections/about";
import { Products } from "@/components/sections/products";
import { Process } from "@/components/sections/process";
import { Services } from "@/components/sections/services";
import { WhyUs } from "@/components/sections/why-us";
import { Gallery } from "@/components/sections/gallery";
import { Team } from "@/components/sections/team";
import { Blog } from "@/components/sections/blog";
import { Partners } from "@/components/sections/partners";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/sections/footer";
import { SiteContentProvider } from "@/components/site-content-provider";
import { loadSiteContent } from "@/lib/load-site-content";

// Reads the CMS-managed content from Turso so the first paint already reflects
// any edits (no flash of default content). Dynamic so edits show immediately.
// The CMS itself lives at /admin (hidden, no floating buttons on the homepage).
export const dynamic = "force-dynamic";

export default async function Home() {
  const content = await loadSiteContent();

  return (
    <SiteContentProvider initialContent={content}>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          <Hero />
          <Marquee />
          <About />
          <Products />
          <Process />
          <Services />
          <WhyUs />
          <Gallery />
          <Team />
          <Blog />
          <Partners />
          <Contact />
        </main>
        <Footer />
      </div>
    </SiteContentProvider>
  );
}
