/* ============================================================================
   official.js — الإضافات الرسمية من فريق OpenCode (Anomaly)
   المصدر: مستودع anomalyco/opencode (packages/plugins) و npm
   ========================================================================== */

(function (registry) {
  registry.push(
    {
      id: "opencode-plugin-figma",
      name: "@opencode/plugin-figma",
      category: "official",
      tagline: "تكامل Figma الرسمي مع مهارات تصميم جاهزة داخل الوكيل.",
      description:
        "إضافة رسمية من فريق OpenCode تدمج خدمة Figma عبر بروتوكول MCP وتشحن المهارات الرسمية الخاصة بـ Figma إلى جلساتك. تتيح للوكيل قراءة تصاميمك وفهمها وتحويلها إلى كود مباشرة دون نسخ ولصق يدوي، وتُعد المثال المرجعي لبناء إضافات المستوى الأول.",
      benefits: [
        "قراءة تصاميم Figma مباشرة من داخل جلسة OpenCode وتحويلها إلى كود.",
        "تأتي مع مهارات Figma الرسمية المكتوبة مسبقًا فتوفّر عليك كتابة التعليمات.",
        "مرجع عملي لتعلّم بناء إضافات رسمية بنفس نمط فريق OpenCode."
      ],
      usage: [
        "أضف الإضافة ثم افتح جلسة OpenCode في مشروعك.",
        "الصق رابط ملف Figma في مطالبتك واطلب من الوكيل تحويل الإطار المحدد إلى مكوّنات.",
        "استفد من مهارات Figma الجاهزة التي تظهر تلقائيًا ضمن مهارات الوكيل."
      ],
      install: {
        intro: "تُثبَّت الإضافات الرسمية حاليًا من مستودع Git مباشرة وليس من npm:",
        code: "opencode plugin add 'github:anomalyco/opencode#dev::path:packages/plugins/figma'",
        codeType: "bash",
        steps: [
          "يمكن أيضًا تسجيلها في مصفوفة plugins داخل opencode.json بنفس المسار."
        ]
      },
      link: "https://github.com/anomalyco/opencode/tree/dev/packages/plugins",
      author: "Anomaly (فريق OpenCode)",
      tags: ["figma", "design", "mcp", "official"],
      featured: true,
      official: true
    },
    {
      id: "opencode-plugin-cloudflare-artifacts",
      name: "@opencode/plugin-cloudflare-artifacts",
      category: "official",
      tagline: "انشر مخرجات الوكيل إلى Cloudflare Workers مع D1 و KV و R2.",
      description:
        "إضافة رسمية تنشر المخرجات (artifacts) التي ينتجها OpenCode إلى منصة Cloudflare، وتدعم ربط قواعد Dada و KV و R2 ومشغّلات Cron. مثالية لتحويل ما يبنيه الوكيل إلى تطبيق يعمل على الإنترنت خلال دقائق بدلًا من خطوات نشر يدوية.",
      benefits: [
        "نشر فوري لمخرجات الجلسة إلى بنية Cloudflare التحتية العالمية.",
        "استفادة مباشرة من خدمات Workers و D1 و KV و R2 و Cron Triggers.",
        "تجربة نشر متكاملة دون مغادرة واجهة OpenCode."
      ],
      usage: [
        "ثبّت الإضافة واطلب من الوكيل بناء تطبيق أو صفحة ويب.",
        "اطلب نشر المخرجات إلى Cloudflare وسيتولى الوكيل خطوات النشر عبر الإضافة.",
        "اربط موارد Cloudflare الإضافية عند الحاجة (قاعدة بيانات، تخزين، مهام مجدولة)."
      ],
      install: {
        code: "opencode plugin add 'github:anomalyco/opencode#dev::path:packages/plugins/cloudflare-artifacts'",
        codeType: "bash"
      },
      link: "https://github.com/anomalyco/opencode/tree/dev/packages/plugins",
      author: "Anomaly (فريق OpenCode)",
      tags: ["cloudflare", "workers", "deploy", "official"],
      official: true
    },
    {
      id: "opencode-plugin-vercel-artifacts",
      name: "@opencode/plugin-vercel-artifacts",
      category: "official",
      tagline: "انشر مخرجات الوكيل إلى Vercel بضغطة واحدة.",
      description:
        "إضافة رسمية تتيح للوكيل نشر ما يبنيه مباشرة إلى منصة Vercel. عند إنشاء موقع أو تطبيق ويب داخل الجلسة، يمكنك نشره فورًا والحصول على رابط مباشر يعمل على شبكة Vercel دون فتح المتصفح أو أدوات النشر التقليدية.",
      benefits: [
        "نشر فوري للمخرجات إلى Vercel مع رابط مباشر قابل للمشاركة.",
        "إلغاء الحاجة إلى أدوات نشر منفصلة أو خطوات يدوية.",
        "مسار سريع من الفكرة إلى التطبيق المنشور على الإنترنت."
      ],
      usage: [
        "ثبّت الإضافة وابنِ ما تريد داخل جلسة OpenCode.",
        "اطلب من الوكيل نشر المخرجات إلى Vercel.",
        "شارك الرابط الناتج مباشرة مع فريقك أو جمهورك."
      ],
      install: {
        code: "opencode plugin add 'github:anomalyco/opencode#dev::path:packages/plugins/vercel-artifacts'",
        codeType: "bash"
      },
      link: "https://github.com/anomalyco/opencode/tree/dev/packages/plugins",
      author: "Anomaly (فريق OpenCode)",
      tags: ["vercel", "deploy", "frontend", "official"],
      official: true
    },
    {
      id: "opencode-plugin-s3-artifacts",
      name: "@opencode/plugin-s3-artifacts",
      category: "official",
      tagline: "انشر مخرجات الوكيل إلى أي تخزين متوافق مع S3.",
      description:
        "الإضافة الرسمية الرابعة في سلسلة النشر: ترفع مخرجات OpenCode إلى أي مزود تخزين متوافق مع بروتوكول S3 مثل AWS S3 أو Cloudflare R2 أو MinIO. مناسبة للفرق التي تدير بنيتها التحتية الخاصة وتريد الاحتفاظ بمخرجات الوكيل داخلها.",
      benefits: [
        "العمل مع أي مزود تخزين متوافق مع S3 وليس مزودًا واحدًا فقط.",
        "الاحتفاظ بالمخرجات داخل بنيتك التحتية الخاصة للتحكم الكامل.",
        "أتمتة رفع الملفات دون أدوات إضافية."
      ],
      usage: [
        "ثبّت الإضافة وجهّز مفاتيح الوصول إلى التخزين لديك.",
        "اطلب من الوكيل نشر المخرجات إلى الحاوية (Bucket) المحددة.",
        "استخدم الروابط الناتجة أو ادمجها في سير عملك."
      ],
      install: {
        code: "opencode plugin add 'github:anomalyco/opencode#dev::path:packages/plugins/s3-artifacts'",
        codeType: "bash"
      },
      link: "https://github.com/anomalyco/opencode/tree/dev/packages/plugins",
      author: "Anomaly (فريق OpenCode)",
      tags: ["s3", "storage", "deploy", "official"],
      official: true
    },
    {
      id: "opencode-plugin-browser",
      name: "@opencode/plugin-browser",
      category: "official",
      tagline: "متصفح OpenCode الرسمي لتطبيق سطح المكتب.",
      description:
        "إضافة المتصفح الرسمية لتطبيق OpenCode Desktop؛ تمنح الوكيل نافذة متصفح مدمجة يستخدمها لفتح المخرجات ومعاينتها والتفاعل مع الويب أثناء العمل، وتُصدر عبر مدخل gui-experimental الخاص بإضافات سطح المكتب.",
      benefits: [
        "معاينة مباشرة لمخرجات الوكيل داخل تطبيق سطح المكتب.",
        "تكامل الوكيل مع الويب دون مغادرة بيئة العمل.",
        "نموذج رسمي لبناء إضافات سطح المكتب بلوحات وأوامر مخصصة."
      ],
      usage: [
        "ثبّت الإضافة على تطبيق OpenCode Desktop.",
        "ستظهر لوحة المتصفح ضمن إعدادات التطبيق (Settings > Extensions > Plugins).",
        "اطلب من الوكيل فتح رابط أو معاينة مخرجات داخل اللوحة."
      ],
      install: {
        code: "opencode plugin add @opencode/plugin-browser@latest",
        codeType: "bash"
      },
      link: "https://www.npmjs.com/package/@opencode/plugin-browser",
      author: "Anomaly (فريق OpenCode)",
      tags: ["browser", "desktop", "preview", "official"],
      official: true
    },
    {
      id: "oc-plugin-rainbow",
      name: "oc-plugin-rainbow",
      category: "official",
      tagline: "معالجة نصية بألوان قوس قزح تتكيف مع السمة من فريق OpenCode.",
      description:
        "إضافة مثال رسمية من مستودع OpenCode تضيف طبقة معالجة لونية (post-processing) للنص المعروض في واجهة TUI بلون قوس قزح يتفاعل مع السمة الحالية. قيمتها الحقيقية أنها أفضل نقطة بداية لفهم بنية إضافة TUI كاملة بترخيص رسمي وشرح مبسط.",
      benefits: [
        "طريقة مرحة ومريحة للعين في الواجهة النصية.",
        "نموذج تعليمي رسمي لبناء معالجات عرض مخصصة للـ TUI.",
        "تتفاعل تلقائيًا مع ألوان السمة الفعّالة (فاتح أو داكن)."
      ],
      usage: [
        "ثبّت الإضافة من مستودع GitHub الرسمي.",
        "افتح واجهة TUI ولاحظ تأثير المعالجة اللونية على العرض.",
        "افتح كود الإضافة وعدّل ألوانها كتدريب عملي على بناء الإضافات."
      ],
      install: {
        code: "opencode plugin add github:anomalyco/oc-plugin-rainbow",
        codeType: "bash"
      },
      link: "https://github.com/anomalyco/oc-plugin-rainbow",
      author: "Anomaly (فريق OpenCode)",
      tags: ["tui", "colors", "example", "official"],
      official: true
    },
    {
      id: "opencode-plugin",
      name: "@opencode/plugin",
      category: "official",
      tagline: "الحزمة الرسمية لبناء إضافات OpenCode v2 (واجهات التأليف).",
      description:
        "الحزمة الرسمية التي توفر واجهات التأليف (Authoring Interfaces) ودعم محمّل التشغيل لإضافات OpenCode v2. إذا كنت تخطط لبناء إضافتك الخاصة، فهذه نقطة البداية الرسمية: تصنّف الأنواع والواجهات البرمجية التي تستخدمها الإضافات للتسجيل في أدوات الوكيل والأوامر والوكلاء وخوادم MCP ولوحات الواجهة.",
      benefits: [
        "واجهات TypeScript موثقة رسميًا لبناء إضافة متوافقة مع v2.",
        "يضمن توافق إضافتك مع نظام التحميل والتشغيل في الإصدار الثاني.",
        "مرجع واحد موثوق بدل الاعتماد على أمثلة متفرقة."
      ],
      usage: [
        "أنشئ مشروع إضافة جديد واستورد الواجهات من هذه الحزمة.",
        "استخدم @involvex/create-opencode-plugin لتوليد هيكل إضافة جاهز.",
        "سجّل إضافتك في opencode.json تحت مفتاح plugins أو انشرها على npm."
      ],
      install: {
        code: "npm install @opencode/plugin",
        codeType: "bash",
        steps: [
          "للاستخدام داخل إضافتك فقط؛ لا تُضاف هذه الحزمة إلى مصفوفة plugins."
        ]
      },
      link: "https://www.npmjs.com/package/@opencode/plugin",
      author: "Anomaly (فريق OpenCode)",
      tags: ["sdk", "development", "typescript", "official"],
      featured: true,
      official: true
    },
    {
      id: "opencode-sdk",
      name: "@opencode/sdk",
      category: "official",
      tagline: "SDK الرسمي لبناء وكلاء وواجهات مخصصة فوق OpenCode.",
      description:
        "حزمة تطوير البرمجيات الرسمية للإصدار الثاني، وتتيح البناء فوق الخدمة الخلفية لـ OpenCode: بناء وكلاء مخصصين أو واجهات أو أدوات تستفيد من كل قدرات المحرك (الجلسات، الأدوات، النماذج) خارج الواجهة الرسمية. من الأسباب الجوهرية التي جعلت OpenCode 2 منصة وليس مجرد أداة.",
      benefits: [
        "بناء واجهات أو وكلاء مخصصين فوق نفس المحرك الموثوق.",
        "وصول برمجي كامل إلى الجلسات والرسائل والأدوات.",
        "إصدارات رسمية بصيانة مستمرة من نفس فريق المشروع."
      ],
      usage: [
        "ثبّت الحزمة في مشروع Node.js الخاص بك.",
        "اتصل بخدمة OpenCode الخلفية وأنشئ جلسات برمجيًا.",
        "ابنِ واجهتك أو وكيلك المخصص فوق SDK واستفد من مزودي النماذج المدعومين."
      ],
      install: {
        code: "npm install @opencode/sdk",
        codeType: "bash"
      },
      link: "https://github.com/anomalyco/opencode-sdk-js",
      author: "Anomaly (فريق OpenCode)",
      tags: ["sdk", "platform", "api", "official"],
      official: true
    }
  );
})(window.OC_DATA = window.OC_DATA || []);
