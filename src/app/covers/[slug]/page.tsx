import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { getAllCovers, getCoverBySlug, getMember } from "@/data/repository";
import type { Cover } from "@/domain/cover";
import { groupCreditsByRole } from "@/ui/credits";
import { formatDate } from "@/ui/format-date";
import { CATEGORY_LABELS, ROLE_LABELS } from "@/ui/labels";

import styles from "./page.module.css";

// Сторінка каверу: /covers/<slug>. Папка [slug] — динамічний сегмент адреси.
// Це серверний компонент: він виконується під час збірки, а в браузер потрапляє готовий HTML.

export async function generateStaticParams() {
  const covers = await getAllCovers();
  return covers.map((cover) => ({ slug: cover.slug }));
}

// Адреси, яких немає в списку вище, — одразу 404. Без цього Next.js намагався б
// рендерити їх на сервері під час запиту, а сервера в статичного сайту немає.
export const dynamicParams = false;

// Вміст <head>: заголовок вкладки браузера.
// Картку-превʼю для Telegram (og:image) додамо разом з хостингом: їй потрібна повна адреса сайту.
export async function generateMetadata(props: PageProps<"/covers/[slug]">): Promise<Metadata> {
  const cover = await getCoverBySlug((await props.params).slug);
  return cover === undefined ? {} : { title: coverHeading(cover) };
}

export default async function CoverPage(props: PageProps<"/covers/[slug]">) {
  // params у Next.js 16 — Promise, тому await.
  const { slug } = await props.params;
  const cover = await getCoverBySlug(slug);
  // notFound() перериває рендер і показує not-found.tsx (як throw, після нього код не йде).
  if (cover === undefined) notFound();

  // Ролі в потрібному порядку, а замість id — справжні учасники.
  const roles = await Promise.all(
    groupCreditsByRole(cover.credits).map(async (group) => ({
      role: group.role,
      members: await Promise.all(group.memberIds.map(getMember)),
    })),
  );

  return (
    <main className={styles.page}>
      <Image
        src={cover.catImagePath}
        alt={`Котик каверу «${cover.title}»`}
        width={200}
        height={200}
        // Котик — перше, що видно: вантажимо одразу, а не ліниво.
        loading="eager"
      />

      <h1>{coverHeading(cover)}</h1>

      {/* youtube-nocookie: YouTube не ставить рекламних cookies, поки відвідувач не натисне «відтворити». */}
      <iframe
        className={styles.video}
        src={`https://www.youtube-nocookie.com/embed/${cover.youtubeId}`}
        title={`Відео: ${coverHeading(cover)}`}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        loading="lazy"
      />

      <dl className={styles.facts}>
        <dt>Опубліковано</dt>
        <dd>
          <time dateTime={cover.publishedAt}>{formatDate(cover.publishedAt)}</time>
        </dd>

        <dt>Категорії</dt>
        <dd>{cover.categories.map((category) => CATEGORY_LABELS[category]).join(", ")}</dd>

        {/* Блок показуємо, лише якщо оригінал є: `умова && <JSX>` — як `if` прямо в розмітці. */}
        {cover.originalUrl !== undefined && (
          <>
            <dt>Оригінал</dt>
            <dd>
              <a href={cover.originalUrl} target="_blank" rel="noopener noreferrer">
                {cover.originalUrl}
              </a>
            </dd>
          </>
        )}
      </dl>

      <h2>Учасники</h2>
      <dl className={styles.credits}>
        {/* map над списком — як items() у LazyColumn; key допомагає React відрізняти рядки. */}
        {roles.map(({ role, members }) => (
          <div key={role} className={styles.creditRow}>
            <dt>{ROLE_LABELS[role]}</dt>
            <dd>
              {members.map((member, index) => (
                <span key={member.id}>
                  {index > 0 && ", "}
                  {/* prefetch={false}: сторінок учасників ще немає, не смикаємо їх наперед. */}
                  <Link href={`/members/${member.slug}`} prefetch={false}>
                    {member.name}
                  </Link>
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </main>
  );
}

// «Назва — Джерело»: заголовок сторінки й вкладки браузера.
function coverHeading(cover: Cover): string {
  return `${cover.title} — ${cover.source}`;
}
