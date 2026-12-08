import type { NextConfig } from 'next'

// Static export: the site is served by a plain file server (Caddy on the
// Homedroid phone), so there is no Node runtime. `trailingSlash` makes every
// page build to <route>/index.html, which file servers resolve natively.
const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
}

export default nextConfig
