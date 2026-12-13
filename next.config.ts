import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    // Оптимізація картинок у next/image потребує сервера, а в нас статика.
    // Картинки віддаємо як є, тож стискаємо їх самі заздалегідь: маскоти вже у WebP,
    // котики поки PNG (~450 КБ), формат вирішимо в ADR про арти перед імпортом.
    unoptimized: true,
  },
};

export default nextConfig;
