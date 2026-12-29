import type { NextConfig } from "next";
const staticExport = process.env.STATIC_EXPORT === "true";
const nextConfig: NextConfig = {
  poweredByHeader: false,
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
  ...(staticExport ? { output: "export", trailingSlash: true } : {}),
  images: { formats: ["image/avif", "image/webp"], unoptimized: staticExport },
  ...(!staticExport && {
    async headers() {
      return process.env.NEXT_PUBLIC_ALLOW_INDEXING !== "true"
        ? [
            {
              source: "/:path*",
              headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }],
            },
          ]
        : [];
    },
  }),
};
export default nextConfig;
