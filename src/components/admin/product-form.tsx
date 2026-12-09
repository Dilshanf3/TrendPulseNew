"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, ImagePlus, Plus, Trash2, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";
import { cn, slugify } from "@/lib/utils";

export type CategoryOption = { id: string; label: string };

export type ProductFormData = {
  name: string;
  slug: string;
  categoryId: string;
  description: string;
  details: string;
  material: string;
  careInstructions: string;
  basePrice: number | null;
  salePrice: number | null;
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
  isNew: boolean;
  isFeatured: boolean;
  isBestSeller: boolean;
  images: { url: string; isHover: boolean }[];
  variants: { id?: string; color: string; colorHex: string; size: string; stock: number }[];
};

type OptionRow = ProductFormData["variants"][number] & { key: string };

const STANDARD_SIZES = ["S", "M", "L", "XL", "XXL"];
const MAX_EDGE = 1600;

const field = "mt-1.5 focus:border-admin-accent";
const area =
  "mt-1.5 w-full rounded-lg border border-border bg-surface px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-admin-accent";
const card = "rounded-sm border border-admin-border bg-admin-surface p-5 shadow-sm";
const cardTitle = "text-sm font-bold text-admin-text";
const hint = "mt-1 text-xs text-admin-text-muted";
const iconBtn =
  "flex h-7 w-7 items-center justify-center rounded-sm bg-white/90 text-admin-text shadow-sm transition-colors hover:bg-white disabled:opacity-40";

let keySeq = 0;
const newKey = () => `row-${++keySeq}`;

/** Shrinks a phone photo in the browser before upload (keeps uploads small and fast). */
async function shrinkImage(file: File): Promise<Blob> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, MAX_EDGE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  return new Promise((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("Could not process image"))), "image/jpeg", 0.85)
  );
}

export function ProductForm({
  categories,
  initialData,
  productId,
}: {
  categories: CategoryOption[];
  initialData?: ProductFormData;
  productId?: string;
}) {
  const router = useRouter();
  const fileInput = useRef<HTMLInputElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploading, setUploading] = useState(0);
  const [slugTouched, setSlugTouched] = useState(Boolean(productId));

  const [form, setForm] = useState({
    name: initialData?.name ?? "",
    slug: initialData?.slug ?? "",
    categoryId: initialData?.categoryId ?? "",
    description: initialData?.description ?? "",
    details: initialData?.details ?? "",
    material: initialData?.material ?? "",
    careInstructions: initialData?.careInstructions ?? "",
    basePrice: initialData?.basePrice?.toString() ?? "",
    salePrice: initialData?.salePrice?.toString() ?? "",
    status: initialData?.status ?? ("PUBLISHED" as ProductFormData["status"]),
    isNew: initialData?.isNew ?? true,
    isFeatured: initialData?.isFeatured ?? false,
    isBestSeller: initialData?.isBestSeller ?? false,
  });
  const [images, setImages] = useState(initialData?.images ?? []);
  const [options, setOptions] = useState<OptionRow[]>(
    (initialData?.variants ?? []).map((v) => ({ ...v, key: newKey() }))
  );

  const update = <K extends keyof typeof form>(key: K, value: (typeof form)[K]) => setForm((f) => ({ ...f, [key]: value }));

  // ---------- photos
  async function handleFiles(files: FileList | null) {
    if (!files?.length) return;
    const list = Array.from(files).filter((f) => f.type.startsWith("image/"));
    setUploading((n) => n + list.length);
    for (const file of list) {
      try {
        const shrunk = await shrinkImage(file);
        const body = new FormData();
        body.append("file", new File([shrunk], file.name.replace(/\.[^.]+$/, "") + ".jpg", { type: "image/jpeg" }));
        const res = await fetch("/api/admin/uploads", { method: "POST", body });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(data.error ?? "Upload failed");
        setImages((imgs) => [...imgs, { url: data.url, isHover: false }]);
      } catch (err) {
        toast.error(`${file.name}: ${err instanceof Error ? err.message : "upload failed"}`);
      } finally {
        setUploading((n) => n - 1);
      }
    }
    if (fileInput.current) fileInput.current.value = "";
  }

  const moveImage = (i: number, dir: -1 | 1) =>
    setImages((imgs) => {
      const next = [...imgs];
      [next[i], next[i + dir]] = [next[i + dir], next[i]];
      return next;
    });
  const toggleHover = (i: number) =>
    setImages((imgs) => imgs.map((img, idx) => ({ ...img, isHover: idx === i ? !img.isHover : false })));

  // ---------- options
  const defaultColour = () => ({ color: options[0]?.color ?? "", colorHex: options[0]?.colorHex ?? "#111111" });
  const updateOption = (key: string, patch: Partial<OptionRow>) =>
    setOptions((rows) => rows.map((r) => (r.key === key ? { ...r, ...patch } : r)));
  const addOption = () => setOptions((rows) => [...rows, { key: newKey(), ...defaultColour(), size: "", stock: 5 }]);
  const addStandardSizes = () =>
    setOptions((rows) => {
      const colour = defaultColour();
      const have = new Set(rows.filter((r) => r.color === colour.color).map((r) => r.size.toUpperCase()));
      const blank = rows.filter((r) => !r.size && r.color === colour.color && !r.id);
      const rest = rows.filter((r) => !blank.includes(r));
      return [
        ...rest,
        ...STANDARD_SIZES.filter((s) => !have.has(s)).map((size) => ({ key: newKey(), ...colour, size, stock: 5 })),
      ];
    });
  const totalStock = options.reduce((n, o) => n + (Number(o.stock) || 0), 0);

  // ---------- save
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (uploading > 0) {
      toast.error("Please wait for photos to finish uploading");
      return;
    }
    setIsSubmitting(true);
    const payload = {
      ...form,
      slug: form.slug || slugify(form.name),
      basePrice: Number(form.basePrice),
      salePrice: form.salePrice ? Number(form.salePrice) : null,
      images,
      variants: options.map(({ id, color, colorHex, size, stock }) => ({
        id,
        color: color.trim() || null,
        colorHex: color.trim() ? colorHex : null,
        size: size.trim() || null,
        stock: Number(stock) || 0,
      })),
    };

    try {
      const res = await fetch(productId ? `/api/admin/products/${productId}` : "/api/admin/products", {
        method: productId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        toast.error(data.error ?? "Could not save product");
        return;
      }
      toast.success(productId ? "Product updated" : "Product created");
      router.push("/admin/products");
      router.refresh();
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid max-w-6xl gap-6 lg:grid-cols-[1fr_20rem]">
      <div className="flex flex-col gap-6">
        {/* Basics */}
        <section className={cn(card, "flex flex-col gap-4")}>
          <h2 className={cardTitle}>Product details</h2>
          <div>
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              required
              value={form.name}
              placeholder="e.g. Denim Button-Front Midi Dress"
              onChange={(e) => {
                update("name", e.target.value);
                if (!slugTouched) update("slug", slugify(e.target.value));
              }}
              className={field}
            />
          </div>
          <div>
            <Label htmlFor="slug">URL slug</Label>
            <Input
              id="slug"
              required
              value={form.slug}
              onChange={(e) => {
                setSlugTouched(true);
                update("slug", slugify(e.target.value));
              }}
              className={field}
            />
            <p className={hint}>Product page address: /products/{form.slug || "…"}</p>
          </div>
          <div>
            <Label htmlFor="description">Description</Label>
            <textarea
              id="description"
              required
              rows={4}
              value={form.description}
              onChange={(e) => update("description", e.target.value)}
              className={area}
              placeholder="What it is, how it fits, how to style it."
            />
          </div>
          <div>
            <Label htmlFor="details">Details (optional)</Label>
            <textarea
              id="details"
              rows={3}
              value={form.details}
              onChange={(e) => update("details", e.target.value)}
              className={area}
              placeholder="Features, fit notes, what's in the package…"
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="material">Material (optional)</Label>
              <Input id="material" value={form.material} onChange={(e) => update("material", e.target.value)} className={field} placeholder="e.g. 100% Cotton" />
            </div>
            <div>
              <Label htmlFor="careInstructions">Care instructions (optional)</Label>
              <Input
                id="careInstructions"
                value={form.careInstructions}
                onChange={(e) => update("careInstructions", e.target.value)}
                className={field}
                placeholder="e.g. Machine wash cold"
              />
            </div>
          </div>
        </section>

        {/* Photos */}
        <section className={card}>
          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
              <h2 className={cardTitle}>Photos</h2>
              <p className={hint}>The first photo is the main image. Mark one as “Hover” to show it when shoppers point at the product.</p>
            </div>
            <Button type="button" variant="outline" size="sm" onClick={() => fileInput.current?.click()} disabled={uploading > 0}>
              {uploading > 0 ? <Spinner className="h-3.5 w-3.5" /> : <ImagePlus className="h-4 w-4" />}
              {uploading > 0 ? `Uploading ${uploading}…` : "Add photos"}
            </Button>
            <input
              ref={fileInput}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              multiple
              hidden
              onChange={(e) => handleFiles(e.target.files)}
            />
          </div>

          {images.length === 0 ? (
            <button
              type="button"
              onClick={() => fileInput.current?.click()}
              className="flex w-full flex-col items-center justify-center gap-2 rounded-sm border-2 border-dashed border-admin-border py-10 text-sm text-admin-text-muted hover:border-admin-accent hover:text-admin-accent"
            >
              <ImagePlus className="h-6 w-6" />
              Click to upload photos (JPG, PNG or WebP)
            </button>
          ) : (
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {images.map((img, i) => (
                <li key={img.url} className="group relative aspect-[3/4] overflow-hidden rounded-sm border border-admin-border bg-admin-bg">
                  <Image src={img.url} alt="" fill sizes="200px" className="object-cover" />
                  <div className="absolute left-1.5 top-1.5 flex gap-1">
                    {i === 0 && <span className="rounded-sm bg-admin-accent px-1.5 py-0.5 text-[10px] font-bold text-white">MAIN</span>}
                    {img.isHover && <span className="rounded-sm bg-admin-text px-1.5 py-0.5 text-[10px] font-bold text-white">HOVER</span>}
                  </div>
                  <button
                    type="button"
                    aria-label="Remove photo"
                    onClick={() => setImages((imgs) => imgs.filter((_, idx) => idx !== i))}
                    className={cn(iconBtn, "absolute right-1.5 top-1.5")}
                  >
                    <X className="h-4 w-4" />
                  </button>
                  <div className="absolute inset-x-1.5 bottom-1.5 flex items-center justify-between gap-1">
                    <button type="button" aria-label="Move left" disabled={i === 0} onClick={() => moveImage(i, -1)} className={iconBtn}>
                      <ArrowLeft className="h-4 w-4" />
                    </button>
                    {i > 0 && (
                      <button
                        type="button"
                        onClick={() => toggleHover(i)}
                        className="h-7 rounded-sm bg-white/90 px-2 text-[11px] font-semibold text-admin-text shadow-sm hover:bg-white"
                      >
                        {img.isHover ? "Unset hover" : "Set hover"}
                      </button>
                    )}
                    <button
                      type="button"
                      aria-label="Move right"
                      disabled={i === images.length - 1}
                      onClick={() => moveImage(i, 1)}
                      className={iconBtn}
                    >
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Options */}
        <section className={card}>
          <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className={cardTitle}>Sizes, colours & stock</h2>
              <p className={hint}>
                One row per option customers can buy. Use Size for clothing sizes or any other choice (e.g. Salt / Pepper). Leave Size empty
                for colour-only products (e.g. lipstick shades).
              </p>
            </div>
            <div className="flex gap-2">
              <Button type="button" variant="outline" size="sm" onClick={addStandardSizes}>
                Add S–XXL
              </Button>
              <Button type="button" variant="outline" size="sm" onClick={addOption}>
                <Plus className="h-4 w-4" /> Add option
              </Button>
            </div>
          </div>

          {options.length === 0 ? (
            <p className="rounded-sm border border-dashed border-admin-border py-6 text-center text-sm text-admin-text-muted">
              No options yet — click <strong>Add S–XXL</strong> for clothing or <strong>Add option</strong> for anything else.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm">
                <thead>
                  <tr className="text-left text-xs uppercase text-admin-text-muted">
                    <th className="pb-2 font-semibold">Colour name</th>
                    <th className="pb-2 font-semibold">Swatch</th>
                    <th className="pb-2 font-semibold">Size / option</th>
                    <th className="pb-2 font-semibold">Stock</th>
                    <th className="pb-2" />
                  </tr>
                </thead>
                <tbody>
                  {options.map((o) => (
                    <tr key={o.key} className="border-t border-admin-border">
                      <td className="py-2 pr-2">
                        <Input
                          aria-label="Colour name"
                          value={o.color}
                          placeholder="e.g. Black"
                          onChange={(e) => updateOption(o.key, { color: e.target.value })}
                          className="h-9 focus:border-admin-accent"
                        />
                      </td>
                      <td className="py-2 pr-2">
                        <input
                          type="color"
                          aria-label="Colour swatch"
                          value={o.colorHex || "#111111"}
                          onChange={(e) => updateOption(o.key, { colorHex: e.target.value })}
                          className="h-9 w-12 cursor-pointer rounded-sm border border-admin-border bg-white p-1"
                        />
                      </td>
                      <td className="py-2 pr-2">
                        <Input
                          aria-label="Size or option"
                          value={o.size}
                          placeholder="e.g. M"
                          onChange={(e) => updateOption(o.key, { size: e.target.value })}
                          className="h-9 w-28 focus:border-admin-accent"
                        />
                      </td>
                      <td className="py-2 pr-2">
                        <Input
                          type="number"
                          min={0}
                          aria-label="Stock"
                          value={o.stock}
                          onChange={(e) => updateOption(o.key, { stock: Number(e.target.value) })}
                          className="h-9 w-24 focus:border-admin-accent"
                        />
                      </td>
                      <td className="py-2 text-right">
                        <button
                          type="button"
                          aria-label="Remove option"
                          onClick={() => setOptions((rows) => rows.filter((r) => r.key !== o.key))}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-sm text-admin-text-muted hover:bg-admin-bg hover:text-red-600"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-3 text-xs text-admin-text-muted">
                {options.length} option{options.length === 1 ? "" : "s"} · {totalStock} in stock
              </p>
            </div>
          )}
        </section>
      </div>

      {/* Sidebar */}
      <div className="flex flex-col gap-6">
        <section className={cn(card, "flex flex-col gap-4")}>
          <h2 className={cardTitle}>Publishing</h2>
          <div>
            <Label htmlFor="status">Status</Label>
            <select
              id="status"
              value={form.status}
              onChange={(e) => update("status", e.target.value as ProductFormData["status"])}
              className="mt-1.5 h-11 w-full rounded-lg border border-border bg-surface px-3 text-sm outline-none focus:border-admin-accent"
            >
              <option value="PUBLISHED">Published (visible in the shop)</option>
              <option value="DRAFT">Draft (hidden)</option>
              <option value="ARCHIVED">Archived (hidden)</option>
            </select>
          </div>
          <div>
            <Label htmlFor="categoryId">Category</Label>
            <select
              id="categoryId"
              required
              value={form.categoryId}
              onChange={(e) => update("categoryId", e.target.value)}
              className="mt-1.5 h-11 w-full rounded-lg border border-border bg-surface px-3 text-sm outline-none focus:border-admin-accent"
            >
              <option value="" disabled>
                Choose a category…
              </option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>
          <fieldset className="flex flex-col gap-2 text-sm text-admin-text">
            <legend className="mb-1 text-sm font-medium">Show in</legend>
            {(
              [
                ["isNew", "New arrivals"],
                ["isFeatured", "Featured (shown first)"],
                ["isBestSeller", "Best sellers"],
              ] as const
            ).map(([key, label]) => (
              <label key={key} className="flex items-center gap-2">
                <input type="checkbox" checked={form[key]} onChange={(e) => update(key, e.target.checked)} className="h-4 w-4 accent-admin-accent" />
                {label}
              </label>
            ))}
          </fieldset>
        </section>

        <section className={cn(card, "flex flex-col gap-4")}>
          <h2 className={cardTitle}>Pricing (LKR)</h2>
          <div>
            <Label htmlFor="basePrice">Price</Label>
            <Input
              id="basePrice"
              type="number"
              min={1}
              step="0.01"
              required
              value={form.basePrice}
              onChange={(e) => update("basePrice", e.target.value)}
              className={field}
              placeholder="e.g. 4690"
            />
          </div>
          <div>
            <Label htmlFor="salePrice">Sale price (optional)</Label>
            <Input
              id="salePrice"
              type="number"
              min={1}
              step="0.01"
              value={form.salePrice}
              onChange={(e) => update("salePrice", e.target.value)}
              className={field}
              placeholder="Leave empty if not on sale"
            />
            <p className={hint}>Applies to every size and colour.</p>
          </div>
        </section>

        <Button
          type="submit"
          size="lg"
          loading={isSubmitting}
          disabled={isSubmitting || uploading > 0}
          className="bg-admin-accent text-white hover:bg-admin-accent-hover"
        >
          {productId ? "Save changes" : "Create product"}
        </Button>
      </div>
    </form>
  );
}
