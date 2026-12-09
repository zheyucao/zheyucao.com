// @ts-check
import { writeFile } from "node:fs/promises";
import { fileURLToPath, URL } from "node:url";

import { defineConfig } from "astro/config";

import icon from "astro-icon";

import mdx from "@astrojs/mdx";

import UnoCSS from "@unocss/astro";

const RESUME_PDF = "https://assets.zheyucao.com/ZheyuCao_Resume_zh-cn.pdf?v=20261210";

/**
 * Single source of truth for short links that point at the hosted résumé PDF.
 * `/resume/pdf` is the canonical path (matches the extensionless `/resume` route);
 * `/pdf` is the short form and `/resume.pdf` predates it, kept so already-shared
 * links keep working.
 */
const redirects = {
  "/resume/pdf": RESUME_PDF,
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
        // Cloudflare matches `_redirects` patterns exactly, so `/pdf` would miss
        // `/pdf/` and fall through to the meta-refresh fallback page (200).
        .flatMap(([from, to]) => [
          `${from} ${to} 301`,
          `${from.replace(/\/$/, "")}/ ${to} 301`,
        ])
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
