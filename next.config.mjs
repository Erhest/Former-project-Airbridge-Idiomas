/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        domains: ['https://airbridge.com.br'],
    },
    reactStrictMode: false,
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