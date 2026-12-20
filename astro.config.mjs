// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Fonts are self-hosted from the installed @fontsource packages (no CDN).
// Only the weights used in Figma and only the latin subset are loaded,
// since the site content is Indonesian/English.
const latinRange = [
  'U+0000-00FF', 'U+0131', 'U+0152-0153', 'U+02BB-02BC', 'U+02C6', 'U+02DA', 'U+02DC',
  'U+0304', 'U+0308', 'U+0329', 'U+2000-206F', 'U+20AC', 'U+2122', 'U+2191', 'U+2193',
  'U+2212', 'U+2215', 'U+FEFF', 'U+FFFD',
];

/**
 * @param {string} pkg Fontsource package folder name, e.g. "inter"
 * @param {number[]} weights
 */
const fontsourceLatin = (pkg, weights) => ({
  variants: /** @type {[any, ...any[]]} */ (weights.map((weight) => ({
    src: [`@fontsource/${pkg}/files/${pkg}-latin-${weight}-normal.woff2`],
    weight,
    style: 'normal',
    display: 'swap',
    unicodeRange: latinRange,
  }))),
});

export default defineConfig({
  redirects: { '/proyek': '/projects' },
  vite: { plugins: [tailwindcss()] },
  // Case study code blocks. The default github-dark renders comments at about 3:1;
  // every token colour of github-light-default is at least 4.5:1 on its white background.
  markdown: { shikiConfig: { theme: 'github-light-default' } },
  fonts: [
    {
      name: 'Space Grotesk',
      cssVariable: '--font-space-grotesk',
      provider: fontProviders.local(),
      options: fontsourceLatin('space-grotesk', [700]),
      fallbacks: ['sans-serif'],
    },
    {
      name: 'Inter',
      cssVariable: '--font-inter',
      provider: fontProviders.local(),
      options: fontsourceLatin('inter', [400, 500, 600]),
      fallbacks: ['sans-serif'],
    },
    {
      name: 'JetBrains Mono',
      cssVariable: '--font-jetbrains-mono',
      provider: fontProviders.local(),
      options: fontsourceLatin('jetbrains-mono', [500]),
      fallbacks: ['monospace'],
    },
  ],
});
