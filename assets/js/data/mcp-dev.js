/* ============================================================================
   mcp-dev.js — خوادم MCP لأدوات التطوير والهندسة
   ملاحظة: راجع رابط المصدر دائمًا لأحدث أمر تشغيل موثق لكل خادم.
   ========================================================================== */

(function (registry) {
  registry.push(
    {
      id: "mcp-playwright",
      name: "Playwright MCP",
      category: "mcp",
      tagline: "أتمتة الويب الرسمية من Microsoft عبر لقطات وصول منظمة.",
      description:
        "خادم Microsoft الرسمي لـ Playwright: يمنح الوكيل تحكمًا كاملًا بالمتصفح (فتح صفحات، نقر، ملء، تصوير) معتمدًا على لقطات شجرة الوصول (Accessibility Tree) بدل صور الشاشة؛ ما يجعله أسرع وأدق وأوفر للرموز. المعيار الفعلي لأتمتة الويب عبر MCP.",
      benefits: [
        "أتمتة متصفح موثوقة من Microsoft بتحديثات مستمرة.",
        "استناد إلى بنية الوصول لا لقطات بكسلية: دقة أعلى ورموز أقل.",
        "مناسب للاختبار والتطوير والتكشاف الآلي للويب."
      ],
      usage: [
        "أضف الخادم في opencode.json.",
        "اطلب من الوكيل فتح صفحة والتفاعل معها أو اختبار نموذج.",
        "يمكنه تشخيص أخطاء الواجهة من ملاحظاته الفعلية."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"playwright\": {\n      \"type\": \"local\",\n      \"command\": [\"npx\", \"-y\", \"@playwright/mcp@latest\"],\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json"
      },
      link: "https://github.com/microsoft/playwright-mcp",
      author: "Microsoft (رسمي)",
      tags: ["browser", "playwright", "testing", "automation"],
      featured: true
    },
    {
      id: "mcp-docker",
      name: "Docker MCP",
      category: "mcp",
      tagline: "إدارة حاويات وصور وشبكات Docker من الجلسة.",
      description:
        "خادم شائع لإدارة Docker: سرد الحاويات وتشغيلها وإيقافها وقراءة سجلاتها، وإدارة الصور والأحجام والشبكات. يمنح الوكيل قدرة تشغيل بنيتك التحتية الحاووية وتشخيصها مباشرة بدل نسخ الأوامر يدويًا.",
      benefits: [
        "تشغيل وتشخيص الحاويات بلا حفظ أوامر.",
        "رؤية سجلات الحاويات في سياق الجلسة.",
        "إدارة كاملة للصور والأحجام والشبكات."
      ],
      usage: [
        "أضف الخادم (يتطلب Docker مثبتًا ومتاحًا للمستخدم).",
        "اطلب سرد الحاويات أو قراءة سجلات حاوية معينة.",
        "اطلب بناء صورة أو تشغيل خدمة كاملة."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"docker\": {\n      \"type\": \"local\",\n      \"command\": [\"uvx\", \"mcp-server-docker\"],\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json",
        steps: ["راجع مستودع الخادم لأحدث أمر تشغيل موثق."]
      },
      link: "https://github.com/ckreiling/mcp-server-docker",
      author: "ckreiling",
      tags: ["docker", "containers", "devops", "logs"]
    },
    {
      id: "mcp-docker-hub",
      name: "Docker Hub MCP",
      category: "mcp",
      tagline: "بحث المستودعات والصور في Docker Hub رسميًا.",
      description:
        "الخادم الرسمي من Docker للتعامل مع Docker Hub: البحث عن الصور ومستودعاتها وتقييماتها وسحب بياناتها. يفيد عند اختيار صور أساس مناسبة أو التحقق من مدى موثوقية صورة ما.",
      benefits: [
        "بحث رسمي داخل Docker Hub من الجلسة.",
        "معلومات الموثوقية للأطراف ناقصي الثقة بالصور.",
        "خادم رسمي من Docker نفسها."
      ],
      usage: [
        "أضف الخادم ثم اطلب البحث عن صورة معينة.",
        "اسأل عن أفضل صورة أساس لحالتك.",
        "يقارن الخادم التقييمات والبيانات ليعطيك إجابة موثقة."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"docker-hub\": {\n      \"type\": \"local\",\n      \"command\": [\"docker\", \"run\", \"-i\", \"--rm\", \"ghcr.io/docker/hub-mcp\"],\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json",
        steps: ["راجع مستودع الخادم لأحدث أمر تشغيل موثق."]
      },
      link: "https://github.com/docker/hub-mcp",
      author: "Docker (رسمي)",
      tags: ["docker", "hub", "images", "search"]
    },
    {
      id: "mcp-jetbrains",
      name: "JetBrains MCP Proxy",
      category: "mcp",
      tagline: "تحكم كامل في بيئات تطوير JetBrains من الوكيل.",
      description:
        "خادم JetBrains الرسمي: يربط الوكيل ببيئة تطوير JetBrains النشطة (IntelliJ و PyCharm و WebStorm وغيرها) فيستطيع فتح ملفات وقراءة سياق المشروع واستخدام قدرات IDE نفسها. جسر قوي لمن يعمل داخل JetBrains ويريد وكيلًا يرى ما يراه.",
      benefits: [
        "الوكيل يرى مشروعك كما يراه IDE بالضبط.",
        "استفادة من قدرات التحليل المدمجة في JetBrains.",
        "رسمي من JetBrains بحد ذاته ضمان جودة."
      ],
      usage: [
        "ثبّت إضافة JetBrains MCP داخل بيئة التطوير.",
        "أضف الخادم في opencode.json.",
        "اطلب من الوكيل العمل على المشروع المفتوح في IDE."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"jetbrains\": {\n      \"type\": \"local\",\n      \"command\": [\"npx\", \"-y\", \"@jetbrains/mcp-proxy\"],\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json",
        steps: ["يتطلب تثبيت إضافة mcpProxy داخل بيئة JetBrains أولًا؛ راجع المستودع."]
      },
      link: "https://github.com/JetBrains/mcpProxy",
      author: "JetBrains (رسمي)",
      tags: ["jetbrains", "ide", "intellij", "proxy"]
    },
    {
      id: "mcp-language-server",
      name: "Language Server MCP",
      category: "mcp",
      tagline: "قدرات LSP الكاملة للانتقال التعليمي داخل الكود.",
      description:
        "يربط الوكيل بخوادم اللغة (LSP): انتقال للتعريف، إيجاد المراجع، إعادة التسمية الآمنة، وتشخيصات حية. يرتفع فهم الوكيل لمشاريعك الكبيرة بشكل ملموس لأنه يتنقل في الكود كما يفعل IDE.",
      benefits: [
        "انتقال للتعريف والمراجع بدقة LSP الحقيقية.",
        "إعادة تسمية آمنة عبر المشروع كله.",
        "تشخيصات حية بدل تخمين من قراءة نصية."
      ],
      usage: [
        "أضف الخادم وحدد خادم اللغة المناسب لمشروعك.",
        "اطلب من الوكيل استكشاف مكان استخدام دالة معينة.",
        "استفد من دقته في المشاريع الضخمة."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"language-server\": {\n      \"type\": \"local\",\n      \"command\": [\"uvx\", \"mcp-language-server\", \"--workspace\", \"/path/to/project\"],\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json",
        steps: ["راجع المستودع لقائمة خوادم اللغة المدعومة وطريقة تمريرها."]
      },
      link: "https://github.com/isaacphi/mcp-language-server",
      author: "isaacphi",
      tags: ["lsp", "ide", "navigation", "refactoring"]
    },
    {
      id: "mcp-code-runner",
      name: "Code Runner MCP",
      category: "mcp",
      tagline: "تشغيل شيفيرات لغات متعددة داخل بيئات Docker معزولة.",
      description:
        "خادم يتيح للوكيل تشغيل أكوار بلغات مختلفة داخل حاويات Docker معزولة محليًا؛ ممتاز لتجريب أجزاء سريعة أو اختبار خوارزميات بلا تلويث نظامك بأي بيئات تشغيل.",
      benefits: [
        "تشغيل معزول آمن داخل Docker.",
        "دعم لغات متعددة من خادم واحد.",
        "مثالي لتجارب سريعة قبل الدمج."
      ],
      usage: [
        "أضف الخادم (يتطلب Docker).",
        "اطلب من الوكيل تجريب جزء كود بلغة معينة.",
        "سيشغله داخل بيئة معزولة ويعيد لك النتيجة."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"code-runner\": {\n      \"type\": \"local\",\n      \"command\": [\"npx\", \"-y\", \"mcp-code-runner\"],\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json",
        steps: ["راجع مستودع الخادم لأحدث أمر تشغيل موثق."]
      },
      link: "https://github.com/axliupore/mcp-code-runner",
      author: "axliupore",
      tags: ["code", "runner", "docker", "sandbox"]
    },
    {
      id: "mcp-task-master",
      name: "Task Master AI",
      category: "mcp",
      tagline: "مدير مهام ذكي يحول مستندات PRD إلى خطط عمل قابلة للتنفيذ.",
      description:
        "أداة شهيرة لإدارة مهام الوكلاء: تحلل مستند المتطلبات (PRD) وتقسمه إلى مهام وفرعيات مرتبة بالاعتماديات، وتتابع حالة كل مهمة عبر الجلسات، وتدعم عدة مزودي نماذج. يجعل المشاريع الكبيرة منظمة بدل جلسات فوضوية.",
      benefits: [
        "تحويل PRD إلى خطة مهام مرتبة بالاعتماديات.",
        "استمرارية المهام عبر الجلسات.",
        "أوامر غنية لإنشاء وتحديث وتوسيع المهام."
      ],
      usage: [
        "أضف الخادم مع مفاتيح المزودين لديك.",
        "اطلب تحليل مستند PRD وبناء قائمة المهام.",
        "نفذ مهمة تلو الأخرى وسيحدث الحالة تلقائيًا."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"taskmaster-ai\": {\n      \"type\": \"local\",\n      \"command\": [\"npx\", \"-y\", \"task-master-ai\"],\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json",
        steps: ["يتطلب مفاتيح مزودي نماذج؛ راجع المستودع لقائمة المتغيرات المطلوبة."]
      },
      link: "https://github.com/eyaltoledano/claude-task-master",
      author: "eyaltoledano",
      tags: ["tasks", "planning", "prd", "project-management"]
    },
    {
      id: "mcp-shrimp-task-manager",
      name: "Shrimp Task Manager",
      category: "mcp",
      tagline: "إدارة مهام للوكلاء مع ذاكرة وتأمل ذاتي واعتماديات.",
      description:
        "مدير مهام ذكي شامل للوكلاء: تخزين دائم للمهام، وتخطيط بالاعتماديات، وتحليل ذكي وتأمل ذاتي بعد كل مهمة، وتقسيم معقد لتوصيف المهمة. مشروع صيني نشط تحول إلى أحد أدوات التنظيم المفضلة للمجتمع.",
      benefits: [
        "ذاكرة مهام دائمة عبر الجلسات.",
        "تأمل ذاتي يحسن جودة المخرجات تدريجيًا.",
        "تقسيم مهام معقد ذكي واعتماديات واضحة."
      ],
      usage: [
        "أضف الخادم في تهيئتك.",
        "ابدأ بوصف المشروع ودعه يبني خطة المهام.",
        "نفذ وعالج وتابع عبر أوامره الغنية."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"shrimp-task-manager\": {\n      \"type\": \"local\",\n      \"command\": [\"npx\", \"-y\", \"mcp-shrimp-task-manager\"],\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json"
      },
      link: "https://github.com/cjo4m06/mcp-shrimp-task-manager",
      author: "cjo4m06",
      tags: ["tasks", "planning", "memory", "reflection"]
    },
    {
      id: "mcp-storybook",
      name: "Storybook MCP",
      category: "mcp",
      tagline: "كتابة اختبارات قصص مكوناتك وفحصها في Storybook.",
      description:
        "خادم رسمي من فريق Storybook: يساعد الوكيل على كتابة قصص (Stories) لمكوناتك واختبارها داخل بيئة Storybook، فيتأكد أن كل مكون واجهته يعمل قبل الدمج. يرفع موثوقية واجهاتك الأمامية.",
      benefits: [
        "قصص Storybook مكتوبة باحتراف من أول مرة.",
        "اختبار حي لكل مكون عبر حالاته.",
        "خادم رسمي مدعوم من فريق Storybook نفسه."
      ],
      usage: [
        "أضف الخادم في مشروع فيه Storybook.",
        "اطلب كتابة قصة لمكون معين.",
        "اطلب فحص المكون في وضعياته المختلفة."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"storybook\": {\n      \"type\": \"local\",\n      \"command\": [\"npx\", \"storybook@latest\", \"mcp@latest\"],\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json",
        steps: ["يتطلب مشروعًا فيه Storybook مفعلة؛ راجع المستودع للتفاصيل."]
      },
      link: "https://github.com/storybookjs/storybook/tree/next/code/addons/mcp",
      author: "Storybook (رسمي)",
      tags: ["storybook", "testing", "components", "frontend"]
    },
    {
      id: "mcp-next-devtools",
      name: "Next.js DevTools MCP",
      category: "mcp",
      tagline: "تشخيص فوري لمشروعات Next.js أثناء التطوير من Vercel.",
      description:
        "خادم Vercel الرسمي لتطوير Next.js: يمنح الوكيل قراءة تشخيصات وقت التشغيل، وفحص المسارات وسجل خادم التطوير، وإرشادات الترقية إلى أحدث إصدارات Next.js. رفيق مثالي لمن يطور على Next.",
      benefits: [
        "رؤية أخطاء وقت التشغيل الحقيقية أثناء التطوير.",
        "دعم رسمي من Vercel لمنظومة Next.js.",
        "إرشاد ترقية موثق بدل تخمين الوكيل."
      ],
      usage: [
        "أضف الخادم في مشروع Next.js.",
        "شغّل خادم التطوير واطلب تشخيص أي خطأ.",
        "اطلب إرشاد الترقية عند التحديث للنسخ الأحدث."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"next-devtools\": {\n      \"type\": \"local\",\n      \"command\": [\"npx\", \"-y\", \"next-devtools-mcp@latest\"],\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json",
        steps: ["راجع مستودع الخادم لأحدث أمر تشغيل موثق."]
      },
      link: "https://github.com/vercel/next-devtools-mcp",
      author: "Vercel (رسمي)",
      tags: ["nextjs", "vercel", "diagnostics", "frontend"]
    },
    {
      id: "mcp-shadcn",
      name: "shadcn/ui MCP",
      category: "mcp",
      tagline: "وصول كامل لمكونات shadcn/ui الرسمية وبياناتها.",
      description:
        "خادم يمنح الوكيل وصولًا إلى مكتبة shadcn/ui الشهيرة: معطيات المكونات والقوالب والنماذج التوضيحية وأفضل ممارسات التركيب؛ فيبني الوكيل واجهات بمكونات موثوقة ومتطابقة للتوثيق بدل اختراع مكوّنات من عنده.",
      benefits: [
        "مكونات مطابقة للتوثيق الرسمي دائمًا.",
        "وصول لقوالب جاهزة وأمثلة حية.",
        "بناء واجهات أسرع بجودة موحدة."
      ],
      usage: [
        "أضف الخادم في مشروع React/Next فيه shadcn.",
        "اطلب بناء واجهة مستخدم بمكونات المكتبة.",
        "اسأله عن خصائص أي مكون عند الحاجة."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"shadcn-ui\": {\n      \"type\": \"local\",\n      \"command\": [\"npx\", \"-y\", \"shadcn-ui-mcp-server\"],\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json",
        steps: ["راجع مستودع الخادم لأحدث أمر تشغيل موثق."]
      },
      link: "https://github.com/Jpisnice/shadcn-ui-mcp-server",
      author: "Jpisnice",
      tags: ["shadcn", "react", "ui", "components"]
    },
    {
      id: "mcp-magic",
      name: "Magic MCP",
      category: "mcp",
      tagline: "توليد واجهات ملهمة بأسلوب مهندسي التصميم في 21st.dev.",
      description:
        "خادم من 21st.dev يمنح الوكيل القدرة على توليد مكونات واجهة أنيقة مستوحاة من أعمال مهندسي التصميم الحقيقيين على منصة 21st.dev؛ مخرجات واجهة عصرية بدل الأشكال المملة المعتادة من النماذج.",
      benefits: [
        "واجهات بأسلوب تصميم احترافي حديث.",
        "مستوحاة من مكونات منصة 21st.dev الشهيرة.",
        "رفع مستوى جمال المنتج النهائي فورًا."
      ],
      usage: [
        "أضف الخادم مع مفتاح API الخاص بك.",
        "اطلب تصميم صفحة أو مكوّن بأسلوب معين.",
        "حصل على كود واجهة عصري جاهز للدمج."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"magic\": {\n      \"type\": \"local\",\n      \"command\": [\"npx\", \"-y\", \"@21st-dev/magic@latest\"],\n      \"environment\": { \"TWENTY_FIRST_API_KEY\": \"your_key\" },\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json",
        steps: ["راجع مستودع الخادم للحصول على المفتاح وأحدث أمر تشغيل."]
      },
      link: "https://github.com/21st-dev/Magic-MCP",
      author: "21st.dev",
      tags: ["ui", "design", "frontend", "components"]
    },
    {
      id: "mcp-openapi",
      name: "OpenAPI MCP",
      category: "mcp",
      tagline: "حول أي REST API بمواصفة OpenAPI إلى أدوات للوكيل.",
      description:
        "خادم ذكي يقرأ مواصفة OpenAPI لأي خدمة ويحول عملياتها إلى أدوات MCP جاهزة؛ فيستطيع الوكيل استدعاء أي API مباشرة بلا كتابة كود تكامل. حل عملي للتعامل مع عشرات واجهات API الداخلية والخارجية.",
      benefits: [
        "أي REST API يصبح أدوات جاهزة في دقائق.",
        "بلا كتابة تكامل مخصص لكل واجهة.",
        "مناسب للفرق مع عشرات الخدمات الداخلية."
      ],
      usage: [
        "جهّز ملف/رابط مواصفة OpenAPI للخدمة.",
        "أضف الخادم ممررًا عنوان المواصفة.",
        "اطلب من الوكيل استدعاء أي عملية من الخدمة."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"openapi\": {\n      \"type\": \"local\",\n      \"command\": [\"npx\", \"-y\", \"@moonshotfarm/openapi-mcp-server\"],\n      \"environment\": { \"OPENAPI_SPEC_URL\": \"https://api.example.com/openapi.json\" },\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json",
        steps: ["راجع مستودع الخادم لأحدث أمر تشغيل موثق."]
      },
      link: "https://github.com/snaggle-ai/openapi-mcp-server",
      author: "snaggle-ai",
      tags: ["openapi", "rest", "api", "integration"]
    },
    {
      id: "mcp-kubernetes",
      name: "Kubernetes MCP",
      category: "mcp",
      tagline: "تشغيل العمليات على عناقيد Kubernetes من الجلسة.",
      description:
        "خادم شائع لـ Kubernetes: عرض Pods و Deployments والخدمات، وفحص السجلات، وتطبيق التغييرات على العنقود. يمنح الوكيل إمكانية التشخيص والعمل على بيئات K8s مباشرة بدل أدوات CLI منفصلة.",
      benefits: [
        "تشخيص حالات العنقود من داخل الجلسة.",
        "قراءة سجلات أي Pod عند المشاكل.",
        "عمليات عرض وتعديل على مختلف الموارد."
      ],
      usage: [
        "أضف الخادم مع إعدادات الوصول للعنقود (kubeconfig).",
        "اطلب عرض حالة النشر أو سجلات Pod معين.",
        "اسأله لتشخيص مشكلة عدم جاهزية الخدمات."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"kubernetes\": {\n      \"type\": \"local\",\n      \"command\": [\"npx\", \"-y\", \"mcp-server-kubernetes\"],\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json",
        steps: ["راجع مستودع الخادم لأحدث أمر تشغيل موثق."]
      },
      link: "https://github.com/Flux159/mcp-server-kubernetes",
      author: "Flux159",
      tags: ["kubernetes", "k8s", "devops", "cluster"]
    },
    {
      id: "mcp-terraform",
      name: "Terraform MCP",
      category: "mcp",
      tagline: "تحليل الوحدات والمزودات والمخططات رسميًا من HashiCorp.",
      description:
        "خادم HashiCorp الرسمي لـ Terraform: استكشاف الوحدات في Terraform Registry، وتحليل المزودات ومخططاتها ومتغيراتها، والمساعدة في كتابة البنية التحتية ككود بمعرفة محدثة بالتوثيق الفعلي.",
      benefits: [
        "معرفة محدثة بمزودات Terraform ووحداتها.",
        "خادم رسمي من HashiCorp نفسها.",
        "أقل أخطاء في كتابة مخططات البنية التحتية."
      ],
      usage: [
        "أضف الخادم (مع توكن Terraform Cloud إن لزم).",
        "اطلب تحليل وحدة أو كتابة مورد لمزود معين.",
        "استفد من اقتراحاته في مراجعة المخططات."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"terraform\": {\n      \"type\": \"local\",\n      \"command\": [\"docker\", \"run\", \"-i\", \"--rm\", \"-e\", \"TF_API_TOKEN\", \"ghcr.io/hashicorp/terraform-mcp-server\"],\n      \"environment\": { \"TF_API_TOKEN\": \"your_token\" },\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json",
        steps: ["راجع مستودع الخادم لأحدث أمر تشغيل موثق."]
      },
      link: "https://github.com/hashicorp/terraform-mcp-server",
      author: "HashiCorp (رسمي)",
      tags: ["terraform", "iac", "infrastructure", "hashicorp"]
    },
    {
      id: "mcp-circleci",
      name: "CircleCI MCP",
      category: "mcp",
      tagline: "تشخيص فشل البناء وإصلاحه من داخل CircleCI رسميًا.",
      description:
        "خادم CircleCI الرسمي: يقرأ حالة خطوط البناء وفشلها وسبب الفشل بالتفصيل، ويقدم للوكيل السياق الكافي لإصلاح المشكلة من الكود مباشرة. سير عمل ممتاز: فشل بناء يتحول إلى إصلاح في جلسة واحدة.",
      benefits: [
        "فهم فوري لسبب فشل أي خط بناء.",
        "خادم رسمي من CircleCI بتحديثات مستمرة.",
        "توفير وقت التنقل بين اللوحات والسجلات."
      ],
      usage: [
        "أضف الخادم مع توكن CircleCI API الخاص بمشروعك.",
        "اطلب فحص آخر فشل بناء وشرحه.",
        "كلّف الوكيل بإصلاح السبب من الكود."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"circleci\": {\n      \"type\": \"local\",\n      \"command\": [\"npx\", \"-y\", \"mcp-server-circleci\"],\n      \"environment\": { \"CIRCLECI_TOKEN\": \"your_token\" },\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json",
        steps: ["راجع مستودع الخادم لأحدث أمر تشغيل موثق."]
      },
      link: "https://github.com/CircleCI-Public/mcp-server-circleci",
      author: "CircleCI (رسمي)",
      tags: ["circleci", "ci", "build", "pipeline"]
    },
    {
      id: "mcp-buildkite",
      name: "Buildkite MCP",
      category: "mcp",
      tagline: "خطوط البناء وفشلها في Buildkite رسميًا داخل الجلسة.",
      description:
        "خادم Buildkite الرسمي: إدارة خطوط البناء ومراقبة تشغيلاتها وتشخيص الفشل بالتفصيل. رفيق عملي لفرق تستخدم Buildkite وتريد أن يتكامل وكيلها مع سير CI/CD الخاص بها بسلاسة.",
      benefits: [
        "خادم رسمي من Buildkite.",
        "تشخيص فشل البناء بسياق كامل للوكيل.",
        "متابعة خطوط وأنابيب البناء من الجلسة."
      ],
      usage: [
        "أضف الخادم مع توكن Buildkite API.",
        "اطلب عرض حالة الأنابيب أو تشخيص فشل.",
        "دعه يقترح الإصلاح المناسب من الكود."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"buildkite\": {\n      \"type\": \"local\",\n      \"command\": [\"npx\", \"-y\", \"@buildkite/mcp-server\"],\n      \"environment\": { \"BUILDKITE_API_TOKEN\": \"your_token\" },\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json",
        steps: ["راجع مستودع الخادم لأحدث أمر تشغيل موثق."]
      },
      link: "https://github.com/buildkite/buildkite-mcp-server",
      author: "Buildkite (رسمي)",
      tags: ["buildkite", "ci", "pipeline", "devops"]
    },
    {
      id: "mcp-git-docs",
      name: "Git Docs MCP",
      category: "mcp",
      tagline: "توثيق فوري لأي مستودع GitHub عند الحاجة.",
      description:
        "خادم ذكي يجلب التوثيق المحدث لأي مستودع أو مشروع على GitHub عند الطلب؛ بدل اعتماد الوكيل على بيانات تدريبه القديمة، يقرأ README ووثائق المشروع الفعلية ويعطيك إجابات دقيقة.",
      benefits: [
        "توثيق محدث لأي مستودع حسب الطلب.",
        "إنهاء مشكلة المعلومات القديمة في النماذج.",
        "مفيد جدًا مع المكتبات سريعة التغير."
      ],
      usage: [
        "أضف الخادم في تهيئتك.",
        "اسأل عن أي مكتبة باسم مستودعها.",
        "سيجلب توثيقها الحقيقي ويجيب بناء عليه."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"git-docs\": {\n      \"type\": \"local\",\n      \"command\": [\"npx\", \"-y\", \"git-mcp\"],\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json",
        steps: ["راجع مستودع الخادم لأحدث أمر تشغيل موثق."]
      },
      link: "https://github.com/idosal/git-mcp",
      author: "idosal",
      tags: ["docs", "github", "documentation", "on-demand"]
    },
    {
      id: "mcp-grafana",
      name: "Grafana MCP",
      category: "mcp",
      tagline: "بحث اللوحات وتحقيق الحوادث من Grafana رسميًا.",
      description:
        "خادم Grafana الرسمي: البحث في اللوحات والتحقيق في الحوادث (Incidents) واستعلام مصادر البيانات والتعامل مع تنبيهات الاصطناعي المتوافقة. يمنح الوكيل رؤية كاملة لمراقبة أنظمتك.",
      benefits: [
        "استعلام المراقبة من داخل الجلسة.",
        "خادم رسمي من Grafana Labs.",
        "تحقيق أسرع في الحوادث بسياق حي."
      ],
      usage: [
        "أضف الخادم مع عنوان وخدمة Grafana وتوكن الخدمة.",
        "اطلب البحث عن لوحة أو استعلام مصدر بيانات.",
        "استخدمه في تحليل الحوادث لحظة حدوثها."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"grafana\": {\n      \"type\": \"local\",\n      \"command\": [\"npx\", \"-y\", \"mcp-grafana\"],\n      \"environment\": { \"GRAFANA_URL\": \"https://grafana.example.com\", \"GRAFANA_API_KEY\": \"your_key\" },\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json",
        steps: ["راجع مستودع الخادم لأحدث أمر تشغيل موثق."]
      },
      link: "https://github.com/grafana/mcp-grafana",
      author: "Grafana (رسمي)",
      tags: ["grafana", "monitoring", "observability", "dashboards"]
    },
    {
      id: "mcp-prometheus",
      name: "Prometheus MCP",
      category: "mcp",
      tagline: "استعلام وتحليل مقاييس Prometheus من الجلسة.",
      description:
        "خادم للتعامل مع Prometheus: بناء استعلامات PromQL وتنفيذها وتحليل المقاييس والسلاسل الزمنية وكل حالة الأنظمة. مع خادم Grafana يشكل ثنائية مراقبة كاملة داخل جلسة الوكيل: المقاييس واللوحات في متناول واحد.",
      benefits: [
        "استعلامات PromQL مباشرة من الوكيل.",
        "تحليل المقاييس والتنبيهات بسياق حي.",
        "تكميل مثالي لخادم Grafana الرسمي."
      ],
      usage: [
        "أضف الخادم مع عنوان Prometheus لديك.",
        "اطلب استعلام مقياس معين أو تحليل حالة النظام.",
        "استخدم نتائجه لتشخيص مشاكل الأداء من الكود."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"prometheus\": {\n      \"type\": \"local\",\n      \"command\": [\"npx\", \"-y\", \"prometheus-mcp-server\"],\n      \"environment\": { \"PROMETHEUS_URL\": \"http://localhost:9090\" },\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json",
        steps: ["راجع مستودع الخادم لأحدث أمر تشغيل موثق."]
      },
      link: "https://github.com/pab1it0/prometheus-mcp-server",
      author: "pab1it0",
      tags: ["prometheus", "metrics", "monitoring", "promql"]
    }
  );
})(window.OC_DATA = window.OC_DATA || []);
