import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  webpack(config) {
    config.module.rules.push({
      test: /\.svg$/i,
      issuer: /\.[jt]sx?$/,
      use: ['@svgr/webpack'],
    });

    return config;
  },

  env: {
    VERCEL_ENV: process.env.VERCEL_ENV,
    API_BASE_URL: process.env.API_BASE_URL,
    NEXTAUTH_URL: process.env.NEXTAUTH_URL,
    AUTH_SECRET: process.env.NEXTAUTH_SECRET,
  },

};

export default nextConfig;
