import type { Cover } from "@/domain/cover";

// Усі кавери, найновіші згори. Перенесені з Notion 2027-01-01, далі правимо просто тут.
// Новий кавер додаємо нагору; id для нього — новий випадковий UUID.
// memberId — id з members.ts; поруч у коментарі ім'я, бо UUID людині нечитабельний.
// Порядок credits ні на що не впливає: сторінка сортує ролі сама.
export const COVERS: readonly Cover[] = [
  {
    id: "4485c304-6da0-800a-b821-df237b2ebea9",
    slug: "suzume-suzume-no-tojimari-ost",
    title: "Suzume",
    source: "Suzume no Tojimari OST",
    youtubeId: "WdJrK7Hb-TM",
    originalUrl: "https://www.youtube.com/watch?v=Xs0Lxif1u9E",
    publishedAt: "2026-12-27",
    categories: ["anime"],
    catImagePath: "/covers/suzume-suzume-no-tojimari-ost.webp",
    credits: [
      { role: "translation", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "vocals", memberId: "4088fc8a-7530-4d1a-9d56-eef85a156d84" }, // SA10
      { role: "choir", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "choir", memberId: "4165c304-6da0-80c6-b382-e035523c9883" }, // Nyawka
      { role: "choir", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "choir", memberId: "ce384cca-25ba-4183-b7a9-f3172d80afd1" }, // Helga Victim
      { role: "choir", memberId: "4165c304-6da0-8072-b847-dfae9615b597" }, // pita_guy
      { role: "choir", memberId: "062f18e6-31e3-40b2-a396-71859ce9be97" }, // KsenaKot
      { role: "choir", memberId: "008aea4b-5bcc-4819-985d-4a0a0699c9e1" }, // Snail
      { role: "choir", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "tuning", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "harmonyArrangement", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "mixing", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "art", memberId: "6b99c214-c10b-4487-a6c6-b62f94a55222" }, // Kapellukh
      { role: "video", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "4485c304-6da0-802a-8c33-f411ea44a688",
    slug: "dadadadadaru-amala-ft-miku-vs-teto",
    title: "Dadadadadaru",
    source: "Amala ft. Miku VS Teto",
    youtubeId: "0DJ9dQ7r8c0",
    originalUrl: "https://www.youtube.com/watch?v=CgxOQjYBmss",
    publishedAt: "2026-12-20",
    categories: ["vocaloid"],
    catImagePath: "/covers/dadadadadaru-amala-ft-miku-vs-teto.webp",
    credits: [
      { role: "translation", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "vocals", memberId: "3175c304-6da0-80e8-ae7e-da8db356884b" }, // Seraphine
      { role: "vocals", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "choir", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "choir", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "choir", memberId: "ce384cca-25ba-4183-b7a9-f3172d80afd1" }, // Helga Victim
      { role: "choir", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "choir", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
      { role: "choir", memberId: "3175c304-6da0-80e8-ae7e-da8db356884b" }, // Seraphine
      { role: "tuning", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "harmonyArrangement", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "mixing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "art", memberId: "f79f8928-1336-468b-b0c1-6e9a8b6df3f0" }, // Nawkuun
      { role: "video", memberId: "473e37be-41dc-4f08-ab7c-dc26d0336abf" }, // Bigidun
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "4485c304-6da0-8033-b07d-fd3cbe382756",
    slug: "wouldnt-you-like-epic-the-musical",
    title: "Wouldn't you like",
    source: "EPIC: The Musical",
    youtubeId: "-5kt3TSArzU",
    originalUrl: "https://www.youtube.com/watch?v=xkIBM71E0_w",
    publishedAt: "2026-12-13",
    categories: ["musicals"],
    catImagePath: "/covers/wouldnt-you-like-epic-the-musical.webp",
    credits: [
      { role: "translation", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "vocals", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
      { role: "backingVocals", memberId: "008aea4b-5bcc-4819-985d-4a0a0699c9e1" }, // Snail
      { role: "backingVocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "choir", memberId: "008aea4b-5bcc-4819-985d-4a0a0699c9e1" }, // Snail
      { role: "choir", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "choir", memberId: "4165c304-6da0-8072-b847-dfae9615b597" }, // pita_guy
      { role: "choir", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
      { role: "choir", memberId: "1df5c304-6da0-80e4-a482-cbe43f4757a9" }, // Нявут
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "instrumental", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "art", memberId: "ce6cc03d-40d4-4bf6-bef1-de4754e1f8af" }, // Academicc
      { role: "art", memberId: "8c8b3e1e-95cf-4a19-8b8a-e94501c0eb0a" }, // finerienn
      { role: "video", memberId: "4485c304-6da0-8029-aa7b-fd8bc15ba8f0" }, // VITORICH
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "4345c304-6da0-8018-ae71-fe125c98936b",
    slug: "flower-in-a-hurricane-grand-theft-auto-vi-ost",
    title: "Flower In A Hurricane",
    source: "Grand Theft Auto VI OST",
    youtubeId: "329qRnRIpUs",
    originalUrl: "https://www.youtube.com/watch?v=5dPwBWvmcbQ",
    publishedAt: "2026-12-10",
    categories: ["games"],
    catImagePath: "/covers/flower-in-a-hurricane-grand-theft-auto-vi-ost.webp",
    credits: [
      { role: "translation", memberId: "3175c304-6da0-80e8-ae7e-da8db356884b" }, // Seraphine
      { role: "vocals", memberId: "3175c304-6da0-80e8-ae7e-da8db356884b" }, // Seraphine
      { role: "vocals", memberId: "2465c304-6da0-806c-9a76-cfa4ebde1867" }, // Владюня
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "video", memberId: "473e37be-41dc-4f08-ab7c-dc26d0336abf" }, // Bigidun
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "4345c304-6da0-80f7-9487-ec62c49bf557",
    slug: "the-vampire-deco-27",
    title: "The Vampire",
    source: "DECO*27",
    youtubeId: "pDD_efNfd1A",
    originalUrl: "https://www.youtube.com/watch?v=e1xCOsgWG0M",
    publishedAt: "2026-12-06",
    categories: ["vocaloid"],
    catImagePath: "/covers/the-vampire-deco-27.webp",
    credits: [
      { role: "translation", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "translation", memberId: "f7097f6d-3348-4522-a039-f842ac7823c5" }, // finkle
      { role: "vocals", memberId: "3175c304-6da0-80e8-ae7e-da8db356884b" }, // Seraphine
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "3625c304-6da0-8079-a8e5-db5f761f9da5" }, // Ілля
      { role: "art", memberId: "062f18e6-31e3-40b2-a396-71859ce9be97" }, // KsenaKot
      { role: "video", memberId: "3fc5c304-6da0-8000-a7aa-f1f2211ab87a" }, // Empty
      { role: "coverArt", memberId: "f87c8e13-c056-4399-8474-1b4dc3caee99" }, // bonnbonn3000
    ],
  },
  {
    id: "4345c304-6da0-804e-b1fd-e81732383180",
    slug: "kumo-wo-nuke-kazashimo-e-watashi-dake-apothecary-diaries-op5",
    title: "Kumo wo Nuke Kazashimo e Watashi dake",
    source: "Apothecary Diaries OP5",
    youtubeId: "Z5OurE_cO2k",
    originalUrl: "https://www.youtube.com/watch?v=lBsQCQDbgOE",
    publishedAt: "2026-11-29",
    categories: ["anime"],
    catImagePath: "/covers/kumo-wo-nuke-kazashimo-e-watashi-dake-apothecary-diaries-op5.webp",
    credits: [
      { role: "translation", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "vocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "backingVocals", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "art", memberId: "1495c304-6da0-80c5-91df-ccb6d847eac4" }, // loemyn
      { role: "video", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "8c8b3e1e-95cf-4a19-8b8a-e94501c0eb0a" }, // finerienn
    ],
  },
  {
    id: "4345c304-6da0-80db-a962-db3c4085e366",
    slug: "hip-mamamoo",
    title: "HIP",
    source: "MAMAMOO",
    youtubeId: "nWjqgtpRdXQ",
    originalUrl: "https://www.youtube.com/watch?v=KhTeiaCezwM",
    publishedAt: "2026-11-22",
    categories: ["kpop"],
    catImagePath: "/covers/hip-mamamoo.webp",
    credits: [
      { role: "translation", memberId: "5c5e97fd-d528-43bf-aa9e-5f6cbeb59f4f" }, // Tatia Kichi
      { role: "vocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "vocals", memberId: "3175c304-6da0-80e8-ae7e-da8db356884b" }, // Seraphine
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "vocals", memberId: "76fa7c18-76d4-4455-b555-9a553f603de6" }, // EiviLam
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "art", memberId: "f79f8928-1336-468b-b0c1-6e9a8b6df3f0" }, // Nawkuun
      { role: "video", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "4345c304-6da0-80d1-9735-edaea1a43a61",
    slug: "meet-the-plastics-mean-girls",
    title: "Meet The Plastics",
    source: "Mean Girls",
    youtubeId: "jCyvyM6Hotc",
    originalUrl: "https://www.youtube.com/watch?v=kmJ9Vy4afBA",
    publishedAt: "2026-11-15",
    categories: ["musicals"],
    catImagePath: "/covers/meet-the-plastics-mean-girls.webp",
    credits: [
      { role: "translation", memberId: "f7097f6d-3348-4522-a039-f842ac7823c5" }, // finkle
      { role: "vocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "vocals", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "vocals", memberId: "3175c304-6da0-80e8-ae7e-da8db356884b" }, // Seraphine
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "vocals", memberId: "008aea4b-5bcc-4819-985d-4a0a0699c9e1" }, // Snail
      { role: "choir", memberId: "ce384cca-25ba-4183-b7a9-f3172d80afd1" }, // Helga Victim
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "art", memberId: "8c8b3e1e-95cf-4a19-8b8a-e94501c0eb0a" }, // finerienn
      { role: "art", memberId: "3d05c304-6da0-807f-bac0-e527812f27d2" }, // DZHF
      { role: "art", memberId: "4345c304-6da0-8023-85da-e1999835ef9f" }, // панна кіча
      { role: "art", memberId: "d3db5f58-c685-41dc-8df8-d04e13f840aa" }, // ChibaDeer
      { role: "video", memberId: "8c8b3e1e-95cf-4a19-8b8a-e94501c0eb0a" }, // finerienn
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "4165c304-6da0-805d-a3fd-ca81382fda74",
    slug: "im-the-bad-guy-wander-over-yonder-ost",
    title: "I'm the Bad Guy",
    source: "Wander over Yonder OST",
    youtubeId: "PsBiMoQx5ts",
    originalUrl: "https://www.youtube.com/watch?v=DiPX-Rcv5ls",
    publishedAt: "2026-11-08",
    categories: ["cartoons"],
    catImagePath: "/covers/im-the-bad-guy-wander-over-yonder-ost.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "4165c304-6da0-80c6-b382-e035523c9883" }, // Nyawka
      { role: "backingVocals", memberId: "3175c304-6da0-80e2-9781-e7479cfcd6dd" }, // Sad._.Burrito
      { role: "choir", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "choir", memberId: "4165c304-6da0-8072-b847-dfae9615b597" }, // pita_guy
      { role: "tuning", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "timing", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "mixing", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "art", memberId: "6b99c214-c10b-4487-a6c6-b62f94a55222" }, // Kapellukh
      { role: "animation", memberId: "6b99c214-c10b-4487-a6c6-b62f94a55222" }, // Kapellukh
      { role: "video", memberId: "8c8b3e1e-95cf-4a19-8b8a-e94501c0eb0a" }, // finerienn
      { role: "coverArt", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
    ],
  },
  {
    id: "40c5c304-6da0-801c-bdde-f6216f80224a",
    slug: "amazing-happy-halloween-night-syudou",
    title: "Amazing Happy Halloween Night",
    source: "syudou",
    youtubeId: "D3pbwAeTWkc",
    originalUrl: "https://www.youtube.com/watch?v=CeqLqlr5ba4",
    publishedAt: "2026-11-01",
    categories: ["vocaloid"],
    catImagePath: "/covers/amazing-happy-halloween-night-syudou.webp",
    credits: [
      { role: "translation", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "vocals", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "mixing", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "art", memberId: "ce6cc03d-40d4-4bf6-bef1-de4754e1f8af" }, // Academicc
      { role: "video", memberId: "473e37be-41dc-4f08-ab7c-dc26d0336abf" }, // Bigidun
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "40c5c304-6da0-8068-bb2f-e349b90a337b",
    slug: "nightmare-night-woodentoaster-mic-the-microphone",
    title: "Nightmare Night",
    source: "WoodenToaster + Mic The Microphone",
    youtubeId: "HYUWyzDUUsE",
    originalUrl: "https://www.youtube.com/watch?v=9PCEp8z7FNg",
    publishedAt: "2026-10-25",
    categories: ["cartoons"],
    catImagePath: "/covers/nightmare-night-woodentoaster-mic-the-microphone.webp",
    credits: [
      { role: "translation", memberId: "6353182e-1bcd-4935-a6ec-cf1cb648a8b3" }, // Hally
      { role: "vocals", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "vocals", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
      { role: "tuning", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "timing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "mixing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "art", memberId: "6b99c214-c10b-4487-a6c6-b62f94a55222" }, // Kapellukh
      { role: "video", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "3fd5c304-6da0-8091-9099-d5e41a181495",
    slug: "done-for-epic-the-musical",
    title: "Done For",
    source: "EPIC: The Musical",
    youtubeId: "wI8C6tSaZoY",
    originalUrl: "https://www.youtube.com/watch?v=km6NITbLVHc",
    publishedAt: "2026-10-18",
    categories: ["musicals"],
    catImagePath: "/covers/done-for-epic-the-musical.webp",
    credits: [
      { role: "translation", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "vocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "vocals", memberId: "008aea4b-5bcc-4819-985d-4a0a0699c9e1" }, // Snail
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "art", memberId: "ce6cc03d-40d4-4bf6-bef1-de4754e1f8af" }, // Academicc
      { role: "animation", memberId: "8c8b3e1e-95cf-4a19-8b8a-e94501c0eb0a" }, // finerienn
      { role: "video", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "3fc5c304-6da0-808b-83f2-ceee7475b13f",
    slug: "hacking-to-the-gate-steins-gate-op1",
    title: "Hacking to the Gate",
    source: "Steins;Gate OP1",
    youtubeId: "GY_47Jw7JF4",
    originalUrl: "https://www.youtube.com/watch?v=ZGM90Bo3zH0",
    publishedAt: "2026-10-11",
    categories: ["anime"],
    catImagePath: "/covers/hacking-to-the-gate-steins-gate-op1.webp",
    credits: [
      { role: "translation", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "mixing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "art", memberId: "3d05c304-6da0-807f-bac0-e527812f27d2" }, // DZHF
      { role: "animation", memberId: "f87c8e13-c056-4399-8474-1b4dc3caee99" }, // bonnbonn3000
      { role: "video", memberId: "f87c8e13-c056-4399-8474-1b4dc3caee99" }, // bonnbonn3000
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "3fc5c304-6da0-8009-954a-f884dd0516bc",
    slug: "playground-arcane-league-of-legends-ost",
    title: "Playground",
    source: "Arcane League of Legends OST",
    youtubeId: "wzG3otYGg48",
    originalUrl: "https://www.youtube.com/watch?v=3jfI-z__GY0",
    publishedAt: "2026-10-04",
    categories: ["cartoons"],
    catImagePath: "/covers/playground-arcane-league-of-legends-ost.webp",
    credits: [
      { role: "translation", memberId: "ce384cca-25ba-4183-b7a9-f3172d80afd1" }, // Helga Victim
      { role: "vocals", memberId: "ce384cca-25ba-4183-b7a9-f3172d80afd1" }, // Helga Victim
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "art", memberId: "3be5c304-6da0-80de-af48-dd21da8d7654" }, // FELI LAB
      { role: "video", memberId: "8c8b3e1e-95cf-4a19-8b8a-e94501c0eb0a" }, // finerienn
      { role: "coverArt", memberId: "8c8b3e1e-95cf-4a19-8b8a-e94501c0eb0a" }, // finerienn
    ],
  },
  {
    id: "3fc5c304-6da0-80cd-abdd-fe8a069d6e35",
    slug: "w-i-t-c-h-w-i-t-c-h-op",
    title: "W.I.T.C.H.",
    source: "W.I.T.C.H. OP",
    youtubeId: "B-kb2GUU-M8",
    originalUrl: "https://www.youtube.com/watch?v=wQMXvkqzYH8",
    publishedAt: "2026-10-01",
    categories: ["cartoons"],
    catImagePath: "/covers/w-i-t-c-h-w-i-t-c-h-op.webp",
    credits: [
      { role: "translation", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "vocals", memberId: "3175c304-6da0-80e8-ae7e-da8db356884b" }, // Seraphine
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "cfcd3237-7f53-4d40-b069-cbf6b5c04a05" }, // Witch Of Despair
      { role: "instrumental", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "art", memberId: "6b99c214-c10b-4487-a6c6-b62f94a55222" }, // Kapellukh
      { role: "video", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "3fc5c304-6da0-80a7-aa44-efa8fec4ba64",
    slug: "recollect-re-zero-op6",
    title: "Recollect",
    source: "Re:Zero OP6",
    youtubeId: "b132v4JiK_A",
    originalUrl: "https://www.youtube.com/watch?v=UnhtcRJVLlo",
    publishedAt: "2026-09-27",
    categories: ["anime"],
    catImagePath: "/covers/recollect-re-zero-op6.webp",
    credits: [
      { role: "translation", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "vocals", memberId: "ce384cca-25ba-4183-b7a9-f3172d80afd1" }, // Helga Victim
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "cfcd3237-7f53-4d40-b069-cbf6b5c04a05" }, // Witch Of Despair
      { role: "instrumental", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "art", memberId: "062f18e6-31e3-40b2-a396-71859ce9be97" }, // KsenaKot
      { role: "art", memberId: "cfcd3237-7f53-4d40-b069-cbf6b5c04a05" }, // Witch Of Despair
      { role: "video", memberId: "3fc5c304-6da0-8000-a7aa-f1f2211ab87a" }, // Empty
      { role: "coverArt", memberId: "f87c8e13-c056-4399-8474-1b4dc3caee99" }, // bonnbonn3000
    ],
  },
  {
    id: "3e35c304-6da0-80b6-a3ce-c184a17dac99",
    slug: "the-daughter-of-evil-the-evillious-chronicles",
    title: "The Daughter of Evil",
    source: "The Evillious Chronicles",
    youtubeId: "e9YDL1vgOzo",
    originalUrl: "https://www.nicovideo.jp/watch/sm5462003",
    publishedAt: "2026-09-20",
    categories: ["vocaloid"],
    catImagePath: "/covers/the-daughter-of-evil-the-evillious-chronicles.webp",
    credits: [
      { role: "translation", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "vocals", memberId: "4088fc8a-7530-4d1a-9d56-eef85a156d84" }, // SA10
      { role: "backingVocals", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "art", memberId: "d3db5f58-c685-41dc-8df8-d04e13f840aa" }, // ChibaDeer
      { role: "art", memberId: "062f18e6-31e3-40b2-a396-71859ce9be97" }, // KsenaKot
      { role: "video", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "3e35c304-6da0-8024-bf39-d9583e371386",
    slug: "ringo-itzy",
    title: "RINGO",
    source: "ITZY",
    youtubeId: "XKR060hwA_8",
    originalUrl: "https://www.youtube.com/watch?v=K0xFPQ2CX5E",
    publishedAt: "2026-09-13",
    categories: ["kpop"],
    catImagePath: "/covers/ringo-itzy.webp",
    credits: [
      { role: "translation", memberId: "5c5e97fd-d528-43bf-aa9e-5f6cbeb59f4f" }, // Tatia Kichi
      { role: "vocals", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "vocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "vocals", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "vocals", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "vocals", memberId: "3175c304-6da0-80e8-ae7e-da8db356884b" }, // Seraphine
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "mixing", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "art", memberId: "8c8b3e1e-95cf-4a19-8b8a-e94501c0eb0a" }, // finerienn
      { role: "art", memberId: "ce6cc03d-40d4-4bf6-bef1-de4754e1f8af" }, // Academicc
      { role: "video", memberId: "3715c304-6da0-8094-b35b-c045906028b2" }, // Kalista
      { role: "coverArt", memberId: "8c8b3e1e-95cf-4a19-8b8a-e94501c0eb0a" }, // finerienn
    ],
  },
  {
    id: "3d35c304-6da0-8013-bdd3-ea4efb5023f8",
    slug: "build-our-machine-bendy-and-the-ink-machine-dagames",
    title: "Build Our Machine",
    source: "Bendy and The Ink Machine / DAGames",
    youtubeId: "HQab72bC6BA",
    originalUrl: "https://www.youtube.com/watch?v=ZstsPUKT5CI",
    publishedAt: "2026-09-06",
    categories: ["games"],
    catImagePath: "/covers/build-our-machine-bendy-and-the-ink-machine-dagames.webp",
    credits: [
      { role: "translation", memberId: "6353182e-1bcd-4935-a6ec-cf1cb648a8b3" }, // Hally
      { role: "vocals", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "tuning", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "timing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "art", memberId: "6b99c214-c10b-4487-a6c6-b62f94a55222" }, // Kapellukh
      { role: "animation", memberId: "6b99c214-c10b-4487-a6c6-b62f94a55222" }, // Kapellukh
      { role: "video", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "3d05c304-6da0-8089-9536-f300616f1be2",
    slug: "hare-hare-yukai-haruhi-suzumiya-ed1",
    title: "Hare Hare Yukai",
    source: "Haruhi Suzumiya ED1",
    youtubeId: "r6Xj5ZmA_YU",
    originalUrl: "https://www.youtube.com/watch?v=C3S3YJW9-CA",
    publishedAt: "2026-09-03",
    categories: ["anime"],
    catImagePath: "/covers/hare-hare-yukai-haruhi-suzumiya-ed1.webp",
    credits: [
      { role: "translation", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "vocals", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "vocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "backingVocals", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "backingVocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "backingVocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "art", memberId: "f87c8e13-c056-4399-8474-1b4dc3caee99" }, // bonnbonn3000
      { role: "video", memberId: "ef2ce397-4d0e-4fd7-8780-9c66c36f9e6d" }, // Iruu
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "3d05c304-6da0-8017-886e-ca9ef4cf3a11",
    slug: "bumpa-bibi",
    title: "BUMPA",
    source: "BIBI",
    youtubeId: "N96O5_KD_6g",
    originalUrl: "https://www.youtube.com/watch?v=VoTuH7UHWLI",
    publishedAt: "2026-08-30",
    categories: ["kpop"],
    catImagePath: "/covers/bumpa-bibi.webp",
    credits: [
      { role: "translation", memberId: "5c5e97fd-d528-43bf-aa9e-5f6cbeb59f4f" }, // Tatia Kichi
      { role: "vocals", memberId: "3175c304-6da0-80e8-ae7e-da8db356884b" }, // Seraphine
      { role: "backingVocals", memberId: "3175c304-6da0-80e8-ae7e-da8db356884b" }, // Seraphine
      { role: "backingVocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "art", memberId: "1495c304-6da0-80c5-91df-ccb6d847eac4" }, // loemyn
      { role: "video", memberId: "473e37be-41dc-4f08-ab7c-dc26d0336abf" }, // Bigidun
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "3d05c304-6da0-8068-ae80-f70cff0f6ad4",
    slug: "exist-mob-psycho-100-ost",
    title: "Exist",
    source: "Mob Psycho 100 OST",
    youtubeId: "sqyqmScIrjU",
    originalUrl: "https://www.youtube.com/watch?v=UvnI1Sk5w2w",
    publishedAt: "2026-08-23",
    categories: ["anime"],
    catImagePath: "/covers/exist-mob-psycho-100-ost.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "backingVocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "choir", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
      { role: "choir", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "choir", memberId: "062f18e6-31e3-40b2-a396-71859ce9be97" }, // KsenaKot
      { role: "choir", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "choir", memberId: "ce384cca-25ba-4183-b7a9-f3172d80afd1" }, // Helga Victim
      { role: "choir", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "choir", memberId: "f87c8e13-c056-4399-8474-1b4dc3caee99" }, // bonnbonn3000
      { role: "choir", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "tuning", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
      { role: "timing", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
      { role: "harmonyArrangement", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "mixing", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "art", memberId: "2a05d6ff-0fce-4e94-8384-e3bd99b2de3b" }, // dineya_dd
      { role: "art", memberId: "f87c8e13-c056-4399-8474-1b4dc3caee99" }, // bonnbonn3000
      { role: "art", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "art", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "art", memberId: "3d05c304-6da0-807f-bac0-e527812f27d2" }, // DZHF
      { role: "video", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "3be5c304-6da0-800f-8acb-ee3469a6be82",
    slug: "larping-the-rooms-the-larping-tombstone",
    title: "Larping the Rooms",
    source: "The Larping Tombstone",
    youtubeId: "paItdZLJaFE",
    originalUrl: "https://www.youtube.com/watch?v=S6_pO9xj4iM",
    publishedAt: "2026-08-16",
    categories: ["vocaloid"],
    catImagePath: "/covers/larping-the-rooms-the-larping-tombstone.webp",
    credits: [
      { role: "translation", memberId: "f7097f6d-3348-4522-a039-f842ac7823c5" }, // finkle
      { role: "vocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "3625c304-6da0-8079-a8e5-db5f761f9da5" }, // Ілля
      { role: "art", memberId: "3be5c304-6da0-80de-af48-dd21da8d7654" }, // FELI LAB
      { role: "video", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "3b85c304-6da0-8031-b0f0-c1be1e6ad60d",
    slug: "brain-rot-tokyo-manaka",
    title: "Brain Rot",
    source: "Tokyo Manaka",
    youtubeId: "6N2xnYM_mA8",
    originalUrl: "https://www.youtube.com/watch?v=UsjsYMo3O1Q",
    publishedAt: "2026-08-09",
    categories: ["vocaloid"],
    catImagePath: "/covers/brain-rot-tokyo-manaka.webp",
    credits: [
      { role: "translation", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "vocals", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "tuning", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "timing", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "harmonyArrangement", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "mixing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "art", memberId: "d3db5f58-c685-41dc-8df8-d04e13f840aa" }, // ChibaDeer
      { role: "animation", memberId: "d3db5f58-c685-41dc-8df8-d04e13f840aa" }, // ChibaDeer
      { role: "video", memberId: "473e37be-41dc-4f08-ab7c-dc26d0336abf" }, // Bigidun
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "3b05c304-6da0-8024-8518-f63fe6afcd18",
    slug: "animal-katseye",
    title: "Animal",
    source: "KATSEYE",
    youtubeId: "FYSoyidY9yE",
    originalUrl: "https://www.youtube.com/watch?v=m7k9UMcHbr0",
    publishedAt: "2026-08-02",
    categories: ["kpop"],
    catImagePath: "/covers/animal-katseye.webp",
    credits: [
      { role: "translation", memberId: "3175c304-6da0-80e8-ae7e-da8db356884b" }, // Seraphine
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "vocals", memberId: "3175c304-6da0-80e8-ae7e-da8db356884b" }, // Seraphine
      { role: "vocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "backingVocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "backingVocals", memberId: "3175c304-6da0-80e8-ae7e-da8db356884b" }, // Seraphine
      { role: "backingVocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "art", memberId: "f79f8928-1336-468b-b0c1-6e9a8b6df3f0" }, // Nawkuun
      { role: "video", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "coverArt", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
    ],
  },
  {
    id: "3b05c304-6da0-80d7-82a1-d66394bea04f",
    slug: "kimi-no-shiranai-monogatari-supercell",
    title: "Kimi no Shiranai Monogatari",
    source: "supercell",
    youtubeId: "qDcxS1UpcOQ",
    originalUrl: "https://www.youtube.com/watch?v=jpV5jeFlt_E",
    publishedAt: "2026-07-30",
    categories: ["anime"],
    catImagePath: "/covers/kimi-no-shiranai-monogatari-supercell.webp",
    credits: [
      { role: "translation", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "backingVocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "mixing", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "art", memberId: "f87c8e13-c056-4399-8474-1b4dc3caee99" }, // bonnbonn3000
      { role: "animation", memberId: "f87c8e13-c056-4399-8474-1b4dc3caee99" }, // bonnbonn3000
      { role: "video", memberId: "ef2ce397-4d0e-4fd7-8780-9c66c36f9e6d" }, // Iruu
      { role: "video", memberId: "f87c8e13-c056-4399-8474-1b4dc3caee99" }, // bonnbonn3000
      { role: "coverArt", memberId: "f87c8e13-c056-4399-8474-1b4dc3caee99" }, // bonnbonn3000
    ],
  },
  {
    id: "3a95c304-6da0-8003-bbc0-d3833d7cef4a",
    slug: "looping-the-rooms-rusino",
    title: "Looping the Rooms",
    source: "rusino",
    youtubeId: "Rg72wlFUcS8",
    originalUrl: "https://www.youtube.com/watch?v=icBDYkfxpMs",
    publishedAt: "2026-07-26",
    categories: ["vocaloid"],
    catImagePath: "/covers/looping-the-rooms-rusino.webp",
    credits: [
      { role: "translation", memberId: "f7097f6d-3348-4522-a039-f842ac7823c5" }, // finkle
      { role: "vocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "3625c304-6da0-8079-a8e5-db5f761f9da5" }, // Ілля
      { role: "art", memberId: "d3db5f58-c685-41dc-8df8-d04e13f840aa" }, // ChibaDeer
      { role: "video", memberId: "f7097f6d-3348-4522-a039-f842ac7823c5" }, // finkle
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "3a95c304-6da0-8082-acbd-da8ebf40e6dd",
    slug: "caramelldansen-caramella-girls",
    title: "Caramelldansen",
    source: "Caramella Girls",
    youtubeId: "gjaH0YlfdEg",
    originalUrl: "https://www.youtube.com/watch?v=PDJLvF1dUek",
    publishedAt: "2026-07-19",
    categories: ["pop"],
    catImagePath: "/covers/caramelldansen-caramella-girls.webp",
    credits: [
      { role: "translation", memberId: "5c2a7474-75ed-4977-a724-34f43466577c" }, // mooncatcher
      { role: "vocals", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "vocals", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "mixing", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "art", memberId: "6b99c214-c10b-4487-a6c6-b62f94a55222" }, // Kapellukh
      { role: "animation", memberId: "6b99c214-c10b-4487-a6c6-b62f94a55222" }, // Kapellukh
      { role: "video", memberId: "473e37be-41dc-4f08-ab7c-dc26d0336abf" }, // Bigidun
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "39b5c304-6da0-80ea-9f5c-c84663032afa",
    slug: "work-jigokuraku-op1",
    title: "Ｗ●ＲＫ",
    source: "Jigokuraku OP1",
    youtubeId: "C8jg32uD2VM",
    originalUrl: "https://www.youtube.com/watch?v=dYzgZVhiqmU",
    publishedAt: "2026-07-12",
    categories: ["anime"],
    catImagePath: "/covers/work-jigokuraku-op1.webp",
    credits: [
      { role: "translation", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "literalTranslation", memberId: "f7097f6d-3348-4522-a039-f842ac7823c5" }, // finkle
      { role: "vocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "vocals", memberId: "008aea4b-5bcc-4819-985d-4a0a0699c9e1" }, // Snail
      { role: "backingVocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "backingVocals", memberId: "008aea4b-5bcc-4819-985d-4a0a0699c9e1" }, // Snail
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "mixing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "art", memberId: "ce6cc03d-40d4-4bf6-bef1-de4754e1f8af" }, // Academicc
      { role: "video", memberId: "ce384cca-25ba-4183-b7a9-f3172d80afd1" }, // Helga Victim
      { role: "coverArt", memberId: "8c8b3e1e-95cf-4a19-8b8a-e94501c0eb0a" }, // finerienn
    ],
  },
  {
    id: "3955c304-6da0-8046-999c-e96b313d74b7",
    slug: "duvet-serial-experiments-lain-op",
    title: "Duvet",
    source: "Serial Experiments Lain OP",
    youtubeId: "6kbShIjhk_w",
    originalUrl: "https://www.youtube.com/watch?v=Uoox9fpmDP0",
    publishedAt: "2026-07-05",
    categories: ["anime"],
    catImagePath: "/covers/duvet-serial-experiments-lain-op.webp",
    credits: [
      { role: "translation", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "vocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "art", memberId: "f87c8e13-c056-4399-8474-1b4dc3caee99" }, // bonnbonn3000
      { role: "video", memberId: "3715c304-6da0-8094-b35b-c045906028b2" }, // Kalista
      { role: "coverArt", memberId: "f87c8e13-c056-4399-8474-1b4dc3caee99" }, // bonnbonn3000
    ],
  },
  {
    id: "38d5c304-6da0-80ca-ba5a-fa72f4c952d9",
    slug: "dark-aria-lv2-solo-leveling-ost",
    title: "DARK ARIA LV2",
    source: "Solo Leveling OST",
    youtubeId: "_3-Wyg88wGQ",
    originalUrl: "https://www.youtube.com/watch?v=ZGXOWPZ64DA",
    publishedAt: "2026-06-28",
    categories: ["anime"],
    catImagePath: "/covers/dark-aria-lv2-solo-leveling-ost.webp",
    credits: [
      { role: "translation", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "mixing", memberId: "1105c304-6da0-8075-83e5-c1d38fe24736" }, // Gudwaa
      { role: "art", memberId: "e881515f-702b-4b6a-851d-f9b440851c87" }, // rraattooz
      { role: "video", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "3865c304-6da0-8019-973b-cbaddbda1423",
    slug: "kaze-no-anthem-witch-hat-atelier-op1",
    title: "Kaze no Anthem",
    source: "Witch Hat Atelier OP1",
    youtubeId: "-wR_DkTfDNc",
    originalUrl: "https://www.youtube.com/watch?v=Bfe5atW2J34",
    publishedAt: "2026-06-21",
    categories: ["anime"],
    catImagePath: "/covers/kaze-no-anthem-witch-hat-atelier-op1.webp",
    credits: [
      { role: "translation", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "vocals", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
      { role: "backingVocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "backingVocals", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "cfcd3237-7f53-4d40-b069-cbf6b5c04a05" }, // Witch Of Despair
      { role: "art", memberId: "6b99c214-c10b-4487-a6c6-b62f94a55222" }, // Kapellukh
      { role: "video", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "3815c304-6da0-8081-842e-d5b62dd86265",
    slug: "rude-hearts2hearts",
    title: "RUDE!",
    source: "Hearts2Hearts",
    youtubeId: "bdQisrRaGG8",
    originalUrl: "https://www.youtube.com/watch?v=F7sGJVUrkjQ",
    publishedAt: "2026-06-14",
    categories: ["kpop"],
    catImagePath: "/covers/rude-hearts2hearts.webp",
    credits: [
      { role: "translation", memberId: "5c5e97fd-d528-43bf-aa9e-5f6cbeb59f4f" }, // Tatia Kichi
      { role: "vocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "vocals", memberId: "3175c304-6da0-80e8-ae7e-da8db356884b" }, // Seraphine
      { role: "vocals", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "backingVocals", memberId: "3175c304-6da0-80e8-ae7e-da8db356884b" }, // Seraphine
      { role: "backingVocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "backingVocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "art", memberId: "8c8b3e1e-95cf-4a19-8b8a-e94501c0eb0a" }, // finerienn
      { role: "animation", memberId: "8c8b3e1e-95cf-4a19-8b8a-e94501c0eb0a" }, // finerienn
      { role: "video", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "coverArt", memberId: "8c8b3e1e-95cf-4a19-8b8a-e94501c0eb0a" }, // finerienn
    ],
  },
  {
    id: "37c5c304-6da0-8064-b41d-c44cbe66bfe0",
    slug: "shoujo-rei-mikitop",
    title: "Shoujo Rei",
    source: "mikitoP",
    youtubeId: "NpIYX8zFNiQ",
    originalUrl: "https://www.youtube.com/watch?v=JW3N-HvU0MA",
    publishedAt: "2026-06-07",
    categories: ["vocaloid"],
    catImagePath: "/covers/shoujo-rei-mikitop.webp",
    credits: [
      { role: "translation", memberId: "f7097f6d-3348-4522-a039-f842ac7823c5" }, // finkle
      { role: "vocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "art", memberId: "d3db5f58-c685-41dc-8df8-d04e13f840aa" }, // ChibaDeer
      { role: "video", memberId: "f7097f6d-3348-4522-a039-f842ac7823c5" }, // finkle
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "3715c304-6da0-80ed-8b8f-d02ef743086a",
    slug: "rose-nana-op1",
    title: "Rose",
    source: "NANA OP1",
    youtubeId: "V0aBUBAdUGM",
    originalUrl: "https://www.youtube.com/watch?v=SYtLk2GwLLs",
    publishedAt: "2026-05-31",
    categories: ["anime"],
    catImagePath: "/covers/rose-nana-op1.webp",
    credits: [
      { role: "translation", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "vocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "backingVocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "3625c304-6da0-8079-a8e5-db5f761f9da5" }, // Ілля
      { role: "art", memberId: "ce6cc03d-40d4-4bf6-bef1-de4754e1f8af" }, // Academicc
      { role: "video", memberId: "3715c304-6da0-8094-b35b-c045906028b2" }, // Kalista
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "36c5c304-6da0-80c5-90f3-f36834074298",
    slug: "young-girl-a-siinamota",
    title: "Young Girl A",
    source: "siinamota",
    youtubeId: "rMW2sfAWIJU",
    originalUrl: "https://www.youtube.com/watch?v=AqI97zHMoQw",
    publishedAt: "2026-05-24",
    categories: ["vocaloid"],
    catImagePath: "/covers/young-girl-a-siinamota.webp",
    credits: [
      { role: "translation", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "vocals", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "tuning", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "timing", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "harmonyArrangement", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "mixing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "art", memberId: "d3db5f58-c685-41dc-8df8-d04e13f840aa" }, // ChibaDeer
      { role: "animation", memberId: "d3db5f58-c685-41dc-8df8-d04e13f840aa" }, // ChibaDeer
      { role: "video", memberId: "8c8b3e1e-95cf-4a19-8b8a-e94501c0eb0a" }, // finerienn
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "36c5c304-6da0-80c1-88b6-f264c85ef2d0",
    slug: "coral-crown-hades-ii-ost",
    title: "Coral Crown",
    source: "Hades II OST",
    youtubeId: "9fx0YtKyxk4",
    originalUrl: "https://www.youtube.com/watch?v=N7QSavYWEE0",
    publishedAt: "2026-05-17",
    categories: ["games"],
    catImagePath: "/covers/coral-crown-hades-ii-ost.webp",
    credits: [
      { role: "translation", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "vocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "art", memberId: "ce6cc03d-40d4-4bf6-bef1-de4754e1f8af" }, // Academicc
      { role: "video", memberId: "473e37be-41dc-4f08-ab7c-dc26d0336abf" }, // Bigidun
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "ce6cc03d-40d4-4bf6-bef1-de4754e1f8af" }, // Academicc
    ],
  },
  {
    id: "3625c304-6da0-8093-802d-febd4e6e674f",
    slug: "alice-of-human-sacrifice-yugami-p",
    title: "Alice of Human Sacrifice",
    source: "Yugami-P",
    youtubeId: "IHovDuvzscY",
    originalUrl: "https://www.nicovideo.jp/watch/sm3143714",
    publishedAt: "2026-05-10",
    categories: ["vocaloid"],
    catImagePath: "/covers/alice-of-human-sacrifice-yugami-p.webp",
    credits: [
      { role: "translation", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "vocals", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "vocals", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "vocals", memberId: "070771b7-822e-42d2-a509-d03e059c6d8b" }, // youwii
      { role: "vocals", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "vocals", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "art", memberId: "1495c304-6da0-80c5-91df-ccb6d847eac4" }, // loemyn
      { role: "art", memberId: "062f18e6-31e3-40b2-a396-71859ce9be97" }, // KsenaKot
      { role: "video", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "3625c304-6da0-8048-9295-ebbda9edf9b5",
    slug: "catch-catch-yena",
    title: "Catch Catch",
    source: "YENA",
    youtubeId: "rgEgfVK0Vm8",
    originalUrl: "https://www.youtube.com/watch?v=NOiyDlWl534",
    publishedAt: "2026-05-03",
    categories: ["kpop"],
    catImagePath: "/covers/catch-catch-yena.webp",
    credits: [
      { role: "translation", memberId: "5c5e97fd-d528-43bf-aa9e-5f6cbeb59f4f" }, // Tatia Kichi
      { role: "vocals", memberId: "3175c304-6da0-80e8-ae7e-da8db356884b" }, // Seraphine
      { role: "backingVocals", memberId: "3175c304-6da0-80e8-ae7e-da8db356884b" }, // Seraphine
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "3625c304-6da0-8079-a8e5-db5f761f9da5" }, // Ілля
      { role: "art", memberId: "ce6cc03d-40d4-4bf6-bef1-de4754e1f8af" }, // Academicc
      { role: "video", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "f87c8e13-c056-4399-8474-1b4dc3caee99" }, // bonnbonn3000
    ],
  },
  {
    id: "3625c304-6da0-8059-a827-f6d9c34a089c",
    slug: "lower-ones-eyes-project-sekai-ft-nuyuri",
    title: "Lower one's eyes",
    source: "Project Sekai ft. nuyuri",
    youtubeId: "od3q05yUPLA",
    originalUrl: "https://www.youtube.com/watch?v=3sEptl-psU0",
    publishedAt: "2026-04-26",
    categories: ["vocaloid", "games"],
    catImagePath: "/covers/lower-ones-eyes-project-sekai-ft-nuyuri.webp",
    credits: [
      { role: "translation", memberId: "f7097f6d-3348-4522-a039-f842ac7823c5" }, // finkle
      { role: "vocals", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "backingVocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "art", memberId: "d3db5f58-c685-41dc-8df8-d04e13f840aa" }, // ChibaDeer
      { role: "video", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "coverArt", memberId: "f87c8e13-c056-4399-8474-1b4dc3caee99" }, // bonnbonn3000
    ],
  },
  {
    id: "3625c304-6da0-80fb-a22d-d8274f625d19",
    slug: "sentimental-winner",
    title: "SENTIMENTAL",
    source: "WINNER",
    youtubeId: "DpYu3EhvNiQ",
    originalUrl: "https://www.youtube.com/watch?v=OV9NJGTLm-4",
    publishedAt: "2026-04-19",
    categories: ["kpop"],
    catImagePath: "/covers/sentimental-winner.webp",
    credits: [
      { role: "translation", memberId: "5c5e97fd-d528-43bf-aa9e-5f6cbeb59f4f" }, // Tatia Kichi
      { role: "vocals", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
      { role: "vocals", memberId: "008aea4b-5bcc-4819-985d-4a0a0699c9e1" }, // Snail
      { role: "vocals", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "backingVocals", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
      { role: "backingVocals", memberId: "008aea4b-5bcc-4819-985d-4a0a0699c9e1" }, // Snail
      { role: "backingVocals", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "art", memberId: "d3db5f58-c685-41dc-8df8-d04e13f840aa" }, // ChibaDeer
      { role: "video", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "3625c304-6da0-80cb-8c9a-e70cb7e89d99",
    slug: "hitohira-no-hanabira-bleach-ed17",
    title: "Hitohira No Hanabira",
    source: "Bleach ED17",
    youtubeId: "TPa64SAV1_E",
    originalUrl: "https://www.youtube.com/watch?v=vYV-XJdzupY",
    publishedAt: "2026-04-12",
    categories: ["anime"],
    catImagePath: "/covers/hitohira-no-hanabira-bleach-ed17.webp",
    credits: [
      { role: "translation", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "backingVocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "mixing", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "art", memberId: "d3db5f58-c685-41dc-8df8-d04e13f840aa" }, // ChibaDeer
      { role: "video", memberId: "473e37be-41dc-4f08-ab7c-dc26d0336abf" }, // Bigidun
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "3625c304-6da0-8084-a8ad-d7d4388c11e9",
    slug: "zako-hiiragi-magnetite",
    title: "Zako",
    source: "Hiiragi Magnetite",
    youtubeId: "R79MWcBAX8A",
    originalUrl: "https://www.youtube.com/watch?v=kqj7b59D85Y",
    publishedAt: "2026-04-05",
    categories: ["vocaloid"],
    catImagePath: "/covers/zako-hiiragi-magnetite.webp",
    credits: [
      { role: "translation", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "vocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "art", memberId: "6b99c214-c10b-4487-a6c6-b62f94a55222" }, // Kapellukh
      { role: "animation", memberId: "6b99c214-c10b-4487-a6c6-b62f94a55222" }, // Kapellukh
      { role: "video", memberId: "ef2ce397-4d0e-4fd7-8780-9c66c36f9e6d" }, // Iruu
      { role: "coverArt", memberId: "6b99c214-c10b-4487-a6c6-b62f94a55222" }, // Kapellukh
    ],
  },
  {
    id: "3625c304-6da0-80a3-b10e-fa39c67b51ee",
    slug: "dumb-ways-to-die-dumb-ways-to-die-ost",
    title: "Dumb Ways to Die",
    source: "Dumb Ways to Die OST",
    youtubeId: "22ILdNVXcuQ",
    originalUrl: "https://www.youtube.com/watch?v=IJNR2EpS0jw",
    publishedAt: "2026-04-01",
    categories: ["games", "cartoons"],
    catImagePath: "/covers/dumb-ways-to-die-dumb-ways-to-die-ost.webp",
    credits: [
      { role: "translation", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "vocals", memberId: "ce384cca-25ba-4183-b7a9-f3172d80afd1" }, // Helga Victim
      { role: "choir", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "choir", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "choir", memberId: "008aea4b-5bcc-4819-985d-4a0a0699c9e1" }, // Snail
      { role: "choir", memberId: "062f18e6-31e3-40b2-a396-71859ce9be97" }, // KsenaKot
      { role: "choir", memberId: "f87c8e13-c056-4399-8474-1b4dc3caee99" }, // bonnbonn3000
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "art", memberId: "f79f8928-1336-468b-b0c1-6e9a8b6df3f0" }, // Nawkuun
      { role: "art", memberId: "8c8b3e1e-95cf-4a19-8b8a-e94501c0eb0a" }, // finerienn
      { role: "art", memberId: "6b99c214-c10b-4487-a6c6-b62f94a55222" }, // Kapellukh
      { role: "art", memberId: "ce6cc03d-40d4-4bf6-bef1-de4754e1f8af" }, // Academicc
      { role: "art", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "animation", memberId: "6b99c214-c10b-4487-a6c6-b62f94a55222" }, // Kapellukh
      { role: "video", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "32d5c304-6da0-80e4-a241-c71eaa5added",
    slug: "burning-oshi-no-ko-ed2",
    title: "Burning",
    source: "Oshi no Ko ED2",
    youtubeId: "QMdxDFtGemc",
    originalUrl: "https://www.youtube.com/watch?v=Wq6cNNulue4",
    publishedAt: "2026-03-22",
    categories: ["anime"],
    catImagePath: "/covers/burning-oshi-no-ko-ed2.webp",
    credits: [
      { role: "translation", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "literalTranslation", memberId: "f7097f6d-3348-4522-a039-f842ac7823c5" }, // finkle
      { role: "vocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "art", memberId: "f79f8928-1336-468b-b0c1-6e9a8b6df3f0" }, // Nawkuun
      { role: "video", memberId: "ce384cca-25ba-4183-b7a9-f3172d80afd1" }, // Helga Victim
      { role: "coverArt", memberId: "f87c8e13-c056-4399-8474-1b4dc3caee99" }, // bonnbonn3000
    ],
  },
  {
    id: "3265c304-6da0-80c7-96ad-d92c06d9b931",
    slug: "yoru-ni-kakeru-yoasobi",
    title: "Yoru ni Kakeru",
    source: "YOASOBI",
    youtubeId: "0UGgcwQVUKY",
    originalUrl: "https://www.youtube.com/watch?v=x8VYWazR5mE",
    publishedAt: "2026-03-15",
    categories: ["jpop"],
    catImagePath: "/covers/yoru-ni-kakeru-yoasobi.webp",
    credits: [
      { role: "translation", memberId: "f7097f6d-3348-4522-a039-f842ac7823c5" }, // finkle
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "backingVocals", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "tuning", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "timing", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "harmonyArrangement", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "mixing", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "art", memberId: "e881515f-702b-4b6a-851d-f9b440851c87" }, // rraattooz
      { role: "video", memberId: "f7097f6d-3348-4522-a039-f842ac7823c5" }, // finkle
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "3265c304-6da0-804e-b099-dfdd553def07",
    slug: "wildcard-kira",
    title: "WILDCARD",
    source: "KIRA",
    youtubeId: "8Vb5-QcmqOI",
    originalUrl: "https://www.youtube.com/watch?v=v1TaIfKctPo",
    publishedAt: "2026-03-08",
    categories: ["vocaloid"],
    catImagePath: "/covers/wildcard-kira.webp",
    credits: [
      { role: "translation", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "vocals", memberId: "22f5c304-6da0-80eb-af79-f6138817bca9" }, // Anyonkopon
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "mixing", memberId: "1105c304-6da0-8075-83e5-c1d38fe24736" }, // Gudwaa
      { role: "art", memberId: "1495c304-6da0-80c5-91df-ccb6d847eac4" }, // loemyn
      { role: "animation", memberId: "ce6cc03d-40d4-4bf6-bef1-de4754e1f8af" }, // Academicc
      { role: "video", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "8c8b3e1e-95cf-4a19-8b8a-e94501c0eb0a" }, // finerienn
    ],
  },
  {
    id: "3175c304-6da0-80d4-b200-cb8ba91f7631",
    slug: "aizo-jujutsu-kaisen-op5",
    title: "AIZO",
    source: "Jujutsu Kaisen OP5",
    youtubeId: "ds1HICyZ6bU",
    originalUrl: "https://www.youtube.com/watch?v=wQiz17AKhjM",
    publishedAt: "2026-03-01",
    categories: ["anime"],
    catImagePath: "/covers/aizo-jujutsu-kaisen-op5.webp",
    credits: [
      { role: "translation", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "vocals", memberId: "008aea4b-5bcc-4819-985d-4a0a0699c9e1" }, // Snail
      { role: "choir", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "choir", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "choir", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "choir", memberId: "008aea4b-5bcc-4819-985d-4a0a0699c9e1" }, // Snail
      { role: "choir", memberId: "3175c304-6da0-8076-894c-daf0af40ff3a" }, // Basilio
      { role: "choir", memberId: "3175c304-6da0-80e2-9781-e7479cfcd6dd" }, // Sad._.Burrito
      { role: "choir", memberId: "3175c304-6da0-80af-bc37-cc48141eca85" }, // Kiitos
      { role: "choir", memberId: "3175c304-6da0-80e8-ae7e-da8db356884b" }, // Seraphine
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "tuning", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "art", memberId: "ce6cc03d-40d4-4bf6-bef1-de4754e1f8af" }, // Academicc
      { role: "art", memberId: "473e37be-41dc-4f08-ab7c-dc26d0336abf" }, // Bigidun
      { role: "video", memberId: "473e37be-41dc-4f08-ab7c-dc26d0336abf" }, // Bigidun
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "3175c304-6da0-8074-a678-de0960cebb14",
    slug: "koeru-uma-musume-cinderella-gray-op",
    title: "Koeru",
    source: "Uma Musume Cinderella Gray OP",
    youtubeId: "GEI2XNvNtyk",
    originalUrl: "https://www.youtube.com/watch?v=zt5Ouq6PJXA",
    publishedAt: "2026-02-26",
    categories: ["anime"],
    catImagePath: "/covers/koeru-uma-musume-cinderella-gray-op.webp",
    credits: [
      { role: "translation", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "backingVocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "mixing", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "art", memberId: "1495c304-6da0-80c5-91df-ccb6d847eac4" }, // loemyn
      { role: "video", memberId: "ef2ce397-4d0e-4fd7-8780-9c66c36f9e6d" }, // Iruu
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "3175c304-6da0-804f-9461-d0df09f604f0",
    slug: "monitoring-best-friend-remix-deco-27",
    title: "Monitoring (Best Friend Remix)",
    source: "DECO*27",
    youtubeId: "geEZ1UskDpg",
    originalUrl: "https://www.youtube.com/watch?v=C-CYwNz3z8w",
    publishedAt: "2026-02-22",
    categories: ["vocaloid"],
    catImagePath: "/covers/monitoring-best-friend-remix-deco-27.webp",
    credits: [
      { role: "translation", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "vocals", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "backingVocals", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "tuning", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "timing", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "harmonyArrangement", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "mixing", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "art", memberId: "d3db5f58-c685-41dc-8df8-d04e13f840aa" }, // ChibaDeer
      { role: "animation", memberId: "d3db5f58-c685-41dc-8df8-d04e13f840aa" }, // ChibaDeer
      { role: "video", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "3175c304-6da0-8023-a87f-f2c861c5f66b",
    slug: "the-wolven-storm-the-witcher-wild-hunt-ost",
    title: "The Wolven Storm",
    source: "The Witcher Wild Hunt OST",
    youtubeId: "hHvP1mhpGn0",
    originalUrl: "https://www.youtube.com/watch?v=3ukCLUdzbUs",
    publishedAt: "2026-02-15",
    categories: ["games"],
    catImagePath: "/covers/the-wolven-storm-the-witcher-wild-hunt-ost.webp",
    credits: [
      { role: "translation", memberId: "f7097f6d-3348-4522-a039-f842ac7823c5" }, // finkle
      { role: "vocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "art", memberId: "062f18e6-31e3-40b2-a396-71859ce9be97" }, // KsenaKot
      { role: "video", memberId: "ce384cca-25ba-4183-b7a9-f3172d80afd1" }, // Helga Victim
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "3175c304-6da0-801e-b571-d2c64e5c2464",
    slug: "sign-wa-b-oshi-no-ko-ost",
    title: "Sign wa B",
    source: "Oshi no Ko OST",
    youtubeId: "cP8r2MLQ4xY",
    originalUrl: "https://www.youtube.com/watch?v=TbbnTpymDyU",
    publishedAt: "2026-02-08",
    categories: ["anime"],
    catImagePath: "/covers/sign-wa-b-oshi-no-ko-ost.webp",
    credits: [
      { role: "translation", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "vocals", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "vocals", memberId: "4088fc8a-7530-4d1a-9d56-eef85a156d84" }, // SA10
      { role: "backingVocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "backingVocals", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "art", memberId: "e881515f-702b-4b6a-851d-f9b440851c87" }, // rraattooz
      { role: "video", memberId: "ef2ce397-4d0e-4fd7-8780-9c66c36f9e6d" }, // Iruu
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "2f35c304-6da0-80f8-8ea8-d49e170893df",
    slug: "test-me-oshi-no-ko-season-3-op",
    title: "TEST ME",
    source: "Oshi no Ko Season 3 OP",
    youtubeId: "Rp3Ys8nKH-I",
    originalUrl: "https://www.youtube.com/watch?v=hQ4-H-nNNz4",
    publishedAt: "2026-01-25",
    categories: ["anime"],
    catImagePath: "/covers/test-me-oshi-no-ko-season-3-op.webp",
    credits: [
      { role: "translation", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "vocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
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
    id: "2f35c304-6da0-808d-a110-c67a22d8031d",
    slug: "pegasus-device-slyphstorm",
    title: "Pegasus Device",
    source: "SlyphStorm",
    youtubeId: "S-UO_DpQY44",
    originalUrl: "https://www.youtube.com/watch?v=wzb76EFqZkg",
    publishedAt: "2026-01-18",
    categories: ["cartoons"],
    catImagePath: "/covers/pegasus-device-slyphstorm.webp",
    credits: [
      { role: "translation", memberId: "6353182e-1bcd-4935-a6ec-cf1cb648a8b3" }, // Hally
      { role: "vocals", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "tuning", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "timing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "mixing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "art", memberId: "6b99c214-c10b-4487-a6c6-b62f94a55222" }, // Kapellukh
      { role: "art", memberId: "f79f8928-1336-468b-b0c1-6e9a8b6df3f0" }, // Nawkuun
      { role: "video", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "2e85c304-6da0-80d7-9f10-db0edc0f4857",
    slug: "genealogy-of-red-white-and-black-hitoshizuku-p-feat-yama",
    title: "Genealogy of Red, White and Black",
    source: "Hitoshizuku-P feat. Yama△",
    youtubeId: "3-ysJe3ptfk",
    originalUrl: "https://www.youtube.com/watch?v=GC3_vIlIGYQ",
    publishedAt: "2026-01-11",
    categories: ["vocaloid"],
    catImagePath: "/covers/genealogy-of-red-white-and-black-hitoshizuku-p-feat-yama.webp",
    credits: [
      { role: "translation", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "literalTranslation", memberId: "f7097f6d-3348-4522-a039-f842ac7823c5" }, // finkle
      { role: "vocals", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "vocals", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "vocals", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "mixing", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "art", memberId: "8c8b3e1e-95cf-4a19-8b8a-e94501c0eb0a" }, // finerienn
      { role: "video", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "8c8b3e1e-95cf-4a19-8b8a-e94501c0eb0a" }, // finerienn
    ],
  },
  {
    id: "2e05c304-6da0-80a5-8130-fc144b452d6a",
    slug: "yumejanainara-nannanosa-rock-wa-lady-no-tashinami-deshite-ed",
    title: "Yumejanainara Nannanosa",
    source: "Rock wa Lady no Tashinami deshite ED",
    youtubeId: "UTT-1sdAMHs",
    originalUrl: "https://www.youtube.com/watch?v=Bl5CW_aV9PI",
    publishedAt: "2026-01-04",
    categories: ["anime"],
    catImagePath: "/covers/yumejanainara-nannanosa-rock-wa-lady-no-tashinami-deshite-ed.webp",
    credits: [
      { role: "translation", memberId: "2e05c304-6da0-8022-94e1-c7f8a0e6633d" }, // Gubr
      { role: "editing", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "editing", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "vocals", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "vocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "vocals", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "backingVocals", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "backingVocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "art", memberId: "5a2d6b0c-7579-40b5-be8f-64aff5ace15e" }, // killusb
      { role: "video", memberId: "473e37be-41dc-4f08-ab7c-dc26d0336abf" }, // Bigidun
      { role: "video", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "2d85c304-6da0-80a8-b40b-c5f94d9d79fd",
    slug: "moon-pride-sailor-moon-crystal-op1",
    title: "MOON PRIDE",
    source: "Sailor Moon Crystal OP1",
    youtubeId: "Z5Ic_FezjyE",
    originalUrl: "https://www.youtube.com/watch?v=c0Va228UhRs",
    publishedAt: "2025-12-25",
    categories: ["anime"],
    catImagePath: "/covers/moon-pride-sailor-moon-crystal-op1.webp",
    credits: [
      { role: "translation", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "vocals", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "vocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "vocals", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "vocals", memberId: "070771b7-822e-42d2-a509-d03e059c6d8b" }, // youwii
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "art", memberId: "8c8b3e1e-95cf-4a19-8b8a-e94501c0eb0a" }, // finerienn
      { role: "art", memberId: "062f18e6-31e3-40b2-a396-71859ce9be97" }, // KsenaKot
      { role: "video", memberId: "ef2ce397-4d0e-4fd7-8780-9c66c36f9e6d" }, // Iruu
      { role: "coverArt", memberId: "8c8b3e1e-95cf-4a19-8b8a-e94501c0eb0a" }, // finerienn
    ],
  },
  {
    id: "2cd5c304-6da0-80da-814e-debd5cdc37a9",
    slug: "again-crusher-p",
    title: "Again",
    source: "Crusher-P",
    youtubeId: "qWOfM_Bcfzc",
    originalUrl: "https://www.youtube.com/watch?v=jdQWia3fwMU",
    publishedAt: "2025-12-18",
    categories: ["vocaloid"],
    catImagePath: "/covers/again-crusher-p.webp",
    credits: [
      { role: "translation", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "vocals", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "tuning", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "timing", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "mixing", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "art", memberId: "e881515f-702b-4b6a-851d-f9b440851c87" }, // rraattooz
      { role: "video", memberId: "473e37be-41dc-4f08-ab7c-dc26d0336abf" }, // Bigidun
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "2c25c304-6da0-80be-8491-e64592ddbe6d",
    slug: "dead-mom-beetlejuice",
    title: "Dead Mom",
    source: "Beetlejuice",
    youtubeId: "KuiKh-0QshU",
    originalUrl: "https://www.youtube.com/watch?v=KEct4Nod2iU",
    publishedAt: "2025-12-07",
    categories: ["musicals"],
    catImagePath: "/covers/dead-mom-beetlejuice.webp",
    credits: [
      { role: "translation", memberId: "6353182e-1bcd-4935-a6ec-cf1cb648a8b3" }, // Hally
      { role: "vocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "choir", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "choir", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "choir", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "choir", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "choir", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "art", memberId: "062f18e6-31e3-40b2-a396-71859ce9be97" }, // KsenaKot
      { role: "video", memberId: "8c8b3e1e-95cf-4a19-8b8a-e94501c0eb0a" }, // finerienn
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "2bb5c304-6da0-802c-9746-f42ee83f9b52",
    slug: "inochi-bakkari-nulut-project-sekai",
    title: "Inochi Bakkari",
    source: "nulut / Project Sekai",
    youtubeId: "9oZFFqfgO7E",
    originalUrl: "https://www.youtube.com/watch?v=DI4b_cm5shI",
    publishedAt: "2025-11-30",
    categories: ["vocaloid", "games"],
    catImagePath: "/covers/inochi-bakkari-nulut-project-sekai.webp",
    credits: [
      { role: "translation", memberId: "f7097f6d-3348-4522-a039-f842ac7823c5" }, // finkle
      { role: "vocals", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "vocals", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "vocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "backingVocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "backingVocals", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "art", memberId: "e881515f-702b-4b6a-851d-f9b440851c87" }, // rraattooz
      { role: "video", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "2b45c304-6da0-8087-9dd2-cc2e1fc13eb9",
    slug: "ricordando-il-passato-umineko-no-naku-koro-ni",
    title: "Ricordando il Passato",
    source: "Umineko no Naku Koro ni",
    youtubeId: "YMvM89abkls",
    originalUrl: "https://www.youtube.com/watch?v=xJh6IZEztFU",
    publishedAt: "2025-11-23",
    categories: ["games"],
    catImagePath: "/covers/ricordando-il-passato-umineko-no-naku-koro-ni.webp",
    credits: [
      { role: "translation", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "vocals", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "choir", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "choir", memberId: "ce384cca-25ba-4183-b7a9-f3172d80afd1" }, // Helga Victim
      { role: "choir", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "choir", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "choir", memberId: "f87c8e13-c056-4399-8474-1b4dc3caee99" }, // bonnbonn3000
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "art", memberId: "f87c8e13-c056-4399-8474-1b4dc3caee99" }, // bonnbonn3000
      { role: "video", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "coverArt", memberId: "f87c8e13-c056-4399-8474-1b4dc3caee99" }, // bonnbonn3000
    ],
  },
  {
    id: "2ad5c304-6da0-80df-82df-faae9baa826f",
    slug: "more-k-da",
    title: "MORE",
    source: "K/DA",
    youtubeId: "6--epkOnopc",
    originalUrl: "https://www.youtube.com/watch?v=3VTkBuxU4yk",
    publishedAt: "2025-11-16",
    categories: ["games", "kpop"],
    catImagePath: "/covers/more-k-da.webp",
    credits: [
      { role: "translation", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "vocals", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "vocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "vocals", memberId: "4088fc8a-7530-4d1a-9d56-eef85a156d84" }, // SA10
      { role: "vocals", memberId: "070771b7-822e-42d2-a509-d03e059c6d8b" }, // youwii
      { role: "vocals", memberId: "76fa7c18-76d4-4455-b555-9a553f603de6" }, // EiviLam
      { role: "backingVocals", memberId: "76fa7c18-76d4-4455-b555-9a553f603de6" }, // EiviLam
      { role: "backingVocals", memberId: "070771b7-822e-42d2-a509-d03e059c6d8b" }, // youwii
      { role: "backingVocals", memberId: "4088fc8a-7530-4d1a-9d56-eef85a156d84" }, // SA10
      { role: "backingVocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "backingVocals", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "76fa7c18-76d4-4455-b555-9a553f603de6" }, // EiviLam
      { role: "mixing", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "art", memberId: "e881515f-702b-4b6a-851d-f9b440851c87" }, // rraattooz
      { role: "art", memberId: "ce6cc03d-40d4-4bf6-bef1-de4754e1f8af" }, // Academicc
      { role: "art", memberId: "2a05d6ff-0fce-4e94-8384-e3bd99b2de3b" }, // dineya_dd
      { role: "art", memberId: "1495c304-6da0-80c5-91df-ccb6d847eac4" }, // loemyn
      { role: "art", memberId: "f79f8928-1336-468b-b0c1-6e9a8b6df3f0" }, // Nawkuun
      { role: "art", memberId: "8c8b3e1e-95cf-4a19-8b8a-e94501c0eb0a" }, // finerienn
      { role: "video", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "2a65c304-6da0-801e-bb55-fabb14690aa2",
    slug: "99-9-mob-psycho-100-op2",
    title: "99.9",
    source: "Mob Psycho 100 OP2",
    youtubeId: "UAaSwwCLSj8",
    originalUrl: "https://www.youtube.com/watch?v=Ip7H4dXrfMM",
    publishedAt: "2025-11-09",
    categories: ["anime"],
    catImagePath: "/covers/99-9-mob-psycho-100-op2.webp",
    credits: [
      { role: "translation", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "backingVocals", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "choir", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "choir", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "choir", memberId: "ce384cca-25ba-4183-b7a9-f3172d80afd1" }, // Helga Victim
      { role: "choir", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
      { role: "choir", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "choir", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "mixing", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "art", memberId: "7ac4cf4e-e518-4302-95d6-9cb01929fe34" }, // AmaDeusAmantius
      { role: "art", memberId: "2a05d6ff-0fce-4e94-8384-e3bd99b2de3b" }, // dineya_dd
      { role: "video", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "2a35c304-6da0-80c1-a9ce-d683b6c3828b",
    slug: "iris-out-chainsaw-man-the-movie-reze-arc",
    title: "IRIS OUT",
    source: "Chainsaw Man – The Movie: Reze Arc",
    youtubeId: "gTBOdQjTvnE",
    originalUrl: "https://www.youtube.com/watch?v=LmZD-TU96q4",
    publishedAt: "2025-11-06",
    categories: ["anime"],
    catImagePath: "/covers/iris-out-chainsaw-man-the-movie-reze-arc.webp",
    credits: [
      { role: "translation", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "vocals", memberId: "008aea4b-5bcc-4819-985d-4a0a0699c9e1" }, // Snail
      { role: "backingVocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "backingVocals", memberId: "008aea4b-5bcc-4819-985d-4a0a0699c9e1" }, // Snail
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "art", memberId: "ce6cc03d-40d4-4bf6-bef1-de4754e1f8af" }, // Academicc
      { role: "video", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
    ],
  },
  {
    id: "2a05c304-6da0-80de-b593-f59ed636207c",
    slug: "in-the-back-room-chainsaw-man-ed5",
    title: "In the Back Room",
    source: "Chainsaw Man ED5",
    youtubeId: "OCU6V54lKfk",
    originalUrl: "https://www.youtube.com/watch?v=eW620xcBnVE",
    publishedAt: "2025-11-02",
    categories: ["anime"],
    catImagePath: "/covers/in-the-back-room-chainsaw-man-ed5.webp",
    credits: [
      { role: "translation", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "vocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "backingVocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "art", memberId: "ce6cc03d-40d4-4bf6-bef1-de4754e1f8af" }, // Academicc
      { role: "video", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "2995c304-6da0-8052-b0f7-ed81fe6e1281",
    slug: "renai-circulation-bakemonogatari-op4",
    title: "Renai Circulation",
    source: "Bakemonogatari OP4",
    youtubeId: "M-zn43CJrKQ",
    originalUrl: "https://www.youtube.com/watch?v=F8xpmTmdf6o",
    publishedAt: "2025-10-26",
    categories: ["anime"],
    catImagePath: "/covers/renai-circulation-bakemonogatari-op4.webp",
    credits: [
      { role: "translation", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "literalTranslation", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "vocals", memberId: "070771b7-822e-42d2-a509-d03e059c6d8b" }, // youwii
      { role: "backingVocals", memberId: "070771b7-822e-42d2-a509-d03e059c6d8b" }, // youwii
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "art", memberId: "f87c8e13-c056-4399-8474-1b4dc3caee99" }, // bonnbonn3000
      { role: "video", memberId: "ef2ce397-4d0e-4fd7-8780-9c66c36f9e6d" }, // Iruu
      { role: "coverArt", memberId: "f87c8e13-c056-4399-8474-1b4dc3caee99" }, // bonnbonn3000
    ],
  },
  {
    id: "2935c304-6da0-8097-bdd0-f748c85f923c",
    slug: "fukkireta-ochame-kinou-lamazep-ft-kasane-teto",
    title: "FUKKIRETA / Ochame Kinou",
    source: "LamazeP ft. Kasane Teto",
    youtubeId: "noq4Sb2s6vY",
    originalUrl: "https://www.youtube.com/watch?v=kuNixp-wvWM",
    publishedAt: "2025-10-19",
    categories: ["vocaloid"],
    catImagePath: "/covers/fukkireta-ochame-kinou-lamazep-ft-kasane-teto.webp",
    credits: [
      { role: "translation", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "vocals", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "backingVocals", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "art", memberId: "6b99c214-c10b-4487-a6c6-b62f94a55222" }, // Kapellukh
      { role: "video", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "coverArt", memberId: "f87c8e13-c056-4399-8474-1b4dc3caee99" }, // bonnbonn3000
    ],
  },
  {
    id: "28a5c304-6da0-8072-9200-f1b538b11704",
    slug: "enamel-black-butler-op",
    title: "Enamel",
    source: "Black Butler OP",
    youtubeId: "rOc24Ofzo2U",
    originalUrl: "https://www.youtube.com/watch?v=4C2AC0iH8Kc",
    publishedAt: "2025-10-12",
    categories: ["anime"],
    catImagePath: "/covers/enamel-black-butler-op.webp",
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
    id: "2835c304-6da0-8089-88a3-dde657661c70",
    slug: "want-you-gone-portal-2-end-credits-song",
    title: "Want You Gone",
    source: "Portal 2: End Credits Song",
    youtubeId: "-p076zuBAB4",
    originalUrl: "https://www.youtube.com/watch?v=dVVZaZ8yO6o",
    publishedAt: "2025-10-05",
    categories: ["games"],
    catImagePath: "/covers/want-you-gone-portal-2-end-credits-song.webp",
    credits: [
      { role: "translation", memberId: "070771b7-822e-42d2-a509-d03e059c6d8b" }, // youwii
      { role: "vocals", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "backingVocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "art", memberId: "070771b7-822e-42d2-a509-d03e059c6d8b" }, // youwii
      { role: "video", memberId: "ef2ce397-4d0e-4fd7-8780-9c66c36f9e6d" }, // Iruu
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "27d5c304-6da0-8089-9e52-ce30eebd985e",
    slug: "sleep-walking-orchestra-dungeon-meshi-op1",
    title: "Sleep Walking Orchestra",
    source: "Dungeon Meshi OP1",
    youtubeId: "zRs04JuqOVA",
    originalUrl: "https://www.youtube.com/watch?v=RqooLet7B2Q",
    publishedAt: "2025-09-28",
    categories: ["anime"],
    catImagePath: "/covers/sleep-walking-orchestra-dungeon-meshi-op1.webp",
    credits: [
      { role: "translation", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "vocals", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "art", memberId: "f79f8928-1336-468b-b0c1-6e9a8b6df3f0" }, // Nawkuun
      { role: "video", memberId: "ce384cca-25ba-4183-b7a9-f3172d80afd1" }, // Helga Victim
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "2755c304-6da0-8077-9593-eb14e7658c27",
    slug: "miku-anamanaguchi-ft-hatsune-miku",
    title: "Miku",
    source: "Anamanaguchi ft. Hatsune Miku",
    youtubeId: "WKWnNgqS-Hc",
    originalUrl: "https://www.youtube.com/watch?v=NocXEwsJGOQ",
    publishedAt: "2025-09-21",
    categories: ["vocaloid"],
    catImagePath: "/covers/miku-anamanaguchi-ft-hatsune-miku.webp",
    credits: [
      { role: "translation", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "vocals", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "mixing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "art", memberId: "d3db5f58-c685-41dc-8df8-d04e13f840aa" }, // ChibaDeer
      { role: "video", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "2755c304-6da0-802f-b183-e2d67b42793b",
    slug: "pallet-psyqui-ft-mikanzil",
    title: "Pallet",
    source: "PSYQUI ft. mikanzil",
    youtubeId: "jFP-p-FyiCM",
    originalUrl: "https://www.youtube.com/watch?v=v-GxoMS1U2k",
    publishedAt: "2025-09-14",
    categories: ["jpop"],
    catImagePath: "/covers/pallet-psyqui-ft-mikanzil.webp",
    credits: [
      { role: "translation", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "vocals", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "backingVocals", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "backingVocals", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "tuning", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "mixing", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "art", memberId: "f79f8928-1336-468b-b0c1-6e9a8b6df3f0" }, // Nawkuun
      { role: "video", memberId: "ef2ce397-4d0e-4fd7-8780-9c66c36f9e6d" }, // Iruu
      { role: "coverArt", memberId: "f87c8e13-c056-4399-8474-1b4dc3caee99" }, // bonnbonn3000
    ],
  },
  {
    id: "2675c304-6da0-807d-8eab-efb7e7a03962",
    slug: "hornet-hollow-knight",
    title: "Hornet",
    source: "Hollow Knight",
    youtubeId: "-xs_2EUkxt8",
    originalUrl: "https://www.youtube.com/watch?v=dQbfXN79OW0",
    publishedAt: "2025-09-07",
    categories: ["games"],
    catImagePath: "/covers/hornet-hollow-knight.webp",
    credits: [
      { role: "translation", memberId: "f7097f6d-3348-4522-a039-f842ac7823c5" }, // finkle
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "15a5c304-6da0-8031-9b04-fc27fe352d07" }, // Sora
      { role: "art", memberId: "6b99c214-c10b-4487-a6c6-b62f94a55222" }, // Kapellukh
      { role: "video", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "2605c304-6da0-8011-888a-e7ee2ccb02ae",
    slug: "iron-assassins-creed-revelations-ost",
    title: "Iron",
    source: "Assassin’s Creed Revelations OST",
    youtubeId: "Forj136z2Fs",
    originalUrl: "https://www.youtube.com/watch?v=8-Ixo7QXw_E",
    publishedAt: "2025-08-31",
    categories: ["games"],
    catImagePath: "/covers/iron-assassins-creed-revelations-ost.webp",
    credits: [
      { role: "translation", memberId: "0947ee51-1fd2-44ec-9231-35a522ef9b01" }, // Louly
      { role: "vocals", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
      { role: "tuning", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
      { role: "timing", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
      { role: "harmonyArrangement", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "mixing", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "art", memberId: "062f18e6-31e3-40b2-a396-71859ce9be97" }, // KsenaKot
      { role: "video", memberId: "8c8b3e1e-95cf-4a19-8b8a-e94501c0eb0a" }, // finerienn
      { role: "coverArt", memberId: "062f18e6-31e3-40b2-a396-71859ce9be97" }, // KsenaKot
    ],
  },
  {
    id: "25d5c304-6da0-8078-80aa-f6558ffc3d2c",
    slug: "abracadabra-lady-gaga",
    title: "Abracadabra",
    source: "Lady Gaga",
    youtubeId: "07oQfgBv0Hw",
    originalUrl: "https://www.youtube.com/watch?v=vBynw9Isr28",
    publishedAt: "2025-08-28",
    categories: ["pop"],
    catImagePath: "/covers/abracadabra-lady-gaga.webp",
    credits: [
      { role: "translation", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "vocals", memberId: "76fa7c18-76d4-4455-b555-9a553f603de6" }, // EiviLam
      { role: "backingVocals", memberId: "76fa7c18-76d4-4455-b555-9a553f603de6" }, // EiviLam
      { role: "tuning", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "timing", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "harmonyArrangement", memberId: "76fa7c18-76d4-4455-b555-9a553f603de6" }, // EiviLam
      { role: "harmonyArrangement", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "mixing", memberId: "1105c304-6da0-8075-83e5-c1d38fe24736" }, // Gudwaa
      { role: "art", memberId: "e881515f-702b-4b6a-851d-f9b440851c87" }, // rraattooz
      { role: "video", memberId: "8c8b3e1e-95cf-4a19-8b8a-e94501c0eb0a" }, // finerienn
      { role: "coverArt", memberId: "8c8b3e1e-95cf-4a19-8b8a-e94501c0eb0a" }, // finerienn
    ],
  },
  {
    id: "25d5c304-6da0-80b3-b5f9-fec3469ea1a5",
    slug: "hated-by-life-itself-kanzaki-iori",
    title: "Hated by Life Itself",
    source: "Kanzaki Iori",
    youtubeId: "o-2BYYU3qJs",
    originalUrl: "https://www.youtube.com/watch?v=0HYm60Mjm0k",
    publishedAt: "2025-08-21",
    categories: ["vocaloid"],
    catImagePath: "/covers/hated-by-life-itself-kanzaki-iori.webp",
    credits: [
      { role: "translation", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "vocals", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "backingVocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "art", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "video", memberId: "473e37be-41dc-4f08-ab7c-dc26d0336abf" }, // Bigidun
      { role: "coverArt", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
    ],
  },
  {
    id: "25d5c304-6da0-8076-9bf2-c2bd58b38767",
    slug: "boombayah-blackpink",
    title: "BOOMBAYAH",
    source: "BLACKPINK",
    youtubeId: "V5ESwzfq1dc",
    originalUrl: "https://www.youtube.com/watch?v=bwmSjveL3Lc",
    publishedAt: "2025-08-17",
    categories: ["kpop"],
    catImagePath: "/covers/boombayah-blackpink.webp",
    credits: [
      { role: "translation", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "vocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "vocals", memberId: "22f5c304-6da0-80eb-af79-f6138817bca9" }, // Anyonkopon
      { role: "vocals", memberId: "76fa7c18-76d4-4455-b555-9a553f603de6" }, // EiviLam
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "76fa7c18-76d4-4455-b555-9a553f603de6" }, // EiviLam
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "mixing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "art", memberId: "25d5c304-6da0-8043-9147-dcdddecf6c5c" }, // Koal
      { role: "art", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "video", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "25d5c304-6da0-8094-931d-f5c37d86343f",
    slug: "im-alive-black-butler-ed",
    title: "I’m Alive",
    source: "Black Butler ED",
    youtubeId: "5T8ZwPdof1I",
    originalUrl: "https://www.youtube.com/watch?v=JCdEVZUz1Uo",
    publishedAt: "2025-08-15",
    categories: ["anime"],
    catImagePath: "/covers/im-alive-black-butler-ed.webp",
    credits: [
      { role: "translation", memberId: "0947ee51-1fd2-44ec-9231-35a522ef9b01" }, // Louly
      { role: "vocals", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "instrumental", memberId: "15a5c304-6da0-8031-9b04-fc27fe352d07" }, // Sora
      { role: "art", memberId: "25d5c304-6da0-8043-9147-dcdddecf6c5c" }, // Koal
      { role: "video", memberId: "ce384cca-25ba-4183-b7a9-f3172d80afd1" }, // Helga Victim
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "2465c304-6da0-8049-8e1a-f2425a54a766",
    slug: "drip-babymonster",
    title: "DRIP",
    source: "Babymonster",
    youtubeId: "mSaBXlnRwYY",
    originalUrl: "https://www.youtube.com/watch?v=Zp-Jhuhq0bQ",
    publishedAt: "2025-08-03",
    categories: ["kpop"],
    catImagePath: "/covers/drip-babymonster.webp",
    credits: [
      { role: "translation", memberId: "5c5e97fd-d528-43bf-aa9e-5f6cbeb59f4f" }, // Tatia Kichi
      { role: "vocals", memberId: "76fa7c18-76d4-4455-b555-9a553f603de6" }, // EiviLam
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "vocals", memberId: "4088fc8a-7530-4d1a-9d56-eef85a156d84" }, // SA10
      { role: "vocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "76fa7c18-76d4-4455-b555-9a553f603de6" }, // EiviLam
      { role: "harmonyArrangement", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "art", memberId: "8c8b3e1e-95cf-4a19-8b8a-e94501c0eb0a" }, // finerienn
      { role: "art", memberId: "f79f8928-1336-468b-b0c1-6e9a8b6df3f0" }, // Nawkuun
      { role: "video", memberId: "ef2ce397-4d0e-4fd7-8780-9c66c36f9e6d" }, // Iruu
      { role: "coverArt", memberId: "8c8b3e1e-95cf-4a19-8b8a-e94501c0eb0a" }, // finerienn
    ],
  },
  {
    id: "2465c304-6da0-80ee-b179-cbf4243c0a33",
    slug: "gabriela-katseye",
    title: "Gabriela",
    source: "KATSEYE",
    youtubeId: "Gfbt9EpfWRw",
    originalUrl: "https://www.youtube.com/watch?v=CjnB56tSCQI",
    publishedAt: "2025-07-31",
    categories: ["kpop"],
    catImagePath: "/covers/gabriela-katseye.webp",
    credits: [
      { role: "translation", memberId: "5c5e97fd-d528-43bf-aa9e-5f6cbeb59f4f" }, // Tatia Kichi
      { role: "vocals", memberId: "76fa7c18-76d4-4455-b555-9a553f603de6" }, // EiviLam
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "tuning", memberId: "76fa7c18-76d4-4455-b555-9a553f603de6" }, // EiviLam
      { role: "timing", memberId: "76fa7c18-76d4-4455-b555-9a553f603de6" }, // EiviLam
      { role: "harmonyArrangement", memberId: "76fa7c18-76d4-4455-b555-9a553f603de6" }, // EiviLam
      { role: "harmonyArrangement", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "mixing", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "art", memberId: "e881515f-702b-4b6a-851d-f9b440851c87" }, // rraattooz
      { role: "video", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "2465c304-6da0-80d2-9b43-cd7b1902f043",
    slug: "youll-be-back-hamilton",
    title: "You’ll Be Back",
    source: "Hamilton",
    youtubeId: "gAYMq-BiLb8",
    originalUrl: "https://www.youtube.com/watch?v=eKFN-aqPJH8",
    publishedAt: "2025-07-27",
    categories: ["musicals"],
    catImagePath: "/covers/youll-be-back-hamilton.webp",
    credits: [
      { role: "translation", memberId: "6353182e-1bcd-4935-a6ec-cf1cb648a8b3" }, // Hally
      { role: "vocals", memberId: "2465c304-6da0-806c-9a76-cfa4ebde1867" }, // Владюня
      { role: "choir", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "choir", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "choir", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "choir", memberId: "4088fc8a-7530-4d1a-9d56-eef85a156d84" }, // SA10
      { role: "choir", memberId: "008aea4b-5bcc-4819-985d-4a0a0699c9e1" }, // Snail
      { role: "choir", memberId: "ce384cca-25ba-4183-b7a9-f3172d80afd1" }, // Helga Victim
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "art", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "video", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
    ],
  },
  {
    id: "2465c304-6da0-8077-b839-cf57b4861924",
    slug: "it-has-to-be-this-way-metal-gear-rising-revengeance-ost",
    title: "It Has To Be This Way",
    source: "Metal Gear Rising: Revengeance OST",
    youtubeId: "nhbDzARPBDs",
    originalUrl: "https://www.youtube.com/watch?v=ZYAPgPH9hsI",
    publishedAt: "2025-07-24",
    categories: ["games"],
    catImagePath: "/covers/it-has-to-be-this-way-metal-gear-rising-revengeance-ost.webp",
    credits: [
      { role: "translation", memberId: "6353182e-1bcd-4935-a6ec-cf1cb648a8b3" }, // Hally
      { role: "vocals", memberId: "008aea4b-5bcc-4819-985d-4a0a0699c9e1" }, // Snail
      { role: "backingVocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "art", memberId: "2a05d6ff-0fce-4e94-8384-e3bd99b2de3b" }, // dineya_dd
      { role: "video", memberId: "473e37be-41dc-4f08-ab7c-dc26d0336abf" }, // Bigidun
      { role: "coverArt", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
    ],
  },
  {
    id: "2365c304-6da0-8041-afa3-d3c53350ac5e",
    slug: "golden-k-pop-demon-hunters-ost",
    title: "Golden",
    source: "K-pop Demon Hunters OST",
    youtubeId: "zz1YGS3mBEc",
    originalUrl: "https://www.youtube.com/watch?v=yebNIHKAC4A",
    publishedAt: "2025-07-20",
    categories: ["cartoons", "kpop"],
    catImagePath: "/covers/golden-k-pop-demon-hunters-ost.webp",
    credits: [
      { role: "translation", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "vocals", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "vocals", memberId: "76fa7c18-76d4-4455-b555-9a553f603de6" }, // EiviLam
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "tuning", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "mixing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "art", memberId: "1495c304-6da0-80c5-91df-ccb6d847eac4" }, // loemyn
      { role: "video", memberId: "f7097f6d-3348-4522-a039-f842ac7823c5" }, // finkle
      { role: "coverArt", memberId: "8c8b3e1e-95cf-4a19-8b8a-e94501c0eb0a" }, // finerienn
    ],
  },
  {
    id: "2365c304-6da0-80cd-9be3-df8ffefa6a10",
    slug: "akuma-no-ko-attack-on-titan-final-season-part-2-ed",
    title: "Akuma no Ko",
    source: "Attack on Titan Final Season Part 2 ED",
    youtubeId: "-EakSPmHREc",
    originalUrl: "https://www.youtube.com/watch?v=WPl10ZrhCtk",
    publishedAt: "2025-07-17",
    categories: ["anime"],
    catImagePath: "/covers/akuma-no-ko-attack-on-titan-final-season-part-2-ed.webp",
    credits: [
      { role: "translation", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "vocals", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "backingVocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "art", memberId: "7ac4cf4e-e518-4302-95d6-9cb01929fe34" }, // AmaDeusAmantius
      { role: "video", memberId: "ef2ce397-4d0e-4fd7-8780-9c66c36f9e6d" }, // Iruu
      { role: "coverArt", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
    ],
  },
  {
    id: "22f5c304-6da0-805e-b22e-e8d0a68321ed",
    slug: "on-the-way-dandadan-s2-op",
    title: "ON THE WAY",
    source: "Dandadan S2 OP",
    youtubeId: "EC9Fv0iOPYI",
    originalUrl: "https://www.youtube.com/watch?v=NLIGDjKBLY0",
    publishedAt: "2025-07-13",
    categories: ["anime"],
    catImagePath: "/covers/on-the-way-dandadan-s2-op.webp",
    credits: [
      { role: "translation", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "vocals", memberId: "22f5c304-6da0-80eb-af79-f6138817bca9" }, // Anyonkopon
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "art", memberId: "f79f8928-1336-468b-b0c1-6e9a8b6df3f0" }, // Nawkuun
      { role: "video", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "22c5c304-6da0-8019-a1ef-f32eb6970b36",
    slug: "aishite-aishite-aishite-kikuo",
    title: "Aishite Aishite Aishite",
    source: "Kikuo",
    youtubeId: "A5bBxvlfZow",
    originalUrl: "https://www.youtube.com/watch?v=NTrm_idbhUk",
    publishedAt: "2025-07-10",
    categories: ["vocaloid"],
    catImagePath: "/covers/aishite-aishite-aishite-kikuo.webp",
    credits: [
      { role: "translation", memberId: "f7097f6d-3348-4522-a039-f842ac7823c5" }, // finkle
      { role: "vocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "art", memberId: "ce6cc03d-40d4-4bf6-bef1-de4754e1f8af" }, // Academicc
      { role: "video", memberId: "ce6cc03d-40d4-4bf6-bef1-de4754e1f8af" }, // Academicc
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "2285c304-6da0-8026-85d7-f50579bf1223",
    slug: "eu-sem-voce-por-que-te-vas-lilian",
    title: "Eu Sem Você (Por Que Te Vás)",
    source: "Lilian",
    youtubeId: "Qlf1y09jXvQ",
    originalUrl: "https://www.youtube.com/watch?v=LTv0FhFJPLI",
    publishedAt: "2025-07-06",
    categories: ["pop"],
    catImagePath: "/covers/eu-sem-voce-por-que-te-vas-lilian.webp",
    credits: [
      { role: "translation", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "vocals", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "tuning", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "timing", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "mixing", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "art", memberId: "070771b7-822e-42d2-a509-d03e059c6d8b" }, // youwii
      { role: "video", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "2285c304-6da0-80dc-8a1c-d39c7e4d0c98",
    slug: "wild-wild-west-overwatch",
    title: "Wild Wild West",
    source: "Overwatch",
    youtubeId: "w_7zMnYhIJ4",
    originalUrl: "https://www.youtube.com/watch?v=NdMOGfbrfsU",
    publishedAt: "2025-07-03",
    categories: ["games"],
    catImagePath: "/covers/wild-wild-west-overwatch.webp",
    credits: [
      { role: "translation", memberId: "6353182e-1bcd-4935-a6ec-cf1cb648a8b3" }, // Hally
      { role: "vocals", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "art", memberId: "062f18e6-31e3-40b2-a396-71859ce9be97" }, // KsenaKot
      { role: "video", memberId: "473e37be-41dc-4f08-ab7c-dc26d0336abf" }, // Bigidun
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "2225c304-6da0-80d3-a18b-dfeedb4baddf",
    slug: "how-its-done-k-pop-demon-hunters-ost",
    title: "How It’s Done",
    source: "K-pop Demon Hunters OST",
    youtubeId: "SbJNz_L7tgg",
    originalUrl: "https://www.youtube.com/watch?v=rkYuufTXkL8",
    publishedAt: "2025-06-29",
    categories: ["cartoons", "kpop"],
    catImagePath: "/covers/how-its-done-k-pop-demon-hunters-ost.webp",
    credits: [
      { role: "translation", memberId: "f7097f6d-3348-4522-a039-f842ac7823c5" }, // finkle
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "vocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "vocals", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "backingVocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "art", memberId: "8c8b3e1e-95cf-4a19-8b8a-e94501c0eb0a" }, // finerienn
      { role: "video", memberId: "8c8b3e1e-95cf-4a19-8b8a-e94501c0eb0a" }, // finerienn
      { role: "coverArt", memberId: "8c8b3e1e-95cf-4a19-8b8a-e94501c0eb0a" }, // finerienn
    ],
  },
  {
    id: "21f5c304-6da0-8075-83ed-d0319b8c5ec9",
    slug: "kaijuu-chi-chikyuu-no-undou-ni-tsuite-op",
    title: "Kaijuu",
    source: "Chi. Chikyuu no Undou ni Tsuite OP",
    youtubeId: "BQZ6Xm6D-wE",
    originalUrl: "https://www.youtube.com/watch?v=s0x8QjpykK4",
    publishedAt: "2025-06-26",
    categories: ["anime"],
    catImagePath: "/covers/kaijuu-chi-chikyuu-no-undou-ni-tsuite-op.webp",
    credits: [
      { role: "translation", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "vocals", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "art", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "video", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
    ],
  },
  {
    id: "21a5c304-6da0-808f-bd1f-e32a481983b1",
    slug: "divines-lament-divinity-original-sin-ii",
    title: "Divine’s Lament",
    source: "Divinity Original Sin II",
    youtubeId: "wsCsE9djka0",
    originalUrl: "https://www.youtube.com/watch?v=FJP-pbdffTk",
    publishedAt: "2025-06-22",
    categories: ["games"],
    catImagePath: "/covers/divines-lament-divinity-original-sin-ii.webp",
    credits: [
      { role: "translation", memberId: "6353182e-1bcd-4935-a6ec-cf1cb648a8b3" }, // Hally
      { role: "vocals", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "backingVocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "art", memberId: "062f18e6-31e3-40b2-a396-71859ce9be97" }, // KsenaKot
      { role: "video", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "2155c304-6da0-80d1-83de-d16e1263521e",
    slug: "onna-no-ko-ni-naritai-mafumafu",
    title: "Onna no Ko ni Naritai",
    source: "Mafumafu",
    youtubeId: "aNN6oULmxD8",
    originalUrl: "https://www.youtube.com/watch?v=ucbx9we6EHk",
    publishedAt: "2025-06-15",
    categories: ["jpop"],
    catImagePath: "/covers/onna-no-ko-ni-naritai-mafumafu.webp",
    credits: [
      { role: "translation", memberId: "f7097f6d-3348-4522-a039-f842ac7823c5" }, // finkle
      { role: "vocals", memberId: "070771b7-822e-42d2-a509-d03e059c6d8b" }, // youwii
      { role: "backingVocals", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "art", memberId: "f79f8928-1336-468b-b0c1-6e9a8b6df3f0" }, // Nawkuun
      { role: "video", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "8c8b3e1e-95cf-4a19-8b8a-e94501c0eb0a" }, // finerienn
      { role: "coverArt", memberId: "f79f8928-1336-468b-b0c1-6e9a8b6df3f0" }, // Nawkuun
    ],
  },
  {
    id: "2105c304-6da0-809a-917e-c7ef8f460f13",
    slug: "binomi-maretu",
    title: "Binomi",
    source: "MARETU",
    youtubeId: "SNn2aF3w_dg",
    originalUrl: "https://www.youtube.com/watch?v=fGizrX4JjPg",
    publishedAt: "2025-06-12",
    categories: ["vocaloid"],
    catImagePath: "/covers/binomi-maretu.webp",
    credits: [
      { role: "translation", memberId: "f7097f6d-3348-4522-a039-f842ac7823c5" }, // finkle
      { role: "vocals", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "tuning", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "timing", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "mixing", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "art", memberId: "d3db5f58-c685-41dc-8df8-d04e13f840aa" }, // ChibaDeer
      { role: "video", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "20c5c304-6da0-8060-a64b-c5e09a84a0a4",
    slug: "awoken-woodentoaster",
    title: "Awoken",
    source: "WoodenToaster",
    youtubeId: "qdEs9iBdAjw",
    originalUrl: "https://www.youtube.com/watch?v=ytKvgLuy7ng",
    publishedAt: "2025-06-08",
    categories: ["cartoons"],
    catImagePath: "/covers/awoken-woodentoaster.webp",
    credits: [
      { role: "translation", memberId: "6353182e-1bcd-4935-a6ec-cf1cb648a8b3" }, // Hally
      { role: "vocals", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "vocals", memberId: "008aea4b-5bcc-4819-985d-4a0a0699c9e1" }, // Snail
      { role: "mixing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "art", memberId: "6b99c214-c10b-4487-a6c6-b62f94a55222" }, // Kapellukh
      { role: "art", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "video", memberId: "ef2ce397-4d0e-4fd7-8780-9c66c36f9e6d" }, // Iruu
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "20c5c304-6da0-8075-a90b-f117de993d3c",
    slug: "dead-girl-walking-heathers",
    title: "Dead Girl Walking",
    source: "Heathers",
    youtubeId: "gMoYzXV-wQg",
    originalUrl: "https://www.youtube.com/watch?v=mcU1VCgcUh8",
    publishedAt: "2025-06-05",
    categories: ["musicals"],
    catImagePath: "/covers/dead-girl-walking-heathers.webp",
    credits: [
      { role: "translation", memberId: "6353182e-1bcd-4935-a6ec-cf1cb648a8b3" }, // Hally
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "vocals", memberId: "76fa7c18-76d4-4455-b555-9a553f603de6" }, // EiviLam
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "art", memberId: "8c8b3e1e-95cf-4a19-8b8a-e94501c0eb0a" }, // finerienn
      { role: "video", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "8c8b3e1e-95cf-4a19-8b8a-e94501c0eb0a" }, // finerienn
    ],
  },
  {
    id: "20c5c304-6da0-80f1-a2be-f0f7e1de67cc",
    slug: "beneath-the-mask-persona-5",
    title: "Beneath the Mask",
    source: "Persona 5",
    youtubeId: "YFhWC5on6OE",
    originalUrl: "https://www.youtube.com/watch?v=U2Qd9TRY1Ro",
    publishedAt: "2025-06-01",
    categories: ["games"],
    catImagePath: "/covers/beneath-the-mask-persona-5.webp",
    credits: [
      { role: "translation", memberId: "6353182e-1bcd-4935-a6ec-cf1cb648a8b3" }, // Hally
      { role: "vocals", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "backingVocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "art", memberId: "d3db5f58-c685-41dc-8df8-d04e13f840aa" }, // ChibaDeer
      { role: "video", memberId: "473e37be-41dc-4f08-ab7c-dc26d0336abf" }, // Bigidun
      { role: "coverArt", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "harmonyArrangement", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
    ],
  },
  {
    id: "2025c304-6da0-807f-ade2-c6d02da82f4c",
    slug: "wind-naruto-ed1",
    title: "Wind",
    source: "Naruto ED1",
    youtubeId: "UpTv4gQXhak",
    originalUrl: "https://www.youtube.com/watch?v=WqGOaOHu5uY",
    publishedAt: "2025-05-29",
    categories: ["anime"],
    catImagePath: "/covers/wind-naruto-ed1.webp",
    credits: [
      { role: "translation", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "vocals", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "art", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "video", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
    ],
  },
  {
    id: "1fe5c304-6da0-8056-afc5-e7dcfeff0cd8",
    slug: "zoetrope-amnesia-op1",
    title: "Zoetrope",
    source: "Amnesia OP1",
    youtubeId: "eJL2A5r6dNI",
    originalUrl: "https://www.youtube.com/watch?v=jqEbPJJidME",
    publishedAt: "2025-05-25",
    categories: ["anime"],
    catImagePath: "/covers/zoetrope-amnesia-op1.webp",
    credits: [
      { role: "translation", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "literalTranslation", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "vocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "art", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "video", memberId: "ce384cca-25ba-4183-b7a9-f3172d80afd1" }, // Helga Victim
      { role: "coverArt", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
    ],
  },
  {
    id: "1fe5c304-6da0-8065-9662-f2552c046498",
    slug: "lumiere-clair-obscur-expedition-33-ost",
    title: "Lumière",
    source: "Clair Obscur: Expedition 33 OST",
    youtubeId: "0UJv8rqAUlY",
    originalUrl: "https://www.youtube.com/watch?v=iqizXvvWnmM",
    publishedAt: "2025-05-22",
    categories: ["games"],
    catImagePath: "/covers/lumiere-clair-obscur-expedition-33-ost.webp",
    credits: [
      { role: "translation", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "vocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "backingVocals", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "choir", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "choir", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "choir", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "choir", memberId: "f79f8928-1336-468b-b0c1-6e9a8b6df3f0" }, // Nawkuun
      { role: "choir", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "choir", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "choir", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
      { role: "choir", memberId: "1df5c304-6da0-80e4-a482-cbe43f4757a9" }, // Нявут
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "art", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "video", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
    ],
  },
  {
    id: "1fe5c304-6da0-8072-927f-e2bd4051b765",
    slug: "koi-no-mikuru-densetsu-suzumiya-haruhi-no-yuuutsu-ost",
    title: "Koi no Mikuru Densetsu",
    source: "Suzumiya Haruhi no Yuuutsu OST",
    youtubeId: "dNP_Wd_3gWg",
    originalUrl: "https://www.youtube.com/watch?v=1IHoFk3HHcM",
    publishedAt: "2025-05-18",
    categories: ["anime"],
    catImagePath: "/covers/koi-no-mikuru-densetsu-suzumiya-haruhi-no-yuuutsu-ost.webp",
    credits: [
      { role: "translation", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "mixing", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "art", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "video", memberId: "ef2ce397-4d0e-4fd7-8780-9c66c36f9e6d" }, // Iruu
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "1fe5c304-6da0-8066-8856-c6faa4adf9f6",
    slug: "masayume-chasing-fairy-tail-op15",
    title: "MASAYUME CHASING",
    source: "Fairy Tail OP15",
    youtubeId: "zcvzqPxRiJ8",
    originalUrl: "https://www.youtube.com/watch?v=K2ucNVlMeUk",
    publishedAt: "2025-05-15",
    categories: ["anime"],
    catImagePath: "/covers/masayume-chasing-fairy-tail-op15.webp",
    credits: [
      { role: "translation", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "vocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "art", memberId: "1495c304-6da0-80c5-91df-ccb6d847eac4" }, // loemyn
      { role: "video", memberId: "473e37be-41dc-4f08-ab7c-dc26d0336abf" }, // Bigidun
      { role: "coverArt", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
    ],
  },
  {
    id: "1fe5c304-6da0-80ed-9f66-d8cf336953f5",
    slug: "the-parade-of-battlers-black-butler-op",
    title: "The Parade of Battlers",
    source: "Black Butler OP",
    youtubeId: "qKQB5Qdi4WI",
    originalUrl: "https://www.youtube.com/watch?v=w-TkXqSDsW4",
    publishedAt: "2025-05-11",
    categories: ["anime"],
    catImagePath: "/covers/the-parade-of-battlers-black-butler-op.webp",
    credits: [
      { role: "translation", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "vocals", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "backingVocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "backingVocals", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "art", memberId: "ce6cc03d-40d4-4bf6-bef1-de4754e1f8af" }, // Academicc
      { role: "video", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "1fd5c304-6da0-8011-8db7-d83280505156",
    slug: "doki-doki-forever-doki-doki-literature-club",
    title: "Doki Doki Forever",
    source: "Doki Doki Literature Club!",
    youtubeId: "z0OsFaRSTQQ",
    originalUrl: "https://www.youtube.com/watch?v=I10uxTHryVc",
    publishedAt: "2025-05-08",
    categories: ["games"],
    catImagePath: "/covers/doki-doki-forever-doki-doki-literature-club.webp",
    credits: [
      { role: "translation", memberId: "0947ee51-1fd2-44ec-9231-35a522ef9b01" }, // Louly
      { role: "translation", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "vocals", memberId: "4088fc8a-7530-4d1a-9d56-eef85a156d84" }, // SA10
      { role: "vocals", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "vocals", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "backingVocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "art", memberId: "f87c8e13-c056-4399-8474-1b4dc3caee99" }, // bonnbonn3000
      { role: "video", memberId: "f87c8e13-c056-4399-8474-1b4dc3caee99" }, // bonnbonn3000
      { role: "coverArt", memberId: "f87c8e13-c056-4399-8474-1b4dc3caee99" }, // bonnbonn3000
    ],
  },
  {
    id: "1fd5c304-6da0-8019-9aeb-c3971000d324",
    slug: "juno-sabrina-carpenter",
    title: "Juno",
    source: "Sabrina Carpenter",
    youtubeId: "dxxalzHBziw",
    originalUrl: "https://www.youtube.com/watch?v=1aMCVgRKcP4",
    publishedAt: "2025-05-06",
    categories: ["games", "pop"], // games — навмисно: пісню додавали в гру
    catImagePath: "/covers/juno-sabrina-carpenter.webp",
    credits: [
      { role: "translation", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "mixing", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "art", memberId: "f79f8928-1336-468b-b0c1-6e9a8b6df3f0" }, // Nawkuun
      { role: "video", memberId: "ef2ce397-4d0e-4fd7-8780-9c66c36f9e6d" }, // Iruu
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "2365c304-6da0-8018-b7d8-d94bc0c637e3",
    slug: "internet-yamero-needy-girl-overdose",
    title: "Internet Yamero",
    source: "NEEDY GIRL OVERDOSE",
    youtubeId: "E1LKfp0uFAA",
    originalUrl: "https://www.youtube.com/watch?v=51GIxXFKbzk",
    publishedAt: "2025-05-04",
    categories: ["games"],
    catImagePath: "/covers/internet-yamero-needy-girl-overdose.webp",
    credits: [
      { role: "translation", memberId: "f7097f6d-3348-4522-a039-f842ac7823c5" }, // finkle
      { role: "vocals", memberId: "070771b7-822e-42d2-a509-d03e059c6d8b" }, // youwii
      { role: "backingVocals", memberId: "070771b7-822e-42d2-a509-d03e059c6d8b" }, // youwii
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "mixing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "art", memberId: "f79f8928-1336-468b-b0c1-6e9a8b6df3f0" }, // Nawkuun
      { role: "art", memberId: "f87c8e13-c056-4399-8474-1b4dc3caee99" }, // bonnbonn3000
      { role: "art", memberId: "ce6cc03d-40d4-4bf6-bef1-de4754e1f8af" }, // Academicc
      { role: "art", memberId: "6b99c214-c10b-4487-a6c6-b62f94a55222" }, // Kapellukh
      { role: "art", memberId: "070771b7-822e-42d2-a509-d03e059c6d8b" }, // youwii
      { role: "art", memberId: "8c8b3e1e-95cf-4a19-8b8a-e94501c0eb0a" }, // finerienn
      { role: "art", memberId: "d3db5f58-c685-41dc-8df8-d04e13f840aa" }, // ChibaDeer
      { role: "art", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "video", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "video", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "video", memberId: "5c2a7474-75ed-4977-a724-34f43466577c" }, // mooncatcher
      { role: "video", memberId: "f7097f6d-3348-4522-a039-f842ac7823c5" }, // finkle
      { role: "video", memberId: "8c8b3e1e-95cf-4a19-8b8a-e94501c0eb0a" }, // finerienn
      { role: "video", memberId: "ef2ce397-4d0e-4fd7-8780-9c66c36f9e6d" }, // Iruu
      { role: "video", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "1fd5c304-6da0-809e-98c1-c154318f9ffd",
    slug: "lullaby-for-a-princess-my-little-pony-fan-song",
    title: "Lullaby for a Princess",
    source: "My Little Pony fan song",
    youtubeId: "f8cviCXy98w",
    originalUrl: "https://www.youtube.com/watch?v=i7PQ9IO-7fU",
    publishedAt: "2025-05-01",
    categories: ["cartoons"],
    catImagePath: "/covers/lullaby-for-a-princess-my-little-pony-fan-song.webp",
    credits: [
      { role: "translation", memberId: "6353182e-1bcd-4935-a6ec-cf1cb648a8b3" }, // Hally
      { role: "vocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "art", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "art", memberId: "d3db5f58-c685-41dc-8df8-d04e13f840aa" }, // ChibaDeer
      { role: "video", memberId: "ef2ce397-4d0e-4fd7-8780-9c66c36f9e6d" }, // Iruu
      { role: "video", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "1fd5c304-6da0-80cd-a80f-ddcdf13c88f9",
    slug: "again-fullmetal-alchemist-brotherhood-op1",
    title: "Again",
    source: "Fullmetal Alchemist Brotherhood OP1",
    youtubeId: "h1V2UGfsRHg",
    originalUrl: "https://www.youtube.com/watch?v=w5OUAY1j3gQ",
    publishedAt: "2025-04-27",
    categories: ["anime"],
    catImagePath: "/covers/again-fullmetal-alchemist-brotherhood-op1.webp",
    credits: [
      { role: "translation", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "vocals", memberId: "070771b7-822e-42d2-a509-d03e059c6d8b" }, // youwii
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "art", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "video", memberId: "473e37be-41dc-4f08-ab7c-dc26d0336abf" }, // Bigidun
      { role: "coverArt", memberId: "062f18e6-31e3-40b2-a396-71859ce9be97" }, // KsenaKot
    ],
  },
  {
    id: "1df5c304-6da0-8050-ab13-ec307ebd87ed",
    slug: "confessions-of-a-rotten-girl-sawtowne",
    title: "Confessions of a Rotten Girl",
    source: "SAWTOWNE",
    youtubeId: "9Di0kQfrnJE",
    originalUrl: "https://www.youtube.com/watch?v=sV2H712ldOI",
    publishedAt: "2025-04-24",
    categories: ["vocaloid"],
    catImagePath: "/covers/confessions-of-a-rotten-girl-sawtowne.webp",
    credits: [
      { role: "translation", memberId: "5c2a7474-75ed-4977-a724-34f43466577c" }, // mooncatcher
      { role: "vocals", memberId: "070771b7-822e-42d2-a509-d03e059c6d8b" }, // youwii
      { role: "choir", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "choir", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "choir", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "choir", memberId: "5c2a7474-75ed-4977-a724-34f43466577c" }, // mooncatcher
      { role: "choir", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "choir", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "choir", memberId: "1df5c304-6da0-80e4-a482-cbe43f4757a9" }, // Нявут
      { role: "tuning", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "timing", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "mixing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "art", memberId: "6b99c214-c10b-4487-a6c6-b62f94a55222" }, // Kapellukh
      { role: "art", memberId: "ce6cc03d-40d4-4bf6-bef1-de4754e1f8af" }, // Academicc
      { role: "art", memberId: "070771b7-822e-42d2-a509-d03e059c6d8b" }, // youwii
      { role: "animation", memberId: "6b99c214-c10b-4487-a6c6-b62f94a55222" }, // Kapellukh
      { role: "video", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "1df5c304-6da0-80a1-95d2-ff0f30aaabf8",
    slug: "gobanme-no-pierrot-the-evillious-chronicles",
    title: "Gobanme no Pierrot",
    source: "The Evillious Chronicles",
    youtubeId: "8usP4TX6HVw",
    originalUrl: "https://www.youtube.com/watch?v=A28o4YU32yM",
    publishedAt: "2025-04-20",
    categories: ["vocaloid"],
    catImagePath: "/covers/gobanme-no-pierrot-the-evillious-chronicles.webp",
    credits: [
      { role: "translation", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "vocals", memberId: "4088fc8a-7530-4d1a-9d56-eef85a156d84" }, // SA10
      { role: "backingVocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "backingVocals", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "art", memberId: "f87c8e13-c056-4399-8474-1b4dc3caee99" }, // bonnbonn3000
      { role: "video", memberId: "f7097f6d-3348-4522-a039-f842ac7823c5" }, // finkle
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "1df5c304-6da0-8001-bea2-fe17c680c5a9",
    slug: "spider-dance-undertale",
    title: "Spider dance",
    source: "Undertale",
    youtubeId: "Bc8pI1dB-ME",
    originalUrl: "https://www.youtube.com/watch?v=HW-Jr4M4w90",
    publishedAt: "2025-04-17",
    categories: ["games"],
    catImagePath: "/covers/spider-dance-undertale.webp",
    credits: [
      { role: "translation", memberId: "f7097f6d-3348-4522-a039-f842ac7823c5" }, // finkle
      { role: "vocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "art", memberId: "062f18e6-31e3-40b2-a396-71859ce9be97" }, // KsenaKot
      { role: "video", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "video", memberId: "5c2a7474-75ed-4977-a724-34f43466577c" }, // mooncatcher
      { role: "coverArt", memberId: "f87c8e13-c056-4399-8474-1b4dc3caee99" }, // bonnbonn3000
    ],
  },
  {
    id: "1d65c304-6da0-80c2-80bf-f31d02f3f3d0",
    slug: "shaman-king-shaman-king-op",
    title: "Shaman King",
    source: "Shaman King OP",
    youtubeId: "DYz2LpLGi60",
    originalUrl: "https://www.youtube.com/watch?v=E9FBEzM5SHY",
    publishedAt: "2025-04-13",
    categories: ["anime"],
    catImagePath: "/covers/shaman-king-shaman-king-op.webp",
    credits: [
      { role: "translation", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "editing", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "vocals", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "backingVocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "tuning", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "timing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "mixing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "instrumental", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "art", memberId: "062f18e6-31e3-40b2-a396-71859ce9be97" }, // KsenaKot
      { role: "video", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "1d15c304-6da0-801e-a4aa-c1374cbca93a",
    slug: "catch-you-catch-me-cardcaptor-sakura-op-1",
    title: "Catch You Catch Me!",
    source: "Cardcaptor Sakura OP 1",
    youtubeId: "t_AkDUWAkwg",
    originalUrl: "https://www.youtube.com/watch?v=6gpcPYDkPdg",
    publishedAt: "2025-04-10",
    categories: ["anime"],
    catImagePath: "/covers/catch-you-catch-me-cardcaptor-sakura-op-1.webp",
    credits: [
      { role: "translation", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "vocals", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "mixing", memberId: "1105c304-6da0-8075-83e5-c1d38fe24736" }, // Gudwaa
      { role: "art", memberId: "83fca6d0-9602-4ea3-80b4-607147842772" }, // V
      { role: "art", memberId: "d3db5f58-c685-41dc-8df8-d04e13f840aa" }, // ChibaDeer
      { role: "video", memberId: "ce384cca-25ba-4183-b7a9-f3172d80afd1" }, // Helga Victim
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "1ce5c304-6da0-8039-9e2b-f93bcc65c19b",
    slug: "holding-out-for-a-hero-shrek-2-ost",
    title: "Holding Out For a Hero",
    source: "Shrek 2 OST",
    youtubeId: "FkByS0abB4Q",
    originalUrl: "https://www.youtube.com/watch?v=A_HjMIjzyMU",
    publishedAt: "2025-04-07",
    categories: ["cartoons"],
    catImagePath: "/covers/holding-out-for-a-hero-shrek-2-ost.webp",
    credits: [
      { role: "translation", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "vocals", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "choir", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "choir", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "choir", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "choir", memberId: "008aea4b-5bcc-4819-985d-4a0a0699c9e1" }, // Snail
      { role: "choir", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
      { role: "choir", memberId: "ce384cca-25ba-4183-b7a9-f3172d80afd1" }, // Helga Victim
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "art", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "video", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "video", memberId: "ce384cca-25ba-4183-b7a9-f3172d80afd1" }, // Helga Victim
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "1c85c304-6da0-80cd-8716-c63a43f76149",
    slug: "ganbare-chrome-google-japan",
    title: "Ganbare! Chrome",
    source: "Google Japan",
    youtubeId: "rl2T0oBIxg0",
    originalUrl: "https://www.youtube.com/watch?v=F50bCrlTbIs",
    publishedAt: "2025-04-01",
    categories: ["jpop"],
    catImagePath: "/covers/ganbare-chrome-google-japan.webp",
    credits: [
      { role: "translation", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "vocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "art", memberId: "6b99c214-c10b-4487-a6c6-b62f94a55222" }, // Kapellukh
      { role: "video", memberId: "ef2ce397-4d0e-4fd7-8780-9c66c36f9e6d" }, // Iruu
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "1c85c304-6da0-8030-859e-e1ecf9ec8df8",
    slug: "cell-block-tango-chicago-ost",
    title: "Cell Block Tango",
    source: "Chicago OST",
    youtubeId: "SD2Uzw-_Rwk",
    originalUrl: "https://www.youtube.com/watch?v=0c2bKZMxEQg",
    publishedAt: "2025-03-30",
    categories: ["musicals"],
    catImagePath: "/covers/cell-block-tango-chicago-ost.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "vocals", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "vocals", memberId: "070771b7-822e-42d2-a509-d03e059c6d8b" }, // youwii
      { role: "vocals", memberId: "76fa7c18-76d4-4455-b555-9a553f603de6" }, // EiviLam
      { role: "vocals", memberId: "4088fc8a-7530-4d1a-9d56-eef85a156d84" }, // SA10
      { role: "vocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "art", memberId: "ce6cc03d-40d4-4bf6-bef1-de4754e1f8af" }, // Academicc
      { role: "video", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "8c8b3e1e-95cf-4a19-8b8a-e94501c0eb0a" }, // finerienn
    ],
  },
  {
    id: "1bf5c304-6da0-800e-a8dc-e6f33cd708b7",
    slug: "beaver-three",
    title: "Beaver",
    source: "Three",
    youtubeId: "ch1YYKm9lSE",
    originalUrl: "https://www.youtube.com/watch?v=NArXe-Wg2D0",
    publishedAt: "2025-03-23",
    categories: ["vocaloid"],
    catImagePath: "/covers/beaver-three.webp",
    credits: [
      { role: "translation", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "vocals", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "art", memberId: "ce6cc03d-40d4-4bf6-bef1-de4754e1f8af" }, // Academicc
      { role: "video", memberId: "ef2ce397-4d0e-4fd7-8780-9c66c36f9e6d" }, // Iruu
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "1be5c304-6da0-8054-ae60-eb889e327d3a",
    slug: "judgment-of-corruption-the-evillious-chronicles",
    title: "Judgment of Corruption",
    source: "The Evillious Chronicles",
    youtubeId: "AYUK8Ga4nUM",
    originalUrl: "https://www.youtube.com/watch?v=xC_lHFBen5k",
    publishedAt: "2025-03-16",
    categories: ["vocaloid"],
    catImagePath: "/covers/judgment-of-corruption-the-evillious-chronicles.webp",
    credits: [
      { role: "translation", memberId: "f7097f6d-3348-4522-a039-f842ac7823c5" }, // finkle
      { role: "vocals", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "mixing", memberId: "1105c304-6da0-8075-83e5-c1d38fe24736" }, // Gudwaa
      { role: "art", memberId: "d3db5f58-c685-41dc-8df8-d04e13f840aa" }, // ChibaDeer
      { role: "video", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "1be5c304-6da0-8092-a433-f2737a9e6383",
    slug: "aijou-rettousei-kairiki-bear",
    title: "Aijou Rettousei",
    source: "Kairiki Bear",
    youtubeId: "i9qKcQticnQ",
    originalUrl: "https://www.youtube.com/watch?v=eEuIHatfgkE",
    publishedAt: "2025-03-13",
    categories: ["vocaloid"],
    catImagePath: "/covers/aijou-rettousei-kairiki-bear.webp",
    credits: [
      { role: "translation", memberId: "f7097f6d-3348-4522-a039-f842ac7823c5" }, // finkle
      { role: "vocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "art", memberId: "ce6cc03d-40d4-4bf6-bef1-de4754e1f8af" }, // Academicc
      { role: "video", memberId: "f7097f6d-3348-4522-a039-f842ac7823c5" }, // finkle
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
    ],
  },
  {
    id: "1b15c304-6da0-8099-b6a1-e1c7231033e7",
    slug: "egotistic-mamamoo",
    title: "Egotistic",
    source: "MAMAMOO",
    youtubeId: "8hW-d3C8vXI",
    originalUrl: "https://www.youtube.com/watch?v=G5UM2rOyqr4",
    publishedAt: "2025-03-09",
    categories: ["kpop"],
    catImagePath: "/covers/egotistic-mamamoo.webp",
    credits: [
      { role: "translation", memberId: "5c5e97fd-d528-43bf-aa9e-5f6cbeb59f4f" }, // Tatia Kichi
      { role: "vocals", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "vocals", memberId: "76fa7c18-76d4-4455-b555-9a553f603de6" }, // EiviLam
      { role: "vocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "76fa7c18-76d4-4455-b555-9a553f603de6" }, // EiviLam
      { role: "harmonyArrangement", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "15a5c304-6da0-8031-9b04-fc27fe352d07" }, // Sora
      { role: "art", memberId: "d3db5f58-c685-41dc-8df8-d04e13f840aa" }, // ChibaDeer
      { role: "video", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "1b15c304-6da0-8052-b4bb-ff8b64a60b28",
    slug: "in-circles-transistor-ost",
    title: "In Circles",
    source: "Transistor OST",
    youtubeId: "si44w4wtbrY",
    originalUrl: "https://www.youtube.com/watch?v=cGMWL8cOeAU",
    publishedAt: "2025-03-06",
    categories: ["games"],
    catImagePath: "/covers/in-circles-transistor-ost.webp",
    credits: [
      { role: "translation", memberId: "6353182e-1bcd-4935-a6ec-cf1cb648a8b3" }, // Hally
      { role: "vocals", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "art", memberId: "6b99c214-c10b-4487-a6c6-b62f94a55222" }, // Kapellukh
      { role: "video", memberId: "ef2ce397-4d0e-4fd7-8780-9c66c36f9e6d" }, // Iruu
      { role: "coverArt", memberId: "6b99c214-c10b-4487-a6c6-b62f94a55222" }, // Kapellukh
    ],
  },
  {
    id: "1ad5c304-6da0-803a-a384-db5eaa9efb59",
    slug: "crazy-le-sserafim",
    title: "CRAZY",
    source: "LE SSERAFIM",
    youtubeId: "lNktzzouC5Q",
    originalUrl: "https://www.youtube.com/watch?v=n6B5gQXlB-0",
    publishedAt: "2025-03-02",
    categories: ["kpop"],
    catImagePath: "/covers/crazy-le-sserafim.webp",
    credits: [
      { role: "translation", memberId: "5c5e97fd-d528-43bf-aa9e-5f6cbeb59f4f" }, // Tatia Kichi
      { role: "vocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "vocals", memberId: "76fa7c18-76d4-4455-b555-9a553f603de6" }, // EiviLam
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "vocals", memberId: "070771b7-822e-42d2-a509-d03e059c6d8b" }, // youwii
      { role: "vocals", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "art", memberId: "f87c8e13-c056-4399-8474-1b4dc3caee99" }, // bonnbonn3000
      { role: "video", memberId: "8c8b3e1e-95cf-4a19-8b8a-e94501c0eb0a" }, // finerienn
      { role: "coverArt", memberId: "8c8b3e1e-95cf-4a19-8b8a-e94501c0eb0a" }, // finerienn
      { role: "coverArt", memberId: "f87c8e13-c056-4399-8474-1b4dc3caee99" }, // bonnbonn3000
    ],
  },
  {
    id: "1a75c304-6da0-80b1-9f58-c05044fdba08",
    slug: "down-by-the-river-baldurs-gate-3",
    title: "Down By The River",
    source: "Baldur’s Gate 3",
    youtubeId: "RuY3Y4RScsQ",
    originalUrl: "https://www.youtube.com/watch?v=zSVRtM1x9wQ",
    publishedAt: "2025-02-27",
    categories: ["games"],
    catImagePath: "/covers/down-by-the-river-baldurs-gate-3.webp",
    credits: [
      { role: "translation", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "vocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "tuning", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "timing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "mixing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "art", memberId: "062f18e6-31e3-40b2-a396-71859ce9be97" }, // KsenaKot
      { role: "video", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "062f18e6-31e3-40b2-a396-71859ce9be97" }, // KsenaKot
    ],
  },
  {
    id: "1a75c304-6da0-8079-80b0-c30bfbeb5a88",
    slug: "flashbacker-bocchi-the-rock-ost-kessoku-band",
    title: "Flashbacker",
    source: "Bocchi the Rock! OST kessoku band",
    youtubeId: "_Wwm2JGUdf8",
    originalUrl: "https://www.youtube.com/watch?v=ecVnw_SiREQ",
    publishedAt: "2025-02-23",
    categories: ["anime"],
    catImagePath: "/covers/flashbacker-bocchi-the-rock-ost-kessoku-band.webp",
    credits: [
      { role: "translation", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "art", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "video", memberId: "ef2ce397-4d0e-4fd7-8780-9c66c36f9e6d" }, // Iruu
      { role: "coverArt", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
    ],
  },
  {
    id: "1a75c304-6da0-8092-8f15-d8118befd46c",
    slug: "bitter-choco-decoration-syudou",
    title: "Bitter Choco Decoration",
    source: "syudou",
    youtubeId: "rXOrNpGwOPo",
    originalUrl: "https://www.youtube.com/watch?v=XCyKJD6uQyg",
    publishedAt: "2025-02-20",
    categories: ["vocaloid"],
    catImagePath: "/covers/bitter-choco-decoration-syudou.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "translation", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "literalTranslation", memberId: "f7097f6d-3348-4522-a039-f842ac7823c5" }, // finkle
      { role: "vocals", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "backingVocals", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "tuning", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "art", memberId: "ce6cc03d-40d4-4bf6-bef1-de4754e1f8af" }, // Academicc
      { role: "video", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "1a75c304-6da0-803b-ad1e-c37688102965",
    slug: "dont-say-lazy-k-on-ed-1",
    title: "Don’t say “lazy”",
    source: "K-On! ED 1",
    youtubeId: "qnHylhiuVAo",
    originalUrl: "https://www.youtube.com/watch?v=5CSNv9MNEC4",
    publishedAt: "2025-02-16",
    categories: ["anime"],
    catImagePath: "/covers/dont-say-lazy-k-on-ed-1.webp",
    credits: [
      { role: "translation", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "backingVocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "15a5c304-6da0-8031-9b04-fc27fe352d07" }, // Sora
      { role: "art", memberId: "ce6cc03d-40d4-4bf6-bef1-de4754e1f8af" }, // Academicc
      { role: "video", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "1a75c304-6da0-80cc-baa9-d39f94c4b082",
    slug: "love-shot-exo",
    title: "Love Shot",
    source: "EXO",
    youtubeId: "brTgXC17SAQ",
    originalUrl: "https://www.youtube.com/watch?v=pSudEWBAYRE",
    publishedAt: "2025-02-14",
    categories: ["kpop"],
    catImagePath: "/covers/love-shot-exo.webp",
    credits: [
      { role: "translation", memberId: "5c5e97fd-d528-43bf-aa9e-5f6cbeb59f4f" }, // Tatia Kichi
      { role: "vocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "vocals", memberId: "76fa7c18-76d4-4455-b555-9a553f603de6" }, // EiviLam
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "art", memberId: "f79f8928-1336-468b-b0c1-6e9a8b6df3f0" }, // Nawkuun
      { role: "video", memberId: "ef2ce397-4d0e-4fd7-8780-9c66c36f9e6d" }, // Iruu
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "1a75c304-6da0-807c-9374-df97f2c2301f",
    slug: "elan-nightwish",
    title: "Élan",
    source: "Nightwish",
    youtubeId: "IBtYUAkDnC4",
    originalUrl: "https://www.youtube.com/watch?v=zPonioDYnoY",
    publishedAt: "2025-02-11",
    categories: ["pop"],
    catImagePath: "/covers/elan-nightwish.webp",
    credits: [
      { role: "translation", memberId: "6353182e-1bcd-4935-a6ec-cf1cb648a8b3" }, // Hally
      { role: "vocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "backingVocals", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "art", memberId: "062f18e6-31e3-40b2-a396-71859ce9be97" }, // KsenaKot
      { role: "video", memberId: "ce384cca-25ba-4183-b7a9-f3172d80afd1" }, // Helga Victim
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "1a75c304-6da0-8007-b127-c0746e21feba",
    slug: "golden-time-lover-fullmetal-alchemist-brotherhood-op3",
    title: "Golden Time Lover",
    source: "Fullmetal Alchemist Brotherhood OP3",
    youtubeId: "8Ma_rO3EQuY",
    originalUrl: "https://www.youtube.com/watch?v=0iAF8TJAqp4",
    publishedAt: "2025-02-09",
    categories: ["anime"],
    catImagePath: "/covers/golden-time-lover-fullmetal-alchemist-brotherhood-op3.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
      { role: "backingVocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "tuning", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "timing", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
      { role: "harmonyArrangement", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "mixing", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "art", memberId: "e881515f-702b-4b6a-851d-f9b440851c87" }, // rraattooz
      { role: "video", memberId: "473e37be-41dc-4f08-ab7c-dc26d0336abf" }, // Bigidun
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "1925c304-6da0-805d-8487-e9532902d4bd",
    slug: "pop-in-2-oshi-no-ko-ost",
    title: "POP IN 2",
    source: "Oshi no Ko OST",
    youtubeId: "Qk7CTH-MOIk",
    originalUrl: "https://youtu.be/c7E-tgmFuzw",
    publishedAt: "2025-02-06",
    categories: ["anime"],
    catImagePath: "/covers/pop-in-2-oshi-no-ko-ost.webp",
    credits: [
      { role: "translation", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "vocals", memberId: "4088fc8a-7530-4d1a-9d56-eef85a156d84" }, // SA10
      { role: "vocals", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "mixing", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "art", memberId: "f87c8e13-c056-4399-8474-1b4dc3caee99" }, // bonnbonn3000
      { role: "video", memberId: "ef2ce397-4d0e-4fd7-8780-9c66c36f9e6d" }, // Iruu
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "backingVocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
    ],
  },
  {
    id: "1905c304-6da0-8026-9309-cb4657943a20",
    slug: "bake-no-hana-project-sekai-feat-nakiso",
    title: "Bake no hana",
    source: "Project SEKAI feat. NAKISO",
    youtubeId: "1xSky8AyvU8",
    originalUrl: "https://youtu.be/jaSJ4t2ITW8",
    publishedAt: "2025-02-04",
    categories: ["vocaloid", "games"],
    catImagePath: "/covers/bake-no-hana-project-sekai-feat-nakiso.webp",
    credits: [
      { role: "translation", memberId: "f7097f6d-3348-4522-a039-f842ac7823c5" }, // finkle
      { role: "vocals", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "tuning", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "timing", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "mixing", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "art", memberId: "d3db5f58-c685-41dc-8df8-d04e13f840aa" }, // ChibaDeer
      { role: "video", memberId: "f7097f6d-3348-4522-a039-f842ac7823c5" }, // finkle
      { role: "coverArt", memberId: "f87c8e13-c056-4399-8474-1b4dc3caee99" }, // bonnbonn3000
    ],
  },
  {
    id: "18f5c304-6da0-80cd-84c3-d51c4f17d7e7",
    slug: "run-sakamoto-run-sakamoto-days-op1",
    title: "Run Sakamoto Run",
    source: "Sakamoto Days OP1",
    youtubeId: "b2nOocZkgHs",
    originalUrl: "https://www.youtube.com/watch?v=uj1DkgXSR4w",
    publishedAt: "2025-02-02",
    categories: ["anime"],
    catImagePath: "/covers/run-sakamoto-run-sakamoto-days-op1.webp",
    credits: [
      { role: "translation", memberId: "f7097f6d-3348-4522-a039-f842ac7823c5" }, // finkle
      { role: "vocals", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "mixing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "art", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "video", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "18f5c304-6da0-8021-b100-d2d415baaf1c",
    slug: "reawaker-solo-leveling-s2-op",
    title: "ReawakeR",
    source: "Solo Leveling S2 OP",
    youtubeId: "CrOZ3JafNKM",
    originalUrl: "https://www.youtube.com/watch?v=sgnYEfM7U2U",
    publishedAt: "2025-01-30",
    categories: ["anime"],
    catImagePath: "/covers/reawaker-solo-leveling-s2-op.webp",
    credits: [
      { role: "translation", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "vocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "vocals", memberId: "18f5c304-6da0-80e3-9bc5-c4178fe27579" }, // Babai
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "76fa7c18-76d4-4455-b555-9a553f603de6" }, // EiviLam
      { role: "mixing", memberId: "15a5c304-6da0-8031-9b04-fc27fe352d07" }, // Sora
      { role: "art", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "video", memberId: "473e37be-41dc-4f08-ab7c-dc26d0336abf" }, // Bigidun
      { role: "coverArt", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
    ],
  },
  {
    id: "1885c304-6da0-8031-8532-c1f8583ef13c",
    slug: "ifuudoudou-umetora",
    title: "Ifuudoudou",
    source: "Umetora",
    youtubeId: "ueMikjkVa8M",
    originalUrl: "https://www.youtube.com/watch?v=xGNQOqtGU_E",
    publishedAt: "2025-01-26",
    categories: ["vocaloid"],
    catImagePath: "/covers/ifuudoudou-umetora.webp",
    credits: [
      { role: "translation", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "vocals", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "vocals", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "vocals", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "vocals", memberId: "f87c8e13-c056-4399-8474-1b4dc3caee99" }, // bonnbonn3000
      { role: "vocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "art", memberId: "6b99c214-c10b-4487-a6c6-b62f94a55222" }, // Kapellukh
      { role: "art", memberId: "ce6cc03d-40d4-4bf6-bef1-de4754e1f8af" }, // Academicc
      { role: "video", memberId: "f7097f6d-3348-4522-a039-f842ac7823c5" }, // finkle
      { role: "video", memberId: "5c2a7474-75ed-4977-a724-34f43466577c" }, // mooncatcher
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "1845c304-6da0-8088-9c11-c87bd94a3df6",
    slug: "nyan-maretu",
    title: "Nyan",
    source: "MARETU",
    youtubeId: "uLoHN_Fxhzc",
    originalUrl: "https://www.youtube.com/watch?v=SOhCtSuVSWo",
    publishedAt: "2025-01-23",
    categories: ["vocaloid"],
    catImagePath: "/covers/nyan-maretu.webp",
    credits: [
      { role: "translation", memberId: "f7097f6d-3348-4522-a039-f842ac7823c5" }, // finkle
      { role: "vocals", memberId: "070771b7-822e-42d2-a509-d03e059c6d8b" }, // youwii
      { role: "backingVocals", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "tuning", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "timing", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "mixing", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "art", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "video", memberId: "f7097f6d-3348-4522-a039-f842ac7823c5" }, // finkle
      { role: "coverArt", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
    ],
  },
  {
    id: "1805c304-6da0-80a2-8b90-eff9318abb21",
    slug: "majima-no-majirock-yakuza-black-panther-2",
    title: "Majima no MajiROCK",
    source: "Yakuza: Black Panther 2",
    youtubeId: "BUYil9V5kQ4",
    originalUrl: "https://www.youtube.com/watch?v=dMcZhtuHOqw",
    publishedAt: "2025-01-19",
    categories: ["games"],
    catImagePath: "/covers/majima-no-majirock-yakuza-black-panther-2.webp",
    credits: [
      { role: "translation", memberId: "0947ee51-1fd2-44ec-9231-35a522ef9b01" }, // Louly
      { role: "vocals", memberId: "008aea4b-5bcc-4819-985d-4a0a0699c9e1" }, // Snail
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "1105c304-6da0-8075-83e5-c1d38fe24736" }, // Gudwaa
      { role: "art", memberId: "e881515f-702b-4b6a-851d-f9b440851c87" }, // rraattooz
      { role: "video", memberId: "ef2ce397-4d0e-4fd7-8780-9c66c36f9e6d" }, // Iruu
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "1805c304-6da0-80b5-97ae-f3694a562eb1",
    slug: "everything-stays-adventure-time-ost",
    title: "Everything Stays",
    source: "Adventure Time OST",
    youtubeId: "BEamaWMoCJ8",
    originalUrl: "https://www.youtube.com/watch?v=Lr0UOKd1dd0",
    publishedAt: "2025-01-16",
    categories: ["cartoons"],
    catImagePath: "/covers/everything-stays-adventure-time-ost.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "art", memberId: "062f18e6-31e3-40b2-a396-71859ce9be97" }, // KsenaKot
      { role: "video", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "17c5c304-6da0-80f1-887c-c36339ef0757",
    slug: "the-feels-twice",
    title: "The Feels",
    source: "Twice",
    youtubeId: "Q844GKjwXYQ",
    originalUrl: "https://www.youtube.com/watch?v=f5_wn8mexmM",
    publishedAt: "2025-01-12",
    categories: ["kpop"],
    catImagePath: "/covers/the-feels-twice.webp",
    credits: [
      { role: "translation", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "vocals", memberId: "76fa7c18-76d4-4455-b555-9a553f603de6" }, // EiviLam
      { role: "vocals", memberId: "070771b7-822e-42d2-a509-d03e059c6d8b" }, // youwii
      { role: "vocals", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "mixing", memberId: "15a5c304-6da0-8031-9b04-fc27fe352d07" }, // Sora
      { role: "art", memberId: "a4f6e5f4-4fdc-48e3-a72f-a542a73574dc" }, // Sugarich
      { role: "video", memberId: "8c8b3e1e-95cf-4a19-8b8a-e94501c0eb0a" }, // finerienn
      { role: "coverArt", memberId: "8c8b3e1e-95cf-4a19-8b8a-e94501c0eb0a" }, // finerienn
    ],
  },
  {
    id: "17c5c304-6da0-80b1-9c37-e95de2052819",
    slug: "here-the-ancient-magus-bride-op1",
    title: "Here",
    source: "The Ancient Magus’ Bride OP1",
    youtubeId: "N4pVZ3AxOFg",
    originalUrl: "https://www.youtube.com/watch?v=SNUOYgeuwso",
    publishedAt: "2025-01-09",
    categories: ["anime"],
    catImagePath: "/covers/here-the-ancient-magus-bride-op1.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "art", memberId: "062f18e6-31e3-40b2-a396-71859ce9be97" }, // KsenaKot
      { role: "video", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "coverArt", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
    ],
  },
  {
    id: "1725c304-6da0-8047-b2e5-f25b660c8c4a",
    slug: "soldier-poet-king-the-oh-hellos",
    title: "Soldier, Poet, King",
    source: "The Oh Hellos",
    youtubeId: "4aCMQlrLxTw",
    originalUrl: "https://www.youtube.com/watch?v=uedJx6hkKS0",
    publishedAt: "2025-01-05",
    categories: ["pop"],
    catImagePath: "/covers/soldier-poet-king-the-oh-hellos.webp",
    credits: [
      { role: "translation", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "vocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "choir", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "choir", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "choir", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "choir", memberId: "6b99c214-c10b-4487-a6c6-b62f94a55222" }, // Kapellukh
      { role: "choir", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "art", memberId: "6b99c214-c10b-4487-a6c6-b62f94a55222" }, // Kapellukh
      { role: "animation", memberId: "6b99c214-c10b-4487-a6c6-b62f94a55222" }, // Kapellukh
      { role: "video", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "16e5c304-6da0-8025-b9af-efd893e55baf",
    slug: "tokyo-winter-session-honeyworks",
    title: "Tokyo Winter Session",
    source: "HoneyWorks",
    youtubeId: "LAJX2fGQIZM",
    originalUrl: "https://www.youtube.com/watch?v=jePk5vWvyFk",
    publishedAt: "2025-01-01",
    categories: ["anime"],
    catImagePath: "/covers/tokyo-winter-session-honeyworks.webp",
    credits: [
      { role: "translation", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "vocals", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "vocals", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
      { role: "vocals", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "vocals", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "vocals", memberId: "070771b7-822e-42d2-a509-d03e059c6d8b" }, // youwii
      { role: "vocals", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "art", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "art", memberId: "062f18e6-31e3-40b2-a396-71859ce9be97" }, // KsenaKot
      { role: "art", memberId: "f79f8928-1336-468b-b0c1-6e9a8b6df3f0" }, // Nawkuun
      { role: "video", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "coverArt", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
    ],
  },
  {
    id: "16b5c304-6da0-802b-bdbf-ceb43777c96b",
    slug: "fantastic-arcane-2-ost",
    title: "Fantastic",
    source: "Arcane 2 OST",
    youtubeId: "g-loKf5gSok",
    originalUrl: "https://www.youtube.com/watch?v=t9mpyRzipww",
    publishedAt: "2024-12-29",
    categories: ["cartoons"],
    catImagePath: "/covers/fantastic-arcane-2-ost.webp",
    credits: [
      { role: "translation", memberId: "6353182e-1bcd-4935-a6ec-cf1cb648a8b3" }, // Hally
      { role: "vocals", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "15a5c304-6da0-8031-9b04-fc27fe352d07" }, // Sora
      { role: "art", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "video", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
    ],
  },
  {
    id: "1675c304-6da0-806e-a77b-e05b350100fe",
    slug: "holy-night-toradora-ost",
    title: "Holy Night",
    source: "Toradora OST",
    youtubeId: "n3iRUEEwBj8",
    originalUrl: "https://www.youtube.com/watch?v=bCih9L78dHE",
    publishedAt: "2024-12-25",
    categories: ["anime"],
    catImagePath: "/covers/holy-night-toradora-ost.webp",
    credits: [
      { role: "translation", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "editing", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "vocals", memberId: "070771b7-822e-42d2-a509-d03e059c6d8b" }, // youwii
      { role: "backingVocals", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "art", memberId: "f79f8928-1336-468b-b0c1-6e9a8b6df3f0" }, // Nawkuun
      { role: "video", memberId: "5c2a7474-75ed-4977-a724-34f43466577c" }, // mooncatcher
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "1655c304-6da0-8025-8637-c11eb982a46b",
    slug: "forever-fall-rwby-pyrrhas-theme",
    title: "Forever Fall",
    source: "RWBY Pyrrha’s theme",
    youtubeId: "01POQHVLoi8",
    originalUrl: "https://www.youtube.com/watch?v=u7nTwkJEa8I",
    publishedAt: "2024-12-22",
    categories: ["rwby"],
    catImagePath: "/covers/forever-fall-rwby-pyrrhas-theme.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "1105c304-6da0-8075-83e5-c1d38fe24736" }, // Gudwaa
      { role: "art", memberId: "1495c304-6da0-80c5-91df-ccb6d847eac4" }, // loemyn
      { role: "video", memberId: "473e37be-41dc-4f08-ab7c-dc26d0336abf" }, // Bigidun
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "1615c304-6da0-805c-8433-f42731556db3",
    slug: "1-mob-psycho-100-op3",
    title: "1",
    source: "Mob Psycho 100 OP3",
    youtubeId: "ZnXtSnv7uxI",
    originalUrl: "https://www.youtube.com/watch?v=PB4VaN_qV3Q",
    publishedAt: "2024-12-19",
    categories: ["anime"],
    catImagePath: "/covers/1-mob-psycho-100-op3.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "choir", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "choir", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "choir", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "choir", memberId: "1035c304-6da0-8049-80e7-fca06050f706" }, // murk
      { role: "choir", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "choir", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
      { role: "choir", memberId: "6b99c214-c10b-4487-a6c6-b62f94a55222" }, // Kapellukh
      { role: "tuning", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
      { role: "timing", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
      { role: "timing", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "mixing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "art", memberId: "6b99c214-c10b-4487-a6c6-b62f94a55222" }, // Kapellukh
      { role: "art", memberId: "7ac4cf4e-e518-4302-95d6-9cb01929fe34" }, // AmaDeusAmantius
      { role: "video", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "coverArt", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
    ],
  },
  {
    id: "15d5c304-6da0-8070-93e4-d0db99a97929",
    slug: "we-are-one-piece-op",
    title: "We Are!",
    source: "One Piece OP",
    youtubeId: "Bzs93-m9MKA",
    originalUrl: "https://www.youtube.com/watch?v=2mXQ4rqzFSQ",
    publishedAt: "2024-12-15",
    categories: ["anime"],
    catImagePath: "/covers/we-are-one-piece-op.webp",
    credits: [
      { role: "translation", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "vocals", memberId: "008aea4b-5bcc-4819-985d-4a0a0699c9e1" }, // Snail
      { role: "choir", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "choir", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "choir", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "choir", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "art", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "video", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
    ],
  },
  {
    id: "15a5c304-6da0-80ec-8187-c49955fcf1a3",
    slug: "great-days-jojos-bizarre-adventure-op7",
    title: "Great Days",
    source: "JoJo's Bizarre Adventure OP7",
    youtubeId: "98mlOmbDgLI",
    originalUrl: "https://www.youtube.com/watch?v=UztXN2rKQNc",
    publishedAt: "2024-12-12",
    categories: ["anime"],
    catImagePath: "/covers/great-days-jojos-bizarre-adventure-op7.webp",
    credits: [
      { role: "translation", memberId: "0947ee51-1fd2-44ec-9231-35a522ef9b01" }, // Louly
      { role: "vocals", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "vocals", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "choir", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "choir", memberId: "6b99c214-c10b-4487-a6c6-b62f94a55222" }, // Kapellukh
      { role: "choir", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
      { role: "choir", memberId: "062f18e6-31e3-40b2-a396-71859ce9be97" }, // KsenaKot
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "art", memberId: "e881515f-702b-4b6a-851d-f9b440851c87" }, // rraattooz
      { role: "video", memberId: "ef2ce397-4d0e-4fd7-8780-9c66c36f9e6d" }, // Iruu
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "15a5c304-6da0-80ab-966c-ebdfc971f1c0",
    slug: "kakome-kakome-zawazawap",
    title: "Kakome Kakome",
    source: "ZawazawaP",
    youtubeId: "9jY0bC-H3W4",
    originalUrl: "https://www.nicovideo.jp/watch/sm6107122",
    publishedAt: "2024-12-08",
    categories: ["vocaloid"],
    catImagePath: "/covers/kakome-kakome-zawazawap.webp",
    credits: [
      { role: "translation", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "vocals", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "vocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "choir", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "choir", memberId: "ce384cca-25ba-4183-b7a9-f3172d80afd1" }, // Helga Victim
      { role: "choir", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "choir", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "tuning", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "timing", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "mixing", memberId: "15a5c304-6da0-8031-9b04-fc27fe352d07" }, // Sora
      { role: "art", memberId: "6b99c214-c10b-4487-a6c6-b62f94a55222" }, // Kapellukh
      { role: "video", memberId: "f7097f6d-3348-4522-a039-f842ac7823c5" }, // finkle
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "15a5c304-6da0-8037-aa27-e42cd81b5aeb",
    slug: "orange-haikyuu-movie-ed",
    title: "Orange",
    source: "Haikyuu!! Movie ED",
    youtubeId: "Ewi_so6XO4E",
    originalUrl: "https://www.youtube.com/watch?v=YkVjY1F-Eoc",
    publishedAt: "2024-12-05",
    categories: ["anime"],
    catImagePath: "/covers/orange-haikyuu-movie-ed.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "literalTranslation", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "vocals", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
      { role: "tuning", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "tuning", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
      { role: "timing", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "art", memberId: "d3db5f58-c685-41dc-8df8-d04e13f840aa" }, // ChibaDeer
      { role: "video", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "14f5c304-6da0-80fa-83d6-e1769e6eb8b3",
    slug: "wannabe-itzy",
    title: "WANNABE",
    source: "ITZY",
    youtubeId: "vWxBMumjscw",
    originalUrl: "https://www.youtube.com/watch?v=fE2h3lGlOsk",
    publishedAt: "2024-12-01",
    categories: ["kpop"],
    catImagePath: "/covers/wannabe-itzy.webp",
    credits: [
      { role: "translation", memberId: "5c5e97fd-d528-43bf-aa9e-5f6cbeb59f4f" }, // Tatia Kichi
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "vocals", memberId: "76fa7c18-76d4-4455-b555-9a553f603de6" }, // EiviLam
      { role: "vocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "vocals", memberId: "f6ddd1a7-0520-4147-9555-685409c347c7" }, // Nabi
      { role: "tuning", memberId: "76fa7c18-76d4-4455-b555-9a553f603de6" }, // EiviLam
      { role: "timing", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "mixing", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "art", memberId: "8c8b3e1e-95cf-4a19-8b8a-e94501c0eb0a" }, // finerienn
      { role: "video", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "coverArt", memberId: "8c8b3e1e-95cf-4a19-8b8a-e94501c0eb0a" }, // finerienn
    ],
  },
  {
    id: "14f5c304-6da0-80fd-be58-e636eaf8ca2e",
    slug: "candy-store-heathers",
    title: "Candy Store",
    source: "Heathers",
    youtubeId: "urT3Y4GrI60",
    originalUrl: "https://www.youtube.com/watch?v=_57ZW9kq1X8",
    publishedAt: "2024-11-28",
    categories: ["musicals"],
    catImagePath: "/covers/candy-store-heathers.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "vocals", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "vocals", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "choir", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "choir", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "mixing", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "art", memberId: "d3db5f58-c685-41dc-8df8-d04e13f840aa" }, // ChibaDeer
      { role: "video", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "1495c304-6da0-8033-8d1b-db804fb86731",
    slug: "totemo-suteki-na-rokugatsu-deshita-eight",
    title: "Totemo Suteki na Rokugatsu Deshita",
    source: "Eight",
    youtubeId: "BNTfETk2sUo",
    originalUrl: "https://www.youtube.com/watch?v=EzfT_w2QLlc",
    publishedAt: "2024-11-24",
    categories: ["vocaloid"],
    catImagePath: "/covers/totemo-suteki-na-rokugatsu-deshita-eight.webp",
    credits: [
      { role: "translation", memberId: "f7097f6d-3348-4522-a039-f842ac7823c5" }, // finkle
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "art", memberId: "83fca6d0-9602-4ea3-80b4-607147842772" }, // V
      { role: "video", memberId: "f7097f6d-3348-4522-a039-f842ac7823c5" }, // finkle
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "1495c304-6da0-809f-a117-f45ad72818e4",
    slug: "defying-gravity-wicked",
    title: "Defying Gravity",
    source: "Wicked",
    youtubeId: "JtOoE1GuYV0",
    originalUrl: "https://www.youtube.com/watch?v=l0Bs_eaXaCo",
    publishedAt: "2024-11-21",
    categories: ["musicals"],
    catImagePath: "/covers/defying-gravity-wicked.webp",
    credits: [
      { role: "translation", memberId: "6353182e-1bcd-4935-a6ec-cf1cb648a8b3" }, // Hally
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "backingVocals", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "choir", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "choir", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "choir", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "choir", memberId: "008aea4b-5bcc-4819-985d-4a0a0699c9e1" }, // Snail
      { role: "choir", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
      { role: "choir", memberId: "ce384cca-25ba-4183-b7a9-f3172d80afd1" }, // Helga Victim
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "art", memberId: "1495c304-6da0-80c5-91df-ccb6d847eac4" }, // loemyn
      { role: "video", memberId: "ce384cca-25ba-4183-b7a9-f3172d80afd1" }, // Helga Victim
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "1415c304-6da0-8020-8247-c4aaf2a43957",
    slug: "love-like-you-steven-universe-ed",
    title: "Love Like You",
    source: "Steven Universe ED",
    youtubeId: "nRVMh-zUSMM",
    originalUrl: "https://www.youtube.com/watch?v=GDTD24KsdGc",
    publishedAt: "2024-11-17",
    categories: ["cartoons"],
    catImagePath: "/covers/love-like-you-steven-universe-ed.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "mixing", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "art", memberId: "ce6cc03d-40d4-4bf6-bef1-de4754e1f8af" }, // Academicc
      { role: "video", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "f87c8e13-c056-4399-8474-1b4dc3caee99" }, // bonnbonn3000
    ],
  },
  {
    id: "1415c304-6da0-805b-a6f4-fd15231b0fdb",
    slug: "megitsune-babymetal",
    title: "Megitsune",
    source: "BABYMETAL",
    youtubeId: "rz822txxfkw",
    originalUrl: "https://www.youtube.com/watch?v=cK3NMZAUKGw",
    publishedAt: "2024-11-15",
    categories: ["jpop"],
    catImagePath: "/covers/megitsune-babymetal.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "backingVocals", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "backingVocals", memberId: "ef2ce397-4d0e-4fd7-8780-9c66c36f9e6d" }, // Iruu
      { role: "tuning", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "mixing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "art", memberId: "2a05d6ff-0fce-4e94-8384-e3bd99b2de3b" }, // dineya_dd
      { role: "video", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "13a5c304-6da0-80c4-9798-fd781d6f9b3e",
    slug: "cold-rwby-ost",
    title: "Cold",
    source: "RWBY OST",
    youtubeId: "XZJXsRjAeks",
    originalUrl: "https://www.youtube.com/watch?v=t2XgGSdMWSQ",
    publishedAt: "2024-11-10",
    categories: ["rwby"],
    catImagePath: "/covers/cold-rwby-ost.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "6b99c214-c10b-4487-a6c6-b62f94a55222" }, // Kapellukh
      { role: "mixing", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "art", memberId: "070771b7-822e-42d2-a509-d03e059c6d8b" }, // youwii
      { role: "video", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "1375c304-6da0-8061-aebf-fa7f28d3557d",
    slug: "beautiful-world-neon-genesis-evangelion-ost",
    title: "Beautiful World",
    source: "Neon Genesis Evangelion OST",
    youtubeId: "Ep32MnJKZho",
    originalUrl: "https://www.youtube.com/watch?v=owtCcAis7DE",
    publishedAt: "2024-11-07",
    categories: ["anime"],
    catImagePath: "/covers/beautiful-world-neon-genesis-evangelion-ost.webp",
    credits: [
      { role: "translation", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "vocals", memberId: "76fa7c18-76d4-4455-b555-9a553f603de6" }, // EiviLam
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "art", memberId: "83fca6d0-9602-4ea3-80b4-607147842772" }, // V
      { role: "video", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "1335c304-6da0-80e8-990b-d93a43a2dc63",
    slug: "apt-rose-bruno-mars",
    title: "APT.",
    source: "ROSÉ & Bruno Mars",
    youtubeId: "vzVwXP9LkG8",
    originalUrl: "https://www.youtube.com/watch?v=ekr2nIex040",
    publishedAt: "2024-11-03",
    categories: ["pop"],
    catImagePath: "/covers/apt-rose-bruno-mars.webp",
    credits: [
      { role: "translation", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "translation", memberId: "76fa7c18-76d4-4455-b555-9a553f603de6" }, // EiviLam
      { role: "vocals", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "vocals", memberId: "76fa7c18-76d4-4455-b555-9a553f603de6" }, // EiviLam
      { role: "choir", memberId: "ef2ce397-4d0e-4fd7-8780-9c66c36f9e6d" }, // Iruu
      { role: "choir", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "mixing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "instrumental", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "video", memberId: "ef2ce397-4d0e-4fd7-8780-9c66c36f9e6d" }, // Iruu
      { role: "coverArt", memberId: "ef2ce397-4d0e-4fd7-8780-9c66c36f9e6d" }, // Iruu
    ],
  },
  {
    id: "1335c304-6da0-8052-9f24-d76831b7781a",
    slug: "sexy-mean-girls",
    title: "Sexy",
    source: "Mean Girls",
    youtubeId: "kvDdrCeQOis",
    originalUrl: "https://www.youtube.com/watch?v=--ZCxrplQHo",
    publishedAt: "2024-10-31",
    categories: ["musicals"],
    catImagePath: "/covers/sexy-mean-girls.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "choir", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "choir", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "choir", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "choir", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "choir", memberId: "f87c8e13-c056-4399-8474-1b4dc3caee99" }, // bonnbonn3000
      { role: "choir", memberId: "ce384cca-25ba-4183-b7a9-f3172d80afd1" }, // Helga Victim
      { role: "choir", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "choir", memberId: "070771b7-822e-42d2-a509-d03e059c6d8b" }, // youwii
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "art", memberId: "8c8b3e1e-95cf-4a19-8b8a-e94501c0eb0a" }, // finerienn
      { role: "video", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "8c8b3e1e-95cf-4a19-8b8a-e94501c0eb0a" }, // finerienn
    ],
  },
  {
    id: "12c5c304-6da0-80f5-9b9e-c9eac5a9740a",
    slug: "villain-k-da",
    title: "Villain",
    source: "K/DA",
    youtubeId: "3VEId8DFa10",
    originalUrl: "https://www.youtube.com/watch?v=xoWxv2yZXLQ",
    publishedAt: "2024-10-27",
    categories: ["games", "kpop"],
    catImagePath: "/covers/villain-k-da.webp",
    credits: [
      { role: "translation", memberId: "6353182e-1bcd-4935-a6ec-cf1cb648a8b3" }, // Hally
      { role: "vocals", memberId: "76fa7c18-76d4-4455-b555-9a553f603de6" }, // EiviLam
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "art", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "video", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
    ],
  },
  {
    id: "1295c304-6da0-80a8-bd25-e625b3e1719a",
    slug: "i-cant-decide-scissor-sisters",
    title: "I can’t decide",
    source: "Scissor Sisters",
    youtubeId: "g1Q2bZ46Ljo",
    originalUrl: "https://www.youtube.com/watch?v=0HrruXyo04g",
    publishedAt: "2024-10-24",
    categories: ["pop"],
    catImagePath: "/covers/i-cant-decide-scissor-sisters.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "mixing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "art", memberId: "6b99c214-c10b-4487-a6c6-b62f94a55222" }, // Kapellukh
      { role: "art", memberId: "ce6cc03d-40d4-4bf6-bef1-de4754e1f8af" }, // Academicc
      { role: "video", memberId: "f7097f6d-3348-4522-a039-f842ac7823c5" }, // finkle
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "1255c304-6da0-8012-9a43-e7f1a4c4b6aa",
    slug: "help-me-clover",
    title: "Help Me",
    source: "Clover",
    youtubeId: "7-15ZPeuwD8",
    originalUrl: "https://www.youtube.com/watch?v=_TTqjLv0PYI",
    publishedAt: "2024-10-20",
    categories: ["cartoons"],
    catImagePath: "/covers/help-me-clover.webp",
    credits: [
      { role: "translation", memberId: "6353182e-1bcd-4935-a6ec-cf1cb648a8b3" }, // Hally
      { role: "vocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "choir", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "choir", memberId: "ce384cca-25ba-4183-b7a9-f3172d80afd1" }, // Helga Victim
      { role: "choir", memberId: "062f18e6-31e3-40b2-a396-71859ce9be97" }, // KsenaKot
      { role: "choir", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "art", memberId: "6b99c214-c10b-4487-a6c6-b62f94a55222" }, // Kapellukh
      { role: "animation", memberId: "6b99c214-c10b-4487-a6c6-b62f94a55222" }, // Kapellukh
      { role: "video", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "1225c304-6da0-8020-a857-c8fa9eed24e9",
    slug: "paradox-vinland-saga-op4",
    title: "Paradox",
    source: "Vinland Saga OP4",
    youtubeId: "br8DUBr10cI",
    originalUrl: "https://www.youtube.com/watch?v=AcJUYGD8zjk",
    publishedAt: "2024-10-17",
    categories: ["anime"],
    catImagePath: "/covers/paradox-vinland-saga-op4.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "art", memberId: "e881515f-702b-4b6a-851d-f9b440851c87" }, // rraattooz
      { role: "video", memberId: "473e37be-41dc-4f08-ab7c-dc26d0336abf" }, // Bigidun
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "11e5c304-6da0-808e-81cd-eb5abd44d4f0",
    slug: "otonoke-dandadan-op1",
    title: "Otonoke",
    source: "Dandadan OP1",
    youtubeId: "3nNzcJ6fNBU",
    originalUrl: "https://www.youtube.com/watch?v=wsKw_Astidg",
    publishedAt: "2024-10-13",
    categories: ["anime"],
    catImagePath: "/covers/otonoke-dandadan-op1.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "mixing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "art", memberId: "83fca6d0-9602-4ea3-80b4-607147842772" }, // V
      { role: "video", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "coverArt", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "11b5c304-6da0-8078-8646-dea39d48906f",
    slug: "this-will-be-the-day-rwby-op1",
    title: "This Will Be the Day",
    source: "RWBY OP1",
    youtubeId: "-P_TnpXJZNU",
    originalUrl: "https://www.youtube.com/watch?v=UoLq_wJKFXg",
    publishedAt: "2024-10-10",
    categories: ["rwby"],
    catImagePath: "/covers/this-will-be-the-day-rwby-op1.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "1035c304-6da0-8049-80e7-fca06050f706" }, // murk
      { role: "art", memberId: "f79f8928-1336-468b-b0c1-6e9a8b6df3f0" }, // Nawkuun
      { role: "video", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "coverArt", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "coverArt", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
    ],
  },
  {
    id: "1195c304-6da0-80a3-952e-fe92530e155a",
    slug: "papermoon-soul-eater-op2",
    title: "PAPERMOON",
    source: "Soul Eater OP2",
    youtubeId: "5F0uubFGekc",
    originalUrl: "https://www.youtube.com/watch?v=p2MRCdUDGWQ",
    publishedAt: "2024-10-06",
    categories: ["anime"],
    catImagePath: "/covers/papermoon-soul-eater-op2.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "mixing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "art", memberId: "7ac4cf4e-e518-4302-95d6-9cb01929fe34" }, // AmaDeusAmantius
      { role: "video", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "1145c304-6da0-80ab-b029-e227fc98f592",
    slug: "world-burn-mean-girls",
    title: "World Burn",
    source: "Mean Girls",
    youtubeId: "5-nC3v_iM7I",
    originalUrl: "https://www.youtube.com/watch?v=BWVRg6IOGWY",
    publishedAt: "2024-10-03",
    categories: ["musicals"],
    catImagePath: "/covers/world-burn-mean-girls.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "choir", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "choir", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "choir", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "choir", memberId: "070771b7-822e-42d2-a509-d03e059c6d8b" }, // youwii
      { role: "choir", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
      { role: "choir", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "art", memberId: "8c8b3e1e-95cf-4a19-8b8a-e94501c0eb0a" }, // finerienn
      { role: "video", memberId: "8c8b3e1e-95cf-4a19-8b8a-e94501c0eb0a" }, // finerienn
      { role: "coverArt", memberId: "8c8b3e1e-95cf-4a19-8b8a-e94501c0eb0a" }, // finerienn
    ],
  },
  {
    id: "1105c304-6da0-806a-9024-f1bcd88d2c80",
    slug: "na-hwasa-mamamoo",
    title: "NA",
    source: "Hwasa (Mamamoo)",
    youtubeId: "cfagcr8Q6N0",
    originalUrl: "https://www.youtube.com/watch?v=J6oy7eOCbP8",
    publishedAt: "2024-09-29",
    categories: ["kpop"],
    catImagePath: "/covers/na-hwasa-mamamoo.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "76fa7c18-76d4-4455-b555-9a553f603de6" }, // EiviLam
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "1105c304-6da0-8075-83e5-c1d38fe24736" }, // Gudwaa
      { role: "art", memberId: "f79f8928-1336-468b-b0c1-6e9a8b6df3f0" }, // Nawkuun
      { role: "video", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "8c8b3e1e-95cf-4a19-8b8a-e94501c0eb0a" }, // finerienn
    ],
  },
  {
    id: "10d5c304-6da0-800e-88a3-cc9579898ae4",
    slug: "re-re-erased-op",
    title: "Re:Re:",
    source: "Erased OP",
    youtubeId: "4UrdGPyomog",
    originalUrl: "https://www.youtube.com/watch?v=_v_Voe5KD1M",
    publishedAt: "2024-09-26",
    categories: ["anime"],
    catImagePath: "/covers/re-re-erased-op.webp",
    credits: [
      { role: "translation", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "vocals", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "instrumental", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "instrumental", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "instrumental", memberId: "1035c304-6da0-8049-80e7-fca06050f706" }, // murk
      { role: "instrumental", memberId: "10d5c304-6da0-80e5-8f60-cd319ee7c4d9" }, // Imantion
      { role: "art", memberId: "83fca6d0-9602-4ea3-80b4-607147842772" }, // V
      { role: "video", memberId: "ef2ce397-4d0e-4fd7-8780-9c66c36f9e6d" }, // Iruu
      { role: "coverArt", memberId: "062f18e6-31e3-40b2-a396-71859ce9be97" }, // KsenaKot
    ],
  },
  {
    id: "1095c304-6da0-8067-b260-f77b0d96fdf3",
    slug: "preview-of-me-go-go-loser-ranger-op",
    title: "Preview of Me",
    source: "Go Go Loser Ranger OP",
    youtubeId: "LeQZ1fl4bNs",
    originalUrl: "https://www.youtube.com/watch?v=cu2EuEjcduw",
    publishedAt: "2024-09-22",
    categories: ["anime"],
    catImagePath: "/covers/preview-of-me-go-go-loser-ranger-op.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "backingVocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "choir", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "choir", memberId: "ef2ce397-4d0e-4fd7-8780-9c66c36f9e6d" }, // Iruu
      { role: "choir", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "choir", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "choir", memberId: "76fa7c18-76d4-4455-b555-9a553f603de6" }, // EiviLam
      { role: "choir", memberId: "ce384cca-25ba-4183-b7a9-f3172d80afd1" }, // Helga Victim
      { role: "choir", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "choir", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "choir", memberId: "062f18e6-31e3-40b2-a396-71859ce9be97" }, // KsenaKot
      { role: "choir", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "art", memberId: "83fca6d0-9602-4ea3-80b4-607147842772" }, // V
      { role: "video", memberId: "f7097f6d-3348-4522-a039-f842ac7823c5" }, // finkle
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "1035c304-6da0-805e-a7ad-e2aa21416799",
    slug: "otonablue-atarashii-gakko",
    title: "OTONABLUE",
    source: "Atarashii Gakko!",
    youtubeId: "PY4p1c71mDQ",
    originalUrl: "https://www.youtube.com/watch?v=gpOdTitsN3o",
    publishedAt: "2024-09-15",
    categories: ["jpop"],
    catImagePath: "/covers/otonablue-atarashii-gakko.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "vocals", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "vocals", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "vocals", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "mixing", memberId: "1035c304-6da0-8049-80e7-fca06050f706" }, // murk
      { role: "art", memberId: "5a2d6b0c-7579-40b5-be8f-64aff5ace15e" }, // killusb
      { role: "video", memberId: "ef2ce397-4d0e-4fd7-8780-9c66c36f9e6d" }, // Iruu
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "84e4e5c6-53fe-4969-b63e-35e79c0f95dd",
    slug: "x-u-seraph-of-the-end-op",
    title: "X.U.",
    source: "Seraph of the end OP",
    youtubeId: "pvgjKZpSFo8",
    originalUrl: "https://www.youtube.com/watch?v=3jXiv7C_PVE",
    publishedAt: "2024-09-12",
    categories: ["anime"],
    catImagePath: "/covers/x-u-seraph-of-the-end-op.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "tuning", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "timing", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
      { role: "mixing", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "art", memberId: "ce6cc03d-40d4-4bf6-bef1-de4754e1f8af" }, // Academicc
      { role: "video", memberId: "473e37be-41dc-4f08-ab7c-dc26d0336abf" }, // Bigidun
      { role: "coverArt", memberId: "8c8b3e1e-95cf-4a19-8b8a-e94501c0eb0a" }, // finerienn
    ],
  },
  {
    id: "a9c9a88f-b8ed-4278-9271-f9574fa6663c",
    slug: "harpy-hare-yaelokre",
    title: "Harpy Hare",
    source: "Yaelokre",
    youtubeId: "bH2RRkZofHI",
    originalUrl: "https://www.youtube.com/watch?v=5-I1lT6Jbdo",
    publishedAt: "2024-09-08",
    categories: ["pop"],
    catImagePath: "/covers/harpy-hare-yaelokre.webp",
    credits: [
      { role: "translation", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "vocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "art", memberId: "6b99c214-c10b-4487-a6c6-b62f94a55222" }, // Kapellukh
      { role: "video", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "f156a329-2fd5-4a16-8ace-cb559ad1fcfd",
    slug: "my-song-angel-beats-ost",
    title: "My song",
    source: "Angel Beats OST",
    youtubeId: "nujNNe0AJ1k",
    originalUrl: "https://www.youtube.com/watch?v=Z3XslLX1xds",
    publishedAt: "2024-09-05",
    categories: ["anime"],
    catImagePath: "/covers/my-song-angel-beats-ost.webp",
    credits: [
      { role: "translation", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "tuning", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "timing", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "mixing", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "art", memberId: "d3db5f58-c685-41dc-8df8-d04e13f840aa" }, // ChibaDeer
      { role: "video", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "coverArt", memberId: "f87c8e13-c056-4399-8474-1b4dc3caee99" }, // bonnbonn3000
    ],
  },
  {
    id: "4d68ec76-e5fa-4c63-958d-0ac12c357166",
    slug: "kamisama-hajimemashita-kamisama-kiss-op",
    title: "Kamisama Hajimemashita",
    source: "Kamisama Kiss OP",
    youtubeId: "RYClAaqvvE0",
    originalUrl: "https://www.youtube.com/watch?v=CpDpUewAgpE",
    publishedAt: "2024-09-01",
    categories: ["anime"],
    catImagePath: "/covers/kamisama-hajimemashita-kamisama-kiss-op.webp",
    credits: [
      { role: "translation", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "vocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "art", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "video", memberId: "ef2ce397-4d0e-4fd7-8780-9c66c36f9e6d" }, // Iruu
      { role: "coverArt", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "cfc8801b-fd27-4499-b014-edcc6784733c",
    slug: "spiral-mushoku-tensei-op",
    title: "Spiral",
    source: "Mushoku Tensei OP",
    youtubeId: "u__R_MSieTE",
    originalUrl: "https://www.youtube.com/watch?v=fE9trKOuT3Q",
    publishedAt: "2024-08-25",
    categories: ["anime"],
    catImagePath: "/covers/spiral-mushoku-tensei-op.webp",
    credits: [
      { role: "translation", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "vocals", memberId: "76fa7c18-76d4-4455-b555-9a553f603de6" }, // EiviLam
      { role: "vocals", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "mixing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "art", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "video", memberId: "ef2ce397-4d0e-4fd7-8780-9c66c36f9e6d" }, // Iruu
      { role: "coverArt", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
    ],
  },
  {
    id: "d6acfa97-5047-4411-b543-0233089c1438",
    slug: "march-of-the-ukrainian-army-himn-oun",
    title: "March of the Ukrainian Army",
    source: "Гімн ОУН",
    youtubeId: "gJoLNPg1ukA",
    originalUrl: "https://www.youtube.com/watch?v=kFmyeRaEe_E",
    publishedAt: "2024-08-24",
    categories: ["other"],
    catImagePath: "/covers/march-of-the-ukrainian-army-himn-oun.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "vocals", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "vocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "vocals", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "vocals", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "vocals", memberId: "4088fc8a-7530-4d1a-9d56-eef85a156d84" }, // SA10
      { role: "harmonyArrangement", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "mixing", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "video", memberId: "ef2ce397-4d0e-4fd7-8780-9c66c36f9e6d" }, // Iruu
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "tuning", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "timing", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
    ],
  },
  {
    id: "d90d29a8-64b1-4516-85a3-105420795d18",
    slug: "zrodylys-my-velykoi-hodyny-himn-oun-upa",
    title: "Зродились ми великої години",
    source: "Гімн ОУН УПА",
    youtubeId: "kFmyeRaEe_E",
    publishedAt: "2024-08-23",
    categories: ["other"],
    catImagePath: "/covers/zrodylys-my-velykoi-hodyny-himn-oun-upa.webp",
    credits: [
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "vocals", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "vocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "vocals", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "vocals", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "vocals", memberId: "4088fc8a-7530-4d1a-9d56-eef85a156d84" }, // SA10
      { role: "harmonyArrangement", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "mixing", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "video", memberId: "ef2ce397-4d0e-4fd7-8780-9c66c36f9e6d" }, // Iruu
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "timing", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "tuning", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
    ],
  },
  {
    id: "a90ec7b7-78ce-4c3b-828f-c491d389e93c",
    slug: "romeo-and-cinderella-doriko",
    title: "Romeo and Cinderella",
    source: "doriko",
    youtubeId: "S2AAFJVuLc0",
    originalUrl: "https://www.youtube.com/watch?v=x64etY04Cvo",
    publishedAt: "2024-08-22",
    categories: ["vocaloid"],
    catImagePath: "/covers/romeo-and-cinderella-doriko.webp",
    credits: [
      { role: "translation", memberId: "c8d1323a-e96a-404b-8997-a4f9c9d915e4" }, // Riterum
      { role: "editing", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "editing", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "tuning", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "timing", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "mixing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "art", memberId: "070771b7-822e-42d2-a509-d03e059c6d8b" }, // youwii
      { role: "video", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "868fa0e4-9306-4d2f-bae6-a22738254daf",
    slug: "mysterious-eyes-detective-conan-op7",
    title: "Mysterious Eyes",
    source: "Detective Conan OP7",
    youtubeId: "LZTtxAP1QQk",
    originalUrl: "https://www.youtube.com/watch?v=U4Mtf9MCs-c",
    publishedAt: "2024-08-18",
    categories: ["anime"],
    catImagePath: "/covers/mysterious-eyes-detective-conan-op7.webp",
    credits: [
      { role: "translation", memberId: "0947ee51-1fd2-44ec-9231-35a522ef9b01" }, // Louly
      { role: "editing", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "editing", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "editing", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "vocals", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "backingVocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "art", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "video", memberId: "f7097f6d-3348-4522-a039-f842ac7823c5" }, // finkle
      { role: "coverArt", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
    ],
  },
  {
    id: "12ab1b62-398c-42c7-927b-b077148c7e0c",
    slug: "get-along-slayers-op",
    title: "Get along",
    source: "Slayers OP",
    youtubeId: "pHyf73PjwBk",
    originalUrl: "https://www.youtube.com/watch?v=uW2lpnjivXQ",
    publishedAt: "2024-08-15",
    categories: ["anime"],
    catImagePath: "/covers/get-along-slayers-op.webp",
    credits: [
      { role: "translation", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "vocals", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "art", memberId: "f87c8e13-c056-4399-8474-1b4dc3caee99" }, // bonnbonn3000
      { role: "video", memberId: "ce384cca-25ba-4183-b7a9-f3172d80afd1" }, // Helga Victim
      { role: "coverArt", memberId: "f87c8e13-c056-4399-8474-1b4dc3caee99" }, // bonnbonn3000
    ],
  },
  {
    id: "4852169d-9f71-455e-bed5-e842c141746e",
    slug: "kanashii-ureshii-koi-to-uso-op",
    title: "Kanashii Ureshii",
    source: "Koi to Uso OP",
    youtubeId: "p9vvxfcvQb8",
    originalUrl: "https://www.youtube.com/watch?v=vn7vfza-6fQ",
    publishedAt: "2024-08-11",
    categories: ["anime"],
    catImagePath: "/covers/kanashii-ureshii-koi-to-uso-op.webp",
    credits: [
      { role: "translation", memberId: "f7097f6d-3348-4522-a039-f842ac7823c5" }, // finkle
      { role: "vocals", memberId: "008aea4b-5bcc-4819-985d-4a0a0699c9e1" }, // Snail
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "art", memberId: "d3db5f58-c685-41dc-8df8-d04e13f840aa" }, // ChibaDeer
      { role: "video", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "d727ea2c-cdd2-472e-a487-75454b490d93",
    slug: "daten-call-of-the-night-op",
    title: "Daten",
    source: "Call of the Night OP",
    youtubeId: "2XfaBjh0UqY",
    originalUrl: "https://www.youtube.com/watch?v=HRL5Cp_mPeo",
    publishedAt: "2024-08-08",
    categories: ["anime"],
    catImagePath: "/covers/daten-call-of-the-night-op.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "art", memberId: "062f18e6-31e3-40b2-a396-71859ce9be97" }, // KsenaKot
      { role: "video", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "coverArt", memberId: "062f18e6-31e3-40b2-a396-71859ce9be97" }, // KsenaKot
    ],
  },
  {
    id: "bfa0549b-3433-4119-8fc1-4e8c4839a60c",
    slug: "fatal-oshi-no-ko-op2",
    title: "Fatal",
    source: "Oshi no Ko OP2",
    youtubeId: "x9HpyIX00lo",
    originalUrl: "https://www.youtube.com/watch?v=8tQiWHXSGN0",
    publishedAt: "2024-08-04",
    categories: ["anime"],
    catImagePath: "/covers/fatal-oshi-no-ko-op2.webp",
    credits: [
      { role: "translation", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "vocals", memberId: "008aea4b-5bcc-4819-985d-4a0a0699c9e1" }, // Snail
      { role: "vocals", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "tuning", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "art", memberId: "ce6cc03d-40d4-4bf6-bef1-de4754e1f8af" }, // Academicc
      { role: "art", memberId: "3f0015b3-af5c-42c7-bb60-c98f1f87f91d" }, // yuevar
      { role: "video", memberId: "ef2ce397-4d0e-4fd7-8780-9c66c36f9e6d" }, // Iruu
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "e9402c9c-4b74-48a2-bcfe-22ebd841b1e1",
    slug: "butter-fly-digimon-ost",
    title: "Butter-Fly",
    source: "Digimon OST",
    youtubeId: "ATRSZcIVv-4",
    originalUrl: "https://www.youtube.com/watch?v=0SMfWmEf8Wo",
    publishedAt: "2024-08-01",
    categories: ["anime"],
    catImagePath: "/covers/butter-fly-digimon-ost.webp",
    credits: [
      { role: "translation", memberId: "c8d1323a-e96a-404b-8997-a4f9c9d915e4" }, // Riterum
      { role: "vocals", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "art", memberId: "83fca6d0-9602-4ea3-80b4-607147842772" }, // V
      { role: "art", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "video", memberId: "ce384cca-25ba-4183-b7a9-f3172d80afd1" }, // Helga Victim
      { role: "coverArt", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
    ],
  },
  {
    id: "8394c967-7209-4782-8259-88b2a170f87e",
    slug: "boop-rwby-ost",
    title: "Boop",
    source: "RWBY OST",
    youtubeId: "aThPO9en_JU",
    originalUrl: "https://web.archive.org/web/20201102152052/https://www.youtube.com/watch?v=ik5OxRAfsR0&feature=youtu.be",
    publishedAt: "2024-07-28",
    categories: ["rwby"],
    catImagePath: "/covers/boop-rwby-ost.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "062f18e6-31e3-40b2-a396-71859ce9be97" }, // KsenaKot
      { role: "backingVocals", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "backingVocals", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "tuning", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "timing", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "timing", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "art", memberId: "435520c2-8210-416b-a2a7-e8402d0556a3" }, // art_golubyatina
      { role: "video", memberId: "ef2ce397-4d0e-4fd7-8780-9c66c36f9e6d" }, // Iruu
      { role: "coverArt", memberId: "062f18e6-31e3-40b2-a396-71859ce9be97" }, // KsenaKot
    ],
  },
  {
    id: "40f95c12-e03f-405a-a636-ad266ca15fe7",
    slug: "motteke-sailor-fuku-lucky-star",
    title: "Motteke! Sailor Fuku",
    source: "Lucky Star",
    youtubeId: "AwWeMvS-0Mw",
    originalUrl: "https://www.youtube.com/watch?v=Z76CwMfAGj0",
    publishedAt: "2024-07-25",
    categories: ["anime"],
    catImagePath: "/covers/motteke-sailor-fuku-lucky-star.webp",
    credits: [
      { role: "translation", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "literalTranslation", memberId: "f7097f6d-3348-4522-a039-f842ac7823c5" }, // finkle
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "vocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "vocals", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "vocals", memberId: "070771b7-822e-42d2-a509-d03e059c6d8b" }, // youwii
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "art", memberId: "e881515f-702b-4b6a-851d-f9b440851c87" }, // rraattooz
      { role: "video", memberId: "f7097f6d-3348-4522-a039-f842ac7823c5" }, // finkle
      { role: "video", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "6aa509de-86bb-42a8-bba7-962a821454a5",
    slug: "walk-like-an-egyptian-jojos-bizarre-adventure",
    title: "Walk Like an Egyptian",
    source: "Jojo’s Bizarre Adventure",
    youtubeId: "KsVTHE6WldA",
    originalUrl: "https://www.youtube.com/watch?v=Cv6tuzHUuuk",
    publishedAt: "2024-07-21",
    categories: ["anime"],
    catImagePath: "/covers/walk-like-an-egyptian-jojos-bizarre-adventure.webp",
    credits: [
      { role: "translation", memberId: "6353182e-1bcd-4935-a6ec-cf1cb648a8b3" }, // Hally
      { role: "vocals", memberId: "ce384cca-25ba-4183-b7a9-f3172d80afd1" }, // Helga Victim
      { role: "tuning", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "timing", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "harmonyArrangement", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "mixing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "art", memberId: "062f18e6-31e3-40b2-a396-71859ce9be97" }, // KsenaKot
      { role: "art", memberId: "6b99c214-c10b-4487-a6c6-b62f94a55222" }, // Kapellukh
      { role: "video", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "coverArt", memberId: "062f18e6-31e3-40b2-a396-71859ce9be97" }, // KsenaKot
    ],
  },
  {
    id: "7688692c-ccf9-4c41-a145-2460c2fc04fa",
    slug: "shikairo-days-my-deer-friend-nokotan",
    title: "Shikairo Days",
    source: "My Deer Friend Nokotan",
    youtubeId: "fUlTzDT_JSw",
    originalUrl: "https://www.youtube.com/watch?v=ZZvIVRQ4E7I",
    publishedAt: "2024-07-18",
    categories: ["anime"],
    catImagePath: "/covers/shikairo-days-my-deer-friend-nokotan.webp",
    credits: [
      { role: "translation", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "vocals", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "vocals", memberId: "4088fc8a-7530-4d1a-9d56-eef85a156d84" }, // SA10
      { role: "vocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "art", memberId: "d3db5f58-c685-41dc-8df8-d04e13f840aa" }, // ChibaDeer
      { role: "video", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "800a8749-3400-442c-a70a-49f49fb9fbc1",
    slug: "sorairo-days-gurren-lagann-op",
    title: "Sorairo Days",
    source: "Gurren Lagann OP",
    youtubeId: "_Z1TEqPwFzQ",
    originalUrl: "https://www.youtube.com/watch?v=PKRUKalbx3s",
    publishedAt: "2024-07-14",
    categories: ["anime"],
    catImagePath: "/covers/sorairo-days-gurren-lagann-op.webp",
    credits: [
      { role: "translation", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "tuning", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
      { role: "timing", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
      { role: "mixing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "art", memberId: "6b99c214-c10b-4487-a6c6-b62f94a55222" }, // Kapellukh
      { role: "video", memberId: "ef2ce397-4d0e-4fd7-8780-9c66c36f9e6d" }, // Iruu
      { role: "coverArt", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
    ],
  },
  {
    id: "a6c67a9b-1e6e-4974-beaa-8ac33726b387",
    slug: "outer-science-kagerou-project",
    title: "Outer Science",
    source: "Kagerou Project",
    youtubeId: "PhBEJ2QYZqU",
    originalUrl: "https://www.youtube.com/watch?v=HswIHVN5D4o",
    publishedAt: "2024-07-07",
    categories: ["vocaloid"],
    catImagePath: "/covers/outer-science-kagerou-project.webp",
    credits: [
      { role: "translation", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "vocals", memberId: "bd03a1a6-f058-4924-9770-e6857af2c57d" }, // Inky Love
      { role: "backingVocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "art", memberId: "ce6cc03d-40d4-4bf6-bef1-de4754e1f8af" }, // Academicc
      { role: "video", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "8a365919-ebde-4c5d-819c-61572e30d02e",
    slug: "sis-puella-magica-puella-magi-madoka-magica-ost",
    title: "Sis Puella Magica!",
    source: "Puella Magi Madoka Magica OST",
    youtubeId: "-Jkz4w2nro0",
    originalUrl: "https://www.youtube.com/watch?v=bzlHPlq8hIs",
    publishedAt: "2024-06-30",
    categories: ["anime"],
    catImagePath: "/covers/sis-puella-magica-puella-magi-madoka-magica-ost.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "6b99c214-c10b-4487-a6c6-b62f94a55222" }, // Kapellukh
      { role: "mixing", memberId: "cfcd3237-7f53-4d40-b069-cbf6b5c04a05" }, // Witch Of Despair
      { role: "art", memberId: "f87c8e13-c056-4399-8474-1b4dc3caee99" }, // bonnbonn3000
      { role: "art", memberId: "6b99c214-c10b-4487-a6c6-b62f94a55222" }, // Kapellukh
      { role: "animation", memberId: "f87c8e13-c056-4399-8474-1b4dc3caee99" }, // bonnbonn3000
      { role: "video", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "85340286-ac34-446d-9cf1-976cfd0e516f",
    slug: "red-like-roses-part-ii-rwby-ost",
    title: "Red Like Roses - Part II",
    source: "RWBY OST",
    youtubeId: "oNpNe5CEFrA",
    originalUrl: "https://www.youtube.com/watch?v=za6PmaVY2NY",
    publishedAt: "2024-06-23",
    categories: ["rwby"],
    catImagePath: "/covers/red-like-roses-part-ii-rwby-ost.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "vocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "art", memberId: "7ac4cf4e-e518-4302-95d6-9cb01929fe34" }, // AmaDeusAmantius
      { role: "video", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "9e464dd6-e114-429c-814d-8b1fe42fdfa2",
    slug: "drift-away-steven-universe",
    title: "Drift Away",
    source: "Steven Universe",
    youtubeId: "bK5TGBAOGBg",
    originalUrl: "https://www.youtube.com/watch?v=rgW_xr76CVE",
    publishedAt: "2024-06-20",
    categories: ["cartoons"],
    catImagePath: "/covers/drift-away-steven-universe.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "062f18e6-31e3-40b2-a396-71859ce9be97" }, // KsenaKot
      { role: "tuning", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "timing", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "mixing", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "art", memberId: "e881515f-702b-4b6a-851d-f9b440851c87" }, // rraattooz
      { role: "video", memberId: "2d198229-bd51-4c73-9392-cb693882339f" }, // n_b_nice
      { role: "coverArt", memberId: "062f18e6-31e3-40b2-a396-71859ce9be97" }, // KsenaKot
    ],
  },
  {
    id: "b41d5cfa-141e-4a0e-ac5a-7a69ef0976ee",
    slug: "raise-y-our-hands-im-in-love-with-the-villainess",
    title: "Raise Y/Our Hands!!",
    source: "I’m in love with the Villainess",
    youtubeId: "XuFqohkaPH0",
    originalUrl: "https://www.youtube.com/watch?v=7DkREYBvmRc",
    publishedAt: "2024-06-16",
    categories: ["anime"],
    catImagePath: "/covers/raise-y-our-hands-im-in-love-with-the-villainess.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "vocals", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "art", memberId: "f87c8e13-c056-4399-8474-1b4dc3caee99" }, // bonnbonn3000
      { role: "animation", memberId: "f87c8e13-c056-4399-8474-1b4dc3caee99" }, // bonnbonn3000
      { role: "video", memberId: "f87c8e13-c056-4399-8474-1b4dc3caee99" }, // bonnbonn3000
      { role: "coverArt", memberId: "f87c8e13-c056-4399-8474-1b4dc3caee99" }, // bonnbonn3000
    ],
  },
  {
    id: "267aed7b-61cc-4174-b5cc-21af135b6434",
    slug: "something-entirely-new-steven-universe",
    title: "Something Entirely New",
    source: "Steven Universe",
    youtubeId: "kR5_TwSDt0s",
    originalUrl: "https://www.youtube.com/watch?v=FunZkY0HNnQ",
    publishedAt: "2024-06-13",
    categories: ["cartoons"],
    catImagePath: "/covers/something-entirely-new-steven-universe.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "a1198a90-1f37-4530-b624-2077b1d6dc83" }, // LiRen
      { role: "vocals", memberId: "ce384cca-25ba-4183-b7a9-f3172d80afd1" }, // Helga Victim
      { role: "tuning", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "timing", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "harmonyArrangement", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "mixing", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "art", memberId: "6b99c214-c10b-4487-a6c6-b62f94a55222" }, // Kapellukh
      { role: "video", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "ec2a2ecf-c44e-4a23-a3a9-833b999b1194",
    slug: "im-a-wildfire-avatar-the-last-airbender",
    title: "I’m a Wildfire",
    source: "Avatar the Last Airbender",
    youtubeId: "qkresL8y8OM",
    originalUrl: "https://www.youtube.com/watch?v=zjsXWkA2DT4",
    publishedAt: "2024-06-09",
    categories: ["cartoons", "pop"],
    catImagePath: "/covers/im-a-wildfire-avatar-the-last-airbender.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "mixing", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "instrumental", memberId: "1105c304-6da0-8075-83e5-c1d38fe24736" }, // Gudwaa
      { role: "art", memberId: "8c8b3e1e-95cf-4a19-8b8a-e94501c0eb0a" }, // finerienn
      { role: "animation", memberId: "070771b7-822e-42d2-a509-d03e059c6d8b" }, // youwii
      { role: "video", memberId: "ce384cca-25ba-4183-b7a9-f3172d80afd1" }, // Helga Victim
      { role: "coverArt", memberId: "8c8b3e1e-95cf-4a19-8b8a-e94501c0eb0a" }, // finerienn
    ],
  },
  {
    id: "f0cd5c5d-b9e7-403d-8d4d-6f8bd5c413ec",
    slug: "kaibutsu-beastars",
    title: "Kaibutsu",
    source: "BEASTARS",
    youtubeId: "zB-njKnI6tw",
    originalUrl: "https://www.youtube.com/watch?v=dy90tA3TT1c",
    publishedAt: "2024-06-02",
    categories: ["anime"],
    catImagePath: "/covers/kaibutsu-beastars.webp",
    credits: [
      { role: "translation", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "vocals", memberId: "4088fc8a-7530-4d1a-9d56-eef85a156d84" }, // SA10
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "art", memberId: "f79f8928-1336-468b-b0c1-6e9a8b6df3f0" }, // Nawkuun
      { role: "video", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "7d0b98a1-319f-4b60-8465-edbe502a8c97",
    slug: "sakura-kiss-ouran-high-school-host-club",
    title: "Sakura Kiss",
    source: "Ouran High School Host Club",
    youtubeId: "O3m6k9hAK6Y",
    originalUrl: "https://www.youtube.com/watch?v=cl_NHOqUgLk",
    publishedAt: "2024-05-30",
    categories: ["anime"],
    catImagePath: "/covers/sakura-kiss-ouran-high-school-host-club.webp",
    credits: [
      { role: "translation", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "tuning", memberId: "a1198a90-1f37-4530-b624-2077b1d6dc83" }, // LiRen
      { role: "timing", memberId: "a1198a90-1f37-4530-b624-2077b1d6dc83" }, // LiRen
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "art", memberId: "d3db5f58-c685-41dc-8df8-d04e13f840aa" }, // ChibaDeer
      { role: "video", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "224b7cbf-3ae7-4067-8c1c-9d848583efbc",
    slug: "snake-eater-metal-gear-solid-3",
    title: "Snake Eater",
    source: "Metal Gear Solid 3",
    youtubeId: "uTK_Og21Oy0",
    originalUrl: "https://youtu.be/m2OR_JaXDaM",
    publishedAt: "2024-05-26",
    categories: ["games"],
    catImagePath: "/covers/snake-eater-metal-gear-solid-3.webp",
    credits: [
      { role: "translation", memberId: "6353182e-1bcd-4935-a6ec-cf1cb648a8b3" }, // Hally
      { role: "vocals", memberId: "76fa7c18-76d4-4455-b555-9a553f603de6" }, // EiviLam
      { role: "tuning", memberId: "76fa7c18-76d4-4455-b555-9a553f603de6" }, // EiviLam
      { role: "timing", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "mixing", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "art", memberId: "e881515f-702b-4b6a-851d-f9b440851c87" }, // rraattooz
      { role: "video", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "coverArt", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
    ],
  },
  {
    id: "6f6f1d78-e618-4ba3-9e5c-565f46ae0b70",
    slug: "abnormalize-psycho-pass",
    title: "abnormalize",
    source: "Psycho-Pass",
    youtubeId: "WOYtayrs1W4",
    originalUrl: "https://www.youtube.com/watch?v=DOKM9QWJG3g",
    publishedAt: "2024-05-19",
    categories: ["anime"],
    catImagePath: "/covers/abnormalize-psycho-pass.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "literalTranslation", memberId: "f7097f6d-3348-4522-a039-f842ac7823c5" }, // finkle
      { role: "vocals", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "backingVocals", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "tuning", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "timing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "mixing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "art", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "video", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "coverArt", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "coverArt", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
    ],
  },
  {
    id: "fb78cc2f-6fe1-4d4b-bd31-9d4bd3a0d7f1",
    slug: "the-code-switzerland-eurovision-2024",
    title: "The Code",
    source: "Switzerland Eurovision 2024",
    youtubeId: "eKCks1FxF8g",
    originalUrl: "https://youtu.be/CO_qJf-nW0k",
    publishedAt: "2024-05-16",
    categories: ["other"],
    catImagePath: "/covers/the-code-switzerland-eurovision-2024.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "choir", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "tuning", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "timing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "art", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "video", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "c2337f96-43c7-48a9-8942-fafd1713a3c9",
    slug: "owl-atols",
    title: "Owl",
    source: "ATOLS",
    youtubeId: "pZJN7etuhRg",
    originalUrl: "https://www.youtube.com/watch?v=DCEkDB9N3lo",
    publishedAt: "2024-05-12",
    categories: ["vocaloid"],
    catImagePath: "/covers/owl-atols.webp",
    credits: [
      { role: "translation", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "vocals", memberId: "070771b7-822e-42d2-a509-d03e059c6d8b" }, // youwii
      { role: "tuning", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "timing", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "mixing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "art", memberId: "f87c8e13-c056-4399-8474-1b4dc3caee99" }, // bonnbonn3000
      { role: "video", memberId: "f7097f6d-3348-4522-a039-f842ac7823c5" }, // finkle
      { role: "video", memberId: "4b80859e-f40a-42b6-9323-ebde17e4de1b" }, // NataNao
      { role: "coverArt", memberId: "070771b7-822e-42d2-a509-d03e059c6d8b" }, // youwii
    ],
  },
  {
    id: "1125d202-324c-4943-b409-18fadb79fda5",
    slug: "yuusha-frieren-beyond-journeys-end-op1",
    title: "Yuusha",
    source: "Frieren: Beyond Journey's End OP1",
    youtubeId: "ViRXWYqOUFE",
    originalUrl: "https://www.youtube.com/watch?v=OIBODIPC_8Y",
    publishedAt: "2024-05-05",
    categories: ["anime"],
    catImagePath: "/covers/yuusha-frieren-beyond-journeys-end-op1.webp",
    credits: [
      { role: "translation", memberId: "c8d1323a-e96a-404b-8997-a4f9c9d915e4" }, // Riterum
      { role: "editing", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "vocals", memberId: "070771b7-822e-42d2-a509-d03e059c6d8b" }, // youwii
      { role: "choir", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
      { role: "choir", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "choir", memberId: "a1198a90-1f37-4530-b624-2077b1d6dc83" }, // LiRen
      { role: "choir", memberId: "ce384cca-25ba-4183-b7a9-f3172d80afd1" }, // Helga Victim
      { role: "choir", memberId: "86dc9741-60d5-4295-a30c-cb58ef4637f7" }, // kimchi
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "a1198a90-1f37-4530-b624-2077b1d6dc83" }, // LiRen
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "art", memberId: "f87c8e13-c056-4399-8474-1b4dc3caee99" }, // bonnbonn3000
      { role: "video", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "coverArt", memberId: "070771b7-822e-42d2-a509-d03e059c6d8b" }, // youwii
    ],
  },
  {
    id: "347e4e4f-3406-4471-a94c-1040b1a38278",
    slug: "dive-to-world-katekyo-hitman-reborn",
    title: "Dive to World",
    source: "Katekyō Hitman Reborn!",
    youtubeId: "nHHGS45ZG2o",
    originalUrl: "https://youtu.be/x1oRZGnIcOg",
    publishedAt: "2024-04-28",
    categories: ["anime"],
    catImagePath: "/covers/dive-to-world-katekyo-hitman-reborn.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "4088fc8a-7530-4d1a-9d56-eef85a156d84" }, // SA10
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "mixing", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "art", memberId: "83fca6d0-9602-4ea3-80b4-607147842772" }, // V
      { role: "video", memberId: "ce384cca-25ba-4183-b7a9-f3172d80afd1" }, // Helga Victim
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "1a5e88dc-ed34-4f37-9e58-620c4eafdbd0",
    slug: "konya-wa-hurricane-bubblegum-crisis",
    title: "Konya wa Hurricane",
    source: "Bubblegum Crisis",
    youtubeId: "1bLx3uOsipo",
    originalUrl: "https://www.youtube.com/watch?v=GvIcm9SXNAE",
    publishedAt: "2024-04-25",
    categories: ["anime"],
    catImagePath: "/covers/konya-wa-hurricane-bubblegum-crisis.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "choir", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
      { role: "choir", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "choir", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "choir", memberId: "a1198a90-1f37-4530-b624-2077b1d6dc83" }, // LiRen
      { role: "tuning", memberId: "76fa7c18-76d4-4455-b555-9a553f603de6" }, // EiviLam
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "a1198a90-1f37-4530-b624-2077b1d6dc83" }, // LiRen
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "art", memberId: "83fca6d0-9602-4ea3-80b4-607147842772" }, // V
      { role: "art", memberId: "a1198a90-1f37-4530-b624-2077b1d6dc83" }, // LiRen
      { role: "video", memberId: "ce384cca-25ba-4183-b7a9-f3172d80afd1" }, // Helga Victim
      { role: "coverArt", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "coverArt", memberId: "062f18e6-31e3-40b2-a396-71859ce9be97" }, // KsenaKot
    ],
  },
  {
    id: "e1f3e5b9-d134-43f3-9ba8-f6baccc72c76",
    slug: "blue-bird-naruto-shippuden-op3",
    title: "Blue Bird",
    source: "Naruto Shippuden OP3",
    youtubeId: "56Insixr1D0",
    originalUrl: "https://www.youtube.com/watch?v=KpsJWFuVTdI",
    publishedAt: "2024-04-21",
    categories: ["anime"],
    catImagePath: "/covers/blue-bird-naruto-shippuden-op3.webp",
    credits: [
      { role: "translation", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "vocals", memberId: "76fa7c18-76d4-4455-b555-9a553f603de6" }, // EiviLam
      { role: "tuning", memberId: "76fa7c18-76d4-4455-b555-9a553f603de6" }, // EiviLam
      { role: "mixing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "art", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "video", memberId: "ef2ce397-4d0e-4fd7-8780-9c66c36f9e6d" }, // Iruu
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
    ],
  },
  {
    id: "e5a0cada-e7b0-4b87-82c5-a96c0d8f016c",
    slug: "lacrimosa-black-butler",
    title: "Lacrimosa",
    source: "Black Butler",
    youtubeId: "6DgqW4ztX6s",
    originalUrl: "https://www.youtube.com/watch?v=6kgJBzCXr4Y",
    publishedAt: "2024-04-18",
    categories: ["anime"],
    catImagePath: "/covers/lacrimosa-black-butler.webp",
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
  {
    id: "4e5f1938-5c9d-4b15-8772-ae8b038c5ed8",
    slug: "a-cruel-angels-thesis-neon-genesis-evangelion",
    title: "A Cruel Angel's Thesis",
    source: "Neon Genesis Evangelion",
    youtubeId: "_hT87DUVCPc",
    originalUrl: "https://www.youtube.com/watch?v=o6wtDPVkKqI",
    publishedAt: "2024-04-14",
    categories: ["anime"],
    catImagePath: "/covers/a-cruel-angels-thesis-neon-genesis-evangelion.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "backingVocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "backingVocals", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "a1198a90-1f37-4530-b624-2077b1d6dc83" }, // LiRen
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "art", memberId: "83fca6d0-9602-4ea3-80b4-607147842772" }, // V
      { role: "art", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "video", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "59355b83-4d69-4933-a7d9-e3b89e8e6ae1",
    slug: "gangnam-style-psy",
    title: "Gangnam Style",
    source: "PSY",
    youtubeId: "j4qU8omdJy0",
    originalUrl: "https://www.youtube.com/watch?v=9bZkp7q19f0",
    publishedAt: "2024-04-07",
    categories: ["kpop"],
    catImagePath: "/covers/gangnam-style-psy.webp",
    credits: [
      { role: "translation", memberId: "5c5e97fd-d528-43bf-aa9e-5f6cbeb59f4f" }, // Tatia Kichi
      { role: "vocals", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "tuning", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "timing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "mixing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "art", memberId: "6b99c214-c10b-4487-a6c6-b62f94a55222" }, // Kapellukh
      { role: "video", memberId: "8c8b3e1e-95cf-4a19-8b8a-e94501c0eb0a" }, // finerienn
      { role: "coverArt", memberId: "8c8b3e1e-95cf-4a19-8b8a-e94501c0eb0a" }, // finerienn
    ],
  },
  {
    id: "4f800dba-2812-4225-a0ab-cc18dc3c873e",
    slug: "ievan-polkka-otomania",
    title: "Ievan Polkka",
    source: "Otomania",
    youtubeId: "Tv2aRI9SuPc",
    originalUrl: "https://www.youtube.com/watch?v=z5Ub37hEQFo",
    publishedAt: "2024-04-01",
    categories: ["vocaloid"],
    catImagePath: "/covers/ievan-polkka-otomania.webp",
    credits: [
      { role: "translation", memberId: "f7097f6d-3348-4522-a039-f842ac7823c5" }, // finkle
      { role: "vocals", memberId: "070771b7-822e-42d2-a509-d03e059c6d8b" }, // youwii
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "mixing", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "art", memberId: "6b99c214-c10b-4487-a6c6-b62f94a55222" }, // Kapellukh
      { role: "art", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "video", memberId: "f7097f6d-3348-4522-a039-f842ac7823c5" }, // finkle
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "8b6b8362-286f-402c-8596-f3a396ec3b87",
    slug: "check-check-check-one-two-kurage-p",
    title: "Check Check Check One Two!",
    source: "Kurage-P",
    youtubeId: "Zl1WuIS70N8",
    originalUrl: "https://youtu.be/i2tFqnnWgdg",
    publishedAt: "2024-03-31",
    categories: ["vocaloid"],
    catImagePath: "/covers/check-check-check-one-two-kurage-p.webp",
    credits: [
      { role: "translation", memberId: "f7097f6d-3348-4522-a039-f842ac7823c5" }, // finkle
      { role: "vocals", memberId: "070771b7-822e-42d2-a509-d03e059c6d8b" }, // youwii
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "harmonyArrangement", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "art", memberId: "070771b7-822e-42d2-a509-d03e059c6d8b" }, // youwii
      { role: "art", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "video", memberId: "070771b7-822e-42d2-a509-d03e059c6d8b" }, // youwii
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
    ],
  },
  {
    id: "4279b202-276f-4e8a-9bca-7c98c7d9aff0",
    slug: "bury-the-light-devil-may-cry-5",
    title: "Bury the Light",
    source: "Devil May Cry 5",
    youtubeId: "V4BvmQLmnCk",
    originalUrl: "https://www.youtube.com/watch?v=sFsq8Pb0Meo",
    publishedAt: "2024-03-28",
    categories: ["games"],
    catImagePath: "/covers/bury-the-light-devil-may-cry-5.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "tuning", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "timing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "mixing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "art", memberId: "062f18e6-31e3-40b2-a396-71859ce9be97" }, // KsenaKot
      { role: "art", memberId: "6b99c214-c10b-4487-a6c6-b62f94a55222" }, // Kapellukh
      { role: "art", memberId: "f79f8928-1336-468b-b0c1-6e9a8b6df3f0" }, // Nawkuun
      { role: "animation", memberId: "6b99c214-c10b-4487-a6c6-b62f94a55222" }, // Kapellukh
      { role: "video", memberId: "f7097f6d-3348-4522-a039-f842ac7823c5" }, // finkle
      { role: "video", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "60d2cfb5-55e2-4dcc-820e-b578e77b0c7d",
    slug: "au-revoir-malice-mizer",
    title: "au revoir",
    source: "MALICE MIZER",
    youtubeId: "p94-umiqcnQ",
    originalUrl: "https://www.youtube.com/watch?v=hdV4ZVBEWT4",
    publishedAt: "2024-03-21",
    categories: ["jpop"],
    catImagePath: "/covers/au-revoir-malice-mizer.webp",
    credits: [
      { role: "translation", memberId: "c8d1323a-e96a-404b-8997-a4f9c9d915e4" }, // Riterum
      { role: "editing", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "vocals", memberId: "c8d1323a-e96a-404b-8997-a4f9c9d915e4" }, // Riterum
      { role: "tuning", memberId: "a1198a90-1f37-4530-b624-2077b1d6dc83" }, // LiRen
      { role: "timing", memberId: "a1198a90-1f37-4530-b624-2077b1d6dc83" }, // LiRen
      { role: "mixing", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "art", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "video", memberId: "f7097f6d-3348-4522-a039-f842ac7823c5" }, // finkle
      { role: "coverArt", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "0367acaa-53e5-4f02-88ac-76735e759621",
    slug: "hibiki-hibikit-original-song",
    title: "Hibiki",
    source: "Hibikit original song",
    youtubeId: "cZKdiNmw3XY",
    publishedAt: "2024-03-17",
    categories: ["other"],
    catImagePath: "/covers/hibiki-hibikit-original-song.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "mixing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "instrumental", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "guitar", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "art", memberId: "f87c8e13-c056-4399-8474-1b4dc3caee99" }, // bonnbonn3000
      { role: "animation", memberId: "f87c8e13-c056-4399-8474-1b4dc3caee99" }, // bonnbonn3000
      { role: "video", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
    ],
  },
  {
    id: "1c512313-28e4-4159-bcc7-f5aac28dfebd",
    slug: "crossing-field-sao-op1",
    title: "Crossing Field",
    source: "SAO OP1",
    youtubeId: "nwNcK1ILfmw",
    originalUrl: "https://www.youtube.com/watch?v=KId6eunoiWk",
    publishedAt: "2024-03-14",
    categories: ["anime"],
    catImagePath: "/covers/crossing-field-sao-op1.webp",
    credits: [
      { role: "translation", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "vocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
      { role: "mixing", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "art", memberId: "f79f8928-1336-468b-b0c1-6e9a8b6df3f0" }, // Nawkuun
      { role: "video", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "coverArt", memberId: "8c8b3e1e-95cf-4a19-8b8a-e94501c0eb0a" }, // finerienn
    ],
  },
  {
    id: "7031add1-525f-4cd7-a9be-623e897533da",
    slug: "hero-too-boku-no-hero-academia",
    title: "Hero too",
    source: "Boku no Hero Academia",
    youtubeId: "EAgaOZ5ka_U",
    originalUrl: "https://www.youtube.com/watch?v=booT23k7w_g",
    publishedAt: "2024-03-10",
    categories: ["anime"],
    catImagePath: "/covers/hero-too-boku-no-hero-academia.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "choir", memberId: "c8d1323a-e96a-404b-8997-a4f9c9d915e4" }, // Riterum
      { role: "choir", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "choir", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
      { role: "choir", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "choir", memberId: "4088fc8a-7530-4d1a-9d56-eef85a156d84" }, // SA10
      { role: "tuning", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
      { role: "tuning", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "tuning", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "timing", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
      { role: "timing", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "timing", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "mixing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "art", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "video", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "coverArt", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
    ],
  },
  {
    id: "ef73527f-6585-4b12-9214-d409a5498a48",
    slug: "maria-hwasa-mamamoo",
    title: "Maria",
    source: "HWASA MAMAMOO",
    youtubeId: "77fxvL0X36Y",
    originalUrl: "https://www.youtube.com/watch?v=brZRDjFIFJs",
    publishedAt: "2024-03-08",
    categories: ["kpop"],
    catImagePath: "/covers/maria-hwasa-mamamoo.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "76fa7c18-76d4-4455-b555-9a553f603de6" }, // EiviLam
      { role: "tuning", memberId: "76fa7c18-76d4-4455-b555-9a553f603de6" }, // EiviLam
      { role: "timing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "mixing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "art", memberId: "ce6cc03d-40d4-4bf6-bef1-de4754e1f8af" }, // Academicc
      { role: "video", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "95fd8bf3-3ffe-43e4-8290-352780d75a2b",
    slug: "daddy-daddy-do-kaguya-sama-op2",
    title: "DADDY! DADDY! DO!",
    source: "Kaguya-sama OP2",
    youtubeId: "my9FGwWw5dc",
    originalUrl: "https://www.youtube.com/watch?v=2Od7QCsyqkE",
    publishedAt: "2024-03-03",
    categories: ["anime"],
    catImagePath: "/covers/daddy-daddy-do-kaguya-sama-op2.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "c0cddef3-97a0-4eec-8803-871ebe6fea36" }, // Музиkа
      { role: "backingVocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "tuning", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "timing", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "mixing", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "art", memberId: "f79f8928-1336-468b-b0c1-6e9a8b6df3f0" }, // Nawkuun
      { role: "video", memberId: "8c8b3e1e-95cf-4a19-8b8a-e94501c0eb0a" }, // finerienn
      { role: "coverArt", memberId: "062f18e6-31e3-40b2-a396-71859ce9be97" }, // KsenaKot
      { role: "coverArt", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
    ],
  },
  {
    id: "c874d4af-5ee5-4c2a-a421-08c008f9981e",
    slug: "aurora-borealis-lemon-demon",
    title: "Aurora Borealis",
    source: "Lemon Demon",
    youtubeId: "HlWykQwBpWQ",
    originalUrl: "https://www.youtube.com/watch?v=rbMY-NMT_vc",
    publishedAt: "2024-02-29",
    categories: ["pop"],
    catImagePath: "/covers/aurora-borealis-lemon-demon.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "tuning", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "timing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "mixing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "art", memberId: "f87c8e13-c056-4399-8474-1b4dc3caee99" }, // bonnbonn3000
      { role: "art", memberId: "f79f8928-1336-468b-b0c1-6e9a8b6df3f0" }, // Nawkuun
      { role: "video", memberId: "ce384cca-25ba-4183-b7a9-f3172d80afd1" }, // Helga Victim
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
    ],
  },
  {
    id: "7ed8b988-037a-487d-808e-2fdebe1a54d4",
    slug: "hydra-overlord-ed",
    title: "HYDRA",
    source: "Overlord ED",
    youtubeId: "EqdJVF_rx-o",
    originalUrl: "https://www.youtube.com/watch?v=Cc-Ecr6Yh2Y",
    publishedAt: "2024-02-22",
    categories: ["anime"],
    catImagePath: "/covers/hydra-overlord-ed.webp",
    credits: [
      { role: "translation", memberId: "c8d1323a-e96a-404b-8997-a4f9c9d915e4" }, // Riterum
      { role: "editing", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "mixing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "art", memberId: "e881515f-702b-4b6a-851d-f9b440851c87" }, // rraattooz
      { role: "video", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "0ab3b642-0d42-40b5-b9f5-b1e23114049d",
    slug: "far-away-red-dead-redemption",
    title: "Far Away",
    source: "Red Dead Redemption",
    youtubeId: "L2JGDMsOUio",
    originalUrl: "https://www.youtube.com/watch?v=7rasK2RlrOU",
    publishedAt: "2024-02-18",
    categories: ["games"],
    catImagePath: "/covers/far-away-red-dead-redemption.webp",
    credits: [
      { role: "translation", memberId: "ce384cca-25ba-4183-b7a9-f3172d80afd1" }, // Helga Victim
      { role: "vocals", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "mixing", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "instrumental", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "art", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "video", memberId: "8c8b3e1e-95cf-4a19-8b8a-e94501c0eb0a" }, // finerienn
      { role: "coverArt", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "coverArt", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
    ],
  },
  {
    id: "1bedc982-b5a3-41f6-a340-eb37625dfe4d",
    slug: "andante-ni-koi-wo-shite-my-next-life-as-a-villainess",
    title: "Andante ni Koi wo Shite!",
    source: "My Next Life as a Villainess",
    youtubeId: "WmVzSeR3dw4",
    originalUrl: "https://www.youtube.com/watch?v=Nf8Oa-GGTfQ",
    publishedAt: "2024-02-14",
    categories: ["anime"],
    catImagePath: "/covers/andante-ni-koi-wo-shite-my-next-life-as-a-villainess.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "76fa7c18-76d4-4455-b555-9a553f603de6" }, // EiviLam
      { role: "choir", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "choir", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "choir", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "choir", memberId: "c8d1323a-e96a-404b-8997-a4f9c9d915e4" }, // Riterum
      { role: "tuning", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "tuning", memberId: "76fa7c18-76d4-4455-b555-9a553f603de6" }, // EiviLam
      { role: "timing", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "mixing", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "art", memberId: "7ac4cf4e-e518-4302-95d6-9cb01929fe34" }, // AmaDeusAmantius
      { role: "video", memberId: "f7097f6d-3348-4522-a039-f842ac7823c5" }, // finkle
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
    ],
  },
  {
    id: "19619de0-bfb1-4407-9ebf-d09d80cf7dbf",
    slug: "level-solo-leveling",
    title: "LEveL",
    source: "Solo Leveling",
    youtubeId: "h0cP1ZAgGMQ",
    originalUrl: "https://www.youtube.com/watch?v=MUQIQLsfGDY",
    publishedAt: "2024-02-11",
    categories: ["anime"],
    catImagePath: "/covers/level-solo-leveling.webp",
    credits: [
      { role: "translation", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "vocals", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "backingVocals", memberId: "76fa7c18-76d4-4455-b555-9a553f603de6" }, // EiviLam
      { role: "backingVocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "mixing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "art", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "video", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "video", memberId: "76fa7c18-76d4-4455-b555-9a553f603de6" }, // EiviLam
      { role: "coverArt", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "coverArt", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
    ],
  },
  {
    id: "b42a067c-8ba8-439b-82f6-db656d284dda",
    slug: "be-a-flower-the-apothecary-diaries",
    title: "Be a flower",
    source: "The Apothecary Diaries",
    youtubeId: "ejL4raETg6E",
    originalUrl: "https://www.youtube.com/watch?v=v-WcMQbXbKY",
    publishedAt: "2024-02-08",
    categories: ["anime"],
    catImagePath: "/covers/be-a-flower-the-apothecary-diaries.webp",
    credits: [
      { role: "translation", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "vocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "tuning", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "timing", memberId: "a1198a90-1f37-4530-b624-2077b1d6dc83" }, // LiRen
      { role: "timing", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "mixing", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "art", memberId: "2a05d6ff-0fce-4e94-8384-e3bd99b2de3b" }, // dineya_dd
      { role: "video", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "ec9cb70f-bb51-463e-9780-137fb5e257db",
    slug: "tomboy-g-i-dle",
    title: "TOMBOY",
    source: "(G)I-DLE",
    youtubeId: "_mexxSHRQcs",
    originalUrl: "https://www.youtube.com/watch?v=Jh4QFaPmdss",
    publishedAt: "2024-02-04",
    categories: ["kpop"],
    catImagePath: "/covers/tomboy-g-i-dle.webp",
    credits: [
      { role: "translation", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "vocals", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "vocals", memberId: "76fa7c18-76d4-4455-b555-9a553f603de6" }, // EiviLam
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "tuning", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "timing", memberId: "a1198a90-1f37-4530-b624-2077b1d6dc83" }, // LiRen
      { role: "mixing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "art", memberId: "a4f6e5f4-4fdc-48e3-a72f-a542a73574dc" }, // Sugarich
      { role: "video", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "coverArt", memberId: "8c8b3e1e-95cf-4a19-8b8a-e94501c0eb0a" }, // finerienn
    ],
  },
  {
    id: "221cd1c5-61b1-40a9-b53a-2b3ff177773d",
    slug: "signal-91-days",
    title: "Signal",
    source: "91 Days",
    youtubeId: "mmuqUyFbHyY",
    originalUrl: "https://www.youtube.com/watch?v=Z42INxQkwCs",
    publishedAt: "2024-02-01",
    categories: ["anime"],
    catImagePath: "/covers/signal-91-days.webp",
    credits: [
      { role: "translation", memberId: "902c6be4-b701-43bc-95c2-bfe96d8016b6" }, // Aishin
      { role: "vocals", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "tuning", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "timing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "mixing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "art", memberId: "2ac36c10-3afa-4563-9fbf-4395da6ffb12" }, // pechenig
      { role: "video", memberId: "f7097f6d-3348-4522-a039-f842ac7823c5" }, // finkle
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
    ],
  },
  {
    id: "05fc7ac5-68c3-46ec-9cde-c98ed3877302",
    slug: "bling-bang-bang-born-mashle-magic-and-muscles",
    title: "Bling-Bang-Bang-Born",
    source: "Mashle: Magic and Muscles",
    youtubeId: "Nrlckwqum-Q",
    originalUrl: "https://www.youtube.com/watch?v=Jg73p9udbAQ",
    publishedAt: "2024-01-28",
    categories: ["anime"],
    catImagePath: "/covers/bling-bang-bang-born-mashle-magic-and-muscles.webp",
    credits: [
      { role: "translation", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "backingVocals", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "tuning", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "timing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "mixing", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "art", memberId: "f87c8e13-c056-4399-8474-1b4dc3caee99" }, // bonnbonn3000
      { role: "art", memberId: "6b99c214-c10b-4487-a6c6-b62f94a55222" }, // Kapellukh
      { role: "animation", memberId: "f87c8e13-c056-4399-8474-1b4dc3caee99" }, // bonnbonn3000
      { role: "video", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "dc563876-6de8-4caa-8073-0bcc779c9603",
    slug: "moonlight-densetsu-sailor-moon-op",
    title: "Moonlight Densetsu",
    source: "Sailor Moon OP",
    youtubeId: "1Rv-FKrH08Y",
    originalUrl: "https://www.youtube.com/watch?v=obfP1lxjcXY",
    publishedAt: "2024-01-25",
    categories: ["anime"],
    catImagePath: "/covers/moonlight-densetsu-sailor-moon-op.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "literalTranslation", memberId: "f7097f6d-3348-4522-a039-f842ac7823c5" }, // finkle
      { role: "vocals", memberId: "070771b7-822e-42d2-a509-d03e059c6d8b" }, // youwii
      { role: "tuning", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "timing", memberId: "3f0015b3-af5c-42c7-bb60-c98f1f87f91d" }, // yuevar
      { role: "mixing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "art", memberId: "8c8b3e1e-95cf-4a19-8b8a-e94501c0eb0a" }, // finerienn
      { role: "video", memberId: "8c8b3e1e-95cf-4a19-8b8a-e94501c0eb0a" }, // finerienn
      { role: "coverArt", memberId: "8c8b3e1e-95cf-4a19-8b8a-e94501c0eb0a" }, // finerienn
    ],
  },
  {
    id: "70b6eb3a-5daa-42ac-9623-102353c2b3c3",
    slug: "resonance-soul-eater-op",
    title: "Resonance",
    source: "Soul Eater OP",
    youtubeId: "MwDeNSZZPpA",
    originalUrl: "https://www.youtube.com/watch?v=zzJ8U8OtEsE",
    publishedAt: "2024-01-21",
    categories: ["anime"],
    catImagePath: "/covers/resonance-soul-eater-op.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "tuning", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "timing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "mixing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "instrumental", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "art", memberId: "7ac4cf4e-e518-4302-95d6-9cb01929fe34" }, // AmaDeusAmantius
      { role: "video", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "a0cd3b3e-914c-4429-b5fb-101b947ce988",
    slug: "feel-special-twice-k-pop",
    title: "Feel Special",
    source: "TWICE k-pop",
    youtubeId: "PEtQ6_LZwec",
    originalUrl: "https://www.youtube.com/watch?v=3ymwOvzhwHs",
    publishedAt: "2024-01-14",
    categories: ["kpop"],
    catImagePath: "/covers/feel-special-twice-k-pop.webp",
    credits: [
      { role: "translation", memberId: "5c5e97fd-d528-43bf-aa9e-5f6cbeb59f4f" }, // Tatia Kichi
      { role: "vocals", memberId: "fc12e864-45c3-440a-b6b4-971cf84e62fd" }, // Korean tea
      { role: "vocals", memberId: "f6ddd1a7-0520-4147-9555-685409c347c7" }, // Nabi
      { role: "vocals", memberId: "bd03a1a6-f058-4924-9770-e6857af2c57d" }, // Inky Love
      { role: "backingVocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "tuning", memberId: "aca3ba47-50bd-4da3-8012-b768f1b2984b" }, // Kori
      { role: "tuning", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "timing", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "mixing", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "art", memberId: "d3db5f58-c685-41dc-8df8-d04e13f840aa" }, // ChibaDeer
      { role: "art", memberId: "2a05d6ff-0fce-4e94-8384-e3bd99b2de3b" }, // dineya_dd
      { role: "art", memberId: "ce6cc03d-40d4-4bf6-bef1-de4754e1f8af" }, // Academicc
      { role: "video", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "coverArt", memberId: "8c8b3e1e-95cf-4a19-8b8a-e94501c0eb0a" }, // finerienn
    ],
  },
  {
    id: "dcb7eca1-4983-4e4b-a717-3faca30a2c6b",
    slug: "mezame-no-uta-mushoku-tensei",
    title: "Mezame no Uta",
    source: "Mushoku Tensei",
    youtubeId: "WUgUHsPsUng",
    originalUrl: "https://www.youtube.com/watch?v=NEh3-Qmq1LE",
    publishedAt: "2024-01-07",
    categories: ["anime"],
    catImagePath: "/covers/mezame-no-uta-mushoku-tensei.webp",
    credits: [
      { role: "translation", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "vocals", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "tuning", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "timing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "mixing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "art", memberId: "f79f8928-1336-468b-b0c1-6e9a8b6df3f0" }, // Nawkuun
      { role: "video", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "8206f565-e1d8-48cc-b680-754e9ad84f35",
    slug: "you-me-jennie-blackpink",
    title: "You & Me",
    source: "JENNIE BLACKPINK",
    youtubeId: "tYJl6Q9yVBE",
    originalUrl: "https://www.youtube.com/watch?v=CpbJO2Z6DA4",
    publishedAt: "2023-12-31",
    categories: ["kpop"],
    catImagePath: "/covers/you-me-jennie-blackpink.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "translation", memberId: "76fa7c18-76d4-4455-b555-9a553f603de6" }, // EiviLam
      { role: "vocals", memberId: "76fa7c18-76d4-4455-b555-9a553f603de6" }, // EiviLam
      { role: "tuning", memberId: "76fa7c18-76d4-4455-b555-9a553f603de6" }, // EiviLam
      { role: "timing", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "mixing", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "art", memberId: "070771b7-822e-42d2-a509-d03e059c6d8b" }, // youwii
      { role: "video", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "coverArt", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
    ],
  },
  {
    id: "8ee943dd-4a99-4eaf-a759-52e06c38a2ee",
    slug: "nijiiro-stories-project-sekai-ft-oster-project",
    title: "Nijiiro Stories",
    source: "Project Sekai ft. OSTER project",
    youtubeId: "N71Gut9wmVA",
    originalUrl: "https://www.youtube.com/watch?v=eLIUBridZsw",
    publishedAt: "2023-12-24",
    categories: ["vocaloid", "games"],
    catImagePath: "/covers/nijiiro-stories-project-sekai-ft-oster-project.webp",
    credits: [
      { role: "translation", memberId: "f7097f6d-3348-4522-a039-f842ac7823c5" }, // finkle
      { role: "vocals", memberId: "4088fc8a-7530-4d1a-9d56-eef85a156d84" }, // SA10
      { role: "vocals", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
      { role: "tuning", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "timing", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
      { role: "mixing", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "art", memberId: "6b99c214-c10b-4487-a6c6-b62f94a55222" }, // Kapellukh
      { role: "art", memberId: "d3db5f58-c685-41dc-8df8-d04e13f840aa" }, // ChibaDeer
      { role: "video", memberId: "f7097f6d-3348-4522-a039-f842ac7823c5" }, // finkle
      { role: "coverArt", memberId: "8c8b3e1e-95cf-4a19-8b8a-e94501c0eb0a" }, // finerienn
      { role: "coverArt", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
    ],
  },
  {
    id: "50774fbd-6a7f-48d2-a0e3-6662d8bd81c2",
    slug: "fraulein-biblioteca-nyanyannya",
    title: "Fräulein=Biblioteca",
    source: "nyanyannya",
    youtubeId: "8CXNaPQiAlg",
    originalUrl: "https://www.youtube.com/watch?v=t4gP6cC55p0",
    publishedAt: "2023-12-17",
    categories: ["vocaloid"],
    catImagePath: "/covers/fraulein-biblioteca-nyanyannya.webp",
    credits: [
      { role: "translation", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "translation", memberId: "f7097f6d-3348-4522-a039-f842ac7823c5" }, // finkle
      { role: "vocals", memberId: "940239a9-d00d-4d24-a46b-d55111a10a4d" }, // EL
      { role: "tuning", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "timing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "mixing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "art", memberId: "92c8362c-0479-4b01-82c1-ee442b05be82" }, // Phantom65
      { role: "video", memberId: "940239a9-d00d-4d24-a46b-d55111a10a4d" }, // EL
      { role: "coverArt", memberId: "940239a9-d00d-4d24-a46b-d55111a10a4d" }, // EL
      { role: "coverArt", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
    ],
  },
  {
    id: "67fd4f5b-3c68-4b83-a014-48a51de21090",
    slug: "rollin-girl-wowaka",
    title: "Rollin Girl",
    source: "wowaka",
    youtubeId: "NF2E62Uwnxs",
    originalUrl: "https://www.youtube.com/watch?v=vnw8zURAxkU",
    publishedAt: "2023-12-10",
    categories: ["vocaloid"],
    catImagePath: "/covers/rollin-girl-wowaka.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "070771b7-822e-42d2-a509-d03e059c6d8b" }, // youwii
      { role: "tuning", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "timing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "mixing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "art", memberId: "92c8362c-0479-4b01-82c1-ee442b05be82" }, // Phantom65
      { role: "animation", memberId: "92c8362c-0479-4b01-82c1-ee442b05be82" }, // Phantom65
      { role: "video", memberId: "ce384cca-25ba-4183-b7a9-f3172d80afd1" }, // Helga Victim
      { role: "video", memberId: "5c2a7474-75ed-4977-a724-34f43466577c" }, // mooncatcher
      { role: "coverArt", memberId: "062f18e6-31e3-40b2-a396-71859ce9be97" }, // KsenaKot
    ],
  },
  {
    id: "424ed457-32f5-46d7-9622-5a7b8cf70e12",
    slug: "sing-for-me-divinity-lohses-theme",
    title: "Sing For Me",
    source: "Divinity Lohse's Theme",
    youtubeId: "gvFV0aWnTPY",
    publishedAt: "2023-12-03",
    categories: ["games"],
    catImagePath: "/covers/sing-for-me-divinity-lohses-theme.webp",
    credits: [
      { role: "translation", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "vocals", memberId: "062f18e6-31e3-40b2-a396-71859ce9be97" }, // KsenaKot
      { role: "tuning", memberId: "71714acb-c5e1-4e7c-aaef-37c11b13b89d" }, // Dolka23
      { role: "timing", memberId: "71714acb-c5e1-4e7c-aaef-37c11b13b89d" }, // Dolka23
      { role: "mixing", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "art", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "video", memberId: "f7097f6d-3348-4522-a039-f842ac7823c5" }, // finkle
      { role: "coverArt", memberId: "062f18e6-31e3-40b2-a396-71859ce9be97" }, // KsenaKot
      { role: "coverArt", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
    ],
  },
  {
    id: "9b6dc10b-55ed-4cf8-809b-3ed24160fede",
    slug: "night-running-bna-brand-new-animal-ed",
    title: "NIGHT RUNNING",
    source: "BNA: Brand New Animal ED",
    youtubeId: "46_o3OwWJWU",
    originalUrl: "https://www.youtube.com/watch?v=3T3ofoKfEoY",
    publishedAt: "2023-11-26",
    categories: ["anime"],
    catImagePath: "/covers/night-running-bna-brand-new-animal-ed.webp",
    credits: [
      { role: "translation", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "vocals", memberId: "070771b7-822e-42d2-a509-d03e059c6d8b" }, // youwii
      { role: "tuning", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "timing", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "mixing", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "art", memberId: "f87c8e13-c056-4399-8474-1b4dc3caee99" }, // bonnbonn3000
      { role: "animation", memberId: "f87c8e13-c056-4399-8474-1b4dc3caee99" }, // bonnbonn3000
      { role: "video", memberId: "940239a9-d00d-4d24-a46b-d55111a10a4d" }, // EL
      { role: "coverArt", memberId: "940239a9-d00d-4d24-a46b-d55111a10a4d" }, // EL
    ],
  },
  {
    id: "7dde77e4-08b8-41a7-b2e4-ed0f49c6d01d",
    slug: "paranoia-heartsteel",
    title: "PARANOIA",
    source: "HEARTSTEEL",
    youtubeId: "SY8Uc9kptEY",
    originalUrl: "https://www.youtube.com/watch?v=MDErQ1KTzaI",
    publishedAt: "2023-11-19",
    categories: ["games", "kpop"],
    catImagePath: "/covers/paranoia-heartsteel.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "vocals", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
      { role: "vocals", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "vocals", memberId: "f0d8351a-e11c-4b20-91d7-24476923796e" }, // SHNUR
      { role: "tuning", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "tuning", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
      { role: "tuning", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "timing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "timing", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
      { role: "timing", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "mixing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "art", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "video", memberId: "f7097f6d-3348-4522-a039-f842ac7823c5" }, // finkle
      { role: "coverArt", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
    ],
  },
  {
    id: "89c912f3-025f-46ef-bf93-1c12f3f59860",
    slug: "hard-drive-remix-undertale",
    title: "Hard Drive remix",
    source: "Undertale",
    youtubeId: "1akPlkI12Cg",
    originalUrl: "https://www.youtube.com/watch?v=rdSXXwkuaT0",
    publishedAt: "2023-11-17",
    categories: ["games"],
    catImagePath: "/covers/hard-drive-remix-undertale.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "tuning", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "timing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "mixing", memberId: "55eb6275-f9f0-4909-a255-ac7f7473850a" }, // GXNRC
      { role: "instrumental", memberId: "55eb6275-f9f0-4909-a255-ac7f7473850a" }, // GXNRC
      { role: "art", memberId: "f87c8e13-c056-4399-8474-1b4dc3caee99" }, // bonnbonn3000
      { role: "video", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "coverArt", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "coverArt", memberId: "55eb6275-f9f0-4909-a255-ac7f7473850a" }, // GXNRC
    ],
  },
  {
    id: "2b7f9739-2dab-4a3b-9e87-543275415d1e",
    slug: "pop-stars-k-da",
    title: "POP/STARS",
    source: "K/DA",
    youtubeId: "GghMQ2hFxuA",
    originalUrl: "https://www.youtube.com/watch?v=UOxkGD8qRB4",
    publishedAt: "2023-11-15",
    categories: ["games", "kpop"],
    catImagePath: "/covers/pop-stars-k-da.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "translation", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "vocals", memberId: "76fa7c18-76d4-4455-b555-9a553f603de6" }, // EiviLam
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "vocals", memberId: "4088fc8a-7530-4d1a-9d56-eef85a156d84" }, // SA10
      { role: "vocals", memberId: "070771b7-822e-42d2-a509-d03e059c6d8b" }, // youwii
      { role: "tuning", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "tuning", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "timing", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "timing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "harmonyArrangement", memberId: "76fa7c18-76d4-4455-b555-9a553f603de6" }, // EiviLam
      { role: "mixing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "art", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "video", memberId: "2ac36c10-3afa-4563-9fbf-4395da6ffb12" }, // pechenig
      { role: "coverArt", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
    ],
  },
  {
    id: "6a0fed73-bedc-41f7-9833-8feac8ff0f17",
    slug: "shukusei-loli-kami-requiem-shigure-ui",
    title: "Shukusei!! Loli-Kami Requiem☆",
    source: "Shigure Ui",
    youtubeId: "jbqL9S79t5k",
    originalUrl: "https://www.youtube.com/watch?v=Ci_zad39Uhw",
    publishedAt: "2023-11-12",
    categories: ["jpop"],
    catImagePath: "/covers/shukusei-loli-kami-requiem-shigure-ui.webp",
    credits: [
      { role: "translation", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "vocals", memberId: "070771b7-822e-42d2-a509-d03e059c6d8b" }, // youwii
      { role: "tuning", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "timing", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "mixing", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "art", memberId: "3f0015b3-af5c-42c7-bb60-c98f1f87f91d" }, // yuevar
      { role: "art", memberId: "070771b7-822e-42d2-a509-d03e059c6d8b" }, // youwii
      { role: "art", memberId: "940239a9-d00d-4d24-a46b-d55111a10a4d" }, // EL
      { role: "video", memberId: "5c2a7474-75ed-4977-a724-34f43466577c" }, // mooncatcher
      { role: "video", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "coverArt", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "coverArt", memberId: "8c8b3e1e-95cf-4a19-8b8a-e94501c0eb0a" }, // finerienn
      { role: "animation", memberId: "5c2a7474-75ed-4977-a724-34f43466577c" }, // mooncatcher
    ],
  },
  {
    id: "449cae7a-f880-4751-9da3-6b2c070f5d28",
    slug: "saigo-no-kyojin-attack-on-titan-final-chapter-op",
    title: "Saigo no Kyojin",
    source: "Attack on Titan Final Chapter OP",
    youtubeId: "kKIdAPvMDSw",
    originalUrl: "https://www.youtube.com/watch?v=d6qCbdXqsOs",
    publishedAt: "2023-11-11",
    categories: ["anime"],
    catImagePath: "/covers/saigo-no-kyojin-attack-on-titan-final-chapter-op.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "choir", memberId: "070771b7-822e-42d2-a509-d03e059c6d8b" }, // youwii
      { role: "choir", memberId: "f87c8e13-c056-4399-8474-1b4dc3caee99" }, // bonnbonn3000
      { role: "choir", memberId: "a1198a90-1f37-4530-b624-2077b1d6dc83" }, // LiRen
      { role: "choir", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "choir", memberId: "ce384cca-25ba-4183-b7a9-f3172d80afd1" }, // Helga Victim
      { role: "choir", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
      { role: "choir", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "choir", memberId: "5c2a7474-75ed-4977-a724-34f43466577c" }, // mooncatcher
      { role: "tuning", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "tuning", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "tuning", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
      { role: "tuning", memberId: "76fa7c18-76d4-4455-b555-9a553f603de6" }, // EiviLam
      { role: "tuning", memberId: "a1198a90-1f37-4530-b624-2077b1d6dc83" }, // LiRen
      { role: "timing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "timing", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "timing", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
      { role: "timing", memberId: "76fa7c18-76d4-4455-b555-9a553f603de6" }, // EiviLam
      { role: "timing", memberId: "a1198a90-1f37-4530-b624-2077b1d6dc83" }, // LiRen
      { role: "harmonyArrangement", memberId: "76fa7c18-76d4-4455-b555-9a553f603de6" }, // EiviLam
      { role: "mixing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "instrumental", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "guitar", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "art", memberId: "435520c2-8210-416b-a2a7-e8402d0556a3" }, // art_golubyatina
      { role: "video", memberId: "ce384cca-25ba-4183-b7a9-f3172d80afd1" }, // Helga Victim
      { role: "coverArt", memberId: "062f18e6-31e3-40b2-a396-71859ce9be97" }, // KsenaKot
    ],
  },
  {
    id: "fdcb8d70-219b-4b8a-a801-2d987558cb04",
    slug: "cantarella-kurousa-p",
    title: "Cantarella",
    source: "Kurousa-P",
    youtubeId: "tR5Z5N8tBl0",
    originalUrl: "https://www.nicovideo.jp/watch/1362213471",
    publishedAt: "2023-11-05",
    categories: ["vocaloid"],
    catImagePath: "/covers/cantarella-kurousa-p.webp",
    credits: [
      { role: "translation", memberId: "c8d1323a-e96a-404b-8997-a4f9c9d915e4" }, // Riterum
      { role: "literalTranslation", memberId: "f7097f6d-3348-4522-a039-f842ac7823c5" }, // finkle
      { role: "editing", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "vocals", memberId: "c8d1323a-e96a-404b-8997-a4f9c9d915e4" }, // Riterum
      { role: "backingVocals", memberId: "4088fc8a-7530-4d1a-9d56-eef85a156d84" }, // SA10
      { role: "tuning", memberId: "a1198a90-1f37-4530-b624-2077b1d6dc83" }, // LiRen
      { role: "tuning", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "timing", memberId: "a1198a90-1f37-4530-b624-2077b1d6dc83" }, // LiRen
      { role: "mixing", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "art", memberId: "83fca6d0-9602-4ea3-80b4-607147842772" }, // V
      { role: "video", memberId: "ce384cca-25ba-4183-b7a9-f3172d80afd1" }, // Helga Victim
      { role: "coverArt", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "coverArt", memberId: "8c8b3e1e-95cf-4a19-8b8a-e94501c0eb0a" }, // finerienn
    ],
  },
  {
    id: "a508233a-e4b6-435f-b698-28402715d769",
    slug: "happy-halloween-junky-project-sekai-version",
    title: "Happy Halloween",
    source: "Junky (Project Sekai version)",
    youtubeId: "KjDyD_2j7Ng",
    originalUrl: "https://www.youtube.com/watch?v=1DcgczDzQPk",
    publishedAt: "2023-10-31",
    categories: ["vocaloid", "games"],
    catImagePath: "/covers/happy-halloween-junky-project-sekai-version.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "vocals", memberId: "4088fc8a-7530-4d1a-9d56-eef85a156d84" }, // SA10
      { role: "vocals", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "ce384cca-25ba-4183-b7a9-f3172d80afd1" }, // Helga Victim
      { role: "vocals", memberId: "062f18e6-31e3-40b2-a396-71859ce9be97" }, // KsenaKot
      { role: "tuning", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
      { role: "timing", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
      { role: "mixing", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "art", memberId: "f87c8e13-c056-4399-8474-1b4dc3caee99" }, // bonnbonn3000
      { role: "video", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "coverArt", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
    ],
  },
  {
    id: "48674295-f7be-4445-adf5-3da6f43a0eed",
    slug: "ghostbusters-ray-parker",
    title: "Ghostbusters",
    source: "Ray Parker",
    youtubeId: "9m02AIfHAT0",
    originalUrl: "https://www.youtube.com/watch?v=TaV1r341wYk",
    publishedAt: "2023-10-29",
    categories: ["pop"],
    catImagePath: "/covers/ghostbusters-ray-parker.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "backingVocals", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "tuning", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "timing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "mixing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "art", memberId: "4e76678f-6bcd-44c2-81c5-f7d50e878d9b" }, // levzuk
      { role: "video", memberId: "940239a9-d00d-4d24-a46b-d55111a10a4d" }, // EL
      { role: "coverArt", memberId: "940239a9-d00d-4d24-a46b-d55111a10a4d" }, // EL
      { role: "coverArt", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
    ],
  },
  {
    id: "3c531ac9-b32e-4ee3-b8a6-93afffcba27e",
    slug: "i-cant-fix-you-five-nights-at-freddys-5-song",
    title: "I Can't Fix You",
    source: "Five Nights at Freddy’s 5 Song",
    youtubeId: "7Fbqmg4jB5E",
    originalUrl: "https://www.youtube.com/watch?v=kXMwZNRiPe0",
    publishedAt: "2023-10-26",
    categories: ["games"],
    catImagePath: "/covers/i-cant-fix-you-five-nights-at-freddys-5-song.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "76fa7c18-76d4-4455-b555-9a553f603de6" }, // EiviLam
      { role: "backingVocals", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "backingVocals", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "tuning", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "timing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "mixing", memberId: "cfcd3237-7f53-4d40-b069-cbf6b5c04a05" }, // Witch Of Despair
      { role: "art", memberId: "5a2d6b0c-7579-40b5-be8f-64aff5ace15e" }, // killusb
      { role: "art", memberId: "f79f8928-1336-468b-b0c1-6e9a8b6df3f0" }, // Nawkuun
      { role: "video", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "coverArt", memberId: "062f18e6-31e3-40b2-a396-71859ce9be97" }, // KsenaKot
      { role: "coverArt", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
    ],
  },
  {
    id: "c6947be8-9068-41a5-8018-1919d46e5fb5",
    slug: "kikkai-kettai-meddmia",
    title: "Kikkai Kettai",
    source: "Meddmia",
    youtubeId: "czoW1cyWMhg",
    originalUrl: "https://www.youtube.com/watch?v=ft97RCDnCaY",
    publishedAt: "2023-10-22",
    categories: ["vocaloid"],
    catImagePath: "/covers/kikkai-kettai-meddmia.webp",
    credits: [
      { role: "translation", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "vocals", memberId: "062f18e6-31e3-40b2-a396-71859ce9be97" }, // KsenaKot
      { role: "vocals", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "tuning", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "timing", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "mixing", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "art", memberId: "f79f8928-1336-468b-b0c1-6e9a8b6df3f0" }, // Nawkuun
      { role: "video", memberId: "f7097f6d-3348-4522-a039-f842ac7823c5" }, // finkle
      { role: "coverArt", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
    ],
  },
  {
    id: "477a1735-3304-4de9-94b1-4dca99b133af",
    slug: "i-really-want-to-stay-at-your-house-cyberpunk",
    title: "I Really Want to Stay at Your House",
    source: "Cyberpunk",
    youtubeId: "yG1KiKRtbMk",
    originalUrl: "https://www.youtube.com/watch?v=KvMY1uzSC1E",
    publishedAt: "2023-10-15",
    categories: ["anime", "games"],
    catImagePath: "/covers/i-really-want-to-stay-at-your-house-cyberpunk.webp",
    credits: [
      { role: "translation", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "tuning", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "timing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "mixing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "instrumental", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "art", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "video", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "coverArt", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "coverArt", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
    ],
  },
  {
    id: "cb115ada-4421-4f35-92a7-d69edd53bc6d",
    slug: "three-hearts-as-one-elder-scrolls",
    title: "Three Hearts As One",
    source: "Elder Scrolls",
    youtubeId: "hbkeoN_CB5g",
    originalUrl: "https://www.youtube.com/watch?v=2-lGevvO2vw",
    publishedAt: "2023-10-08",
    categories: ["games"],
    catImagePath: "/covers/three-hearts-as-one-elder-scrolls.webp",
    credits: [
      { role: "translation", memberId: "6353182e-1bcd-4935-a6ec-cf1cb648a8b3" }, // Hally
      { role: "vocals", memberId: "062f18e6-31e3-40b2-a396-71859ce9be97" }, // KsenaKot
      { role: "backingVocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "backingVocals", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "backingVocals", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
      { role: "mixing", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "instrumental", memberId: "c0cddef3-97a0-4eec-8803-871ebe6fea36" }, // Музиkа
      { role: "art", memberId: "435520c2-8210-416b-a2a7-e8402d0556a3" }, // art_golubyatina
      { role: "video", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "coverArt", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "coverArt", memberId: "062f18e6-31e3-40b2-a396-71859ce9be97" }, // KsenaKot
    ],
  },
  {
    id: "17cd8041-6004-4178-b99c-c94a579ba070",
    slug: "heartmender-glaze",
    title: "Heartmender",
    source: "Glaze",
    youtubeId: "0Gcg5TJmtA8",
    originalUrl: "https://www.youtube.com/watch?v=nVqZ7YAqSh8",
    publishedAt: "2023-10-05",
    categories: ["pop"],
    catImagePath: "/covers/heartmender-glaze.webp",
    credits: [
      { role: "translation", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "vocals", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "tuning", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "timing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "mixing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "art", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "video", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "coverArt", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "coverArt", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
    ],
  },
  {
    id: "f9292f17-7516-40b8-8087-5ca702b40946",
    slug: "the-night-the-lair-of-voltaire",
    title: "The Night",
    source: "The Lair of Voltaire",
    youtubeId: "n6dog0WYqc8",
    originalUrl: "https://www.youtube.com/watch?v=LBfd3jUA6cw",
    publishedAt: "2023-10-01",
    categories: ["pop"],
    catImagePath: "/covers/the-night-the-lair-of-voltaire.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "c8d1323a-e96a-404b-8997-a4f9c9d915e4" }, // Riterum
      { role: "tuning", memberId: "a1198a90-1f37-4530-b624-2077b1d6dc83" }, // LiRen
      { role: "timing", memberId: "a1198a90-1f37-4530-b624-2077b1d6dc83" }, // LiRen
      { role: "mixing", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "art", memberId: "062f18e6-31e3-40b2-a396-71859ce9be97" }, // KsenaKot
      { role: "video", memberId: "ce384cca-25ba-4183-b7a9-f3172d80afd1" }, // Helga Victim
      { role: "coverArt", memberId: "062f18e6-31e3-40b2-a396-71859ce9be97" }, // KsenaKot
      { role: "coverArt", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
    ],
  },
  {
    id: "11e1f718-2b90-492c-a037-3d7825084f92",
    slug: "voracity-overlord-iii-op",
    title: "VORACITY",
    source: "OVERLORD III OP",
    youtubeId: "415yIW2OLxk",
    originalUrl: "https://www.youtube.com/watch?v=bI2-ioFv3UA",
    publishedAt: "2023-09-28",
    categories: ["anime"],
    catImagePath: "/covers/voracity-overlord-iii-op.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "tuning", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "timing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "mixing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "art", memberId: "7ac4cf4e-e518-4302-95d6-9cb01929fe34" }, // AmaDeusAmantius
      { role: "video", memberId: "940239a9-d00d-4d24-a46b-d55111a10a4d" }, // EL
      { role: "coverArt", memberId: "940239a9-d00d-4d24-a46b-d55111a10a4d" }, // EL
    ],
  },
  {
    id: "48078a50-fc2c-4540-a4de-205e958478aa",
    slug: "i-got-no-time-five-nights-at-freddys-4-song",
    title: "I Got No Time",
    source: "Five Nights at Freddy’s 4 Song",
    youtubeId: "EmuvhtXBIcc",
    originalUrl: "https://www.youtube.com/watch?v=YREhVveHq9k",
    publishedAt: "2023-09-24",
    categories: ["games"],
    catImagePath: "/covers/i-got-no-time-five-nights-at-freddys-4-song.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "tuning", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "timing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "mixing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "art", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "video", memberId: "f7097f6d-3348-4522-a039-f842ac7823c5" }, // finkle
      { role: "coverArt", memberId: "062f18e6-31e3-40b2-a396-71859ce9be97" }, // KsenaKot
    ],
  },
  {
    id: "b1dde364-06fa-4b97-aea1-62ed96966246",
    slug: "die-in-a-fire-five-nights-at-freddys-3-song",
    title: "Die In A Fire",
    source: "Five Nights at Freddy’s 3 Song",
    youtubeId: "PM4ynKJ_DNk",
    originalUrl: "https://www.youtube.com/watch?v=AibtyCAhyQE",
    publishedAt: "2023-09-21",
    categories: ["games"],
    catImagePath: "/covers/die-in-a-fire-five-nights-at-freddys-3-song.webp",
    credits: [
      { role: "translation", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "vocals", memberId: "9fe21843-d102-462c-bf8e-4060f2cae092" }, // Rebeca
      { role: "tuning", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "timing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "mixing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "art", memberId: "5a2d6b0c-7579-40b5-be8f-64aff5ace15e" }, // killusb
      { role: "video", memberId: "ce384cca-25ba-4183-b7a9-f3172d80afd1" }, // Helga Victim
      { role: "coverArt", memberId: "062f18e6-31e3-40b2-a396-71859ce9be97" }, // KsenaKot
      { role: "coverArt", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
    ],
  },
  {
    id: "73c6abad-102a-4ef2-93c6-b29ccbe17af9",
    slug: "aishiteitanoni-maretu",
    title: "Aishiteitanoni",
    source: "MARETU",
    youtubeId: "qjuZ3rJ-pi8",
    originalUrl: "https://www.youtube.com/watch?v=R_g0M5Zmqhg",
    publishedAt: "2023-09-17",
    categories: ["vocaloid"],
    catImagePath: "/covers/aishiteitanoni-maretu.webp",
    credits: [
      { role: "translation", memberId: "f7097f6d-3348-4522-a039-f842ac7823c5" }, // finkle
      { role: "vocals", memberId: "070771b7-822e-42d2-a509-d03e059c6d8b" }, // youwii
      { role: "tuning", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
      { role: "timing", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
      { role: "mixing", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "art", memberId: "f79f8928-1336-468b-b0c1-6e9a8b6df3f0" }, // Nawkuun
      { role: "video", memberId: "940239a9-d00d-4d24-a46b-d55111a10a4d" }, // EL
      { role: "coverArt", memberId: "940239a9-d00d-4d24-a46b-d55111a10a4d" }, // EL
    ],
  },
  {
    id: "ce613e0c-6e7e-4e86-a5f9-28d7f3e06899",
    slug: "burn-hamilton",
    title: "Burn",
    source: "Hamilton",
    youtubeId: "N5LjQUKKjrs",
    originalUrl: "https://www.youtube.com/watch?v=a0k0FJrY4a8",
    publishedAt: "2023-09-14",
    categories: ["musicals"],
    catImagePath: "/covers/burn-hamilton.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "3223240c-8eed-412e-9e32-c801df6ae4f2" }, // Iryna Osnihovska
      { role: "tuning", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "timing", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "mixing", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "art", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "video", memberId: "8c8b3e1e-95cf-4a19-8b8a-e94501c0eb0a" }, // finerienn
      { role: "coverArt", memberId: "8c8b3e1e-95cf-4a19-8b8a-e94501c0eb0a" }, // finerienn
    ],
  },
  {
    id: "92a644f7-1a7f-4eee-8922-0a9183b4c388",
    slug: "im-just-ken-barbie",
    title: "I'm just Ken",
    source: "Barbie",
    youtubeId: "nAiVdBjdy4I",
    originalUrl: "https://www.youtube.com/watch?v=wwux9KiBMjE",
    publishedAt: "2023-09-10",
    categories: ["pop"],
    catImagePath: "/covers/im-just-ken-barbie.webp",
    credits: [
      { role: "translation", memberId: "6353182e-1bcd-4935-a6ec-cf1cb648a8b3" }, // Hally
      { role: "vocals", memberId: "f0d8351a-e11c-4b20-91d7-24476923796e" }, // SHNUR
      { role: "choir", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "choir", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "choir", memberId: "340e5670-3788-417b-b5d6-f8c796464f97" }, // Redgliph
      { role: "choir", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "choir", memberId: "c8d1323a-e96a-404b-8997-a4f9c9d915e4" }, // Riterum
      { role: "choir", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
      { role: "tuning", memberId: "76fa7c18-76d4-4455-b555-9a553f603de6" }, // EiviLam
      { role: "tuning", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "tuning", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "timing", memberId: "76fa7c18-76d4-4455-b555-9a553f603de6" }, // EiviLam
      { role: "timing", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "timing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "mixing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "art", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "video", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "coverArt", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "coverArt", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
    ],
  },
  {
    id: "250aa125-ac7f-4a20-b9b6-c7d4ca66a4e0",
    slug: "specialz-jujutsu-kaisen-op-4",
    title: "SPECIALZ",
    source: "Jujutsu Kaisen OP 4",
    youtubeId: "Q1mjc8tPeac",
    originalUrl: "https://www.youtube.com/watch?v=5RaU8K8sLTM",
    publishedAt: "2023-09-07",
    categories: ["anime"],
    catImagePath: "/covers/specialz-jujutsu-kaisen-op-4.webp",
    credits: [
      { role: "translation", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "literalTranslation", memberId: "f7097f6d-3348-4522-a039-f842ac7823c5" }, // finkle
      { role: "vocals", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "vocals", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
      { role: "backingVocals", memberId: "f0d8351a-e11c-4b20-91d7-24476923796e" }, // SHNUR
      { role: "backingVocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "choir", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "choir", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "choir", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "choir", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
      { role: "choir", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "choir", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "tuning", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "timing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "mixing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "instrumental", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "guitar", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "art", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "video", memberId: "f7097f6d-3348-4522-a039-f842ac7823c5" }, // finkle
      { role: "coverArt", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "coverArt", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
    ],
  },
  {
    id: "03f5b2be-8b7d-4fb6-bffc-3b83edacb2cc",
    slug: "futatsu-no-kodou-to-akai-tsumi-vampire-knight-op",
    title: "Futatsu No Kodou To Akai Tsumi",
    source: "Vampire Knight OP",
    youtubeId: "2D9HFTrVCp8",
    originalUrl: "https://www.youtube.com/watch?v=609S3Uj9Ja8",
    publishedAt: "2023-09-03",
    categories: ["anime"],
    catImagePath: "/covers/futatsu-no-kodou-to-akai-tsumi-vampire-knight-op.webp",
    credits: [
      { role: "translation", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "vocals", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "vocals", memberId: "c8d1323a-e96a-404b-8997-a4f9c9d915e4" }, // Riterum
      { role: "tuning", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "timing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "mixing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "art", memberId: "83fca6d0-9602-4ea3-80b4-607147842772" }, // V
      { role: "video", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "coverArt", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
    ],
  },
  {
    id: "a5f5643b-d79e-42ba-97c2-fdb46f349b7a",
    slug: "its-been-so-long-five-nights-at-freddys-2-song",
    title: "It's Been So Long",
    source: "Five Nights at Freddy's 2 Song",
    youtubeId: "Xg4jszT5UFE",
    originalUrl: "https://www.youtube.com/watch?v=gk-aCL6eyGc",
    publishedAt: "2023-08-31",
    categories: ["games"],
    catImagePath: "/covers/its-been-so-long-five-nights-at-freddys-2-song.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "tuning", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "timing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "mixing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "art", memberId: "5a2d6b0c-7579-40b5-be8f-64aff5ace15e" }, // killusb
      { role: "video", memberId: "940239a9-d00d-4d24-a46b-d55111a10a4d" }, // EL
      { role: "coverArt", memberId: "062f18e6-31e3-40b2-a396-71859ce9be97" }, // KsenaKot
    ],
  },
  {
    id: "925d8c14-c3c8-4291-a11d-5d03ba034dd5",
    slug: "reign-yakuza-0",
    title: "Reign",
    source: "Yakuza 0",
    youtubeId: "oj67liLq7lI",
    originalUrl: "https://www.youtube.com/watch?v=8bW92vtUCbY",
    publishedAt: "2023-08-27",
    categories: ["games"],
    catImagePath: "/covers/reign-yakuza-0.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "9fe21843-d102-462c-bf8e-4060f2cae092" }, // Rebeca
      { role: "tuning", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "timing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "mixing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "art", memberId: "435520c2-8210-416b-a2a7-e8402d0556a3" }, // art_golubyatina
      { role: "video", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "coverArt", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
    ],
  },
  {
    id: "5badab18-2202-4fb0-9817-78599d580156",
    slug: "vona-anime-version-plach-yeremii",
    title: "Вона anime version",
    source: "Плач Єремії",
    youtubeId: "-WSdt7gppLo",
    originalUrl: "https://www.youtube.com/watch?v=EaQEnpYoA2U",
    publishedAt: "2023-08-24",
    categories: ["pop"],
    catImagePath: "/covers/vona-anime-version-plach-yeremii.webp",
    credits: [
      { role: "literalTranslation", memberId: "f7097f6d-3348-4522-a039-f842ac7823c5" }, // finkle
      { role: "vocals", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "tuning", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "timing", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "mixing", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "instrumental", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "art", memberId: "83fca6d0-9602-4ea3-80b4-607147842772" }, // V
      { role: "animation", memberId: "2ac36c10-3afa-4563-9fbf-4395da6ffb12" }, // pechenig
      { role: "video", memberId: "2ac36c10-3afa-4563-9fbf-4395da6ffb12" }, // pechenig
      { role: "coverArt", memberId: "062f18e6-31e3-40b2-a396-71859ce9be97" }, // KsenaKot
      { role: "coverArt", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
    ],
  },
  {
    id: "5fad2711-22d4-45b4-90f0-329f71f37c3d",
    slug: "cupid-fifty-fifty",
    title: "Cupid",
    source: "FIFTY FIFTY",
    youtubeId: "6XTXbvQ-WGg",
    originalUrl: "https://www.youtube.com/watch?v=Qc7_zRjH808",
    publishedAt: "2023-08-20",
    categories: ["kpop"],
    catImagePath: "/covers/cupid-fifty-fifty.webp",
    credits: [
      { role: "translation", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "vocals", memberId: "76fa7c18-76d4-4455-b555-9a553f603de6" }, // EiviLam
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "vocals", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "ce384cca-25ba-4183-b7a9-f3172d80afd1" }, // Helga Victim
      { role: "tuning", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "timing", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "mixing", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "art", memberId: "f79f8928-1336-468b-b0c1-6e9a8b6df3f0" }, // Nawkuun
      { role: "video", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "coverArt", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
    ],
  },
  {
    id: "7a990b57-2072-40fb-a52f-ca935e8b3e62",
    slug: "name-suki-na-ko-ga-megane-wo-wasureta-op",
    title: "NAME",
    source: "Suki na Ko ga Megane wo Wasureta OP",
    youtubeId: "j3fxo9blX6U",
    originalUrl: "https://www.youtube.com/watch?v=mpWnhkMLIu4",
    publishedAt: "2023-08-17",
    categories: ["anime"],
    catImagePath: "/covers/name-suki-na-ko-ga-megane-wo-wasureta-op.webp",
    credits: [
      { role: "translation", memberId: "902c6be4-b701-43bc-95c2-bfe96d8016b6" }, // Aishin
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "tuning", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
      { role: "timing", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
      { role: "mixing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "art", memberId: "f79f8928-1336-468b-b0c1-6e9a8b6df3f0" }, // Nawkuun
      { role: "video", memberId: "340e5670-3788-417b-b5d6-f8c796464f97" }, // Redgliph
      { role: "coverArt", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
      { role: "coverArt", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
    ],
  },
  {
    id: "9c31b007-8f86-427d-be86-340f07f266ba",
    slug: "home-rwby-volume-4-ost",
    title: "Home",
    source: "RWBY Volume 4 OST",
    youtubeId: "kcqwp8EPsuo",
    originalUrl: "https://www.youtube.com/watch?v=zTUuhjo6aQE",
    publishedAt: "2023-08-13",
    categories: ["rwby"],
    catImagePath: "/covers/home-rwby-volume-4-ost.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "062f18e6-31e3-40b2-a396-71859ce9be97" }, // KsenaKot
      { role: "tuning", memberId: "71714acb-c5e1-4e7c-aaef-37c11b13b89d" }, // Dolka23
      { role: "timing", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "mixing", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "instrumental", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "art", memberId: "062f18e6-31e3-40b2-a396-71859ce9be97" }, // KsenaKot
      { role: "video", memberId: "ce384cca-25ba-4183-b7a9-f3172d80afd1" }, // Helga Victim
      { role: "coverArt", memberId: "062f18e6-31e3-40b2-a396-71859ce9be97" }, // KsenaKot
      { role: "coverArt", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
    ],
  },
  {
    id: "f21cdd3b-6319-4769-accc-9686e6966089",
    slug: "queencard-g-i-dle",
    title: "QUEENCARD",
    source: "(G)I-DLE",
    youtubeId: "4SjMJoG59jY",
    originalUrl: "https://www.youtube.com/watch?v=7HDeem-JaSY",
    publishedAt: "2023-08-10",
    categories: ["kpop"],
    catImagePath: "/covers/queencard-g-i-dle.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "translation", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "vocals", memberId: "9fe21843-d102-462c-bf8e-4060f2cae092" }, // Rebeca
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "vocals", memberId: "76fa7c18-76d4-4455-b555-9a553f603de6" }, // EiviLam
      { role: "vocals", memberId: "4088fc8a-7530-4d1a-9d56-eef85a156d84" }, // SA10
      { role: "vocals", memberId: "940239a9-d00d-4d24-a46b-d55111a10a4d" }, // EL
      { role: "backingVocals", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "backingVocals", memberId: "76fa7c18-76d4-4455-b555-9a553f603de6" }, // EiviLam
      { role: "backingVocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "tuning", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "timing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "mixing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "art", memberId: "8c8b3e1e-95cf-4a19-8b8a-e94501c0eb0a" }, // finerienn
      { role: "video", memberId: "940239a9-d00d-4d24-a46b-d55111a10a4d" }, // EL
      { role: "coverArt", memberId: "8c8b3e1e-95cf-4a19-8b8a-e94501c0eb0a" }, // finerienn
    ],
  },
  {
    id: "c3518de8-84aa-483c-81ae-3095f7d05df6",
    slug: "kill-this-love-blackpink",
    title: "Kill This Love",
    source: "BLACKPINK",
    youtubeId: "dbvtUm2YY-0",
    originalUrl: "https://www.youtube.com/watch?v=2S24-y0Ij3Y",
    publishedAt: "2023-08-06",
    categories: ["kpop"],
    catImagePath: "/covers/kill-this-love-blackpink.webp",
    credits: [
      { role: "translation", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "vocals", memberId: "76fa7c18-76d4-4455-b555-9a553f603de6" }, // EiviLam
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "choir", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "choir", memberId: "ce384cca-25ba-4183-b7a9-f3172d80afd1" }, // Helga Victim
      { role: "tuning", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "timing", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "mixing", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "art", memberId: "2ac36c10-3afa-4563-9fbf-4395da6ffb12" }, // pechenig
      { role: "video", memberId: "2ac36c10-3afa-4563-9fbf-4395da6ffb12" }, // pechenig
      { role: "coverArt", memberId: "8c8b3e1e-95cf-4a19-8b8a-e94501c0eb0a" }, // finerienn
    ],
  },
  {
    id: "c7ef33fb-5a77-43db-9438-8ef4af26ef04",
    slug: "five-nights-at-freddys-the-living-tombstone-fnaf",
    title: "Five Nights at Freddy's",
    source: "The Living Tombstone FNAF",
    youtubeId: "DEG66Wjipk0",
    originalUrl: "https://www.youtube.com/watch?v=l18A5BOTlzE",
    publishedAt: "2023-08-03",
    categories: ["games"],
    catImagePath: "/covers/five-nights-at-freddys-the-living-tombstone-fnaf.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "tuning", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "timing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "mixing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "art", memberId: "f87c8e13-c056-4399-8474-1b4dc3caee99" }, // bonnbonn3000
      { role: "video", memberId: "f7097f6d-3348-4522-a039-f842ac7823c5" }, // finkle
      { role: "coverArt", memberId: "062f18e6-31e3-40b2-a396-71859ce9be97" }, // KsenaKot
    ],
  },
  {
    id: "28b1de3e-c0b5-4c07-9543-13ae7b8946e6",
    slug: "shout-baby-boku-no-hero-academia-s4-ed2",
    title: "Shout Baby",
    source: "Boku No Hero Academia S4 ED2",
    youtubeId: "RGfMl304cyc",
    originalUrl: "https://www.youtube.com/watch?v=Ww8oxgqDQSs",
    publishedAt: "2023-07-30",
    categories: ["anime"],
    catImagePath: "/covers/shout-baby-boku-no-hero-academia-s4-ed2.webp",
    credits: [
      { role: "translation", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "vocals", memberId: "9fe21843-d102-462c-bf8e-4060f2cae092" }, // Rebeca
      { role: "tuning", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "timing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "mixing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "art", memberId: "a4f6e5f4-4fdc-48e3-a72f-a542a73574dc" }, // Sugarich
      { role: "video", memberId: "340e5670-3788-417b-b5d6-f8c796464f97" }, // Redgliph
      { role: "coverArt", memberId: "062f18e6-31e3-40b2-a396-71859ce9be97" }, // KsenaKot
      { role: "coverArt", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
    ],
  },
  {
    id: "85805c64-c5f0-42b9-b62b-c58685bdbc93",
    slug: "ao-no-sumika-jujutsu-kaisen-2-op",
    title: "Ao No Sumika",
    source: "Jujutsu Kaisen 2 OP",
    youtubeId: "bX87QdncLNs",
    originalUrl: "https://www.youtube.com/watch?v=zuoVd2QNxJo",
    publishedAt: "2023-07-27",
    categories: ["anime"],
    catImagePath: "/covers/ao-no-sumika-jujutsu-kaisen-2-op.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "backingVocals", memberId: "76fa7c18-76d4-4455-b555-9a553f603de6" }, // EiviLam
      { role: "tuning", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "timing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "mixing", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "art", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
      { role: "video", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "coverArt", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "coverArt", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
    ],
  },
  {
    id: "99bc8757-bbdb-43ba-b9ea-5a24f79e8a00",
    slug: "l-l-l-overlord-ed",
    title: "L.L.L.",
    source: "Overlord ED",
    youtubeId: "rapDHO8nNb0",
    originalUrl: "https://www.youtube.com/watch?v=SNBn5z8QAq0",
    publishedAt: "2023-07-23",
    categories: ["anime"],
    catImagePath: "/covers/l-l-l-overlord-ed.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "tuning", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "timing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "mixing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "art", memberId: "435520c2-8210-416b-a2a7-e8402d0556a3" }, // art_golubyatina
      { role: "video", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "coverArt", memberId: "940239a9-d00d-4d24-a46b-d55111a10a4d" }, // EL
      { role: "coverArt", memberId: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967" }, // Embiryne
    ],
  },
  {
    id: "74678795-48f8-4239-a9ec-c096852f40f5",
    slug: "solo-blackpink-jennie",
    title: "SOLO",
    source: "BLACKPINK JENNIE",
    youtubeId: "qqed0vIt5l4",
    originalUrl: "https://www.youtube.com/watch?v=b73BI9eUkjM",
    publishedAt: "2023-07-16",
    categories: ["kpop"],
    catImagePath: "/covers/solo-blackpink-jennie.webp",
    credits: [
      { role: "translation", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "vocals", memberId: "76fa7c18-76d4-4455-b555-9a553f603de6" }, // EiviLam
      { role: "choir", memberId: "ce384cca-25ba-4183-b7a9-f3172d80afd1" }, // Helga Victim
      { role: "choir", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "choir", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
      { role: "choir", memberId: "062f18e6-31e3-40b2-a396-71859ce9be97" }, // KsenaKot
      { role: "choir", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "choir", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "choir", memberId: "9fe21843-d102-462c-bf8e-4060f2cae092" }, // Rebeca
      { role: "choir", memberId: "76fa7c18-76d4-4455-b555-9a553f603de6" }, // EiviLam
      { role: "choir", memberId: "c8d1323a-e96a-404b-8997-a4f9c9d915e4" }, // Riterum
      { role: "choir", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "tuning", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "timing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "mixing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "art", memberId: "5eeb9839-2751-415d-afcb-c225dcee8f9e" }, // Ash
      { role: "video", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "coverArt", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "coverArt", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
    ],
  },
  {
    id: "7c4a9e56-d022-4ce2-9355-4abc52adb612",
    slug: "hikariare-haikyuu-season-3-op",
    title: "Hikariare",
    source: "Haikyuu!! Season 3 OP",
    youtubeId: "M-58Obmuyic",
    originalUrl: "https://www.youtube.com/watch?v=9lYppQg7tKc",
    publishedAt: "2023-07-09",
    categories: ["anime"],
    catImagePath: "/covers/hikariare-haikyuu-season-3-op.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "c0cddef3-97a0-4eec-8803-871ebe6fea36" }, // Музиkа
      { role: "backingVocals", memberId: "f0d8351a-e11c-4b20-91d7-24476923796e" }, // SHNUR
      { role: "tuning", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "timing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "mixing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "art", memberId: "83fca6d0-9602-4ea3-80b4-607147842772" }, // V
      { role: "video", memberId: "f7097f6d-3348-4522-a039-f842ac7823c5" }, // finkle
      { role: "coverArt", memberId: "062f18e6-31e3-40b2-a396-71859ce9be97" }, // KsenaKot
      { role: "coverArt", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
    ],
  },
  {
    id: "4f5e63e0-e33f-4e56-af89-2d2bd3345cce",
    slug: "a-million-miles-away-belle",
    title: "A Million Miles Away",
    source: "Belle",
    youtubeId: "-I6GRqqIEEs",
    originalUrl: "https://www.youtube.com/watch?v=UaZrspJ7eVY",
    publishedAt: "2023-07-02",
    categories: ["anime", "belle"],
    catImagePath: "/covers/a-million-miles-away-belle.webp",
    credits: [
      { role: "translation", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "tuning", memberId: "c8d1323a-e96a-404b-8997-a4f9c9d915e4" }, // Riterum
      { role: "tuning", memberId: "3f0015b3-af5c-42c7-bb60-c98f1f87f91d" }, // yuevar
      { role: "timing", memberId: "c8d1323a-e96a-404b-8997-a4f9c9d915e4" }, // Riterum
      { role: "timing", memberId: "3f0015b3-af5c-42c7-bb60-c98f1f87f91d" }, // yuevar
      { role: "mixing", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "art", memberId: "83fca6d0-9602-4ea3-80b4-607147842772" }, // V
      { role: "video", memberId: "2ac36c10-3afa-4563-9fbf-4395da6ffb12" }, // pechenig
      { role: "coverArt", memberId: "940239a9-d00d-4d24-a46b-d55111a10a4d" }, // EL
      { role: "coverArt", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
    ],
  },
  {
    id: "fe0c0067-ca44-4e2f-bb76-8eef962c206a",
    slug: "lost-in-paradise-jujutsu-kaisen-ed",
    title: "LOST IN PARADISE",
    source: "Jujutsu Kaisen ED",
    youtubeId: "Fu63vIhpBIk",
    originalUrl: "https://www.youtube.com/watch?v=AWEm4tA2hMc",
    publishedAt: "2023-06-25",
    categories: ["anime"],
    catImagePath: "/covers/lost-in-paradise-jujutsu-kaisen-ed.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "backingVocals", memberId: "76fa7c18-76d4-4455-b555-9a553f603de6" }, // EiviLam
      { role: "tuning", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "timing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "mixing", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "art", memberId: "062f18e6-31e3-40b2-a396-71859ce9be97" }, // KsenaKot
      { role: "video", memberId: "ce384cca-25ba-4183-b7a9-f3172d80afd1" }, // Helga Victim
      { role: "coverArt", memberId: "062f18e6-31e3-40b2-a396-71859ce9be97" }, // KsenaKot
      { role: "coverArt", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
    ],
  },
  {
    id: "23416624-af8f-4bd5-907b-3649416694e4",
    slug: "full-moon-oshi-no-ko-arima-kana-song",
    title: "Full moon…!",
    source: "Oshi No Ko Arima Kana song",
    youtubeId: "UCCJzZuKEDM",
    originalUrl: "https://www.youtube.com/watch?v=shEwhe3sDpo",
    publishedAt: "2023-06-20",
    categories: ["anime"],
    catImagePath: "/covers/full-moon-oshi-no-ko-arima-kana-song.webp",
    credits: [
      { role: "translation", memberId: "902c6be4-b701-43bc-95c2-bfe96d8016b6" }, // Aishin
      { role: "literalTranslation", memberId: "f7097f6d-3348-4522-a039-f842ac7823c5" }, // finkle
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "tuning", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "timing", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
      { role: "mixing", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "art", memberId: "5a2d6b0c-7579-40b5-be8f-64aff5ace15e" }, // killusb
      { role: "video", memberId: "940239a9-d00d-4d24-a46b-d55111a10a4d" }, // EL
      { role: "coverArt", memberId: "940239a9-d00d-4d24-a46b-d55111a10a4d" }, // EL
      { role: "coverArt", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
    ],
  },
  {
    id: "33c82dd6-f05c-454f-b52d-1774b53ab207",
    slug: "meant-to-be-yours-heathers",
    title: "Meant to be Yours",
    source: "Heathers",
    youtubeId: "S0lVxDKuXzk",
    originalUrl: "https://www.youtube.com/watch?v=BbiGahwoFJk",
    publishedAt: "2023-06-18",
    categories: ["musicals"],
    catImagePath: "/covers/meant-to-be-yours-heathers.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "c8d1323a-e96a-404b-8997-a4f9c9d915e4" }, // Riterum
      { role: "choir", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "choir", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "choir", memberId: "ce384cca-25ba-4183-b7a9-f3172d80afd1" }, // Helga Victim
      { role: "choir", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "choir", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
      { role: "choir", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "choir", memberId: "062f18e6-31e3-40b2-a396-71859ce9be97" }, // KsenaKot
      { role: "tuning", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "tuning", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "timing", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "timing", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "mixing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "art", memberId: "f87c8e13-c056-4399-8474-1b4dc3caee99" }, // bonnbonn3000
      { role: "video", memberId: "940239a9-d00d-4d24-a46b-d55111a10a4d" }, // EL
      { role: "coverArt", memberId: "8c8b3e1e-95cf-4a19-8b8a-e94501c0eb0a" }, // finerienn
    ],
  },
  {
    id: "0c190e2b-3280-4745-9578-1a82ba4da8d8",
    slug: "stronger-than-you-steven-universe",
    title: "Stronger Than You",
    source: "Steven Universe",
    youtubeId: "ND7pVF5kLh4",
    originalUrl: "https://www.youtube.com/watch?v=hTnaMR8YLhk",
    publishedAt: "2023-06-11",
    categories: ["cartoons"],
    catImagePath: "/covers/stronger-than-you-steven-universe.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "ce384cca-25ba-4183-b7a9-f3172d80afd1" }, // Helga Victim
      { role: "tuning", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "timing", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "mixing", memberId: "27067168-e781-4e9d-9be1-818d98a1ea78" }, // Rendallk
      { role: "art", memberId: "e881515f-702b-4b6a-851d-f9b440851c87" }, // rraattooz
      { role: "video", memberId: "940239a9-d00d-4d24-a46b-d55111a10a4d" }, // EL
      { role: "coverArt", memberId: "062f18e6-31e3-40b2-a396-71859ce9be97" }, // KsenaKot
    ],
  },
  {
    id: "3b98dfec-8822-4e57-a01a-3a241ab4fe3b",
    slug: "lend-me-your-voice-belle",
    title: "Lend Me Your Voice",
    source: "Belle",
    youtubeId: "78uKXv9zOag",
    originalUrl: "https://www.youtube.com/watch?v=nSbhUCM5Z6s",
    publishedAt: "2023-06-05",
    categories: ["anime", "belle"],
    catImagePath: "/covers/lend-me-your-voice-belle.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "tuning", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "timing", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "mixing", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "art", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "video", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "coverArt", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "coverArt", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
    ],
  },
  {
    id: "0c21eed4-0f3f-468b-bc54-b3f93d0648fb",
    slug: "idol-oshi-no-ko-op",
    title: "Idol",
    source: "Oshi No Ko OP",
    youtubeId: "3L6RDYFXURA",
    originalUrl: "https://www.youtube.com/watch?v=ZRtdQ81jPUQ",
    publishedAt: "2023-05-28",
    categories: ["anime"],
    catImagePath: "/covers/idol-oshi-no-ko-op.webp",
    credits: [
      { role: "translation", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "literalTranslation", memberId: "37e68954-5b73-4738-aed8-ad7019183eff" }, // Mashiro
      { role: "vocals", memberId: "76fa7c18-76d4-4455-b555-9a553f603de6" }, // EiviLam
      { role: "tuning", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "timing", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
      { role: "mixing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "art", memberId: "3f0015b3-af5c-42c7-bb60-c98f1f87f91d" }, // yuevar
      { role: "video", memberId: "940239a9-d00d-4d24-a46b-d55111a10a4d" }, // EL
      { role: "coverArt", memberId: "940239a9-d00d-4d24-a46b-d55111a10a4d" }, // EL
    ],
  },
  {
    id: "9493fe2e-3a54-41b4-b7d9-5eeaa2051612",
    slug: "nxde-g-i-dle",
    title: "Nxde",
    source: "(G)I-DLE",
    youtubeId: "xrtwJZ7hrp4",
    originalUrl: "https://www.youtube.com/watch?v=fCO7f0SmrDc",
    publishedAt: "2023-05-21",
    categories: ["kpop"],
    catImagePath: "/covers/nxde-g-i-dle.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "76fa7c18-76d4-4455-b555-9a553f603de6" }, // EiviLam
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "tuning", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "timing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "mixing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "art", memberId: "f79f8928-1336-468b-b0c1-6e9a8b6df3f0" }, // Nawkuun
      { role: "video", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "coverArt", memberId: "940239a9-d00d-4d24-a46b-d55111a10a4d" }, // EL
      { role: "coverArt", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
    ],
  },
  {
    id: "c731c0ef-64c6-4b6a-a189-15a0e59b5cb2",
    slug: "commander-shepard-mass-effect",
    title: "Commander Shepard",
    source: "Mass Effect",
    youtubeId: "UGZ_tozXGF0",
    originalUrl: "https://www.youtube.com/watch?v=SPYJK6yuN0E",
    publishedAt: "2023-05-14",
    categories: ["games"],
    catImagePath: "/covers/commander-shepard-mass-effect.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "tuning", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "timing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "harmonyArrangement", memberId: "76fa7c18-76d4-4455-b555-9a553f603de6" }, // EiviLam
      { role: "mixing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "instrumental", memberId: "cfcd3237-7f53-4d40-b069-cbf6b5c04a05" }, // Witch Of Despair
      { role: "guitar", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "art", memberId: "062f18e6-31e3-40b2-a396-71859ce9be97" }, // KsenaKot
      { role: "video", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "coverArt", memberId: "062f18e6-31e3-40b2-a396-71859ce9be97" }, // KsenaKot
    ],
  },
  {
    id: "4260997f-dd46-4f59-b773-7991b662e3c3",
    slug: "gales-of-song-belle",
    title: "Gales of Song",
    source: "Belle",
    youtubeId: "KdR9gm2jIU8",
    originalUrl: "https://www.youtube.com/watch?v=atPenPe6IhA",
    publishedAt: "2023-05-07",
    categories: ["anime", "belle"],
    catImagePath: "/covers/gales-of-song-belle.webp",
    credits: [
      { role: "translation", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "tuning", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "timing", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "mixing", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "art", memberId: "f87c8e13-c056-4399-8474-1b4dc3caee99" }, // bonnbonn3000
      { role: "video", memberId: "940239a9-d00d-4d24-a46b-d55111a10a4d" }, // EL
      { role: "coverArt", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "coverArt", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
    ],
  },
  {
    id: "ae5d4c25-ccae-45c5-ba68-7f027f0add84",
    slug: "kizuna-no-kiseki-demon-slayer-season-3-op",
    title: "Kizuna No Kiseki",
    source: "Demon Slayer season 3 OP",
    youtubeId: "DH9PEd2DawI",
    originalUrl: "https://www.youtube.com/watch?v=0N3j1erm3-Y",
    publishedAt: "2023-04-30",
    categories: ["anime"],
    catImagePath: "/covers/kizuna-no-kiseki-demon-slayer-season-3-op.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "vocals", memberId: "9fe21843-d102-462c-bf8e-4060f2cae092" }, // Rebeca
      { role: "tuning", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "timing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "mixing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "instrumental", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "art", memberId: "8c8b3e1e-95cf-4a19-8b8a-e94501c0eb0a" }, // finerienn
      { role: "video", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "coverArt", memberId: "8c8b3e1e-95cf-4a19-8b8a-e94501c0eb0a" }, // finerienn
    ],
  },
  {
    id: "cc6f05e6-a311-451b-9786-a9551d08554d",
    slug: "mili-ga1ahad-and-scientific-witchery",
    title: "Mili",
    source: "Ga1ahad and Scientific Witchery",
    youtubeId: "sRcVx1Qp4oo",
    originalUrl: "https://www.youtube.com/watch?v=d-nxW9qBtxQ",
    publishedAt: "2023-04-23",
    categories: ["jpop"],
    catImagePath: "/covers/mili-ga1ahad-and-scientific-witchery.webp",
    credits: [
      { role: "translation", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "vocals", memberId: "940239a9-d00d-4d24-a46b-d55111a10a4d" }, // EL
      { role: "tuning", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "timing", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "mixing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "art", memberId: "cb0e700c-1546-417e-9ae2-206e1d557c7c" }, // VixurOzen
      { role: "video", memberId: "940239a9-d00d-4d24-a46b-d55111a10a4d" }, // EL
      { role: "coverArt", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "coverArt", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
    ],
  },
  {
    id: "ece5341f-2a73-4337-bbc7-ea4b7c4b98b1",
    slug: "u-acoustic-millenium-parade-x-belle",
    title: "U acoustic",
    source: "Millenium parade x Belle",
    youtubeId: "s1Z87A897tQ",
    originalUrl: "https://www.youtube.com/watch?v=R3V4sAXUJ-g",
    publishedAt: "2023-04-16",
    categories: ["anime", "belle"],
    catImagePath: "/covers/u-acoustic-millenium-parade-x-belle.webp",
    credits: [
      { role: "translation", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "tuning", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "timing", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "mixing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "guitar", memberId: "c0cddef3-97a0-4eec-8803-871ebe6fea36" }, // Музиkа
      { role: "video", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "coverArt", memberId: "940239a9-d00d-4d24-a46b-d55111a10a4d" }, // EL
      { role: "coverArt", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
      { role: "coverArt", memberId: "062f18e6-31e3-40b2-a396-71859ce9be97" }, // KsenaKot
    ],
  },
  {
    id: "3df6b8d1-9219-4b47-ae9f-2e9cab488a80",
    slug: "lantern-deltarune-seams-theme",
    title: "Lantern",
    source: "Deltarune Seam's Theme",
    youtubeId: "eYKAtK4E4zg",
    originalUrl: "https://www.youtube.com/watch?v=n-S2y6l1CDM",
    publishedAt: "2023-04-09",
    categories: ["games"],
    catImagePath: "/covers/lantern-deltarune-seams-theme.webp",
    credits: [
      { role: "translation", memberId: "4263d58b-d924-4f5d-a75e-7a5826f9fca0" }, // Danielle Tlumach
      { role: "editing", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "c8d1323a-e96a-404b-8997-a4f9c9d915e4" }, // Riterum
      { role: "tuning", memberId: "f87c8e13-c056-4399-8474-1b4dc3caee99" }, // bonnbonn3000
      { role: "timing", memberId: "f87c8e13-c056-4399-8474-1b4dc3caee99" }, // bonnbonn3000
      { role: "mixing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "art", memberId: "f87c8e13-c056-4399-8474-1b4dc3caee99" }, // bonnbonn3000
      { role: "video", memberId: "f7097f6d-3348-4522-a039-f842ac7823c5" }, // finkle
      { role: "coverArt", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "coverArt", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
    ],
  },
  {
    id: "453de62f-4f90-4ad0-92d5-94d1e4e2b663",
    slug: "red-like-roses-rwby-red-trailer",
    title: "Red Like Roses",
    source: "RWBY \"Red\" Trailer",
    youtubeId: "CCB_j_meXEk",
    originalUrl: "https://www.youtube.com/watch?v=1XuSwJYEbGY",
    publishedAt: "2023-04-02",
    categories: ["rwby"],
    catImagePath: "/covers/red-like-roses-rwby-red-trailer.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "tuning", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "timing", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "mixing", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "art", memberId: "7ac4cf4e-e518-4302-95d6-9cb01929fe34" }, // AmaDeusAmantius
      { role: "video", memberId: "940239a9-d00d-4d24-a46b-d55111a10a4d" }, // EL
      { role: "coverArt", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "coverArt", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
    ],
  },
  {
    id: "33993767-ee61-4c0e-9d5b-d171215cdf55",
    slug: "never-gonna-give-you-up-rickroll",
    title: "Never Gonna Give You Up",
    source: "Rickroll",
    youtubeId: "3tKubQSYd1o",
    originalUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    publishedAt: "2023-04-01",
    categories: ["pop"],
    catImagePath: "/covers/never-gonna-give-you-up-rickroll.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "backingVocals", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "tuning", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "tuning", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "timing", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "timing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "mixing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "art", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "video", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "coverArt", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "coverArt", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
    ],
  },
  {
    id: "14c531dc-b773-4e93-980d-bae1e2e93f65",
    slug: "seisyun-complex-bocchi-the-rock-op",
    title: "seisyun complex",
    source: "Bocchi the Rock! OP",
    youtubeId: "VB5W1kIg-f0",
    originalUrl: "https://www.youtube.com/watch?v=7FDRQifEMUQ",
    publishedAt: "2023-03-26",
    categories: ["anime"],
    catImagePath: "/covers/seisyun-complex-bocchi-the-rock-op.webp",
    credits: [
      { role: "translation", memberId: "902c6be4-b701-43bc-95c2-bfe96d8016b6" }, // Aishin
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "tuning", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
      { role: "timing", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
      { role: "mixing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "art", memberId: "062f18e6-31e3-40b2-a396-71859ce9be97" }, // KsenaKot
      { role: "video", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
      { role: "coverArt", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "coverArt", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
    ],
  },
  {
    id: "6b1ecde5-4b12-44b1-8fb9-704497bc0842",
    slug: "hwa-sa-twit-k-pop",
    title: "Hwa Sa TWIT",
    source: "k-pop",
    youtubeId: "U5_I2YdazDY",
    originalUrl: "https://www.youtube.com/watch?v=GywLDYmXkjs",
    publishedAt: "2023-03-19",
    categories: ["kpop"],
    catImagePath: "/covers/hwa-sa-twit-k-pop.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "76fa7c18-76d4-4455-b555-9a553f603de6" }, // EiviLam
      { role: "tuning", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "timing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "mixing", memberId: "d3981def-650f-4884-8874-863bb8cb429b" }, // Oli
      { role: "art", memberId: "3f0015b3-af5c-42c7-bb60-c98f1f87f91d" }, // yuevar
      { role: "video", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "coverArt", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "coverArt", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
    ],
  },
  {
    id: "9a9a7435-1f53-4f51-87c3-5b7411cee545",
    slug: "under-the-tree-attack-on-titan-final-season-theme",
    title: "UNDER THE TREE",
    source: "Attack on Titan Final Season Theme",
    youtubeId: "uyHocl7CdNE",
    originalUrl: "https://www.youtube.com/watch?v=yKPka2qGRh8",
    publishedAt: "2023-03-12",
    categories: ["anime"],
    catImagePath: "/covers/under-the-tree-attack-on-titan-final-season-theme.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "translation", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
      { role: "vocals", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "tuning", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "timing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "harmonyArrangement", memberId: "76fa7c18-76d4-4455-b555-9a553f603de6" }, // EiviLam
      { role: "mixing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "art", memberId: "3f0015b3-af5c-42c7-bb60-c98f1f87f91d" }, // yuevar
      { role: "video", memberId: "940239a9-d00d-4d24-a46b-d55111a10a4d" }, // EL
      { role: "coverArt", memberId: "940239a9-d00d-4d24-a46b-d55111a10a4d" }, // EL
      { role: "coverArt", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
    ],
  },
  {
    id: "0d3c6ec8-57ad-4c7b-b76f-d69e11125d31",
    slug: "escalate-nier-automata-ver1-1a-op",
    title: "escalate",
    source: "NieR:Automata Ver1.1a OP",
    youtubeId: "nR3EvasQEdc",
    originalUrl: "https://www.youtube.com/watch?v=9o_vO5FcerI",
    publishedAt: "2023-03-05",
    categories: ["anime"],
    catImagePath: "/covers/escalate-nier-automata-ver1-1a-op.webp",
    credits: [
      { role: "translation", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "tuning", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "tuning", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
      { role: "timing", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "timing", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
      { role: "mixing", memberId: "1e83066d-3949-4096-9f37-1af30c305e07" }, // GaiUli
      { role: "art", memberId: "3f0015b3-af5c-42c7-bb60-c98f1f87f91d" }, // yuevar
      { role: "video", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "coverArt", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "coverArt", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
    ],
  },
  {
    id: "f341a728-96ce-477d-a604-d30a3985838e",
    slug: "shinzou-wo-sasageyo-attack-on-titan-op3",
    title: "Shinzou wo Sasageyo!",
    source: "Attack on Titan OP3",
    youtubeId: "UAHW9aVIuV4",
    originalUrl: "https://www.youtube.com/watch?v=8QPyFlJNmus",
    publishedAt: "2023-02-19",
    categories: ["anime"],
    catImagePath: "/covers/shinzou-wo-sasageyo-attack-on-titan-op3.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "choir", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "choir", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "choir", memberId: "c8d1323a-e96a-404b-8997-a4f9c9d915e4" }, // Riterum
      { role: "choir", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
      { role: "tuning", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "tuning", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
      { role: "tuning", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "tuning", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "timing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "timing", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "timing", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "timing", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
      { role: "mixing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "art", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "video", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "coverArt", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
    ],
  },
  {
    id: "c980a438-6f79-45ff-97fc-1e0c546e4e63",
    slug: "mirror-mirror-rwby-white-trailer",
    title: "Mirror Mirror",
    source: "RWBY \"White\" Trailer",
    youtubeId: "wCH7ZJGIdEc",
    originalUrl: "https://www.youtube.com/watch?v=ditCm3Go8TQ",
    publishedAt: "2023-02-05",
    categories: ["rwby"],
    catImagePath: "/covers/mirror-mirror-rwby-white-trailer.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "tuning", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "tuning", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "tuning", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
      { role: "timing", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "timing", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "timing", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
      { role: "mixing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "art", memberId: "7ac4cf4e-e518-4302-95d6-9cb01929fe34" }, // AmaDeusAmantius
      { role: "video", memberId: "940239a9-d00d-4d24-a46b-d55111a10a4d" }, // EL
      { role: "coverArt", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "coverArt", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
    ],
  },
  {
    id: "e24dbc58-8934-4598-a8e0-03f5160e67e1",
    slug: "rokutousei-no-yoru-no-6-ed-by-aimer",
    title: "Rokutousei no Yoru",
    source: "No. 6 ED by Aimer",
    youtubeId: "YbBoFI_99h4",
    originalUrl: "https://www.youtube.com/watch?v=pHsaIsUTHdc",
    publishedAt: "2023-01-22",
    categories: ["anime"],
    catImagePath: "/covers/rokutousei-no-yoru-no-6-ed-by-aimer.webp",
    credits: [
      { role: "translation", memberId: "adc68a45-b471-4ff5-a9bd-b656ca0927ae" }, // Deyvald
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "mixing", memberId: "94c64674-a522-44d2-bc6f-fa244044c453" }, // Illia Kaplunenko
      { role: "art", memberId: "83fca6d0-9602-4ea3-80b4-607147842772" }, // V
      { role: "video", memberId: "940239a9-d00d-4d24-a46b-d55111a10a4d" }, // EL
      { role: "coverArt", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "coverArt", memberId: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4" }, // AriannaFray
    ],
  },
  {
    id: "cd08b539-62b4-49e8-9651-0192712b4445",
    slug: "hard-drive-undertale",
    title: "Hard Drive",
    source: "Undertale",
    youtubeId: "QNdFoMAzQ3A",
    originalUrl: "https://www.youtube.com/watch?v=rdSXXwkuaT0",
    publishedAt: "2023-01-08",
    categories: ["games"],
    catImagePath: "/covers/hard-drive-undertale.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "tuning", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "timing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "mixing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "art", memberId: "f87c8e13-c056-4399-8474-1b4dc3caee99" }, // bonnbonn3000
      { role: "video", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "coverArt", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "coverArt", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
    ],
  },
  {
    id: "5eb9db34-c2eb-4b1a-9653-ca14a1e93b44",
    slug: "chitty-chitty-bang-bang-ya-boy-kongmin-op",
    title: "Chitty Chitty Bang Bang",
    source: "Ya Boy Kongmin OP",
    youtubeId: "bCyf6q678ZU",
    originalUrl: "https://www.youtube.com/watch?v=bqjb332ufk8",
    publishedAt: "2022-12-31",
    categories: ["anime"],
    catImagePath: "/covers/chitty-chitty-bang-bang-ya-boy-kongmin-op.webp",
    credits: [
      { role: "translation", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "vocals", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "tuning", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "timing", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "mixing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "video", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "coverArt", memberId: "a2d8541f-c46b-48d5-9e1a-dfef8f889d73" }, // Tako
    ],
  },
  {
    id: "2e66da48-e403-4f3c-b561-12914e5558b7",
    slug: "black-christmas-after-the-rain",
    title: "Black Christmas",
    source: "After the rain",
    youtubeId: "8LWb_tuferg",
    originalUrl: "https://www.youtube.com/watch?v=OANB8gsqfno",
    publishedAt: "2022-12-25",
    categories: ["jpop"],
    catImagePath: "/covers/black-christmas-after-the-rain.webp",
    credits: [
      { role: "translation", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
      { role: "vocals", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "vocals", memberId: "f0d8351a-e11c-4b20-91d7-24476923796e" }, // SHNUR
      { role: "tuning", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "timing", memberId: "148211ae-f94e-4f6d-a092-5d5fb4c1cfc3" }, // SeriousDamir
      { role: "mixing", memberId: "f0d8351a-e11c-4b20-91d7-24476923796e" }, // SHNUR
      { role: "art", memberId: "f87c8e13-c056-4399-8474-1b4dc3caee99" }, // bonnbonn3000
      { role: "video", memberId: "940239a9-d00d-4d24-a46b-d55111a10a4d" }, // EL
      { role: "coverArt", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "coverArt", memberId: "35f6328a-f5f2-4ce6-915d-59dbc6287847" }, // Nesi
    ],
  },
  {
    id: "e8931555-e2b2-4d3f-ad60-dc430114efe7",
    slug: "kick-back-chainsaw-man-op",
    title: "KICK BACK",
    source: "Chainsaw Man OP",
    youtubeId: "F7-Ma8ld8zs",
    originalUrl: "https://www.youtube.com/watch?v=dFlDRhvM4L0",
    publishedAt: "2022-12-11",
    categories: ["anime"],
    catImagePath: "/covers/kick-back-chainsaw-man-op.webp",
    credits: [
      { role: "translation", memberId: "39fe0f0d-12a8-4e58-876e-c96bb27673c5" }, // sovenya
      { role: "vocals", memberId: "f0d8351a-e11c-4b20-91d7-24476923796e" }, // SHNUR
      { role: "tuning", memberId: "f0d8351a-e11c-4b20-91d7-24476923796e" }, // SHNUR
      { role: "timing", memberId: "f0d8351a-e11c-4b20-91d7-24476923796e" }, // SHNUR
      { role: "mixing", memberId: "39377098-1ed8-4dbd-98c2-dab1922830e8" }, // Lucius Erebus
      { role: "video", memberId: "940239a9-d00d-4d24-a46b-d55111a10a4d" }, // EL
      { role: "coverArt", memberId: "c9e17773-74c0-4dc8-9ecb-2e690d615d93" }, // JayNay
      { role: "coverArt", memberId: "940239a9-d00d-4d24-a46b-d55111a10a4d" }, // EL
    ],
  },
];
