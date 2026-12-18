/* ============================================================================
   detail.js — منطق صفحة التفاصيل (detail.html)
   ----------------------------------------------------------------------------
   تقرأ معرّف الإضافة من عنوان الصفحة (detail.html#معرّف-الإضافة)
   ثم تعرض كامل بياناتها: نظرة عامة، المزايا، الاستخدام، التثبيت، والمصدر.
   الصفحة نفسها قالب واحد لكل الإضافات: إضافة بيانات جديدة = ظهور صفحة جديدة.
   ========================================================================== */

(function () {
  "use strict";

  var DATA = window.OC_DATA || [];
  var CATEGORIES = window.OC_CATEGORIES || [];

  /* ----------------------------- أدوات مساعدة ----------------------------- */
  function escapeHtml(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function categoryById(id) {
    for (var i = 0; i < CATEGORIES.length; i++) {
      if (CATEGORIES[i].id === id) return CATEGORIES[i];
    }
    return null;
  }

  function currentId() {
    return decodeURIComponent((location.hash || "").replace(/^#/, ""));
  }

  function findById(id) {
    for (var i = 0; i < DATA.length; i++) {
      if (DATA[i].id === id) return DATA[i];
    }
    return null;
  }

  /* نسخ نص إلى الحافظة مع بديل يعمل من file:// */
  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    /* البديل الكلاسيكي: عنصر مؤقت + execCommand */
    return new Promise(function (resolve, reject) {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy") ? resolve() : reject();
      } catch (e) {
        reject(e);
      } finally {
        document.body.removeChild(ta);
      }
    });
  }

  /* ------------------------------- الأجزاء ------------------------------- */
  function badgeHtml(ext) {
    var out = "";
    if (ext.official) out += '<span class="badge badge-official">إضافة رسمية</span>';
    if (ext.featured) out += '<span class="badge badge-featured"><span class="icon">' + ocIcon("star") + "</span>مميزة</span>";
    var cat = categoryById(ext.category);
    if (cat) {
      out +=
        '<span class="badge badge-cat"><span class="icon">' + ocIcon(cat.icon) + "</span>" + escapeHtml(cat.name) + "</span>";
    }
    return out;
  }

  function listBlock(items, icon, ordered) {
    if (!items || !items.length) return "";
    var html = ordered ? '<ol class="steps-list">' : '<ul class="feature-list">';
    for (var i = 0; i < items.length; i++) {
      html +=
        "<li>" +
        (ordered ? "" : '<span class="icon">' + ocIcon(icon || "check") + "</span>") +
        "<span>" + escapeHtml(items[i]) + "</span>" +
        "</li>";
    }
    html += ordered ? "</ol>" : "</ul>";
    return html;
  }

  function codeBlock(ext) {
    var inst = ext.install || {};
    if (!inst.code) return "";
    var label = inst.codeType === "json" ? "JSON — opencode.json" : inst.codeType === "lua" ? "Lua" : "Shell";
    var html =
      '<div class="code-panel">' +
      '  <div class="code-head">' +
      '    <span class="code-label" dir="ltr">' + escapeHtml(label) + "</span>" +
      '    <button class="btn btn-ghost btn-sm" data-copy-button type="button">' +
      '      <span class="icon">' + ocIcon("copy") + "</span>نسخ" +
      "    </button>" +
      "  </div>" +
      '  <pre class="code-block" dir="ltr"><code>' + escapeHtml(inst.code) + "</code></pre>" +
      "</div>";
    return html;
  }

  function relatedCards(ext) {
    var rel = [];
    for (var i = 0; i < DATA.length && rel.length < 3; i++) {
      var e = DATA[i];
      if (e.id !== ext.id && e.category === ext.category) rel.push(e);
    }
    if (!rel.length) return "";
    var html = '<section class="detail-section"><h2>إضافات ذات صلة</h2><div class="related-grid">';
    for (var j = 0; j < rel.length; j++) {
      html +=
        '<a class="related-card" href="detail.html#' + encodeURIComponent(rel[j].id) + '" target="_blank" rel="noopener">' +
        '<span class="related-name" dir="ltr">' + escapeHtml(rel[j].name) + "</span>" +
        '<span class="related-tagline">' + escapeHtml(rel[j].tagline) + "</span>" +
        '<span class="related-link">عرض التفاصيل <span class="icon">' + ocIcon("arrow") + "</span></span>" +
        "</a>";
    }
    return html + "</div></section>";
  }

  /* ------------------------------ عرض الإضافة ------------------------------ */
  function render(ext) {
    var cat = categoryById(ext.category);
    var inst = ext.install || {};

    document.title = ext.name + " — دليل إضافات OpenCode v2";

    /* مسار التنقل */
    document.getElementById("breadcrumb").innerHTML =
      '<a href="index.html">الرئيسية</a>' +
      '<span class="crumb-sep">/</span>' +
      '<a href="index.html#cat=' + encodeURIComponent(ext.category) + '">' + escapeHtml(cat ? cat.name : ext.category) + "</a>" +
      '<span class="crumb-sep">/</span>' +
      '<span class="crumb-current" dir="ltr">' + escapeHtml(ext.name) + "</span>";

    /* رأس الصفحة */
    document.getElementById("detail-name").innerHTML =
      '<span dir="ltr">' + escapeHtml(ext.name) + "</span>";
    document.getElementById("detail-badges").innerHTML = badgeHtml(ext);
    document.getElementById("detail-tagline").textContent = ext.tagline;

    /* الأعمدة */
    document.getElementById("detail-main").innerHTML =
      '<section class="detail-section"><h2>نظرة عامة</h2><p class="detail-description">' +
      escapeHtml(ext.description) +
      "</p></section>" +
      '<section class="detail-section"><h2>أبرز الفوائد</h2>' +
      listBlock(ext.benefits, "check") +
      "</section>" +
      '<section class="detail-section"><h2>طريقة الاستخدام</h2>' +
      listBlock(ext.usage, null, true) +
      "</section>" +
      '<section class="detail-section"><h2>التثبيت</h2>' +
      (inst.intro ? '<p class="install-intro">' + escapeHtml(inst.intro) + "</p>" : "") +
      codeBlock(ext) +
      (inst.steps ? listBlock(inst.steps, null, true) : "") +
      "</section>" +
      relatedCards(ext);

    /* الشريط الجانبي */
    document.getElementById("detail-aside").innerHTML =
      '<div class="aside-card">' +
      '  <h3>معلومات الإضافة</h3>' +
      "  <dl>" +
      "    <dt>الفئة</dt><dd>" + escapeHtml(cat ? cat.name : ext.category) + "</dd>" +
      "    <dt>المصدر / المالك</dt><dd dir=\"auto\">" + escapeHtml(ext.author || "—") + "</dd>" +
      "    <dt>المعرّف</dt><dd dir=\"ltr\">" + escapeHtml(ext.id) + "</dd>" +
      "  </dl>" +
      (ext.link
        ? '<a class="btn btn-primary btn-block" href="' + escapeHtml(ext.link) + '" target="_blank" rel="noopener">المصدر الرسمي <span class="icon">' + ocIcon("external") + "</span></a>"
        : "") +
      "</div>" +
      '<div class="aside-card">' +
      '  <h3><span class="icon">' + ocIcon("tag") + "</span> الوسوم</h3>" +
      '<div class="aside-tags">' +
      (ext.tags || [])
        .map(function (t) {
          return '<span class="tag" dir="ltr">' + escapeHtml(t) + "</span>";
        })
        .join("") +
      "</div>" +
      "</div>" +
      '<a class="btn btn-ghost btn-block" href="index.html">' +
      '<span class="icon">' + ocIcon("back") + "</span> العودة إلى الدليل" +
      "</a>";

    /* زر النسخ */
    var copyBtn = document.querySelector("[data-copy-button]");
    if (copyBtn && inst.code) {
      copyBtn.addEventListener("click", function () {
        var self = this;
        copyText(inst.code).then(
          function () {
            self.innerHTML = '<span class="icon">' + ocIcon("check") + "</span>تم النسخ";
            setTimeout(function () {
              self.innerHTML = '<span class="icon">' + ocIcon("copy") + "</span>نسخ";
            }, 1600);
          },
          function () {
            /* فشل النسخ: نحدد الكود لينسخه المستخدم يدويًا */
            var codeEl = document.querySelector(".code-block code");
            if (codeEl && window.getSelection && document.createRange) {
              var range = document.createRange();
              range.selectNodeContents(codeEl);
              var sel = window.getSelection();
              sel.removeAllRanges();
              sel.addRange(range);
            }
          }
        );
      });
    }
  }

  /* --------------------------- حالة عدم وجود الإضافة --------------------------- */
  function renderNotFound() {
    document.getElementById("detail-body").hidden = true;
    var nf = document.getElementById("not-found");
    nf.hidden = false;
    nf.querySelector(".not-found-id").textContent = currentId() || "(فارغ)";
    document.title = "الإضافة غير موجودة — دليل إضافات OpenCode v2";
  }

  /* ------------------------------- الإقلاع ------------------------------- */
  function init() {
    if (!document.getElementById("detail-body")) return; // ليست صفحة التفاصيل

    var ext = findById(currentId());
    if (ext) render(ext);
    else renderNotFound();

    /* دعم الرجوع/التقدم بين صفحات التفاصيل */
    window.addEventListener("hashchange", function () {
      var next = findById(currentId());
      if (next) {
        document.getElementById("not-found").hidden = true;
        document.getElementById("detail-body").hidden = false;
        render(next);
      } else {
        renderNotFound();
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
