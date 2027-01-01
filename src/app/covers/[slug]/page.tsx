import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

import { getAllCovers, getCoverBySlug, getMember } from "@/data/repository";
import type { Cover } from "@/domain/cover";
import { buildCreditSections, formatRoles } from "@/ui/credits";
import { formatDate } from "@/ui/format-date";
import { CATEGORY_LABELS, ROLE_GROUP_LABELS } from "@/ui/labels";
import { MemberLink } from "@/ui/member-link";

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

  // Секції за групами ролей зі склеєними соло-ролями, а замість id — справжні учасники.
  const sections = await Promise.all(
    buildCreditSections(cover.credits).map(async (section) => ({
      group: section.group,
      lines: await Promise.all(
        section.lines.map(async (line) => ({
          roles: line.roles,
          members: await Promise.all(line.memberIds.map(getMember)),
        })),
      ),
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
        // rel=0: після відео YouTube пропонує лише відео з нашого каналу (зовсім вимкнути не можна).
        src={`https://www.youtube-nocookie.com/embed/${cover.youtubeId}?rel=0`}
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
      {/* map над списком — як items() у LazyColumn; key допомагає React відрізняти рядки. */}
      {sections.map(({ group, lines }) => (
        <section key={group} className={styles.creditSection}>
          <h3>{ROLE_GROUP_LABELS[group]}</h3>
          <dl className={styles.credits}>
            {lines.map(({ roles, members }) => (
              <div key={roles.join()} className={styles.creditRow}>
                <dt>{formatRoles(roles)}</dt>
                <dd>
                  {members.map((member, index) => (
                    <span key={member.id}>
                      {index > 0 && ", "}
                      <MemberLink member={member} />
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </main>
  );
}

// «Назва — Джерело»: заголовок сторінки й вкладки браузера.
function coverHeading(cover: Cover): string {
  return `${cover.title} — ${cover.source}`;
}
