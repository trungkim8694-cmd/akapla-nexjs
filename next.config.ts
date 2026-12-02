import type { NextConfig } from "next";

const isCfExport =
  process.env.CF_PAGES_EXPORT === "true" || process.env.CF_PAGES === "1";

const nextConfig: NextConfig = {
  ...(isCfExport ? { output: "export", trailingSlash: false } : {}),
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
