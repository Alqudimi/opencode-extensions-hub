# 📐 مرجع مخطط البيانات (Data Schema)

المرجع الكامل والدقيق لكل كائن بيانات في المشروع. مصدر الحقيقة النهائي هو الكود نفسه في `assets/js/` و`tools/validate.js`؛ هذا المستند يوثقها حاليًا 1:1.

---

## 1) نظرة عامة على السجلات العامة (Global Registries)

عند تحميل الصفحة، تُنشئ ملفات JavaScript كائنات عامة على `window`:

| الكائن العام | منشئه | الشكل | يستهلكه |
| --- | --- | --- | --- |
| `window.OC_DATA` | كل ملفات `assets/js/data/*.js` (عدا `categories.js`) | `Array<Extension>` | `app.js` · `detail.js` · `tools/validate.js` |
| `window.OC_CATEGORIES` | `assets/js/data/categories.js` | `Array<Category>` | `app.js` · `detail.js` · `tools/validate.js` |
| `window.OC_ICONS` | `assets/js/core/icons.js` | `Record<string, string>` (SVG) | `theme.js` · `app.js` · `detail.js` عبر `ocIcon(name)` |
| `window.OC_THEME` | `assets/js/core/theme.js` | `{ init, toggle, current }` | أزرار `[data-theme-toggle]` في الصفحتين |

### ترتيب التحميل في HTML (ثابت في الصفحتين)

```
icons.js → theme.js → categories.js → [ملفات البيانات…] → app.js أو detail.js
```

السبب: `theme.js` يستخدم `ocIcon`، و`app.js`/`detail.js` يقرآن `OC_DATA` و`OC_CATEGORIES` مرة واحدة عند التنفيذ.

---

## 2) كائن الإضافة (Extension) — المرجع الكامل

```js
{
  id: "opencode-mem",
  name: "opencode-mem",
  category: "community",
  tagline: "ذاكرة دائمة للوكيل بين الجلسات.",
  description: "فقرة أطول تشرح الإضافة بالتفصيل.",
  benefits: ["…", "…", "…"],
  usage: ["…", "…"],
  install: { intro: "…", code: "…", codeType: "bash", steps: ["…"] },
  link: "https://github.com/owner/repo",
  author: "owner",
  tags: ["memory", "vector", "local"],
  featured: true,
  official: false
}
```

### 2.1 جدول الحقول

| الحقل | النوع | إلزامي؟ | من يفحصه | يظهر في |
| --- | --- | --- | --- | --- |
| `id` | `string` | ✅ | الفاحص (غير فارغ + فريد) | رابط التفاصيل، الشريط الجانبي |
| `name` | `string` | ✅ | الفاحص | البطاقة، التفاصيل، البحث، الترتيب |
| `category` | `string` | ✅ | الفاحص (يجب أن توجد في `OC_CATEGORIES`) | شريحة البطاقة، الفلترة، شارات التفاصيل |
| `tagline` | `string` | ✅ | الفاحص | البطاقة، التفاصيل، البحث |
| `description` | `string` | ✅ | الفاحص | قسم «نظرة عامة» في التفاصيل |
| `benefits` | `string[]` | ✅ (غير فارغة) | الفاحص (ينبه إن < 3) | قسم «أبرز الفوائد» |
| `usage` | `string[]` | ✅ (غير فارغة) | الفاحص | «طريقة الاستخدام» (قائمة مرقمة) |
| `install` | `object` | ✅ | الفاحص (يجب أن يحتوي `code`) | قسم «التثبيت» |
| `install.code` | `string` | ✅ | الفاحص | كتلة الكود + زر النسخ |
| `install.intro` | `string` | ❌ | — | فقرة قبل الكود |
| `install.codeType` | `"bash" \| "json" \| "lua"` | ❌ | — | تسمية الكتلة فقط |
| `install.steps` | `string[]` | ❌ | — | قائمة مرقمة بعد الكود |
| `link` | `string` | ✅ | الفاحص (يجب أن يبدأ بـ `https://`) | زر «المصدر الرسمي» |
| `author` | `string` | ✅ | الفاحص | الشريط الجانبي + البحث |
| `tags` | `string[]` | ✅ (غير فارغة) | الفاحص (ينبه إن < 2) | البطاقة (أول 4)، الشريط الجانبي، البحث |
| `featured` | `boolean` | ❌ (الغياب = false) | الفاحص (إن وُجد يجب أن يكون boolean) | نجمة البطاقة، ترتيب الأولوية |
| `official` | `boolean` | ❌ (الغياب = false) | الفاحص (نفس الشرط) | شارة «رسمي» |

> ⚠️ ليس في المخطط حقل `version` أو `date` أو `license` للإضافة الواحدة: تفاصيل كل إضافة الحية على مصدرها الرسمي، والدليل يشير دائمًا إليه.

### 2.2 قواعد القيم

- **`id`**: أحرف إنجليزية صغيرة وأرقام وشرطات (`kebab-case`)، بلا مسافات. يمر عبر `encodeURIComponent` في الروابط.
- **`link`**: `https://` فقط (فاحص يرفض غيره). يظهر في `href` بعد `escapeHtml`.
- **`codeType`**: أي قيمة غير `json`/`lua` (أو غيابه) ← التسمية "Shell".
- `featured` و`official` غيابهما مطابق لـ `false` تمامًا.

### 2.3 ملفات البيانات الحالية (13 ملفًا)

| الملف | الفئة الغالبة | العدد |
| --- | --- | --- |
| `official.js` | official | 8 |
| `community-a.js` | community | 24 |
| `community-b.js` | community | 26 |
| `mcp-reference.js` | mcp | 17 |
| `mcp-dev.js` | mcp | 20 |
| `mcp-data.js` | mcp | 19 |
| `mcp-web.js` | mcp | 18 |
| `mcp-work.js` | mcp | 18 |
| `themes.js` | themes | 16 |
| `providers.js` | providers | 20 |
| `collections.js` | collections | 9 |
| `tools.js` | tools | 5 |
| **الإجمالي** | — | **200** |

> التقسيم إلى ملفات تنظيمي فقط: الفاحص يقرأ كل `data/*.js` معًا، والبطاقات لا تفرق بين مصدرها.

---

## 3) كائن الفئة (Category)

```js
{
  id: "mcp",
  name: "خوادم MCP",
  icon: "plug",
  desc: "وصف يظهر عند تمرير الفأرة على الشريحة."
}
```

| الحقل | النوع | إلزامي | الاستخدام |
| --- | --- | --- | --- |
| `id` | `string` | ✅ | يطابق `extension.category` |
| `name` | `string` | ✅ | الشرائح، شارات البطاقة والتفاصيل، البحث |
| `icon` | `string` | ✅ (عمليًا) | اسم مفتاح في `OC_ICONS` — غير الموجود يعرض فراغًا بهدوء |
| `desc` | `string` | ✅ | `title` للشريحة |

**ترتيب المصفوفة = ترتيب الشرائح = ترتيب الفئات في الترتيب الافتراضي.**

الفئات السبع الحالية بالترتيب: `official` ← `community` ← `mcp` ← `themes` ← `providers` ← `collections` ← `tools`.

---

## 4) كائن التثبيت (Install)

| الحقل | النوع | استهلاكه في `detail.js` |
| --- | --- | --- |
| `intro` | `string?` | `<p class="install-intro">` إن وُجد |
| `code` | `string` | كتلة `<pre><code dir="ltr">` + زر النسخ — القسم كله يختفي إن لم يوجد |
| `codeType` | `string?` | `json` ← "JSON — opencode.json" · `lua` ← "Lua" · غير ذلك ← "Shell" |
| `steps` | `string[]?` | قائمة مرقمة بعد الكتلة |

---

## 5) كيف تُبنى الصفحات من البيانات (Data → UI)

### الصفحة الرئيسية `app.js`

1. `DATA = window.OC_DATA` و`CATEGORIES = window.OC_CATEGORIES` تُقرأ مرة واحدة.
2. الحالة `state = { query, category, sort }` — الفئة تُقرأ بدايةً من `location.hash` إن كانت `#cat=<id>`.
3. `filterData()`: فلترة بالفئة ثم بالبحث الموحَّد (`norm`: أحرف صغيرة + إزالة تشكيل عربي وكشيدة).
4. `sortData()`: `featured` أولًا ثم ترتيب الفئات ثم أبجديًا؛ أو أبجديًا فقط عند اختيار `alpha`.
5. `renderChips()`/`renderStats()`/`render()` تعيد بناء HTML للشبكة.
6. تغيير الفئة يكتب `#cat=<id>` عبر `history.replaceState` (بلا إعادة تحميل).

### صفحة التفاصيل `detail.js`

1. `currentId()` = `decodeURIComponent(location.hash.slice(1))`.
2. `findById(id)` أول تطابق في `OC_DATA`.
3. إن وُجد ← `render(ext)`: يملأ مسار التنقل، الشارات، الاسم، الأوصاف، الأقسام، الشريط الجانبي، ويربط زر النسخ.
4. إن لم يوجد ← `renderNotFound()` يعرض المعرّف وزر العودة.
5. `hashchange` يعيد الرسم عند التنقل بين معرّفين.

---

## 6) التحقق الآلي (tools/validate.js)

```bash
node tools/validate.js   # يخرج برمز 1 عند أي خطأ، و0 عند النجاح
```

يفحص بالترتيب:

1. العدد الكلي (غير صفر).
2. تفرّد `id` (خطأ) وتكرار `name` (تنبيه).
3. اكتمال الحقول النصية: `id, name, category, tagline, description, link, author`.
4. المصفوفات: `benefits, usage, tags` غير فارغة.
5. وجود `install.code`.
6. تنبيه إن `benefits < 3` أو `tags < 2`.
7. `featured`/`official` من نوع boolean إن وُجدا.
8. كل `category` موجودة في `OC_CATEGORIES`، وتنبيه لفئة بلا إضافات.
9. كل `link` يبدأ بـ `https://`.
10. توزيع الفئات والإجمالي.

الفاحص يقرأ الملفات عبر `eval` في بيئة Node مع `global.window = {}` — لذلك لا يحتاج متصفحًا ولا أي حزمة.
