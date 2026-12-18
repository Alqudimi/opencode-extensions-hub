#!/usr/bin/env node
/* ============================================================================
   validate.js — فاحص جودة بيانات الدليل (اختياري، يحتاج Node.js فقط)
   ----------------------------------------------------------------------------
   التشغيل من جذر المشروع:   node tools/validate.js
   يفحص: العدد الكلي، تفرّد المعرّفات، اكتمال الحقول، صحة الفئات والروابط.
   لا يحتاج أي حزمة خارجية — Node خالص.
   ========================================================================== */

"use strict";

const fs = require("fs");
const path = require("path");

const DATA_DIR = path.join(__dirname, "..", "assets", "js", "data");

/* تهيئة بيئة شبيهة بالمتصفح ثم تنفيذ ملفات البيانات */
const sandbox = { window: {} };
global.window = sandbox.window;

const files = fs
  .readdirSync(DATA_DIR)
  .filter((f) => f.endsWith(".js"))
  .sort();

let errors = 0;
let warnings = 0;
const fail = (msg) => { console.error("  [خطأ] " + msg); errors++; };
const warn = (msg) => { console.warn("  [تنبيه] " + msg); warnings++; };

const CATEGORY_IDS = new Set();
const entries = [];

for (const file of files) {
  const src = fs.readFileSync(path.join(DATA_DIR, file), "utf8");
  /* eslint-disable no-eval */
  eval(src);
}

/* استخراج الفئات المعرفة */
(sandbox.window.OC_CATEGORIES || []).forEach((c) => CATEGORY_IDS.add(c.id));
const data = sandbox.window.OC_DATA || [];

console.log("\n=== فحص بيانات دليل إضافات OpenCode v2 ===\n");
console.log("ملفات البيانات: " + files.join(", "));

/* 1) العدد الكلي */
console.log("\n[1] العدد الكلي للإضافات: " + data.length);
if (data.length === 0) fail("لا توجد بيانات على الإطلاق!");

/* 2) تفرّد المعرّفات والأسماء */
console.log("\n[2] تفرّد المعرّفات والأسماء");
const seenIds = new Set();
const seenNames = new Map();
for (const e of data) {
  if (seenIds.has(e.id)) fail("معرّف مكرر: " + e.id);
  seenIds.add(e.id);
  if (seenNames.has(e.name)) warn('اسم شائع بين إضافتين: "' + e.name + '" (' + seenNames.get(e.name) + " / " + e.id + ")");
  seenNames.set(e.name, e.id);
}

/* 3) اكتمال الحقول المطلوبة */
console.log("\n[3] اكتمال الحقول المطلوبة");
const REQUIRED_TEXT = ["id", "name", "category", "tagline", "description", "link", "author"];
const REQUIRED_LIST = ["benefits", "usage", "tags"];

for (const e of data) {
  for (const key of REQUIRED_TEXT) {
    if (!e[key] || String(e[key]).trim() === "") {
      fail(`${e.id || "(بدون معرف)"}: الحقل النصي "${key}" فارغ`);
    }
  }
  for (const key of REQUIRED_LIST) {
    if (!Array.isArray(e[key]) || e[key].length === 0) {
      fail(`${e.id}: القائمة "${key}" فارغة أو ليست مصفوفة`);
    }
  }
  if (!e.install || !e.install.code) {
    fail(`${e.id}: كتلة التثبيت install.code فارغة`);
  }
  if (e.benefits && e.benefits.length < 3) warn(`${e.id}: فوائد أقل من 3`);
  if (e.tags && e.tags.length < 2) warn(`${e.id}: وسوم أقل من 2`);
  /* featured/official اختياريتان: غيابهما يعني false */
  if (e.featured !== undefined && typeof e.featured !== "boolean") fail(`${e.id}: featured يجب أن يكون true/false`);
  if (e.official !== undefined && typeof e.official !== "boolean") fail(`${e.id}: official يجب أن يكون true/false`);
}

/* 4) صحة الفئات */
console.log("\n[4] صحة الفئات");
for (const e of data) {
  if (!CATEGORY_IDS.has(e.category)) fail(`${e.id}: فئة غير معرفة "${e.category}"`);
}
CATEGORY_IDS.forEach((id) => {
  if (!data.some((e) => e.category === id)) warn(`فئة معرفة بلا إضافات: ${id}`);
});

/* 5) الروابط */
console.log("\n[5] صحة الروابط");
for (const e of data) {
  if (e.link && !/^https:\/\//.test(e.link)) fail(`${e.id}: الرابط لا يبدأ بـ https:// (${e.link})`);
}

/* 6) إحصاء الفئات */
console.log("\n[6] توزيع الفئات");
const counts = {};
data.forEach((e) => { counts[e.category] = (counts[e.category] || 0) + 1; });
Object.keys(counts)
  .sort((a, b) => counts[b] - counts[a])
  .forEach((c) => console.log(`   ${c.padEnd(12)} ${counts[c]}`));

const featured = data.filter((e) => e.featured).length;
console.log(`   ${"featured".padEnd(12)} ${featured}`);
console.log(`\nالإجمالي: ${data.length} إضافة | مميزة: ${featured} | أخطاء: ${errors} | تنبيهات: ${warnings}\n`);

if (errors > 0) {
  console.error("✗ يوجد أخطاء يجب إصلاحها.");
  process.exit(1);
} else {
  console.log("✓ البيانات سليمة." + (warnings ? ` (مع ${warnings} تنبيه غير حرج)` : ""));
  process.exit(0);
}
