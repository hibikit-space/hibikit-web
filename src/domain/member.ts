import type { DayMonth } from "./date";
import type { Uuid } from "./id";

export type MemberStatus = "active" | "former" | "guest" | "outsource";

export type Member = {
  readonly id: Uuid;
  // Частина адреси: /members/<slug>. Лише латиниця, цифри й дефіси.
  readonly slug: string;
  readonly name: string;
  // Шлях до іконки від кореня сайту, наприклад "/members/example.png".
  readonly iconPath?: string;
  // Зберігаємо, але поки ніде не показуємо.
  readonly status: MemberStatus;
  readonly birthday?: DayMonth;
};
