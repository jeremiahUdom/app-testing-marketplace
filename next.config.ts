import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  allowedDevOrigins: [
    "https://nat-screenshots-circumstances-mic.trycloudflare.com"
  ],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      },
      {
        protocol: "https",
        hostname: "api.dicebear.com",
      },
      {
        protocol: "https",
        hostname: "wdobgnwpxukddvoritwb.supabase.co",
        pathname: "/storage/v1/object/public/campaign-icons/**"
      },
      {
        protocol: "https",
        hostname: "placehold.co",
      },

    ]
  },
};

export default nextConfig;
