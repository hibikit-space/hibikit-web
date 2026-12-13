// Дата у форматі ISO: "2025-10-12". Template literal type — шаблон рядка на рівні типів.
// Він ловить грубі помилки ("12.10.2025" не пройде), але "2025-13-45" пропустить:
// точну перевірку зробимо під час збірки, в data-шарі.
export type IsoDate = `${number}-${number}-${number}`;

export type Month = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;

// День народження без року: учасники давали лише день і місяць.
export type DayMonth = {
  readonly day: number;
  readonly month: Month;
};
