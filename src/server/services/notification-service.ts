import { prisma } from "@/lib/db/prisma";
import { formatPrice } from "@/lib/utils";

/**
 * New-order alerts for the store owner, sent as a WhatsApp message via CallMeBot.
 * Configured entirely through environment variables (set in Vercel):
 *   OWNER_WHATSAPP_PHONE   e.g. +94772918753 (the number that receives alerts)
 *   CALLMEBOT_APIKEY       the key CallMeBot sends after the one-time activation
 * When either is missing, alerts are skipped and orders still go through normally.
 */
export async function notifyNewOrder(orderId: string) {
  const phone = process.env.OWNER_WHATSAPP_PHONE?.trim();
  const apiKey = process.env.CALLMEBOT_APIKEY?.trim();
  if (!phone || !apiKey) return;

  try {
    const order = await prisma.order.findUnique({
      where: { id: orderId },
      include: { items: true, shippingAddress: true, user: { select: { email: true } } },
    });
    if (!order) return;

    const a = order.shippingAddress;
    const email = order.user?.email ?? order.guestEmail;
    const lines = [
      `🛍️ New order ${order.orderNumber}`,
      `Total: ${formatPrice(Number(order.total))} (${order.paymentMethod === "COD" ? "Cash on delivery" : order.paymentMethod})`,
      ...order.items.map((i) => `• ${i.quantity} × ${i.productName}${i.variantLabel ? ` (${i.variantLabel})` : ""}`),
      a && `👤 ${a.fullName} · ${a.phone}`,
      a && `📍 ${[a.line1, a.line2, a.city, a.state].filter(Boolean).join(", ")}`,
      email && `✉️ ${email}`,
      `🚚 ${order.shippingMethod} delivery`,
    ].filter(Boolean);

    const url = new URL("https://api.callmebot.com/whatsapp.php");
    url.searchParams.set("phone", phone.replace(/[^\d+]/g, ""));
    url.searchParams.set("apikey", apiKey);
    url.searchParams.set("text", lines.join("\n").trim());

    const res = await fetch(url, { signal: AbortSignal.timeout(15_000) });
    if (!res.ok) console.error(`[notify] WhatsApp alert for ${order.orderNumber} failed: HTTP ${res.status}`);
  } catch (err) {
    console.error("[notify] WhatsApp alert failed:", err instanceof Error ? err.message : err);
  }
}
