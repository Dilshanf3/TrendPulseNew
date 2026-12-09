import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/db/prisma";
import type { ProductInput } from "@/lib/validations/product";

export class ProductSaveError extends Error {}

const skuFor = (slug: string, color: string | null, size: string | null) =>
  [slug, color, size].filter(Boolean).join("-").toUpperCase().replace(/[^A-Z0-9]+/g, "-");

/**
 * Creates (id = null) or updates a product with its photos and options in one transaction.
 *
 * - Option prices always follow the product's price and sale price, so the price shown on the
 *   product page is the price charged at checkout.
 * - Options are updated in place. One that was removed is deleted, unless an order or a bag
 *   still refers to it — then it is deactivated, so past orders stay intact.
 */
export async function saveProduct(id: string | null, input: ProductInput) {
  const { images, variants, ...fields } = input;
  const data = { ...fields, salePrice: fields.salePrice ?? null };

  try {
    return await prisma.$transaction(async (tx) => {
      const product = id
        ? await tx.product.update({ where: { id }, data })
        : await tx.product.create({ data });

      await tx.productImage.deleteMany({ where: { productId: product.id } });
      if (images.length) {
        await tx.productImage.createMany({
          data: images.map((img, i) => ({
            productId: product.id,
            url: img.url,
            altText: product.name,
            sortOrder: i,
            isHover: img.isHover && i > 0,
          })),
        });
      }

      const existing = await tx.productVariant.findMany({
        where: { productId: product.id },
        select: { id: true, _count: { select: { orderItems: true, cartItems: true } } },
      });
      const keep = new Set(variants.map((v) => v.id).filter(Boolean));

      for (const old of existing.filter((v) => !keep.has(v.id))) {
        if (old._count.orderItems + old._count.cartItems > 0) {
          await tx.productVariant.update({ where: { id: old.id }, data: { isActive: false } });
        } else {
          await tx.productVariant.delete({ where: { id: old.id } });
        }
      }

      for (const v of variants) {
        const values = {
          color: v.color,
          colorHex: v.color ? (v.colorHex ?? "#cccccc") : null,
          size: v.size,
          stock: v.stock,
          price: product.basePrice,
          salePrice: product.salePrice,
          isActive: true,
          // Temporary unique SKU; replaced below once every option is saved.
          sku: `TMP-${crypto.randomUUID()}`,
        };
        if (v.id && existing.some((e) => e.id === v.id)) {
          await tx.productVariant.update({ where: { id: v.id }, data: values });
        } else {
          await tx.productVariant.create({ data: { ...values, productId: product.id } });
        }
      }

      // Final readable SKUs (done last so renamed options never collide mid-save).
      const saved = await tx.productVariant.findMany({ where: { productId: product.id }, orderBy: { id: "asc" } });
      for (const v of saved) {
        const sku = v.isActive ? skuFor(product.slug, v.color, v.size) : `${skuFor(product.slug, v.color, v.size)}-OLD-${v.id.slice(-6)}`;
        if (v.sku !== sku) await tx.productVariant.update({ where: { id: v.id }, data: { sku } });
      }

      return product;
    });
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2002") {
      const target = String(err.meta?.target ?? "");
      throw new ProductSaveError(
        target.includes("slug") ? "Another product already uses this URL slug" : "Two options would get the same SKU — check colours and sizes"
      );
    }
    throw err;
  }
}

/** Categories for the product form, labelled "Parent › Child" and grouped under their parent. */
export async function getCategoryOptions() {
  const categories = await prisma.category.findMany({
    include: { parent: { select: { name: true, sortOrder: true } } },
  });
  return categories
    .map((c) => ({
      id: c.id,
      label: c.parent ? `${c.parent.name} › ${c.name}` : c.name,
      sortKey: [c.parent?.sortOrder ?? c.sortOrder, c.parent?.name ?? c.name, c.parent ? 1 : 0, c.name] as const,
    }))
    .sort((a, b) => a.sortKey[0] - b.sortKey[0] || a.sortKey[1].localeCompare(b.sortKey[1]) || a.sortKey[2] - b.sortKey[2] || a.sortKey[3].localeCompare(b.sortKey[3]))
    .map(({ id, label }) => ({ id, label }));
}

/** Removes a product from sale. Products that were ever ordered are archived, not deleted. */
export async function deleteOrArchiveProduct(id: string) {
  const ordered = await prisma.orderItem.count({ where: { productId: id } });
  if (ordered > 0) {
    await prisma.product.update({ where: { id }, data: { status: "ARCHIVED" } });
    return "archived" as const;
  }
  await prisma.product.delete({ where: { id } });
  return "deleted" as const;
}
