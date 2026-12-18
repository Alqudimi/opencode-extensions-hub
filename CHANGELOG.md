# سجل التغييرات (Changelog)

كل التغييرات المهمة في هذا المشروع موثقة هنا، بصيغة [Keep a Changelog](https://keepachangelog.com/ar/1.1.0/) والالتزام بـ [Semantic Versioning](https://semver.org/lang/ar/).

## [Unreleased]

(لا شيء بعد)

## [1.1.0] - 2026-12-18

### Added
- حزمة توثيق شاملة في `docs/`: `getting-started` · `user-guide` · `data-guide` · `data-schema` · `architecture` · `development` · `deployment` · `seo` · `faq` · `troubleshooting` · `ai-guide` · `glossary` + فهرس `docs/README.md`.
- `CONTRIBUTING.md` و`CODE_OF_CONDUCT.md` و`SECURITY.md` و`CHANGELOG.md`.
- `llms.txt` و`robots.txt` و`sitemap.xml` لتحسين الفهرسة والظهور.
- بيانات SEO في الصفحتين: Canonical، Robots، Hreflang، Open Graph، Twitter Card، وJSON-LD (`WebSite` + `CollectionPage`).
- GitHub Actions workflow (`validate.yml`) يفحص البيانات والمراجع على كل push/PR.
- قوالب Issues وPull Request في `.github/`.
- `tools/check-links.js` لفحص المراجع المحلية والروابط.
- `.editorconfig` و`.gitattributes` لاتساق التحرير.

### Changed
- إعادة كتابة `README.md` كاملة: نظرة أدق، خريطة مشروع محدثة، وروابط لكل التوثيق.
- تحديث الأرقام الاحتياطية في واجهة البطل لتطابق البيانات الحقيقية (28 إضافة مميزة).

### Fixed
- تصحيح بعض العبارات المطبعية في الوثائق.

## [1.0.0] - 2026-12-18

### Added
- الإصدار الأول المنشور: دليل 200 إضافة لـ OpenCode v2 في 7 فئات (92 خادم MCP، 28 مميزة).
- الصفحة الرئيسية `index.html`: بحث فوري عربي/إنجليزي، شرائح فئات بعدّادات، ترتيب، حالة لا نتائج.
- صفحة التفاصيل `detail.html`: قالب واحد لكل الإضافات عبر `#id` مع كود تثبيت وزر نسخ وإضافات ذات صلة.
- الوضع الداكن/الفاتح المحفوظ في المتصفح.
- `tools/validate.js` لفحص البيانات.
- النشر على GitHub Pages: <https://alqudimi.github.io/opencode-extensions-hub/>
- `LICENSE` (MIT) و`.nojekyll` و`.gitignore`.

[Unreleased]: https://github.com/Alqudimi/opencode-extensions-hub/compare/v1.1.0...HEAD
[1.1.0]: https://github.com/Alqudimi/opencode-extensions-hub/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/Alqudimi/opencode-extensions-hub/releases/tag/v1.0.0
