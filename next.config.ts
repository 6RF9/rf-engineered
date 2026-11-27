import type { NextConfig } from "next";

/**
 * Static export: the site builds to plain HTML/CSS/JS in /out and can be
 * hosted anywhere (Vercel, Netlify, GitHub Pages, S3, cPanel).
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
  poweredByHeader: false,
};

export default nextConfig;
