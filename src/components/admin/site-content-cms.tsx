"use client";

import { useCallback, useEffect, useRef, useState } from "react";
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
import { slugify } from "@/lib/slug";
import { PartnersEditor } from "@/components/admin/partner-cms";
import {
  LayoutDashboard,
  Loader2,
  Save,
  Plus,
  Trash2,
  ChevronUp,
  ChevronDown,
  ImagePlus,
  RefreshCw,
} from "lucide-react";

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
  { key: "partners", label: "Partnership" },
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

// --- Category editor with add/delete ----------------------------------------
// Slug is locked for categories that already exist in the saved content (to
// protect product assignments). Newly added categories get an editable slug.
// Deleting a category here only edits the draft; the server reassigns any
// products of a removed category to the first remaining one on save.

function CategoriesEditor({
  categories,
  savedSlugs,
  onChange,
}: {
  categories: SiteContent["categories"];
  savedSlugs: Set<string>;
  onChange: (v: SiteContent["categories"]) => void;
}) {
  const update = (i: number, patch: Partial<(typeof categories)[number]>) => {
    const next = categories.slice();
    next[i] = { ...next[i], ...patch };
    onChange(next);
  };
  const remove = (i: number) => onChange(categories.filter((_, idx) => idx !== i));
  const add = () => {
    const existing = new Set(categories.map((c) => c.slug));
    let base = "kategori-baru";
    let slug = base;
    let n = 1;
    while (existing.has(slug)) slug = `${base}-${n++}`;
    onChange([
      ...categories,
      { slug, label: "Kategori Baru", description: "", image: "" },
    ]);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs text-muted-foreground">
          Slug kategori yang sudah tersimpan dikunci (dipakai untuk mengaitkan produk). Kategori baru bisa diatur slug-nya. Menghapus kategori akan memindahkan produknya ke kategori pertama yang tersisa.
        </p>
        <Button type="button" variant="outline" size="sm" className="h-8 gap-1 text-xs shrink-0" onClick={add}>
          <Plus className="h-4 w-4" /> Tambah Kategori
        </Button>
      </div>
      {categories.map((cat, i) => {
        const locked = savedSlugs.has(cat.slug);
        return (
          <div key={i} className="space-y-2 rounded-md border border-border bg-card p-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0 flex-wrap">
                {locked ? (
                  <>
                    <Badge2>{cat.slug}</Badge2>
                    <span className="text-xs text-muted-foreground">(slug — terkunci)</span>
                  </>
                ) : (
                  <>
                    <span className="text-xs text-muted-foreground shrink-0">slug:</span>
                    <Input
                      value={cat.slug}
                      onChange={(e) => update(i, { slug: slugify(e.target.value) || "kategori" })}
                      className="h-7 text-xs font-mono w-44"
                      aria-label="Slug kategori baru"
                    />
                    <span className="text-[11px] text-muted-foreground">(baru — bisa diubah)</span>
                  </>
                )}
              </div>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="h-7 w-7 text-destructive hover:bg-destructive/10 shrink-0"
                onClick={() => remove(i)}
                aria-label="Hapus kategori"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </Button>
            </div>
            <Field label="Label" value={cat.label} onChange={(v) => update(i, { label: String(v) })} />
            <Field label="Description" value={cat.description} onChange={(v) => update(i, { description: String(v) })} />
            <Field label="Image" value={cat.image} onChange={(v) => update(i, { image: String(v) })} />
          </div>
        );
      })}
      {categories.length === 0 && (
        <p className="text-xs text-muted-foreground italic px-1">
          Tidak ada kategori. Klik &ldquo;Tambah Kategori&rdquo; untuk membuat satu.
        </p>
      )}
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

// --- Main panel (embedded in /admin) ----------------------------------------

export function SiteContentCMSPanel() {
  const content = useSiteContent();
  const refresh = useSiteContentRefresh();
  const { toast } = useToast();

  const [draft, setDraft] = useState<SiteContent | null>(null);
  const [activeTab, setActiveTab] = useState<keyof SiteContent>("brand");
  const [saving, setSaving] = useState(false);

  // Initialise the draft once from the server-loaded content. We do NOT
  // overwrite the draft on later content changes (e.g. after a save+refresh)
  // so unsaved edits are preserved; "Muat ulang" re-syncs explicitly.
  useEffect(() => {
    setDraft((d) => d ?? structuredClone(content));
  }, [content]);

  const savedSlugs = new Set(content.categories.map((c) => c.slug));

  const setSlice = useCallback((key: keyof SiteContent, value: unknown) => {
    setDraft((d) => (d ? ({ ...d, [key]: value } as SiteContent) : d));
  }, []);

  const handleSave = async () => {
    if (!draft) return;

    // Validate category slugs (unique + non-empty + url-safe). Slugify again
    // defensively in case a new slug was typed outside the normaliser.
    const cats = draft.categories.map((c) => ({
      ...c,
      slug: slugify(c.slug) || c.slug,
    }));
    const slugs = cats.map((c) => c.slug);
    const hasDupes = slugs.length !== new Set(slugs).size;
    const hasInvalid = slugs.some((s) => !s || !/^[a-z0-9][a-z0-9-]*$/.test(s));
    if (hasDupes || hasInvalid) {
      toast({
        title: "Slug kategori tidak valid",
        description:
          "Pastikan setiap kategori punya slug unik (huruf kecil, angka, dan tanda hubung saja).",
        variant: "destructive",
      });
      return;
    }
    const payload: SiteContent = { ...draft, categories: cats };

    setSaving(true);
    try {
      const res = await fetch("/api/site-content", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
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
    <div className="rounded-lg border bg-card overflow-hidden">
      {/* Header */}
      <div className="px-6 py-5 border-b bg-secondary/50">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10">
              <LayoutDashboard className="h-5 w-5 text-primary" />
            </div>
            <div className="min-w-0">
              <h2 className="text-lg font-medium">Kelola Konten Situs</h2>
              <p className="text-sm leading-snug text-muted-foreground">
                Edit teks, judul, logo, gambar, kategori, dan mitra di seluruh halaman.
              </p>
            </div>
          </div>
          <Button
            variant="outline"
            size="icon"
            onClick={() => setDraft(structuredClone(content))}
            aria-label="Muat ulang dari server"
            title="Muat ulang dari server"
          >
            <RefreshCw className="h-4 w-4" />
          </Button>
        </div>
      </div>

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
      <div className="overflow-y-auto scrollbar-thin px-6 py-5 max-h-[60vh]">
        {draft && activeTab === "partners" ? (
          <PartnersEditor
            partners={draft.partners}
            onChange={(v) => setSlice("partners", v)}
          />
        ) : draft && activeTab === "categories" ? (
          <CategoriesEditor
            categories={draft.categories}
            savedSlugs={savedSlugs}
            onChange={(v) => setSlice("categories", v)}
          />
        ) : draft ? (
          <Field
            label=""
            value={draft[activeTab] as unknown as Json}
            onChange={(v) => setSlice(activeTab, v)}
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
    </div>
  );
}
