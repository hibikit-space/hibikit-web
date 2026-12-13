import type { Credit } from "@/domain/cover";
import type { Uuid } from "@/domain/id";
import { ROLE_GROUP, ROLE_GROUP_ORDER, ROLE_ORDER, type RoleCode, type RoleGroupCode } from "@/domain/role";

import { ROLE_LABELS } from "./labels";

// Presentation-логіка, як маппер у ViewModel: дані не змінює, лише готує до показу.
// Правила склеювання задокументовані тестами в credits.test.ts.

export type RoleCredits = {
  readonly role: RoleCode;
  readonly memberIds: readonly Uuid[];
};

// Рядок у списку учасників: одна чи кілька ролей і хто їх виконував.
// "Тюн, тайм: Korean tea" — дві ролі, одна людина; "Вокал: Nabi, Korean tea" — одна роль, двоє.
export type CreditLine = {
  readonly roles: readonly RoleCode[];
  readonly memberIds: readonly Uuid[];
};

export type CreditSection = {
  readonly group: RoleGroupCode;
  readonly lines: readonly CreditLine[];
};

// Плаский список credits → «роль: учасники».
// Ролі — у порядку ROLE_ORDER, порожніх немає; учасники в ролі — у порядку з даних.
export function groupCreditsByRole(credits: readonly Credit[]): RoleCredits[] {
  return ROLE_ORDER.map((role) => ({
    role,
    memberIds: credits.filter((credit) => credit.role === role).map((credit) => credit.memberId),
  })).filter((group) => group.memberIds.length > 0);
}

// Credits → секції за групами ролей (Текст, Вокал, Звук, Візуал), порожніх секцій немає.
// Усередині секції ролі, які людина виконувала сама (соло), склеюються в один рядок.
export function buildCreditSections(credits: readonly Credit[]): CreditSection[] {
  const byRole = groupCreditsByRole(credits);

  return ROLE_GROUP_ORDER.map((group) => {
    // Тут рядки змінюються під час збирання, тому тип не readonly (як MutableList у Kotlin).
    const lines: { roles: RoleCode[]; memberIds: readonly Uuid[] }[] = [];

    for (const { role, memberIds } of byRole) {
      if (ROLE_GROUP[role] !== group) continue;

      const soloMember = memberIds.length === 1 ? memberIds[0] : undefined;
      // Шукаємо вже наявний соло-рядок тієї самої людини в цій секції.
      const soloLine =
        soloMember === undefined
          ? undefined
          : lines.find((line) => line.memberIds.length === 1 && line.memberIds[0] === soloMember);

      if (soloLine !== undefined) soloLine.roles.push(role);
      else lines.push({ roles: [role], memberIds });
    }

    return { group, lines };
  }).filter((section) => section.lines.length > 0);
}

// ["tuning", "timing"] → "Тюн, тайм": перша роль з великої, решта з малої.
export function formatRoles(roles: readonly RoleCode[]): string {
  return roles
    .map((role, index) => (index === 0 ? ROLE_LABELS[role] : ROLE_LABELS[role].toLowerCase()))
    .join(", ");
}
