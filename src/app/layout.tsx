import type { Metadata } from "next";

import { accentFont, textFont } from "@/ui/fonts";

import "./globals.css";

export const metadata: Metadata = {
  // template: сторінки задають лише свою частину ("Enamel — Black Butler OP"),
  // а " | HibikiT" дописується сам. default — для сторінок без власного заголовка.
  title: { template: "%s | HibikiT", default: "HibikiT" },
  description: "Кавер-команда HibikiT",
  // TODO(до публічного запуску): прибрати, коли команда погодиться на сайт і буде домен.
  // Поки сайт не має потрапляти в пошуковики.
  robots: { index: false, follow: false },
};

// Обгортка для всіх сторінок сайту (як спільна тема/Activity в Android).
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // Класи шрифтів оголошують CSS-змінні --font-onest і --font-tektur для всього сайту.
    // data-scroll-behavior просить Next не робити плавної прокрутки при переході на іншу сторінку:
    // там вона має відкриватися одразу згори.
    <html
      lang="uk"
      className={`${textFont.variable} ${accentFont.variable}`}
      data-scroll-behavior="smooth"
    >
      <body>{children}</body>
    </html>
  );
}
