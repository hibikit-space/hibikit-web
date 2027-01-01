import { getImageProps } from "next/image";

import { LINKS } from "@/data/links";

import { TikTokIcon, YouTubeIcon } from "./brand-icons";
import styles from "./home-intro.module.css";

// Верх головної: банер, канали, текст про команду й корисні посилання.
export function HomeIntro() {
  return (
    <>
      <Banner />
      <div className={styles.intro}>
        <nav className={styles.channels} aria-label="Наші канали">
          <a href={LINKS.youtube} className={`${styles.channel} ${styles.youtube}`}>
            <YouTubeIcon size={36} />
            YouTube
          </a>
          <a href={LINKS.tiktok} className={styles.channel}>
            <TikTokIcon size={24} />
            TikTok
          </a>
        </nav>

        {/* Текст команди, дослівно. Не переформульовуємо. */}
        <div className={styles.about}>
          <p>
            Hibikit - це команда творців україномовного контенту.
            <br />У нас ви знайдете переспіви українською мовою на пісні з аніме, мюзиклів, ігор,
            також <span className={styles.noWrap}>k-pop</span> та інші цікавинки, що прийдуться до
            смаку команді та її слухачам.
          </p>
          <p>
            Відповіді на ваші запитання можна знайти у нашому{" "}
            <a href={LINKS.faq} className={styles.textLink}>
              FAQ
            </a>
          </p>
        </div>

        <nav className={styles.links} aria-label="Посилання">
          <a href={LINKS.faq}>FAQ</a>
          <a href={LINKS.linktree}>Linktree</a>
          {/* "#..." — якір: прокручує до блоку з таким id на цій же сторінці. */}
          <a href="#donate">Задонатити</a>
          <a href="#stickers">Стікерпаки</a>
        </nav>
      </div>
    </>
  );
}

// Два файли: на телефоні повний банер став би вузькою смужкою, тому там обрізана версія.
// <picture> сам обирає потрібний і завантажує лише його (як ресурси drawable-sw600dp).
function Banner() {
  const { props: desktop } = getImageProps({
    src: "/home/banner.webp",
    alt: "",
    width: 2048,
    height: 434,
  });
  const { props: mobile } = getImageProps({
    src: "/home/banner-mobile.webp",
    alt: "Hibikit: аніме, j-pop, k-pop, інше",
    width: 1130,
    height: 434,
    // Банер видно найпершим, тож вантажимо його одразу й поза чергою.
    loading: "eager",
    fetchPriority: "high",
  });
  return (
    // Назва команди намальована на банері, тож він і є головним заголовком сторінки.
    <h1>
      <picture>
        <source
          media="(min-width: 760px)"
          srcSet={desktop.src}
          width={desktop.width}
          height={desktop.height}
        />
        {/* alt уже всередині mobile, лінтер цього не бачить. */}
        {/* style={undefined} прибирає прозорий колір, який додає Next: якщо банер
            не завантажиться, на його місці буде видно alt, тобто назву команди. */}
        {/* eslint-disable-next-line jsx-a11y/alt-text */}
        <img {...mobile} style={undefined} className={styles.bannerImage} />
      </picture>
    </h1>
  );
}
