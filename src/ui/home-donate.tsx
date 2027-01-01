import Image from "next/image";

import type { DonationOption } from "@/domain/donation-option";

import styles from "./home-donate.module.css";
import { HomeSection } from "./home-section";

export function HomeDonate({ options }: { options: readonly DonationOption[] }) {
  return (
    <HomeSection id="donate" className={styles.donate}>
      <h2>Задонатити</h2>
      <div className={styles.cards}>
        {options.map((option, index) => (
          <DonateCard key={option.url} option={option} isMain={index === 0} />
        ))}
      </div>
    </HomeSection>
  );
}

// Без export: картка потрібна лише тут (як private-композабл).
function DonateCard({ option, isMain }: { option: DonationOption; isMain: boolean }) {
  const { url, title, lead, text, image } = option;
  return (
    <a href={url} className={`${styles.card} ${isMain ? styles.main : ""}`}>
      <span className={`${styles.art} ${image.onDark ? styles.artOnDark : ""}`}>
        <Image src={image.src} alt="" width={image.width} height={image.height} />
      </span>
      <div className={styles.text}>
        <h3>{title}</h3>
        {lead !== undefined && <p className={styles.lead}>{lead}</p>}
        <p>{text}</p>
        {/* Домен беремо з самої адреси: напис не може розійтися з тим, куди веде картка. */}
        <span className={styles.site}>{new URL(url).hostname}</span>
      </div>
    </a>
  );
}
