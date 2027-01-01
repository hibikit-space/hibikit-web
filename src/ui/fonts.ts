import { Onest, Tektur } from "next/font/google";

// next/font завантажує шрифти з Google один раз, під час збірки, і кладе їх поруч із сайтом.
// Браузер відвідувача до Google не звертається: швидше й приватніше.
//
// variable — назва CSS-змінної, через яку стилі дістаються до шрифту (див. globals.css).
// subsets — набори літер. "cyrillic" містить і українські ґ, є, і, ї.

// Звичайний текст.
export const textFont = Onest({
  subsets: ["cyrillic", "latin"],
  variable: "--font-onest",
});

// Акцентний шрифт: заголовки й великі кнопки.
export const accentFont = Tektur({
  subsets: ["cyrillic", "latin"],
  variable: "--font-tektur",
});
