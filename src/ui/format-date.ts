import type { IsoDate } from "@/domain/date";

// Intl.DateTimeFormat — вбудований у JS форматер дат з усіма мовами (як DateTimeFormatter у Java).
// timeZone: "UTC" — щоб дата не з'їхала на день через часовий пояс машини, яка збирає сайт.
const formatter = new Intl.DateTimeFormat("uk", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

// "2025-10-12" → "12 жовтня 2025".
// Стандартний формат дає "12 жовтня 2025 р.", тому беремо лише частини (день, місяць, рік)
// і складаємо самі, без "р.".
export function formatDate(date: IsoDate): string {
  const [year, month, day] = date.split("-").map(Number);
  const parts = formatter.formatToParts(new Date(Date.UTC(year ?? 0, (month ?? 1) - 1, day ?? 1)));
  const part = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((p) => p.type === type)?.value ?? "";
  return `${part("day")} ${part("month")} ${part("year")}`;
}
