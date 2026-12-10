/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  experimental: {
    serverComponentsExternalPackages: ['@wix/sdk', '@wix/ecom'],
  },
};

module.exports = nextConfig;
