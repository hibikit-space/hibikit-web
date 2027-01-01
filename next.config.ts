import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    // Оптимізація картинок у next/image потребує сервера, а в нас статика.
    // Картинки віддаємо як є, тож стискаємо їх самі заздалегідь (ADR-0006).
    unoptimized: true,
  },
};

export default nextConfig;
