import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "bsonlinecourse.blob.core.windows.net",
        port: "",
        pathname: "/**", // This allows all images from this storage account
      },
    ],
  },
};

export default nextConfig;
