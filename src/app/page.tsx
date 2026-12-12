import styles from "./page.module.css";

// Тимчасова головна сторінка: просто перевіряємо, що сайт живий.
export default function Home() {
  return (
    <main className={styles.page}>
      <h1 className={styles.title}>Привіт, HibikiT!</h1>
    </main>
  );
}
