import type { Cover } from "@/domain/cover";
import type { DonationOption } from "@/domain/donation-option";
import type { Uuid } from "@/domain/id";
import type { Member } from "@/domain/member";
import type { StickerPack } from "@/domain/sticker-pack";

import { COVERS } from "./covers";
import { DONATION_OPTIONS } from "./donations";
import { MEMBERS } from "./members";
import { STICKER_PACKS } from "./stickers";
import { validateData } from "./validate";

// Код поза функціями виконується один раз, коли файл уперше імпортують
// (як init-блок в `object` у Kotlin). Далі всі імпорти отримують той самий готовий модуль.
// Тож перевірка нижче теж запускається один раз. Під час `pnpm build` це означає: криві дані → виняток → збірка падає з переліком помилок.
const errors = validateData({
  covers: COVERS,
  members: MEMBERS,
  stickerPacks: STICKER_PACKS,
  donationOptions: DONATION_OPTIONS,
});
if (errors.length > 0) {
  throw new Error(
    `Дані сайту містять помилки (${errors.length}):\n${errors.map((e) => `  - ${e}`).join("\n")}`,
  );
}

const coversBySlug = new Map(COVERS.map((cover) => [cover.slug, cover]));
const membersById = new Map(MEMBERS.map((member) => [member.id, member]));

// Від найновішого до найстарішого. ISO-дати можна порівнювати як рядки:
// "2025-10-12" > "2024-04-18" і за алфавітом, і за часом.
const coversNewestFirst = [...COVERS].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

export async function getAllCovers(): Promise<readonly Cover[]> {
  return coversNewestFirst;
}

// undefined — «такого каверу немає»: сторінка покаже 404.
export async function getCoverBySlug(slug: string): Promise<Cover | undefined> {
  return coversBySlug.get(slug);
}

// Тут undefined бути не може: перевірка вище гарантує, що кожен memberId існує.
// Якщо все ж сталося — це баг у коді, а не «не знайдено», тому виняток.
export async function getMember(id: Uuid): Promise<Member> {
  const member = membersById.get(id);
  if (member === undefined) throw new Error(`Учасника ${id} немає в даних`);
  return member;
}

export async function getStickerPacks(): Promise<readonly StickerPack[]> {
  return STICKER_PACKS;
}

export async function getDonationOptions(): Promise<readonly DonationOption[]> {
  return DONATION_OPTIONS;
}
