import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typedRoutes: true,
  reactCompiler: true,
  transpilePackages: ["@nole-app/api", "@nole-app/auth", "@nole-app/db"],
  serverExternalPackages: ["@prisma/client", "prisma", "@prisma/adapter-pg"],
  experimental: {
    optimizePackageImports: ["@chakra-ui/react"],
  },
};

export default nextConfig;
