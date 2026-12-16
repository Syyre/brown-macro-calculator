import { networkInterfaces } from "node:os";

import type { NextConfig } from "next";

// This machine's own addresses, e.g. 127.0.0.1 and the WSL IP. Without these the
// dev server only fully works on localhost: elsewhere the page shows up but its
// JavaScript never starts, so buttons do nothing. Only affects `next dev`.
const ownAddresses = Object.values(networkInterfaces()).flatMap(
  (addresses) =>
    addresses?.filter((a) => a.family === "IPv4").map((a) => a.address) ?? [],
);

const nextConfig: NextConfig = {
  allowedDevOrigins: ownAddresses,
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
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
