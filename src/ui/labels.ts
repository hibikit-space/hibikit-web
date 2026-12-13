import type { CategoryCode } from "@/domain/category";
import type { MemberStatus } from "@/domain/member";
import type { RoleCode, RoleGroupCode } from "@/domain/role";

export const ROLE_LABELS: Record<RoleCode, string> = {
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
  video: "Відео",
  coverArt: "Обкладинки",
  animation: "Анімація",
};

export const ROLE_GROUP_LABELS: Record<RoleGroupCode, string> = {
  text: "Текст",
  vocals: "Вокал",
  sound: "Звук",
  visual: "Візуал",
};

export const CATEGORY_LABELS: Record<CategoryCode, string> = {
  anime: "ANIME",
  vocaloid: "Vocaloid",
  games: "GAMES",
  kpop: "K-POP",
  cartoons: "CARTOONS",
  pop: "POP",
  musicals: "MUSICALS",
  jpop: "J-POP",
  rwby: "RWBY",
  belle: "Belle: Ryuu to Sobakasu no Hime",
  other: "OTHER",
};

export const MEMBER_STATUS_LABELS: Record<MemberStatus, string> = {
  active: "Активний учасник",
  former: "Колишній учасник",
  guest: "Запрошений виконавець",
  outsource: "Аутсорс",
};
