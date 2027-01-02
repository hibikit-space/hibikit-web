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
  // Якщо це друга персона тієї самої людини — id її основного запису (як nullable foreign key
  // на ту саму таблицю). У кавері завжди стоїть та персона, яку підписано на YouTube.
  // Не для зміненого ніка: там один запис із теперішнім іменем.
  readonly personaOf?: Uuid;
  // Зберігаємо, але поки ніде не показуємо.
  readonly status: MemberStatus;
  // Поле є в моделі, але в публічному репозиторії дат не зберігаємо:
  // з git-історії їх уже не прибрати. Заповнимо на етапі 2, з бази.
  readonly birthday?: DayMonth;
};
