import type { Member } from "@/domain/member";

// Учасники, внесені вручну з експорту Notion (поки лише ті, хто є у двох перших каверах).
// id — ID сторінки учасника в Notion у канонічному вигляді UUID.
// Іконки лежать у public/members/: усе з public/ сайт віддає від кореня ("/members/...").
export const MEMBERS: readonly Member[] = [
  {
    id: "4b80859e-f40a-42b6-9323-ebde17e4de1b",
    slug: "natanao",
    name: "NataNao",
    iconPath: "/members/natanao.webp",
    status: "active",
    birthday: { day: 26, month: 2 },
  },
  {
    id: "fc12e864-45c3-440a-b6b4-971cf84e62fd",
    slug: "korean-tea",
    name: "Korean tea",
    iconPath: "/members/korean-tea.webp",
    status: "active",
    birthday: { day: 20, month: 4 },
  },
  {
    id: "39fe0f0d-12a8-4e58-876e-c96bb27673c5",
    slug: "sovenya",
    name: "sovenya",
    iconPath: "/members/sovenya.webp",
    status: "active",
    birthday: { day: 7, month: 5 },
  },
  {
    id: "ce6cc03d-40d4-4bf6-bef1-de4754e1f8af",
    slug: "academicc",
    name: "Academicc",
    iconPath: "/members/academicc.webp",
    status: "active",
    birthday: { day: 18, month: 5 },
  },
  {
    id: "ed9d1d29-c2bc-4c24-a8b6-de2987b2d967",
    slug: "embiryne",
    name: "Embiryne",
    iconPath: "/members/embiryne.webp",
    status: "active",
  },
  {
    // Власного маскота ще немає: UI підставить стандартного.
    id: "f6ddd1a7-0520-4147-9555-685409c347c7",
    slug: "nabi",
    name: "Nabi",
    status: "former",
  },
  {
    id: "1916598b-7774-4c0c-a4a4-b2ce4e362ed4",
    slug: "ariannafray",
    name: "AriannaFray",
    iconPath: "/members/ariannafray.webp",
    status: "former",
    birthday: { day: 5, month: 10 },
  },
  {
    id: "a1198a90-1f37-4530-b624-2077b1d6dc83",
    slug: "liren",
    name: "LiRen",
    iconPath: "/members/liren.webp",
    status: "former",
  },
  {
    id: "27067168-e781-4e9d-9be1-818d98a1ea78",
    slug: "rendallk",
    name: "Rendallk",
    iconPath: "/members/rendallk.webp",
    status: "active",
    birthday: { day: 27, month: 7 },
  },
];
