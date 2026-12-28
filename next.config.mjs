/** @type {import('next').NextConfig} */
const nextConfig = {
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
