import Image from "next/image";
import Link from "next/link";

import { getAllCovers } from "@/data/repository";
import { HomeContacts } from "@/ui/home-contacts";
import { HomeDonate } from "@/ui/home-donate";
import { HomeIntro } from "@/ui/home-intro";
import { HomeStickers } from "@/ui/home-stickers";

import styles from "./page.module.css";

// Головна. Збираємо блоками, порядок — у docs/features/home-page.md.
export default async function Home() {
  const covers = await getAllCovers();
  return (
    <main>
      <HomeIntro />
      {/* Тимчасово, доки немає полиць: посилання на кавери, щоб не вводити адреси руками. */}
      <ul className={styles.covers}>
        {covers.map((cover) => (
          <li key={cover.id}>
            <Link href={`/covers/${cover.slug}`} className={styles.coverLink}>
              {/* Котик замість маркера списку. alt="": назва каверу поруч уже є текстом. */}
              <Image src={cover.catImagePath} alt="" width={48} height={48} />
              {cover.title} — {cover.source}
            </Link>
          </li>
        ))}
      </ul>
      <HomeDonate />
      <HomeStickers />
      <HomeContacts />
    </main>
  );
}
