import type { ImageAsset } from "./image";

export type StickerPack = {
  // Адреса набору в Telegram. Вона ж відрізняє набори один від одного.
  readonly url: string;
  // Назва — така сама, як у Telegram.
  readonly title: string;
  // Рядок про авторів, дослівно як його написала команда.
  readonly credit: string;
  // Один стікер із набору.
  readonly image: ImageAsset;
};
