/** Static export: `npm run build` writes a site to /out that any host can serve. */
const nextConfig = {
  output: "export",
  images: { unoptimized: true },
  assetPrefix: process.env.ASSET_PREFIX || undefined,
};

export default nextConfig;
