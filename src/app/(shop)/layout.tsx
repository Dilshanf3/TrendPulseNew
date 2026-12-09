import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { CartDrawer } from "@/components/cart/cart-drawer";
import { Snowfall } from "@/components/seasonal/christmas";
import { getSeasonalTheme } from "@/lib/seasonal";
import { connection } from "next/server";

export default async function ShopLayout({ children }: { children: React.ReactNode }) {
  // Render per request so date-based seasonal decorations switch on/off without a redeploy.
  await connection();

  return (
    <>
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
      <CartDrawer />
      {getSeasonalTheme() === "christmas" && <Snowfall />}
    </>
  );
}
