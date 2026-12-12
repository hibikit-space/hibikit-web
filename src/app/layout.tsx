import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HibikiT",
  description: "Кавер-команда HibikiT",
};

// Обгортка для всіх сторінок сайту (як спільна тема/Activity в Android).
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="uk">
      <body>{children}</body>
    </html>
  );
}
