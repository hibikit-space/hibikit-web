import type { Cover } from "@/domain/cover";

// Кавери, внесені вручну з експорту Notion. Імпорт усіх — окрема фіча.
// memberId — id з members.ts; поруч у коментарі ім'я, бо UUID людині нечитабельний.
// Credits записані в тому порядку, що й на сторінці Notion, але порядок тут ні на що не впливає.
export const COVERS: readonly Cover[] = [
  {
    // Одна людина на кількох ролях (бек-вокал, тюн, тайм, розбір гармоній).
    id: "28a5c304-6da0-8072-9200-f1b538b11704",
    slug: "enamel-black-butler-op",
    title: "Enamel",
    source: "Black Butler OP",
    youtubeId: "rOc24Ofzo2U",
    originalUrl: "https://www.youtube.com/watch?v=4C2AC0iH8Kc",
    publishedAt: "2025-10-12",
    categories: ["anime"],
    catImagePath: "/covers/enamel-black-butler-op.png",
    credits: [
      { role: "translation", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "vocals", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "backingVocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "art", memberId: "ce6cc03d-40d4-4bf6-bef1-de4754e1f8af" }, // Academicc
      { role: "video", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    // Кілька людей на одній ролі (вокал, хор).
    id: "e5a0cada-e7b0-4b87-82c5-a96c0d8f016c",
    slug: "lacrimosa-black-butler",
    title: "Lacrimosa",
    source: "Black Butler",
    youtubeId: "6DgqW4ztX6s",
    // У Notion було "...&t=0s": мітку «з нульової секунди» прибрано, вона нічого не змінює.
    originalUrl: "https://www.youtube.com/watch?v=6kgJBzCXr4Y",
    publishedAt: "2024-04-18",
    categories: ["anime"],
    catImagePath: "/covers/lacrimosa-black-butler.png",
    credits: [
      { role: "translation", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "vocals", memberId: "f6ddd1a7-0520-4147-9555-685409c347c7" }, // Nabi
      { role: "vocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "choir", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "choir", memberId: "a1198a90-1f37-4530-b624-2077b1d6dc83" }, // LiRen
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "a1198a90-1f37-4530-b624-2077b1d6dc83" }, // LiRen
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "art", memberId: "ce6cc03d-40d4-4bf6-bef1-de4754e1f8af" }, // Academicc
      { role: "video", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
];
