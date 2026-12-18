/* ============================================================================
   mcp-reference.js — خوادم MCP المرجعية والرسمية الأشهر
   طريقة الإضافة الموحدة: أضف الخادم تحت مفتاح "mcp" في opencode.json
   ثم أعد تشغيل OpenCode، وستظهر أدواته تلقائيًا للوكيل.
   ========================================================================== */

(function (registry) {
  registry.push(
    {
      id: "mcp-filesystem",
      name: "Filesystem MCP",
      category: "mcp",
      tagline: "خادم المرجع الرسمي للوصول الآمن لملفات نظامك.",
      description:
        "خادم المرجع الرسمي من فريق بروتوكول MCP لعمليات الملفات: قراءة وكتابة وتحرير ونقل وبحث في الملفات والمجلدات التي تحددها صراحة، مع ضوابط وصول قابلة للتهيئة تحدد أي المسارات مسموح بها. الطريقة القياسية لمنح الوكيل وصولًا منظما إلى نظام ملفات مشروعك.",
      benefits: [
        "ضوابط وصول صريحة: لا شيء خارج المسارات المسموحة.",
        "أدوات قياسية موحدة يعرفها كل عميل MCP.",
        "بديل أفضل من أوامر shell الخام للتعامل مع الملفات."
      ],
      usage: [
        "أضف الخادم في opencode.json مع مسارات مشروعك المسموحة.",
        "أعد تشغيل OpenCode لتظهر أدواته في الجلسة.",
        "اطلب من الوكيل قراءة أو تعديل ملفات مشروعك مباشرة."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"filesystem\": {\n      \"type\": \"local\",\n      \"command\": [\"npx\", \"-y\", \"@modelcontextprotocol/server-filesystem\", \"/path/to/your/project\"],\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json",
        steps: [
          "ضع الكائن داخل opencode.json في جذر مشروعك، وحدّد المسارات المسموح بها كوسائط للأمر.",
          "أعد تشغيل OpenCode وستُحمّل الأدوات تلقائيًا."
        ]
      },
      link: "https://github.com/modelcontextprotocol/servers/tree/main/src/filesystem",
      author: "modelcontextprotocol (Anthropic)",
      tags: ["files", "reference", "official", "core"],
      featured: true
    },
    {
      id: "mcp-github",
      name: "GitHub MCP",
      category: "mcp",
      tagline: "خادم GitHub الرسمي: مستودعات، طلبات دمج، وإصدارات.",
      description:
        "الخادم الرسمي من GitHub نفسها: إدارة كاملة للمستودعات والملفات والفروع، وإنشاء ومراجعة طلبات الدمج والمشاكل والإصدارات وكل عمليات GitHub API. من أشهر خوادم MCP وأكثرها استخدامًا في سير عمل التطوير الحديث.",
      benefits: [
        "عمليات GitHub كاملة من داخل جلسة الوكيل.",
        "خادم رسمي مدعوم من GitHub بتحديثات مستمرة.",
        "توكن وصول شخصي واحد يفتح كل الأدوات."
      ],
      usage: [
        "أنشئ Personal Access Token من إعدادات GitHub.",
        "أضف الخادم مع التوكن كما في الكود.",
        "اطلب من الوكيل إنشاء طلب دمج أو مراجعة مشاكل مستودعك."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"github\": {\n      \"type\": \"local\",\n      \"command\": [\"docker\", \"run\", \"-i\", \"--rm\", \"-e\", \"GITHUB_PERSONAL_ACCESS_TOKEN\", \"ghcr.io/github/github-mcp-server\"],\n      \"environment\": { \"GITHUB_PERSONAL_ACCESS_TOKEN\": \"ghp_your_token\" },\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json",
        steps: [
          "يتطلب تثبيت Docker.",
          "بديل: يتوفر أيضًا خادم مستضاف على https://api.githubcopilot.com/mcp/ عبر type: remote."
        ]
      },
      link: "https://github.com/github/github-mcp-server",
      author: "GitHub (رسمي)",
      tags: ["github", "git", "pull-request", "issues"],
      featured: true
    },
    {
      id: "mcp-memory",
      name: "Memory MCP",
      category: "mcp",
      tagline: "ذاكرة دائمة قائمة على رسم معرفة معرفي للوكلاء.",
      description:
        "خادم المرجع الرسمي للذاكرة: يبني رسم معرفة (Knowledge Graph) من كيانات وعلاقات وملاحظات يحفظها في ملف JSON محلي، ويوفر أدوات لإنشائها واسترجاعها وبحثها. يمنح أي عميل MCP ذاكرة دائمة عبر الجلسات بمعيار موحد.",
      benefits: [
        "ذاكرة موحدة قابلة للمشاركة بين أي أدوات تدعم MCP.",
        "بنية رسم معرفة واضحة: كيانات وعلاقات وملاحظات.",
        "كل شيء في ملف JSON واحد سهل النسخ والمراجعة."
      ],
      usage: [
        "أضف الخادم في تهيئتك.",
        "اطلب من الوكيل تذكر معلومات مهمة (تفضيلاتك، بنية مشروعك).",
        "في الجلسات التالية اطلب استرجاع ما يحتاج من الذاكرة."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"memory\": {\n      \"type\": \"local\",\n      \"command\": [\"npx\", \"-y\", \"@modelcontextprotocol/server-memory\"],\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json"
      },
      link: "https://github.com/modelcontextprotocol/servers/tree/main/src/memory",
      author: "modelcontextprotocol (Anthropic)",
      tags: ["memory", "graph", "reference", "official"]
    },
    {
      id: "mcp-sequential-thinking",
      name: "Sequential Thinking MCP",
      category: "mcp",
      tagline: "تفكير متسلسل ديناميكي يعيد النظر في خطواته خطوة بخطوة.",
      description:
        "أداة مرجعية شهيرة جدًا لتحسين الاستدلال: تمنح النموذج أداة تفكير منظمة يمرر فيها أفكاره كتسلسل مرقم، مع إمكانية تعديل الفكرة أثناء الطريق وإضافة أفكار جديدة ومراجعة الخطوات السابقة. تحسين ملموس في حل المسائل المعقدة والتصميم.",
      benefits: [
        "استدلال منظم أفضل في المسائل المعقدة.",
        "النموذج يصحح نفسه ويراجع خطواته السابقة.",
        "أداة مرجعية رسمية تعمل مع أي عميل MCP."
      ],
      usage: [
        "أضف الخادم في تهيئتك.",
        "عند مسألة معقدة اطلب من الوكيل التفكير خطوة بخطوة.",
        "ستلاحظ استدلالًا أدق وأكثر انضباطًا."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"sequential-thinking\": {\n      \"type\": \"local\",\n      \"command\": [\"npx\", \"-y\", \"@modelcontextprotocol/server-sequential-thinking\"],\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json"
      },
      link: "https://github.com/modelcontextprotocol/servers/tree/main/src/sequentialthinking",
      author: "modelcontextprotocol (Anthropic)",
      tags: ["reasoning", "thinking", "reference", "official"]
    },
    {
      id: "mcp-fetch",
      name: "Fetch MCP",
      category: "mcp",
      tagline: "جلب محتوى الويب وتحويله لصيغة فعالة للنماذج.",
      description:
        "خادم مرجعي يتيح للوكيل جلب صفحات الويب وتحويلها إلى Markdown نظيف مناسب للاستهلاك الرمزي المنخفض. يشمل تحكمًا بحجم المحتوى وخيار تجاهل الروبوتات، وهو حجر أساسي في أي تهيئة تحتاج معرفة حديثة من الإنترنت.",
      benefits: [
        "قراءة صفحات الويب بصيغة نظيفة اقتصادية بالرموز.",
        "تحكم بمقدار المحتوى المجلب من كل صفحة.",
        "خادم مرجعي رسمي خفيف وسريع."
      ],
      usage: [
        "أضف الخادم في تهيئتك.",
        "اطلب من الوكيل قراءة رابط معين والاعتماد عليه.",
        "يتطلب تثبيت uv على نظامك لتشغيل خوادم Python."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"fetch\": {\n      \"type\": \"local\",\n      \"command\": [\"uvx\", \"mcp-server-fetch\"],\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json"
      },
      link: "https://github.com/modelcontextprotocol/servers/tree/main/src/fetch",
      author: "modelcontextprotocol (Anthropic)",
      tags: ["web", "fetch", "reference", "python"]
    },
    {
      id: "mcp-git",
      name: "Git MCP",
      category: "mcp",
      tagline: "قراءة وبحث ومعالجة مستودعات Git محليًا.",
      description:
        "خادم المرجع الرسمي للتعامل مع مستودعات Git: عرض الحالة والسجل والفروع، والبحث في الالتزامات والملفات، وإنشاء التزامات جديدة. يجعل تعامل الوكيل مع Git محليًا بلا خدمات خارجية.",
      benefits: [
        "عمليات Git محلية بلا مزود خارجي.",
        "بحث فعلي داخل تاريخ المستودع.",
        "خادم مرجعي رسمي عبر uvx."
      ],
      usage: [
        "أضف الخادم وحدد مستودعك إن أردت.",
        "اطلب عرض سجل الالتزامات أو حالة العمل الحالي.",
        "يمكنه إنشاء التزامات مباشرة عبر أدوات الخادم."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"git\": {\n      \"type\": \"local\",\n      \"command\": [\"uvx\", \"mcp-server-git\", \"--repository\", \"/path/to/repo\"],\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json"
      },
      link: "https://github.com/modelcontextprotocol/servers/tree/main/src/git",
      author: "modelcontextprotocol (Anthropic)",
      tags: ["git", "reference", "python", "local"]
    },
    {
      id: "mcp-everything",
      name: "Everything MCP",
      category: "mcp",
      tagline: "خادم الاختبار المرجعي الذي يجرب كل ميزات MCP.",
      description:
        "خادم مرجعي للاختبار: يستعرض كل أنواع MCP (مطالبات، موارد، أدوات) بأنماط مختلفة. غرضه الأساسي اختبار عملاء MCP والمطورين، وهو أداة التشخيص المثالية للتأكد من أن تهيئة opencode.json لديك تعمل قبل إضافة خوادم حقيقية.",
      benefits: [
        "اختبار سريع لتهيئة MCP لديك بلا أي تكلفة.",
        "يغطي كل أنواع القدرات لاختبار العميل بالكامل.",
        "مثال تعليمي رسمي لمطوري الخوادم."
      ],
      usage: [
        "أضف الخادم في تهيئتك للاختبار.",
        "اطلب من الوكيل استدعاء أدواته التجريبية.",
        "إذا عمل فهذا يعني أن تهيئتك سليمة."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"everything\": {\n      \"type\": \"local\",\n      \"command\": [\"npx\", \"-y\", \"@modelcontextprotocol/server-everything\"],\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json"
      },
      link: "https://github.com/modelcontextprotocol/servers/tree/main/src/everything",
      author: "modelcontextprotocol (Anthropic)",
      tags: ["testing", "reference", "official", "debug"]
    },
    {
      id: "mcp-time",
      name: "Time MCP",
      category: "mcp",
      tagline: "أدوات الوقت والتحويل بين المناطق الزمنية للوكلاء.",
      description:
        "خادم مرجعي بسيط يمنح الوكيل معرفة الوقت الحالي وأدوات التحويل بين المناطق الزمنية. يحل مشكلة معروفة: النماذج لا تعرف التاريخ الحالي ولا تتعامل جيدًا مع المناطق الزمنية، وهذا الخادم يمنحها ذلك بدقة.",
      benefits: [
        "وعي دائم بالتاريخ والوقت الحاليين.",
        "تحويلات مناطق زمنية دقيقة للجدولة.",
        "خفيف جدًا ولا يكلف شيئًا تقريبًا."
      ],
      usage: [
        "أضف الخادم في تهيئتك.",
        "اسأل الوكيل عن الوقت الحالي أو فروق المناطق.",
        "استخدمه في مهام الجدولة والتحليلات الزمنية."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"time\": {\n      \"type\": \"local\",\n      \"command\": [\"uvx\", \"mcp-server-time\"],\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json"
      },
      link: "https://github.com/modelcontextprotocol/servers/tree/main/src/time",
      author: "modelcontextprotocol (Anthropic)",
      tags: ["time", "timezone", "reference", "python"]
    },
    {
      id: "mcp-brave-search",
      name: "Brave Search MCP",
      category: "mcp",
      tagline: "بحث ويب ومحلي من Brave مع خطة مجانية سخية.",
      description:
        "الخادم الرسمي من Brave لمحرك بحثها: بحث ويب ونتائج محلية وصور وأخبار، مع فلترة متقدمة. خيار شائع جدًا كبحث افتراضي للوكلاء لأن خطة Brave المجانية تكفي لاستخدام شخصي حقيقي.",
      benefits: [
        "خطة مجانية مناسبة للاستخدام الفردي اليومي.",
        "بحث ويب ومحلي وصور وأخبار بأدوات موحدة.",
        "خادم رسمي من Brave نفسها."
      ],
      usage: [
        "احصل على مفتاح Brave Search API المجاني.",
        "أضف الخادم مع المفتاح في التهيئة.",
        "اطلب من الوكيل البحث عن أي معلومة حديثة."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"brave-search\": {\n      \"type\": \"local\",\n      \"command\": [\"npx\", \"-y\", \"@brave/brave-search-mcp-server\"],\n      \"environment\": { \"BRAVE_API_KEY\": \"your_key\" },\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json"
      },
      link: "https://github.com/brave/brave-search-mcp-server",
      author: "Brave (رسمي)",
      tags: ["search", "web", "brave", "free-tier"]
    },
    {
      id: "mcp-slack",
      name: "Slack MCP",
      category: "mcp",
      tagline: "قنوات ورسائل Slack الكاملة بتحكم الوكيل.",
      description:
        "الخادم الأشهر لـ Slack، ويُصان الآن بواسطة Zencoder بوصفه الخليفة الرسمي للخادم المرجعي المؤرشف: قائمة القنوات، قراءة الرسائل وسلاسلها، الإرسال، والرد. يحول Slack إلى ذراع تواصل للوكيل داخل فريقك.",
      benefits: [
        "الخليفة الرسمي للخادم المرجعي الأصلي.",
        "إدارة كاملة للقنوات والرسائل والسلاسل.",
        "يشتغل عبر npx أو Docker بحسب بيئتك."
      ],
      usage: [
        "أنشئ Slack App واحصل على Bot Token وص permissions.",
        "أضف الخادم مع التوكن ومعرف الفريق.",
        "اطلب من الوكيل قراءة قناة أو تلخيص نقاش أو إرسال تحديث."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"slack\": {\n      \"type\": \"local\",\n      \"command\": [\"npx\", \"-y\", \"@zencoderai/slack-mcp-server\"],\n      \"environment\": { \"SLACK_BOT_TOKEN\": \"xoxb-...\", \"SLACK_TEAM_ID\": \"T01234567\" },\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json"
      },
      link: "https://github.com/zencoderai/slack-mcp-server",
      author: "Zencoder",
      tags: ["slack", "chat", "teams", "communication"]
    },
    {
      id: "mcp-gitlab",
      name: "GitLab MCP",
      category: "mcp",
      tagline: "أشمل خادم GitLab: مشاريع، دمج، مشاكل، وأنابيب CI.",
      description:
        "أكثر خوادم GitLab اكتمالًا: إدارة المشاريع وطلبات الدمج والمشاكل والمعالم والويكي والأنابيب عبر واجهات REST و GraphQL. يدعم أوضاع صلاحيات للقراءة فقط أو التعديل الكامل، وتحكمًا بمجموعات الأدوات المفعلة.",
      benefits: [
        "تغطية واسعة لكل عمليات GitLab تقريبًا.",
        "أوضاع صلاحيات مدروسة للقراءة فقط أو التعديل.",
        "تنشيط انتقائي لمجموعات الأدوات التي تحتاجها فقط."
      ],
      usage: [
        "أنشئ توكن وصول شخصي في GitLab.",
        "أضف الخادم مع التوكن وعنوان API.",
        "اطلب مراجعة طلبات الدمج أو متابعة الأنابيب من الوكيل."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"gitlab\": {\n      \"type\": \"local\",\n      \"command\": [\"npx\", \"-y\", \"@zereight/mcp-gitlab@latest\"],\n      \"environment\": { \"GITLAB_PERSONAL_ACCESS_TOKEN\": \"glpat-...\", \"GITLAB_API_URL\": \"https://gitlab.com/api/v4\" },\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json"
      },
      link: "https://github.com/zereight/gitlab-mcp",
      author: "zereight",
      tags: ["gitlab", "git", "ci", "merge-request"]
    },
    {
      id: "mcp-gdrive",
      name: "Google Drive MCP",
      category: "mcp",
      tagline: "وصول الوكيل إلى ملفات Drive وتحرير جداول Sheets.",
      description:
        "خادم شائع للتعامل مع Google Drive: البحث والقراءة في ملفاتك، وتحرير جداول Google Sheets مباشرة. يمر بمسار OAuth قياسي مرة واحدة ثم يبقى الوصول جاهزًا. مناسب لتطبيقات تتكامل بياناتها مع جداول Drive.",
      benefits: [
        "بحث وقراءة في ملفات Drive من الجلسة.",
        "تحرير حقيقي لجداول Google Sheets.",
        "مصادقة OAuth قياسية آمنة مرة واحدة."
      ],
      usage: [
        "أنشئ مشروع Google Cloud ومفاتيح OAuth لتطبيق مكتبي.",
        "ضع ملف gcp-oauth.keys.json في مجلد الاعتمادات.",
        "أضف الخادم وأكمل تسجيل الدخول مرة واحدة."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"gdrive\": {\n      \"type\": \"local\",\n      \"command\": [\"npx\", \"-y\", \"@isaacphi/mcp-gdrive\"],\n      \"environment\": { \"GDRIVE_CREDS_DIR\": \"/path/to/creds\" },\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json",
        steps: [
          "راجع مستودع الخادم لخطوات تجهيز مفاتيح OAuth من Google Cloud."
        ]
      },
      link: "https://github.com/isaacphi/mcp-gdrive",
      author: "isaacphi",
      tags: ["gdrive", "google", "sheets", "files"]
    },
    {
      id: "mcp-postgres",
      name: "PostgreSQL MCP",
      category: "mcp",
      tagline: "خادم المرجع للاستعلام الآمن على قواعد PostgreSQL.",
      description:
        "الخادم المرجعي لقواعد PostgreSQL: استعلامات للقراءة مع فحص المخطط (Schema) وجداول النظام. يمنح الوكيل قدرة فهم قاعدة بياناتك والاستعلام عليها بأمان دون فتح باب الكتابة الخطرة.",
      benefits: [
        "قراءة آمنة مع استكشاف المخطط تلقائيًا.",
        "مثالي للتحليل والإبلاغ والفهم.",
        "خادم مرجعي رسمي عبر uvx."
      ],
      usage: [
        "أضف الخادم مع سلسلة الاتصال لقاعدتك.",
        "اطلب من الوكيل استكشاف المخطط أو كتابة استعلام.",
        "استخدمه لتحليلات مباشرة بلا فتح محرر SQL."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"postgres\": {\n      \"type\": \"local\",\n      \"command\": [\"uvx\", \"mcp-server-postgres\", \"postgresql://user:pass@localhost:5432/dbname\"],\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json"
      },
      link: "https://github.com/modelcontextprotocol/servers-archived/tree/main/src/postgres",
      author: "modelcontextprotocol (مرجعي)",
      tags: ["postgres", "database", "sql", "reference"]
    },
    {
      id: "mcp-puppeteer",
      name: "Puppeteer MCP",
      category: "mcp",
      tagline: "أتمتة متصفح كلاسيكية عبر الخادم المرجعي Puppeteer.",
      description:
        "الخادم المرجعي لأتمتة المتصفح عبر Puppeteer: تنقل، نقر، ملء نماذج، ولقطات شاشة. خيار مجرب لمهام الأتمتة والزحف البسيطة عندما تريد حلاً مرجعيًا موحدًا بدل أدوات خارجية.",
      benefits: [
        "أتمتة متصفح شاملة بأدوات مرجعية موحدة.",
        "لقطات شاشة فورية لأي صفحة.",
        "بلا متطلبات سوى Node.js."
      ],
      usage: [
        "أضف الخادم في تهيئتك.",
        "اطلب من الوكيل فتح موقع والتفاعل معه أو تصويره.",
        "استخدمه في اختبارات الجاهزية البسيطة."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"puppeteer\": {\n      \"type\": \"local\",\n      \"command\": [\"npx\", \"-y\", \"@modelcontextprotocol/server-puppeteer\"],\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json"
      },
      link: "https://github.com/modelcontextprotocol/servers-archived/tree/main/src/puppeteer",
      author: "modelcontextprotocol (مرجعي)",
      tags: ["browser", "puppeteer", "automation", "screenshots"]
    },
    {
      id: "mcp-sqlite",
      name: "SQLite MCP",
      category: "mcp",
      tagline: "استعلامات وتحليلات على قواعد SQLite مباشرة.",
      description:
        "خادم مرجعي للتعامل مع قواعد SQLite: تنفيذ استعلامات، فحص المخطط، وتحليلات بيانات تجارية مباشرة على الملف. مثالي للمشاريع التي تستخدم SQLite وتحتاج الوكيل أن يفهم بياناتها ويساعد في تحليلها.",
      benefits: [
        "استعلامات مباشرة على ملفات SQLite.",
        "استكشاف مخطط القاعدة تلقائيًا.",
        "بلا أي إعداد خادم؛ ملف فقط."
      ],
      usage: [
        "أضف الخادم مع مسار ملف قاعدتك.",
        "اطلب استكشاف الجداول أو كتابة استعلامات تحليلية.",
        "دع الوكيل يساعدك في فهم بياناتك."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"sqlite\": {\n      \"type\": \"local\",\n      \"command\": [\"uvx\", \"mcp-server-sqlite\", \"--db-path\", \"/path/to/data.db\"],\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json"
      },
      link: "https://github.com/modelcontextprotocol/servers-archived/tree/main/src/sqlite",
      author: "modelcontextprotocol (مرجعي)",
      tags: ["sqlite", "database", "sql", "local"]
    },
    {
      id: "mcp-sentry",
      name: "Sentry MCP",
      category: "mcp",
      tagline: "خادم Sentry الرسمي: تتبع الأخطاء والأداء وإصلاحها.",
      description:
        "الخادم الرسمي من Sentry: يقرأ أخطاء مشروعك ومعلومات الأداء والاستثناءات، ويمنح الوكيل سياقًا كافيًا لفهم سبب كل خطوإصلاحه من الكود مباشرة. سير عمل حلم: خطأ في Sentry يتحول إلى إصلاح في جلسة واحدة.",
      benefits: [
        "من الخطأ المسجل إلى الإصلاح في نفس الجلسة.",
        "بحث ذكي مدعوم بالذكاء الاصطناعي داخل بيانات Sentry.",
        "خادم رسمي من Sentry نفسها عبر npx أو مستضاف بعيد."
      ],
      usage: [
        "سجّل الدخول عبر أمر auth login مرة واحدة.",
        "اطلب من الوكيل جلب آخر الأخطاء وشرح أسبابها.",
        "كلّفه بإصلاح الخطأ مباشرة من الكود."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"sentry\": {\n      \"type\": \"local\",\n      \"command\": [\"npx\", \"-y\", \"@sentry/mcp-server@latest\"],\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json",
        steps: [
          "شغّل أولاً: npx @sentry/mcp-server@latest auth login لتسجيل الدخول.",
          "بديل مستضاف: استخدم type: remote مع url: https://mcp.sentry.dev/mcp"
        ]
      },
      link: "https://github.com/getsentry/sentry-mcp",
      author: "Sentry (رسمي)",
      tags: ["sentry", "errors", "monitoring", "debugging"],
      featured: true
    },
    {
      id: "mcp-redis",
      name: "Redis MCP",
      category: "mcp",
      tagline: "خادم Redis الرسمي للاستعلام والبحث في بياناتك.",
      description:
        "الخادم الرسمي من Redis: إدارة والبحث في البيانات المخزنة في Redis، مع دعم أوضاع النقل المختلفة. يمنح الوكيل فهما مباشرا لحالة الكاش والطوابير والمفاتيح في بنيتك التحتية.",
      benefits: [
        "رؤية حية لبيانات Redis من الجلسة.",
        "خادم رسمي من Redis نفسها.",
        "يعمل عبر Docker بسهولة مع أي نسخة Redis."
      ],
      usage: [
        "أضف الخادم مع عنوان Redis وكلمة المرور.",
        "اطلب فحص المفاتيح أو البحث في قيم معينة.",
        "استخدمه لتشخيص مشاكل الكاش والطوابير."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"redis\": {\n      \"type\": \"local\",\n      \"command\": [\"docker\", \"run\", \"--rm\", \"-e\", \"REDIS_HOST\", \"-e\", \"REDIS_PWD\", \"mcp/redis\"],\n      \"environment\": { \"REDIS_HOST\": \"your-redis-host\", \"REDIS_PWD\": \"password\" },\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json"
      },
      link: "https://github.com/redis/mcp-redis",
      author: "Redis (رسمي)",
      tags: ["redis", "cache", "database", "official"]
    }
  );
})(window.OC_DATA = window.OC_DATA || []);
