import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  redirects() {
    return [
      {
        source: "/blog/aakru-village-explained-the-strategic-location-story-behind-dholera-estates",
        destination: "/blog/akru-village-dholera-location-connectivity-near-dsir",
        statusCode: 301,
      },
      {
        source: "/blog/how-to-buy-your-first-residential-plot-near-dholera-sir-for-under-rs-15-lakhs-step-by-step-2026-guide",
        destination: "/blog/how-to-buy-your-first-plot-near-dholera-sir-for-under-15-lakhs-2026-complete-guide",
        statusCode: 301,
      },
      {
        source: "/blog/plots-in-akru-near-ahmedabad-dholera-expressway",
        destination: "/blog/plots-in-akru-dholera-cher-road",
        statusCode: 301,
      },
      {
        source: "/blog/what-s-driving-investor-interest-in-dholera-smart-city-2025-2026",
        destination: "/blog/why-are-people-actually-buying-residential-plots-in-dholera-smart-city",
        statusCode: 301,
      },
      {
        source: "/blog/how-does-land-near-smart-cities-appreciate-data-from-5-indian-infrastructure-corridors",
        destination: "/blog/buffer-zone-effect-how-land-near-smart-cities-appreciates",
        statusCode: 301,
      },
      {
        source: "/blog/na-plots-near-dholera-sir-meaning-documents",
        destination: "/blog/na-approved-vs-non-na-plot-in-dholera-which-one-should-you-actually-buy",
        statusCode: 301,
      },
      {
        source: "/blog/how-to-invest-safely-in-dholera-sir-step-by-step-guide",
        destination: "/blog/7-red-flags-to-avoid-when-buying-land-near-dholera-sir-a-buyer-protection-guide",
        statusCode: 301,
      },
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "www.dholeraestates.com",
          },
        ],
        destination: "https://dholeraestates.com/:path*",
        permanent: true,
      },
    ];
  },
  images: {
    localPatterns: [
      { pathname: "/images/**", search: "" },
      { pathname: "/api/blog-media" },
    ],
  },
};
export default nextConfig;
