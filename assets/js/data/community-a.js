/* ============================================================================
   community-a.js — إضافات المجتمع (1/2): المصادقة، الذاكرة، سياق والرموز
   البيانات مجمعة من npm و GitHub و awesome-opencode بتاريخ 2026-12
   ========================================================================== */

(function (registry) {
  registry.push(
    /* ------------------------- المصادقة والمزودون ------------------------- */
    {
      id: "opencode-antigravity-auth",
      name: "opencode-antigravity-auth",
      category: "community",
      tagline: "استخدم اشتراك Google Antigravity وتنقل بين حساباته بذكاء.",
      description:
        "من أكثر إضافات المجتمع انتشارًا على الإطلاق؛ تتيح تسجيل الدخول بحساب Google Antigravity لاستخدام حدود الطلبات الخاصة به مع OpenCode، مع إدارة الحصص وميلان قائمة النماذج المباشرة وتنقل تلقائي بين عدة حسابات عند استنفاد الحصة.",
      benefits: [
        "الاستفادة من اشتراك Antigravity بدل الدفع لكل رمز عبر المزودين.",
        "تنقل تلقائي بين الحسابات عند نفاد الحصة دون توقف العمل.",
        "عرض مباشر للنماذج المتاحة وحالة الحصة داخل الواجهة."
      ],
      usage: [
        "ثبّت الإضافة وسيفتح مسار تسجيل الدخول بحساب Google.",
        "أضف حسابات متعددة ليدور بينها تلقائيًا عند استنفاد الحصص.",
        "راقب لوحة الحصص داخل الواجهة لمعرفة الوضع الحالي."
      ],
      install: {
        code: "opencode plugin add opencode-antigravity-auth@latest",
        codeType: "bash",
        steps: [
          "أو أضفها إلى مصفوفة plugins في opencode.json:"
        ]
      },
      link: "https://github.com/NoeFabris/opencode-antigravity-auth",
      author: "NoeFabris",
      tags: ["auth", "antigravity", "google", "quota"],
      featured: true
    },
    {
      id: "opencode-openai-codex-auth",
      name: "opencode-openai-codex-auth",
      category: "community",
      tagline: "اشتراك ChatGPT Plus/Pro داخل OpenCode عبر بوابة Codex.",
      description:
        "تفتح هذه الإضافة مسار OAuth رسمي لاشتراكات ChatGPT Plus و Pro عبر الواجهة الخلفية لـ Codex، فيمكنك استخدام اشتراكك الحالي داخل OpenCode بدل مفاتيح API المدفوعة لكل استخدام. تأتي مع أدوات مساعدة للتحقق من الحصة وإدارة التثبيت وإزالته.",
      benefits: [
        "استخدام اشتراك ChatGPT الذي تدفعه أصلًا داخل OpenCode.",
        "تسجيل دخول OAuth رسمي بدون مشاركة مفاتيح حساسة.",
        "أدوات إدارة كاملة للتثبيت والتحديث والإزالة."
      ],
      usage: [
        "شغّل أمر التثبيت وأكمل تسجيل الدخول في المتصفح.",
        "اختر نماذج Codex من قائمة النماذج داخل OpenCode.",
        "استخدم أمر npx المصاحب لمراجعة الحصة أو تغيير الإعدادات عند الحاجة."
      ],
      install: {
        code: "opencode plugin add opencode-openai-codex-auth@latest",
        codeType: "bash"
      },
      link: "https://github.com/numman-ali/opencode-openai-codex-auth",
      author: "numman-ali",
      tags: ["auth", "openai", "chatgpt", "codex"],
      featured: true
    },
    {
      id: "opencode-claude-auth",
      name: "opencode-claude-auth",
      category: "community",
      tagline: "استخدم بيانات دخول Claude Code الحالية مباشرة بلا خطوات إضافية.",
      description:
        "تتصل هذه الإضافة ببيانات الاعتماد الموجودة أصلًا على جهازك من Claude Code، فلا تحتاج إلى تسجيل دخول جديد أو مفتاح API منفصل لاستخدام نماذج Anthropic داخل OpenCode. من أسهل الطرق للعمل بـ Claude لمن لديه اشتراك قائم.",
      benefits: [
        "صفر إعداد إضافي: تكمل على تسجيل دخولك الحالي لـ Claude Code.",
        "توفير تكلفة مفاتيح API المنفصلة للاشتراكات القائمة.",
        "مثال موثق لفرق الجيلين: مفتاح plugin في v1 و plugins في v2."
      ],
      usage: [
        "تأكد من تسجيل دخولك في Claude Code على نفس الجهاز.",
        "ثبّت الإضافة وسيكتشف بيانات الاعتماد تلقائيًا.",
        "اختر نماذج Anthropic في OpenCode وابدأ العمل."
      ],
      install: {
        code: "opencode plugin add opencode-claude-auth@latest",
        codeType: "bash"
      },
      link: "https://github.com/griffinmartin/opencode-claude-auth",
      author: "griffinmartin",
      tags: ["auth", "claude", "anthropic", "subscription"],
      featured: true
    },
    {
      id: "opencode-gemini-auth",
      name: "opencode-gemini-auth",
      category: "community",
      tagline: "تسجيل دخول بحساب Google لاستخدام نماذج Gemini.",
      description:
        "إضافة مصادقة شائعة تفتح مسار OAuth بحساب Google للوصول إلى نماذج Gemini داخل OpenCode. راجع مستودع الإضافة دائمًا قبل الاعتماد عليها لأن سياسات Google لخدمات المصادقة تتغير، وقد وثّق المطور أن مسار المستهلكين أوقف في منتصف 2026 لخطة معينة بينما تعمل مسارات أخرى.",
      benefits: [
        "استخدام نماذج Gemini القوية مع تسجيل دخول Google المعتاد.",
        "بديل مجاني أو أرخص للمفاتيح المدفوعة لبعض خطط Google.",
        "مسار OAuth رسمي بدل مشاركة مفاتيح API."
      ],
      usage: [
        "ثبّت الإضافة ثم أكمل تسجيل الدخول عبر نافذة المتصفح.",
        "اختر نماذج Gemini من قائمة النماذج.",
        "راجع مستودع الإضافة لأي تحديثات في سياسة Google."
      ],
      install: {
        code: "opencode plugin add opencode-gemini-auth@latest",
        codeType: "bash"
      },
      link: "https://github.com/jenslys/opencode-gemini-auth",
      author: "jenslys",
      tags: ["auth", "gemini", "google"]
    },
    {
      id: "opencode-with-claude",
      name: "opencode-with-claude",
      category: "community",
      tagline: "اشتراك Claude Max داخل OpenCode عبر وكيل Meridian.",
      description:
        "تشغّل هذه الإضافة وكيل Meridian (الخليفة الرسمي لـ claude-max-proxy) في الخلفية ليستطيع OpenCode استخدام اشتراك Claude Max الخاص بك. تتطلب تثبيت Claude Code CLI على الجهاز، ثم تتولى هي إدارة الوكيل والاتصال تلقائيًا.",
      benefits: [
        "تحويل اشتراك Claude Max إلى مزود كامل داخل OpenCode.",
        "إدارة تلقائية للوكيل الخلفي بلا أوامر يدوية.",
        "مناسبة لمن يريد الجمع بين واجهة OpenCode وقوة نماذج Anthropic."
      ],
      usage: [
        "ثبّت Claude Code CLI وسجّل الدخول مرة واحدة.",
        "ثبّت هذه الإضافة عالميًا كما في أمر التثبيت.",
        "اختر نماذج Claude داخل OpenCode وستمر الطلبات عبر الاشتراك."
      ],
      install: {
        code: "npm install -g opencode-with-claude",
        codeType: "bash",
        steps: [
          "ثم أضف opencode-with-claude إلى مصفوفة plugins في opencode.json."
        ]
      },
      link: "https://github.com/ianjwhite99/opencode-with-claude",
      author: "ianjwhite99",
      tags: ["auth", "claude", "max", "proxy"]
    },
    {
      id: "opencode-claude-bridge",
      name: "opencode-claude-bridge",
      category: "community",
      tagline: "مزامنة تلقائية لبيانات Claude Pro/Max مع OpenCode.",
      description:
        "إضافة جسر تتولى مزامنة بيانات OAuth الخاصة باشتراكات Claude Pro و Max تلقائيًا إلى OpenCode، فتعمل نماذج Anthropic مباشرة دون إعداد يدوي، وتتجدد المزامنة عند تغير بيانات الدخول.",
      benefits: [
        "مزامنة صفرية الجهد لبيانات اشتراك Claude.",
        "تجديد تلقائي يغنيك عن إعادة الإعداد بعد كل تغيير.",
        "تعمل مع خطط Pro و Max على حد سواء."
      ],
      usage: [
        "سجّل الدخول إلى Claude على جهازك.",
        "ثبّت الإضافة وستتم المزامنة في الخلفية.",
        "استخدم نماذج Anthropic من OpenCode بشكل طبيعي."
      ],
      install: {
        code: "opencode plugin add opencode-claude-bridge@latest",
        codeType: "bash"
      },
      link: "https://github.com/dotCipher/opencode-claude-bridge",
      author: "dotCipher",
      tags: ["auth", "claude", "sync", "oauth"]
    },
    {
      id: "opencode-kilo-auth",
      name: "opencode-kilo-auth",
      category: "community",
      tagline: "بوابة Kilo Gateway مع تدوير حسابات AWS Kiro المتعددة.",
      description:
        "تتيح استخدام مزود Kilo Gateway داخل OpenCode مع دعم إدارة عدة حسابات AWS Kiro وتدويرها تلقائيًا، ما يجعل استهلاك الحصص أكثر سلاسة للفرق التي تملك أكثر من حساب.",
      benefits: [
        "مزود Kilo جاهز داخل OpenCode بضغطة واحدة.",
        "تدوير متعدد الحسابات يمنع الانقطاع عند استنفاد حصة.",
        "إدارة مركزية لكل حسابات Kiro في مكان واحد."
      ],
      usage: [
        "ثبّت الإضافة وأضف حسابات Kiro.",
        "سيبدأ التدوير بين الحسابات تلقائيًا عند الحاجة.",
        "راقب حالة الحساب النشط من إعدادات الإضافة."
      ],
      install: {
        code: "opencode plugin add opencode-kilo-auth@latest",
        codeType: "bash"
      },
      link: "https://github.com/JungHoonGhae/opencode-kilo-auth",
      author: "JungHoonGhae",
      tags: ["auth", "kilo", "aws", "kiro"]
    },
    {
      id: "opencode-litellm",
      name: "opencode-litellm",
      category: "community",
      tagline: "اكتشاف تلقائي لنماذج بوابة LiteLLM داخل OpenCode.",
      description:
        "إضافة لمستخدمي بوابة LiteLLM: تكتشف الإضافة بوابة LiteLLM المحلية أو البعيدة وتحمّل قائمة نماذجها تلقائيًا داخل OpenCode، مع دعم تسجيل الدخول عبر المتصفح للبوابات الحديثة. تعمل مع الجيلين v1 و v2 ومع تطبيق سطح المكتب.",
      benefits: [
        "توحيد كل مزوديك خلف بوابة LiteLLM وإدارة واحدة.",
        "قائمة نماذج محدثة تلقائيًا من البوابة.",
        "دعم تسجيل دخول SSO من المتصفح للبوابات الحديثة."
      ],
      usage: [
        "شغّل بوابة LiteLLM الخاصة بك.",
        "ثبّت الإضافة وستكتشف البوابة تلقائيًا.",
        "اختر أي نموذج من نماذج البوابة داخل OpenCode."
      ],
      install: {
        code: "opencode plugin add opencode-litellm@latest",
        codeType: "bash"
      },
      link: "https://github.com/yuseferi/opencode-litellm",
      author: "yuseferi",
      tags: ["gateway", "litellm", "proxy", "models"]
    },
    {
      id: "opencode-lmstudio",
      name: "opencode-lmstudio",
      category: "community",
      tagline: "اكتشاف LM Studio والنماذج المحلية تلقائيًا داخل OpenCode.",
      description:
        "تكتشف هذه الإضافة خادم LM Studio المحلي على جهازك وتضيف نماذجه إلى قائمة النماذج في OpenCode ديناميكيًا؛ بما فيها النماذج التي تحمّلها لاحقًا. الطريقة الأسهل لتجربة النماذج المحلية مع واجهة OpenCode دون إعداد يدوي.",
      benefits: [
        "ربط فوري بخصوصية كاملة عبر النماذج المحلية.",
        "قائمة نماذج تتحدث تلقائيًا مع كل تحميل جديد في LM Studio.",
        "بديل مجاني تمامًا للمزودين السحابيين للمهام الخفيفة."
      ],
      usage: [
        "شغّل LM Studio وحمّل نموذجًا وفعّل الخادم المحلي.",
        "ثبّت الإضافة وسيكتشف الخادم تلقائيًا.",
        "اختر النموذج المحلي من قائمة النماذج وابدأ."
      ],
      install: {
        code: "opencode plugin add opencode-lmstudio@latest",
        codeType: "bash"
      },
      link: "https://github.com/agustif/opencode-lmstudio",
      author: "agustif",
      tags: ["local", "lmstudio", "models", "privacy"]
    },
    {
      id: "opencode-models-discovery",
      name: "opencode-models-discovery",
      category: "community",
      tagline: "اكتشاف ديناميكي للنماذج من أي مزود متوافق مع OpenAI.",
      description:
        "تضيف هذه الإضافة اكتشافًا ديناميكيًا لقوائم النماذج من أي واجهة متوافقة مع OpenAI، فيظهر في OpenCode كل نموذج جديد يضيفه مزودك فور توفره، مع أدوات تصفية للنماذج الظاهرة.",
      benefits: [
        "قائمة نماذج محدثة باستمرار من مزودك المفضل.",
        "تصفية النماذج غير المرغوبة لتقليل الضوضاء.",
        "تعمل مع أي واجهة OpenAI-compatible تقريبًا."
      ],
      usage: [
        "ثبّت الإضافة وحدد عنوان واجهة مزودك.",
        "ستظهر النماذج المكتشفة في قائمة النماذج.",
        "استخدم التصفية لعرض النماذج التي تهمك فقط."
      ],
      install: {
        code: "opencode plugin add opencode-models-discovery@latest",
        codeType: "bash"
      },
      link: "https://github.com/yuhp/opencode-models-discovery",
      author: "yuhp",
      tags: ["models", "discovery", "openai-compatible"]
    },

    /* ------------------------------- الذاكرة ------------------------------- */
    {
      id: "opencode-mem",
      name: "opencode-mem",
      category: "community",
      tagline: "ذاكرة دائمة بقاعدة متجهات محلية تتعلم أسلوبك عبر الجلسات.",
      description:
        "أشهر إضافات الذاكرة: تبني قاعدة متجهات محلية مدمجة (Turso/libSQL) تحفظ ما يستحق الحفظ من جلساتك تلقائيًا عند الخمول، ثم تحقن الذكريات ذات الصلة وملف تعلمي عن أسلوبك في الجلسات الجديدة. تشمل تنظيفًا ذكيًا للذكريات المكررة، وخزنة Markdown اختيارية، وواجهة ويب للإدارة، وإخفاء تلقائي لبيانات الاعتماد قبل الحفظ.",
      benefits: [
        "ذاكرة تعمل محليًا بالكامل فلا تخرج بياناتك إلى أي خدمة.",
        "التقاط وتلخيص تلقائي للذكريات دون تدخل يدوي.",
        "ملف تعلم متطور يجعل الإجابات تتحسن بمرور الوقت."
      ],
      usage: [
        "ثبّت الإضافة وستبدأ بالتقاط الذكريات من جلساتك تلقائيًا.",
        "افتح واجهة الويب الخاصة بها لمراجعة وتعديل ما حفظته.",
        "في الجلسات الجديدة ستُحقن الذكريات ذات الصلة تلقائيًا."
      ],
      install: {
        code: "opencode plugin add opencode-mem@latest",
        codeType: "bash"
      },
      link: "https://github.com/tickernelz/opencode-mem",
      author: "tickernelz",
      tags: ["memory", "vector", "local", "learning"],
      featured: true
    },
    {
      id: "opencode-supermemory",
      name: "opencode-supermemory",
      category: "community",
      tagline: "ذاكرة دائمة مدعومة بخدمة Supermemory للوكيل.",
      description:
        "تكامل رسمي مع خدمة Supermemory لمنح OpenCode ذاكرة طويلة الأمد عبر السحابة؛ تحفظ ما تعلمه الوكيل وتستدعيه عند الحاجة في أي جلسة، وهو خيار عملي لمن يريد ذاكرة متزامنة بين أجهزته دون إدارة قاعدة بيانات محلية.",
      benefits: [
        "ذاكرة متزامنة بين كل أجهزتك وجلساتك.",
        "إعداد بسيط بلا قواعد بيانات أو صيانة محلية.",
        "دعم رسمي من فريق Supermemory نفسه."
      ],
      usage: [
        "أنشئ حسابًا في Supermemory واحصل على مفتاحك.",
        "ثبّت الإضافة وأضف مفتاحك في الإعدادات.",
        "ستتذكر الجلسات السياق تلقائيًا عبر الأجهزة."
      ],
      install: {
        code: "opencode plugin add opencode-supermemory@latest",
        codeType: "bash"
      },
      link: "https://github.com/supermemoryai/opencode-supermemory",
      author: "supermemoryai",
      tags: ["memory", "cloud", "supermemory"]
    },
    {
      id: "thatch",
      name: "@jeffober/thatch",
      category: "community",
      tagline: "ذاكرة محلية بـ SQLite وتضمينات فورية بلا إعداد.",
      description:
        "إضافة ذاكرة تعمل فور تثبيتها بلا أي تهيئة: تستخدم قاعدة SQLite محلية مع تضمينات (embeddings) محلية لتحفظ وتستدعي المعرفة عبر الجلسات. اختيار ممتاز لمن يريد ذاكرة بسيطة وخفيفة ومحلية تمامًا.",
      benefits: [
        "تعمل فورًا بصفر إعداد أو مفاتيح.",
        "كل البيانات محلية داخل SQLite الخاص بجهازك.",
        "خفيفة على الموارد ولا تبطئ الواجهة."
      ],
      usage: [
        "ثبّت الإضافة فقط، لا خطوات إضافية.",
        "اسأل الوكيل عن معلومات من جلسات سابقة وسيستدعيها.",
        "افحص ملف SQLite لرؤية ما حفظته إن أردت."
      ],
      install: {
        code: "opencode plugin add @jeffober/thatch@latest",
        codeType: "bash"
      },
      link: "https://www.npmjs.com/package/@jeffober/thatch",
      author: "jeffober",
      tags: ["memory", "sqlite", "local", "zero-config"]
    },
    {
      id: "opencode-claude-memory",
      name: "opencode-claude-memory",
      category: "community",
      tagline: "ذاكرة Markdown محلية متوافقة مع ذاكرة Claude Code.",
      description:
        "إضافة ذاكرة بسيطة تحفظ المعرفة في ملفات Markdown محلية بتنسيق متوافق مع Claude Code، فتستطيع OpenCode و Claude Code مشاركة نفس الذاكرة على جهازك. مثالية لمن يستخدم الأداتين معًا ولا يريد ذاكرة منفصلة لكل واحدة.",
      benefits: [
        "ذاكرة واحدة مشتركة بين OpenCode و Claude Code.",
        "ملفات Markdown قابلة للقراءة والتحرير اليدوي بسهولة.",
        "بلا خدمات خارجية أو تضمينات معقدة."
      ],
      usage: [
        "ثبّت الإضافة وسيبدأ الوكيل بالتسجيل في ملفات Markdown.",
        "عدّل الملفات يدويًا في أي وقت لتصحيح الذاكرة.",
        "استخدم نفس الملفات من Claude Code مباشرة."
      ],
      install: {
        code: "opencode plugin add opencode-claude-memory@latest",
        codeType: "bash"
      },
      link: "https://github.com/kuitos/opencode-claude-memory",
      author: "kuitos",
      tags: ["memory", "markdown", "claude", "shared"]
    },
    {
      id: "opencode-codex-memory",
      name: "opencode-codex-memory",
      category: "community",
      tagline: "نظام ذاكرة Codex ثنائي الطور: استخراج ثم دمج.",
      description:
        "تنقل هذه الإضافة نظام ذاكرة Codex ثنائي الطور إلى OpenCode: مرحلة أولى تستخرج الذكريات المهمة بعد الجلسات، ومرحلة ثانية تدمجها وتنظمها لاحقًا لتفادي التكرار. النتيجة ذاكرة أنظف وأقل تشتتًا مع مرور الوقت.",
      benefits: [
        "نظام استخراج ودمج مجرب من أداة أخرى ناضجة.",
        "ذاكرة منظمة تتخلص من التكرار تلقائيًا.",
        "استفادة القصوى من رموز السياق بذكريات مركزة."
      ],
      usage: [
        "ثبّت الإضافة لتشغيل مرحلة الاستخراج بعد الجلسات.",
        "تُدمج الذكريات المتراكمة تلقائيًا في الخلفية.",
        "لاحظ تحسن دقة الاستدعاء تدريجيًا مع الاستخدام."
      ],
      install: {
        code: "opencode plugin add opencode-codex-memory@latest",
        codeType: "bash"
      },
      link: "https://www.npmjs.com/package/opencode-codex-memory",
      author: "مجتمع OpenCode",
      tags: ["memory", "codex", "consolidation"]
    },
    {
      id: "opencode-agent-memory",
      name: "opencode-agent-memory",
      category: "community",
      tagline: "كتل ذاكرة ذاتية التحرير مستوحاة من Letta.",
      description:
        "إضافة ذاكرة مستوحاة من مشروع Letta (MemGPT سابقًا): تدير كتل ذاكرة (Memory Blocks) يستطيع الوكيل نفسه تحريرها وتحديثها، فيصبح مسؤولًا عن ذاكرته بنفسه بدل الاعتماد على منطق خارجي فقط.",
      benefits: [
        "ذاكرة قابلة للتحرير الذاتي من قبل الوكيل مباشرة.",
        "بنية كتل واضحة سهلة الفهم والتفتيش.",
        "مستوحاة من أبحاث رائدة في ذاكرة الوكلاء."
      ],
      usage: [
        "ثبّت الإضافة وستنشئ كتل الذاكرة تلقائيًا.",
        "اطلب من الوكيل تحديث ذاكرته بعد إنجاز مهام مهمة.",
        "راجع الكتل من ملفات الإضافة عند الحاجة."
      ],
      install: {
        code: "opencode plugin add opencode-agent-memory@latest",
        codeType: "bash"
      },
      link: "https://github.com/joshuadavidthomas/opencode-agent-memory",
      author: "joshuadavidthomas",
      tags: ["memory", "letta", "self-editing"]
    },
    {
      id: "opencode-short-term-memory",
      name: "opencode-short-term-memory",
      category: "community",
      tagline: "تبقي تعليماتك حية عبر الجلسات الطويلة والضغط التلقائي.",
      description:
        "تحل مشكلة عملية مزعجة: نسيان الوكيل لتعليماتك المبكرة بعد أن يطول السياق أو يُضغط تلقائيًا. تعيد الإضافة حقن تعليماتك الأساسية بانتظام لتبقى حية طوال الجلسة مهما طالت.",
      benefits: [
        "لا تضطر لتكرار تعليماتك بعد ضغط السياق.",
        "جلسات طويلة أكثر اتساقًا مع أهدافك.",
        "حل خفيف لا يستهلك رموزًا إضافية تُذكر."
      ],
      usage: [
        "ثبّت الإضافة واكتب تعليماتك في بداية الجلسة كالمعتاد.",
        "ستُعاد تعليماتك إلى وعي الوكيل تلقائيًا عند الحاجة.",
        "استمتع بجلسات طويلة دون فقدان السياق."
      ],
      install: {
        code: "opencode plugin add opencode-short-term-memory@latest",
        codeType: "bash"
      },
      link: "https://github.com/andrejtonev/opencode-short-term-memory",
      author: "andrejtonev",
      tags: ["memory", "context", "instructions"]
    },
    {
      id: "opencode-plugin-simple-memory",
      name: "opencode-plugin-simple-memory",
      category: "community",
      tagline: "ذاكرة Git بسيطة: كل شيء محفوظ ومتتبع ومسترجع.",
      description:
        "إضافة ذاكرة شفافة تمامًا: تحفظ الذكريات في مستودع Git، فيمكنك رؤية كل تغيير في الذاكرة كسجل زمني والرجوع لأي نسخة سابقة. الأنسب لمن يريد تحكمًا كاملًا ومراجعة دقيقة لما يتذكره الوكيل.",
      benefits: [
        "سجل زمني كامل لكل ما تعلمه الوكيل.",
        "إمكانية الرجوع لأي حالة سابقة من الذاكرة.",
        "شفافية مطلقة بلا صناديق سوداء."
      ],
      usage: [
        "ثبّت الإضافة وستهيئ مستودع ذاكرة داخل مشروعك.",
        "راجع سجل Git لرؤية كل ما أُضيف إلى الذاكرة.",
        "اطلب من الوكيل استرجاع معلومات سابقة وقت الحاجة."
      ],
      install: {
        code: "opencode plugin add opencode-plugin-simple-memory@latest",
        codeType: "bash"
      },
      link: "https://github.com/cnicolov/opencode-plugin-simple-memory",
      author: "cnicolov",
      tags: ["memory", "git", "history", "transparent"]
    },

    /* --------------------------- السياق والرموز --------------------------- */
    {
      id: "opencode-dcp",
      name: "@tarquinen/opencode-dcp",
      category: "community",
      tagline: "تقليم ديناميكي للسياق يقلل استهلاك الرموز بشكل جذري.",
      description:
        "من أهم إضافات تحسين التكلفة: أداة يعتمد عليها النموذج نفسه لضغط أجزاء المحادثة التي انتهت صلاحيتها (مخرجات أدوات قديمة) وتحويلها إلى ملخصات تقنية، مع إزالة تكرار الأوامر وتقليم المدخلات الفاشلة. لا يعدل سجل جلستك الأصلي أبدًا؛ بل يرسل نسخة مقلصة للنموذج فقط.",
      benefits: [
        "توفير ملموس في تكلفة الرموز مع الجلسات الطويلة.",
        "سجل جلستك الكامل يبقى سليمًا وغير معدول.",
        "إزالة ذكية للمخرجات المكررة والفاشلة."
      ],
      usage: [
        "ثبّت الإضافة وسيتوفر للنموذج أداة ضغط ذكية.",
        "اطلب منه ضغط السياق أو سيقرر ذلك بنفسه عند الحاجة.",
        "استمر في العمل بينما تنخفض فاتورة الرموز."
      ],
      install: {
        code: "opencode plugin add @tarquinen/opencode-dcp@latest",
        codeType: "bash"
      },
      link: "https://github.com/Tarquinen/opencode-dynamic-context-pruning",
      author: "Tarquinen",
      tags: ["context", "tokens", "cost", "pruning"],
      featured: true
    },
    {
      id: "context-mode",
      name: "context-mode",
      category: "community",
      tagline: "يحفظ مخرجات الأدوات خارج النافذة مع بحث فوري عند الحاجة.",
      description:
        "إضافة إدارة سياق لامعة: تمنع مخرجات الأوامر والأدوات من إغراق نافذة السياق، وتحفظها في وضع خاص مع فهرسة بحث سريعة، فيستطيع الوكيل استرجاع أي مخرج سابق عند الحاجة فقط بدل حجز مساحتها طوال الجلسة.",
      benefits: [
        "نافذة سياق نظيفة تترك مساحة أكبر للتفكير.",
        "استرجاع فوري لأي مخرج قديم عبر البحث المفهرس.",
        "خفض كبير في التكلفة مع الجلسات الغنية بالأوامر."
      ],
      usage: [
        "ثبّت الإضافة وسيعمل وضع السياق تلقائيًا.",
        "شغّل أوامرك كالمعتاد؛ ستُحفظ مخرجاتها خارج النافذة.",
        "اطلب من الوكيل البحث في مخرج سابق عند الحاجة."
      ],
      install: {
        code: "opencode plugin add context-mode@latest",
        codeType: "bash"
      },
      link: "https://github.com/mksglu/context-mode",
      author: "mksglu",
      tags: ["context", "tokens", "search", "sandbox"]
    },
    {
      id: "magic-compact",
      name: "magic-compact",
      category: "community",
      tagline: "ضغط سياق بلا خسارة يعمل مع OpenCode و Claude Code.",
      description:
        "إضافة ضغط سياق بدون فقدان معلومات، مصممة للعمل مع OpenCode و Claude Code معًا. تضغط المحادثات الطويلة بذكاء مع الحفاظ على كل التفاصيل الجوهرية، فيستمر الوكيل في العمل بدقة بعد الضغط بدل أن يفقد السياق المهم.",
      benefits: [
        "ضغط آمن لا يفقد تفاصيل جوهرية من الجلسة.",
        "يدعم أكثر من وكيل برمجي في نفس الإضافة.",
        "جلسات أطول وأرخص بلا فقدان جودة."
      ],
      usage: [
        "ثبّت الإضافة وستتولى الضغط عند امتلاء السياق.",
        "واصل عملك الطويل كالمعتاد.",
        "لاحظ استمرار دقة الوكيل حتى بعد الضغط."
      ],
      install: {
        code: "opencode plugin add magic-compact@latest",
        codeType: "bash"
      },
      link: "https://github.com/aerovato/magic-compact",
      author: "aerovato",
      tags: ["context", "compression", "claude-code"]
    },
    {
      id: "opencode-snip",
      name: "opencode-snip",
      category: "community",
      tagline: "يبتر مخرجات أوامر التطوير الطويلة قبل أن تصل للنموذج.",
      description:
        "إضافة بسيطة وذكية: تسبق أوامر shell بوسيط يقتطع المخرجات الضخمة غير المفيدة (لافتات، تحذيرات، نصوص متكررة) قبل أن تدخل نافذة السياق. مثالية لأوامر البناء والتثبيت الصاخبة.",
      benefits: [
        "تقليل فوري لاستهلاك الرموز من مخرجات الأوامر.",
        "لا حاجة لتعديل أوامرك؛ التدخل شفاف.",
        "واجهة جلسة أنظف وأسهل قراءة."
      ],
      usage: [
        "ثبّت الإضافة ثم شغّل أوامرك المعتادة.",
        "ستمر المخرجات عبر عامل الاعتراض تلقائيًا.",
        "راقب انخفاض استهلاك الرموز في الإحصاءات."
      ],
      install: {
        code: "opencode plugin add opencode-snip@latest",
        codeType: "bash"
      },
      link: "https://github.com/VincentHardouin/opencode-snip",
      author: "VincentHardouin",
      tags: ["tokens", "shell", "output", "savings"]
    },
    {
      id: "openrtk",
      name: "openrtk",
      category: "community",
      tagline: "يقتطع 60-90% من مخرجات أوامر التطوير عبر RTK.",
      description:
        "غلاف حول أداة RTK (Rust Token Killer) يقلّص مخرجات أوامر التطوير المعتادة بنسب تصل إلى 90%. نتيجة مباشرة: سياق أوسع لنفس التكلفة، وعدد أقل من جولات ضغط السياق المزعجة.",
      benefits: [
        "خفض هائل في مخرجات أوامر البناء والاختبار.",
        "مساحة سياق أكبر لعمل الوكيل الحقيقي.",
        "أداة Rust سريعة لا تبطئ التنفيذ."
      ],
      usage: [
        "ثبّت الإضافة (وامتلاك rtk مثبتًا وفق توثيق المستودع).",
        "شغّل أوامر التطوير المعتادة وستُقلّص المخرجات تلقائيًا.",
        "قارن استهلاك الرموز قبل وبعد لترى الفرق."
      ],
      install: {
        code: "opencode plugin add openrtk@latest",
        codeType: "bash"
      },
      link: "https://github.com/martinstannard/openrtk",
      author: "martinstannard",
      tags: ["tokens", "rtk", "compression", "rust"]
    },
    {
      id: "opencode-rules",
      name: "opencode-rules",
      category: "community",
      tagline: "يكتشف قواعد Markdown لمشروعك ويحقنها في مطالبة النظام.",
      description:
        "تلتقط هذه الإضافة قواعد المشروع المكتوبة بملفات Markdown (قواعد الأكواد، معايير الفريق، ملاحظات البنية) وتضيفها تلقائيًا إلى مطالبة النظام، مثل ملفات .cursorrules في Cursor؛ فيلتزم الوكيل بقواعد مشروعك دون تذكيره في كل جلسة.",
      benefits: [
        "التزام تلقائي بمعايير كود مشروعك.",
        "تجربة موحدة لمفهوم القواعد المعروف من Cursor.",
        "لا حاجة لتكرار التعليمات في كل جلسة."
      ],
      usage: [
        "اكتب قواعد مشروعك في ملفات Markdown المكتشفة.",
        "ثبّت الإضافة لتصبح القواعد فعالة تلقائيًا.",
        "عدّل القواعد في أي وقت وستنعكس في الجلسة التالية."
      ],
      install: {
        code: "opencode plugin add opencode-rules@latest",
        codeType: "bash"
      },
      link: "https://github.com/frap129/opencode-rules",
      author: "frap129",
      tags: ["rules", "prompt", "standards", "markdown"]
    }
  );
})(window.OC_DATA = window.OC_DATA || []);
