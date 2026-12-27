import type { NextConfig } from "next";

const MCP_BACKEND = (process.env.MCP_BACKEND_URL || "").replace(/\/$/, "");

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async rewrites() {
    if (!MCP_BACKEND) return [];
    return [
      { source: "/mcp", destination: `${MCP_BACKEND}/mcp` },
      { source: "/mcp/:path*", destination: `${MCP_BACKEND}/mcp/:path*` },
      { source: "/skills", destination: `${MCP_BACKEND}/skills` },
      { source: "/health", destination: `${MCP_BACKEND}/health` },
    ];
  },
};

export default nextConfig;
