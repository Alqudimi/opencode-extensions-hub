#!/usr/bin/env node
/* ============================================================================
   check-links.js — فاحص مراجع الملفات والروابط (بلا أي اعتماديات)
   ----------------------------------------------------------------------------
   التشغيل من جذر المشروع:   node tools/check-links.js
   يفحص:
     1) كل src/href محلي في index.html و detail.html يشير إلى ملف موجود.
     2) كل ملف في assets/js/data/ محمَّل فعلاً في الصفحتين.
     3) ترتيب التحميل الصحيح: icons ← theme ← categories ← البيانات ← المنطق.
     4) معرّفات الإضافات (kebab-case) وروابطها (https فقط).
     5) robots.txt و sitemap.xml متطابقان مع نطاق الموقع.
   رمز الخروج 1 عند أي خطأ، و0 عند النجاح.
   ========================================================================== */

"use strict";

const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const SITE_URL = "https://alqudimi.github.io/opencode-extensions-hub";
const PAGES = ["index.html", "detail.html"];

let errors = 0;
let checks = 0;
const fail = (msg) => { console.error("  [خطأ] " + msg); errors++; };
const ok = (msg) => { checks++; console.log("  [✓] " + msg); };

console.log("\n=== فحص مراجع دليل إضافات OpenCode v2 ===\n");

/* ---------------------------------------------------------------- 1) HTML */
console.log("[1] المراجع المحلية داخل صفحات HTML");
for (const page of PAGES) {
  const pagePath = path.join(ROOT, page);
  if (!fs.existsSync(pagePath)) { fail(`الصفحة ${page} غير موجودة!`); continue; }
  const src = fs.readFileSync(pagePath, "utf8");
  const re = /(?:src|href)\s*=\s*"([^"]+)"/g;
  let m;
  let count = 0;
  while ((m = re.exec(src))) {
    let ref = m[1].trim();
    if (!ref) continue;
    if (/^(https?:|mailto:|tel:|data:|javascript:)/i.test(ref)) continue; // خارجي أو مضمّن
    if (ref.startsWith("#")) continue; // مرساة داخلية
    ref = ref.split("#")[0].split("?")[0];
    if (!ref) continue;
    count++;
    if (!fs.existsSync(path.join(ROOT, ref))) {
      fail(`${page}: المرجع المحلي غير موجود: ${ref}`);
    }
  }
  ok(`${page}: ${count} مرجعًا محليًا كلها موجودة`);
}

/* -------------------------------------------- 2) كل ملفات البيانات محمّلة */
console.log("\n[2] تحميل كل ملفات البيانات في الصفحتين");
const DATA_DIR = path.join(ROOT, "assets", "js", "data");
const dataFiles = fs.readdirSync(DATA_DIR).filter((f) => f.endsWith(".js")).sort();
for (const page of PAGES) {
  const src = fs.readFileSync(path.join(ROOT, page), "utf8");
  for (const f of dataFiles) {
    if (!src.includes(`assets/js/data/${f}`)) {
      fail(`${page}: ملف البيانات ${f} غير محمَّل بـ <script>`);
    }
  }
}
ok(`${dataFiles.length} ملف بيانات محمَّلة في الصفحتين`);

/* ------------------------------------------------------- 3) ترتيب التحميل */
console.log("\n[3] ترتيب تحميل السكربتات");
for (const page of PAGES) {
  const src = fs.readFileSync(path.join(ROOT, page), "utf8");
  const logic = page === "index.html" ? "assets/js/app.js" : "assets/js/detail.js";
  const logicAt = src.indexOf(logic);
  let broken = false;

  if (logicAt === -1) { fail(`${page}: ${logic} غير محمَّل`); broken = true; }

  /* كل المشتركات والبيانات يجب أن تُحمَّل قبل سكربت المنطق */
  const beforeLogic = [
    "assets/js/core/icons.js",
    "assets/js/core/theme.js",
    "assets/js/data/categories.js",
    ...dataFiles.map((f) => `assets/js/data/${f}`)
  ];
  for (const ref of beforeLogic) {
    const at = src.indexOf(ref);
    if (at === -1) { fail(`${page}: ${ref} غير محمَّل`); broken = true; continue; }
    if (logicAt !== -1 && at > logicAt) {
      fail(`${page}: ${ref} يجب أن يُحمَّل قبل ${logic}`);
      broken = true;
    }
  }

  /* icons قبل theme لأن التبديل يستدعي ocIcon */
  if (src.indexOf("assets/js/core/icons.js") > src.indexOf("assets/js/core/theme.js")) {
    fail(`${page}: icons.js يجب أن يأتي قبل theme.js`);
    broken = true;
  }

  if (!broken) ok(`${page}: الترتيب صحيح (${beforeLogic.length + 1} سكربتًا، والمنطق آخرًا)`);
}

/* ------------------------------------------------ 4) بيانات الإضافات */
console.log("\n[4] معرّفات الإضافات وروابطها");
global.window = {};
for (const f of dataFiles) {
  // نفس أسلوب tools/validate.js: تنفيذ ملفات البيانات في بيئة Node
  // eslint-disable-next-line no-eval
  eval(fs.readFileSync(path.join(DATA_DIR, f), "utf8"));
}
const data = global.window.OC_DATA || [];
const ids = new Set();
const ID_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
for (const e of data) {
  if (!ID_RE.test(e.id || "")) fail(`${e.id || "(بدون معرف)"}: المعرّف ليس kebab-case إنجليزيًا`);
  if (ids.has(e.id)) fail(`${e.id}: معرّف مكرر`);
  ids.add(e.id);
  if (!/^https:\/\//.test(e.link || "")) fail(`${e.id}: الرابط ليس https: ${e.link || "(فارغ)"}`);
}
ok(`${data.length} إضافة: المعرّفات فريدة وصيغتها سليمة، وكل الروابط https`);

/* --------------------------------------------- 5) robots و sitemap */
console.log("\n[5] robots.txt و sitemap.xml");
const robotsPath = path.join(ROOT, "robots.txt");
if (fs.existsSync(robotsPath)) {
  const robots = fs.readFileSync(robotsPath, "utf8");
  if (!robots.includes(`Sitemap: ${SITE_URL}/sitemap.xml`)) {
    fail("robots.txt: سطر Sitemap لا يطابق نطاق الموقع");
  } else ok("robots.txt يشير إلى sitemap الصحيح");
} else fail("robots.txt غير موجود");

const sitemapPath = path.join(ROOT, "sitemap.xml");
if (fs.existsSync(sitemapPath)) {
  const sitemap = fs.readFileSync(sitemapPath, "utf8");
  const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
  if (!locs.length) fail("sitemap.xml: لا يحتوي أي <loc>");
  for (const loc of locs) {
    if (!loc.startsWith(SITE_URL + "/")) fail(`sitemap.xml: رابط خارج نطاق الموقع: ${loc}`);
  }
  ok(`sitemap.xml: ${locs.length} رابطًا داخل النطاق`);
} else fail("sitemap.xml غير موجود");

/* -------------------------------------------------------------- الخلاصة */
console.log(`\nالإجمالي: ${checks} فحصًا ناجحًا | أخطاء: ${errors}\n`);
if (errors) {
  console.error("✗ يوجد أخطاء يجب إصلاحها.");
  process.exit(1);
}
console.log("✓ كل المراجع سليمة.");
process.exit(0);
