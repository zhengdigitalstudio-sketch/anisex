"use client";

import { Logo } from "@/components/logo";
import { useSiteContent } from "@/components/site-content-provider";
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Linkedin, Youtube } from "lucide-react";

export function Footer() {
  const { brand, navbar, categories, footer } = useSiteContent();

  return (
    <footer className="mt-auto bg-[oklch(0.19_0.03_155)] text-white/75">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="flex items-center gap-4 border-b border-white/10 pb-8 mb-10">
          <div className="bg-white/95 p-2.5 rounded-md inline-block">
            <Logo className="h-9 w-auto" />
          </div>
          <div>
            <p className="font-serif text-2xl sm:text-3xl text-white">{brand.name}</p>
            <p className="text-sm text-white/60 mt-1">{brand.tagline}</p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Company */}
          <div className="space-y-5">
            <p className="text-sm leading-relaxed">{footer.description}</p>
            <div className="flex gap-2.5">
              {[Facebook, Instagram, Linkedin, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#home"
                  aria-label={`Social media link ${i + 1}`}
                  className="inline-flex h-9 w-9 items-center justify-center border border-white/15 text-white/70 hover:border-accent hover:text-accent transition-colors"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <nav aria-label="Footer navigation">
            <h3 className="text-[11px] uppercase tracking-[0.25em] text-accent font-medium border-b border-white/10 pb-3 mb-5">
              {footer.columns[0]?.title ?? "Quick Links"}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {navbar.items.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="text-white/70 hover:text-white transition-colors">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Products */}
          <nav aria-label="Footer product categories">
            <h3 className="text-[11px] uppercase tracking-[0.25em] text-accent font-medium border-b border-white/10 pb-3 mb-5">
              {footer.columns[1]?.title ?? "Products"}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {categories.map((c) => (
                <li key={c.slug}>
                  <a href="#products" className="text-white/70 hover:text-white transition-colors">
                    {c.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h3 className="text-[11px] uppercase tracking-[0.25em] text-accent font-medium border-b border-white/10 pb-3 mb-5">
              {footer.columns[2]?.title ?? "Contact Us"}
            </h3>
            <ul className="space-y-4 text-sm">
              <li className="flex gap-3">
                <MapPin className="h-4.5 w-4.5 shrink-0 mt-0.5 text-accent" />
                <span>
                  <span className="font-semibold text-white block mb-1">{brand.address.building}</span>
                  {brand.address.street}
                </span>
              </li>
              <li className="flex gap-3 items-center">
                <Phone className="h-4.5 w-4.5 shrink-0 text-accent" />
                <a href={`tel:${brand.phone}`} className="hover:text-white transition-colors">
                  {brand.phone}
                </a>
              </li>
              <li className="flex gap-3 items-center">
                <Mail className="h-4.5 w-4.5 shrink-0 text-accent" />
                <a href={`mailto:${brand.email}`} className="hover:text-white transition-colors break-all">
                  {brand.email}
                </a>
              </li>
              <li className="flex gap-3 items-center">
                <Clock className="h-4.5 w-4.5 shrink-0 text-accent" />
                <span>Office Hours: {brand.officeHours}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs sm:text-sm">
          <p>© {new Date().getFullYear()} {brand.name}. All rights reserved.</p>
          <p>{footer.bottomTagline}</p>
        </div>
      </div>
    </footer>
  );
}
