/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    appDir: true,
  },
  images: {
    domains: ['localhost', 'api.zapptrax.com'],
  },
  env: {
    CUSTOM_KEY: 'ZappTrax',
  },
}

module.exports = nextConfig