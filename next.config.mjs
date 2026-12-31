/** Static export: `npm run build` writes a site to /out that any host can serve. */
const nextConfig = {
  output: "export",
  devIndicators: false, // no "N" badge in the corner during `npm run dev`
  images: { unoptimized: true },
  assetPrefix: process.env.ASSET_PREFIX || undefined,
};

export default nextConfig;
