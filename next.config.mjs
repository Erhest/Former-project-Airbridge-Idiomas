/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'airbridge.com.br',
            },
            // Adicione mais padrões conforme necessário
        ],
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