import type { Metadata } from "next";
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
    <html lang="uk">
      <body>{children}</body>
    </html>
  );
}
