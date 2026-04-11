/** @type {import('next').NextConfig} */
const nextConfig = {
  // Evita caché de Webpack corrupta en `next dev` si usas `npm run dev:webpack`
  webpack: (config, { dev }) => {
    if (dev) {
      config.cache = false;
    }
    return config;
  },
};

export default nextConfig;
