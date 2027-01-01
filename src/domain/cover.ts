import type { CategoryCode } from "./category";
import type { IsoDate } from "./date";
import type { Uuid } from "./id";
import type { RoleCode } from "./role";

// Один запис «хто що робив». Одна людина на кількох ролях — кілька Credit;
// кілька людей на одній ролі — теж кілька Credit. Ніяких винятків.
export type Credit = {
  readonly role: RoleCode;
  // Посилання на Member за id, як зовнішній ключ у базі.
  // Тип тут не може перевірити, що такий учасник існує: це зробить data-шар під час збірки.
  readonly memberId: Uuid;
};

export type Cover = {
  readonly id: Uuid;
  // Частина адреси: /covers/<slug>.
  readonly slug: string;
  // «Назва — Джерело» на сторінці: "Example Song — Example Anime OP".
  readonly title: string;
  // Вільний текст: франшиза, виконавець, тип пісні (OP, ED, OST) — як у Notion.
  readonly source: string;
  // Лише ID відео ("dQw4w9WgXcQ"), не повне посилання: з ID збираємо і вбудоване відео, і превʼю.
  readonly youtubeId: string;
  // Опційне посилання на оригінал. Не завжди YouTube, тому повний URL.
  readonly originalUrl?: string;
  readonly publishedAt: IsoDate;
  readonly categories: readonly CategoryCode[];
  // Шлях до котика від кореня сайту, наприклад "/covers/example-song.webp".
  readonly catImagePath: string;
  // Порядок тут не важливий: на сторінці сортуємо за ROLE_ORDER.
  readonly credits: readonly Credit[];
};
