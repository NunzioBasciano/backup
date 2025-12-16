/** @type {import('next').NextConfig} */

const { version } = require("./package.json");

const nextConfig = {
  publicRuntimeConfig: {
    version,
  },

  webpack(config) {
    config.module.rules.push({
      test: /\.svg$/i,
      issuer: /\.[jt]sx?$/,
      use: ["@svgr/webpack"],
    });

    return config;
  },
};

module.exports = nextConfig;
