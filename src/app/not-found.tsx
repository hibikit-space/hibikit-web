import Link from "next/link";

import styles from "./page.module.css";

// Сторінка для неіснуючих адрес. Статична збірка перетворює її на 404.html,
// який хостинг віддає для будь-якої невідомої адреси.
// TODO: задизайнити з котиками чи маскотами.
export default function NotFound() {
  return (
    <main className={styles.page}>
      <h1>Такої сторінки немає</h1>
      <p>
        <Link href="/">На головну</Link>
      </p>
    </main>
  );
}
