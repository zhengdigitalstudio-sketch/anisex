"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { useSiteContent } from "@/components/site-content-provider";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { Menu, Phone } from "lucide-react";
import { cn } from "@/lib/utils";

const emptySubscribe = () => () => {};

export function Navbar() {
  const c = useSiteContent();
  const navItems = c.navbar.items;
  const brand = c.brand;
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");
  // true only after hydration, without setState inside an effect
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      // active section detection
      const sections = navItems.map((i) => i.href.slice(1));
      let current = "#home";
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 120) {
          current = `#${id}`;
        }
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [navItems]);

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-background/95 backdrop-blur-md border-b border-border"
          : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 md:h-20 items-center justify-between gap-4">
          <a href="#home" className="shrink-0" aria-label="Go to home">
            <Logo
              className={cn(
                "transition-all",
                scrolled
                  ? "h-9 w-auto"
                  : "h-11 md:h-12 w-auto [filter:brightness(0)_invert(1)]"
              )}
            />
          </a>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={cn(
                  "px-3 py-2 text-sm font-medium transition-colors",
                  scrolled
                    ? "text-foreground hover:text-primary"
                    : "text-white/90 hover:text-white",
                  active === item.href &&
                    (scrolled
                      ? "text-primary border-b-2 border-accent pb-0.5"
                      : "text-white border-b-2 border-accent pb-0.5")
                )}
              >
                {item.label}
              </a>
            ))}
            <a href="#contact" className="ml-3">
              <Button
                size="sm"
                className={cn(
                  !scrolled && "bg-accent text-accent-foreground hover:bg-accent/90"
                )}
              >
                <Phone className="h-4 w-4 mr-1.5" />
                Get a Quote
              </Button>
            </a>
          </nav>

          {/* Mobile nav — mounted client-side only to avoid SSR/hydration quirks */}
          <div className="lg:hidden">
            {mounted && (
              <Sheet open={open} onOpenChange={setOpen}>
                <SheetTrigger asChild>
                  <Button
                    variant="outline"
                    size="icon"
                    aria-label="Open menu"
                    className={cn(
                      "bg-transparent",
                      !scrolled && "border-white/40 text-white hover:bg-white/10 hover:text-white"
                    )}
                  >
                    <Menu className="h-5 w-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-72 px-4">
                  <SheetTitle className="sr-only">Navigation menu</SheetTitle>
                  <div className="mt-2 mb-6">
                    <Logo className="h-9 w-auto" />
                  </div>
                  <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
                    {navItems.map((item) => (
                      <a
                        key={item.href}
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className={cn(
                          "px-3 py-2.5 text-sm font-medium text-foreground hover:bg-secondary hover:text-primary transition-colors",
                          active === item.href && "bg-secondary text-primary font-semibold"
                        )}
                      >
                        {item.label}
                      </a>
                    ))}
                  </nav>
                  <div className="mt-6 border-t pt-4 text-sm text-muted-foreground">
                    <p className="font-semibold text-foreground">{brand.shortName}</p>
                    <p className="mt-1">{brand.phone}</p>
                    <p className="break-all">{brand.email}</p>
                  </div>
                </SheetContent>
              </Sheet>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
