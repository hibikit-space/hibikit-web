import { describe, expect, it } from "vitest";

import type { Credit } from "@/domain/cover";

import { groupCreditsByRole } from "./credits";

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
