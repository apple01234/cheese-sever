import type { NextConfig } from "next";

// Netlify 등 정적 호스팅에 그대로 올릴 수 있도록 정적 export(out/)로 빌드합니다.
// (정적 export는 cacheComponents / partialPrefetching을 지원하지 않습니다.)
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
