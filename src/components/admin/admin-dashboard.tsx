"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { SiteContentCMSPanel } from "@/components/admin/site-content-cms";
import { BlogCMSPanel } from "@/components/admin/blog-cms";
import { PartnerCMSPanel } from "@/components/admin/partner-cms";
import { ProductCMSPanel } from "@/components/admin/product-cms";
import {
  Lock,
  Loader2,
  LogOut,
  LayoutDashboard,
  Newspaper,
  Handshake,
  Package,
} from "lucide-react";

const AUTH_KEY = "anis-cms-authed";

type Tab = "site" | "articles" | "partners" | "products";

const TABS: { key: Tab; label: string; icon: typeof LayoutDashboard }[] = [
  { key: "site", label: "Konten Situs", icon: LayoutDashboard },
  { key: "articles", label: "Artikel", icon: Newspaper },
  { key: "partners", label: "Partnership", icon: Handshake },
  { key: "products", label: "Produk", icon: Package },
];

/**
 * Unified admin dashboard for the /admin route. One passcode gate unlocks both
 * management areas (site content and products), shown as tabs.
 * Auth is a single bcrypt-verified login (POST /api/admin/auth) persisted in
 * localStorage; the embedded panels trust the parent and do not re-gate.
 */
export function AdminDashboard() {
  const { toast } = useToast();
  const [authed, setAuthed] = useState(false);
  const [checked, setChecked] = useState(false);
  const [passcode, setPasscode] = useState("");
  const [gateLoading, setGateLoading] = useState(false);
  const [gateError, setGateError] = useState<string | null>(null);
  const [tab, setTab] = useState<Tab>("site");

  useEffect(() => {
    setAuthed(localStorage.getItem(AUTH_KEY) === "1");
    setChecked(true);
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setGateLoading(true);
    setGateError(null);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ passcode }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Passcode salah.");
      localStorage.setItem(AUTH_KEY, "1");
      setAuthed(true);
      setPasscode("");
    } catch (err) {
      setGateError(err instanceof Error ? err.message : "Passcode salah.");
    } finally {
      setGateLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem(AUTH_KEY);
    setAuthed(false);
    toast({ title: "Anda keluar dari dasbor admin." });
  };

  // Brief loading state while we read localStorage to avoid a flash of the
  // wrong screen (gate vs dashboard) before hydration.
  if (!checked) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-secondary/30">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (!authed) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-secondary/30 px-4">
        <div className="w-full max-w-sm rounded-lg border bg-card p-6 shadow-sm">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
            <Lock className="h-6 w-6 text-primary" />
          </div>
          <h1 className="mt-3 text-center font-serif text-xl">Dasbor Admin</h1>
          <p className="mt-1 text-center text-sm text-muted-foreground">
            Masukkan password untuk mengelola seluruh konten website.
          </p>
          <form onSubmit={submit} className="mt-5 space-y-4">
            <div className="space-y-2">
              <Label htmlFor="admin-passcode">Password</Label>
              <Input
                id="admin-passcode"
                type="password"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="Masukkan password"
                autoFocus
                autoComplete="current-password"
              />
            </div>
            {gateError && <p className="text-sm text-destructive">{gateError}</p>}
            <Button type="submit" className="w-full" disabled={gateLoading}>
              {gateLoading && <Loader2 className="h-4 w-4 animate-spin" />}
              Masuk
            </Button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-secondary/30">
      <header className="border-b bg-background sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <LayoutDashboard className="h-5 w-5 text-primary shrink-0" />
            <div className="min-w-0">
              <h1 className="font-serif text-lg leading-none truncate">Dasbor Admin</h1>
              <p className="text-xs text-muted-foreground mt-0.5">Kelola seluruh konten website</p>
            </div>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="/"
              className="text-xs text-muted-foreground hover:text-primary hidden sm:inline"
            >
              ← Lihat situs
            </a>
            <Button variant="outline" size="sm" onClick={logout} className="gap-1.5">
              <LogOut className="h-4 w-4" /> Keluar
            </Button>
          </div>
        </div>
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <nav className="flex gap-1 -mb-px" aria-label="Bagian admin">
            {TABS.map((t) => {
              const Icon = t.icon;
              const active = tab === t.key;
              return (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setTab(t.key)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium border-b-2 transition-colors ${
                    active
                      ? "border-primary text-primary"
                      : "border-transparent text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {t.label}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
        {tab === "site" && <SiteContentCMSPanel />}
        {tab === "articles" && <BlogCMSPanel />}
        {tab === "partners" && <PartnerCMSPanel />}
        {tab === "products" && <ProductCMSPanel />}
      </main>
    </div>
  );
}
