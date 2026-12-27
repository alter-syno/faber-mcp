import type { NextConfig } from "next";

const MCP_BACKEND = (
  process.env.NEXT_PUBLIC_MCP_ORIGIN || "https://fabermcp-jqic.onrender.com"
).replace(/\/$/, "");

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
    return [
      { source: "/mcp", destination: `${MCP_BACKEND}/mcp` },
      { source: "/mcp/:path*", destination: `${MCP_BACKEND}/mcp/:path*` },
      { source: "/skills", destination: `${MCP_BACKEND}/skills` },
      { source: "/health", destination: `${MCP_BACKEND}/health` },
    ];
  },
};

export default nextConfig;
