"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { useSiteContent } from "@/components/site-content-provider";
import {
  Settings2,
  Search,
  Plus,
  Pencil,
  Trash2,
  X,
  PackageSearch,
  Lock,
  ImagePlus,
  Loader2,
  RefreshCw,
} from "lucide-react";

type Product = {
  id: string;
  name: string;
  category: string;
  image: string;
};

const AUTH_KEY = "anis-cms-authed";

/** Notify the homepage products section that data changed. */
function notifyProductsChanged() {
  window.dispatchEvent(new Event("products:changed"));
}

const COMPRESS_THRESHOLD = 400 * 1024; // skip tiny files
const MAX_DIMENSION = 1600; // px

/**
 * Resize + recompress large images in the browser before uploading.
 * Keeps DB rows small (cheap Turso reads) and far below the Vercel
 * serverless 4.5MB response limit. Falls back to the original file
 * whenever compression is not possible or does not help.
 */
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
        if (!ctx) {
          resolve(file);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        canvas.toBlob(
          (blob) => {
            if (!blob || blob.size >= file.size) {
              resolve(file); // compression did not help
              return;
            }
            const ext =
              blob.type === "image/png"
                ? "png"
                : blob.type === "image/webp"
                  ? "webp"
                  : "jpg";
            const base =
              file.name
                .replace(/\.[^.]+$/, "")
                .replace(/[^a-z0-9]+/gi, "-")
                .toLowerCase() || "gambar";
            resolve(
              new File([blob], `${base}.${ext}`, { type: blob.type })
            );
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

export function ProductCMS() {
  const { toast } = useToast();
  const { categories } = useSiteContent();
  const CATEGORY_LABEL: Record<string, string> = Object.fromEntries(
    categories.map((c) => [c.slug, c.label])
  );

  // Panel visibility
  const [panelOpen, setPanelOpen] = useState(false);
  const [gateOpen, setGateOpen] = useState(false);
  const [authed, setAuthed] = useState(false);
  const [passcode, setPasscode] = useState("");
  const [gateError, setGateError] = useState<string | null>(null);
  const [gateLoading, setGateLoading] = useState(false);

  // Data
  const [products, setProducts] = useState<Product[] | null>(null);
  const [listLoading, setListLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");

  // Form
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const [formName, setFormName] = useState("");
  const [formCategory, setFormCategory] = useState("");
  const [formImage, setFormImage] = useState("");
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Delete
  const [deleting, setDeleting] = useState<Product | null>(null);
  const [deletingBusy, setDeletingBusy] = useState(false);

  useEffect(() => {
    setAuthed(localStorage.getItem(AUTH_KEY) === "1");
  }, []);

  const fetchProducts = useCallback(async () => {
    setListLoading(true);
    try {
      const res = await fetch("/api/products", { cache: "no-store" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setProducts(data.products ?? []);
    } catch {
      setProducts([]);
      toast({
        title: "Gagal memuat produk",
        description: "Periksa koneksi lalu coba muat ulang.",
        variant: "destructive",
      });
    } finally {
      setListLoading(false);
    }
  }, [toast]);

  const openPanel = () => {
    if (authed) {
      setPanelOpen(true);
      fetchProducts();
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
      setPanelOpen(true);
      fetchProducts();
    } catch (err) {
      setGateError(err instanceof Error ? err.message : "Passcode salah.");
    } finally {
      setGateLoading(false);
    }
  };

  const openCreate = () => {
    setEditing(null);
    setFormName("");
    setFormCategory("");
    setFormImage("");
    setFormError(null);
    setFormOpen(true);
  };

  const openEdit = (p: Product) => {
    setEditing(p);
    setFormName(p.name);
    setFormCategory(p.category);
    setFormImage(p.image);
    setFormError(null);
    setFormOpen(true);
  };

  const handleUpload = async (rawFile: File) => {
    setUploading(true);
    setFormError(null);
    try {
      const file = await compressImage(rawFile);
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Gagal mengunggah gambar.");
      setFormImage(data.url);
      toast({ title: "Gambar berhasil diunggah." });
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Gagal mengunggah gambar.");
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (formName.trim().length < 2) {
      setFormError("Nama produk minimal 2 karakter.");
      return;
    }
    if (!formCategory) {
      setFormError("Pilih kategori produk terlebih dahulu.");
      return;
    }
    if (!formImage.trim()) {
      setFormError("Gambar produk wajib diisi.");
      return;
    }

    setSaving(true);
    try {
      const payload = {
        name: formName.trim(),
        category: formCategory,
        image: formImage.trim(),
      };
      const res = editing
        ? await fetch(`/api/products/${editing.id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          })
        : await fetch("/api/products", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Gagal menyimpan produk.");

      setFormOpen(false);
      toast({ title: editing ? "Produk berhasil diperbarui." : "Produk berhasil ditambahkan." });
      fetchProducts();
      notifyProductsChanged();
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Gagal menyimpan produk.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleting) return;
    setDeletingBusy(true);
    try {
      const res = await fetch(`/api/products/${deleting.id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Gagal menghapus produk.");
      toast({ title: "Produk berhasil dihapus." });
      setDeleting(null);
      fetchProducts();
      notifyProductsChanged();
    } catch (err) {
      toast({
        title: "Gagal menghapus produk",
        description: err instanceof Error ? err.message : undefined,
        variant: "destructive",
      });
    } finally {
      setDeletingBusy(false);
    }
  };

  const filtered = (products ?? []).filter((p) => {
    const matchCategory = categoryFilter === "all" || p.category === categoryFilter;
    const matchSearch = p.name.toLowerCase().includes(search.trim().toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <>
      {/* Floating admin button */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1, duration: 0.4 }}
        className="fixed bottom-5 right-5 z-40"
      >
        <Button
          onClick={openPanel}
          size="lg"
          className="rounded-full shadow-lg gap-2 pl-4 pr-5 h-12 bg-primary hover:bg-primary/90"
          aria-label="Buka CMS Kelola Produk"
        >
          <Settings2 className="h-5 w-5" />
          <span className="hidden sm:inline font-medium">Kelola Produk</span>
        </Button>
      </motion.div>

      {/* Passcode gate */}
      <Dialog open={gateOpen} onOpenChange={setGateOpen}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
              <Lock className="h-6 w-6 text-primary" />
            </div>
            <DialogTitle className="text-center mt-2">Masuk CMS Admin</DialogTitle>
            <DialogDescription className="text-center">
              Masukkan passcode untuk mengelola produk website.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleGateSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="passcode">Passcode</Label>
              <Input
                id="passcode"
                type="password"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="Masukkan passcode"
                autoFocus
              />
            </div>
            {gateError && (
              <p className="text-sm text-destructive">{gateError}</p>
            )}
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

      {/* Main CMS panel */}
      <Dialog open={panelOpen} onOpenChange={setPanelOpen}>
        <DialogContent
          className="sm:max-w-3xl lg:max-w-5xl p-0 gap-0 overflow-hidden"
          showCloseButton={false}
        >
          {/* Header */}
          <DialogHeader className="px-6 py-5 border-b bg-secondary/50">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                  <Settings2 className="h-5 w-5 text-primary" />
                </div>
                <div className="min-w-0">
                  <DialogTitle className="text-lg">Kelola Produk</DialogTitle>
                  <DialogDescription className="text-sm leading-snug">
                    Tambah, ubah, atau hapus produk yang tampil di website.
                  </DialogDescription>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={fetchProducts}
                  disabled={listLoading}
                  aria-label="Muat ulang daftar produk"
                >
                  <RefreshCw className={`h-4 w-4 ${listLoading ? "animate-spin" : ""}`} />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setPanelOpen(false)}
                  aria-label="Tutup panel"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </DialogHeader>

          {/* Toolbar */}
          <div className="flex flex-col sm:flex-row gap-3 px-6 py-4 border-b">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari nama produk..."
                className="pl-9"
                aria-label="Cari produk"
              />
            </div>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-full sm:w-56" aria-label="Filter kategori">
                <SelectValue placeholder="Semua kategori" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua kategori</SelectItem>
                {categories.map((c) => (
                  <SelectItem key={c.slug} value={c.slug}>
                    {c.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button onClick={openCreate} className="gap-2">
              <Plus className="h-4 w-4" />
              Tambah Produk
            </Button>
          </div>

          {/* Product list */}
          <div className="max-h-[55vh] overflow-y-auto scrollbar-thin">
            <div className="px-6 py-4">
              {listLoading ? (
                <div className="space-y-3">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <Skeleton key={i} className="h-16 w-full rounded-xl" />
                  ))}
                </div>
              ) : filtered.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 px-4 text-center text-muted-foreground">
                  <PackageSearch className="h-10 w-10 mb-3 opacity-50" />
                  <p className="text-sm font-medium">Tidak ada produk ditemukan.</p>
                  <p className="text-xs mt-1">
                    Ubah filter/pencarian atau tambahkan produk baru.
                  </p>
                </div>
              ) : (
                <ul className="space-y-2.5">
                  <AnimatePresence initial={false}>
                    {filtered.map((p) => (
                      <motion.li
                        key={p.id}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.97 }}
                        transition={{ duration: 0.18 }}
                        className="flex items-center gap-3 sm:gap-4 rounded-xl border bg-card p-3 hover:shadow-sm transition-shadow"
                      >
                        <div className="relative h-12 w-12 sm:h-14 sm:w-14 shrink-0 overflow-hidden rounded-lg border bg-muted">
                          <Image
                            src={p.image}
                            alt={p.name}
                            fill
                            sizes="56px"
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-medium leading-snug truncate">
                            {p.name}
                          </p>
                          <Badge variant="secondary" className="mt-1 text-[11px]">
                            {CATEGORY_LABEL[p.category] ?? p.category}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-9 w-9"
                            onClick={() => openEdit(p)}
                            aria-label={`Edit ${p.name}`}
                          >
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-9 w-9 text-destructive hover:bg-destructive/10 hover:text-destructive"
                            onClick={() => setDeleting(p)}
                            aria-label={`Hapus ${p.name}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>
          </div>

          {/* Footer */}
          <div className="px-6 py-3 border-t bg-secondary/50 flex items-center justify-between">
            <p className="text-xs text-muted-foreground">
              {products ? `${products.length} produk total` : "Memuat..."}
            </p>
            <p className="text-xs text-muted-foreground">
              Perubahan langsung tampil di website.
            </p>
          </div>
        </DialogContent>
      </Dialog>

      {/* Add / Edit form */}
      <Dialog open={formOpen} onOpenChange={setFormOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{editing ? "Edit Produk" : "Tambah Produk Baru"}</DialogTitle>
            <DialogDescription>
              {editing
                ? "Perbarui informasi produk di bawah ini."
                : "Isi detail produk yang akan tampil di website."}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSave} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="product-name">Nama Produk</Label>
              <Input
                id="product-name"
                value={formName}
                onChange={(e) => setFormName(e.target.value)}
                placeholder="cth: Organic Coconut Flour"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="product-category">Kategori</Label>
              <Select value={formCategory} onValueChange={setFormCategory}>
                <SelectTrigger id="product-category" aria-label="Kategori produk">
                  <SelectValue placeholder="Pilih kategori" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((c) => (
                    <SelectItem key={c.slug} value={c.slug}>
                      {c.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Gambar Produk</Label>
              <div className="flex items-start gap-4">
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg border bg-muted">
                  {formImage ? (
                    <Image
                      src={formImage}
                      alt="Preview gambar produk"
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-muted-foreground">
                      <ImagePlus className="h-6 w-6 opacity-50" />
                    </div>
                  )}
                  {uploading && (
                    <div className="absolute inset-0 flex items-center justify-center bg-background/80">
                      <Loader2 className="h-5 w-5 animate-spin" />
                    </div>
                  )}
                </div>
                <div className="flex-1 space-y-2">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/gif"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) handleUpload(f);
                      e.target.value = "";
                    }}
                  />
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full gap-2"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={uploading}
                  >
                    {uploading ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <ImagePlus className="h-4 w-4" />
                    )}
                    Unggah Gambar
                  </Button>
                  <Input
                    value={formImage}
                    onChange={(e) => setFormImage(e.target.value)}
                    placeholder="atau tempel URL gambar..."
                    className="text-xs"
                    aria-label="URL gambar produk"
                  />
                </div>
              </div>
              <p className="text-xs text-muted-foreground">
                JPG, PNG, WebP, atau GIF. Maksimal 4MB — gambar besar otomatis dikompres.
              </p>
            </div>
            {formError && (
              <p className="text-sm text-destructive">{formError}</p>
            )}
            <Separator />
            <div className="flex justify-end gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setFormOpen(false)}
                disabled={saving}
              >
                Batal
              </Button>
              <Button type="submit" disabled={saving || uploading}>
                {saving && <Loader2 className="h-4 w-4 animate-spin" />}
                {editing ? "Simpan Perubahan" : "Tambah Produk"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete confirmation */}
      <AlertDialog open={!!deleting} onOpenChange={(open) => !open && setDeleting(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Hapus produk ini?</AlertDialogTitle>
            <AlertDialogDescription>
              Produk <span className="font-semibold text-foreground">{deleting?.name}</span> akan
              dihapus permanen dari website dan tidak bisa dikembalikan.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={deletingBusy}>Batal</AlertDialogCancel>
            <AlertDialogAction
              onClick={(e) => {
                e.preventDefault();
                handleDelete();
              }}
              disabled={deletingBusy}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {deletingBusy && <Loader2 className="h-4 w-4 animate-spin" />}
              Hapus
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
