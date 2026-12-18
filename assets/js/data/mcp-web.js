/* ============================================================================
   mcp-web.js — خوادم MCP للبحث والويب والمتصفحات
   ========================================================================== */

(function (registry) {
  registry.push(
    {
      id: "mcp-tavily",
      name: "Tavily MCP",
      category: "mcp",
      tagline: "بحث الويب الأمثل للوكلاء من Tavily بشكل رسمي.",
      description:
        "خادم Tavily الرسمي: محرك بحث مصمم خصيصًا للوكلاء الذكيين يعيد نتائج نظيفة ومنظمة وموثقة المصادر، مع أدوات استخراج وزحف وبحث عميق. أحد أشهر خيارات البحث الافتراضية في منظومة MCP، وله خطة مجانية سخية.",
      benefits: [
        "نتائج بحث مصممة أصلًا لاستهلاك الوكلاء.",
        "أدوات بحث واستخراج وزحف وبحث عميق موحدة.",
        "خطة مجانية تكفي للاستخدام الشخصي."
      ],
      usage: [
        "احصل على مفتاح Tavily API المجاني.",
        "أضف الخادم مع المفتاح.",
        "اطلب من الوكيل البحث عن معلومات حديثة مع المصادر."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"tavily\": {\n      \"type\": \"local\",\n      \"command\": [\"npx\", \"-y\", \"tavily-mcp@latest\"],\n      \"environment\": { \"TAVILY_API_KEY\": \"your_key\" },\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json"
      },
      link: "https://github.com/tavily-ai/tavily-mcp",
      author: "Tavily (رسمي)",
      tags: ["search", "web", "research", "crawl"],
      featured: true
    },
    {
      id: "mcp-exa",
      name: "Exa MCP",
      category: "mcp",
      tagline: "بحث الويب الدلالي العصبي من Exa رسميًا.",
      description:
        "خادم Exa الرسمي للبحث الدلالي: يجد نتائج حسب المعنى لا الكلمات فقط، ما يجعله ممتازًا للبحث العملي والتوثيق والأبحاث المفاهيمية. محرك عصبي حقيقي بديل للبحث الكلماتي التقليدي.",
      benefits: [
        "بحث دلالي يفهم قصدك لا كلماتك فقط.",
        "خادم رسمي من Exa.",
        "قوي في البحث البحثي والتوثيقي."
      ],
      usage: [
        "احصل على مفتاح Exa API.",
        "أضف الخادم مع المفتاح.",
        "اطلب بحثًا دلاليًا عن مفاهيم أو حلول."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"exa\": {\n      \"type\": \"local\",\n      \"command\": [\"npx\", \"-y\", \"exa-mcp-server\"],\n      \"environment\": { \"EXA_API_KEY\": \"your_key\" },\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json"
      },
      link: "https://github.com/exa-labs/exa-mcp-server",
      author: "Exa (رسمي)",
      tags: ["search", "semantic", "neural", "research"]
    },
    {
      id: "mcp-firecrawl",
      name: "Firecrawl MCP",
      category: "mcp",
      tagline: "تحويل أي موقع كامل إلى بيانات نظيفة قابلة للتوظيف.",
      description:
        "خادم Firecrawl الرسمي: بحث وزحف وتحويل المواقع إلى Markdown نظيف واستخراج بيانات منظمة ورسم خرائط المواقع بالكامل. أداة الوكالة الأشهر لكل ما يتعلق بتحويل محتوى الويب إلى معرفة قابلة للاستخدام.",
      benefits: [
        "زحف مواقع كاملة مع تحويل لـ Markdown نظيف.",
        "استخراج بيانات منظمة من صفحات مبعثرة.",
        "خادم رسمي من فريق Firecrawl."
      ],
      usage: [
        "احصل على مفتاح Firecrawl API.",
        "أضف الخادم مع المفتاح.",
        "اطلب زحف موقع أو استخراج بيانات محددة."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"firecrawl\": {\n      \"type\": \"local\",\n      \"command\": [\"npx\", \"-y\", \"firecrawl-mcp\"],\n      \"environment\": { \"FIRECRAWL_API_KEY\": \"your_key\" },\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json"
      },
      link: "https://github.com/firecrawl/firecrawl-mcp-server",
      author: "Firecrawl (رسمي)",
      tags: ["crawl", "scrape", "markdown", "extraction"],
      featured: true
    },
    {
      id: "mcp-kagi",
      name: "Kagi MCP",
      category: "mcp",
      tagline: "بحث عالي الجودة بلا إعلانات من Kagi رسميًا.",
      description:
        "خادم Kagi الرسمي لمحرك البحث المميز: نتائج عالية الجودة بلا إعلانات ولا تحسينات رخيصة. لمن يملك اشتراك Kagi، يمنح وكيلك أعلى جودة بحث متاحة مقابل سعر رمزي.",
      benefits: [
        "جودة نتائج هي الأعلى في فئتها.",
        "بلا إعلانات ولا ضجيج تجاري.",
        "خادم رسمي من Kagi."
      ],
      usage: [
        "امتلك اشتراك Kagi نشطًا.",
        "أضف الخادم مع مفتاحك من إعدادات Kagi.",
        "اطلب بحثًا جادًا عن أي موضوع تقني."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"kagi\": {\n      \"type\": \"local\",\n      \"command\": [\"npx\", \"-y\", \"@kagisearch/kagimcp\"],\n      \"environment\": { \"KAGI_API_KEY\": \"your_key\" },\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json",
        steps: ["راجع مستودع الخادم لأحدث أمر تشغيل موثق."]
      },
      link: "https://github.com/kagisearch/kagimcp",
      author: "Kagi (رسمي)",
      tags: ["search", "kagi", "quality", "premium"]
    },
    {
      id: "mcp-duckduckgo",
      name: "DuckDuckGo MCP",
      category: "mcp",
      tagline: "بحث ويب مجاني بلا مفاتيح ولا حسابات.",
      description:
        "خادم بحث بسيط عبر DuckDuckGo بلا أي مفتاح API ولا تسجيل؛ خيار البداية الأسرع لمن يريد بحثًا فوريًا في تهيئة وكيله دون التسجيل في أي خدمة.",
      benefits: [
        "بلا مفاتيح ولا حسابات؛ يعمل فورًا.",
        "بحث ويب مع جلب المحتوى وتحليله.",
        "خيار ممتاز للتجريب قبل الاشتراكات."
      ],
      usage: [
        "أضف الخادم مباشرة بلا أي إعداد.",
        "اطلب من الوكيل البحث الفوري عن أي موضوع.",
        "استخدمه كبحث افتراضي مجاني دائم."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"duckduckgo\": {\n      \"type\": \"local\",\n      \"command\": [\"uvx\", \"duckduckgo-mcp-server\"],\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json",
        steps: ["راجع مستودع الخادم لأحدث أمر تشغيل موثق."]
      },
      link: "https://github.com/nickclyde/duckduckgo-mcp-server",
      author: "nickclyde",
      tags: ["search", "free", "no-key", "web"]
    },
    {
      id: "mcp-searxng",
      name: "SearXNG MCP",
      category: "mcp",
      tagline: "بحث ميتا ذاتي الاستضافة بلا مفاتيح ولا تتبع.",
      description:
        "خادم يتصل بمحرك SearXNG مفتوح المصدر لتجميع النتائج من عدة محركات بحث بخصوصية كاملة. لمن يستضيف SearXNG خاصته أو يستخدم مثيلًا عامًا، يحصل على بحث حر بلا أي مفاتيح ولا تتبع.",
      benefits: [
        "خصوصية كاملة وبلا تتبع ولا مفاتيح.",
        "نتائج مجمعة من عدة محركات.",
        "يمكن استضافته ذاتيًا بسهولة."
      ],
      usage: [
        "جهّز مثيل SearXNG (خاص بك أو عام).",
        "أضف الخادم مع عنوان المثيل.",
        "اطلب بحثًا خاصًا وآمنًا من الجلسة."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"searxng\": {\n      \"type\": \"local\",\n      \"command\": [\"npx\", \"-y\", \"mcp-searxng\"],\n      \"environment\": { \"SEARXNG_URL\": \"https://your-instance\" },\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json",
        steps: ["راجع مستودع الخادم لأحدث أمر تشغيل موثق."]
      },
      link: "https://github.com/ihor-sokoliuk/mcp-searxng",
      author: "Ihor-Sokoliuk",
      tags: ["search", "searxng", "privacy", "self-hosted"]
    },
    {
      id: "mcp-browserless",
      name: "Browserless MCP",
      category: "mcp",
      tagline: "أتمتة متصفح سحابية قوية عبر Browserless.",
      description:
        "خادم يستخدم منصة Browserless السحابية لأتمتة متصفحات قوية وقابلة للتوسع: تصوير صفحات، توليد PDF، زحف JS ثقيل، وغيرها من مهام المتصفح الشاقة عبر خدمة مُدارة.",
      benefits: [
        "أتمتة سحابية بلا صيانة متصفحات محلية.",
        "مثالي للمهام الشاقة ومتعددة الصفحات.",
        "يعالج مواقع JS الثقيلة بثبات."
      ],
      usage: [
        "احصل على مفتاح Browserless API.",
        "أضف الخادم مع المفتاح.",
        "اطلب تصوير موقع أو زحف محتوى ديناميكي."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"browserless\": {\n      \"type\": \"local\",\n      \"command\": [\"npx\", \"-y\", \"@browserlesshq/browserless-mcp\"],\n      \"environment\": { \"BROWSERLESS_API_KEY\": \"your_key\" },\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json",
        steps: ["راجع مستودع الخادم لأحدث أمر تشغيل موثق."]
      },
      link: "https://github.com/browserless/browserless-mcp",
      author: "browserless",
      tags: ["browser", "cloud", "pdf", "screenshots"]
    },
    {
      id: "mcp-browserbase",
      name: "Browserbase MCP",
      category: "mcp",
      tagline: "متصفحات سحابية مُدارة للوكلاء من Browserbase.",
      description:
        "خادم Browserbase الرسمي: تشغيل متصفحات سحابية معزولة مخصصة للوكلاء؛ جلسات مستقرة قابلة للتوسع مع جلسات مخفية الهوية. الطريق الاحترافي لأتمتة الويب واسعة النطاق من نوع Stealth.",
      benefits: [
        "متصفحات سحابية مُدارة بلا صيانة.",
        "جلسات مخفية الهوية (Stealth) مدمجة.",
        "خادم رسمي من Browserbase."
      ],
      usage: [
        "احصل على مفاتيح Browserbase API.",
        "أضف الخادم مع المفاتيح.",
        "اطلب أتمتة صفحات أو اختبار تدفقات كاملة."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"browserbase\": {\n      \"type\": \"local\",\n      \"command\": [\"npx\", \"-y\", \"@browserbasehq/mcp-server-browserbase\"],\n      \"environment\": { \"BROWSERBASE_API_KEY\": \"your_key\", \"BROWSERBASE_PROJECT_ID\": \"your_project\" },\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json"
      },
      link: "https://github.com/browserbase/mcp-server-browserbase",
      author: "Browserbase (رسمي)",
      tags: ["browser", "cloud", "stealth", "automation"]
    },
    {
      id: "mcp-lightpanda",
      name: "Lightpanda MCP",
      category: "mcp",
      tagline: "متصفح headless خفيف جدًا مصمم خصيصًا للوكلاء.",
      description:
        "متصفح Lightpanda مفتوح المصدر مبني بلغة Zig بسرعة فائقة واستهلاك منخفض جدًا، ويحمل خادم MCP مدمجًا. من أسرع خيارات أتمتة الويب للوكلاء وأخفها على الموارد.",
      benefits: [
        "سرعة عالية جدًا واستهلاك موارد ضئيل.",
        "خادم MCP مدمج بلا أدوات وسيطة.",
        "مشروع مفتوح المصدر قابل للاستضافة الذاتية."
      ],
      usage: [
        "نزّل Lightpada أو شغّله عبر Docker.",
        "أضف الخادم متصلًا بمنفذه المحلي.",
        "اطلب زحفًا أو تفاعلًا سريعًا مع صفحات الويب."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"lightpanda\": {\n      \"type\": \"local\",\n      \"command\": [\"docker\", \"run\", \"-i\", \"--rm\", \"-p\", \"9222:9222\", \"lightpanda/browser\"],\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json",
        steps: ["راجع مستودع المشروع لأحدث أوامر التشغيل والاتصال."]
      },
      link: "https://github.com/lightpanda-io/browser",
      author: "lightpanda-io",
      tags: ["browser", "headless", "zig", "fast"]
    },
    {
      id: "mcp-fetcher",
      name: "Fetcher MCP",
      category: "mcp",
      tagline: "جلب صفحات بجافاسكربت كامل عبر متصفح Playwright.",
      description:
        "خادم يجلب محتوى الصفحات عبر متصفح Playwright headless فيعمل مع المواقع الديناميكية التي تعتمد JS، ويعيد المحتوى النظيف للوكيل. يحل مشكلة مواقع الـ SPA التي تفشل معها أدوات الجلب البسيطة.",
      benefits: [
        "جلب يعمل مع مواقع JavaScript الديناميكية.",
        "استخراج محتوى نظيف قابل للاستهلاك.",
        "دعم جلسات ومتصفح مُدار."
      ],
      usage: [
        "أضف الخادم في تهيئتك.",
        "اطلب جلب صفحة ديناميكية معينة.",
        "حصل على محتواها الفعلي بعد تنفيذ JS."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"fetcher\": {\n      \"type\": \"local\",\n      \"command\": [\"npx\", \"-y\", \"fetcher-mcp\"],\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json"
      },
      link: "https://github.com/jae-jae/fetcher-mcp",
      author: "jae-jae",
      tags: ["fetch", "javascript", "playwright", "scraping"]
    },
    {
      id: "mcp-read-website",
      name: "Read Website Fast",
      category: "mcp",
      tagline: "تحويل أي صفحة إلى Markdown نظيف عبر Mozilla Readability.",
      description:
        "خادم سريع يحول صفحات الويب إلى Markdown نظيف باستخدام مكتبة Mozilla Readability الشهيرة؛ يزيل الإعلانات والقوائم والضجيج ويبقي جوهر المحتوى فقط. اقتصادي بالرموز وممتاز لقراءة المقالات والتوثيق.",
      benefits: [
        "استخراج المحتوى الجوهري بلا ضجيج.",
        "وفر كبير في الرموز مقارنة بجلب HTML خام.",
        "يعتمد على مكتبة Readability الموثوقة."
      ],
      usage: [
        "أضف الخادم في تهيئتك.",
        "اطلب قراءة رابط مقال أو توثيق.",
        "حصل على Markdown نظيف جاهز للتحليل."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"read-website\": {\n      \"type\": \"local\",\n      \"command\": [\"npx\", \"-y\", \"@just-every/read\"],\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json",
        steps: ["راجع مستودع الخادم لأحدث أمر تشغيل موثق."]
      },
      link: "https://github.com/just-every/mcp-read-website-fast",
      author: "just-every",
      tags: ["readability", "markdown", "fetch", "clean"]
    },
    {
      id: "mcp-scrapfly",
      name: "Scrapfly MCP",
      category: "mcp",
      tagline: "زحف مقاوم للحجب مع تنفيذ JS عبر Scrapfly.",
      description:
        "خادم Scrapfly الرسمي: يحول الصفحات إلى Markdown أو JSON مع تنفيذ كامل لجافاسكربت وتجاوز أنظمة مكافحة الروبوتات (anti-bot). للأماكن الصعبة التي تفشل معها أدوات الزحف العادية.",
      benefits: [
        "تجاوز أنظمة الحجب المضادة للروبوتات.",
        "تنفيذ JavaScript كامل قبل الاستخراج.",
        "مخرجات Markdown/JSON جاهزة مباشرة."
      ],
      usage: [
        "احصل على مفتاح Scrapfly API.",
        "أضف الخادم مع المفتاح.",
        "اطلب زحف المواقع الصعبة والديناميكية."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"scrapfly\": {\n      \"type\": \"local\",\n      \"command\": [\"uvx\", \"scrapfly-mcp\"],\n      \"environment\": { \"SCRAPFLY_API_KEY\": \"your_key\" },\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json",
        steps: ["راجع مستودع الخادم لأحدث أمر تشغيل موثق."]
      },
      link: "https://github.com/scrapfly/scrapfly-mcp",
      author: "Scrapfly (رسمي)",
      tags: ["scraping", "anti-bot", "javascript", "crawl"]
    },
    {
      id: "mcp-agentql",
      name: "AgentQL MCP",
      category: "mcp",
      tagline: "استخراج بيانات منظم من عناصر الويب عبر AgentQL.",
      description:
        "خادم يستخدم لغة استعلام AgentQL لاستخراج بيانات من صفحات الويب بشكل منظم وحيادي للتصميم؛ يتعامل مع المواقع كبنية بيانات وليس HTML متناثر، فينجح حيث تفشل محددات CSS الهشة.",
      benefits: [
        "استعلامات ويب حيادية للتصميم لا تنكسر مع تغيير الواجهات.",
        "استخراج منظم بدل قص HTML عشوائي.",
        "يتكامل مع Playwright لصفحات JS الديناميكية."
      ],
      usage: [
        "احصل على مفتاح AgentQL API.",
        "أضف الخادم مع المفتاح.",
        "اطلب استخراج بيانات محددة من موقع معين."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"agentql\": {\n      \"type\": \"local\",\n      \"command\": [\"uvx\", \"agentql-mcp\"],\n      \"environment\": { \"AGENTQL_API_KEY\": \"your_key\" },\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json",
        steps: ["راجع مستودع الخادم لأحدث أمر تشغيل موثق."]
      },
      link: "https://github.com/tinyfish-io/agentql-mcp",
      author: "tinyfish-io",
      tags: ["extraction", "query", "scraping", "structured"]
    },
    {
      id: "mcp-hackernews",
      name: "Hacker News MCP",
      category: "mcp",
      tagline: "بحث Hacker News وجلب أفضل النقاشات التقنية.",
      description:
        "خادم للتعامل مع Hacker News: البحث في النقاشات، جلب أفضل القصص وتفاصيلها والتعليقات. رافد ممتاز لمتابعة أحدث نقاشات المجتمع التقني وقراراات صناعة البرمجيات.",
      benefits: [
        "متابعة نقاشات المجتمع التقني من الجلسة.",
        "بحث فعلي في أرشيف Hacker News.",
        "خفيف وسريع بلا مفاتيح."
      ],
      usage: [
        "أضف الخادم مباشرة.",
        "اطلب البحث عن نقاش حول تقنية معينة.",
        "اطلب أفضل قصص اليوم وتعليقاتها."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"hackernews\": {\n      \"type\": \"local\",\n      \"command\": [\"uvx\", \"mcp-hn\"],\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json",
        steps: ["راجع مستودع الخادم لأحدث أمر تشغيل موثق."]
      },
      link: "https://github.com/erithwik/mcp-hn",
      author: "erithwik",
      tags: ["hackernews", "news", "community", "discussions"]
    },
    {
      id: "mcp-arxiv",
      name: "arXiv MCP",
      category: "mcp",
      tagline: "بحث الأوراق البحثية وقراءتها من arXiv مباشرة.",
      description:
        "خادم للتعامل مع مستودع arXiv للأوراق البحثية: البحث عن الأوراق، وإضافة أوراق لمكتبة القراءة، وقراءة ملخصاتها ومحتواها، مع إمكانية استخراج مراجع BibTeX. مثالي للمشاريع الأكاديمية والبحثية.",
      benefits: [
        "بحث فعلي في أحدث الأبحاث.",
        "إدارة قائمة قراءة بحثية من الجلسة.",
        "استخراج BibTeX للتوثيق الأكاديمي."
      ],
      usage: [
        "أضف الخادم في تهيئتك.",
        "اطلب البحث عن أوراق في مجالك.",
        "اطلب إضافتها لقائمة القراءة أو تلخيصها."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"arxiv\": {\n      \"type\": \"local\",\n      \"command\": [\"uvx\", \"arxiv-mcp-server\"],\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json"
      },
      link: "https://github.com/blazickjp/arxiv-mcp-server",
      author: "blazickjp",
      tags: ["arxiv", "papers", "research", "academic"]
    },
    {
      id: "mcp-youtube-transcript",
      name: "YouTube Transcript MCP",
      category: "mcp",
      tagline: "جلب نصوص فيديوهات YouTube وتحليلها بالوكيل.",
      description:
        "خادم يجلب نصوص الترجمة (Transcripts) لفيديوهات YouTube ويعيدها للوكيل للتحليل والتلخيص والاستشهاد. يحول ساعات الفيديو التقني إلى معرفة مكتوبة قابلة للتوظيف في مشروعك.",
      benefits: [
        "تحويل محتوى الفيديو إلى نص قابل للتحليل.",
        "تلخيص المحاضرات والدورات الطويلة.",
        "بلا مفاتيح ولا إعداد."
      ],
      usage: [
        "أضف الخادم مباشرة.",
        "أرسل رابط فيديو واطلب تلخيصه.",
        "استشهد بمحتواه في عملك أو أجب عن أسئلته."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"youtube-transcript\": {\n      \"type\": \"local\",\n      \"command\": [\"npx\", \"-y\", \"mcp-server-youtube-transcript\"],\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json"
      },
      link: "https://github.com/kimtaeyoon83/mcp-server-youtube-transcript",
      author: "kimtaeyoon83",
      tags: ["youtube", "transcripts", "video", "summaries"]
    },
    {
      id: "mcp-wolfram",
      name: "Wolfram Alpha MCP",
      category: "mcp",
      tagline: "حسابات رياضية ومعرفة حسابية دقيقة عبر Wolfram.",
      description:
        "خادم يتصل بـ Wolfram Alpha: حسابات دقيقة، ورياضيات رمزية، وبيانات محسوبة عبر محرك المعرفة الحسابي الأشهر. يعالج الحسابات التي تخطئ فيها النماذج اللغوية عادة.",
      benefits: [
        "دقة حسابية مطلقة لا يضاهيها نموذج لغوي.",
        "رياضيات رمزية ورسوم بيانية ومعرفة علمية.",
        "إنهاء أخطاء الحساب الشائعة في الوكلاء."
      ],
      usage: [
        "احصل على مفتاح Wolfram Alpha API.",
        "أضف الخادم مع المفتاح.",
        "اطلب أي حساب دقيق أو تحليل رياضي."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"wolfram\": {\n      \"type\": \"local\",\n      \"command\": [\"uvx\", \"mcp-wolframalpha\"],\n      \"environment\": { \"WOLFRAM_API_KEY\": \"your_key\" },\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json",
        steps: ["راجع مستودع الخادم لأحدث أمر تشغيل موثق."]
      },
      link: "https://github.com/ricocf/mcp-wolframalpha",
      author: "ricocf",
      tags: ["math", "wolfram", "calculations", "science"]
    },
    {
      id: "mcp-parallel-search",
      name: "Parallel Search MCP",
      category: "mcp",
      tagline: "بحث سريع للوكلاء عبر Parallel بنقاط نهاية موحدة.",
      description:
        "خادم بحث من Parallel مصمم للوكلاء: نتائج سريعة ومصاغة للوكيل عبر نقاط نهاية موحدة. خيار بحث إضافي عملي مع خطة تجريبية للتجربة قبل الالتزام.",
      benefits: [
        "نتائج مصممة خصيصًا لاستهلاك الوكلاء.",
        "سرعة استجابة عالية.",
        "نقطة تكامل واحدة بسيطة."
      ],
      usage: [
        "احصل على مفتاح Parallel API.",
        "أضف الخادم مع المفتاح.",
        "اطلب بحثًا سريعًا عن أي معلومة."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"parallel-search\": {\n      \"type\": \"local\",\n      \"command\": [\"npx\", \"-y\", \"@parallel-web/search-mcp\"],\n      \"environment\": { \"PARALLEL_API_KEY\": \"your_key\" },\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json",
        steps: ["راجع مستودع الخادم لأحدث أمر تشغيل موثق."]
      },
      link: "https://github.com/parallel-web/search-mcp",
      author: "parallel-web",
      tags: ["search", "parallel", "web", "fast"]
    }
  );
})(window.OC_DATA = window.OC_DATA || []);
