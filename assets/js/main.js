(() => {
  const toggle = document.querySelector("#language-toggle");
  const translatable = document.querySelectorAll("[data-en][data-zh]");

  function setLanguage(language) {
    const isChinese = language === "zh";
    document.documentElement.lang = isChinese ? "zh-CN" : "en";

    translatable.forEach((element) => {
      element.textContent = isChinese ? element.dataset.zh : element.dataset.en;
    });

    if (toggle) {
      toggle.textContent = isChinese ? "English" : "中文";
      toggle.setAttribute("aria-pressed", String(isChinese));
      toggle.setAttribute("aria-label", isChinese ? "Switch to English" : "切换为中文");
    }

    window.localStorage.setItem("zyc-language", language);
  }

  const savedLanguage = window.localStorage.getItem("zyc-language");
  setLanguage(savedLanguage === "zh" ? "zh" : "en");

  toggle?.addEventListener("click", () => {
    setLanguage(document.documentElement.lang === "zh-CN" ? "en" : "zh");
  });

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!prefersReducedMotion) {
    document.querySelectorAll("[data-media-carousel]").forEach((carousel) => {
      const slides = Array.from(carousel.querySelectorAll(".carousel-item"));
      const dots = Array.from(carousel.querySelectorAll(".carousel-dots i"));
      let activeIndex = 0;

      const showSlide = (nextIndex) => {
        slides.forEach((slide, index) => {
          const isActive = index === nextIndex;
          slide.classList.toggle("is-active", isActive);
          dots[index]?.classList.toggle("is-active", isActive);

          if (slide instanceof HTMLVideoElement) {
            if (isActive) {
              slide.currentTime = 0;
              slide.play().catch(() => {});
            } else {
              slide.pause();
            }
          }
        });
      };

      window.setInterval(() => {
        activeIndex = (activeIndex + 1) % slides.length;
        showSlide(activeIndex);
      }, 5000);
    });
  }
})();
