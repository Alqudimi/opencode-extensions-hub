/* ============================================================================
   theme.js — إدارة الوضع الداكن/الفاتح (مشترك بين كل الصفحات)
   ----------------------------------------------------------------------------
   الأولوية: التفضيل المحفوظ في المتصفح ← تفضيل النظام ← الداكن افتراضيًا.
   أي زر يحمل الصفة data-theme-toggle يبدّل الوضع فورًا.
   ========================================================================== */

window.OC_THEME = (function () {
  "use strict";

  var STORAGE_KEY = "oc-theme-v1";

  function savedTheme() {
    try {
      var v = window.localStorage.getItem(STORAGE_KEY);
      if (v === "dark" || v === "light") return v;
    } catch (e) {
      /* التخزين قد يكون معطلًا في بعض المتصفحات: نتجاهل بهدوء */
    }
    return null;
  }

  function systemTheme() {
    if (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches) {
      return "light";
    }
    return "dark";
  }

  function current() {
    return savedTheme() || systemTheme();
  }

  /* تطبيق الوضع على المستند وتحديث كل أزرار التبديل */
  function apply(theme, persist) {
    document.documentElement.setAttribute("data-theme", theme);
    if (persist) {
      try {
        window.localStorage.setItem(STORAGE_KEY, theme);
      } catch (e) {
        /* تجاهل بهدوء */
      }
    }
    /* حدّث كل أزرار التبديل في الصفحة */
    var buttons = document.querySelectorAll("[data-theme-toggle]");
    for (var i = 0; i < buttons.length; i++) {
      var btn = buttons[i];
      if (theme === "dark") {
        btn.setAttribute("aria-label", "التبديل إلى الوضع الفاتح");
        btn.setAttribute("title", "التبديل إلى الوضع الفاتح");
        btn.innerHTML = '<span class="icon">' + ocIcon("sun") + "</span>";
      } else {
        btn.setAttribute("aria-label", "التبديل إلى الوضع الداكن");
        btn.setAttribute("title", "التبديل إلى الوضع الداكن");
        btn.innerHTML = '<span class="icon">' + ocIcon("moon") + "</span>";
      }
    }
  }

  function toggle() {
    var next = current() === "dark" ? "light" : "dark";
    apply(next, true);
  }

  function init() {
    apply(current(), false);
    /* تفويض النقر: يلتقط كل أزرار التبديل الحالية والمستقبلية */
    document.addEventListener("click", function (e) {
      var target = e.target;
      while (target && target !== document.body) {
        if (target.hasAttribute && target.hasAttribute("data-theme-toggle")) {
          e.preventDefault();
          toggle();
          return;
        }
        target = target.parentNode;
      }
    });
  }

  /* التهيئة عند جاهزية الصفحة (تعمل مع تحميل عادي وآجل) */
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  return { init: init, toggle: toggle, current: current };
})();
