import { describe, expect, it } from "vitest";

import type { CategoryCode } from "@/domain/category";
import type { Cover } from "@/domain/cover";
import type { DonationOption } from "@/domain/donation-option";
import type { Member } from "@/domain/member";
import type { RoleCode } from "@/domain/role";
import type { StickerPack } from "@/domain/sticker-pack";

import { COVERS } from "./covers";
import { DONATION_OPTIONS } from "./donations";
import { MEMBERS } from "./members";
import { STICKER_PACKS } from "./stickers";
import { validateData } from "./validate";

// describe / it / expect — як клас тестів, @Test-метод і assertThat у JUnit.
// Тести лише на вигаданих даних: так видно, що саме перевіряється,
// а справжні дані перевіряє окремий тест у кінці файлу.

const memberA: Member = {
  id: "11111111-1111-4111-8111-111111111111",
  slug: "member-a",
  name: "Учасник А",
  iconPath: "/members/member-a.webp",
  status: "active",
  // 29 лютого — валідний день народження без року.
  birthday: { day: 29, month: 2 },
};

const memberB: Member = {
  id: "33333333-3333-4333-8333-333333333333",
  slug: "member-b",
  name: "Учасник Б",
  status: "former",
};

const exampleCover: Cover = {
  id: "22222222-2222-4222-8222-222222222222",
  slug: "example-song",
  title: "Example Song",
  source: "Example Anime OP",
  youtubeId: "dQw4w9WgXcQ",
  originalUrl: "https://example.com/original",
  publishedAt: "2025-01-01",
  categories: ["anime"],
  catImagePath: "/covers/example-song.png",
  credits: [
    { role: "vocals", memberId: memberA.id },
    { role: "vocals", memberId: memberB.id },
  ],
};

const examplePack: StickerPack = {
  url: "https://example.com/stickers",
  title: "Example Pack",
  credit: "by Учасник А",
  image: { src: "/home/stickers/example.webp", width: 100, height: 100 },
};

const exampleDonation: DonationOption = {
  url: "https://example.com/donate",
  title: "Example Donation",
  text: "Текст",
  image: { src: "/home/donate/example.webp", width: 100, height: 100 },
};

// Фейк замість перевірки диска: усі файли «існують».
const allFilesExist = () => true;

function validate(
  covers: readonly Cover[] = [exampleCover],
  members: readonly Member[] = [memberA, memberB],
  fileExists: (path: string) => boolean = allFilesExist,
): string[] {
  return validateData(
    { covers, members, stickerPacks: [examplePack], donationOptions: [exampleDonation] },
    fileExists,
  );
}

describe("validateData", () => {
  it("пропускає коректні дані", () => {
    expect(validate()).toEqual([]);
  });

  it("пропускає необов'язкові поля, яких немає", () => {
    const coverWithoutOriginal: Cover = { ...exampleCover, originalUrl: undefined };
    const memberWithoutExtras: Member = { ...memberA, iconPath: undefined, birthday: undefined };
    expect(validate([coverWithoutOriginal], [memberWithoutExtras, memberB])).toEqual([]);
  });

  describe("учасники", () => {
    // it.each — параметризований тест, як @ParameterizedTest у JUnit 5.
    // Кожен рядок: опис, зламаний учасник, частина очікуваного тексту помилки.
    it.each<[string, Member, string]>([
      ["slug з великими літерами й пробілами", { ...memberA, slug: "Member A" }, "некоректний slug"],
      ["ім'я з самих пробілів", { ...memberA, name: "  " }, "порожнє ім'я"],
      ["ім'я з зайвими пробілами на краях", { ...memberA, name: " Учасник А " }, "пробіли на краях"],
      ["неіснуючий день місяця (66 лютого)", { ...memberA, birthday: { day: 66, month: 2 } }, "не буває: 66.2"],
      ["неіснуючий день місяця (30 лютого)", { ...memberA, birthday: { day: 30, month: 2 } }, "не буває: 30.2"],
      ["неіснуючий день місяця (0 травня)", { ...memberA, birthday: { day: 0, month: 5 } }, "не буває: 0.5"],
      ["неіснуючий день місяця (31 квітня)", { ...memberA, birthday: { day: 31, month: 4 } }, "не буває: 31.4"],
    ])("не пропускає %s", (_description, brokenMember, expected) => {
      // Рівно одна помилка: перевіряємо, що поломка не тягне за собою зайвих.
      expect(validate([exampleCover], [brokenMember, memberB])).toEqual([
        expect.stringContaining(expected),
      ]);
    });

    it("не пропускає id без дефісів (як у Notion)", () => {
      const broken = { ...memberA, id: "11111111111141118111111111111111" as Member["id"] };
      // Тут помилок дві, і це правильно: credits каверу тепер посилаються на «зниклого» учасника.
      expect(validate(undefined, [broken, memberB])).toContainEqual(
        expect.stringContaining("не схожий на UUID"),
      );
    });

    it("не пропускає відсутню картинку іконки", () => {
      const fileExists = (path: string) => path !== memberA.iconPath;
      expect(validate(undefined, undefined, fileExists)).toEqual([
        expect.stringContaining("немає файлу іконки"),
      ]);
    });

    it("пропускає персону, що вказує на основний запис", () => {
      expect(validate([exampleCover], [memberA, { ...memberB, personaOf: memberA.id }])).toEqual([]);
    });

    it("не пропускає персону неіснуючого учасника", () => {
      const lost: Member = { ...memberB, personaOf: "99999999-9999-4999-8999-999999999999" };
      expect(validate([exampleCover], [memberA, lost])).toEqual([
        expect.stringContaining("персона неіснуючого учасника 99999999"),
      ]);
    });

    it("не пропускає персону самого себе", () => {
      expect(validate([exampleCover], [memberA, { ...memberB, personaOf: memberB.id }])).toEqual([
        expect.stringContaining("не основний запис"),
      ]);
    });

    it("не пропускає двох персон, що вказують одна на одну", () => {
      const first: Member = { ...memberA, personaOf: memberB.id };
      const second: Member = { ...memberB, personaOf: memberA.id };
      expect(validate([exampleCover], [first, second])).toEqual([
        expect.stringContaining('"member-b" — не основний запис'),
        expect.stringContaining('"member-a" — не основний запис'),
      ]);
    });

    it("не пропускає персону персони", () => {
      const memberC: Member = {
        id: "55555555-5555-4555-8555-555555555555",
        slug: "member-c",
        name: "Учасник В",
        status: "active",
        personaOf: memberB.id,
      };
      expect(
        validate([exampleCover], [memberA, { ...memberB, personaOf: memberA.id }, memberC]),
      ).toEqual([expect.stringContaining('Учасник "member-c": "member-b" — не основний запис')]);
    });

    it("не пропускає двох учасників з однаковим id", () => {
      const clone = { ...memberB, id: memberA.id };
      expect(validate(undefined, [memberA, clone])).toContainEqual(
        expect.stringContaining("Кілька учасників з id"),
      );
    });

    it("не пропускає двох учасників з однаковим slug", () => {
      const clone = { ...memberB, slug: memberA.slug };
      expect(validate(undefined, [memberA, clone])).toEqual([
        expect.stringContaining('Кілька учасників зі slug "member-a"'),
      ]);
    });
  });

  describe("кавери", () => {
    it.each<[string, Cover, string]>([
      ["неіснуючу дату (13-й місяць)", { ...exampleCover, publishedAt: "2025-13-01" }, "такої дати не існує"],
      ["неіснуючу дату (30 лютого)", { ...exampleCover, publishedAt: "2025-02-30" }, "такої дати не існує"],
      ["закоротке youtubeId", { ...exampleCover, youtubeId: "short" }, "youtubeId має бути 11 символів"],
      ["оригінал по http", { ...exampleCover, originalUrl: "http://example.com" }, "не https-посилання"],
      ["оригінал, що не є посиланням", { ...exampleCover, originalUrl: "оригінал" }, "не https-посилання"],
      ["порожню назву", { ...exampleCover, title: "" }, "порожня назва"],
      ["пробіли на краях назви", { ...exampleCover, title: "Example Song " }, "пробіли на краях назви"],
      ["порожнє джерело", { ...exampleCover, source: " " }, "порожнє джерело"],
      ["наше відео замість оригіналу", { ...exampleCover, originalUrl: `https://youtu.be/${exampleCover.youtubeId}` }, "веде на наше ж відео"],
      ["кавер без категорій", { ...exampleCover, categories: [] }, "немає жодної категорії"],
      ["двічі одну категорію", { ...exampleCover, categories: ["anime", "anime"] }, 'категорія "anime" вказана двічі'],
      // `as string as CategoryCode` — навмисно обманюємо компілятор, щоб імітувати
      // нетипізовані дані (як з GraphQL), які TypeScript не перевірив би.
      ["невідому категорію", { ...exampleCover, categories: ["anme" as string as CategoryCode] }, 'невідома категорія "anme"'],
      ["кавер без учасників", { ...exampleCover, credits: [] }, "немає жодного учасника"],
      [
        "невідому роль",
        { ...exampleCover, credits: [{ role: "vocalz" as string as RoleCode, memberId: memberA.id }, { role: "vocals", memberId: memberB.id }] },
        'невідома роль "vocalz"',
      ],
      [
        "неіснуючого учасника",
        { ...exampleCover, credits: [...exampleCover.credits, { role: "mixing", memberId: "99999999-9999-4999-8999-999999999999" }] },
        "неіснуючого учасника 99999999",
      ],
      [
        "двічі одну людину на ролі",
        { ...exampleCover, credits: [...exampleCover.credits, { role: "vocals", memberId: memberA.id }] },
        "двічі на одній ролі",
      ],
    ])("не пропускає %s", (_description, brokenCover, expected) => {
      expect(validate([brokenCover])).toEqual([expect.stringContaining(expected)]);
    });

    it("не пропускає відсутню картинку котика", () => {
      const fileExists = (path: string) => path !== exampleCover.catImagePath;
      expect(validate(undefined, undefined, fileExists)).toEqual([
        expect.stringContaining("немає файлу котика"),
      ]);
    });

    // Копія каверу, у якій замінили все, крім одного поля.
    const anotherCover: Cover = {
      ...exampleCover,
      id: "44444444-4444-4444-8444-444444444444",
      slug: "another-song",
      youtubeId: "AAAAAAAAAAA",
      catImagePath: "/covers/another-song.webp",
    };

    it("пропускає два кавери на той самий оригінал", () => {
      expect(validate([exampleCover, anotherCover])).toEqual([]);
    });

    it.each<[string, Partial<Cover>, string]>([
      ["slug", { slug: exampleCover.slug }, 'Кілька каверів зі slug "example-song"'],
      ["відео", { youtubeId: exampleCover.youtubeId }, "з тим самим відео"],
      ["котик", { catImagePath: exampleCover.catImagePath }, "з тим самим котиком"],
    ])("не пропускає два кавери з однаковим полем: %s", (_description, forgotten, expected) => {
      expect(validate([exampleCover, { ...anotherCover, ...forgotten }])).toEqual([
        expect.stringContaining(expected),
      ]);
    });
  });

  describe("стікерпаки й донат", () => {
    function validateCards(
      stickerPacks: readonly StickerPack[],
      donationOptions: readonly DonationOption[] = [exampleDonation],
      fileExists: (path: string) => boolean = allFilesExist,
    ): string[] {
      return validateData(
        { covers: [exampleCover], members: [memberA, memberB], stickerPacks, donationOptions },
        fileExists,
      );
    }

    it.each<[string, StickerPack, string]>([
      ["порожню назву", { ...examplePack, title: " " }, "порожня назва"],
      ["адресу по http", { ...examplePack, url: "http://example.com" }, "не https-посилання"],
    ])("не пропускає %s", (_description, brokenPack, expected) => {
      expect(validateCards([brokenPack])).toEqual([expect.stringContaining(expected)]);
    });

    it("не пропускає донат з поламаною адресою", () => {
      expect(validateCards([examplePack], [{ ...exampleDonation, url: "donate" }])).toEqual([
        expect.stringContaining('Донат "Example Donation": адреса — не https-посилання'),
      ]);
    });

    it("не пропускає відсутню картинку", () => {
      const fileExists = (path: string) => path !== examplePack.image.src;
      expect(validateCards([examplePack], undefined, fileExists)).toEqual([
        expect.stringContaining("немає файлу картинки /home/stickers/example.webp"),
      ]);
    });

    it("не пропускає дві картки з однаковою адресою", () => {
      expect(validateCards([examplePack, { ...examplePack, title: "Copy" }])).toEqual([
        expect.stringContaining("Кілька карток з адресою"),
      ]);
    });
  });

  it("збирає всі помилки, а не лише першу", () => {
    const broken: Cover = { ...exampleCover, youtubeId: "short", categories: [], title: "" };
    expect(validate([broken])).toHaveLength(3);
  });
});

// Справжні дані сайту зі справжніми картинками в public/.
// Цей тест падає на кривих даних ще до `pnpm build`.
describe("дані сайту", () => {
  it("не містять помилок", () => {
    expect(
      validateData({
        covers: COVERS,
        members: MEMBERS,
        stickerPacks: STICKER_PACKS,
        donationOptions: DONATION_OPTIONS,
      }),
    ).toEqual([]);
  });
});
