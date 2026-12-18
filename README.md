# دليل إضافات OpenCode v2 — أفضل 200 إضافة 🧩

> **دليل عربي شامل ومفتوح المصدر** لأفضل 200 إضافة لتوسيع **[OpenCode v2](https://opencode.ai)** — وكيل البرمجة مفتوح المصدر. إضافات رسمية ومجتمعية، خوادم MCP، سمات، مزوّدو نماذج، قوالب أوامر ووكلاء، وأدوات — كل واحدة بشرح كامل وطريقة تثبيت ورابط مصدر رسمي.

[![الموقع المباشر](https://img.shields.io/badge/🌐_الموقع_المباشر-alqudimi.github.io-3ddc84?style=for-the-badge)](https://alqudimi.github.io/opencode-extensions-hub/)
[![الترخيص](https://img.shields.io/badge/الترخيص-MIT-blue?style=flat-square)](LICENSE)
[![بلا اعتماديات](https://img.shields.io/badge/الاعتماديات-صفر-success?style=flat-square)](#-لماذا-هذا-المشروع-مختلف)
[![RTL](https://img.shields.io/badge/الواجهة-عربية_RTL-orange?style=flat-square)](docs/architecture.md)

**🌐 الموقع المباشر:** <https://alqudimi.github.io/opencode-extensions-hub/> · **📦 المستودع:** <https://github.com/Alqudimi/opencode-extensions-hub>

---

## 📑 المحتويات

- [ما هو هذا المشروع؟](#-ما-هذا-المشروع)
- [المزايا في سطور](#-المزايا-في-سطور)
- [التشغيل في 10 ثوانٍ](#-التشغيل-في-10-ثوانٍ)
- [بنية المشروع](#-بنية-المشروع)
- [كيف يعمل النظام؟](#-كيف-يعمل-النظام)
- [أضف إضافتك الأولى](#-أضف-إضافتك-الأولى)
- [التوثيق الكامل](#-التوثيق-الكامل)
- [الأدوات والفحص](#-الأدوات-والفحص)
- [النشر على GitHub Pages](#-النشر-على-github-pages)
- [لماذا هذا المشروع مختلف؟](#-لماذا-هذا-المشروع-مختلف)
- [المساهمة والترخيص](#-المساهمة-والترخيص)
- [المصادر ومنهجية الجمع](#-المصادر-ومنهجية-الجمع)

---

## ✨ ما هذا المشروع؟

موقع **ثابت** (Static Site) كامل ومستقل، يوثّق **أفضل 200 إضافة لتوسيع OpenCode v2** موزعة على **7 فئات**، بواجهة عربية RTL أصلية، بحث فوري، فلاتر، وصفحة تفاصيل لكل إضافة.

| البند | القيمة |
| --- | --- |
| الإضافات الموثقة | **200** |
| الفئات | **7** (official · community · mcp · themes · providers · collections · tools) |
| خوادم MCP | **92** |
| الإضافات المميزة | **28** |
| التقنية | HTML + CSS + JavaScript خالص |
| الاعتماديات | **صفر** |
| خطوة البناء | **لا شيء** |
| الرخصة | [MIT](LICENSE) |

## 🎯 المزايا في سطور

- **200 إضافة موثقة** — كل إضافة بشرح عربي كامل، فوائد، طريقة استخدام، أمر تثبيت، والمصدر الرسمي.
- **7 فئات** مع عدّاد لكل فئة وشرائح تفاعلية.
- **بحث فوري** — في الاسم والوصف والوسوم والمؤلف، عربي أو إنجليزي، مع توحيد النص العربي (يتجاهل التشكيل)، واختصار لوحة المفاتيح `/`.
- **صفحة تفاصيل لكل إضافة** — تفتح في تبويب جديد، وفيها نظرة عامة، فوائد، استخدام، كود تثبيت بزر نسخ، معلومات، وإضافات ذات صلة.
- **وضع داكن/فاتح** يحفظ تفضيلك، ويتبع نظامك افتراضيًا، ولا يعتمد على أي خادم.
- **يعمل من الملف مباشرة** — انقر نقرًا مزدوجًا على `index.html` ويعمل كل شيء بدون خادم أو إنترنت.
- **RTL أصيل** بخصائص CSS منطقية، ومعالجة Bidi صحيحة للأسماء والأكواد الإنجليزية.
- **مستعد لمحركات البحث** — Sitemap، Robots، Canonical، Open Graph، وبيانات منظمة JSON-LD.
- **موثّق للمطورين والبشر ولنماذج الذكاء الاصطناعي** — 13 دليلًا في `docs/`، و`llms.txt`، و`ai-guide.md`.

## ⚡ التشغيل في 10 ثوانٍ

**الطريقة الأسهل:** افتح النسخة المنشورة:

```
https://alqudimi.github.io/opencode-extensions-hub/
```

**أو محليًا:**

```bash
git clone https://github.com/Alqudimi/opencode-extensions-hub.git
cd opencode-extensions-hub
# انقر نقرًا مزدوجًا على index.html، أو:
python3 -m http.server 8080   # ثم افتح http://localhost:8080
```

لا يوجد `npm install`. لا يوجد build. الملفات التي تراها هي الموقع.

## 🗂️ بنية المشروع

```
opencode-extensions-hub/
├── index.html                   ← الصفحة الرئيسية (البطاقات + البحث + الفلاتر)
├── detail.html                  ← قالب صفحة التفاصيل (يخدم كل الإضافات عبر #id)
├── README.md                    ← أنت هنا
├── CONTRIBUTING.md              ← قواعد المساهمة
├── CODE_OF_CONDUCT.md           ← قواعد السلوك المجتمعي
├── SECURITY.md                  ← سياسة الإبلاغ عن الثغرات
├── CHANGELOG.md                 ← سجل الإصدارات
├── LICENSE                      ← MIT
├── llms.txt · robots.txt · sitemap.xml   ← ملفات محركات البحث والنماذج
├── docs/                        ← ★ كل التوثيق التفصيلي (فهرس: docs/README.md)
│   ├── getting-started.md       ← أول 5 دقائق للجميع
│   ├── user-guide.md           ← كل زر وكل شاشة
│   ├── data-guide.md           ← كيف تضيف إضافة/فئة
│   ├── data-schema.md          ← المرجع الكامل لكل حقل
│   ├── architecture.md         ← للمطورين: كيف بُني ولماذا
│   ├── development.md          ← بيئة التطوير والأوامر
│   ├── deployment.md           ← النشر على GitHub Pages
│   ├── seo.md                  ← الظهور في البحث
│   ├── faq.md · troubleshooting.md · glossary.md
│   └── ai-guide.md             ← دليل نماذج الذكاء الاصطناعي
├── .github/
│   ├── workflows/validate.yml  ← فحص تلقائي للبيانات والمراجع عند كل رفع
│   ├── ISSUE_TEMPLATE/          ← قوالب البلاغات والطلبات
│   └── PULL_REQUEST_TEMPLATE.md
├── assets/
│   ├── css/
│   │   ├── main.css            ← نظام التصميم المشترك (Tokens + الرئيسية)
│   │   └── detail.css          ← مكونات صفحة التفاصيل
│   └── js/
│       ├── core/
│       │   ├── icons.js        ← كل أيقونات SVG + ocIcon()
│       │   └── theme.js        ← الوضع الداكن/الفاتح (مشترك)
│       ├── data/               ← ★ مصدر الحقيقة: كل بيانات الإضافات
│       │   ├── categories.js   ← الفئات السبع (الاسم/الأيقونة/الوصف/الترتيب)
│       │   ├── official.js     ← 8 إضافات رسمية
│       │   ├── community-a.js  ← 24 (مصادقة/ذاكرة/سياق)
│       │   ├── community-b.js  ← 26 (تنسيق/إشعارات/مراقبة/TUI)
│       │   ├── mcp-reference.js ← 17 خادم MCP مرجعي
│       │   ├── mcp-dev.js      ← 20 MCP تطوير ومراقبة
│       │   ├── mcp-data.js     ← 19 MCP قواعد بيانات
│       │   ├── mcp-web.js      ← 18 MCP بحث وويب
│       │   ├── mcp-work.js     ← 18 MCP إنتاجية و SaaS
│       │   ├── themes.js       ← 16 سمة
│       │   ├── providers.js    ← 20 مزود نماذج
│       │   ├── collections.js  ← 9 قوالب أوامر ووكلاء
│       │   └── tools.js        ← 5 أدوات وتكاملات
│       ├── app.js              ← منطق الصفحة الرئيسية
│       └── detail.js           ← منطق صفحة التفاصيل
└── tools/
    ├── validate.js             ← فاحص جودة البيانات (Node.js اختياري)
    └── check-links.js          ← فاحص مراجع الملفات والروابط
```

## 🧠 كيف يعمل النظام؟

```
ملفات البيانات (assets/js/data/*.js)
        │  كل ملف: registry.push({…})
        ▼
window.OC_DATA  ──────────────┐
window.OC_CATEGORIES ────────┤
                             ▼
             app.js (الرئيسية)   detail.js (التفاصيل)
                │                    │
                ▼                    ▼
           index.html            detail.html
```

- **الواجهة لا تعرف شيئًا عن محتوى الإضافات**، والبيانات لا تعرف شيئًا عن الواجهة.
- إضافة إضافة جديدة = كائن واحد في ملف بيانات ← البطاقة والبحث وصفحة التفاصيل تظهر تلقائيًا.
- صفحة التفاصيل **قالب واحد** يقرأ `#id` من الرابط ويعرض الإضافة المطلوبة.

التفاصيل المعمارية الكاملة في [docs/architecture.md](docs/architecture.md).

## ➕ أضف إضافتك الأولى

1. افتح الملف المناسب في `assets/js/data/` (مثلًا `community-b.js`).
2. الصق الكائن الجاهز من [docs/data-guide.md](docs/data-guide.md#2-إضافة-إضافة-جديدة-نسخة-جاهزة-للصق) قبل القوس الأخير `]`.
3. احفظ وحدّث `index.html` — ظهرت البطاقة وصفحتها.
4. اختياريًا: `node tools/validate.js` للتأكد.

لا تلمس HTML أو CSS إطلاقًا.

## 📚 التوثيق الكامل

كل شيء موثق في **[docs/README.md](docs/README.md)** (فهرس كامل حسب دورك):

| تريد | اقرأ |
| --- | --- |
| البدء في 5 دقائق | [docs/getting-started.md](docs/getting-started.md) |
| كل زر وكل شاشة | [docs/user-guide.md](docs/user-guide.md) |
| إضافة/تعديل الإضافات | [docs/data-guide.md](docs/data-guide.md) |
| مرجع الحقول | [docs/data-schema.md](docs/data-schema.md) |
| فهم الكود | [docs/architecture.md](docs/architecture.md) |
| التطوير والفحص | [docs/development.md](docs/development.md) |
| النشر | [docs/deployment.md](docs/deployment.md) |
| الظهور في البحث | [docs/seo.md](docs/seo.md) |
| مشكلة ما | [docs/troubleshooting.md](docs/troubleshooting.md) · [docs/faq.md](docs/faq.md) |
| المساهمة | [CONTRIBUTING.md](CONTRIBUTING.md) |
| نموذج ذكاء اصطناعي؟ | [llms.txt](llms.txt) · [docs/ai-guide.md](docs/ai-guide.md) |

## 🧪 الأدوات والفحص

```bash
node tools/validate.js      # فحص كل البيانات (المعرّفات، الحقول، الفئات، الروابط)
node tools/check-links.js    # فحص أن كل ملف يشير إليه HTML موجود فعلًا
```

كلا الأمرين اختياريان للموقع نفسه، لكنهما إلزاميان عمليًا قبل أي مساهمة. يعملان تلقائيًا أيضًا في CI عبر `.github/workflows/validate.yml`.

## 🚀 النشر على GitHub Pages

الموقع منشور بالفعل من فرع `main` في الجذر:
**<https://alqudimi.github.io/opencode-extensions-hub/>**

لنشر تحديث: `git push` فقط، ثم انتظر دقيقة. الخطوات الكاملة، والنطاق المخصص، والتحقق، وحل مشاكل النشر في [docs/deployment.md](docs/deployment.md).

## 💡 لماذا هذا المشروع مختلف؟

| القرار | السبب |
| --- | --- |
| بيانات JS وليست JSON مع `fetch` | `fetch` محظور على `file://`؛ بهذا يعمل الموقع من أي مكان بلا خادم |
| `window.OC_DATA` مشترك بين الملفات | كل ملف مستقل: أضف/احذف/رتب بلا تعديل كود |
| قالب تفاصيل واحد بدل 200 صفحة | أي تعديل على تصاميم التفاصيل = ملف واحد |
| خصائص CSS منطقية | RTL صحيح بلا قيم مزدوجة |
| `dir="ltr"` حول الأسماء والأكواد | معالجة Bidi صحيحة للاتيني وسط العربي |
| فاحص بلا اعتماديات | صيانة آمنة بلا تثبيت أي حزمة |

## 🤝 المساهمة والترخيص

المساهمات مرحّب بها (بيانات، تصميم، توثيق، أدوات). قبل البدء اقرأ [CONTRIBUTING.md](CONTRIBUTING.md) و[CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

الثغرات الأمنية لها طريق خاص في [SECURITY.md](SECURITY.md) — لا تفتح لها Issue عامًا.

هذا المشروع تحت [رخصة MIT](LICENSE). أسماء الإضافات والأدوات علامات تجارية لأصحابها، وكل إضافة تخضع لترخيص مصدرها.

## 🔖 المصادر ومنهجية الجمع

- البيانات مجمعة بتاريخ **18 ديسمبر 2026** من:
  - الوثائق الرسمية: [opencode.ai/docs](https://opencode.ai/docs) (إضافات، MCP، مزودون، سمات، أوامر، وكلاء)
  - سجل npm (بحث الكلمات المفتاحية `opencode`, `opencode-plugin`, `opencode-theme`)
  - GitHub (بحث المستودعات ومستودع [anomalyco/opencode](https://github.com/anomalyco/opencode))
  - قوائم المجتمع: [awesome-opencode](https://github.com/awesome-opencode/awesome-opencode) · awesome-mcp-servers · [models.dev](https://models.dev)
- أوامر التثبيت للإضافات الرسمية مأخوذة حرفيًا من الوثائق، وأوامر MCP بصيغة `mcp` المعتمدة في `opencode.json`.
- **راجع دائمًا المصدر الرسمي في صفحة كل إضافة**؛ التفاصيل (الإصدارات، متغيرات البيئة، أوامر التشغيل) قد تتغير بعد جمع البيانات.
- هذا الدليل عمل مجتمعي تعليمي غير رسمي، ولا تربطه علاقة بالشركات المذكورة.

---

<div align="center">

**صُنع بعناية للمجتمع العربي لمطوري الذكاء الاصطناعي** 🧡

[الموقع](https://alqudimi.github.io/opencode-extensions-hub/) · [المستودع](https://github.com/Alqudimi/opencode-extensions-hub) · [المساهمة](CONTRIBUTING.md) · [الترخيص](LICENSE)

</div>
