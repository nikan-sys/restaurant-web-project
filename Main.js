// Deser Filter

document.querySelectorAll(".dessert-title-item").forEach((title) => {
  title.addEventListener("click", () => {
    // حذف کلاس actived از تمام .item-container های دسر
    document.querySelectorAll(".item-container.dessert").forEach((item) => {
      item.classList.remove("actived");
    });

    // پیدا کردن کلاس مرتبط با .dessert-title-item
    let relatedClass = title.classList[1].replace("item", "ha-items");
    let targetItem = document.querySelector(
      ".item-container.dessert." + relatedClass
    );

    // اضافه کردن کلاس actived به المان مرتبط
    if (targetItem) {
      targetItem.classList.add("actived");
    }
  });
});

// Food Filter

document.querySelectorAll(".title-item").forEach((title) => {
  title.addEventListener("click", () => {
    // حذف کلاس active از تمام .item-container ها
    document.querySelectorAll(".item-container").forEach((item) => {
      item.classList.remove("active");
    });

    // پیدا کردن کلاس مرتبط با .title-item
    let relatedClass = title.classList[1].replace("-title", "s");
    let targetItem = document.querySelector(".item-container." + relatedClass);

    // اضافه کردن کلاس active به المان مرتبط
    if (targetItem) {
      targetItem.classList.add("active");
    }
  });
});

// Dare Zaefa

document.querySelectorAll(".title-item").forEach((title) => {
  title.addEventListener("click", () => {
    // حذف کلاس active-title از همه .title-item ها
    document.querySelectorAll(".title-item").forEach((item) => {
      item.classList.remove("active-title");
    });

    // اضافه کردن کلاس active-title به آیتم کلیک شده
    title.classList.add("active-title");
  });
});

// Hiro Section

document.addEventListener("DOMContentLoaded", function () {
  const bestItems = document.querySelectorAll(".best-item");
  const foodItems = document.querySelectorAll(".food-item");
  let currentIndex = 0;

  bestItems.forEach((item, index) => {
    item.addEventListener("click", function () {
      if (index === currentIndex) return; // جلوگیری از کلیک روی آیتم فعال

      // حذف کلاس active از آیتم قبلی و اضافه کردن آن به آیتم جدید
      bestItems[currentIndex].classList.remove("active");
      this.classList.add("active");

      // خارج کردن عکس فعلی با rotate
      if (foodItems[currentIndex]) {
        foodItems[currentIndex].style.transform = "rotate(-80deg)";
      }

      // آوردن عکس جدید به صفحه با rotate(0deg)
      if (foodItems[index]) {
        foodItems[index].style.transform = "rotate(0deg)";
      }

      // به‌روزرسانی اندیس عکس فعال
      currentIndex = index;
    });
  });
});

// Header

document.querySelector(".menu-icon").addEventListener("click", function () {
  const elements = document.querySelectorAll(
    ".up-line, .center-line, .down-line, .menu-container, .menu-icon"
  );
  elements.forEach((element) => {
    element.classList.toggle("open");
  });

  const menuItems = document.querySelectorAll(
    ".menu-item-27854, .menu-item-27862, .menu-item-20638, .menu-item-20639, .menu-item-20640, .menu-item-20645, .menu-item-20644, .menu-item-20931, .menu-item-27764"
  );

  if (!isClassAdded) {
    menuItems.forEach((item) => item.classList.add("up-margin"));
    isClassAdded = true;
  } else {
    closeMenu(); // بستن منو و حذف up-margin
  }
});

document
  .querySelectorAll(
    ".menu-item-20638 a, .menu-item-20639 a, .menu-item-20640 a, .menu-item-27854 a"
  )
  .forEach((item) => {
    item.addEventListener("click", function (event) {
      event.preventDefault();

      const targetId = this.getAttribute("href").split("#")[1];
      const isHome = this.closest(".menu-item-27854");

      // بررسی اگر در صفحه اصلی هستیم
      if (window.location.pathname === "/") {
        if (isHome) {
          smoothScroll(document.body, 1000); // اسکرول به بالا در صفحه اصلی
        } else if (targetId) {
          setTimeout(() => {
            smoothScroll(document.getElementById(targetId), 1000);
          }, 500);
        }
      } else {
        // هدایت به صفحه اصلی
        window.location.href = "https://picmend.com/";
      }

      closeMenu();
    });
  });

window.onload = function () {
  const scrollToId = sessionStorage.getItem("scrollTo");
  if (scrollToId) {
    const targetElement = document.getElementById(scrollToId);
    if (targetElement) {
      setTimeout(() => {
        smoothScroll(targetElement, 1000);
      }, 1);
    }
    sessionStorage.removeItem("scrollTo");
  }
};

function smoothScroll(target, duration) {
  const startPosition = window.scrollY;
  const targetPosition =
    target === document.body
      ? 0
      : target.getBoundingClientRect().top + window.scrollY - 70;
  const startTime = performance.now();

  function scrollAnimation(currentTime) {
    const elapsedTime = currentTime - startTime;
    const progress = Math.min(elapsedTime / duration, 1);
    const easeInOutQuad =
      progress < 0.5
        ? 2 * progress * progress
        : 1 - Math.pow(-2 * progress + 2, 2) / 2;

    window.scrollTo(
      0,
      startPosition + (targetPosition - startPosition) * easeInOutQuad
    );

    if (elapsedTime < duration) {
      requestAnimationFrame(scrollAnimation);
    }
  }

  requestAnimationFrame(scrollAnimation);
}

function closeMenu() {
  document.querySelector(".menu-container").classList.remove("open");
  document.querySelector(".up-line").classList.remove("open");
  document.querySelector(".center-line").classList.remove("open");
  document.querySelector(".down-line").classList.remove("open");

  // حذف کردن up-margin از آیتم‌های منو
  document
    .querySelectorAll(
      ".menu-item-27854, .menu-item-27862, .menu-item-20638, .menu-item-20639, .menu-item-20640, .menu-item-20645, .menu-item-20644, .menu-item-20931, .menu-item-27764"
    )
    .forEach((item) => item.classList.remove("up-margin"));

  isClassAdded = false; // مقدار متغیر رو هم ریست کنیم
}

document
  .querySelectorAll(
    ".menu-item-20644 a, .menu-item-20645 a, .menu-item-20931 a, .menu-item-27764 a, .menu-item-27862 a"
  )
  .forEach((item) => {
    item.addEventListener("click", function () {
      closeMenu();
    });
  });

let isClassAdded = false;

document
  .querySelector(".menu-container")
  .addEventListener("click", function (event) {
    if (event.target === this) {
      closeMenu();
    }
  });

document
  .querySelector("#menu-site-map")
  .addEventListener("click", function (event) {
    if (event.target === this) {
      closeMenu();
    }
  });
