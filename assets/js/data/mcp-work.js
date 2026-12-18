/* ============================================================================
   mcp-work.js — خوادم MCP للإنتاجية وخدمات العمل والتواصل والمعرفة
   ========================================================================== */

(function (registry) {
  registry.push(
    {
      id: "mcp-figma-context",
      name: "Figma Context MCP",
      category: "mcp",
      tagline: "تحويل تصاميم Figma إلى كود بدقة عالية من أول محاولة.",
      description:
        "أشهر خادم للتعامل مع Figma: يستخرج بيانات التصميم من ملفات Figma ويحولها إلى تمثيل مبسط محسوب للرموز يفهمه الوكيل، فينفذ التصميم بدقة عالية في محاولة واحدة بدل التخمين من لقطات الشاشة.",
      benefits: [
        "تنفيذ دقيق للتصميم بدل تخمين بصري.",
        "تمثيل محسوب للرموز اقتصادي للسياق.",
        "خادم شائع جدًا معربضته في كل مجتمعات الوكلاء."
      ],
      usage: [
        "احصل على توكن Figma API من إعدادات حسابك.",
        "أضف الخادم مع التوكن.",
        "أرسل رابط الإطار في Figma واطلب تحويله إلى كود."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"figma-context\": {\n      \"type\": \"local\",\n      \"command\": [\"npx\", \"-y\", \"figma-developer-mcp\", \"--figma-api-key=YOUR_KEY\", \"--stdio\"],\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json"
      },
      link: "https://github.com/GLips/Figma-Context-MCP",
      author: "GLips",
      tags: ["figma", "design", "frontend", "code"],
      featured: true
    },
    {
      id: "mcp-notion",
      name: "Notion MCP",
      category: "mcp",
      tagline: "الخادم الرسمي للبحث وإنشاء وإدارة محتوى Notion.",
      description:
        "خادم Notion الرسمي (الذاتي الاستضافة) للبحث في مساحة عملك وإنشاء الصفحات وتحديثها وإدارتها. يجعل قاعدة معرفتك في Notion جزءًا حيًا من عمل الوكيل: توثيق، خطط، وملاحظات تُقرأ وتُكتب مباشرة.",
      benefits: [
        "خادم رسمي من Notion.",
        "بحث وقراءة وكتابة في مساحة عملك.",
        "ربط المعرفة الفنية بجلسات البرمجة."
      ],
      usage: [
        "أنشئ تكامل Notion internal واحصل على التوكن.",
        "شارك صفحاتك مع التكامل.",
        "أضف الخادم واطلب البحث أو إنشاء صفحات جديدة."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"notion\": {\n      \"type\": \"local\",\n      \"command\": [\"npx\", \"-y\", \"@notionhq/notion-mcp-server\"],\n      \"environment\": { \"OPENAPI_MCP_HEADERS\": \"{\\\"Authorization\\\": \\\"Bearer ntn_xxx\\\", \\\"Notion-Version\\\": \\\"2022-06-28\\\"}\" },\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json",
        steps: [
          "توصي Notion حاليًا بالنسخة المستضافة عبر type: remote من موقعهما؛ راجع رابط المصدر."
        ]
      },
      link: "https://github.com/makenotion/notion-mcp-server",
      author: "Notion (رسمي)",
      tags: ["notion", "knowledge", "docs", "wiki"],
      featured: true
    },
    {
      id: "mcp-linear",
      name: "Linear MCP",
      category: "mcp",
      tagline: "إدارة المشاكل والمشاريع في Linear من الجلسة.",
      description:
        "خادم للتعامل مع Linear: إنشاء المشاكل وتحديثها والبحث فيها وإدارة المشاريع والدورات. سير عمل ممتاز: الوكيل يقرأ المشكلة، يعمل عليها، ثم يحدث حالتها بتعليق ملخص لما أنجز.",
      benefits: [
        "دورة عمل كاملة من المشكلة إلى الإغلاق.",
        "بحث وتحديث دقيق في كل كيانات Linear.",
        "مناسب لفرق التطوير السريعة."
      ],
      usage: [
        "أنشئ مفتاح API من إعدادات Linear.",
        "أضف الخادم مع المفتاح.",
        "اطلب قراءة مشاكل هذا الأسبوع أو تحديث حالة إحداها."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"linear\": {\n      \"type\": \"local\",\n      \"command\": [\"npx\", \"-y\", \"@tacticlaunch/mcp-linear\"],\n      \"environment\": { \"LINEAR_API_KEY\": \"your_key\" },\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json",
        steps: ["راجع مستودع الخادم لأحدث أمر تشغيل موثق."]
      },
      link: "https://github.com/tacticlaunch/mcp-linear",
      author: "tacticlaunch",
      tags: ["linear", "issues", "projects", "workflow"]
    },
    {
      id: "mcp-atlassian",
      name: "Atlassian MCP",
      category: "mcp",
      tagline: "Jira و Confluence معًا: بحث وإنشاء وإدارة كاملة.",
      description:
        "خادم شامل لمنظومة Atlassian: التعامل مع Jira (المشاكل، المشاريع، التعليقات) و Confluence (الفضاءات، الصفحات، المحتوى) في Cloud و Data Center. يغطي أهم أدوات إدارة العمل في المؤسسات.",
      benefits: [
        "أداة واحدة لأشهر منظومتين لإدارة العمل.",
        "يدعم النسخ السحابية والذاتية.",
        "بحث وإنشاء وتحديث متكامل."
      ],
      usage: [
        "أنشئ توكن API من Atlassian.",
        "أضف الخادم مع التوكن وعنوان موقعك.",
        "اطلب قراءة تذاكر Sprint أو إنشاء صفحة Confluence."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"atlassian\": {\n      \"type\": \"local\",\n      \"command\": [\"uvx\", \"mcp-atlassian\"],\n      \"environment\": { \"JIRA_URL\": \"https://your-site.atlassian.net\", \"JIRA_PERSONAL_TOKEN\": \"your_token\" },\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json",
        steps: ["راجع مستودع الخادم لأحدث أمر تشغيل ومتغيرات موثقة."]
      },
      link: "https://github.com/sooperset/mcp-atlassian",
      author: "sooperset",
      tags: ["jira", "confluence", "atlassian", "tickets"]
    },
    {
      id: "mcp-google-workspace",
      name: "Google Workspace MCP",
      category: "mcp",
      tagline: "التقويم والبريد والملفات ودوكس Google كلها من خادم واحد.",
      description:
        "خادم شامل لمنظومة Google Workspace: التقويم و Gmail و Drive و Docs و Forms و Chat و Slides. يجعل الوكيل مساعدًا إداريًا حقيقيًا فوق أدوات العمل اليومية الشائعة.",
      benefits: [
        "تغطية واسعة لكل خدمات Workspace الشائعة.",
        "إدارة مواعيدك وبريدك وملفاتك من الجلسة.",
        "خادم واحد بدل خادم لكل خدمة."
      ],
      usage: [
        "أنشئ مشروع Google Cloud بمفاتيح OAuth.",
        "أضف الخادم مع بيانات الاعتماد.",
        "اطلب قراءة تقويم اليوم أو تنظيم بريدك."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"google-workspace\": {\n      \"type\": \"local\",\n      \"command\": [\"npx\", \"-y\", \"google-workspace-mcp\"],\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json",
        steps: ["يتطلب إعداد OAuth في Google Cloud؛ راجع المستودع للتفاصيل."]
      },
      link: "https://github.com/taylorwilsdon/google_workspace_mcp",
      author: "taylorwilsdon",
      tags: ["google", "workspace", "gmail", "calendar"]
    },
    {
      id: "mcp-gsuite",
      name: "Gmail + Calendar MCP",
      category: "mcp",
      tagline: "تكامل مركز لبريد Gmail وتقويم Google معًا.",
      description:
        "خادم مركز للتعامل مع Gmail و Google Calendar: قراءة الرسائل وإرسالها وإدارة التسميات، وإنشاء المواعيد والاجتماعات. خيار مبسط ومنظم لمن يريد أهم خدمتين من Google فقط.",
      benefits: [
        "أهم خدمتين يوميتين في خادم واحد.",
        "إدارة بريد ومواعيد من الجلسة.",
        "إعداد OAuth قياسي واضح."
      ],
      usage: [
        "أنشئ مفاتيح OAuth في Google Cloud كما في المستودع.",
        "أضف الخادم مع بيانات الاعتماد.",
        "اطلب إرسال بريد أو جدولة اجتماع."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"gsuite\": {\n      \"type\": \"local\",\n      \"command\": [\"uvx\", \"mcp-gsuite\"],\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json",
        steps: ["راجع المستودع لخطوات إعداد مفاتيح GCP كاملة."]
      },
      link: "https://github.com/MarkusPfundstein/mcp-gsuite",
      author: "MarkusPfundstein",
      tags: ["gmail", "calendar", "google", "email"]
    },
    {
      id: "mcp-ms365",
      name: "Microsoft 365 MCP",
      category: "mcp",
      tagline: "منظومة Microsoft 365 عبر Microsoft Graph من خادم واحد.",
      description:
        "خادم للتعامل مع خدمات Microsoft 365 عبر Microsoft Graph API: البريد والتقويم والملفات و Teams وغيرها من خدمات المنظومة الشائعة في الشركات. رابط عملي بين الوكيل وبيئة العمل المؤسسية.",
      benefits: [
        "وصول واسع لخدمات Microsoft 365.",
        "مناسب للبيئات المؤسسية المعتمدة على Microsoft.",
        "تكامل قياسي عبر Microsoft Graph."
      ],
      usage: [
        "سجل تطبيقًا في Azure AD وامنح الأذونات المناسبة.",
        "أضف الخادم مع بيانات الاعتماد.",
        "اطلب قراءة بريدك أو ملفاتك في SharePoint."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"ms365\": {\n      \"type\": \"local\",\n      \"command\": [\"npx\", \"-y\", \"m365-mcp-server\"],\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json",
        steps: ["راجع المستودع لمتطلبات التسجيل في Azure AD."]
      },
      link: "https://github.com/softeria/ms-365-mcp-server",
      author: "softeria",
      tags: ["microsoft", "365", "graph", "enterprise"]
    },
    {
      id: "mcp-teams",
      name: "Microsoft Teams MCP",
      category: "mcp",
      tagline: "قراءة ونشر الرسائل في قنوات Microsoft Teams.",
      description:
        "خادم من Inditex للتعامل مع Microsoft Teams: قراءة قنواتك ونشر الرسائل والإشارات وإدارة الأعضاء. يجعل الوكيل قناة تواصل حية داخل فرق العمل المعتمدة على Teams.",
      benefits: [
        "تكامل رسمي مع بيئة Teams.",
        "قراءة ونشر مع إدارة الإشارات.",
        "مثالي لمتابعة نقاشات الفريق أثناء العمل."
      ],
      usage: [
        "سجل تطبيقًا في Azure مع أذونات Teams.",
        "أضف الخادم مع بيانات الاعتماد.",
        "اطلب قراءة قناة فريقك أو نشر تحديث مهم."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"teams\": {\n      \"type\": \"local\",\n      \"command\": [\"uvx\", \"mcp-teams-server\"],\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json",
        steps: ["راجع المستودع لأحدث أمر تشغيل موثق."]
      },
      link: "https://github.com/InditexTech/mcp-teams-server",
      author: "InditexTech",
      tags: ["teams", "microsoft", "chat", "communication"]
    },
    {
      id: "mcp-discord",
      name: "Discord MCP",
      category: "mcp",
      tagline: "التفاعل مع خوادم وقنوات Discord وأتمتة المهام.",
      description:
        "خادم للتعامل مع Discord: قراءة الرسائل والقنوات وإرسال رسائل وأتمتة مهام سيرفراتك. مناسب لمجتمعات المطورين التي تعيش في Discord وتريد وكلاءها متصلين بها.",
      benefits: [
        "قراءة وإرسال في خوادم Discord.",
        "أتمتة مهام المجتمع والإدارة.",
        "إعداد بسيط عبر توكن بوت."
      ],
      usage: [
        "أنشئ تطبيق بوت في Discord واحصل على التوكن.",
        "أضف الخادم مع التوكن.",
        "اطلب قراءة قناة أو إرسال تحديث للمجتمع."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"discord\": {\n      \"type\": \"local\",\n      \"command\": [\"uvx\", \"discord-mcp\"],\n      \"environment\": { \"DISCORD_BOT_TOKEN\": \"your_token\" },\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json",
        steps: ["راجع مستودع الخادم لأحدث أمر تشغيل موثق."]
      },
      link: "https://github.com/SaseQ/discord-mcp",
      author: "SaseQ",
      tags: ["discord", "chat", "community", "bots"]
    },
    {
      id: "mcp-telegram",
      name: "Telegram MCP",
      category: "mcp",
      tagline: "حسابك الشخصي في Telegram: محادثات ورسائل وقنوات.",
      description:
        "خادم للتعامل مع Telegram عبر حسابك: قراءة المحادثات والقنوات والمجموعات وإرسال الرسائل والرد. تحكم شخصي كامل في بريدك المصيري من جلسة الوكيل.",
      benefits: [
        "وصول كامل لمحادثاتك الشخصية.",
        "إرسال ورد ضمن المحادثات والقنوات.",
        "مفيد لمتابعة القنوات التقنية وتلخيصها."
      ],
      usage: [
        "أنشئ تطبيقًا في Telegram واحصل على بيانات API.",
        "أضف الخادم مع بيانات الاعتماد.",
        "اطلب قراءة قناة معينة أو إرسال رسالة."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"telegram\": {\n      \"type\": \"local\",\n      \"command\": [\"uvx\", \"telegram-mcp\"],\n      \"environment\": { \"TELEGRAM_API_ID\": \"your_id\", \"TELEGRAM_API_HASH\": \"your_hash\" },\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json",
        steps: ["راجع مستودع الخادم لأحدث أمر تشغيل موثق."]
      },
      link: "https://github.com/chaindead/telegram-mcp",
      author: "chaindead",
      tags: ["telegram", "chat", "messaging", "channels"]
    },
    {
      id: "mcp-obsidian",
      name: "Obsidian MCP",
      category: "mcp",
      tagline: "وصول الوكيل لخزانة Obsidian عبر REST محلي.",
      description:
        "خادم يربط الوكيل بخزانة Obsidian الخاصة بك عبر إضافة Local REST API: قراءة وتعديل الملاحظات والبحث فيها. يحول ملاحظاتك الشخصية إلى معرفة حية يستطيع الوكيل الاستفادة منها.",
      benefits: [
        "قراءة وتعديل ملاحظات Obsidian مباشرة.",
        "بحث في خزانتك المعرفية كلها.",
        "يعمل محليًا بالكامل."
      ],
      usage: [
        "ثبّت إضافة Local REST API في Obsidian واحصل على التوكن.",
        "أضف الخادم مع التوكن.",
        "اطلب البحث في ملاحظاتك أو إضافة ملاحظة جديدة."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"obsidian\": {\n      \"type\": \"local\",\n      \"command\": [\"uvx\", \"mcp-obsidian\"],\n      \"environment\": { \"OBSIDIAN_API_KEY\": \"your_key\" },\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json",
        steps: ["راجع مستودع الخادم لأحدث أمر تشغيل موثق."]
      },
      link: "https://github.com/MarkusPfundstein/mcp-obsidian",
      author: "MarkusPfundstein",
      tags: ["obsidian", "notes", "knowledge", "local"]
    },
    {
      id: "mcp-memory-service",
      name: "Memory Service MCP",
      category: "mcp",
      tagline: "ذاكرة دلالية للوكلاء مع بحث متجهي وتخزين دائم.",
      description:
        "خدمة ذاكرة متقدمة للوكلاء: تخزين المعرفة والذكريات مع بحث دلالي متجهي، وتخزين دائم يبقى عبر الجلسات. واحدة من أكثر حلول الذاكرة نجاحًا في منظومة MCP.",
      benefits: [
        "استرجاع دلالي ذكي للذكريات.",
        "تخزين دائم مستقل عن الجلسات.",
        "أدوات إدارة كاملة للمحتوى المحفوظ."
      ],
      usage: [
        "أضف الخادم في تهيئتك.",
        "اطلب من الوكيل تذكر معلومات مهمة.",
        "ستُستدعى تلقائيًا عند الحاجة في الجلسات التالية."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"memory-service\": {\n      \"type\": \"local\",\n      \"command\": [\"uvx\", \"mcp-memory-service\"],\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json"
      },
      link: "https://github.com/doobidoo/mcp-memory-service",
      author: "doobidoo",
      tags: ["memory", "semantic", "vector", "persistent"]
    },
    {
      id: "mcp-ragdocs",
      name: "RAG Docs MCP",
      category: "mcp",
      tagline: "استرجاع المعرفة من مستنداتك عبر بحث متجهي منظم.",
      description:
        "خادم RAG عملي: يفهرس مستنداتك (توثيق، ملاحظات، كتب) ويتيح استرجاع المقاطع ذات الصلة بالبحث المتجهي. يبني قاعدة معرفتك الخاصة ويتيح للوكيل الرجوع إليها بدل الاعتماد على ذاكرته التدريبية.",
      benefits: [
        "استرجاع دقيق من مستنداتك الخاصة.",
        "فهرسة محلية آمنة.",
        "جودة إجابات أعلى بمرجعية حقيقية."
      ],
      usage: [
        "أضف الخادم وفهرس مستنداتك فيه.",
        "اسأل الوكيل عن أي شيء في مستنداتك.",
        "سيستشهد المقاطع الفعلية ذات الصلة."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"ragdocs\": {\n      \"type\": \"local\",\n      \"command\": [\"uvx\", \"mcp-ragdocs\"],\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json"
      },
      link: "https://github.com/hannesrudolph/mcp-ragdocs",
      author: "hannesrudolph",
      tags: ["rag", "docs", "retrieval", "knowledge"]
    },
    {
      id: "mcp-todoist",
      name: "Todoist MCP",
      category: "mcp",
      tagline: "إدارة مهامك ومشاريعك في Todoist من الجلسة.",
      description:
        "خادم للتعامل مع Todoist: إدارة المهام والمشاريع والأقسام والتسميات. يربط قائمة مهامك الشخصية بالوكيل فيمكنه إضافة مهام أثناء العمل أو تلخيص يومك وتنظيم أولوياتك.",
      benefits: [
        "إضافة وتنظيم مهام أثناء العمل بلا مغادرة الجلسة.",
        "عرض وتحديث كل كيانات Todoist.",
        "مزامنة مهامك مع بقية أدواتك."
      ],
      usage: [
        "احصل على توكن Todoist API من إعدادات حسابك.",
        "أضف الخادم مع التوكن.",
        "اطلب إضافة مهمة أو عرض مهام اليوم."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"todoist\": {\n      \"type\": \"local\",\n      \"command\": [\"uvx\", \"todoist-v1-mcp-server\"],\n      \"environment\": { \"TODOIST_API_TOKEN\": \"your_token\" },\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json",
        steps: ["راجع مستودع الخادم لأحدث أمر تشغيل موثق."]
      },
      link: "https://github.com/christulino/todoist-v1-mcp-server",
      author: "christulino",
      tags: ["todoist", "tasks", "productivity", "planning"]
    },
    {
      id: "mcp-metabase",
      name: "Metabase MCP",
      category: "mcp",
      tagline: "تحليلات بلغة طبيعية فوق لوحات Metabase.",
      description:
        "خادم للتعامل مع Metabase: التحليل باللغة الطبيعية، والاستعلام على لوحاتك ومجموعات أسئلتك، وتوليد SQL جديد. يحول أدوات BI لديك إلى أسئلة مباشرة للوكيل.",
      benefits: [
        "تحليل بيانات المؤسسة بلغة طبيعية.",
        "استفادة من لوحات Metabase الموجودة.",
        "توليد استعلامات SQL جديدة موثقة."
      ],
      usage: [
        "أضف الخادم مع رابط Metabase ومفتاح API.",
        "اسأل سؤالًا تحليليًا عن بياناتك.",
        "اطلب بناء لوحة أو تقرير جديد."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"metabase\": {\n      \"type\": \"local\",\n      \"command\": [\"uvx\", \"metabase-mcp\"],\n      \"environment\": { \"METABASE_URL\": \"https://your-metabase\", \"METABASE_API_KEY\": \"your_key\" },\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json",
        steps: ["راجع مستودع الخادم لأحدث أمر تشغيل موثق."]
      },
      link: "https://github.com/1luvc0d3/metabase-mcp",
      author: "1luvc0d3",
      tags: ["metabase", "bi", "analytics", "dashboards"]
    },
    {
      id: "mcp-n8n",
      name: "n8n MCP",
      category: "mcp",
      tagline: "بناء أتمتة n8n workflows للوكيل وقراءة ما هو قائم.",
      description:
        "خادم يساعد الوكيل على بناء workflows أتمتة في n8n: إنشاء سير العمل الجديد وقراءة الحالي وفهم بنيته وتصحيحه. يجعل إدارة أتمتتك المؤسسية في متناول جلسة الوكيل.",
      benefits: [
        "بناء n8n workflows بالوصف الطبيعي.",
        "فهم وتصحيح الأتمتات الحالية.",
        "توظيف منظومة عقد n8n الغنية."
      ],
      usage: [
        "أضف الخادم مع بيانات n8n API الخاصة بك.",
        "صف الأتمتة التي تريدها.",
        "دع الوكيل يبنيها ويختبرها في مثيلك."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"n8n\": {\n      \"type\": \"local\",\n      \"command\": [\"npx\", \"-y\", \"n8n-mcp\"],\n      \"environment\": { \"N8N_API_URL\": \"https://your-n8n\", \"N8N_API_KEY\": \"your_key\" },\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json",
        steps: ["راجع مستودع الخادم لأحدث أمر تشغيل موثق."]
      },
      link: "https://github.com/AutomateLab-tech/n8n-mcp",
      author: "AutomateLab-tech",
      tags: ["n8n", "automation", "workflows", "integration"]
    },
    {
      id: "mcp-postman",
      name: "Postman MCP",
      category: "mcp",
      tagline: "تفاعل الوكيل مع مجموعات ومطالبات Postman API.",
      description:
        "خادم للتعامل مع Postman: الوصول إلى مجموعات API ومعلومات المطالبات وتنفيذها. مفيد عند تطوير أواختبار واجهات REST بمساعدة وكيل يرى كل مطالباتك المعرّفة.",
      benefits: [
        "رؤية كاملة لمجموعات Postman من الجلسة.",
        "اختبار وتنفيذ المطالبات مباشرة.",
        "توثيق API منظور للوكيل."
      ],
      usage: [
        "احصل على مفتاح Postman API.",
        "أضف الخادم مع المفتاح.",
        "اطلب تنفيذ مطالبة معينة أو فحص مجموعة API."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"postman\": {\n      \"type\": \"local\",\n      \"command\": [\"npx\", \"-y\", \"postman-mcp-server\"],\n      \"environment\": { \"POSTMAN_API_KEY\": \"your_key\" },\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json",
        steps: ["راجع مستودع الخادم لأحدث أمر تشغيل موثق."]
      },
      link: "https://github.com/delano/postman-mcp-server",
      author: "delano",
      tags: ["postman", "api", "testing", "rest"]
    },
    {
      id: "mcp-funes",
      name: "Hugging Face Funes",
      category: "mcp",
      tagline: "استرجاع جلساتك السابقة من أدوات متعددة عبر Funes.",
      description:
        "خادم رسمي من Hugging Face: يفهرس ويسترجع جلساتك السابقة من أدوات البرمجة المتعددة (مثل Claude Code و Codex) لتعيد استخدامها في سياق جديد. الذاكرة المؤسسية لكل خبراتك مع الوكلاء.",
      benefits: [
        "استرجاع خبراتك السابقة من عدة أدوات.",
        "خادم رسمي من Hugging Face.",
        "منع إعادة اختراع العجلة في كل جلسة."
      ],
      usage: [
        "أضف الخادم في تهيئتك.",
        "اطلب تذكر كيف حللت مشكلة مشابهة سابقًا.",
        "سيسحب الحلول الموثقة من جلساتك القديمة."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"funes\": {\n      \"type\": \"local\",\n      \"command\": [\"uvx\", \"funes\"],\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json",
        steps: ["راجع مستودع الخادم لأحدث أمر تشغيل موثق."]
      },
      link: "https://github.com/huggingface/funes",
      author: "Hugging Face (رسمي)",
      tags: ["memory", "sessions", "huggingface", "recall"]
    }
  );
})(window.OC_DATA = window.OC_DATA || []);
