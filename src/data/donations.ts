import type { DonationOption } from "@/domain/donation-option";

// Порядок тут — порядок на сторінці. Перша картка найбільша: це завжди допомога ЗСУ.
export const DONATION_OPTIONS: readonly DonationOption[] = [
  {
    url: "https://savelife.in.ua/",
    title: 'Благодійний фонд "Повернись живим" - допомога ЗСУ',
    lead: "В першу чергу ми закликаємо донатити на ЗСУ!",
    text: "Український благодійний фонд - компетентна допомога армії з 2014 року. Реквізити рахунків для допомоги з-за кордону та в Україні ⟶ на сайті. Підтримай ЗСУ та волонтерів!",
    // Логотип не перефарбовуємо й не обрізаємо. Ліцензія CC BY 4.0, авторство — внизу головної.
    image: { src: "/home/donate/come-back-alive.svg", width: 1106, height: 553 },
  },
  {
    url: "https://donatello.to/Hibikit",
    title: "Щомісячна підтримка",
    text: "Hibikit - переспіви українською мовою на пісні з аніме, мюзиклів, ігор, також k-pop та інші цікавинки.",
    image: { src: "/home/donate/hibikit.webp", width: 360, height: 360, onDark: true },
  },
  {
    url: "https://send.monobank.ua/jar/7okKehEvVk",
    title: "Одноразова підтримка",
    text: "Безпечний переказ коштів\nНадсилайте безкоштовно та безпечно кошти",
    // Стандартна картинка monobank для посилань на банки.
    image: { src: "/home/donate/monobank.webp", width: 400, height: 210 },
  },
];
