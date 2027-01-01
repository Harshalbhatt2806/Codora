import { siteConfig, type ThemePalette } from "@config";

function paletteToVars(palette: ThemePalette): string {
  return [
    `--color-bg: ${palette.bg};`,
    `--color-surface: ${palette.surface};`,
    `--color-surface-elevated: ${palette.surfaceElevated};`,
    `--color-border: ${palette.border};`,
    `--color-text: ${palette.text};`,
    `--color-muted: ${palette.muted};`,
    `--color-primary: ${palette.primary};`,
    `--color-primary-fg: ${palette.primaryFg};`,
    `--color-secondary: ${palette.secondary};`,
    `--color-secondary-fg: ${palette.secondaryFg};`,
    `--color-accent: ${palette.accent};`,
    `--color-accent-fg: ${palette.accentFg};`,
  ].join("\n  ");
}

/**
 * Generates CSS custom properties directly from `site.config.ts`.
 * Editing colors or fonts in `site.config.ts` updates the entire app.
 */
export function buildThemeCss(): string {
  const lightVars = paletteToVars(siteConfig.colors.light);
  const darkVars = paletteToVars(siteConfig.colors.dark);
  return `
:root {
  ${lightVars}
  --font-heading: ${siteConfig.fonts.heading};
  --font-body: ${siteConfig.fonts.body};
  --font-mono: ${siteConfig.fonts.mono};
}

.dark {
  ${darkVars}
}
`.trim();
}
