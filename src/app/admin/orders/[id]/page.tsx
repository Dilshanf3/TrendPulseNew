import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { prisma } from "@/lib/db/prisma";
import { formatPrice } from "@/lib/utils";
import { formatPhone, telLink, whatsappLink } from "@/lib/contact";
import { FALLBACK_IMAGE } from "@/lib/image-pool";
import { OrderStatusSelect } from "@/components/admin/order-status-select";

const card = "rounded-sm border border-admin-border bg-admin-surface p-5 shadow-sm";
const cardTitle = "mb-4 text-xs font-bold uppercase tracking-wide text-admin-text-muted";

export default async function AdminOrderDetailPage(props: PageProps<"/admin/orders/[id]">) {
  const { id } = await props.params;
  const order = await prisma.order.findUnique({
    where: { id },
    include: {
      shippingAddress: true,
      user: { select: { name: true, email: true } },
      payment: true,
      items: {
        include: { product: { select: { slug: true, images: { orderBy: { sortOrder: "asc" }, take: 1, select: { url: true } } } } },
      },
    },
  });
  if (!order) notFound();

  const a = order.shippingAddress;
  const email = order.user?.email ?? order.guestEmail;
  const name = a?.fullName ?? order.user?.name ?? "Customer";
  const placedAt = order.createdAt.toLocaleString("en-LK", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Colombo" });
  const addressLines = a ? [a.line1, a.line2, a.city, [a.state, a.postalCode].filter(Boolean).join(" "), a.country].filter(Boolean) : [];

  const greeting = `Hi ${name.split(" ")[0]}, this is TrendPulse about your order ${order.orderNumber}.`;

  const rows = [
    { label: "Subtotal", value: formatPrice(Number(order.subtotal)) },
    { label: `Delivery (${order.shippingMethod})`, value: Number(order.shippingFee) === 0 ? "Free" : formatPrice(Number(order.shippingFee)) },
    ...(Number(order.discount) > 0
      ? [{ label: `Discount${order.couponCode ? ` (${order.couponCode})` : ""}`, value: `−${formatPrice(Number(order.discount))}` }]
      : []),
  ];

  return (
    <div className="p-6">
      <Link href="/admin/orders" className="mb-4 inline-flex items-center gap-1.5 text-sm text-admin-text-muted hover:text-admin-text">
        <ArrowLeft className="h-4 w-4" /> All orders
      </Link>

      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-admin-text">Order #{order.orderNumber}</h1>
          <p className="mt-1 text-sm text-admin-text-muted">
            Placed {placedAt} · {order.user ? "Registered customer" : "Guest checkout"}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold uppercase text-admin-text-muted">Status</span>
          <OrderStatusSelect orderId={order.id} status={order.status} />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_22rem]">
        <div className="flex flex-col gap-6">
          <section className={card}>
            <h2 className={cardTitle}>Items ({order.items.reduce((n, i) => n + i.quantity, 0)})</h2>
            <ul className="divide-y divide-admin-border">
              {order.items.map((item) => (
                <li key={item.id} className="flex items-center gap-4 py-3 first:pt-0 last:pb-0">
                  <div className="relative h-16 w-12 shrink-0 overflow-hidden rounded-sm bg-admin-bg">
                    <Image src={item.image ?? item.product.images[0]?.url ?? FALLBACK_IMAGE} alt="" fill sizes="48px" className="object-cover" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <Link href={`/products/${item.product.slug}`} target="_blank" className="font-medium text-admin-text hover:underline">
                      {item.productName}
                    </Link>
                    {item.variantLabel && <p className="text-sm text-admin-text-muted">{item.variantLabel}</p>}
                  </div>
                  <div className="text-right text-sm">
                    <p className="text-admin-text-muted">
                      {item.quantity} × {formatPrice(Number(item.price))}
                    </p>
                    <p className="font-semibold text-admin-text">{formatPrice(Number(item.price) * item.quantity)}</p>
                  </div>
                </li>
              ))}
            </ul>

            <dl className="mt-4 flex flex-col gap-2 border-t border-admin-border pt-4 text-sm">
              {rows.map((r) => (
                <div key={r.label} className="flex justify-between text-admin-text-muted">
                  <dt>{r.label}</dt>
                  <dd>{r.value}</dd>
                </div>
              ))}
              <div className="flex justify-between border-t border-admin-border pt-2 text-base font-bold text-admin-text">
                <dt>Total</dt>
                <dd>{formatPrice(Number(order.total))}</dd>
              </div>
            </dl>
          </section>

          {order.notes && (
            <section className={card}>
              <h2 className={cardTitle}>Customer note</h2>
              <p className="whitespace-pre-line text-sm text-admin-text">{order.notes}</p>
            </section>
          )}
        </div>

        <div className="flex flex-col gap-6">
          <section className={card}>
            <h2 className={cardTitle}>Customer</h2>
            <p className="text-base font-semibold text-admin-text">{name}</p>
            <ul className="mt-3 flex flex-col gap-2.5 text-sm">
              {a?.phone && (
                <li className="flex items-center gap-2 text-admin-text">
                  <Phone className="h-4 w-4 text-admin-text-muted" />
                  <a href={telLink(a.phone)} className="hover:underline">
                    {formatPhone(a.phone)}
                  </a>
                </li>
              )}
              <li className="flex items-center gap-2 text-admin-text">
                <Mail className="h-4 w-4 text-admin-text-muted" />
                {email ? (
                  <a href={`mailto:${email}`} className="break-all hover:underline">
                    {email}
                  </a>
                ) : (
                  <span className="text-admin-text-muted">No email given</span>
                )}
              </li>
            </ul>
            {a?.phone && (
              <div className="mt-4 grid grid-cols-2 gap-2">
                <a
                  href={telLink(a.phone)}
                  className="inline-flex h-9 items-center justify-center gap-1.5 rounded-sm border border-admin-border text-sm font-medium text-admin-text hover:bg-admin-bg"
                >
                  <Phone className="h-4 w-4" /> Call
                </a>
                <a
                  href={whatsappLink(a.phone, greeting)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center justify-center gap-1.5 rounded-sm bg-[#25D366] text-sm font-medium text-white hover:bg-[#1ebe5b]"
                >
                  <MessageCircle className="h-4 w-4" /> WhatsApp
                </a>
              </div>
            )}
          </section>

          <section className={card}>
            <h2 className={cardTitle}>Delivery address</h2>
            {a ? (
              <div className="flex gap-2 text-sm text-admin-text">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-admin-text-muted" />
                <address className="not-italic leading-relaxed">
                  <span className="font-medium">{a.fullName}</span>
                  {addressLines.map((line, i) => (
                    <span key={i} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </div>
            ) : (
              <p className="text-sm text-admin-text-muted">No address recorded.</p>
            )}
          </section>

          <section className={card}>
            <h2 className={cardTitle}>Payment & delivery</h2>
            <dl className="flex flex-col gap-2 text-sm">
              <div className="flex justify-between">
                <dt className="text-admin-text-muted">Payment</dt>
                <dd className="text-admin-text">{order.paymentMethod === "COD" ? "Cash on delivery" : order.paymentMethod}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-admin-text-muted">Payment status</dt>
                <dd className="text-admin-text">{order.paymentStatus}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-admin-text-muted">Delivery</dt>
                <dd className="text-admin-text">{order.shippingMethod}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-admin-text-muted">Amount to collect</dt>
                <dd className="font-semibold text-admin-text">
                  {order.paymentMethod === "COD" && order.paymentStatus !== "PAID" ? formatPrice(Number(order.total)) : "—"}
                </dd>
              </div>
            </dl>
          </section>
        </div>
      </div>
    </div>
  );
}
