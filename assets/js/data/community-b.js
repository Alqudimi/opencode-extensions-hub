/* ============================================================================
   community-b.js — إضافات المجتمع (2/2): التنسيق، الإشعارات، المراقبة، TUI
   البيانات مجمعة من npm و GitHub و awesome-opencode بتاريخ 2026-12
   ========================================================================== */

(function (registry) {
  registry.push(
    /* -------------------------- تنسيق الوكلاء -------------------------- */
    {
      id: "oh-my-opencode",
      name: "oh-my-opencode",
      category: "community",
      tagline: "حزمة وكلاء وأدوات جاهزة «كل شيء مضمّن» لـ OpenCode.",
      description:
        "أشهر حزمة تنسيق شاملة للمجتمع: تجمع مجموعة وكلاء متخصصين وأدوات مسبقة البناء ونماذج إعدادات مجربة في إضافة واحدة، فتحصل على تجربة غنية خارج الصندوق بدل تجميع كل شيء بنفسك. تُعد نقطة انطلاق شائعة جدًا للقادمين الجدد إلى OpenCode.",
      benefits: [
        "تجربة متكاملة من أول تثبيت بلا تجميع يدوي.",
        "وكلاء متخصصون جاهزون لمهام التطوير المعتادة.",
        "مجتمع نشط وتحديثات مستمرة."
      ],
      usage: [
        "ثبّت الحزمة وستضيف وكلاءها وأدواتها تلقائيًا.",
        "استعرض الوكلاء الجدد المتاحين في قائمة الوكلاء.",
        "كلّف الوكيل المناسب بكل نوع من المهام."
      ],
      install: {
        code: "opencode plugin add oh-my-opencode@latest",
        codeType: "bash"
      },
      link: "https://github.com/code-yeongyu/oh-my-openagent",
      author: "code-yeongyu",
      tags: ["orchestration", "agents", "harness", "bundle"],
      featured: true
    },
    {
      id: "oh-my-opencode-slim",
      name: "oh-my-opencode-slim",
      category: "community",
      tagline: "نسخة خفيفة من الحزمة الشهيرة بمزج نماذج وتفويض تلقائي.",
      description:
        "النسخة النحيفة من حزمة oh-my-opencode: تنسيق متعدد الوكلاء ووكلاء أخف وأستهلاك رموز أقل، مع مزج ذكي بين النماذج وتفويض تلقائي للمهام على الوكيل المناسب. اختيار من يريد قوة التنسيق دون التكلفة الكاملة.",
      benefits: [
        "أداء أخف واستهلاك رموز أقل من الحزمة الكاملة.",
        "مزج نماذج ذكي يوزع المهام على الأنسب لكل منها.",
        "تفويض تلقائي يبسط سير العمل اليومي."
      ],
      usage: [
        "ثبّت الحزمة النحيفة مكان الكاملة إن كنت حساسًا للتكلفة.",
        "دع التفويض التلقائي يوجه مهامك للوكيل المناسب.",
        "خصص مزج النماذج من إعدادات الإضافة."
      ],
      install: {
        code: "opencode plugin add oh-my-opencode-slim@latest",
        codeType: "bash"
      },
      link: "https://github.com/alvinunreal/oh-my-opencode-slim",
      author: "alvinunreal",
      tags: ["orchestration", "slim", "routing", "delegation"]
    },
    {
      id: "opencode-swarm",
      name: "opencode-swarm",
      category: "community",
      tagline: "سرب وكلاء بنمط المحور-والأطراف مع بوابات تحقق إلزامية.",
      description:
        "ينسّق سربًا من الوكلاء على نمط المحور والأطراف: وكيل معماري يخطط ويوزع، ووكلاء مراجعة واختبار وأمن يتحققون من النتائج قبل اعتمادها. كل مهمة تعبر بوابات تحقق قبل القبول، ما يرفع جودة المخرجات في المشاريع الجادة.",
      benefits: [
        "معمارية معماري/مراجع/مختبر/أمن واضحة الأدوار.",
        "بوابات تحقق تمنع تسليم عمل ناقص أو مكسور.",
        "أمر /swarm diagnose لفحص حالة السرب."
      ],
      usage: [
        "ثبّت السرب ثم اطلب من الوكيل المعماري التخطيط لمهمة كبيرة.",
        "راقب عمل وكلاء المراجعة والاختبار والأمن في الأطراف.",
        "استخدم /swarm diagnose عند أي مشكلة."
      ],
      install: {
        code: "opencode plugin add opencode-swarm@latest",
        codeType: "bash",
        steps: [
          "ملاحظة: يعتمد التثبيت الرسمي في المستودع على تثبيت عالمي ثم أمر التفعيل؛ راجع README."
        ]
      },
      link: "https://github.com/ZaxbyHub/opencode-swarm",
      author: "ZaxbyHub",
      tags: ["swarm", "orchestration", "verification", "architect"]
    },
    {
      id: "opencode-ensemble",
      name: "@hueyexe/opencode-ensemble",
      category: "community",
      tagline: "فرق وكلاء متوازية تتواصل فيما بينها وتتشارك المهام.",
      description:
        "تدير فرقًا من الوكلاء تعمل بالتوازي مع رسائل مباشرة بين الأعضاء ومهام مشتركة وتنفيذ منسق. عندما يكون لديك عدة ملفات أو عدة مسارات عمل مستقلة، توزع الإضافة الحمل على الفريق وتنسق النتائج في النهاية.",
      benefits: [
        "توازٍ حقيقي يسرّع المشاريع متعددة الملفات.",
        "قنوات تواصل بين الوكلاء لتنسيق القرارات.",
        "لوحة مهام مشتركة تمنع تكرار العمل."
      ],
      usage: [
        "ثبّت الإضافة وحدد فريقك من الوكلاء.",
        "وزّع المهام ودع الأعضاء ينسقون فيما بينهم.",
        "اجمع النتائج المنسقة في نهاية التشغيل."
      ],
      install: {
        code: "opencode plugin add @hueyexe/opencode-ensemble@latest",
        codeType: "bash"
      },
      link: "https://github.com/hueyexe/opencode-ensemble",
      author: "hueyexe",
      tags: ["parallel", "teams", "messaging", "tasks"]
    },

    /* ---------------------------- الإشعارات ---------------------------- */
    {
      id: "opencode-notifier",
      name: "@mohak34/opencode-notifier",
      category: "community",
      tagline: "إشعارات سطح مكتب وأصوات عند الأذونات والإنجاز والأخطاء.",
      description:
        "الإضافة الأشهر للإشعارات: تنبهك بأصوات ونوافذ منبثقة عند طلب الوكيل إذنًا، وعند انتهاء مهمة طويلة، وعند حدوث خطأ. تدعم macOS و Linux و Windows وتنقذك من متابعة الشاشة أثناء المهام الطويلة.",
      benefits: [
        "حرية مغادرة الشاشة مع ضمان عدم تفويت أي طلب إذن.",
        "تنبيه فوري عند إنجاز المهام الطويلة.",
        "دعم كامل للأنظمة الثلاثة مع خيارات صوت وأمر مخصص."
      ],
      usage: [
        "ثبّت الإضافة وستبدأ الإشعارات تلقائيًا.",
        "راجع إعداداتها لاختيار الأصوات والأحداث المهمة لك.",
        "اترك الوكيل يعمل وتعالَ عند سماع التنبيه."
      ],
      install: {
        code: "opencode plugin add @mohak34/opencode-notifier@latest",
        codeType: "bash"
      },
      link: "https://github.com/mohak34/opencode-notifier",
      author: "mohak34",
      tags: ["notifications", "desktop", "sound", "permissions"],
      featured: true
    },
    {
      id: "opencode-telegram",
      name: "opencode-telegram",
      category: "community",
      tagline: "إشعارات Telegram مع إمكانية الرد والموافقة عن بعد.",
      description:
        "أكثر من مجرد إشعارات: ترسل أحداث الجلسة إلى بوت Telegram وتتيح الرد على أسئلة الوكيل وطلبات الإذن مباشرة من هاتفك. مثالية لمن يترك مهامًا طويلة تعمل ويريد التحكم الكامل أثناء تنقله.",
      benefits: [
        "تحكم كامل عن بعد من تطبيق Telegram في جيبك.",
        "الموافقة على الأذونات دون العودة لجهاز العمل.",
        "متابعة سير المهام الطويلة أثناء الانشغال بغيرها."
      ],
      usage: [
        "أنشئ بوت Telegram عبر BotFather واحصل على التوكن.",
        "ثبّت الإضافة وأضف التوكن ومعرف محادثتك.",
        "تفاعل مع الوكيل من هاتفك مباشرة."
      ],
      install: {
        code: "opencode plugin add opencode-telegram@latest",
        codeType: "bash"
      },
      link: "https://www.npmjs.com/package/opencode-telegram",
      author: "مجتمع OpenCode",
      tags: ["telegram", "notifications", "remote", "mobile"]
    },
    {
      id: "opencode-ntfy",
      name: "opencode-ntfy.sh",
      category: "community",
      tagline: "إشعارات فورية مفتوحة المصدر عبر خدمة ntfy.sh.",
      description:
        "إضافة إشعارات تعتمد على ntfy.sh مفتوحة المصدر؛ ترسل لك تنبيهات على الهاتف أو أي جهاز عبر قنوات بسيطة بلا تسجيل ولا خدمات وسطية معقدة. خيار خفيف ومجاني تمامًا لعشاق الأدوات المفتوحة.",
      benefits: [
        "بلا حسابات ولا رسوم: قناة اسم فقط وتوصلك التنبيهات.",
        "مفتوح المصدر من الطرف إلى الطرف.",
        "يدمج مع تطبيق ntfy الرسمي على iOS و Android."
      ],
      usage: [
        "ثبّت تطبيق ntfy واشترك بقناة باسم تختاره.",
        "ثبّت الإضافة وحدد اسم القناة نفسه.",
        "ستصلك إشعارات الجلسة على جهازك مباشرة."
      ],
      install: {
        code: "opencode plugin add opencode-ntfy.sh@latest",
        codeType: "bash"
      },
      link: "https://github.com/lannuttia/opencode-ntfy.sh",
      author: "lannuttia",
      tags: ["notifications", "ntfy", "self-hosted", "push"]
    },

    /* ---------------------------- المراقبة ---------------------------- */
    {
      id: "opencode-langfuse",
      name: "@langfuse/opencode-observability-plugin",
      category: "community",
      tagline: "تتبع كامل لجلساتك وتكاليفك داخل منصة Langfuse.",
      description:
        "أداة المراقبة الرسمية من فريق Langfuse: ترسل بيانات تتبع الجلسات (traces) وكل نداء نموذج وأداة إلى منصة Langfuse لتحليلها، مع تتبع التكاليف وإصدارات المطالبات. تحول جلساتك من صندوق أسود إلى لوحة قياس قابلة للتفسير.",
      benefits: [
        "رؤية تفصيلية لكل نداء نموذج وأداة في كل جلسة.",
        "قياس التكاليف الفعلية وتحسين الإنفاق.",
        "دعم رسمي من Langfuse مع توثيق متكامل."
      ],
      usage: [
        "أنشئ مشروعًا في Langfuse واحصل على مفاتيحك.",
        "ثبّت الإضافة وأضف المفاتيح إلى الإعدادات.",
        "افتح لوحة Langfuse وراقب جلساتك لحظة بلحظة."
      ],
      install: {
        code: "opencode plugin add @langfuse/opencode-observability-plugin@latest",
        codeType: "bash"
      },
      link: "https://github.com/langfuse/opencode-observability-plugin",
      author: "Langfuse",
      tags: ["observability", "langfuse", "tracing", "cost"]
    },
    {
      id: "opencode-plugin-otel",
      name: "opencode-plugin-otel",
      category: "community",
      tagline: "تصدير بيانات OpenTelemetry من جلسات OpenCode.",
      description:
        "يصدّر مقاييس وتتبعات OpenTelemetry من جلساتك إلى أي خلفية متوافقة (Jaeger، Prometheus، أو أي نظام OTel). مثالي للفرق التي لديها بنية مراقبة قياسية وتريد إدخال وكيل البرمجة فيها بلا أدوات خاصة.",
      benefits: [
        "معيار OTel المفتوح: يعمل مع أي_backend متوافق.",
        "توحيد المراقبة بين الوكيل وبقية أنظمتك.",
        "نفس أنماط مراقبة Claude Code التي ألهمتها الإضافة."
      ],
      usage: [
        "ثبّت الإضافة وحدد عنوان خلفية OTel لديك.",
        "ابدأ جلسة عمل وستتدفق البيانات إليها.",
        "افحص التتبعات في Jaeger أو لوحتك المعتادة."
      ],
      install: {
        code: "opencode plugin add opencode-plugin-otel@latest",
        codeType: "bash"
      },
      link: "https://github.com/DEVtheOPS/opencode-plugin-otel",
      author: "DEVtheOPS",
      tags: ["otel", "opentelemetry", "tracing", "monitoring"]
    },
    {
      id: "opencode-telemetry",
      name: "opencode-telemetry",
      category: "community",
      tagline: "تخزين إحصاءات الجلسات في SQLite مع ملخصات تكلفة.",
      description:
        "إضافة مراقبة محلية بالكامل: تحفظ إحصاءات جلساتك (الرموز، النماذج، الأدوات) في قاعدة SQLite محلية وتولّد ملخصات تكلفة عبر الجلسات. لا سحابة ولا حسابات؛ أرقامك تبقى عندك وتراها متى شئت.",
      benefits: [
        "خصوصية كاملة: كل البيانات في ملف محلي.",
        "ملخصات تكلفة عملية عبر الجلسات والمشاريع.",
        "استعلام البيانات بأي أداة SQL عند الحاجة."
      ],
      usage: [
        "ثبّت الإضافة وستبدأ بتسجيل الإحصاءات تلقائيًا.",
        "استعرض ملخصات التكلفة من داخل الواجهة.",
        "افتح ملف SQLite لتحليلات SQL حرة."
      ],
      install: {
        code: "opencode plugin add opencode-telemetry@latest",
        codeType: "bash"
      },
      link: "https://github.com/agostinilabsrl/opencode-telemetry",
      author: "agostinilabsrl",
      tags: ["telemetry", "sqlite", "costs", "local"]
    },
    {
      id: "opencode-wakatime",
      name: "opencode-wakatime",
      category: "community",
      tagline: "تتبع وقتك مع OpenCode تلقائيًا في لوحة WakaTime.",
      description:
        "تكامل مع خدمة WakaTime الشهيرة لتتبع وقت البرمجة: تسجل الإضافة فترة عملك مع الوكيل وتظهر ضمن لوحاتك وإحصاءاتك في WakaTime مثل أي محرر آخر. ممتازة لمن يقيس وقته ويحلل عاداته.",
      benefits: [
        "إدماج وقت العمل مع الوكيل في نفس لوحة WakaTime.",
        "إحصاءات تلقائية بلا تدخل يدوي.",
        "رؤية حقيقية لكم الوقت الذي تقضيه مع الوكيل."
      ],
      usage: [
        "أضف مفتاح WakaTime الخاص بحسابك.",
        "ثبّت الإضافة وسيبدأ التسجيل تلقائيًا.",
        "راجع لوحة WakaTime لرؤية وقت OpenCode ضمن إحصاءاتك."
      ],
      install: {
        code: "opencode plugin add opencode-wakatime@latest",
        codeType: "bash"
      },
      link: "https://github.com/angristan/opencode-wakatime",
      author: "angristan",
      tags: ["wakatime", "time", "tracking", "stats"]
    },

    /* ------------------------- واجهة TUI ------------------------- */
    {
      id: "opencode-md-table-formatter",
      name: "@franlol/opencode-md-table-formatter",
      category: "community",
      tagline: "تنسيق جداول Markdown تلقائيًا مع إخفاء أنيق داخل TUI.",
      description:
        "تحسّن تجربة قراءة جداول Markdown في واجهة OpenCode: تعيد تنسيقها محاذاة الأعمدة، وتضيف ميزة إخفاء (concealment) أنيقة تشبه التي تعرفها من Neovim، فتبدو الجداول مرتبة بدل أعمدة متناثرة.",
      benefits: [
        "جداول Markdown مقروءة ومنسقة في الواجهة النصية.",
        "محاذاة أعمدة تلقائية بلا مجهود يدوي.",
        "ميزة الإخفاء تجعل العرض أنظف بكثير."
      ],
      usage: [
        "ثبّت الإضافة وافتح ملفًا فيه جداول Markdown.",
        "ستلاحظ التنسيق والإخفاء تلقائيًا في العرض.",
        "اكتب جداولك بحرية؛ التنسيق يتكفل به الوكيل والإضافة."
      ],
      install: {
        code: "opencode plugin add @franlol/opencode-md-table-formatter@latest",
        codeType: "bash"
      },
      link: "https://github.com/franlol/opencode-md-table-formatter",
      author: "franlol",
      tags: ["tui", "markdown", "tables", "formatting"]
    },
    {
      id: "opencode-dir-tree-tui",
      name: "opencode-dir-tree-tui",
      category: "community",
      tagline: "شريط جانبي بشجرة ملفات المشروع وحالة Git مباشرة.",
      description:
        "تضيف شريطًا جانبيًا في واجهة TUI يعرض شجرة ملفات مشروعك مع حالة Git لكل ملف (معدّل، جديد، محذوف). ترى بنية مشروعك وتغييراته في لمحة دون مغادرة الواجهة.",
      benefits: [
        "رؤية فورية لبنية المشروع وحالة Git.",
        "تنقل أسرع في الملفات من داخل TUI.",
        "لا حاجة لفتح مستكشف ملفات أو أمر git منفصل."
      ],
      usage: [
        "ثبّت الإضافة وستظهر شجرة الملفات في الشريط الجانبي.",
        "تنقل بين الملفات واستعرض حالة Git لكل منها.",
        "استخدمها لفهم شكل المشروع أثناء عمل الوكيل عليه."
      ],
      install: {
        code: "opencode plugin add opencode-dir-tree-tui@latest",
        codeType: "bash"
      },
      link: "https://github.com/aihaipeng/opencode-dir-tree-tui",
      author: "aihaipeng",
      tags: ["tui", "file-tree", "git", "sidebar"]
    },
    {
      id: "opencode-snippets",
      name: "opencode-snippets",
      category: "community",
      tagline: "توسيع نصوص فوري بالهاشتاغ: اكتب # وأحصل على المقتطف.",
      description:
        "إضافة إنتاجية لطيفة: تعرّف مقتطفات نصية بوسوم هاشتاغ، وعند كتابة الوسم في الواجهة يتمدد إلى نصه الكامل فورًا. تختصر مطالباتك المتكررة وسياقاتك الجاهزة إلى كلمة واحدة.",
      benefits: [
        "تسريع كتابة المطالبات المتكررة بشكل كبير.",
        "مكتبة سياقات شخصية قابلة للنمو مع الوقت.",
        "توسيع فوري داخل الواجهة بلا خطوات إضافية."
      ],
      usage: [
        "عرّف مقتطفاتك مع وسومها في ملفات الإضافة.",
        "اكتب الوسم في الواجهة وسيتمدد تلقائيًا.",
        "وسّع مكتبتك مع كل سياق تستخدمه مرارًا."
      ],
      install: {
        code: "opencode plugin add opencode-snippets@latest",
        codeType: "bash"
      },
      link: "https://github.com/JosXa/opencode-snippets",
      author: "JosXa",
      tags: ["snippets", "productivity", "tui", "expansion"]
    },
    {
      id: "opencode-visual-cache",
      name: "opencode-visual-cache",
      category: "community",
      tagline: "شريط جانبي يعرض نسبة استفادتك من الكاش اللحظية.",
      description:
        "تعرض لك هذه الإضافة في الوقت الحقيقي نسبة إصابات الكاش (cache hit rate) على النموذج في شريط جانبي مخصص؛ وكلما ارتفعت النسبة انخفضت تكلفتك الفعلية. أداة مثالية لضبط أسلوب عملك لتقليل الرموز غير المخزنة.",
      benefits: [
        "مراقبة حية لكفاءة الكاش وتأثيرها المباشر على التكلفة.",
        "فهم فوري لماذا قد ترتفع الفاتورة في جلسة معينة.",
        "تحسين سلوك المطالبات بناء على أرقام حقيقية."
      ],
      usage: [
        "ثبّت الإضافة وافتح الشريط الجانبي الخاص بها.",
        "راقب النسبة أثناء العمل؛ المرتفعة تعني توفيرًا.",
        "عدّل أسلوب مطالباتك لرفع النسبة تدريجيًا."
      ],
      install: {
        code: "opencode plugin add opencode-visual-cache@latest",
        codeType: "bash"
      },
      link: "https://github.com/Hotakus/opencode-visual-cache",
      author: "Hotakus",
      tags: ["tui", "cache", "cost", "sidebar"]
    },
    {
      id: "opencode-rtl",
      name: "opencode-rtl",
      category: "community",
      tagline: "دعم الاتجاه من اليمين لليسار للنصوص العربية في الواجهة.",
      description:
        "إضافة قيّمة جدًا لمستخدمي العربية: تحسّن عرض النصوص RTL في واجهة OpenCode بحيث تظهر الجمل العربية باتجاهها الصحيح وتناسقها السليم بدل الاضطراب البصري المعتاد في أدوات الطرفية.",
      benefits: [
        "عرض صحيح ومريح للنصوص العربية داخل الواجهة.",
        "تجربة قراءة سليمة لمطالباتك وأجوبة الوكيل بالعربية.",
        "حل مشكلة مزمنة في أدوات الطرفية للمستخدم العربي."
      ],
      usage: [
        "ثبّت الإضافة إذا كنت تكتب بالعربية في جلساتك.",
        "ستلاحظ تحسن محاذاة واتجاه النصوص فورًا.",
        "راجع خياراتها لضبط التفاصيل حسب ذوقك."
      ],
      install: {
        code: "opencode plugin add opencode-rtl@latest",
        codeType: "bash"
      },
      link: "https://github.com/razavioo/opencode-rtl",
      author: "razavioo",
      tags: ["rtl", "arabic", "tui", "localization"]
    },

    /* -------------------- المتصفح والبحث والويب -------------------- */
    {
      id: "opencode-chrome-devtools",
      name: "opencode-chrome-devtools",
      category: "community",
      tagline: "أتمتة متصفح عبر بروتوكول Chrome DevTools مباشرة.",
      description:
        "منحة قوية لتطوير الويب: تمنح الوكيل أدوات تشغيل المتصفح والتفاعل معه عبر بروتوكول CDP مباشرة بلا إضافات ولا مضيف محلي؛ يستطيع فتح صفحات، وفحص أخطاء الكونسول، والتقاط لقطات، واختبار الواجهات بشكل حقيقي.",
      benefits: [
        "اختبار حقيقي للواجهات بلا بيئات وسيطة.",
        "تشخيص أخطاء الكونسول والشبكة مباشرة من الجلسة.",
        "تصميم متأصل بلا متطلبات تثبيت معقدة."
      ],
      usage: [
        "ثبّت الإضافة وسيتوفر للوكيل أدوات المتصفح.",
        "اطلب فتح صفحة التطوير وفحص أخطائها.",
        "كلّفه بتصحيح مشاكل الواجهة مبنيًا على ما يراه فعليًا."
      ],
      install: {
        code: "opencode plugin add opencode-chrome-devtools@latest",
        codeType: "bash"
      },
      link: "https://github.com/different-ai/opencode-browser",
      author: "different-ai",
      tags: ["browser", "cdp", "testing", "web"]
    },
    {
      id: "opencode-tavily-plugin",
      name: "@tavily/opencode-plugin",
      category: "community",
      tagline: "بحث ويب AI مخصص للوكلاء من Tavily بشكل رسمي.",
      description:
        "التكامل الرسمي من Tavily: يمنح الوكيل أدوات البحث في الويب واستخراج المحتوى والزحف والبحث العميق المحسّنة خصيصًا للوكلاء البرمجيين. نتيجة دقيقة ومحدثة بدل الاعتماد على معرفة النموذج القديمة.",
      benefits: [
        "بحث مخصص للوكلاء بنتائج نظيفة ومباشرة.",
        "أربع أدوات: بحث، استخراج، زحف، وبحث عميق.",
        "تكامل رسمي مدعوم من مزود الخدمة نفسه."
      ],
      usage: [
        "احصل على مفتاح Tavily API (لديها خطة مجانية).",
        "ثبّت الإضافة وأضف المفتاح.",
        "اطلب من الوكيل البحث عن أي معلومة حديثة."
      ],
      install: {
        code: "opencode plugin add @tavily/opencode-plugin@latest",
        codeType: "bash"
      },
      link: "https://www.npmjs.com/package/@tavily/opencode-plugin",
      author: "Tavily",
      tags: ["search", "web", "tavily", "research"],
      featured: true
    },
    {
      id: "opencode-context7",
      name: "@upstash/context7-opencode",
      category: "community",
      tagline: "توثيق مكتبات محدث لحظيًا عبر Context7 من Upstash.",
      description:
        "التكامل الرسمي لخدمة Context7: يحضر توثيق المكتبات والأطر محدثًا دائمًا إلى جلساتك، فيتوقف الوكيل عن توليد أكواد بمراجع قديمة. عندما تسأله عن مكتبة ما، يقرأ الوثائق الحقيقية الأحدث لا تخمينه من بيانات التدريب.",
      benefits: [
        "إجابات مبنية على أحدث توثيق فعلي للمكتبات.",
        "إنهاء مشكلة المراجع القديمة في الأكواد المولدة.",
        "توصيل رسمي من Upstash مع مهارة توثيق مدمجة."
      ],
      usage: [
        "ثبّت الإضافة (قد تحتاج مفتاح Context7 المجاني).",
        "اسأل عن أي مكتبة وسيستشير الوكيل توثيقها الحالي.",
        "اطلب إضافة 'use context7' في مطالبتك عند الحاجة."
      ],
      install: {
        code: "opencode plugin add @upstash/context7-opencode@latest",
        codeType: "bash"
      },
      link: "https://github.com/upstash/context7",
      author: "Upstash",
      tags: ["docs", "context7", "upstash", "libraries"],
      featured: true
    },

    /* ------------------- المهارات والأمان والأتمتة ------------------- */
    {
      id: "opencode-skills-collection",
      name: "opencode-skills-collection",
      category: "community",
      tagline: "تنزيل وتحديث تلقائي لمهارات المجتمع المختارة.",
      description:
        "تدير هذه الإضافة مجموعة مهارات (Skills) منتقاة للمجتمع: تنزلها وتحدثها تلقائيًا، فيحصل وكيلك على قدرات جديدة جاهزة بلا تتبع يدوي لكل مستودع. نظام المهارات يجعل إضافة المعرفة التخصصية مسألة سطور لا مشاريع.",
      benefits: [
        "مهارات جديدة تصلك وتتحدث تلقائيًا.",
        "لا حاجة لتتبع عشرات المستودعات يدويًا.",
        "قدرات جاهزة تغطي حالات استخدام شائعة."
      ],
      usage: [
        "ثبّت الإضافة وستجهز المجموعة المختارة تلقائيًا.",
        "استعرض المهارات المتاحة للوكيل داخل الواجهة.",
        "اطلب من الوكيل استخدام مهارة معينة عند الحاجة."
      ],
      install: {
        code: "opencode plugin add opencode-skills-collection@latest",
        codeType: "bash"
      },
      link: "https://github.com/FrancoStino/opencode-skills-collection",
      author: "FrancoStino",
      tags: ["skills", "automation", "updates", "community"]
    },
    {
      id: "opencode-sandbox",
      name: "opencode-sandbox-plugin",
      category: "community",
      tagline: "عزل أوامر الوكيل داخل صندوق رمل Anthropic الآمن.",
      description:
        "إضافة أمان تدير تنفيذ أوامر الوكيل داخل بيئة معزولة عبر حزمة @anthropic-ai/sandbox-runtime، فيقتصر الضرر المحتمل لأي أمر خطأ داخل الصندوق بدل جهازك. توازن ممتاز بين قوة الأتمتة وسلامة النظام.",
      benefits: [
        "حماية نظامك من أوامر غير متوقعة أو خطرة.",
        "عزل حقيقي عبر بنية الصناديق المعزولة.",
        "راحة بال عند تشغيل أوامر حساسة أو غير مألوفة."
      ],
      usage: [
        "ثبّت الإضافة وستمر الأوامر عبر الصندوق المعزول.",
        "استخدمها خاصة عند تجريب أكواد أو أدوات جديدة.",
        "راجع مستودعها لخيارات تكوين مستوى العزل."
      ],
      install: {
        code: "opencode plugin add opencode-sandbox-plugin@latest",
        codeType: "bash"
      },
      link: "https://github.com/isanchez31/opencode-sandbox-plugin",
      author: "isanchez31",
      tags: ["security", "sandbox", "safety", "isolation"]
    },
    {
      id: "envsitter-guard",
      name: "envsitter-guard",
      category: "community",
      tagline: "حارس يمنع تسرّب ملفات .env وبيانات الاعتماد نهائيًا.",
      description:
        "إضافة حماية متخصصة تراقب محاولات قراءة أو إرسال ملفات .env وتوقفها، فلا تنتهي أسرارك (مفاتيح API وكلمات مرور قواعد البيانات) في سياق النموذج أو سجلاته. تعمل مع الجيلين الأول والثاني من OpenCode.",
      benefits: [
        "حماية مباشرة لأخطر ملف في مشروعك.",
        "منع تسرب الأسرار إلى مزودي النماذج.",
        "تعمل تلقائيًا بلا تكوين معقد."
      ],
      usage: [
        "ثبّت الإضافة في مشاريعك ذات الأسرار.",
        "ستحرس ملفات البيئة تلقائيًا في كل جلسة.",
        "اطلب منها تقريرًا إذا حاول الوكيل الوصول لأي ملف محمي."
      ],
      install: {
        code: "opencode plugin add envsitter-guard@latest",
        codeType: "bash"
      },
      link: "https://github.com/boxpositron/envsitter-guard",
      author: "boxpositron",
      tags: ["security", "secrets", "env", "protection"]
    },
    {
      id: "opencode-scheduler",
      name: "opencode-scheduler",
      category: "community",
      tagline: "مهام OpenCode مجدولة عبر launchd و systemd و Task Scheduler.",
      description:
        "تحول OpenCode إلى عامل خلفي مجدول: تحدد مهامًا متكررة (تحديث تبعيات، مراجعة صباحية، فحص أمني دوري) وتبنيها عبر مجدول نظام التشغيل الأصلي: launchd على macOS و systemd على Linux و Task Scheduler على Windows.",
      benefits: [
        "أتمتة دورية موثوقة عبر مجدولات النظام الأصلية.",
        "وكيل يعمل عنك حتى وأنت نائم.",
        "إدارة مركزية لكل المهام المجدولة."
      ],
      usage: [
        "ثبّت الإضافة وأنشئ مهمتك المجدولة الأولى.",
        "حدد التوقيت والمطالبة لكل مهمة.",
        "راقب نتائج المهام في سجلاتها بعد كل تشغيل."
      ],
      install: {
        code: "opencode plugin add opencode-scheduler@latest",
        codeType: "bash"
      },
      link: "https://github.com/different-ai/opencode-scheduler",
      author: "different-ai",
      tags: ["scheduling", "automation", "cron", "launchd"]
    },
    {
      id: "opencode-lazy-mcp",
      name: "opencode-lazy-mcp",
      category: "community",
      tagline: "خوادم MCP تبقى نائمة حتى تحتاج أداة منها فعليًا.",
      description:
        "تحل مشكلة معروفة: كل خادم MCP متصل يستهلك رموزًا وسياقًا حتى لو لم تستخدمه. تُبقي هذه الإضافة الخوادم مفصولة حتى يطلب الوكيل أداة منها فعلًا، عندها فقط يتم الاتصال والتشغيل.",
      benefits: [
        "توفير رموز وذاكرة مع عشرات الخوادم المعرّفة.",
        "إقلاع أسرع للجلسات مع خوادم كثيرة.",
        "تعمل مع أي خوادم MCP مهما كان عددها."
      ],
      usage: [
        "ثبّت الإضافة فوق خوادم MCP الموجودة في تهيئتك.",
        "ستبقى الخوادم نائمة حتى أول استخدام فعلي.",
        "أضف ما تشاء من الخوادم دون قلق استهلاك السياق."
      ],
      install: {
        code: "opencode plugin add opencode-lazy-mcp@latest",
        codeType: "bash"
      },
      link: "https://www.npmjs.com/package/opencode-lazy-mcp",
      author: "مجتمع OpenCode",
      tags: ["mcp", "lazy", "tokens", "performance"]
    },
    {
      id: "opencode-review",
      name: "opencode-review",
      category: "community",
      tagline: "مراجعة كود منظمة تلقائيًا مع محاولات إصلاح مباشرة.",
      description:
        "تجعل المراجعة جزءًا من سير العمل: تشغّل مراجعة منظمة على التغييرات (من حيث البنية والأمان والجودة) وتحاول إصلاح ما يمكن إصلاحه مباشرة، فيصل الكود للفرع الرئيسي بجودة أفضل ووقت مراجعة أقل.",
      benefits: [
        "التقاط مشاكل البنية والأمان قبل دمج الكود.",
        "محاولات إصلاح تلقائية تقلل مهام المتابعة.",
        "عملية مراجعة متسقة لا تعتمد على مزاج البشر."
      ],
      usage: [
        "ثبّت الإضافة ثم اطلب مراجعة تغييراتك.",
        "راجع ملاحظاتها المرتبة حسب الأولوية.",
        "اطلب تطبيق الإصلاحات المقترحة مباشرة."
      ],
      install: {
        code: "opencode plugin add opencode-review@latest",
        codeType: "bash"
      },
      link: "https://github.com/sun-praise/opencode-review",
      author: "sun-praise",
      tags: ["review", "quality", "automation", "fix"]
    },
    {
      id: "opencode-goal-plugin",
      name: "opencode-goal-plugin",
      category: "community",
      tagline: "وضع /goal على طريقة Codex: هدف ثابت لا ينساه الوكيل.",
      description:
        "إضافة سير عمل محببة تنقل فكرة الهدف من Codex إلى OpenCode: تحدد هدفًا عبر أمر /goal فيبقى مثبتًا في الواجهة ومحفوظًا عبر الجلسات، ويتحقق الوكيل من اقتراب كل خطوة من الهدف قبل المتابعة. تنهي مشكلة انحراف الوكيل عن المهمة الأصلية في الجلسات الطويلة.",
      benefits: [
        "هدف دائم لا يضيع مع طول السياق أو ضغطه.",
        "مؤشر حالة الهدف ظاهر في الواجهة طوال الوقت.",
        "تحقق منهجي من كل خطوة قبل الانتقال للتالية."
      ],
      usage: [
        "ثبّت الإضافة واكتب /goal مع وصف هدفك.",
        "راقب مؤشر الهدف الثابت في أعلى الواجهة.",
        "اطلب من الوكيل مراجعة تقدمه نحو الهدف دوريًا."
      ],
      install: {
        code: "opencode plugin add @prevalentware/opencode-goal-plugin@latest",
        codeType: "bash"
      },
      link: "https://github.com/prevalentWare/opencode-goal-plugin",
      author: "prevalentWare",
      tags: ["goal", "workflow", "focus", "codex-style"]
    }
  );
})(window.OC_DATA = window.OC_DATA || []);
