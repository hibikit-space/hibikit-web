import type { Credit } from "@/domain/cover";
import type { Uuid } from "@/domain/id";
import { ROLE_ORDER, type RoleCode } from "@/domain/role";

export type RoleGroup = {
  readonly role: RoleCode;
  readonly memberIds: readonly Uuid[];
};

// Плаский список credits → групи «роль: учасники» для показу на сторінці.
// Ролі — у порядку ROLE_ORDER, порожніх немає; учасники в ролі — у порядку з даних.
// Presentation-логіка, як маппер у ViewModel: дані не змінює, лише готує до показу.
export function groupCreditsByRole(credits: readonly Credit[]): RoleGroup[] {
  return ROLE_ORDER.map((role) => ({
    role,
    memberIds: credits.filter((credit) => credit.role === role).map((credit) => credit.memberId),
  })).filter((group) => group.memberIds.length > 0);
}
