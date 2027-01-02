import Link from "next/link";
import { siteConfig } from "@config";

export function SiteLogo({ compact = false }: { compact?: boolean }) {
  return (
    <Link
      href="/"
      className="group inline-flex items-center gap-2.5 font-heading font-bold tracking-tight text-fg focus:outline-none"
      aria-label={`${siteConfig.siteName} home`}
    >
      {siteConfig.logo.imageUrl ? (
        <img
          src={siteConfig.logo.imageUrl}
          alt={siteConfig.logo.imageAlt}
          className="h-9 w-auto rounded-lg object-contain"
        />
      ) : (
        <span
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-semibold shadow-sm transition-transform duration-200 group-hover:scale-105"
          style={{
            background: "linear-gradient(135deg, var(--color-primary), var(--color-secondary))",
            color: "var(--color-primary-fg)",
          }}
        >
          {siteConfig.logo.shortMark}
        </span>
      )}
      {!compact && (
        <span className="truncate text-base sm:text-lg">{siteConfig.logo.text}</span>
      )}
    </Link>
  );
}
