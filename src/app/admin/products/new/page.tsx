import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ProductForm } from "@/components/admin/product-form";
import { getCategoryOptions } from "@/server/services/admin-product-service";

export default async function NewProductPage() {
  const categories = await getCategoryOptions();

  return (
    <div className="p-6">
      <Link href="/admin/products" className="mb-4 inline-flex items-center gap-1.5 text-sm text-admin-text-muted hover:text-admin-text">
        <ArrowLeft className="h-4 w-4" /> All products
      </Link>
      <h1 className="mb-6 text-xl font-bold text-admin-text">Add product</h1>
      <ProductForm categories={categories} />
    </div>
  );
}
