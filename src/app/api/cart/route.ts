import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { getOrCreateCart } from "@/server/services/cart-service";
import { FALLBACK_IMAGE } from "@/lib/image-pool";
import { getUnitPrice } from "@/lib/pricing";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    // Signed-out shoppers keep their bag in the browser (see /api/cart/resolve).
    return NextResponse.json({ items: [], signedIn: false });
  }

  const cart = await getOrCreateCart(session.user.id);

  const items = cart.items.map((item) => {
    const price = getUnitPrice(item.product, item.variant);
    return {
      id: item.id,
      productId: item.productId,
      variantId: item.variantId,
      productName: item.product.name,
      slug: item.product.slug,
      image: item.product.images[0]?.url ?? FALLBACK_IMAGE,
      color: item.variant?.color ?? null,
      size: item.variant?.size ?? null,
      price,
      quantity: item.quantity,
      stock: item.variant ? item.variant.stock - item.variant.reservedStock : 999,
    };
  });

  return NextResponse.json({ items, signedIn: true });
}
