import type { ImageAsset } from "./image";

// Один зі способів задонатити. Тексти — дослівно від команди.
export type DonationOption = {
  readonly url: string;
  readonly title: string;
  // Виділений рядок перед основним текстом, є не в усіх.
  readonly lead?: string;
  // "\n" — перенос рядка.
  readonly text: string;
  readonly image: ImageAsset & {
    // Картинка розрахована на темне тло (за замовчуванням — на біле).
    readonly onDark?: boolean;
  };
};
