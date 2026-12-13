import Image from "next/image";
import Link from "next/link";

import type { Member } from "@/domain/member";

import styles from "./member-link.module.css";

// Стандартний маскот — для тих, у кого ще немає власного.
const DEFAULT_MEMBER_ICON = "/members/default.webp";

// Ім'я учасника з маленьким маскотом, посилання на його сторінку.
// Перший власний компонент: як @Composable-функція, що приймає дані й повертає розмітку.
export function MemberLink({ member }: { member: Member }) {
  return (
    // prefetch={false}: сторінок учасників ще немає, не смикаємо їх наперед.
    <Link href={`/members/${member.slug}`} prefetch={false} className={styles.link}>
      {/* alt="": маскот декоративний, ім'я поруч уже прочитає скрінрідер. */}
      <Image src={member.iconPath ?? DEFAULT_MEMBER_ICON} alt="" width={24} height={22} />
      {member.name}
    </Link>
  );
}
