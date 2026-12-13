import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    // Оптимізація картинок у next/image потребує сервера, а в нас статика.
    // Картинки стискаємо самі заздалегідь (WebP), тож віддаємо їх як є.
    unoptimized: true,
  },
};

export default nextConfig;
