import type { NextConfig } from "next";

// GitHub Pages serves a project site from /<repository-name>. Set NEXT_PUBLIC_BASE_PATH
// (for example "/rancontrol-site") at build time; leave it empty for a custom domain or local preview.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
};

export default nextConfig;
