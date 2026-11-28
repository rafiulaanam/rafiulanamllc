import { siteConfig } from "@dropx/config/site";
import { cn } from "@dropx/lib/utils";
import Image from "next/image";
import Link from "next/link";

export function BrandCredit({ className, showDistributor = true }: {
  className?: string;
  showDistributor?: boolean;
}) {
  return (
    <p className={cn("text-xs text-muted-foreground", className)}>
      Designed &amp; developed by{" "}
      <a
        href={siteConfig.developer.url}
        target="_blank"
        rel="noopener"
        className="font-semibold text-brand transition-colors hover:text-brand/80 hover:underline"
      >
        {siteConfig.developer.name}
      </a>
      {showDistributor && <>
        {" "} &bull; Distributed by{" "}
        <a
          href={siteConfig.distributor.url}
          target="_blank"
          rel="noopener"
          className="font-semibold text-brand transition-colors hover:text-brand/80 hover:underline"
        >
          {siteConfig.distributor.name}
        </a>
      </>}
    </p>
  );
}

export function Footer({ brand }: {
  brand?: { name: string; image: string; profile?: { name: string; href: string } };
}) {
  return (
    <footer className="mt-8 flex flex-col gap-2 border-t border-border/80 pt-4 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
      <span className="flex items-center gap-2">
        {brand && <Image src={brand.image} width={24} height={24} alt="" className="shrink-0 rounded bg-white" />}
        <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span>
            &copy; {new Date().getFullYear()}{" "}
            {brand ? <strong className="font-semibold text-foreground">{brand.name}</strong> : <>{siteConfig.name} v{siteConfig.version}</>}
          </span>
          {brand?.profile && <>
            <span aria-hidden="true">·</span>
            <Link href={brand.profile.href} className="font-semibold text-foreground underline-offset-4 hover:underline">
              {brand.profile.name}
            </Link>
          </>}
        </span>
      </span>
      <BrandCredit showDistributor={!brand} />
    </footer>
  );
}
