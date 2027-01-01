// Перетворює дані на текст TypeScript-файлів. Формат такий самий, як у внесених руками.

import type { Cover } from "../../src/domain/cover.ts";
import type { Member } from "../../src/domain/member.ts";

// JSON.stringify бере рядок у лапки й екранує те, що треба екранувати.
const quote = (value: string) => JSON.stringify(value);

export function renderMembers(members: readonly Member[]): string {
  const items = members.map((member) =>
    [
      "  {",
      `    id: ${quote(member.id)},`,
      `    slug: ${quote(member.slug)},`,
      `    name: ${quote(member.name)},`,
      ...(member.iconPath === undefined ? [] : [`    iconPath: ${quote(member.iconPath)},`]),
      `    status: ${quote(member.status)},`,
      "  },",
    ].join("\n"),
  );
  return `import type { Member } from "@/domain/member";

// Усі учасники, за абеткою slug. Перенесені з Notion 2027-01-01, далі правимо просто тут.
// id — ID сторінки учасника в Notion у канонічному вигляді UUID. Його не змінюємо ніколи.
// Немає iconPath — немає власного маскота: UI підставить стандартного.
// Картинки лежать у public/members/: усе з public/ сайт віддає від кореня ("/members/...").
export const MEMBERS: readonly Member[] = [
${items.join("\n")}
];
`;
}

export function renderCovers(covers: readonly Cover[], members: readonly Member[]): string {
  const names = new Map(members.map((member) => [member.id, member.name]));
  const items = covers.map((cover) =>
    [
      "  {",
      `    id: ${quote(cover.id)},`,
      `    slug: ${quote(cover.slug)},`,
      `    title: ${quote(cover.title)},`,
      `    source: ${quote(cover.source)},`,
      `    youtubeId: ${quote(cover.youtubeId)},`,
      ...(cover.originalUrl === undefined ? [] : [`    originalUrl: ${quote(cover.originalUrl)},`]),
      `    publishedAt: ${quote(cover.publishedAt)},`,
      `    categories: [${cover.categories.map(quote).join(", ")}],`,
      `    catImagePath: ${quote(cover.catImagePath)},`,
      "    credits: [",
      ...cover.credits.map(
        ({ role, memberId }) =>
          `      { role: ${quote(role)}, memberId: ${quote(memberId)} }, // ${names.get(memberId)}`,
      ),
      "    ],",
      "  },",
    ].join("\n"),
  );
  return `import type { Cover } from "@/domain/cover";

// Усі кавери, найновіші згори. Перенесені з Notion 2027-01-01, далі правимо просто тут.
// Новий кавер додаємо нагору; id для нього — новий випадковий UUID.
// memberId — id з members.ts; поруч у коментарі ім'я, бо UUID людині нечитабельний.
// Порядок credits ні на що не впливає: сторінка сортує ролі сама.
export const COVERS: readonly Cover[] = [
${items.join("\n")}
];
`;
}
