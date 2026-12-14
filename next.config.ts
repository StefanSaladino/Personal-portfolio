import type { NextConfig } from "next";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { join } from "node:path";

function hasOriginalPortrait() {
  try {
    const bytes = readFileSync(join(process.cwd(), "public/work-media/about-portrait.jpeg"));
    return createHash("sha256").update(bytes).digest("hex") === "22203e7ec7596d5aa13b5e4a941eedd1b89f1e3e713cfb6f40372e67ef63c8e4";
  } catch {
    return false;
  }
}

const nextConfig: NextConfig = {
  output: "export",
  env: { NEXT_PUBLIC_ABOUT_PORTRAIT: String(hasOriginalPortrait()) },
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
