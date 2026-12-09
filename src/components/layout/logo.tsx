import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { SITE } from "@/config/site";
import monogram from "../../../public/images/brand/tp-monogram.png";

/** Brand mark: the gold "TP" monogram from the TrendPulse logo, plus the serif wordmark. */
export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" aria-label={`${SITE.name} home`} className={cn("inline-flex shrink-0 items-center gap-2.5", className)}>
      <Image src={monogram} alt="" priority className="h-9 w-auto sm:h-10" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-xl font-semibold tracking-tight text-foreground sm:text-[22px]">
          Trend<span className="text-accent">Pulse</span>
        </span>
        <span className="mt-1 hidden text-[9px] font-medium uppercase tracking-[0.22em] text-accent-strong sm:block">
          {SITE.tagline}
        </span>
      </span>
    </Link>
  );
}
