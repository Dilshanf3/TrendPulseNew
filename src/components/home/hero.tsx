import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type HeroProps = {
  title: string | null;
  subtitle: string | null;
  link: string | null;
  images: { url: string; altText: string | null }[];
  showSaleLink: boolean;
  /** Small line above the headline, e.g. a seasonal message. */
  eyebrow?: string;
  /** Optional photo filling the text side (e.g. a seasonal backdrop); text switches to light colours. */
  backdrop?: { url: string; alt: string };
};

/** Uses the active HERO banner from admin when there is one; otherwise brand copy over product photos. */
export function Hero({ title, subtitle, link, images, showSaleLink, eyebrow = "New season collection", backdrop }: HeroProps) {
  const [main, secondary] = images;

  return (
    <section className="container-page grid items-stretch gap-10 pb-16 pt-8 sm:pt-12 lg:grid-cols-2 lg:gap-16 lg:pb-24">
      <div
        className={cn(
          "relative order-2 flex flex-col justify-center lg:order-1",
          backdrop && "min-h-[28rem] overflow-hidden rounded-2xl bg-[#1c1a17] p-8 sm:p-12 lg:min-h-0"
        )}
      >
        {backdrop && (
          <>
            <Image src={backdrop.url} alt={backdrop.alt} fill priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/10" />
          </>
        )}

        <div className={cn("relative", backdrop && "mt-auto")}>
          <p className={cn("mb-4 text-sm font-medium", backdrop ? "text-[#f7d88a]" : "text-accent-strong")}>{eyebrow}</p>
          <h1
            className={cn(
              "font-display text-[2.75rem] leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl",
              backdrop ? "text-white" : "text-foreground"
            )}
          >
            {title ?? (
              <>
                Effortless style,
                <br />
                <span className={cn("italic", backdrop ? "text-[#f7d88a]" : "text-accent")}>every day.</span>
              </>
            )}
          </h1>
          <p className={cn("mt-6 max-w-md text-base sm:text-lg", backdrop ? "text-white/85" : "text-muted")}>
            {subtitle ?? "Considered essentials and fresh-season pieces — delivered to your door, with cash on delivery."}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className={cn(backdrop && "bg-white text-foreground hover:bg-white/90")}>
              <Link href={link ?? "/new-in"}>{link ? "Shop now" : "Shop new arrivals"}</Link>
            </Button>
            {showSaleLink && (
              <Button
                asChild
                size="lg"
                variant="outline"
                className={cn(backdrop && "border-white/70 bg-transparent text-white hover:border-white hover:bg-white/10")}
              >
                <Link href="/sale">Explore the sale</Link>
              </Button>
            )}
          </div>
        </div>
      </div>

      {main && (
        <div className="relative order-1 lg:order-2">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-surface-muted sm:aspect-[5/4] lg:aspect-[4/5]">
            <Image src={main.url} alt={main.altText ?? ""} fill priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
          </div>
          {secondary && (
            <div className="absolute -bottom-6 -left-6 hidden aspect-[3/4] w-40 overflow-hidden rounded-xl border-4 border-background bg-surface-muted shadow-lg xl:block">
              <Image src={secondary.url} alt="" fill sizes="160px" className="object-cover" />
            </div>
          )}
        </div>
      )}
    </section>
  );
}
