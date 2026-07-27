// =========================
// МЕНЮ
// =========================

const menuBtn = document.querySelector(".menu-btn");
const sideMenu = document.querySelector(".side-menu");

if (menuBtn && sideMenu) {
  // Открыть / закрыть меню
  menuBtn.addEventListener("click", function (e) {
    e.preventDefault();
    e.stopPropagation();

    sideMenu.classList.toggle("active");
  });

  // Закрыть при клике вне меню
  document.addEventListener("click", function (e) {
    if (
      sideMenu.classList.contains("active") &&
      !sideMenu.contains(e.target) &&
      !menuBtn.contains(e.target)
    ) {
      sideMenu.classList.remove("active");
    }
  });

  // Закрыть, если курсор ушёл далеко вправо
  document.addEventListener("mousemove", function (e) {
    if (!sideMenu.classList.contains("active")) return;

    const rect = sideMenu.getBoundingClientRect();

    if (e.clientX > rect.right + 150) {
      sideMenu.classList.remove("active");
    }
  });
}

// =========================
// КАРТОЧКИ
// =========================

const row = document.getElementById("cardsRow");
const cardsWindow = document.querySelector(".carousel-wrapper");
const btnLeft = document.getElementById("btnLeft");
const btnRight = document.getElementById("btnRight");

if (row && cardsWindow && btnLeft && btnRight) {
  // ИСПРАВЛЕНИЕ: убираем .parentElement, делаем wrapper равным самой карусели
  const wrapper = cardsWindow;

  const scrollSpeed = 5;
  let scrollInterval;

  function checkScroll() {
    if (row.scrollWidth > row.clientWidth) {
      wrapper.classList.add("has-scroll");
    } else {
      wrapper.classList.remove("has-scroll");
    }
  }

  // ... весь остальной ваш код со scrollInterval и mouseenter ниже остается точно таким же ...

  btnLeft.addEventListener("mouseenter", function () {
    scrollInterval = setInterval(function () {
      row.scrollLeft -= scrollSpeed;
    }, 10);
  });

  btnRight.addEventListener("mouseenter", function () {
    scrollInterval = setInterval(function () {
      row.scrollLeft += scrollSpeed;
    }, 10);
  });

  function stopScroll() {
    clearInterval(scrollInterval);
  }

  btnLeft.addEventListener("mouseleave", stopScroll);
  btnRight.addEventListener("mouseleave", stopScroll);

  window.addEventListener("resize", checkScroll);
  window.addEventListener("load", checkScroll);
}

// ==========================================
// ЗДЕСЬ ОСТАЕТСЯ ВАШ СТАРЫЙ ДЛИННЫЙ КОД
// (Ничего тут не трогайте и не удаляйте!)
// ==========================================

console.log("Ваш старый код работает...");
// ... какие-то ваши функции для карточек или мебели ...

// ==========================================
// А СЮДА (В КОНЕЦ ФАЙЛА) МЫ ДОПИСЫВАЕМ ПЕРЕХОД:
// ==========================================

// Код для плавного перехода "Архитектурный подъем"

// =========================
// ПЛАВНЫЙ ПЕРЕХОД МЕЖДУ СТРАНИЦАМИ
// =========================

document.addEventListener("DOMContentLoaded", () => {
  const page = document.getElementById("page-content");

  // Плавное появление страницы
  if (page) {
    page.classList.remove("is-entering");
  }

  document.querySelectorAll("a[href]").forEach((link) => {
    link.addEventListener("click", function (e) {
      const href = this.getAttribute("href");
      console.log("Клик по ссылке:", targetUrl);
      if (
        !href ||
        href.startsWith("#") ||
        href.startsWith("mailto:") ||
        href.startsWith("tel:")
      ) {
        return;
      }

      e.preventDefault();

      if (page) {
        page.classList.add("is-leaving");

        setTimeout(() => {
          window.location.href = href;
        }, 650);
      } else {
        window.location.href = href;
      }
    });
  });
});
