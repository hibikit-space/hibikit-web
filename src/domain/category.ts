export const CATEGORY_CODES = [
  "anime",
  "vocaloid",
  "games",
  "kpop",
  "cartoons",
  "pop",
  "musicals",
  "jpop",
  // Франшизи, з яких стільки каверів, що вони стали окремими категоріями. (буде доповнюватись)
  "rwby",
  "belle",
  // Для каверів, що не вписуються в жодну категорію.
  "other",
] as const;

export type CategoryCode = (typeof CATEGORY_CODES)[number];
