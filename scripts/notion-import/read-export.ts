// Читає експорт з диска й збирає кавери та учасників. Сам нічого не записує.

import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { basename, dirname, join } from "node:path";

import type { CategoryCode } from "../../src/domain/category.ts";
import type { Cover, Credit } from "../../src/domain/cover.ts";
import type { Uuid } from "../../src/domain/id.ts";
import type { Member } from "../../src/domain/member.ts";
import { ROLE_ORDER } from "../../src/domain/role.ts";

import {
  cleanOriginalUrl,
  cleanText,
  type CsvRow,
  findPageIcon,
  findVideoIds,
  parseCsv,
  parseNotionDate,
  parseRelationIds,
  toSlug,
  toUuid,
} from "./convert.ts";
import {
  CATEGORIES,
  CORRECTIONS,
  DEFAULT_MASCOT_HASHES,
  ROLE_COLUMNS,
  STATUSES,
} from "./mapping.ts";

// Картинка, яку треба стиснути: звідки взяти й за якою адресою вона буде на сайті.
export type ImageJob = { readonly from: string; readonly to: string };

export type ImportResult = {
  readonly covers: readonly Cover[];
  readonly members: readonly Member[];
  readonly catImages: readonly ImageJob[];
  readonly memberImages: readonly ImageJob[];
  // Чого скрипт не зрозумів. Поки список не порожній, дані не записуємо.
  readonly problems: readonly string[];
};

// Адреси, що вже є на сайті: id → slug. Їх не змінюємо.
type KnownSlugs = ReadonlyMap<Uuid, string>;

export function readExport(
  exportDir: string,
  knownMemberSlugs: KnownSlugs,
  knownCoverSlugs: KnownSlugs,
): ImportResult {
  const problems: string[] = [];

  // ─── Учасники ──────────────────────────────────────────────────────────
  const members: Member[] = [];
  const memberImages: ImageJob[] = [];
  const memberPages = readPages(join(exportDir, "members-md/Учасники"));
  const memberHtml = readHtmlPages(join(exportDir, "members-html/Учасники"));

  for (const row of readTable(join(exportDir, "members-md"))) {
    const name = cleanText(row["Name"] ?? "");
    const where = `Учасник "${name}"`;
    const page = findPage(memberPages, name);
    const status = STATUSES[row["Статус"] ?? ""];
    if (page === undefined) {
      problems.push(`${where}: не знайдено сторінку (або їх кілька)`);
      continue;
    }
    const slug = knownMemberSlugs.get(page.id) ?? toSlug(name);
    if (slug === undefined) problems.push(`${where}: не вдалося скласти slug`);
    if (status === undefined) problems.push(`${where}: невідомий статус "${row["Статус"]}"`);
    if (slug === undefined || status === undefined) continue;

    const icon = iconOf(memberHtml.get(page.id));
    if (icon !== undefined && !existsSync(icon)) problems.push(`${where}: немає файлу ${icon}`);
    const ownIcon = icon !== undefined && existsSync(icon) && !isDefaultMascot(icon);
    const iconPath = `/members/${slug}.webp`;
    if (ownIcon) memberImages.push({ from: icon, to: iconPath });

    // ...(умова && { поле }) додає поле, лише якщо умова справджується.
    members.push({ id: page.id, slug, name, ...(ownIcon && { iconPath }), status });
  }
  const memberIds = new Set(members.map((member) => member.id));

  // ─── Кавери ────────────────────────────────────────────────────────────
  const covers: Cover[] = [];
  const catImages: ImageJob[] = [];
  const coverPages = readPages(join(exportDir, "covers-md/Кавери"));
  const coverHtml = readHtmlPages(join(exportDir, "covers-html/Кавери"));
  const unusedCorrections = new Set(Object.keys(CORRECTIONS));

  for (const row of readTable(join(exportDir, "covers-md"))) {
    const pageName = cleanText(row["Name"] ?? "");
    const where = `Кавер "${pageName}"`;
    const fail = (text: string) => problems.push(`${where}: ${text}`);

    const page = findPage(coverPages, pageName);
    if (page === undefined) {
      fail("не знайдено сторінку (або їх кілька)");
      continue;
    }

    const correction = CORRECTIONS[pageName];
    unusedCorrections.delete(pageName);
    const title = correction?.title ?? cleanText(row["Назва"] ?? "");
    const source = correction?.source ?? cleanText(row["Джерело"] ?? "");
    if (correction?.title === undefined && correction?.source === undefined) {
      if (pageName !== `${title} — ${source}`) fail(`у полях інакше: "${title} — ${source}"`);
    }

    const slug = knownCoverSlugs.get(page.id) ?? correction?.slug ?? toSlug(`${title} ${source}`);
    if (slug === undefined) fail("не вдалося скласти slug");

    const publishedAt = parseNotionDate(row["Опубліковано"] ?? "");
    if (publishedAt === undefined) fail(`незрозуміла дата "${row["Опубліковано"]}"`);

    const originalUrl = cleanOriginalUrl(row["Оригінал"] ?? "");
    // Іноді оригінал згадують ще й у тексті сторінки. Це не наше відео.
    const videoIds = findVideoIds(page.text).filter((id) => !originalUrl?.includes(id));
    const [youtubeId] = videoIds;
    if (videoIds.length !== 1) fail(`на сторінці відео: ${videoIds.length}, а має бути одне`);

    const categories = correction?.categories ?? parseCategories(row, fail);
    if (categories.length === 0) fail("немає категорії");

    const icon = iconOf(coverHtml.get(page.id));
    if (icon === undefined || !existsSync(icon)) fail("немає котика");

    const credits = parseCredits(row, memberIds, fail);

    if (slug === undefined || publishedAt === undefined || youtubeId === undefined) continue;
    const catImagePath = `/covers/${slug}.webp`;
    if (icon !== undefined) catImages.push({ from: icon, to: catImagePath });
    covers.push({
      id: page.id,
      slug,
      title,
      source,
      youtubeId,
      ...(originalUrl !== undefined && { originalUrl }),
      publishedAt,
      categories,
      catImagePath,
      credits,
    });
  }

  for (const name of unusedCorrections) problems.push(`Поправка "${name}" нікому не підійшла`);
  problems.push(...describeDuplicateSlugs("Учасники", members));
  problems.push(...describeDuplicateSlugs("Кавери", covers));

  return {
    // Найновіші кавери згори; учасники за абеткою slug. Так у файлах легше щось знайти.
    covers: covers.sort(
      (a, b) => b.publishedAt.localeCompare(a.publishedAt) || a.slug.localeCompare(b.slug),
    ),
    members: members.sort((a, b) => a.slug.localeCompare(b.slug)),
    catImages,
    memberImages,
    problems,
  };
}

// ─── Розбір рядка каверу ──────────────────────────────────────────────────

function parseCategories(row: CsvRow, fail: (text: string) => void): CategoryCode[] {
  const names = (row["Походження"] ?? "").split(",").map(cleanText).filter(Boolean);
  const codes = names.flatMap((name) => {
    const code = CATEGORIES[name];
    if (code === undefined) fail(`невідома категорія "${name}"`);
    return code ?? [];
  });
  return [...new Set(codes)]; // дві категорії Notion могли стати одним кодом
}

function parseCredits(
  row: CsvRow,
  memberIds: ReadonlySet<Uuid>,
  fail: (text: string) => void,
): Credit[] {
  return ROLE_ORDER.flatMap((role) => {
    const column = ROLE_COLUMNS[role];
    const cell = row[column];
    if (cell === undefined) fail(`у таблиці немає колонки "${column}"`);
    const ids = parseRelationIds(cell ?? "");
    if (ids === undefined) fail(`незрозумілий запис у "${column}": ${cell}`);
    return (ids ?? []).map((memberId) => {
      if (!memberIds.has(memberId)) fail(`"${column}": невідомий учасник ${memberId}`);
      return { role, memberId };
    });
  });
}

function describeDuplicateSlugs(what: string, items: readonly { slug: string }[]): string[] {
  return [...Map.groupBy(items, (item) => item.slug)]
    .filter(([, group]) => group.length > 1)
    .map(([slug, group]) => `${what}: однакова адреса "${slug}" у ${group.length} записів`);
}

// ─── Файли ────────────────────────────────────────────────────────────────

type Page = { readonly id: Uuid; readonly title: string; readonly text: string };

// Повна таблиця — єдиний файл "…_all.csv" у папці.
function readTable(dir: string): CsvRow[] {
  const [file, ...others] = readdirSync(dir).filter((name) => name.endsWith("_all.csv"));
  if (file === undefined || others.length > 0) {
    throw new Error(`У ${dir} має бути рівно один файл *_all.csv`);
  }
  return parseCsv(readFileSync(join(dir, file), "utf8"));
}

// ID сторінки стоїть наприкінці імені файлу, а назва — у першому рядку: "# Назва".
function readPages(dir: string): Page[] {
  return readdirSync(dir)
    .filter((name) => name.endsWith(".md"))
    .map((name) => {
      const id = toUuid(basename(name, ".md").slice(-32));
      if (id === undefined) throw new Error(`Немає ID в імені файлу: ${name}`);
      const text = readFileSync(join(dir, name), "utf8");
      return { id, title: cleanText((text.split("\n")[0] ?? "").replace(/^#/, "")), text };
    });
}

// У таблиці немає ID рядка, тому сторінку шукаємо за назвою. Неоднозначність — теж «не знайдено».
function findPage(pages: readonly Page[], title: string): Page | undefined {
  const found = pages.filter((page) => page.title === title);
  return found.length === 1 ? found[0] : undefined;
}

// id → шлях до HTML-файлу. В іменах HTML-файлів ID немає, він записаний усередині.
function readHtmlPages(dir: string): ReadonlyMap<string, string> {
  return new Map(
    readdirSync(dir)
      .filter((name) => name.endsWith(".html"))
      .map((name) => {
        const path = join(dir, name);
        const id = /<article id="([0-9a-f-]{36})"/.exec(readFileSync(path, "utf8"))?.[1];
        if (id === undefined) throw new Error(`Немає ID у файлі: ${path}`);
        return [id, path] as const;
      }),
  );
}

function iconOf(htmlPath: string | undefined): string | undefined {
  if (htmlPath === undefined) return undefined;
  const icon = findPageIcon(readFileSync(htmlPath, "utf8"));
  return icon === undefined ? undefined : join(dirname(htmlPath), icon);
}

function isDefaultMascot(path: string): boolean {
  return DEFAULT_MASCOT_HASHES.has(createHash("sha256").update(readFileSync(path)).digest("hex"));
}
