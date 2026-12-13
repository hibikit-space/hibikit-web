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

// Групи ролей, у порядку показу на сторінці.
export const ROLE_GROUP_ORDER = ["text", "vocals", "sound", "visual"] as const;

export type RoleGroupCode = (typeof ROLE_GROUP_ORDER)[number];

// До якої групи належить кожна роль. Група — властивість ролі, в даних її не зберігаємо.
// Record вимагає всі ролі: нова роль без групи — помилка компіляції.
export const ROLE_GROUP: Record<RoleCode, RoleGroupCode> = {
  translation: "text",
  literalTranslation: "text",
  editing: "text",
  vocals: "vocals",
  backingVocals: "vocals",
  choir: "vocals",
  tuning: "sound",
  timing: "sound",
  harmonyArrangement: "sound",
  mixing: "sound",
  instrumental: "sound",
  guitar: "sound",
  art: "visual",
  animation: "visual",
  video: "visual",
  coverArt: "visual",
};
