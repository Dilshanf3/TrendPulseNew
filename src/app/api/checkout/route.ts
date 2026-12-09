import { NextRequest, NextResponse, after } from "next/server";
import { auth } from "@/lib/auth";
import { checkoutSchema } from "@/lib/validations/cart";
import { createOrderFromCart } from "@/server/services/order-service";
import { notifyNewOrder } from "@/server/services/notification-service";

export async function POST(req: NextRequest) {
  const session = await auth();
  const userId = session?.user?.id ?? null;

  const body = await req.json().catch(() => null);
  const parsed = checkoutSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Invalid checkout data" }, { status: 400 });
  }

  // Signed-in shoppers check out their saved bag; guests send the bag from their browser.
  const guestItems = userId ? [] : (parsed.data.items ?? []);
  if (!userId && guestItems.length === 0) {
    return NextResponse.json({ error: "Your bag is empty" }, { status: 400 });
  }

  try {
    const order = await createOrderFromCart(userId, guestItems, parsed.data);

    // Tell the store owner without making the shopper wait for it.
    after(() => notifyNewOrder(order.id));

    return NextResponse.json(
      {
        orderId: order.id,
        orderNumber: order.orderNumber,
        total: Number(order.total),
        items: order.items.map((i) => ({
          name: i.productName,
          variant: i.variantLabel,
          quantity: i.quantity,
          price: Number(i.price),
        })),
      },
      { status: 201 }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : "";
    if (message === "EMPTY_CART") {
      return NextResponse.json({ error: "Your bag is empty" }, { status: 400 });
    }
    if (message.startsWith("INSUFFICIENT_STOCK")) {
      return NextResponse.json({ error: `Not enough stock for ${message.split(":")[1] ?? "an item"}` }, { status: 409 });
    }
    if (message.startsWith("UNAVAILABLE")) {
      return NextResponse.json({ error: `${message.split(":")[1]} is no longer available` }, { status: 409 });
    }
    return NextResponse.json({ error: "Could not process your order" }, { status: 500 });
  }
}
