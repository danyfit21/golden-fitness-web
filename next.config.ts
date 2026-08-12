import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Todo el material propio ya se sirve en WebP desde /public; AVIF se
    // genera al vuelo para los navegadores que lo aceptan.
    formats: ["image/avif", "image/webp"],
    qualities: [72, 82],
  },
  // El 3D y el drawer se cargan aparte; el paquete de three no debe entrar en
  // el bundle inicial.
  experimental: {
    optimizePackageImports: ["gsap"],
  },
};

export default nextConfig;
