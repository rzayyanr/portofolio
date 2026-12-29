import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Tidak ada loader eksternal; semua gambar lokal di /public
  },
  experimental: {
    // Root layout berada di segmen dinamis [locale]; halaman 404 global
    // menangani notFound() dari route mana pun dengan HTML & metadata sendiri.
    globalNotFound: true,
  },
};

export default nextConfig;
