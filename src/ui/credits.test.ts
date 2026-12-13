import { describe, expect, it } from "vitest";

import type { Credit } from "@/domain/cover";

import { buildCreditSections, formatRoles, groupCreditsByRole } from "./credits";

const memberA = "11111111-1111-4111-8111-111111111111";
const memberB = "22222222-2222-4222-8222-222222222222";

describe("groupCreditsByRole", () => {
  it("розставляє ролі в порядку ROLE_ORDER, а не в порядку даних", () => {
    const credits: Credit[] = [
      { role: "mixing", memberId: memberA },
      { role: "translation", memberId: memberB },
      { role: "vocals", memberId: memberA },
    ];
    expect(groupCreditsByRole(credits).map((group) => group.role)).toEqual([
      "translation",
      "vocals",
      "mixing",
    ]);
  });

  it("збирає кількох людей на одній ролі в порядку з даних", () => {
    const credits: Credit[] = [
      { role: "vocals", memberId: memberB },
      { role: "vocals", memberId: memberA },
    ];
    expect(groupCreditsByRole(credits)).toEqual([{ role: "vocals", memberIds: [memberB, memberA] }]);
  });

  it("не показує порожніх ролей", () => {
    const credits: Credit[] = [{ role: "art", memberId: memberA }];
    expect(groupCreditsByRole(credits)).toEqual([{ role: "art", memberIds: [memberA] }]);
  });

  it("повертає порожній список для каверу без учасників", () => {
    expect(groupCreditsByRole([])).toEqual([]);
  });
});

// Правила показу учасників на сторінці каверу. Тести тут — і є документація цих правил.
describe("buildCreditSections", () => {
  it("розкладає ролі по групах у порядку Текст → Вокал → Звук → Візуал без порожніх груп", () => {
    const credits: Credit[] = [
      { role: "video", memberId: memberA },
      { role: "translation", memberId: memberB },
    ];
    expect(buildCreditSections(credits).map((section) => section.group)).toEqual(["text", "visual"]);
  });

  it("склеює в один рядок ролі, які людина виконувала сама, в межах групи", () => {
    const credits: Credit[] = [
      { role: "tuning", memberId: memberA },
      { role: "timing", memberId: memberA },
      { role: "harmonyArrangement", memberId: memberA },
    ];
    expect(buildCreditSections(credits)).toEqual([
      { group: "sound", lines: [{ roles: ["tuning", "timing", "harmonyArrangement"], memberIds: [memberA] }] },
    ]);
  });

  it("не склеює роль, яку людина ділила з кимось, з її соло-ролями", () => {
    const credits: Credit[] = [
      { role: "vocals", memberId: memberA },
      { role: "vocals", memberId: memberB },
      { role: "backingVocals", memberId: memberA },
    ];
    expect(buildCreditSections(credits)[0]?.lines).toEqual([
      { roles: ["vocals"], memberIds: [memberA, memberB] },
      { roles: ["backingVocals"], memberIds: [memberA] },
    ]);
  });

  it("не склеює ролі однієї людини з різних груп", () => {
    const credits: Credit[] = [
      { role: "translation", memberId: memberA },
      { role: "vocals", memberId: memberA },
    ];
    expect(buildCreditSections(credits)).toEqual([
      { group: "text", lines: [{ roles: ["translation"], memberIds: [memberA] }] },
      { group: "vocals", lines: [{ roles: ["vocals"], memberIds: [memberA] }] },
    ]);
  });

  it("склеює соло-ролі, навіть якщо між ними роль іншої людини; рядок стоїть на місці першої ролі", () => {
    const credits: Credit[] = [
      { role: "tuning", memberId: memberA },
      { role: "timing", memberId: memberB },
      { role: "harmonyArrangement", memberId: memberA },
    ];
    expect(buildCreditSections(credits)[0]?.lines).toEqual([
      { roles: ["tuning", "harmonyArrangement"], memberIds: [memberA] },
      { roles: ["timing"], memberIds: [memberB] },
    ]);
  });
});

describe("formatRoles", () => {
  it("пише першу роль з великої, решту з малої через кому", () => {
    expect(formatRoles(["tuning", "timing", "harmonyArrangement"])).toBe("Тюн, тайм, розбір гармоній");
  });

  it("показує одну роль як є", () => {
    expect(formatRoles(["video"])).toBe("Відео");
  });
});
