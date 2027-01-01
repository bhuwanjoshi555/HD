/** @type {import('next').NextConfig} */
const staticExport = process.env.CF_PAGES === "1" || process.env.HD_STATIC_EXPORT === "1";

/** @type {import('next').NextConfig} */
const nextConfig = staticExport
  ? {
      output: "export",
      images: { unoptimized: true },
    }
  : {
      async redirects() {
        return [
          {
            source: "/category/summit-classics",
            destination: "/category/mountain-chronicles",
            permanent: true,
          },
        ];
      },
    };
export default nextConfig;
