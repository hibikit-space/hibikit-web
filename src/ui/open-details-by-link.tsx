"use client";

import { useEffect } from "react";

// Розгортає <details>, коли посилання веде на елемент усередині нього.
// Сучасні браузери роблять це самі, але Safari — лише з iOS 26.2, а Firefox — зі 139.
// На старіших без цього кнопка «Стікерпаки» нічого б не робила.
//
// "use client" угорі: цей файл, на відміну від решти, виконується в браузері.
// Компонент нічого не малює, лише слухає події.
export function OpenDetailsByLink({ targetId }: { targetId: string }) {
  // useEffect — як DisposableEffect у Compose: код запускається, коли компонент з'явився
  // на сторінці, а повернена функція — це onDispose.
  useEffect(() => {
    const hash = `#${targetId}`;

    // Повертає true, якщо блок був закритий і ми його відкрили.
    const openDetails = (): boolean => {
      const details = document.getElementById(targetId)?.closest("details");
      if (!details || details.open) return false;
      details.open = true;
      return true;
    };

    // Натиснули посилання. Розгортаємо ще до переходу, а прокрутить уже сам браузер.
    // Окремо від hashchange: якщо в адресі вже #stickers, повторний клік її не змінює.
    const onClick = (event: MouseEvent) => {
      if (event.target instanceof Element && event.target.closest(`a[href="${hash}"]`)) {
        openDetails();
      }
    };

    // Сайт відкрили одразу з #stickers або повернулися кнопкою «Назад».
    const openFromAddress = () => {
      if (window.location.hash === hash && openDetails()) {
        document.getElementById(targetId)?.scrollIntoView();
      }
    };

    openFromAddress();
    document.addEventListener("click", onClick);
    window.addEventListener("hashchange", openFromAddress);
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("hashchange", openFromAddress);
    };
  }, [targetId]);

  return null;
}
