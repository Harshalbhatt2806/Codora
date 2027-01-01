import type { Metadata } from "next";
import Script from "next/script";
import { siteConfig } from "@config";
import { buildThemeCss } from "@/lib/theme";
import { THEME_KEY } from "@/lib/storage";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ProgressProvider } from "@/components/ProgressProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { AdSlot } from "@/components/AdSlot";
import { PageTransition } from "@/components/PageTransition";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.siteName} — Programming Tutorials & Roadmaps`,
    template: `%s | ${siteConfig.siteName}`,
  },
  description: siteConfig.siteDescription,
  metadataBase: new URL(siteConfig.siteUrl),
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('${THEME_KEY}');
    var def = '${siteConfig.defaultTheme}';
    var dark = saved === 'dark' || (!saved && (def === 'dark' || (def === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches)));
    if (dark) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const themeCss = buildThemeCss();
  const hasAdsClient = Boolean(siteConfig.ads.enabled && siteConfig.ads.clientId);

  return (
    <html lang={siteConfig.defaultLocale} suppressHydrationWarning>
      <head>
        <style id="site-config-theme" dangerouslySetInnerHTML={{ __html: themeCss }} />
        {siteConfig.fonts.googleFontsQuery && (
          <>
            <link rel="preconnect" href="https://fonts.googleapis.com" />
            <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
            <link
              rel="stylesheet"
              href={`https://fonts.googleapis.com/css2?${siteConfig.fonts.googleFontsQuery}`}
            />
          </>
        )}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="flex min-h-screen flex-col bg-bg text-fg antialiased">
        {hasAdsClient && (
          <Script
            id="ads-loader"
            strategy="afterInteractive"
            async
            crossOrigin="anonymous"
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${siteConfig.ads.clientId}`}
          />
        )}
        <ThemeProvider>
          <ProgressProvider>
            <Header />
            {/* Ad placement below the header — hidden unless ad ID is set in site.config.ts */}
            <AdSlot slot="headerBanner" />
            <main className="flex-1">
              <PageTransition>{children}</PageTransition>
            </main>
            {/* Ad placement above the footer — hidden unless ad ID is set in site.config.ts */}
            <AdSlot slot="footerBanner" />
            <Footer />
          </ProgressProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
