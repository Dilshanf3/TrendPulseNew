import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { guestCartLineSchema } from "@/lib/validations/cart";
import { resolveGuestCart } from "@/server/services/cart-service";

const bodySchema = z.object({ items: z.array(guestCartLineSchema).max(50) });

/** Prices a signed-out shopper's bag. Read-only — nothing is stored. */
export async function POST(req: NextRequest) {
  const parsed = bodySchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  return NextResponse.json({ items: await resolveGuestCart(parsed.data.items) });
}
