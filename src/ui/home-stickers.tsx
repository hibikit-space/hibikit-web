import Image from "next/image";

import type { StickerPack } from "@/domain/sticker-pack";

import { HomeSection } from "./home-section";
import styles from "./home-stickers.module.css";
import { OpenDetailsByLink } from "./open-details-by-link";

// <details> — рідний «акордеон» браузера: сам пам'ятає, відкритий він чи ні, і працює
// з клавіатури. <summary> — частина, яку видно завжди.
export function HomeStickers({ packs }: { packs: readonly StickerPack[] }) {
  return (
    <HomeSection id="stickers">
      <details className={styles.stickers}>
        <summary className={styles.summary}>
          <h2>Стікерпаки</h2>
          <span className={styles.toggle}>
            <span className={styles.whenClosed}>Показати</span>
            <span className={styles.whenOpen}>Сховати</span>
            <svg viewBox="0 0 24 24" width={20} height={20} aria-hidden="true">
              <path d="M5 9l7 7 7-7" />
            </svg>
          </span>
          <span className={styles.description}>
            За час існування команди нами було створено немало стікерпаків: як з маскотами
            учасників, так і з маскотом команди - Хібі.
          </span>
        </summary>

        {/* role="list": без маркерів Safari перестає вважати <ul> списком для скрінрідера. */}
        <ul role="list" className={styles.packs}>
          {packs.map((pack) => (
            <li key={pack.url}>
              <a href={pack.url} className={styles.pack}>
                <Image
                  src={pack.image.src}
                  alt=""
                  width={pack.image.width}
                  height={pack.image.height}
                />
                <b>{pack.title}</b>
                <span>{pack.credit}</span>
              </a>
            </li>
          ))}
        </ul>
      </details>
      <OpenDetailsByLink sectionId="stickers" />
    </HomeSection>
  );
}
