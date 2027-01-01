// Картинка з папки public/. Розміри потрібні, щоб браузер наперед зайняв місце
// і сторінка не стрибала, поки картинка вантажиться.
export type ImageAsset = {
  // Шлях від кореня сайту, наприклад "/home/stickers/example.webp".
  readonly src: string;
  readonly width: number;
  readonly height: number;
};
