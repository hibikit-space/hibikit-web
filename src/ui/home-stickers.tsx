import Image from "next/image";

import type { StickerPack } from "@/domain/sticker-pack";

import { HomeSection } from "./home-section";
import styles from "./home-stickers.module.css";
import { OpenDetailsByLink } from "./open-details-by-link";

// <details> — рідний «акордеон» браузера: сам пам'ятає, відкритий він чи ні, і працює
// з клавіатури. <summary> — частина, яку видно завжди.
export function HomeStickers({ packs }: { packs: readonly StickerPack[] }) {
  return (
    <HomeSection>
      {/* suppressHydrationWarning: якщо відкрити сайт одразу з #stickers, браузер розгорне блок
          (додасть open) ще до того, як React звірить сторінку зі своєю розміткою. Так і задумано,
          тож просимо не попереджати. Діє лише на атрибути самого <details>, не на вміст. */}
      <details className={styles.stickers} suppressHydrationWarning>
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

        {/* Якір навмисно тут, усередині: коли посилання веде на щось сховане в <details>,
            браузер сам розгортає блок. Якби id стояв зовні, він лише прокрутив би сторінку.
            role="list": без маркерів Safari перестає вважати <ul> списком для скрінрідера. */}
        <ul id="stickers" role="list" className={styles.packs}>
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
      <OpenDetailsByLink targetId="stickers" />
    </HomeSection>
  );
}
