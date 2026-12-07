/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "res.cloudinary.com", pathname: "/**" },
      { protocol: "https", hostname: "img.clerk.com", pathname: "/**" },
    ],
  },
  async redirects() {
    return [
      { source: "/all-products", destination: "/shop", permanent: true },
      { source: "/ShopWomen", destination: "/shop/women", permanent: true },
      { source: "/ShopMen", destination: "/shop/men", permanent: true },
      { source: "/ContactUs", destination: "/contact", permanent: true },
      { source: "/SizeGuide", destination: "/size-guide", permanent: true },
      { source: "/TrackOrder", destination: "/track-order", permanent: true },
      { source: "/Personalization", destination: "/made-to-measure", permanent: true },
      { source: "/LoginSignUp", destination: "/", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
