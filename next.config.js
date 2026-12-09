const basePath = process.env.NODE_ENV === 'production' && process.env.VERCEL !== '1'
  ? '/wisdom-portfolio'
  : ''

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
    domains: ['images.unsplash.com'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
  basePath,
  assetPrefix: basePath,
}

module.exports = nextConfig
