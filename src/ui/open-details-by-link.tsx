"use client";

import { useEffect } from "react";

// Розгортає <details> у блоці, коли на цей блок веде посилання "#...".
// Прокручує браузер сам, а от розгортати згорнуте при переході до блоку він не вміє.
//
// "use client" угорі: цей файл, на відміну від решти, виконується в браузері.
// Компонент нічого не малює, лише слухає події.
export function OpenDetailsByLink({ sectionId }: { sectionId: string }) {
  // useEffect — як DisposableEffect у Compose: код запускається, коли компонент з'явився
  // на сторінці, а повернена функція — це onDispose.
  useEffect(() => {
    const hash = `#${sectionId}`;

    const openDetails = () => {
      const details = document.getElementById(sectionId)?.querySelector("details");
      if (details) details.open = true;
    };

    // Натиснули посилання. Розгортаємо ще до прокрутки, щоб браузер знав кінцеву висоту сторінки.
    // Окремо від hashchange: якщо в адресі вже #stickers, повторний клік її не змінює.
    const onClick = (event: MouseEvent) => {
      if (event.target instanceof Element && event.target.closest(`a[href="${hash}"]`)) {
        openDetails();
      }
    };

    // Сайт відкрили одразу з #stickers або повернулися кнопкою «Назад».
    const openFromAddress = () => {
      if (window.location.hash === hash) openDetails();
    };

    openFromAddress();
    document.addEventListener("click", onClick);
    window.addEventListener("hashchange", openFromAddress);
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("hashchange", openFromAddress);
    };
  }, [sectionId]);

  return null;
}
