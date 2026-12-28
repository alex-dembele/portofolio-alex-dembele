import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Other lockfiles higher up the tree would otherwise be picked as the root.
  turbopack: { root: __dirname },
};

export default nextConfig;
