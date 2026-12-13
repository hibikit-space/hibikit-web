import Link from "next/link";

import { getAllCovers } from "@/data/repository";

import styles from "./page.module.css";

// Тимчасова головна сторінка: привітання і посилання на кавери, щоб не вводити адреси руками.
// Справжню головну зробимо окремою фічею.
export default async function Home() {
  const covers = await getAllCovers();
  return (
    <main className={styles.page}>
      <h1 className={styles.title}>Привіт, HibikiT!</h1>
      <ul>
        {covers.map((cover) => (
          <li key={cover.id}>
            <Link href={`/covers/${cover.slug}`}>
              {cover.title} — {cover.source}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
