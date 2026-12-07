// @ts-check
import { writeFile } from "node:fs/promises";
import { fileURLToPath, URL } from "node:url";

import { defineConfig } from "astro/config";

import icon from "astro-icon";

import mdx from "@astrojs/mdx";

import UnoCSS from "@unocss/astro";

const RESUME_PDF = "https://assets.zheyucao.com/ZheyuCao_Resume_zh-cn.pdf";

/**
 * Single source of truth for short links.
 * `/pdf` and `/resume.pdf` both point at the hosted résumé PDF.
 */
const redirects = {
  "/pdf": RESUME_PDF,
  "/resume.pdf": RESUME_PDF,
};

/**
 * Cloudflare Pages answers requests from `_redirects` at the CDN edge (a real 301),
 * but it knows nothing about Astro's `redirects` option, which only emits
 * meta-refresh fallback pages for hosts that ignore the file.
 * Deriving the file from the config keeps both in sync with zero manual upkeep.
 *
 * @returns {import("astro").AstroIntegration}
 */
const cloudflareRedirects = () => ({
  name: "cloudflare-redirects",
  hooks: {
    "astro:build:done": async ({ dir }) => {
      const body = Object.entries(redirects)
        .map(([from, to]) => `${from} ${to} 301`)
        .join("\n");
      await writeFile(
        fileURLToPath(new URL("_redirects", dir)),
        `${body}\n`,
        "utf8"
      );
    },
  },
});

// https://astro.build/config
export default defineConfig({
  integrations: [icon(), mdx(), UnoCSS(), cloudflareRedirects()],
  prefetch: true,
  redirects,
});
