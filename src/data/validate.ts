import { existsSync } from "node:fs";
import { join } from "node:path";

import { CATEGORY_CODES } from "@/domain/category";
import type { Cover } from "@/domain/cover";
import type { DonationOption } from "@/domain/donation-option";
import type { Member } from "@/domain/member";
import { ROLE_ORDER } from "@/domain/role";
import type { StickerPack } from "@/domain/sticker-pack";

// Перевірки даних, яких не може зробити TypeScript.
// Типи ловлять форму («тут має бути рядок»), а тут перевіряємо зміст:
// чи існує учасник, чи є такий день у місяці, чи лежить картинка на диску.
//
// Частина перевірок дублює типи (коди ролей і категорій). Це навмисно:
// коли дані прийдуть з GraphQL, компілятор їх уже не побачить, а ці перевірки — так.
//
// Функція не кидає помилку на першій проблемі, а збирає всі:
// краще одразу побачити список з п'яти помилок, ніж лагодити їх по одній.

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/; // "korean-tea": латиниця, цифри, дефіси між ними
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const YOUTUBE_ID = /^[A-Za-z0-9_-]{11}$/;
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

// Індекс 0 — січень. Лютий — 29: день народження без року може бути 29 лютого.
const DAYS_IN_MONTH = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31] as const;

const ROLE_SET: ReadonlySet<string> = new Set(ROLE_ORDER);
const CATEGORY_SET: ReadonlySet<string> = new Set(CATEGORY_CODES);

// Усі дані сайту разом. Об'єкт, а не чотири параметри підряд: імена не дають їх переплутати
// (у TypeScript немає іменованих аргументів, як у Kotlin).
export type SiteData = {
  readonly covers: readonly Cover[];
  readonly members: readonly Member[];
  readonly stickerPacks: readonly StickerPack[];
  readonly donationOptions: readonly DonationOption[];
};

// fileExists — залежність, передана параметром (DI на бідних): у збірці перевіряємо справжні
// файли в public/, а в тестах підставляємо фейк і не залежимо від картинок на диску.
export function validateData(
  { covers, members, stickerPacks, donationOptions }: SiteData,
  fileExists: (path: string) => boolean = publicFileExists,
): string[] {
  const errors: string[] = [];

  // ─── Учасники ──────────────────────────────────────────────────────────
  for (const id of findDuplicates(members.map((m) => m.id))) {
    errors.push(`Кілька учасників з id ${id}`);
  }
  for (const slug of findDuplicates(members.map((m) => m.slug))) {
    errors.push(`Кілька учасників зі slug "${slug}"`);
  }

  const membersById = new Map(members.map((m) => [m.id, m]));

  for (const member of members) {
    const where = `Учасник "${member.slug}"`;
    if (!UUID.test(member.id)) errors.push(`${where}: id не схожий на UUID: ${member.id}`);
    if (!SLUG.test(member.slug)) errors.push(`${where}: некоректний slug`);
    // else if: для імені з самих пробілів достатньо однієї помилки, а не двох.
    if (member.name.trim() === "") errors.push(`${where}: порожнє ім'я`);
    else if (member.name !== member.name.trim()) errors.push(`${where}: пробіли на краях імені`);
    if (member.iconPath !== undefined && !fileExists(member.iconPath)) {
      errors.push(`${where}: немає файлу іконки ${member.iconPath}`);
    }
    if (member.personaOf !== undefined) {
      const main = membersById.get(member.personaOf);
      if (main === undefined) {
        errors.push(`${where}: персона неіснуючого учасника ${member.personaOf}`);
      } else if (main.personaOf !== undefined) {
        // Ланцюжків не буває: усі персони людини вказують на один основний запис.
        // Сюди ж потрапляє учасник, що вказує сам на себе.
        errors.push(`${where}: "${main.slug}" — не основний запис, а теж персона`);
      }
    }
    if (member.birthday !== undefined) {
      const { day, month } = member.birthday;
      const maxDay = DAYS_IN_MONTH[month - 1];
      // Місяць обмежено типом, але дані з GraphQL тип не перевіряє — тому maxDay теж може бути undefined.
      if (maxDay === undefined || !Number.isInteger(day) || day < 1 || day > maxDay) {
        errors.push(`${where}: такого дня народження не буває: ${day}.${month}`);
      }
    }
  }

  // ─── Кавери ────────────────────────────────────────────────────────────
  const memberIds = new Set(members.map((m) => m.id));

  for (const id of findDuplicates(covers.map((c) => c.id))) {
    errors.push(`Кілька каверів з id ${id}`);
  }
  for (const slug of findDuplicates(covers.map((c) => c.slug))) {
    errors.push(`Кілька каверів зі slug "${slug}"`);
  }
  // Новий кавер зазвичай роблять копією сусіднього. Так ловимо поле, яке забули змінити.
  // Спільний оригінал — не помилка: буває кавер і ремікс на ту саму пісню.
  for (const youtubeId of findDuplicates(covers.map((c) => c.youtubeId))) {
    errors.push(`Кілька каверів з тим самим відео ${youtubeId}`);
  }
  for (const path of findDuplicates(covers.map((c) => c.catImagePath))) {
    errors.push(`Кілька каверів з тим самим котиком ${path}`);
  }

  for (const cover of covers) {
    const where = `Кавер "${cover.slug}"`;
    if (!UUID.test(cover.id)) errors.push(`${where}: id не схожий на UUID: ${cover.id}`);
    if (!SLUG.test(cover.slug)) errors.push(`${where}: некоректний slug`);
    if (cover.title.trim() === "") errors.push(`${where}: порожня назва`);
    else if (cover.title !== cover.title.trim()) errors.push(`${where}: пробіли на краях назви`);
    if (cover.source.trim() === "") errors.push(`${where}: порожнє джерело`);
    else if (cover.source !== cover.source.trim()) errors.push(`${where}: пробіли на краях джерела`);
    if (!YOUTUBE_ID.test(cover.youtubeId)) {
      errors.push(`${where}: youtubeId має бути 11 символів, а не "${cover.youtubeId}"`);
    }
    if (cover.originalUrl !== undefined && !isHttpsUrl(cover.originalUrl)) {
      errors.push(`${where}: оригінал — не https-посилання: ${cover.originalUrl}`);
    }
    if (cover.originalUrl?.includes(cover.youtubeId)) {
      errors.push(`${where}: оригінал веде на наше ж відео`);
    }
    if (!isRealIsoDate(cover.publishedAt)) {
      errors.push(`${where}: такої дати не існує: ${cover.publishedAt}`);
    }
    if (!fileExists(cover.catImagePath)) {
      errors.push(`${where}: немає файлу котика ${cover.catImagePath}`);
    }

    if (cover.categories.length === 0) errors.push(`${where}: немає жодної категорії`);
    for (const category of cover.categories) {
      if (!CATEGORY_SET.has(category)) errors.push(`${where}: невідома категорія "${category}"`);
    }
    for (const category of findDuplicates(cover.categories)) {
      errors.push(`${where}: категорія "${category}" вказана двічі`);
    }

    if (cover.credits.length === 0) errors.push(`${where}: немає жодного учасника`);
    for (const credit of cover.credits) {
      if (!ROLE_SET.has(credit.role)) errors.push(`${where}: невідома роль "${credit.role}"`);
      if (!memberIds.has(credit.memberId)) {
        errors.push(`${where}: роль "${credit.role}" посилається на неіснуючого учасника ${credit.memberId}`);
      }
    }
    for (const pair of findDuplicates(cover.credits.map((c) => `${c.role} ${c.memberId}`))) {
      errors.push(`${where}: той самий учасник двічі на одній ролі (${pair})`);
    }
  }

  // ─── Стікерпаки й донат ────────────────────────────────────────────────
  // Форма в них однакова (адреса, назва, картинка), тож і перевірки спільні.
  const linkCards = [
    ...stickerPacks.map((pack) => ({ kind: "Стікерпак", ...pack })),
    ...donationOptions.map((option) => ({ kind: "Донат", ...option })),
  ];

  for (const url of findDuplicates(linkCards.map((card) => card.url))) {
    errors.push(`Кілька карток з адресою ${url}`);
  }
  for (const { kind, title, url, image } of linkCards) {
    const where = `${kind} "${title}"`;
    if (title.trim() === "") errors.push(`${where}: порожня назва (${url})`);
    if (!isHttpsUrl(url)) errors.push(`${where}: адреса — не https-посилання: ${url}`);
    if (!fileExists(image.src)) errors.push(`${where}: немає файлу картинки ${image.src}`);
  }

  return errors;
}

// Значення, які трапляються в списку більше одного разу.
// Як у Kotlin `values.groupingBy { it }.eachCount().filter { it.value > 1 }.keys`.
function findDuplicates(values: readonly string[]): string[] {
  return [...Map.groupBy(values, (value) => value)]
    .filter(([, group]) => group.length > 1)
    .map(([value]) => value);
}

// "2025-02-30" має правильну форму, але такого дня немає.
// Date сам «перекочує» його на 2 березня — тому порівнюємо назад з вихідними числами.
function isRealIsoDate(value: string): boolean {
  if (!ISO_DATE.test(value)) return false;
  const [year, month, day] = value.split("-").map(Number);
  if (year === undefined || month === undefined || day === undefined) return false;
  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}

function isHttpsUrl(value: string): boolean {
  // URL.canParse — перевірка без try/catch: true, якщо рядок взагалі є посиланням.
  return URL.canParse(value) && new URL(value).protocol === "https:";
}

// Шляхи на кшталт "/covers/example.webp" сайт віддає з папки public/.
// Перевірка працює під час збірки (на диску), а не в браузері відвідувача.
function publicFileExists(path: string): boolean {
  return path.startsWith("/") && existsSync(join(process.cwd(), "public", path));
}
