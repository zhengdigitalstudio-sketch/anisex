"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import {
  useSiteContent,
  useSiteContentRefresh,
} from "@/components/site-content-provider";
import type { PartnerItem, SiteContent } from "@/lib/site-data";
import {
  Handshake,
  Loader2,
  Save,
  Plus,
  Trash2,
  ChevronUp,
  ChevronDown,
  ImagePlus,
  RefreshCw,
} from "lucide-react";

// --- Image compression + upload (same flow as the site-content editor) ------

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

function PartnerImageField({
  label,
  value,
  onChange,
  square = false,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  square?: boolean;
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
      <Label className="text-xs text-muted-foreground">{label}</Label>
      <div className="flex items-center gap-3">
        <div
          className={`relative shrink-0 overflow-hidden rounded-md border bg-muted ${
            square ? "h-14 w-14" : "h-14 w-20"
          }`}
        >
          {value ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={value}
              alt=""
              className={`h-full w-full ${square ? "object-contain p-1" : "object-cover"}`}
            />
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
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="h-8 gap-1 text-xs"
              onClick={() => fileRef.current?.click()}
              disabled={uploading}
            >
              {uploading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <ImagePlus className="h-3.5 w-3.5" />}
              Unggah
            </Button>
          </div>
          <Input
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="URL atau /images/..."
            className="h-8 text-xs"
          />
        </div>
      </div>
    </div>
  );
}

// --- Partner card editor -----------------------------------------------------

function PartnerCardEditor({
  partner,
  onChange,
  onRemove,
  onMove,
}: {
  partner: PartnerItem;
  onChange: (v: PartnerItem) => void;
  onRemove: () => void;
  onMove: (dir: -1 | 1) => void;
}) {
  return (
    <div className="space-y-3 rounded-md border border-border bg-card p-3">
      <div className="flex items-start justify-between gap-2">
        <p className="text-xs font-semibold uppercase tracking-wide text-foreground/80 pt-1.5">
          Mitra
        </p>
        <div className="flex items-center gap-1">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="h-7 w-7"
            onClick={() => onMove(-1)}
            aria-label="Naikkan mitra"
          >
            <ChevronUp className="h-3.5 w-3.5" />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="h-7 w-7"
            onClick={() => onMove(1)}
            aria-label="Turunkan mitra"
          >
            <ChevronDown className="h-3.5 w-3.5" />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="h-7 w-7 text-destructive hover:bg-destructive/10"
            onClick={onRemove}
            aria-label="Hapus mitra"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>

      <div className="space-y-1">
        <Label className="text-xs text-muted-foreground">Nama Mitra</Label>
        <Input
          value={partner.name}
          onChange={(e) => onChange({ ...partner, name: e.target.value })}
          placeholder="Nama perusahaan / mitra"
          className="h-9 text-sm"
        />
      </div>

      <PartnerImageField
        label="Logo Mitra"
        value={partner.logo}
        square
        onChange={(v) => onChange({ ...partner, logo: v })}
      />

      <PartnerImageField
        label="Foto Mitra"
        value={partner.photo}
        onChange={(v) => onChange({ ...partner, photo: v })}
      />

      <div className="space-y-1">
        <Label className="text-xs text-muted-foreground">
          Website (opsional)
        </Label>
        <Input
          value={partner.website}
          onChange={(e) => onChange({ ...partner, website: e.target.value })}
          placeholder="https://mitra.co.id"
          className="h-9 text-sm"
        />
      </div>
    </div>
  );
}

// --- Main panel (embedded in /admin as the "Partnership" tab) ----------------

export function PartnerCMSPanel() {
  const content = useSiteContent();
  const refresh = useSiteContentRefresh();
  const { toast } = useToast();

  const [draft, setDraft] = useState<SiteContent["partners"] | null>(null);
  const [saving, setSaving] = useState(false);

  // Initialise the draft once from the server-loaded content; unsaved edits
  // are kept afterwards (same behaviour as the site-content editor).
  useEffect(() => {
    setDraft((d) => d ?? structuredClone(content.partners));
  }, [content]);

  const setField = (key: "eyebrow" | "title" | "subtitle", value: string) => {
    setDraft((d) => (d ? { ...d, [key]: value } : d));
  };

  const updateItem = (i: number, v: PartnerItem) => {
    setDraft((d) => {
      if (!d) return d;
      const next = d.items.slice();
      next[i] = v;
      return { ...d, items: next };
    });
  };

  const removeItem = (i: number) => {
    setDraft((d) => (d ? { ...d, items: d.items.filter((_, idx) => idx !== i) } : d));
  };

  const moveItem = (i: number, dir: -1 | 1) => {
    setDraft((d) => {
      if (!d) return d;
      const j = i + dir;
      if (j < 0 || j >= d.items.length) return d;
      const next = d.items.slice();
      [next[i], next[j]] = [next[j], next[i]];
      return { ...d, items: next };
    });
  };

  const addItem = () => {
    setDraft((d) =>
      d
        ? { ...d, items: [...d.items, { name: "", logo: "", photo: "", website: "" }] }
        : d
    );
  };

  const handleSave = async () => {
    if (!draft) return;

    // Drop partners that are still completely blank (no name, logo or photo)
    // so an accidental "Tambah" click never publishes an empty card.
    const items = draft.items.filter(
      (p) => p.name.trim() || p.logo.trim() || p.photo.trim()
    );
    const payload: SiteContent = { ...content, partners: { ...draft, items } };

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
      toast({ title: "Data partnership berhasil disimpan." });
    } catch (err) {
      toast({
        title: "Gagal menyimpan partnership",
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
              <Handshake className="h-5 w-5 text-primary" />
            </div>
            <div className="min-w-0">
              <h2 className="text-lg font-medium">Kelola Partnership</h2>
              <p className="text-sm leading-snug text-muted-foreground">
                Edit nama mitra, unggah foto & logo, urutkan, tambah atau hapus mitra.
              </p>
            </div>
          </div>
          <Button
            variant="outline"
            size="icon"
            onClick={() => setDraft(structuredClone(content.partners))}
            aria-label="Muat ulang dari server"
            title="Muat ulang dari server"
          >
            <RefreshCw className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Editor body */}
      <div className="overflow-y-auto scrollbar-thin px-6 py-5 max-h-[60vh] space-y-5">
        {!draft ? (
          <p className="text-sm text-muted-foreground">Memuat...</p>
        ) : (
          <>
            <div className="space-y-3 rounded-md border border-border/60 p-3 bg-secondary/30">
              <div className="space-y-1">
                <Label className="text-xs text-muted-foreground">Eyebrow</Label>
                <Input
                  value={draft.eyebrow}
                  onChange={(e) => setField("eyebrow", e.target.value)}
                  className="h-9 text-sm"
                />
              </div>
              <div className="space-y-1">
                <Label className="text-xs text-muted-foreground">Judul</Label>
                <Input
                  value={draft.title}
                  onChange={(e) => setField("title", e.target.value)}
                  className="h-9 text-sm"
                />
              </div>
              <div className="space-y-1">
                <Label className="text-xs text-muted-foreground">Sub Judul</Label>
                <Input
                  value={draft.subtitle}
                  onChange={(e) => setField("subtitle", e.target.value)}
                  className="h-9 text-sm"
                />
              </div>
            </div>

            <div className="flex items-center justify-between gap-3">
              <p className="text-xs text-muted-foreground">
                Section hanya tampil di website jika ada minimal satu mitra.
              </p>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="h-8 gap-1 text-xs shrink-0"
                onClick={addItem}
              >
                <Plus className="h-4 w-4" /> Tambah Mitra
              </Button>
            </div>

            <div className="space-y-3">
              {draft.items.map((partner, i) => (
                <PartnerCardEditor
                  key={i}
                  partner={partner}
                  onChange={(v) => updateItem(i, v)}
                  onRemove={() => removeItem(i)}
                  onMove={(dir) => moveItem(i, dir)}
                />
              ))}
              {draft.items.length === 0 && (
                <p className="text-xs text-muted-foreground italic px-1">
                  Belum ada mitra. Klik &ldquo;Tambah Mitra&rdquo; untuk menambahkan.
                </p>
              )}
            </div>
          </>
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
