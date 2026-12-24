
// RemotePatterns:
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "m.media-amazon.com",
      },
      {
        protocol: "https",
        hostname: "cdn.hatchards.co.uk",
      },
      {
        protocol: "https",
        hostname: "www.eden.co.uk",
      },
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
        pathname: '/images/**',
      }, 
      { 
        protocol: "https", 
        hostname: "images-eu.bookshop.org", 
      },
      { protocol: "https", 
        hostname: "encrypted-tbn0.gstatic.com", 
      }
    ],
  },
};

export default nextConfig;
