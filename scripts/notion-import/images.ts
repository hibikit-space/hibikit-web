// Стискає картинки у WebP і кладе в public/.

import { join } from "node:path";

import sharp from "sharp";

import type { ImageJob } from "./read-export.ts";

const QUALITY = 80;

// Котики мають бути квадратними, щоб рівно стояли в сітці. Кілька неквадратних не обрізаємо,
// а доповнюємо прозорими полями.
export async function compressCats(jobs: readonly ImageJob[], maxSize: number): Promise<void> {
  for (const { from, to } of jobs) {
    const { width, height } = await sharp(from).metadata();
    const side = Math.min(maxSize, Math.max(width, height));
    await sharp(from)
      .resize(side, side, { fit: "contain", background: "transparent" })
      .webp({ quality: QUALITY })
      .toFile(join("public", to));
  }
}

// Маскоти лишають свої пропорції.
export async function compressMascots(jobs: readonly ImageJob[], maxSize: number): Promise<void> {
  for (const { from, to } of jobs) {
    await sharp(from)
      .resize(maxSize, maxSize, { fit: "inside", withoutEnlargement: true })
      .webp({ quality: QUALITY })
      .toFile(join("public", to));
  }
}
