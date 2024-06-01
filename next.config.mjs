/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        domains: ['https://airbridge.com.br'],
    },
    reactStrictMode: false,
}

module.exports = {
    async rewrites() {
        return [
            {
                source: '/classroom',
                destination: '/classroom',
            },
        ]
    },
}

export default nextConfig