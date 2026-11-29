"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import {
  useSiteContent,
  useSiteContentRefresh,
} from "@/components/site-content-provider";
import type { SiteContent } from "@/lib/site-data";
import {
  LayoutDashboard,
  Lock,
  Loader2,
  X,
  Save,
  Plus,
  Trash2,
  ChevronUp,
  ChevronDown,
  ImagePlus,
  RefreshCw,
} from "lucide-react";

const AUTH_KEY = "anis-cms-authed";

const TABS: { key: keyof SiteContent; label: string }[] = [
  { key: "brand", label: "Brand & Logo" },
  { key: "navbar", label: "Navbar" },
  { key: "hero", label: "Hero" },
  { key: "about", label: "About" },
  { key: "marquee", label: "Marquee" },
  { key: "products", label: "Products (heading)" },
  { key: "process", label: "Process" },
  { key: "services", label: "Services" },
  { key: "whyUs", label: "Why Us" },
  { key: "gallery", label: "Gallery" },
  { key: "team", label: "Team" },
  { key: "contact", label: "Contact" },
  { key: "footer", label: "Footer" },
  { key: "categories", label: "Categories" },
];

function humanize(key: string): string {
  return key
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/[_-]+/g, " ")
    .trim()
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function isImagePath(s: string): boolean {
  return /^(\/images\/|\/api\/images\/)/.test(s) || /\.(png|jpe?g|webp|gif|svg|avif)$/i.test(s);
}

const COMPRESS_THRESHOLD = 400 * 1024;
const MAX_DIMENSION = 1600;

function compressImage(file: File): Promise<File> {
  return new Promise((resolve) => {
    if (file.type === "image/gif" || file.size <= COMPRESS_THRESHOLD) {
      resolve(file);
      return;
    }
    const url = URL.createObjectURL(file);
    const img = document.createElement("img");
    img.onload = () => {
      URL.revokeObjectURL(url);
      try {
        let { width, height } = img;
        if (Math.max(width, height) > MAX_DIMENSION) {
          const scale = MAX_DIMENSION / Math.max(width, height);
          width = Math.round(width * scale);
          height = Math.round(height * scale);
        }
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) return resolve(file);
        ctx.drawImage(img, 0, 0, width, height);
        canvas.toBlob(
          (blob) => {
            if (!blob || blob.size >= file.size) return resolve(file);
            const ext = blob.type === "image/png" ? "png" : blob.type === "image/webp" ? "webp" : "jpg";
            const base = file.name.replace(/\.[^.]+$/, "").replace(/[^a-z0-9]+/gi, "-").toLowerCase() || "gambar";
            resolve(new File([blob], `${base}.${ext}`, { type: blob.type }));
          },
          "image/webp",
          0.82
        );
      } catch {
        resolve(file);
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      resolve(file);
    };
    img.src = url;
  });
}

// --- Recursive schema-driven field editor ----------------------------------

type Json = string | number | boolean | null | Json[] | { [key: string]: Json };

function Field({
  label,
  value,
  onChange,
}: {
  label: string;
  value: Json;
  onChange: (v: Json) => void;
}) {
  if (typeof value === "number") {
    return (
      <div className="space-y-1">
        {label && <Label className="text-xs text-muted-foreground">{label}</Label>}
        <Input
          type="number"
          value={Number.isFinite(value) ? value : 0}
          onChange={(e) => onChange(Number(e.target.value))}
          className="h-9"
        />
      </div>
    );
  }

  if (typeof value === "boolean") {
    return (
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={value}
          onChange={(e) => onChange(e.target.checked)}
          id={`f-${label}`}
        />
        {label && <Label htmlFor={`f-${label}`} className="text-xs">{label}</Label>}
      </div>
    );
  }

  if (typeof value === "string") {
    if (isImagePath(value) || (label.toLowerCase().includes("image") && !value)) {
      return <ImageField label={label} value={value} onChange={onChange} />;
    }
    const long = value.length > 80 || value.includes("\n");
    return (
      <div className="space-y-1">
        {label && <Label className="text-xs text-muted-foreground">{label}</Label>}
        {long ? (
          <Textarea
            value={value}
            onChange={(e) => onChange(e.target.value)}
            rows={3}
            className="text-sm"
          />
        ) : (
          <Input value={value} onChange={(e) => onChange(e.target.value)} className="h-9 text-sm" />
        )}
      </div>
    );
  }

  if (Array.isArray(value)) {
    return <ArrayField label={label} value={value} onChange={onChange} />;
  }

  if (value && typeof value === "object") {
    return <ObjectField label={label} value={value} onChange={onChange} />;
  }

  return null;
}

function ObjectField({
  label,
  value,
  onChange,
}: {
  label?: string;
  value: { [key: string]: Json };
  onChange: (v: { [key: string]: Json }) => void;
}) {
  const keys = Object.keys(value);
  return (
    <div className="space-y-3">
      {label && (
        <p className="text-xs font-semibold uppercase tracking-wide text-foreground/80">{label}</p>
      )}
      <div className="space-y-3 rounded-md border border-border/60 p-3 bg-secondary/30">
        {keys.map((k) => (
          <Field
            key={k}
            label={humanize(k)}
            value={value[k]}
            onChange={(v) => onChange({ ...value, [k]: v })}
          />
        ))}
      </div>
    </div>
  );
}

function ArrayField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: Json[];
  onChange: (v: Json[]) => void;
}) {
  const isObjects = value.length > 0 && typeof value[0] === "object" && !Array.isArray(value[0]);

  const update = (i: number, v: Json) => {
    const next = value.slice();
    next[i] = v;
    onChange(next);
  };
  const remove = (i: number) => onChange(value.filter((_, idx) => idx !== i));
  const move = (i: number, dir: -1 | 1) => {
    const j = i + dir;
    if (j < 0 || j >= value.length) return;
    const next = value.slice();
    [next[i], next[j]] = [next[j], next[i]];
    onChange(next);
  };
  const add = () => {
    const template = value.length > 0 ? structuredClone(value[value.length - 1]) : isObjects ? {} : "";
    onChange([...value, template]);
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold uppercase tracking-wide text-foreground/80">{label}</p>
        <Button type="button" variant="outline" size="sm" className="h-7 gap-1 text-xs" onClick={add}>
          <Plus className="h-3.5 w-3.5" /> Tambah
        </Button>
      </div>
      <div className="space-y-2">
        {value.map((item, i) => (
          <div key={i} className="rounded-md border border-border bg-card p-2.5">
            <div className="flex items-start gap-2">
              <div className="flex-1 min-w-0">
                <Field
                  label={isObjects ? "" : `${label} ${i + 1}`}
                  value={item}
                  onChange={(v) => update(i, v)}
                />
              </div>
              <div className="flex flex-col gap-1 pt-1">
                <Button type="button" variant="ghost" size="icon" className="h-6 w-6" onClick={() => move(i, -1)} aria-label="Naik">
                  <ChevronUp className="h-3.5 w-3.5" />
                </Button>
                <Button type="button" variant="ghost" size="icon" className="h-6 w-6" onClick={() => move(i, 1)} aria-label="Turun">
                  <ChevronDown className="h-3.5 w-3.5" />
                </Button>
              </div>
              <Button type="button" variant="ghost" size="icon" className="h-6 w-6 text-destructive hover:bg-destructive/10" onClick={() => remove(i)} aria-label="Hapus item">
                <Trash2 className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>
        ))}
        {value.length === 0 && (
          <p className="text-xs text-muted-foreground italic px-1">Belum ada item. Klik &ldquo;Tambah&rdquo;.</p>
        )}
      </div>
    </div>
  );
}

function ImageField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  const { toast } = useToast();
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const upload = async (raw: File) => {
    setUploading(true);
    try {
      const file = await compressImage(raw);
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Gagal mengunggah.");
      onChange(data.url);
      toast({ title: "Gambar berhasil diunggah." });
    } catch (e) {
      toast({
        title: "Gagal mengunggah gambar",
        description: e instanceof Error ? e.message : undefined,
        variant: "destructive",
      });
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-1">
      {label && <Label className="text-xs text-muted-foreground">{label}</Label>}
      <div className="flex items-center gap-3">
        <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-md border bg-muted">
          {value ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={value} alt="" className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full items-center justify-center text-muted-foreground">
              <ImagePlus className="h-4 w-4 opacity-50" />
            </div>
          )}
          {uploading && (
            <div className="absolute inset-0 flex items-center justify-center bg-background/80">
              <Loader2 className="h-4 w-4 animate-spin" />
            </div>
          )}
        </div>
        <div className="flex-1 space-y-1.5">
          <input
            ref={fileRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) upload(f);
              e.target.value = "";
            }}
          />
          <div className="flex gap-1.5">
            <Button type="button" variant="outline" size="sm" className="h-8 gap-1 text-xs" onClick={() => fileRef.current?.click()} disabled={uploading}>
              {uploading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <ImagePlus className="h-3.5 w-3.5" />}
              Unggah
            </Button>
          </div>
          <Input value={value} onChange={(e) => onChange(e.target.value)} placeholder="URL atau /images/..." className="h-8 text-xs" />
        </div>
      </div>
    </div>
  );
}

// --- Dedicated category editor (slug read-only to protect product data) ----

function CategoriesEditor({
  categories,
  onChange,
}: {
  categories: SiteContent["categories"];
  onChange: (v: SiteContent["categories"]) => void;
}) {
  const update = (i: number, patch: Partial<(typeof categories)[number]>) => {
    const next = categories.slice();
    next[i] = { ...next[i], ...patch };
    onChange(next);
  };
  return (
    <div className="space-y-3">
      <p className="text-xs text-muted-foreground">
        Slug kategori dikunci (dipakai untuk mengaitkan produk). Anda bisa mengubah nama, deskripsi, dan gambar.
      </p>
      {categories.map((cat, i) => (
        <div key={cat.slug} className="space-y-2 rounded-md border border-border bg-card p-3">
          <div className="flex items-center gap-2">
            <Badge2 className="text-[11px]">{cat.slug}</Badge2>
            <span className="text-xs text-muted-foreground">(slug — terkunci)</span>
          </div>
          <Field label="Label" value={cat.label} onChange={(v) => update(i, { label: String(v) })} />
          <Field label="Description" value={cat.description} onChange={(v) => update(i, { description: String(v) })} />
          <Field label="Image" value={cat.image} onChange={(v) => update(i, { image: String(v) })} />
        </div>
      ))}
    </div>
  );
}

// tiny local badge to avoid extra import name clashes
function Badge2({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`inline-flex items-center rounded-md bg-secondary px-1.5 py-0.5 font-mono ${className}`}>
      {children}
    </span>
  );
}

// --- Main CMS component ------------------------------------------------------

export function SiteContentCMS() {
  const content = useSiteContent();
  const refresh = useSiteContentRefresh();
  const { toast } = useToast();

  const [panelOpen, setPanelOpen] = useState(false);
  const [gateOpen, setGateOpen] = useState(false);
  const [authed, setAuthed] = useState(false);
  const [passcode, setPasscode] = useState("");
  const [gateError, setGateError] = useState<string | null>(null);
  const [gateLoading, setGateLoading] = useState(false);

  const [draft, setDraft] = useState<SiteContent | null>(null);
  const [activeTab, setActiveTab] = useState<keyof SiteContent>("brand");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setAuthed(localStorage.getItem(AUTH_KEY) === "1");
  }, []);

  const openPanel = () => {
    if (authed) {
      setDraft(structuredClone(content));
      setPanelOpen(true);
    } else {
      setGateOpen(true);
    }
  };

  const handleGateSubmit = async (e: React.FormEvent) => {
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
      setGateOpen(false);
      setPasscode("");
      setDraft(structuredClone(content));
      setPanelOpen(true);
    } catch (err) {
      setGateError(err instanceof Error ? err.message : "Passcode salah.");
    } finally {
      setGateLoading(false);
    }
  };

  const setSlice = useCallback((key: keyof SiteContent, value: unknown) => {
    setDraft((d) => (d ? ({ ...d, [key]: value } as SiteContent) : d));
  }, []);

  const handleSave = async () => {
    if (!draft) return;
    setSaving(true);
    try {
      const res = await fetch("/api/site-content", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(draft),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Gagal menyimpan.");
      await refresh();
      toast({ title: "Konten situs berhasil disimpan." });
    } catch (err) {
      toast({
        title: "Gagal menyimpan konten",
        description: err instanceof Error ? err.message : undefined,
        variant: "destructive",
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      {/* Floating admin button (stacked above the article CMS button) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.3, duration: 0.4 }}
        className="fixed bottom-[10.5rem] right-5 z-40"
      >
        <Button
          onClick={openPanel}
          size="lg"
          className="rounded-full shadow-lg gap-2 pl-4 pr-5 h-12 bg-primary hover:bg-primary/90"
          aria-label="Buka CMS Kelola Situs"
        >
          <LayoutDashboard className="h-5 w-5" />
          <span className="hidden sm:inline font-medium">Kelola Situs</span>
        </Button>
      </motion.div>

      {/* Passcode gate */}
      <Dialog open={gateOpen} onOpenChange={setGateOpen}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
              <Lock className="h-6 w-6 text-primary" />
            </div>
            <DialogTitle className="text-center mt-2">Masuk CMS Situs</DialogTitle>
            <DialogDescription className="text-center">
              Masukkan passcode untuk mengelola seluruh konten website.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleGateSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="site-passcode">Passcode</Label>
              <Input
                id="site-passcode"
                type="password"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="Masukkan passcode"
                autoFocus
              />
            </div>
            {gateError && <p className="text-sm text-destructive">{gateError}</p>}
            <Button type="submit" className="w-full" disabled={gateLoading}>
              {gateLoading && <Loader2 className="h-4 w-4 animate-spin" />}
              Masuk
            </Button>
            <p className="text-xs text-center text-muted-foreground">
              Passcode demo: <code className="font-mono font-semibold">admin123</code>
            </p>
          </form>
        </DialogContent>
      </Dialog>

      {/* Main editor panel */}
      <Dialog open={panelOpen} onOpenChange={setPanelOpen}>
        <DialogContent className="sm:max-w-3xl lg:max-w-5xl p-0 gap-0 overflow-hidden max-h-[92vh]" showCloseButton={false}>
          <DialogHeader className="px-6 py-5 border-b bg-secondary/50">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                  <LayoutDashboard className="h-5 w-5 text-primary" />
                </div>
                <div className="min-w-0">
                  <DialogTitle className="text-lg">Kelola Konten Situs</DialogTitle>
                  <DialogDescription className="text-sm leading-snug">
                    Edit teks, judul, logo, gambar, dan kategori di seluruh halaman.
                  </DialogDescription>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setDraft(structuredClone(content))}
                  aria-label="Muat ulang dari server"
                  title="Muat ulang dari server"
                >
                  <RefreshCw className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" onClick={() => setPanelOpen(false)} aria-label="Tutup panel">
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </DialogHeader>

          {/* Tabs */}
          <div className="border-b">
            <div className="flex gap-1 overflow-x-auto scrollbar-thin px-3 py-2">
              {TABS.map((t) => (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setActiveTab(t.key)}
                  className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                    activeTab === t.key
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {/* Editor body */}
          <div className="overflow-y-auto scrollbar-thin px-6 py-5" style={{ maxHeight: "52vh" }}>
            {draft && activeTab !== "categories" ? (
              <Field
                label=""
                value={draft[activeTab] as unknown as Json}
                onChange={(v) => setSlice(activeTab, v)}
              />
            ) : draft && activeTab === "categories" ? (
              <CategoriesEditor
                categories={draft.categories}
                onChange={(v) => setSlice("categories", v)}
              />
            ) : (
              <p className="text-sm text-muted-foreground">Memuat...</p>
            )}
          </div>

          {/* Footer */}
          <div className="border-t bg-secondary/50 px-6 py-3 flex items-center justify-between gap-2">
            <p className="text-xs text-muted-foreground">
              Perubahan langsung tampil di website setelah disimpan.
            </p>
            <Button onClick={handleSave} disabled={saving || !draft} className="gap-2">
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
              Simpan Perubahan
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
