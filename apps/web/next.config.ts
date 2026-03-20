import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  typedRoutes: true,
  reactCompiler: true,
  transpilePackages: ["@nole-app/api", "@nole-app/auth", "@nole-app/db"],
  serverExternalPackages: ["@prisma/client", "prisma", "@prisma/adapter-pg"],
  async rewrites() {
    return [
      {
        source: "/api/trpc/:path*",
        destination: `${process.env.NEXT_PUBLIC_SERVER_URL}/api/trpc/:path*`,
      },
      {
        source: "/api/auth/:path*",
        destination: `${process.env.NEXT_PUBLIC_SERVER_URL}/api/auth/:path*`,
      },
    ];
  },
  experimental: {
    turbopackFileSystemCacheForDev: true,
    optimizePackageImports: ["@chakra-ui/react"],
  },
};

export default nextConfig;
