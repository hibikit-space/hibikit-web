import Image from "next/image";

import { LINKS } from "@/data/links";

import styles from "./home-donate.module.css";
import { HomeSection } from "./home-section";

// Тексти карток — дослівно з Notion. Не переформульовуємо.
export function HomeDonate() {
  return (
    <HomeSection id="donate" className={styles.donate}>
      <h2>Задонатити</h2>
      <div className={styles.cards}>
        <a href={LINKS.comeBackAlive} className={`${styles.card} ${styles.main}`}>
          {/* Логотип не перефарбовуємо й не обрізаємо: ліцензія й повага до чужого знака. */}
          <span className={styles.art}>
            <Image src="/home/donate/come-back-alive.svg" alt="" width={1106} height={553} />
          </span>
          <div className={styles.text}>
            <h3>Благодійний фонд &quot;Повернись живим&quot; - допомога ЗСУ</h3>
            <p className={styles.call}>В першу чергу ми закликаємо донатити на ЗСУ!</p>
            <p>
              Український благодійний фонд - компетентна допомога армії з 2014 року. Реквізити
              рахунків для допомоги з-за кордону та в Україні ⟶ на сайті. Підтримай ЗСУ та
              волонтерів!
            </p>
            <span className={styles.site}>savelife.in.ua</span>
          </div>
        </a>

        <a href={LINKS.donatello} className={styles.card}>
          <span className={`${styles.art} ${styles.teamArt}`}>
            <Image src="/home/donate/hibikit.webp" alt="" width={360} height={360} />
          </span>
          <div className={styles.text}>
            <h3>Щомісячна підтримка</h3>
            <p>
              Hibikit - переспіви українською мовою на пісні з аніме, мюзиклів, ігор, також k-pop та
              інші цікавинки.
            </p>
            <span className={styles.site}>donatello.to</span>
          </div>
        </a>

        <a href={LINKS.monobank} className={styles.card}>
          <span className={styles.art}>
            <Image src="/home/donate/monobank.webp" alt="" width={400} height={210} />
          </span>
          <div className={styles.text}>
            <h3>Одноразова підтримка</h3>
            <p>
              Безпечний переказ коштів
              <br />
              Надсилайте безкоштовно та безпечно кошти
            </p>
            <span className={styles.site}>send.monobank.ua</span>
          </div>
        </a>
      </div>
    </HomeSection>
  );
}
