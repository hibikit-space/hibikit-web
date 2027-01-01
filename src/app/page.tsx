import Image from "next/image";
import Link from "next/link";

import { getAllCovers, getDonationOptions, getStickerPacks } from "@/data/repository";
import { HomeContacts } from "@/ui/home-contacts";
import { HomeDonate } from "@/ui/home-donate";
import { HomeIntro } from "@/ui/home-intro";
import { HomeStickers } from "@/ui/home-stickers";

import styles from "./page.module.css";

// Головна. Збираємо блоками, порядок — у docs/features/home-page.md.
export default async function Home() {
  // Promise.all запускає всі запити одразу й чекає на всі, як кілька async/awaitAll у корутинах.
  const [covers, donationOptions, stickerPacks] = await Promise.all([
    getAllCovers(),
    getDonationOptions(),
    getStickerPacks(),
  ]);
  return (
    <>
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
        <HomeDonate options={donationOptions} />
        <HomeStickers packs={stickerPacks} />
      </main>
      {/* Підвал — поза <main>: так скрінрідер може перейти до нього одразу. */}
      <footer>
        <HomeContacts />
      </footer>
    </>
  );
}
