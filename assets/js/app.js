/* ============================================================================
   app.js — منطق الصفحة الرئيسية (index.html)
   ----------------------------------------------------------------------------
   المسؤوليات فقط: قراءة الحالة (بحث/فئة/ترتيب) ← تصفية البيانات ← عرض الكروت.
   البيانات تأتي من ملفات assets/js/data/*.js عبر window.OC_DATA
   فلا توجد fetch ولا خادم ولا اعتماديات — يعمل مباشرة من الملف.
   ========================================================================== */

(function () {
  "use strict";

  /* --------------------------- الوصول للبيانات --------------------------- */
  var DATA = window.OC_DATA || [];
  var CATEGORIES = window.OC_CATEGORIES || [];

  /* ------------------------------- الحالة ------------------------------- */
  var state = {
    query: "",
    category: "all", // "all" أو معرّف فئة
    sort: "featured" // "featured" | "alpha"
  };

  /* ----------------------------- أدوات مساعدة ----------------------------- */
  function escapeHtml(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* توحيد النص للبحث: أحرف صغيرة + إزالة التشكيل العربي */
  function norm(s) {
    return String(s == null ? "" : s)
      .toLowerCase()
      .replace(/[\u064B-\u0652\u0640]/g, "") // التشكيل والتطويل العربي
      .trim();
  }

  function categoryById(id) {
    for (var i = 0; i < CATEGORIES.length; i++) {
      if (CATEGORIES[i].id === id) return CATEGORIES[i];
    }
    return null;
  }

  function countsByCategory() {
    var counts = {};
    for (var i = 0; i < DATA.length; i++) {
      var c = DATA[i].category;
      counts[c] = (counts[c] || 0) + 1;
    }
    return counts;
  }

  /* --------------------------- التصفية والترتيب --------------------------- */
  function filterData() {
    var q = norm(state.query);
    var out = [];

    for (var i = 0; i < DATA.length; i++) {
      var e = DATA[i];

      /* فلترة الفئة */
      if (state.category !== "all" && e.category !== state.category) continue;

      /* فلترة البحث */
      if (q) {
        var cat = categoryById(e.category);
        var haystack = norm(
          [e.name, e.tagline, e.author, (e.tags || []).join(" "), cat ? cat.name : ""].join(" ")
        );
        if (haystack.indexOf(q) === -1) continue;
      }
      out.push(e);
    }
    return sortData(out);
  }

  function sortData(list) {
    var arr = list.slice();
    if (state.sort === "alpha") {
      arr.sort(function (a, b) {
        return a.name.localeCompare(b.name, "en");
      });
      return arr;
    }
    /* الترتيب الافتراضي: المميزة أولًا ثم حسب ترتيب الفئات ثم أبجديًا */
    var catIndex = {};
    for (var i = 0; i < CATEGORIES.length; i++) catIndex[CATEGORIES[i].id] = i;
    arr.sort(function (a, b) {
      if (!!b.featured !== !!a.featured) return b.featured ? 1 : -1;
      var ca = catIndex[a.category] != null ? catIndex[a.category] : 99;
      var cb = catIndex[b.category] != null ? catIndex[b.category] : 99;
      if (ca !== cb) return ca - cb;
      return a.name.localeCompare(b.name, "en");
    });
    return arr;
  }

  /* ------------------------------- العناصر ------------------------------- */
  var els = {
    grid: document.getElementById("extensions-grid"),
    empty: document.getElementById("empty-state"),
    search: document.getElementById("search-input"),
    chips: document.getElementById("category-chips"),
    sort: document.getElementById("sort-select"),
    count: document.getElementById("results-count"),
    statTotal: document.getElementById("stat-total"),
    statCategories: document.getElementById("stat-categories"),
    statFeatured: document.getElementById("stat-featured"),
    statMcp: document.getElementById("stat-mcp")
  };

  /* ------------------------------ بناء الكروت ------------------------------ */
  function renderCard(ext) {
    var cat = categoryById(ext.category);
    var tags = (ext.tags || []).slice(0, 4).map(function (t) {
      return '<span class="tag" dir="ltr">' + escapeHtml(t) + "</span>";
    }).join("");

    var featured = ext.featured
      ? '<span class="featured-badge" title="إضافة مميزة"><span class="icon">' + ocIcon("star") + "</span></span>"
      : "";

    var official = ext.official ? '<span class="official-badge">رسمي</span>' : "";

    var card =
      '<article class="card" data-category="' + escapeHtml(ext.category) + '">' +
      '  <div class="card-head">' +
      '    <span class="cat-chip">' +
      '      <span class="icon">' + ocIcon(cat ? cat.icon : "layers") + "</span>" +
      "      " + escapeHtml(cat ? cat.name : ext.category) +
      "    </span>" +
      featured +
      "  </div>" +
      '  <h3 class="card-name" dir="ltr">' + escapeHtml(ext.name) + "</h3>" +
      '  <p class="card-tagline">' + escapeHtml(ext.tagline) + "</p>" +
      '  <div class="card-tags">' + tags + "</div>" +
      '  <div class="card-foot">' +
      '    <a class="btn btn-primary btn-sm" href="detail.html#' + encodeURIComponent(ext.id) + '" target="_blank" rel="noopener">' +
      "      عرض التفاصيل" +
      '      <span class="icon">' + ocIcon("arrow") + "</span>" +
      "    </a>" +
      official +
      "  </div>" +
      "</article>";
    return card;
  }

  /* ------------------------------ عرض النتائج ------------------------------ */
  function render() {
    var list = filterData();
    els.count.textContent =
      "عرض " + list.length + " من " + DATA.length + " إضافة" + (state.query ? " لنتائج البحث" : "");

    if (!list.length) {
      els.grid.innerHTML = "";
      els.grid.hidden = true;
      els.empty.hidden = false;
      return;
    }
    els.empty.hidden = true;
    els.grid.hidden = false;

    var html = "";
    for (var i = 0; i < list.length; i++) html += renderCard(list[i]);
    els.grid.innerHTML = html;
  }

  /* --------------------------- شريط الفئات (chips) --------------------------- */
  function renderChips() {
    var counts = countsByCategory();
    var html = '<button class="chip' + (state.category === "all" ? " active" : "") + '" data-cat="all">' +
      "الكل" + '<span class="chip-count">' + DATA.length + "</span></button>";

    for (var i = 0; i < CATEGORIES.length; i++) {
      var c = CATEGORIES[i];
      html +=
        '<button class="chip' + (state.category === c.id ? " active" : "") + '" data-cat="' + escapeHtml(c.id) + '" title="' + escapeHtml(c.desc) + '">' +
        '<span class="icon">' + ocIcon(c.icon) + "</span>" +
        escapeHtml(c.name) +
        '<span class="chip-count">' + (counts[c.id] || 0) + "</span>" +
        "</button>";
    }
    els.chips.innerHTML = html;
  }

  /* -------------------------- الحالة في عنوان الصفحة -------------------------- */
  function readHash() {
    var h = (location.hash || "").replace(/^#/, "");
    if (h.indexOf("cat=") === 0) {
      var cat = decodeURIComponent(h.slice(4));
      if (cat === "all" || categoryById(cat)) state.category = cat;
    }
  }

  function writeHash() {
    var h = state.category === "all" ? "#cat=all" : "#cat=" + encodeURIComponent(state.category);
    if (location.hash !== h) {
      history.replaceState(null, "", h);
    }
  }

  /* ------------------------------ الإحصاءات ------------------------------ */
  function renderStats() {
    if (els.statTotal) els.statTotal.textContent = DATA.length;
    if (els.statCategories) els.statCategories.textContent = CATEGORIES.length;
    if (els.statFeatured) {
      var f = 0;
      for (var i = 0; i < DATA.length; i++) if (DATA[i].featured) f++;
      els.statFeatured.textContent = f;
    }
    if (els.statMcp) {
      var counts = countsByCategory();
      els.statMcp.textContent = counts["mcp"] || 0;
    }
  }

  /* ------------------------------- الأحداث ------------------------------- */
  var debounceTimer = null;

  function onSearchInput() {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(function () {
      state.query = els.search.value;
      render();
    }, 120);
  }

  function onChipsClick(e) {
    var target = e.target;
    while (target && target !== els.chips) {
      if (target.hasAttribute && target.hasAttribute("data-cat")) {
        state.category = target.getAttribute("data-cat");
        renderChips();
        render();
        writeHash();
        return;
      }
      target = target.parentNode;
    }
  }

  function onSortChange() {
    state.sort = els.sort.value;
    render();
  }

  function clearSearch() {
    els.search.value = "";
    state.query = "";
    render();
    els.search.focus();
  }

  /* اختصار لوحة المفاتيح: "/" يركز حقل البحث */
  function onKeydown(e) {
    var tag = (document.activeElement && document.activeElement.tagName) || "";
    var isTyping = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";
    if (e.key === "/" && !isTyping) {
      e.preventDefault();
      els.search.focus();
    }
  }

  /* ------------------------------- الإقلاع ------------------------------- */
  function init() {
    if (!els.grid) return; // ليست الصفحة الرئيسية

    readHash();
    renderStats();
    renderChips();
    render();

    els.search.addEventListener("input", onSearchInput);
    els.chips.addEventListener("click", onChipsClick);
    els.sort.addEventListener("change", onSortChange);
    document.addEventListener("keydown", onKeydown);

    var clearBtn = document.getElementById("clear-search");
    if (clearBtn) clearBtn.addEventListener("click", clearSearch);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
