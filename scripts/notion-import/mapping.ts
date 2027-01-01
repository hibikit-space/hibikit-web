// Словники «як називається в Notion → наш код» і поправки до помилок експорту.

import type { CategoryCode } from "../../src/domain/category.ts";
import type { MemberStatus } from "../../src/domain/member.ts";
import type { RoleCode } from "../../src/domain/role.ts";

// Record<RoleCode, …> вимагає всі ролі: забути якусь не дасть компілятор.
export const ROLE_COLUMNS: Record<RoleCode, string> = {
  translation: "Переклад",
  literalTranslation: "Дослівний переклад",
  editing: "Редактура",
  vocals: "Вокал",
  backingVocals: "Бек-вокал",
  choir: "Хор",
  tuning: "Тюн",
  timing: "Тайм",
  harmonyArrangement: "Розбір гармоній",
  mixing: "Зведення",
  instrumental: "Інструментал",
  guitar: "Гітара",
  art: "Арт",
  animation: "Анімація",
  video: "Відео",
  coverArt: "Обкладинки",
};

export const CATEGORIES: Readonly<Record<string, CategoryCode>> = {
  ANIME: "anime",
  Vocaloid: "vocaloid",
  GAMES: "games",
  "K-POP": "kpop",
  CARTOONS: "cartoons",
  POP: "pop",
  MUSICALS: "musicals",
  "J-POP": "jpop",
  RWBY: "rwby",
  "Belle: Ryuu to Sobakasu no Hime": "belle",
  // Власних кодів поки не мають. Категорії перегрупуємо пізніше, за плейлистами YouTube.
  "Attack on Titan": "anime",
  "ORIGINAL SONG": "other",
  Eurovision: "other",
};

export const STATUSES: Readonly<Record<string, MemberStatus>> = {
  "Активний учасник": "active",
  "Колишній учасник": "former",
  "Запрошений виконавець": "guest",
  Аутсорс: "outsource",
};

// Стандартний маскот: у Notion його копії стоять у тих, хто ще не має власного.
// Впізнаємо за відбитком (SHA-256) вмісту файлу; таких файлів три.
export const DEFAULT_MASCOT_HASHES: ReadonlySet<string> = new Set([
  "60346fac251ed1d945a706a4ed002316e1c8469464e080a58c964d2bd2d757af",
  "cd91ebea67460b1f8c9d25844777021302b4547c98049e11b32f4baae7a7e841",
  "e7a4fcb2581ef6f6839e4fbb6822b0d897afccc89afa571f1de31de19ed33b3a",
]);

// Поправки: ключ — назва сторінки в Notion (з прибраними зайвими пробілами), значення — що замінити.
// Погоджено з Натою 2027-01-01.
export type Correction = {
  readonly slug?: string;
  readonly title?: string;
  readonly source?: string;
  readonly categories?: readonly CategoryCode[];
};

export const CORRECTIONS: Readonly<Record<string, Correction>> = {
  "Aishiteitanoni — MARETU": { title: "Aishiteitanoni" },
  "Hard Drive remix — Undertale": { title: "Hard Drive remix" },
  "Saigo no Kyojin — Attack on Titan": { source: "Attack on Titan Final Chapter OP" },
  "Dive To World — Katekyō Hitman Reborn!": { title: "Dive to World" }, // як на YouTube
  "I can’t decide — Scissor Sisters": { source: "Scissor Sisters" },
  "Ｗ●ＲＫ — Jigokuraku OP1": { slug: "work-jigokuraku-op1" }, // коло замість літери "O"
  "Spiral — Mushoku Tensei OP": { categories: ["anime"] },
  "Kamisama Hajimemashita — Kamisama Kiss OP": { categories: ["anime"] },
  "Зродились ми великої години — Гімн ОУН УПА": { categories: ["other"] },
  "March of the Ukrainian Army — Гімн ОУН": { categories: ["other"] },
};
