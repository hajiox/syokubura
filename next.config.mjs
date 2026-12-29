/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
 
  // 西会津味噌ラーメンのLP（public/nishiaizumiso の静的ページ）
  async rewrites() {
    return [{ source: '/nishiaizumiso', destination: '/nishiaizumiso/index.html' }]
  },

  eslint: {
    ignoreDuringBuilds: true,
  },
}

export default nextConfig
