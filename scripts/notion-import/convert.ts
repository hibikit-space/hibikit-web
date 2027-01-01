// Перетворення «текст з експорту Notion → наші типи». Лише чисті функції: нічого не читають
// з диска й не пишуть, тому їх легко тестувати (як мапери в data-шарі).
//
// Якщо значення незрозуміле, функція повертає undefined, а не вгадує. Далі це йде у звіт.

import type { IsoDate } from "../../src/domain/date.ts";
import type { Uuid } from "../../src/domain/id.ts";

// ─── CSV ─────────────────────────────────────────────────────────────────

// Рядок таблиці: назва колонки → значення.
export type CsvRow = Readonly<Record<string, string>>;

// Просто розрізати текст за комами не можна: значення в лапках може містити коми,
// переноси рядків і подвоєні лапки ("" означає одну "). Тому йдемо посимвольно.
export function parseCsv(text: string): CsvRow[] {
  const table: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let insideQuotes = false;

  const source = text.replace(/^\uFEFF/, ""); // невидима мітка на початку файлу (BOM)
  for (let i = 0; i < source.length; i++) {
    const char = source.charAt(i);
    if (insideQuotes) {
      if (char !== '"') cell += char;
      else if (source.charAt(i + 1) === '"') {
        cell += '"';
        i++;
      } else insideQuotes = false;
    } else if (char === '"') insideQuotes = true;
    else if (char === ",") {
      row.push(cell);
      cell = "";
    } else if (char === "\n") {
      row.push(cell);
      table.push(row);
      row = [];
      cell = "";
    } else if (char !== "\r") cell += char;
  }
  // Останній рядок, якщо файл не закінчується переносом.
  if (cell !== "" || row.length > 0) table.push([...row, cell]);

  const [header = [], ...rows] = table;
  return rows.map((cells) =>
    Object.fromEntries(header.map((name, index) => [name, cells[index] ?? ""])),
  );
}

// ─── Прості значення ─────────────────────────────────────────────────────

// Нерозривні й подвійні пробіли → звичайний один, краї обрізаємо. Самі слова не чіпаємо.
export function cleanText(value: string): string {
  return value.replace(/\s+/g, " ").trim();
}

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

// "October 12, 2025" → "2025-10-12"
export function parseNotionDate(value: string): IsoDate | undefined {
  const match = /^([A-Z][a-z]+) (\d{1,2}), (\d{4})$/.exec(cleanText(value));
  const [, monthName = "", day = "", year = ""] = match ?? [];
  const month = MONTHS.indexOf(monthName) + 1;
  if (month === 0) return undefined;
  // as: компілятор не знає, що padStart дав саме цифри. Перевірили регулярним виразом вище.
  return `${year}-${String(month).padStart(2, "0")}-${day.padStart(2, "0")}` as IsoDate;
}

// Notion пише ID без дефісів, ми зберігаємо канонічний вигляд UUID.
export function toUuid(hex: string): Uuid | undefined {
  const match = /^([0-9a-f]{8})([0-9a-f]{4})([0-9a-f]{4})([0-9a-f]{4})([0-9a-f]{12})$/.exec(hex);
  return match === null ? undefined : (match.slice(1).join("-") as Uuid);
}

// Прибирає з посилання на оригінал зайве. Незрозуміле лишає як є: його зловить перевірка даних.
export function cleanOriginalUrl(value: string): string | undefined {
  const text = cleanText(value);
  if (text === "") return undefined;
  if (!URL.canParse(text)) return text;

  let url = new URL(text);
  // Посилання, скопійоване з опису відео: YouTube ховає справжню адресу в параметр q.
  const target = url.searchParams.get("q");
  if (url.hostname === "www.youtube.com" && url.pathname === "/redirect" && target !== null) {
    url = new URL(target);
  }
  // «t=0s» — «з нульової секунди», нічого не змінює; si і pp — мітки YouTube, звідки взяли посилання.
  if (/^0s?$/.test(url.searchParams.get("t") ?? "")) url.searchParams.delete("t");
  url.searchParams.delete("si");
  url.searchParams.delete("pp");
  return url.href;
}

// ─── Зв'язки й відео ─────────────────────────────────────────────────────

// Клітинка-зв'язок: «Нік (https://app.notion.com/p/Nik-<id>?pvs=21), Інший (https://…)».
// Беремо лише ID. undefined — у клітинці є посилання, з якого ID не дістати.
export function parseRelationIds(cell: string): Uuid[] | undefined {
  const urls = cell.match(/https:\/\/[^)\s]+/g) ?? [];
  if (urls.length === 0) return cleanText(cell) === "" ? [] : undefined;
  const ids = urls.map((url) => toUuid(/([0-9a-f]{32})(?:\?|$)/.exec(url)?.[1] ?? ""));
  // filter не звузив би тип сам: «id is Uuid» пояснює компілятору, що undefined тут уже немає.
  const known = ids.filter((id): id is Uuid => id !== undefined);
  return known.length === ids.length ? known : undefined;
}

// Усі різні відео YouTube на сторінці, крім оригіналу (він записаний окремим рядком «Оригінал: …»).
export function findVideoIds(pageMarkdown: string): string[] {
  const body = pageMarkdown.replace(/^Оригінал:.*$/gm, "");
  const links = body.matchAll(
    /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/g,
  );
  return [...new Set([...links].map((link) => link[1] ?? ""))];
}

// Картинка сторінки з HTML-експорту. Лише з шапки: нижче трапляються іконки інших сторінок.
// Адреса закодована двічі: спершу як HTML, потім як URL. Розкодовуємо в тому ж порядку.
export function findPageIcon(pageHtml: string): string | undefined {
  const src = /<div class="page-header-icon[^"]*"><img class="icon" src="([^"]+)"/.exec(pageHtml)?.[1];
  if (src === undefined || src.startsWith("http")) return undefined;
  const url = src
    .replace(/&#x([0-9a-f]+);/gi, (_, code: string) => String.fromCodePoint(parseInt(code, 16)))
    .replace(/&#(\d+);/g, (_, code: string) => String.fromCodePoint(Number(code)))
    .replaceAll("&quot;", '"')
    .replaceAll("&amp;", "&");
  return decodeURIComponent(url);
}

// ─── Slug ────────────────────────────────────────────────────────────────

// Транслітерація за постановою КМУ № 55 (та сама, що в закордонних паспортах).
const CYRILLIC: Readonly<Record<string, string>> = {
  а: "a", б: "b", в: "v", г: "h", ґ: "g", д: "d", е: "e", є: "ie", ж: "zh", з: "z",
  и: "y", і: "i", ї: "i", й: "i", к: "k", л: "l", м: "m", н: "n", о: "o", п: "p",
  р: "r", с: "s", т: "t", у: "u", ф: "f", х: "kh", ц: "ts", ч: "ch", ш: "sh", щ: "shch",
  ь: "", ю: "iu", я: "ia",
};
// На початку слова ці літери пишуться інакше: «Юля» → yulia.
const CYRILLIC_AT_START: Readonly<Record<string, string>> = {
  є: "ye", ї: "yi", й: "y", ю: "yu", я: "ya",
};

// "Example Song" → "example-song". undefined — є літера, яку не вміємо записати латиницею.
export function toSlug(value: string): string | undefined {
  const latin = value
    .normalize("NFKC") // повноширинні японські «Ａ» → звичайні "A"
    .toLowerCase()
    .replace(/['’ʼ`]/g, "") // апостроф не розриває слово: "can't" → "cant"
    .replaceAll("зг", "zgh")
    .replace(/(?<!\p{L})[єїйюя]/gu, (letter) => CYRILLIC_AT_START[letter] ?? letter)
    .replace(/[а-яєіїґ]/g, (letter) => CYRILLIC[letter] ?? letter)
    .normalize("NFD") // "é" → "e" + окремий значок наголосу…
    .replace(/\p{M}/gu, ""); // …який прибираємо
  if (/[^\P{L}a-z]/u.test(latin)) return undefined;
  const slug = latin.replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return slug === "" ? undefined : slug;
}
