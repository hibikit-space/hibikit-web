import type { ReactNode } from "react";

import styles from "./home-section.module.css";

type Props = {
  // Якір: посилання "#donate" прокручує сюди.
  id?: string;
  // Додаткові стилі блоку, наприклад інше тло.
  className?: string;
  // children — усе, що написано між <HomeSection> і </HomeSection>, як content-лямбда в Compose.
  children: ReactNode;
};

export function HomeSection({ id, className = "", children }: Props) {
  return (
    <section id={id} className={`${styles.section} ${className}`}>
      <div className={styles.content}>{children}</div>
    </section>
  );
}
