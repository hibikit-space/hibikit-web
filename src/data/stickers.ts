export type StickerPack = {
  // Адреса набору в Telegram.
  readonly url: string;
  readonly title: string;
  // Рядок про авторів, дослівно як його написала команда.
  readonly credit: string;
  // Один стікер із набору. Розміри потрібні браузеру, щоб наперед зайняти місце.
  readonly image: { readonly src: string; readonly width: number; readonly height: number };
};

// Порядок тут — порядок на сторінці.
export const STICKER_PACKS: readonly StickerPack[] = [
  {
    url: "https://t.me/addstickers/Hibi_stickers_by_fStikBot",
    title: "Hibi",
    credit: "by JayNay",
    image: { src: "/home/stickers/hibi.webp", width: 339, height: 360 },
  },
  {
    url: "https://t.me/addstickers/Everyday_Hibikit_Chibi",
    title: "Everyday Hibikit Chibi",
    credit: "by KsenaKot&Tako",
    image: { src: "/home/stickers/everyday.webp", width: 301, height: 360 },
  },
  {
    url: "https://t.me/addstickers/Hibiki_jam",
    title: "Hibiki_jam",
    credit: "by lichtenray, LiRen, Мольфарів Бриль, finerienn, AriannaFray and Iruu",
    image: { src: "/home/stickers/jam.webp", width: 269, height: 360 },
  },
  {
    url: "https://t.me/addstickers/Das_Geschenk_by_fStikBot",
    title: "Das Geschenk",
    credit: "by JayNay (на замовлення нашого фаната)",
    image: { src: "/home/stickers/geschenk.webp", width: 348, height: 309 },
  },
  {
    url: "https://t.me/addstickers/hibichibi",
    title: "Hibi Chibi",
    credit: "by youwii",
    image: { src: "/home/stickers/chibi.webp", width: 359, height: 360 },
  },
  {
    url: "https://t.me/addstickers/Hibihryvnya",
    title: "Hibihryvnya",
    credit: "by Iruu&KsenaKot",
    image: { src: "/home/stickers/hryvnya.webp", width: 360, height: 188 },
  },
];
