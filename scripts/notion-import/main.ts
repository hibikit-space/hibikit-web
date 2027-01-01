// Одноразовий імпорт з експорту Notion. Запуск з кореня репозиторію:
//   node scripts/notion-import/main.ts           — лише звіт, нічого не змінює
//   node scripts/notion-import/main.ts --write   — записати дані й картинки
//
// Після імпорту дані правимо руками в src/data/, тож удруге з --write не запускаємо: затре правки.
// Опис: docs/features/import-covers.md.

import { execFileSync } from "node:child_process";
import { existsSync, writeFileSync } from "node:fs";
import { join } from "node:path";

import { COVERS } from "../../src/data/covers.ts";
import { MEMBERS } from "../../src/data/members.ts";

import { type ImageJob, readExport } from "./read-export.ts";
import { renderCovers, renderMembers } from "./render.ts";

const EXPORT_DIR = "notion-export";
const REPORT_FILE = join(EXPORT_DIR, "import-report.md"); // папка не потрапляє в git
const COVERS_FILE = "src/data/covers.ts";
const MEMBERS_FILE = "src/data/members.ts";

// Більшими картинки на сайті не показуємо. Менші за це не збільшуємо.
const CAT_SIZE = 500;
const MASCOT_SIZE = 512;

const result = readExport(
  EXPORT_DIR,
  new Map(MEMBERS.map((member) => [member.id, member.slug])),
  new Map(COVERS.map((cover) => [cover.id, cover.slug])),
);

const summary = [
  `Каверів: ${result.covers.length}`,
  `Учасників: ${result.members.length}`,
  `Записів «хто що робив»: ${result.covers.reduce((sum, cover) => sum + cover.credits.length, 0)}`,
  `Котиків: ${result.catImages.length}`,
  `Власних маскотів: ${result.memberImages.length}`,
  `Проблем: ${result.problems.length}`,
];
writeFileSync(
  REPORT_FILE,
  ["# Звіт імпорту", "", ...summary, "", ...result.problems.map((text) => `- ${text}`), ""].join("\n"),
);
console.log(`${summary.join("\n")}\nЗвіт: ${REPORT_FILE}`);

if (process.argv.includes("--write")) {
  if (result.problems.length > 0) throw new Error("Спершу розберися з проблемами у звіті");
  ensureNoManualEdits();
  // Імпорт тут, а не вгорі: для самого звіту sharp не потрібен.
  const { compressCats, compressMascots } = await import("./images.ts");
  await compressCats(result.catImages, CAT_SIZE);
  // Маскоти, які вже є на сайті, не перезаписуємо.
  await compressMascots(result.memberImages.filter(isNew), MASCOT_SIZE);
  writeFileSync(MEMBERS_FILE, renderMembers(result.members));
  writeFileSync(COVERS_FILE, renderCovers(result.covers, result.members));
  console.log("Записано.");
}

function isNew(job: ImageJob): boolean {
  return !existsSync(join("public", job.to));
}

// Незакомічені зміни в даних — це чиїсь правки, яких ще немає в git. Затирати їх не можна.
function ensureNoManualEdits(): void {
  const changes = execFileSync("git", ["status", "--porcelain", COVERS_FILE, MEMBERS_FILE], {
    encoding: "utf8",
  });
  if (changes !== "") throw new Error(`Є незакомічені зміни в даних:\n${changes}`);
}
