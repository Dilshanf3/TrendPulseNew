import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { prisma } from "@/lib/db/prisma";
import { ProductForm } from "@/components/admin/product-form";
import { getCategoryOptions } from "@/server/services/admin-product-service";

export default async function EditProductPage(props: PageProps<"/admin/products/[id]">) {
  const { id } = await props.params;
  const [product, categories] = await Promise.all([
    prisma.product.findUnique({
      where: { id },
      include: {
        images: { orderBy: { sortOrder: "asc" } },
        variants: { where: { isActive: true }, orderBy: { id: "asc" } },
      },
    }),
    getCategoryOptions(),
  ]);

  if (!product) notFound();

  return (
    <div className="p-6">
      <Link href="/admin/products" className="mb-4 inline-flex items-center gap-1.5 text-sm text-admin-text-muted hover:text-admin-text">
        <ArrowLeft className="h-4 w-4" /> All products
      </Link>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-xl font-bold text-admin-text">Edit product</h1>
        {product.status === "PUBLISHED" && (
          <Link
            href={`/products/${product.slug}`}
            target="_blank"
            className="inline-flex items-center gap-1.5 text-sm text-admin-accent hover:underline"
          >
            View in shop <ExternalLink className="h-3.5 w-3.5" />
          </Link>
        )}
      </div>
      <ProductForm
        categories={categories}
        productId={product.id}
        initialData={{
          name: product.name,
          slug: product.slug,
          categoryId: product.categoryId,
          description: product.description,
          details: product.details ?? "",
          material: product.material ?? "",
          careInstructions: product.careInstructions ?? "",
          basePrice: Number(product.basePrice),
          salePrice: product.salePrice ? Number(product.salePrice) : null,
          status: product.status,
          isNew: product.isNew,
          isFeatured: product.isFeatured,
          isBestSeller: product.isBestSeller,
          images: product.images.map((img) => ({ url: img.url, isHover: img.isHover })),
          variants: product.variants.map((v) => ({
            id: v.id,
            color: v.color ?? "",
            colorHex: v.colorHex ?? "#111111",
            size: v.size ?? "",
            stock: v.stock,
          })),
        }}
      />
    </div>
  );
}
