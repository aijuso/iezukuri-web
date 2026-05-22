// 家づくりラボ - top page interactions
(function () {
  "use strict";

  /* ---------- Mobile navigation ---------- */
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("primary-nav");

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "メニューを閉じる" : "メニューを開く");
    });

    // close on link tap (mobile)
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a") && nav.classList.contains("open")) {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "メニューを開く");
      }
    });
  }

  /* ---------- Examples carousel ---------- */
  const viewport = document.querySelector(".carousel-viewport");
  const row = document.querySelector(".example-row");
  const prevBtn = document.querySelector(".carousel-arrow.prev");
  const nextBtn = document.querySelector(".carousel-arrow.next");
  const dotsWrap = document.querySelector(".carousel-dots");

  if (viewport && row && prevBtn && nextBtn) {
    const cards = Array.from(row.children);

    // how many cards fit in the viewport at the current breakpoint
    function perView() {
      const w = window.innerWidth;
      if (w <= 720) return 1;
      if (w <= 1024) return 2;
      return 4;
    }

    let index = 0;

    function pageCount() {
      return Math.max(1, cards.length - perView() + 1);
    }

    function clamp(i) {
      const max = pageCount() - 1;
      return Math.min(Math.max(i, 0), max);
    }

    function update() {
      index = clamp(index);
      const step = cards[0].getBoundingClientRect().width + parseFloat(getComputedStyle(row).columnGap || 22);
      row.style.transform = "translateX(" + -(step * index) + "px)";
      prevBtn.disabled = index === 0;
      nextBtn.disabled = index >= pageCount() - 1;
      prevBtn.style.opacity = prevBtn.disabled ? ".4" : "1";
      nextBtn.style.opacity = nextBtn.disabled ? ".4" : "1";
      renderDots();
    }

    function renderDots() {
      if (!dotsWrap) return;
      const total = pageCount();
      if (dotsWrap.children.length !== total) {
        dotsWrap.innerHTML = "";
        for (let i = 0; i < total; i++) {
          const b = document.createElement("button");
          b.type = "button";
          b.setAttribute("role", "tab");
          b.setAttribute("aria-label", (i + 1) + "番目のスライドへ");
          b.addEventListener("click", function () { index = i; update(); });
          dotsWrap.appendChild(b);
        }
      }
      Array.from(dotsWrap.children).forEach(function (d, i) {
        d.setAttribute("aria-selected", String(i === index));
      });
    }

    prevBtn.addEventListener("click", function () { index--; update(); });
    nextBtn.addEventListener("click", function () { index++; update(); });

    // touch / drag swipe
    let startX = 0, dragging = false;
    viewport.addEventListener("touchstart", function (e) { startX = e.touches[0].clientX; dragging = true; }, { passive: true });
    viewport.addEventListener("touchend", function (e) {
      if (!dragging) return;
      dragging = false;
      const dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 40) { index += dx < 0 ? 1 : -1; update(); }
    }, { passive: true });

    let resizeTimer;
    window.addEventListener("resize", function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(update, 150);
    });

    update();
  }
})();
