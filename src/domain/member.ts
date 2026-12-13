import type { DayMonth } from "./date";
import type { Uuid } from "./id";

export type MemberStatus = "active" | "former" | "guest" | "outsource";

export type Member = {
  readonly id: Uuid;
  // Частина адреси: /members/<slug>. Лише латиниця, цифри й дефіси.
  readonly slug: string;
  readonly name: string;
  // Шлях до власного маскота від кореня сайту, наприклад "/members/example.webp".
  // Немає власного — поля немає, і стандартного маскота підставляє UI.
  readonly iconPath?: string;
  // Зберігаємо, але поки ніде не показуємо.
  readonly status: MemberStatus;
  // Поле є в моделі, але в публічному репозиторії дат не зберігаємо:
  // з git-історії їх уже не прибрати. Заповнимо на етапі 2, з бази.
  readonly birthday?: DayMonth;
};
