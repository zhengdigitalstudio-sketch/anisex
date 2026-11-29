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
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/sections/footer";
import { ProductCMS } from "@/components/admin/product-cms";
import { BlogCMS } from "@/components/admin/blog-cms";

export default function Home() {
  return (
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
        <Contact />
      </main>
      <Footer />
      <ProductCMS />
      <BlogCMS />
    </div>
  );
}
