// Усі ролі в тому порядку, в якому їх показуємо на сторінці каверу.
// Текст → Вокал → Звук → Візуал.
export const ROLE_ORDER = [
  // Текст
  "translation", // Переклад
  "literalTranslation", // Дослівний переклад
  "editing", // Редактура
  // Вокал
  "vocals", // Вокал
  "backingVocals", // Бек-вокал
  "choir", // Хор
  // Звук
  "tuning", // Тюн
  "timing", // Тайм
  "harmonyArrangement", // Розбір гармоній
  "mixing", // Зведення
  "instrumental", // Інструментал
  "guitar", // Гітара
  // Візуал
  "art", // Арт
  "animation", // Анімація
  "video", // Відео
  "coverArt", // Обкладинки
] as const;

export type RoleCode = (typeof ROLE_ORDER)[number];
