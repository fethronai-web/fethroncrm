import type { NextConfig } from "next";

const config: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Keep the dev badge out of the sidebar.
  devIndicators: { position: "bottom-right" },
  experimental: {
    // Fast local dev: compiled modules are cached on disk, so a restart doesn't recompile every page.
    // (On by default in Next 16.5; set explicitly so it survives upgrades.)
    turbopackFileSystemCacheForDev: true,
  },
};

export default config;
