"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MDXEditor,
  type MDXEditorMethods,
  headingsPlugin,
  listsPlugin,
  quotePlugin,
  thematicBreakPlugin,
  linkPlugin,
  linkDialogPlugin,
  imagePlugin,
  toolbarPlugin,
  UndoRedo,
  BlockTypeSelect,
  BoldItalicUnderlineToggles,
  ListsToggle,
  CreateLink,
  InsertImage,
  InsertThematicBreak,
  Separator as ToolbarSeparator,
} from "@mdxeditor/editor";
import "@mdxeditor/editor/style.css";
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
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { slugify } from "@/lib/slug";
import {
  Newspaper,
  Plus,
  Pencil,
  Trash2,
  X,
  Search,
  ExternalLink,
  Lock,
  ImagePlus,
  Loader2,
  RefreshCw,
} from "lucide-react";

type Post = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  image: string;
  category: string;
  publishedAt: string;
};

// Same auth flag as ProductCMS, so logging in once unlocks both panels.
const AUTH_KEY = "anis-cms-authed";

const BLOG_CATEGORY_SUGGESTIONS = [
  "Coconut Products",
  "Spices",
  "Fruits",
  "Charcoal Briquettes",
  "Oil",
  "Artikel",
  "Company News",
];

/** Notify the homepage blog section that data changed so it refetches. */
function notifyBlogChanged() {
  window.dispatchEvent(new Event("blog:changed"));
}

function formatDate(iso: string) {
  try {
    return new Date(iso).toLocaleDateString("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  } catch {
    return iso;
  }
}

// Convert a Date/ISO to the yyyy-mm-dd value a <input type="date"> expects,
// using UTC so a stored midnight date does not shift by timezone.
function toDateInput(d: Date | string) {
  const date = d instanceof Date ? d : new Date(d);
  const yyyy = date.getUTCFullYear();
  const mm = String(date.getUTCMonth() + 1).padStart(2, "0");
  const dd = String(date.getUTCDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

const COMPRESS_THRESHOLD = 400 * 1024;
const MAX_DIMENSION = 1600;

/**
 * Resize + recompress large images in the browser before uploading.
 * Keeps DB rows small and below Vercel's 4.5MB serverless response limit.
 * Mirrors the helper used by ProductCMS so behavior stays consistent.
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
              resolve(file);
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

export function BlogCMS() {
  const { toast } = useToast();

  const [panelOpen, setPanelOpen] = useState(false);
  const [gateOpen, setGateOpen] = useState(false);
  const [authed, setAuthed] = useState(false);
  const [passcode, setPasscode] = useState("");
  const [gateError, setGateError] = useState<string | null>(null);
  const [gateLoading, setGateLoading] = useState(false);

  const [posts, setPosts] = useState<Post[] | null>(null);
  const [listLoading, setListLoading] = useState(false);
  const [search, setSearch] = useState("");

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Post | null>(null);
  const [formTitle, setFormTitle] = useState("");
  const [formSlug, setFormSlug] = useState("");
  const [slugTouched, setSlugTouched] = useState(false);
  const [formCategory, setFormCategory] = useState("Artikel");
  const [formExcerpt, setFormExcerpt] = useState("");
  const [formImage, setFormImage] = useState("");
  const [formPublishedAt, setFormPublishedAt] = useState("");
  const [formContent, setFormContent] = useState("");
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const editorRef = useRef<MDXEditorMethods>(null);

  const [deleting, setDeleting] = useState<Post | null>(null);
  const [deletingBusy, setDeletingBusy] = useState(false);

  useEffect(() => {
    setAuthed(localStorage.getItem(AUTH_KEY) === "1");
  }, []);

  const fetchPosts = useCallback(async () => {
    setListLoading(true);
    try {
      const res = await fetch("/api/blog", { cache: "no-store" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setPosts(data.posts ?? []);
    } catch {
      setPosts([]);
      toast({
        title: "Gagal memuat artikel",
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
      fetchPosts();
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
      fetchPosts();
    } catch (err) {
      setGateError(err instanceof Error ? err.message : "Passcode salah.");
    } finally {
      setGateLoading(false);
    }
  };

  const resetForm = () => {
    setFormTitle("");
    setFormSlug("");
    setSlugTouched(false);
    setFormCategory("Artikel");
    setFormExcerpt("");
    setFormImage("");
    setFormPublishedAt(toDateInput(new Date()));
    setFormContent("");
    setFormError(null);
  };

  const openCreate = () => {
    setEditing(null);
    resetForm();
    setFormOpen(true);
  };

  const openEdit = (p: Post) => {
    setEditing(p);
    setFormTitle(p.title);
    setFormSlug(p.slug);
    setSlugTouched(true);
    setFormCategory(p.category || "Artikel");
    setFormExcerpt(p.excerpt || "");
    setFormImage(p.image || "");
    setFormPublishedAt(toDateInput(p.publishedAt));
    setFormContent("");
    setFormError(null);
    // Load full content (incl. body) for the editor. The list endpoint omits
    // `content` to keep responses small, so fetch the post's markdown here.
    fetch(`/api/blog/${p.id}`, { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : Promise.reject(r)))
      .then((d) => setFormContent(d?.post?.content ?? ""))
      .catch(() => setFormContent(""));
    setFormOpen(true);
  };

  const onTitleChange = (value: string) => {
    setFormTitle(value);
    if (!slugTouched) setFormSlug(slugify(value));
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

    if (formTitle.trim().length < 2) {
      setFormError("Judul artikel minimal 2 karakter.");
      return;
    }
    if (formContent.trim().length < 1) {
      setFormError("Isi artikel tidak boleh kosong.");
      return;
    }

    setSaving(true);
    try {
      const payload = {
        title: formTitle.trim(),
        slug: formSlug.trim(),
        excerpt: formExcerpt.trim(),
        content: formContent,
        image: formImage.trim(),
        category: formCategory.trim(),
        publishedAt: formPublishedAt || undefined,
      };
      const res = editing
        ? await fetch(`/api/blog/${editing.id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          })
        : await fetch("/api/blog", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Gagal menyimpan artikel.");

      setFormOpen(false);
      toast({
        title: editing ? "Artikel berhasil diperbarui." : "Artikel berhasil ditambahkan.",
      });
      fetchPosts();
      notifyBlogChanged();
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Gagal menyimpan artikel.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleting) return;
    setDeletingBusy(true);
    try {
      const res = await fetch(`/api/blog/${deleting.id}`, { method: "DELETE" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Gagal menghapus artikel.");
      toast({ title: "Artikel berhasil dihapus." });
      setDeleting(null);
      fetchPosts();
      notifyBlogChanged();
    } catch (err) {
      toast({
        title: "Gagal menghapus artikel",
        description: err instanceof Error ? err.message : undefined,
        variant: "destructive",
      });
    } finally {
      setDeletingBusy(false);
    }
  };

  const filtered = (posts ?? []).filter((p) =>
    p.title.toLowerCase().includes(search.trim().toLowerCase())
  );

  return (
    <>
      {/* Floating admin button (stacked above the product CMS button) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.15, duration: 0.4 }}
        className="fixed bottom-24 right-5 z-40"
      >
        <Button
          onClick={openPanel}
          size="lg"
          className="rounded-full shadow-lg gap-2 pl-4 pr-5 h-12 bg-primary hover:bg-primary/90"
          aria-label="Buka CMS Kelola Artikel"
        >
          <Newspaper className="h-5 w-5" />
          <span className="hidden sm:inline font-medium">Kelola Artikel</span>
        </Button>
      </motion.div>

      {/* Passcode gate */}
      <Dialog open={gateOpen} onOpenChange={setGateOpen}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
              <Lock className="h-6 w-6 text-primary" />
            </div>
            <DialogTitle className="text-center mt-2">Masuk CMS Artikel</DialogTitle>
            <DialogDescription className="text-center">
              Masukkan passcode untuk mengelola artikel blog.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleGateSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="blog-passcode">Passcode</Label>
              <Input
                id="blog-passcode"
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

      {/* Main CMS panel */}
      <Dialog open={panelOpen} onOpenChange={setPanelOpen}>
        <DialogContent
          className="sm:max-w-3xl lg:max-w-5xl p-0 gap-0 overflow-hidden"
          showCloseButton={false}
        >
          <DialogHeader className="px-6 py-5 border-b bg-secondary/50">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                  <Newspaper className="h-5 w-5 text-primary" />
                </div>
                <div className="min-w-0">
                  <DialogTitle className="text-lg">Kelola Artikel</DialogTitle>
                  <DialogDescription className="text-sm leading-snug">
                    Tulis, ubah, atau hapus artikel yang tampil di blog website.
                  </DialogDescription>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={fetchPosts}
                  disabled={listLoading}
                  aria-label="Muat ulang daftar artikel"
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
                placeholder="Cari judul artikel..."
                className="pl-9"
                aria-label="Cari artikel"
              />
            </div>
            <Button onClick={openCreate} className="gap-2">
              <Plus className="h-4 w-4" />
              Tulis Artikel
            </Button>
          </div>

          {/* Article list */}
          <div className="max-h-[55vh] overflow-y-auto scrollbar-thin">
            <div className="px-6 py-4">
              {listLoading ? (
                <div className="space-y-3">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <Skeleton key={i} className="h-20 w-full rounded-xl" />
                  ))}
                </div>
              ) : filtered.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 px-4 text-center text-muted-foreground">
                  <Newspaper className="h-10 w-10 mb-3 opacity-50" />
                  <p className="text-sm font-medium">Belum ada artikel.</p>
                  <p className="text-xs mt-1">
                    Klik &ldquo;Tulis Artikel&rdquo; untuk membuat postingan pertama.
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
                        <div className="relative h-14 w-14 sm:h-16 sm:w-16 shrink-0 overflow-hidden rounded-lg border bg-muted">
                          {p.image ? (
                            <Image
                              src={p.image}
                              alt={p.title}
                              fill
                              sizes="64px"
                              className="object-cover"
                            />
                          ) : (
                            <div className="flex h-full items-center justify-center text-muted-foreground">
                              <Newspaper className="h-5 w-5 opacity-50" />
                            </div>
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-medium leading-snug line-clamp-2">
                            {p.title}
                          </p>
                          <div className="flex flex-wrap items-center gap-2 mt-1.5">
                            <Badge variant="secondary" className="text-[11px]">
                              {p.category || "Artikel"}
                            </Badge>
                            <span className="text-[11px] text-muted-foreground">
                              {formatDate(p.publishedAt)}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-9 w-9"
                            onClick={() =>
                              window.open(`/blog/${p.slug}`, "_blank", "noopener")
                            }
                            aria-label={`Lihat ${p.title}`}
                          >
                            <ExternalLink className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-9 w-9"
                            onClick={() => openEdit(p)}
                            aria-label={`Edit ${p.title}`}
                          >
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-9 w-9 text-destructive hover:bg-destructive/10 hover:text-destructive"
                            onClick={() => setDeleting(p)}
                            aria-label={`Hapus ${p.title}`}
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
              {posts ? `${posts.length} artikel total` : "Memuat..."}
            </p>
            <p className="text-xs text-muted-foreground">
              Perubahan langsung tampil di blog.
            </p>
          </div>
        </DialogContent>
      </Dialog>

      {/* Create / Edit form */}
      <Dialog open={formOpen} onOpenChange={setFormOpen}>
        <DialogContent className="sm:max-w-2xl lg:max-w-4xl p-0 gap-0 overflow-hidden max-h-[92vh]">
          <DialogHeader className="px-6 py-5 border-b bg-secondary/50">
            <DialogTitle>{editing ? "Edit Artikel" : "Tulis Artikel Baru"}</DialogTitle>
            <DialogDescription>
              {editing
                ? "Perbarui judul, konten, dan detail artikel."
                : "Isi detail artikel. Konten ditulis dengan editor format kaya (mirip WordPress)."}
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSave} className="overflow-y-auto">
            <div className="px-6 py-5 space-y-5">
              {/* Title */}
              <div className="space-y-2">
                <Label htmlFor="post-title">Judul Artikel</Label>
                <Input
                  id="post-title"
                  value={formTitle}
                  onChange={(e) => onTitleChange(e.target.value)}
                  placeholder="cth: Panduan Impir Brikeltempur Kelapa"
                  className="text-base"
                />
              </div>

              {/* Slug + category */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="post-slug">Slug (URL)</Label>
                  <div className="flex items-center rounded-md border bg-muted/40 pl-2">
                    <span className="text-xs text-muted-foreground select-none">/blog/</span>
                    <input
                      id="post-slug"
                      value={formSlug}
                      onChange={(e) => {
                        setFormSlug(e.target.value);
                        setSlugTouched(true);
                      }}
                      onBlur={() => setFormSlug((s) => slugify(s))}
                      placeholder="otomatis-dari-judul"
                      className="flex h-9 w-full bg-transparent px-2 text-sm outline-none placeholder:text-muted-foreground"
                    />
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Alamat artikel. Akan dibersihkan otomatis saat menyimpan.
                  </p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="post-category">Kategori</Label>
                  <Input
                    id="post-category"
                    list="blog-categories"
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value)}
                    placeholder="cth: Coconut Products"
                  />
                  <datalist id="blog-categories">
                    {BLOG_CATEGORY_SUGGESTIONS.map((c) => (
                      <option key={c} value={c} />
                    ))}
                  </datalist>
                </div>
              </div>

              {/* Cover image */}
              <div className="space-y-2">
                <Label>Gambar Sampul</Label>
                <div className="flex items-start gap-4">
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg border bg-muted">
                    {formImage ? (
                      <Image
                        src={formImage}
                        alt="Preview sampul"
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
                      Unggah Sampul
                    </Button>
                    <Input
                      value={formImage}
                      onChange={(e) => setFormImage(e.target.value)}
                      placeholder="atau tempel URL gambar..."
                      className="text-xs"
                      aria-label="URL gambar sampul"
                    />
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">
                  JPG, PNG, WebP, atau GIF. Maks 4MB — gambar besar otomatis dikompres.
                </p>
              </div>

              {/* Excerpt */}
              <div className="space-y-2">
                <Label htmlFor="post-excerpt">Ringkasan (opsional)</Label>
                <Textarea
                  id="post-excerpt"
                  value={formExcerpt}
                  onChange={(e) => setFormExcerpt(e.target.value)}
                  placeholder="Dibiarkan kosong = dibuat otomatis dari isi artikel."
                  rows={2}
                />
              </div>

              {/* Content editor */}
              <div className="space-y-2">
                <Label>Isi Artikel</Label>
                <div className="rounded-md border border-border overflow-hidden focus-within:ring-2 focus-within:ring-accent/40">
                  <MDXEditor
                    ref={editorRef}
                    key={editing?.id ?? "new"}
                    markdown={formContent}
                    onChange={setFormContent}
                    placeholder="Tulis isi artikel di sini... (pilih format dari toolbar)"
                    contentEditableClassName="min-h-[280px] max-h-[42vh] overflow-y-auto px-3.5 py-3 text-sm leading-relaxed prose-editor"
                    plugins={[
                      toolbarPlugin({
                        toolbarContents: () => (
                          <>
                            <UndoRedo />
                            <ToolbarSeparator />
                            <BlockTypeSelect />
                            <BoldItalicUnderlineToggles />
                            <ToolbarSeparator />
                            <ListsToggle />
                            <CreateLink />
                            <InsertImage />
                            <InsertThematicBreak />
                          </>
                        ),
                      }),
                      headingsPlugin(),
                      listsPlugin(),
                      quotePlugin(),
                      thematicBreakPlugin(),
                      linkPlugin(),
                      linkDialogPlugin(),
                      imagePlugin(),
                    ]}
                  />
                </div>
                <p className="text-xs text-muted-foreground">
                  Mendukung judul, cetak tebal/miring, daftar, tautan, dan gambar.
                  Gambar di isi artikel diisi via URL (unggah sampul terpisah di atas).
                </p>
              </div>

              {/* Published date */}
              <div className="space-y-2 sm:max-w-xs">
                <Label htmlFor="post-date">Tanggal Terbit</Label>
                <Input
                  id="post-date"
                  type="date"
                  value={formPublishedAt}
                  onChange={(e) => setFormPublishedAt(e.target.value)}
                />
              </div>

              {formError && (
                <p className="text-sm text-destructive">{formError}</p>
              )}
            </div>

            {/* Footer actions */}
            <div className="sticky bottom-0 px-6 py-3 border-t bg-secondary/50 flex items-center justify-between gap-2">
              {editing ? (
                <Link
                  href={`/blog/${editing.slug}`}
                  target="_blank"
                  className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Lihat artikel
                </Link>
              ) : (
                <span />
              )}
              <div className="flex gap-2">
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
                  {editing ? "Simpan Perubahan" : "Terbitkan Artikel"}
                </Button>
              </div>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete confirmation */}
      <AlertDialog open={!!deleting} onOpenChange={(open) => !open && setDeleting(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Hapus artikel ini?</AlertDialogTitle>
            <AlertDialogDescription>
              Artikel <span className="font-semibold text-foreground">{deleting?.title}</span> akan
              dihapus permanen dan tidak bisa dikembalikan.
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
