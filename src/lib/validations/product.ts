import { z } from "zod";

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .optional()
    .nullable()
    .transform((v) => (v ? v : null));

/** One sellable option: a colour and/or size with its own stock. Prices come from the product. */
export const productOptionSchema = z.object({
  id: z.string().optional(),
  color: optionalText(40),
  colorHex: z
    .string()
    .trim()
    .regex(/^#[0-9a-fA-F]{6}$/, "Colour swatch must look like #1A2B3C")
    .optional()
    .nullable()
    .or(z.literal("").transform(() => null)),
  size: optionalText(30),
  stock: z.coerce.number().int().min(0, "Stock can't be negative").max(100000),
});

export const productImageSchema = z.object({
  url: z.string().trim().min(1),
  isHover: z.boolean().default(false),
});

export const productSchema = z
  .object({
    name: z.string().trim().min(2, "Name is too short").max(200),
    slug: z
      .string()
      .trim()
      .min(2)
      .max(200)
      .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug can only use lowercase letters, numbers and dashes"),
    description: z.string().trim().min(1, "Add a description"),
    details: optionalText(5000),
    material: optionalText(500),
    careInstructions: optionalText(1000),
    status: z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]).default("PUBLISHED"),
    basePrice: z.coerce.number().positive("Price must be more than 0"),
    salePrice: z.coerce.number().positive().optional().nullable(),
    isNew: z.boolean().default(false),
    isFeatured: z.boolean().default(false),
    isBestSeller: z.boolean().default(false),
    categoryId: z.string().min(1, "Choose a category"),
    images: z.array(productImageSchema).max(12, "Up to 12 photos").default([]),
    variants: z.array(productOptionSchema).max(100).default([]),
  })
  .superRefine((p, ctx) => {
    if (p.salePrice != null && p.salePrice >= p.basePrice) {
      ctx.addIssue({ code: "custom", path: ["salePrice"], message: "Sale price must be lower than the price" });
    }
    if (p.status === "PUBLISHED") {
      if (p.images.length === 0) ctx.addIssue({ code: "custom", path: ["images"], message: "Add at least one photo before publishing" });
      if (p.variants.length === 0) {
        ctx.addIssue({ code: "custom", path: ["variants"], message: "Add at least one option (size/colour) with stock before publishing" });
      }
    }
    const keys = p.variants.map((v) => `${v.color ?? ""}|${v.size ?? ""}`.toLowerCase());
    if (new Set(keys).size !== keys.length) {
      ctx.addIssue({ code: "custom", path: ["variants"], message: "Two options have the same colour and size" });
    }
  });

export type ProductInput = z.infer<typeof productSchema>;
export type ProductOptionInput = z.infer<typeof productOptionSchema>;

export const categorySchema = z.object({
  name: z.string().min(1).max(100),
  slug: z.string().min(1).max(100),
  description: z.string().optional(),
  image: z.string().optional(),
  parentId: z.string().optional().nullable(),
  isActive: z.boolean().default(true),
  sortOrder: z.coerce.number().int().default(0),
});

export type CategoryInput = z.infer<typeof categorySchema>;
