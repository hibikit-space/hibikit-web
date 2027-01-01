import Image from "next/image";

import { LINKS } from "@/data/links";

import { TikTokIcon, XIcon, YouTubeIcon } from "./brand-icons";
import styles from "./home-contacts.module.css";
import { HomeSection } from "./home-section";

// Низ головної: соцмережі, контакти й авторство логотипа фонду.
// Підписи карток — дослівно з Notion.
export function HomeContacts() {
  return (
    <HomeSection className={styles.contacts}>
      <h2>Соціальні мережі</h2>
      <div className={styles.networks}>
        <a href={LINKS.youtube} className={`${styles.network} ${styles.big}`}>
          <span className={`${styles.icon} ${styles.youtubeIcon}`}>
            <YouTubeIcon size={32} />
          </span>
          <span>
            <b>YouTube</b>
            <small>Hibikit</small>
          </span>
        </a>
        <a href={LINKS.tiktok} className={`${styles.network} ${styles.big}`}>
          <span className={styles.icon}>
            <TikTokIcon size={26} />
          </span>
          <span>
            <b>TikTok</b>
            <small>Hibikit&apos;s Creator Profile</small>
          </span>
        </a>
        <a href={LINKS.telegram} className={styles.network}>
          <Image src="/home/social/telegram.webp" alt="" width={48} height={48} className={styles.icon} />
          <span>
            <b>Telegram</b>
            <small>Hibikit || ukr covers || кавери українською</small>
          </span>
        </a>
        <a href={LINKS.twitter} className={styles.network}>
          <span className={styles.icon}>
            <XIcon size={26} />
          </span>
          <span>
            <b>Twitter</b>
            <small>Hibikit 🇺🇦 (@HibikitCovers) on X</small>
          </span>
        </a>
        <a href={LINKS.bluesky} className={styles.network}>
          <Image src="/home/social/bluesky.webp" alt="" width={48} height={48} className={styles.icon} />
          <span>
            <b>BlueSky</b>
            <small>Hibikit 🇺🇦 (@hibikit.bsky.social)</small>
          </span>
        </a>
      </div>

      <h2>Контакти</h2>
      <div className={styles.people}>
        <p>
          Телеграм: <a href="https://t.me/sovenya_olesia">sovenya</a>
        </p>
        <p>
          Пошта: <a href="mailto:hibikit.covers@gmail.com">hibikit.covers@gmail.com</a>
        </p>
      </div>

      {/* Не прибирати: ліцензія CC BY 4.0 вимагає вказати автора логотипа. */}
      <p className={styles.attribution}>
        Логотип «Повернись живим»:{" "}
        <a href="https://commons.wikimedia.org/wiki/File:Logo_of_the_Come_Back_Alive_Foundation.svg">
          Come Back Alive
        </a>
        , <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>
      </p>
    </HomeSection>
  );
}
