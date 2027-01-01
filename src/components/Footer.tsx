import Link from "next/link";
import {
  BookOpen,
  Code2,
  Globe,
  Mail,
  MessageSquare,
  Rss,
  Share2,
  Video,
} from "lucide-react";
import { siteConfig, type SocialLink } from "@config";
import { SiteLogo } from "./SiteLogo";

function SocialIcon({ name }: { name: SocialLink["icon"] }) {
  switch (name) {
    case "code":
      return <Code2 className="h-4 w-4" />;
    case "video":
      return <Video className="h-4 w-4" />;
    case "message":
      return <MessageSquare className="h-4 w-4" />;
    case "mail":
      return <Mail className="h-4 w-4" />;
    case "rss":
      return <Rss className="h-4 w-4" />;
    case "book":
      return <BookOpen className="h-4 w-4" />;
    case "share":
      return <Share2 className="h-4 w-4" />;
    default:
      return <Globe className="h-4 w-4" />;
  }
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="no-print border-t border-border bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand summary */}
          <div className="lg:col-span-2">
            <SiteLogo />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              {siteConfig.footer.summary}
            </p>
            <p className="mt-4 text-sm text-muted">
              Contact:{" "}
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="font-medium text-fg underline decoration-border underline-offset-4 transition-colors hover:text-primary"
              >
                {siteConfig.contact.email}
              </a>
            </p>
            {siteConfig.socialLinks.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-2">
                {siteConfig.socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-bg text-muted transition-colors hover:border-primary hover:text-primary"
                    aria-label={social.name}
                    title={social.name}
                  >
                    <SocialIcon name={social.icon} />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Link columns */}
          {siteConfig.footer.columns.map((column) => (
            <div key={column.heading}>
              <h2 className="text-sm font-semibold text-fg">{column.heading}</h2>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted transition-colors hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-border pt-6 text-xs text-muted sm:flex-row sm:items-center">
          <p>
            © {year} {siteConfig.footer.copyrightHolder}. All rights reserved.
          </p>
          <p>Progress and bookmarks are stored locally in your browser.</p>
        </div>
      </div>
    </footer>
  );
}
