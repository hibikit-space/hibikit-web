import { describe, expect, it } from "vitest";

import {
  cleanOriginalUrl,
  cleanText,
  findPageIcon,
  findVideoIds,
  parseCsv,
  parseNotionDate,
  parseRelationIds,
  toSlug,
  toUuid,
} from "./convert.ts";

const HEX_A = "11111111111141118111111111111111";
const UUID_A = "11111111-1111-4111-8111-111111111111";

describe("parseCsv", () => {
  it("читає лапки, коми й переноси всередині значення", () => {
    const text = '\uFEFFName,Note\r\n"Song, ""Live""","два\nрядки"\r\nOther,\r\n';
    expect(parseCsv(text)).toEqual([
      { Name: 'Song, "Live"', Note: "два\nрядки" },
      { Name: "Other", Note: "" },
    ]);
  });

  it("не губить останній рядок без переносу", () => {
    expect(parseCsv("A,B\n1,2")).toEqual([{ A: "1", B: "2" }]);
  });
});

describe("прості значення", () => {
  it("чистить пробіли, але не слова", () => {
    expect(cleanText(" Example\u00a0 Song ")).toBe("Example Song");
  });

  it.each([
    ["October 2, 2025", "2025-10-02"],
    ["May 31, 2024", "2024-05-31"],
    ["31.05.2024", undefined],
    ["Octember 2, 2025", undefined],
  ])("дата %s → %s", (value, expected) => {
    expect(parseNotionDate(value)).toBe(expected);
  });

  it("робить з ID Notion канонічний UUID", () => {
    expect(toUuid(HEX_A)).toBe(UUID_A);
    expect(toUuid("123")).toBeUndefined();
  });

  it.each([
    ["https://example.com/watch?v=abc&t=0s", "https://example.com/watch?v=abc"],
    ["https://example.com/watch?v=abc&t=10s", "https://example.com/watch?v=abc&t=10s"],
    ["https://youtu.be/abc?si=token", "https://youtu.be/abc"],
    [
      "https://www.youtube.com/redirect?event=x&redir_token=secret&q=https%3A%2F%2Fexample.com%2Fsong&v=abc",
      "https://example.com/song",
    ],
    ["", undefined],
  ])("оригінал %s → %s", (value, expected) => {
    expect(cleanOriginalUrl(value)).toBe(expected);
  });
});

describe("parseRelationIds", () => {
  it("дістає всі ID, навіть якщо в ніку є дужки", () => {
    const cell =
      `A (x) (https://app.notion.com/p/A-x-${HEX_A}?pvs=21), ` +
      `Б (https://app.notion.com/p/${HEX_A.replaceAll("1", "2")}?pvs=21)`;
    expect(parseRelationIds(cell)).toEqual([UUID_A, UUID_A.replaceAll("1", "2")]);
  });

  it("порожня клітинка — порожній список", () => {
    expect(parseRelationIds("")).toEqual([]);
  });

  it.each(["Учасник А", "Учасник А (https://app.notion.com/p/broken)"])(
    "не мовчить про незрозуміле: %s",
    (cell) => {
      expect(parseRelationIds(cell)).toBeUndefined();
    },
  );
});

describe("сторінка експорту", () => {
  it("знаходить відео й не плутає його з оригіналом", () => {
    const page = [
      "# Example Song",
      "Оригінал: https://www.youtube.com/watch?v=ORIGINAL_00",
      "[відео](https://youtu.be/OUR_VIDEO_1)",
      "https://www.youtube.com/watch?v=OUR_VIDEO_1",
    ].join("\n");
    expect(findVideoIds(page)).toEqual(["OUR_VIDEO_1"]);
  });

  it("бере іконку з шапки й розкодовує її шлях", () => {
    const html =
      '<img class="page-cover-image" src="cover.jpg"/>' +
      '<div class="page-header-icon page-header-icon-with-cover">' +
      '<img class="icon" src="It&#x27;s%20a%20song/cat.png"/></div>';
    expect(findPageIcon(html)).toBe("It's a song/cat.png");
  });

  it("не бере чужу іконку, якщо своєї немає", () => {
    expect(findPageIcon('<table><img class="icon" src="other.png"/></table>')).toBeUndefined();
  });
});

describe("toSlug", () => {
  it.each([
    ["Example Song Example Anime OP", "example-song-example-anime-op"],
    ["I Can’t (Stop)!", "i-cant-stop"],
    ["Ｅｘａｍｐｌｅ １", "example-1"],
    ["Crème Brûlée", "creme-brulee"],
    ["Юля Згурська", "yulia-zghurska"],
    ["Моя м'ята", "moia-miata"],
  ])("%s → %s", (value, expected) => {
    expect(toSlug(value)).toBe(expected);
  });

  it.each(["歌", "!!!"])("не вигадує slug для %s", (value) => {
    expect(toSlug(value)).toBeUndefined();
  });
});
