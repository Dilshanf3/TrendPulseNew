import { prisma } from "@/lib/db/prisma";
import { getUnitPrice } from "@/lib/pricing";
import { FALLBACK_IMAGE } from "@/lib/image-pool";
import type { GuestCartLine } from "@/lib/validations/cart";
import type { CartItemData } from "@/types";

/** Stable id for a guest bag line (guests have no CartItem rows). */
export const guestLineId = (productId: string, variantId: string | null) => `${productId}:${variantId ?? "-"}`;

/**
 * Turns a signed-out shopper's bag (kept in their browser) into priced lines from the database.
 * Prices, names and stock always come from the server; lines for products that are no longer
 * available are dropped.
 */
export async function resolveGuestCart(lines: GuestCartLine[]): Promise<CartItemData[]> {
  if (lines.length === 0) return [];
  const products = await prisma.product.findMany({
    where: { id: { in: [...new Set(lines.map((l) => l.productId))] }, status: "PUBLISHED" },
    include: { images: { orderBy: { sortOrder: "asc" }, take: 1 }, variants: { where: { isActive: true } } },
  });
  const byId = new Map(products.map((p) => [p.id, p]));

  return lines.flatMap((line) => {
    const product = byId.get(line.productId);
    if (!product) return [];
    const variant = line.variantId ? product.variants.find((v) => v.id === line.variantId) : null;
    if (line.variantId && !variant) return [];
    return [
      {
        id: guestLineId(line.productId, line.variantId),
        productId: product.id,
        variantId: variant?.id ?? null,
        productName: product.name,
        slug: product.slug,
        image: product.images[0]?.url ?? FALLBACK_IMAGE,
        color: variant?.color ?? null,
        size: variant?.size ?? null,
        price: getUnitPrice(product, variant),
        quantity: line.quantity,
        stock: variant ? variant.stock - variant.reservedStock : 999,
      },
    ];
  });
}

export async function getOrCreateCart(userId: string) {
  let cart = await prisma.cart.findUnique({
    where: { userId },
    include: {
      items: {
        where: { savedForLater: false },
        include: {
          product: { include: { images: { orderBy: { sortOrder: "asc" }, take: 1 } } },
          variant: true,
        },
        orderBy: { createdAt: "desc" },
      },
    },
  });

  if (!cart) {
    cart = await prisma.cart.create({
      data: { userId },
      include: {
        items: {
          include: {
            product: { include: { images: { orderBy: { sortOrder: "asc" }, take: 1 } } },
            variant: true,
          },
        },
      },
    });
  }

  return cart;
}

export async function addToCart(userId: string, productId: string, variantId: string | null, quantity: number) {
  const product = await prisma.product.findFirst({ where: { id: productId, status: "PUBLISHED" }, select: { id: true } });
  if (!product) throw new Error("UNAVAILABLE");

  const cart = await getOrCreateCart(userId);

  const variant = variantId
    ? await prisma.productVariant.findFirst({ where: { id: variantId, productId, isActive: true } })
    : null;
  if (variantId && !variant) throw new Error("UNAVAILABLE");

  if (variant) {
    const available = variant.stock - variant.reservedStock;
    if (available < quantity) {
      throw new Error("INSUFFICIENT_STOCK");
    }
  }

  const existing = await prisma.cartItem.findFirst({
    where: { cartId: cart.id, productId, variantId: variantId ?? null, savedForLater: false },
  });

  if (existing) {
    return prisma.cartItem.update({
      where: { id: existing.id },
      data: { quantity: existing.quantity + quantity },
    });
  }

  return prisma.cartItem.create({
    data: { cartId: cart.id, productId, variantId, quantity },
  });
}

export async function updateCartItemQuantity(userId: string, itemId: string, quantity: number) {
  const cart = await prisma.cart.findUnique({ where: { userId } });
  if (!cart) throw new Error("CART_NOT_FOUND");

  const item = await prisma.cartItem.findFirst({ where: { id: itemId, cartId: cart.id } });
  if (!item) throw new Error("ITEM_NOT_FOUND");

  return prisma.cartItem.update({ where: { id: itemId }, data: { quantity } });
}

export async function removeCartItem(userId: string, itemId: string) {
  const cart = await prisma.cart.findUnique({ where: { userId } });
  if (!cart) throw new Error("CART_NOT_FOUND");

  return prisma.cartItem.deleteMany({ where: { id: itemId, cartId: cart.id } });
}

export async function getCartTotals(userId: string) {
  const cart = await getOrCreateCart(userId);

  const subtotal = cart.items.reduce((sum, item) => sum + getUnitPrice(item.product, item.variant) * item.quantity, 0);

  return { subtotal, itemCount: cart.items.reduce((n, i) => n + i.quantity, 0) };
}
