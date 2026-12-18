/* ============================================================================
   providers.js — مزوّدو النماذج المدعومون رسميًا في OpenCode
   طريقة الربط الموحدة: opencode auth login ثم اختر المزود، أو /connect
   داخل الواجهة، ثم اختر نموذجك من /models. الكتالوج الرسمي من models.dev.
   ========================================================================== */

(function (registry) {
  registry.push(
    {
      id: "provider-opencode-zen",
      name: "OpenCode Zen",
      category: "providers",
      tagline: "خدمة الاستدلال الرسمية من فريق OpenCode نفسها.",
      description:
        "مزود الاستدلال الرسمي المدمج في OpenCode: فريق المشروع يختار ويختبر أفضل النماذج من مختلف الشركات ويقدمها عبر مفتاح واحد مخفض التكلفة. مئات النماذج متاحة به دون التعامل مع عشرات المفاتيح، وهو الخيار الأسهل والأكثر تكاملًا من واقع التصميم.",
      benefits: [
        "مفتاح واحد لمئات النماذج من كل الشركات.",
        "أسعار مخفضة ومختبرة رسميًا للعمل مع OpenCode.",
        "صفر إعداد تقريبًا: اشترك واستخدم فورًا."
      ],
      usage: [
        "شغّل opencode auth login واختر opencode.",
        "أدخل مفتاح OPENCODE_API_KEY أو أنشئ حسابك من الموقع.",
        "افتح /models واختر أي نموذج تريده."
      ],
      install: {
        code: "opencode auth login opencode --method key",
        codeType: "bash",
        steps: [
          "ثم اضبط النموذج الافتراضي في opencode.json: \"model\": \"opencode/grok-code\"",
          "راجع توثيق المزودين الرسمي لأحدث معرفات النماذج."
        ]
      },
      link: "https://opencode.ai/docs/providers",
      author: "Anomaly (رسمي)",
      tags: ["zen", "inference", "official", "all-models"],
      featured: true,
      official: true
    },
    {
      id: "provider-anthropic",
      name: "Anthropic (Claude)",
      category: "providers",
      tagline: "نماذج Claude عبر مفتاح API أو اشتراك Claude Code.",
      description:
        "مزود Anthropic الرسمي بنماذج Claude الشهيرة في البرمجة والوكلاء. يدعم المسارين: مفتاح API مباشر، أو تشغيل وضع Claude Agent عبر اشتراك Claude Code المثبت محليًا. خيار أول لمن يريد أقوى نماذج البرمجة الاحترافية.",
      benefits: [
        "نماذج Claude الرائدة في مهام البرمجة والوكلاء.",
        "مساران: مفتاح API أو اشتراك Claude Code موجود.",
        "دعم متغيرات مستوى المجهود (variants) للتحكم الدقيق."
      ],
      usage: [
        "شغّل opencode auth login anthropic.",
        "أدخل مفتاح ANTHROPIC_API_KEY من لوحة Anthropic.",
        "اختر نموذجك من /models، وحدده افتراضيًا في opencode.json."
      ],
      install: {
        code: "opencode auth login anthropic --method key",
        codeType: "bash",
        steps: [
          "ضبط النموذج الافتراضي: \"model\": \"anthropic/claude-sonnet-5-5\" في opencode.json"
        ]
      },
      link: "https://opencode.ai/docs/providers",
      author: "Anthropic",
      tags: ["anthropic", "claude", "coding", "premium"],
      featured: true
    },
    {
      id: "provider-openai",
      name: "OpenAI",
      category: "providers",
      tagline: "نماذج GPT عبر مفتاح API أو تسجيل دخول ChatGPT.",
      description:
        "مزود OpenAI الرسمي بنماذج GPT و o-series للاستدلال والتوليد. يدعم مفتاح OPENAI_API_KEY القياسي، كما تدعم المنظومة مسارات الدخول بحساب ChatGPT عبر إضافات المجتمع. تغطية شاملة لكل حالات الاستخدام العامة والبرمجية.",
      benefits: [
        "نماذج GPT و o-series المتجددة.",
        "دعم WebSocket لنقل أسرع وأكثر استقرارًا.",
        "تنسيقات متعددة (chat و responses) حسب النموذج."
      ],
      usage: [
        "شغّل opencode auth login openai.",
        "أدخل مفتاحك من platform.openai.com.",
        "اختر نموذجك من قائمة النماذج."
      ],
      install: {
        code: "opencode auth login openai --method key",
        codeType: "bash"
      },
      link: "https://opencode.ai/docs/providers",
      author: "OpenAI",
      tags: ["openai", "gpt", "api", "general"]
    },
    {
      id: "provider-google",
      name: "Google (Gemini)",
      category: "providers",
      tagline: "نماذج Gemini عبر مفتاح API Studio أو حساب Google.",
      description:
        "مزود Google الرسمي بنماذج Gemini القوية في النوافذ الكبيرة والمهام متعددة الوسائط. يدعم مفتاح API من Google AI Studio أو الدخول بحساب Google لخطط معينة. نماذج سريعة واقتصادية ممتازة للمهام اليومية.",
      benefits: [
        "نوافذ سياق ضخمة تصل لملايين الرموز.",
        "سرعة عالية وأسعار تنافسية.",
        "دعم وسائط متعددة (نص، صور، وفيديو)."
      ],
      usage: [
        "احصل على مفتاح من Google AI Studio (مجاني للتجربة).",
        "شغّل opencode auth login google.",
        "اختر نموذج Gemini من /models."
      ],
      install: {
        code: "opencode auth login google --method key",
        codeType: "bash",
        steps: ["المتغير المقبول: GOOGLE_API_KEY أو GEMINI_API_KEY."]
      },
      link: "https://opencode.ai/docs/providers",
      author: "Google",
      tags: ["google", "gemini", "context", "multimodal"]
    },
    {
      id: "provider-vertex",
      name: "Google Vertex AI",
      category: "providers",
      tagline: "Gemini و Claude داخل Google Cloud للمؤسسات.",
      description:
        "مزود Vertex AI من Google Cloud: يشغّل نماذج Gemini و Claude عبر بنية Google السحابية للشركات. يدعم مصادقة ADC عبر gcloud، ويحتاج معرف مشروع وموقعًا. خيار المؤسسات التي تعمل داخل منظومة Google Cloud.",
      benefits: [
        "نماذج مؤسسية داخل بنية Google Cloud.",
        "فوترة موحدة وحوكمة شركية.",
        "يدعم عائلة نماذج متعددة من مزود سحابي واحد."
      ],
      usage: [
        "هيئ gcloud ومصادقة ADC على جهازك.",
        "أضف إعدادات المشروع في تهيئة المزود.",
        "اختر النموذج المؤسسي من القائمة."
      ],
      install: {
        code: "gcloud auth application-default login",
        codeType: "bash",
        steps: [
          "ثم أضف في opencode.json إعدادات المزود google-vertex مع project و location.",
          "راجع توثيق المزودين للتفاصيل الدقيقة."
        ]
      },
      link: "https://opencode.ai/docs/providers",
      author: "Google Cloud",
      tags: ["vertex", "gcp", "enterprise", "cloud"]
    },
    {
      id: "provider-azure",
      name: "Azure OpenAI",
      category: "providers",
      tagline: "نماذج OpenAI داخل Azure بخصوصية وحوكمة مؤسسية.",
      description:
        "مزود Azure OpenAI الرسمي: نفس نماذج OpenAI لكن داخل اشتراك Azure الخاص بشركتك، بخصوصية وحوكمة وفوترة موحدة. يضبط عبر اسم المورد ومفتاح Azure، وتصبح كل عمليات النشر (Deployments) متاحة كنماذج.",
      benefits: [
        "خصوصية وامتثال مؤسسي كامل.",
        "نفس نماذج OpenAI بلا تعامل مع خدمة خارجية.",
        "يدعم مصادقة Entra ID عبر az login."
      ],
      usage: [
        "أنشئ مورد Azure OpenAI وانشر نموذجًا.",
        "أضف resourceName ومفتاح Azure في التهيئة.",
        "اختر النموذج المنتشر من القائمة."
      ],
      install: {
        code: "opencode auth login azure --method key",
        codeType: "bash",
        steps: [
          "يتطلب AZURE_RESOURCE_NAME و AZURE_API_KEY؛ راجع توثيق المزودين."
        ]
      },
      link: "https://opencode.ai/docs/providers",
      author: "Microsoft Azure",
      tags: ["azure", "openai", "enterprise", "compliance"]
    },
    {
      id: "provider-bedrock",
      name: "Amazon Bedrock",
      category: "providers",
      tagline: "نماذج متعددة الشركات داخل AWS بسرية مؤسسية.",
      description:
        "مزود Amazon Bedrock الرسمي: وصول لنماذج Anthropic و Meta و Mistral وأخرى داخل بنية AWS. يدعم سلسلة اعتمادات AWS القياسية (مفاتيح أو ملفات profile أو توكن حامل). خيار الفرق المبنية على AWS.",
      benefits: [
        "نماذج من عدة شركات عبر خدمة AWS واحدة.",
        "يدعم سلسلة اعتمادات AWS القياسية كاملة.",
        "حوكمة وتشفير وفوترة مؤسسية موحدة."
      ],
      usage: [
        "هيئ اعتمادات AWS لديك (مفاتيح أو بروفايل).",
        "فعّل النماذج المطلوبة في Bedrock.",
        "اخترها من قائمة النماذج في OpenCode."
      ],
      install: {
        code: "opencode auth login amazon-bedrock --method key",
        codeType: "bash",
        steps: ["أو اعتمد على بروفايل AWS الموجود في جهازك؛ راجع التوثيق."]
      },
      link: "https://opencode.ai/docs/providers",
      author: "AWS",
      tags: ["aws", "bedrock", "enterprise", "multi-model"]
    },
    {
      id: "provider-github-copilot",
      name: "GitHub Copilot",
      category: "providers",
      tagline: "اشتراك Copilot الخاص بك كأنه مزود نماذج كامل.",
      description:
        "من أكثر الميزات العملية: استخدم اشتراك GitHub Copilot الحالي (الفردي أو المؤسسي) كمزود نماذج داخل OpenCode عبر تسجيل دخول OAuth بالجهاز. إن كنت تدفع لـ Copilot أصلًا فستحصل هنا على قيمة مضاعفة بلا أي تكلفة إضافية.",
      benefits: [
        "استثمار اشتراك Copilot القائم في أداة جديدة.",
        "تسجيل دخول بالجهاز (Device Flow) بسيط.",
        "يدعم GitHub.com وحتى خوادم Enterprise."
      ],
      usage: [
        "شغّل opencode auth login github-copilot.",
        "أدخل رمز الجهاز في github.com/login/device.",
        "اختر نماذج Copilot من /models."
      ],
      install: {
        code: "opencode auth login github-copilot",
        codeType: "bash",
        steps: ["يتطلب اشتراك Copilot نشطًا مع وصول Copilot Chat."]
      },
      link: "https://opencode.ai/docs/providers",
      author: "GitHub",
      tags: ["copilot", "github", "subscription", "value"],
      featured: true
    },
    {
      id: "provider-xai",
      name: "xAI (Grok)",
      category: "providers",
      tagline: "نماذج Grok السريعة من xAI عبر مفتاح API.",
      description:
        "مزود xAI الرسمي بنماذج Grok: سرعة استجابة عالية وأسعار تنافسية مع قدرات برمجية جيدة. خيار عملي شائع كنموذج مساعد سريع أو نموذج أساسي اقتصادي في توجيه المهام.",
      benefits: [
        "سرعة استجابة من الأعلى في فئتها.",
        "أسعار تنافسية للاستخدام المكثف.",
        "دعم نقل WebSocket للاستجابات الأسرع."
      ],
      usage: [
        "احصل على مفتاح XAI_API_KEY من console.x.ai.",
        "شغّل opencode auth login xai.",
        "اختر نموذج Grok المناسب من القائمة."
      ],
      install: {
        code: "opencode auth login xai --method key",
        codeType: "bash"
      },
      link: "https://opencode.ai/docs/providers",
      author: "xAI",
      tags: ["xai", "grok", "fast", "api"]
    },
    {
      id: "provider-groq",
      name: "Groq",
      category: "providers",
      tagline: "أسرع استدلال سحابي على الإطلاق للنماذج المفتوحة.",
      description:
        "مزود Groq بشرائحه LPU المصممة خصيصًا للاستدلال: سرعات مذهلة بمئات الرموز في الثانية للنماذج المفتوحة. الخيار الأول عندما تكون السرعة الحاسمة أهم من النماذج الاحتكارية، مع طبقة مجانية سخية للتجربة.",
      benefits: [
        "سرعة استجابة قياسية غير مسبوقة.",
        "طبقة مجانية حقيقية للتجربة.",
        "نماذج مفتوحة مشهورة بأداء فوري."
      ],
      usage: [
        "أنشئ حسابًا في console.groq.com واحصل على المفتاح.",
        "شغّل opencode auth login groq.",
        "استخدم النماذج السريعة في مهامك اليومية."
      ],
      install: {
        code: "opencode auth login groq --method key",
        codeType: "bash"
      },
      link: "https://opencode.ai/docs/providers",
      author: "Groq",
      tags: ["groq", "lpu", "speed", "free-tier"]
    },
    {
      id: "provider-deepseek",
      name: "DeepSeek",
      category: "providers",
      tagline: "نماذج برمجية قوية بأسعار من الأقل في السوق.",
      description:
        "مزود DeepSeek الرسمي بنماذجه المعروفة بنسبة قيمة/تكلفة استثنائية في مهام البرمجة والاستدلال. خيار شائع جدًا للمهام المكثفة التي تكون تكلفتها عالية مع المزودين الكبار.",
      benefits: [
        "تكلفة من الأدنى مقابل جودة برمجية عالية.",
        "نماذج مفتوحة الأوزان يمكن استضافتها ذاتيًا أيضًا.",
        "واجهة API متوافقة مع OpenAI."
      ],
      usage: [
        "أنشئ حسابًا في platform.deepseek.com واحصل على المفتاح.",
        "شغّل opencode auth login deepseek.",
        "اختر نموذج DeepSeek من القائمة."
      ],
      install: {
        code: "opencode auth login deepseek --method key",
        codeType: "bash"
      },
      link: "https://opencode.ai/docs/providers",
      author: "DeepSeek",
      tags: ["deepseek", "cheap", "coding", "value"]
    },
    {
      id: "provider-moonshot",
      name: "Moonshot AI (Kimi)",
      category: "providers",
      tagline: "نماذج Kimi بنوافذ سياق ضخمة وأسعار تنافسية.",
      description:
        "مزود Moonshot AI بنماذج Kimi المعروفة بنوافذها السياقية الكبيرة وقدراتها القوية في المهام الطويلة والمتعددة الملفات. خيار ممتاز لجلسات المشاريع الضخمة التي تحتاج ذاكرة موسعة.",
      benefits: [
        "نوافذ سياق ضخمة للمهام الطويلة.",
        "قدرات قوية في فهم المشاريع الكاملة.",
        "أسعار تنافسية جدًا."
      ],
      usage: [
        "احصل على مفتاح Moonshot API.",
        "شغّل opencode auth login moonshotai.",
        "اختر نموذج Kimi من القائمة."
      ],
      install: {
        code: "opencode auth login moonshotai --method key",
        codeType: "bash"
      },
      link: "https://opencode.ai/docs/providers",
      author: "Moonshot AI",
      tags: ["kimi", "moonshot", "context", "long-tasks"]
    },
    {
      id: "provider-zai",
      name: "Z.AI (GLM)",
      category: "providers",
      tagline: "نماذج GLM من Z.ai مع خطط برمجية مخصصة.",
      description:
        "مزود Z.AI بنماذج GLM المميزة في مهام البرمجة والوكلاء، مع خطط اشتراك مخصصة للبرمجة. يدعم مفاتيح API القياسية، وتوجد إضافات مجتمعية لمراقبة حصص خطة GLM داخل الواجهة.",
      benefits: [
        "نماذج GLM قوية في مهام الوكلاء والبرمجة.",
        "خطط مخصصة اقتصادية للبرمجة.",
        "دعم واجهات متوافقة مع OpenAI."
      ],
      usage: [
        "احصل على مفتاح ZHIPU_API_KEY من Z.ai.",
        "شغّل opencode auth login zai.",
        "اختر نموذج GLM من القائمة."
      ],
      install: {
        code: "opencode auth login zai --method key",
        codeType: "bash"
      },
      link: "https://opencode.ai/docs/providers",
      author: "Z.AI",
      tags: ["zai", "glm", "coding", "subscription"]
    },
    {
      id: "provider-qwen",
      name: "Alibaba (Qwen)",
      category: "providers",
      tagline: "عائلة نماذج Qwen عبر Alibaba Cloud وخطط البرمجة.",
      description:
        "مزود Alibaba بنماذج Qwen الشهيرة بأحجامها المتعددة وقدراتها البرمجية القوية. يدعم مفاتيح DashScope، مع خطط برمجية مخصصة للسوق الصيني ودوليًا، وتحديثات متسارعة للعائلة.",
      benefits: [
        "عائلة نماذج غنية بأحجام مختلفة لكل مهمة.",
        "قدرات برمجية قوية موثقة في الاختبارات.",
        "خيارات خطط متعددة تناسب كل ميزانية."
      ],
      usage: [
        "احصل على مفتاح DASHSCOPE_API_KEY من Alibaba Cloud.",
        "شغّل opencode auth login alibaba.",
        "اختر نموذج Qwen المناسب من القائمة."
      ],
      install: {
        code: "opencode auth login alibaba --method key",
        codeType: "bash"
      },
      link: "https://opencode.ai/docs/providers",
      author: "Alibaba Cloud",
      tags: ["qwen", "alibaba", "family", "coding"]
    },
    {
      id: "provider-mistral",
      name: "Mistral AI",
      category: "providers",
      tagline: "نماذج أوروبية سريعة ومفتوحة عبر مفتاح API واحد.",
      description:
        "مزود Mistral الرسمي بنماذجه الفرنسية السريعة والاقتصادية، ومنها نماذج مفتوحة الأوزان (Open Models) يمكن تشغيلها محليًا أيضًا. خيار عملي شائع في أوروبا لاعتبارات الامتثال (AI Act).",
      benefits: [
        "نماذج سريعة خفيفة اقتصادية.",
        "خيارات مفتوحة الأوزان للمحلي أيضًا.",
        "امتثال أوروبي وحوكمة بيانات."
      ],
      usage: [
        "احصل على مفتاح MISTRAL_API_KEY من console.mistral.ai.",
        "شغّل opencode auth login mistral.",
        "اختر النموذج المناسب من القائمة."
      ],
      install: {
        code: "opencode auth login mistral --method key",
        codeType: "bash"
      },
      link: "https://opencode.ai/docs/providers",
      author: "Mistral AI",
      tags: ["mistral", "europe", "open-models", "fast"]
    },
    {
      id: "provider-openrouter",
      name: "OpenRouter",
      category: "providers",
      tagline: "بوابة واحدة لمئات النماذج من كل الشركات.",
      description:
        "بوابة OpenRouter الشهيرة: مفتاح واحد يفتح مئات النماذج من عشرات الشركات مع مقارنة أسعار حية وموثوقية تحويل بين المزودين. الخيار الأمثل لتجربة كل النماذج والتبديل بينها بلا حسابات متعددة.",
      benefits: [
        "مفتاح واحد لمئات النماذج.",
        "مقارنة أسعار حية بين المزودين.",
        "تحويل تلقائي احتياطي بين المزودين عند الأعطال."
      ],
      usage: [
        "أنشئ حساب OpenRouter واحصل على المفتاح.",
        "شغّل opencode auth login openrouter.",
        "تصفح المئات واختر ما يناسب كل مهمة."
      ],
      install: {
        code: "opencode auth login openrouter --method key",
        codeType: "bash"
      },
      link: "https://opencode.ai/docs/providers",
      author: "OpenRouter",
      tags: ["openrouter", "gateway", "multi-model", "routing"]
    },
    {
      id: "provider-cerebras",
      name: "Cerebras",
      category: "providers",
      tagline: "شرائح wafer-scale العملاقة لاستدلال فوري المهام.",
      description:
        "مزود Cerebras بشرائحه العملاقة wafer-scale: سرعات استدلال خارقة للنماذج المفتوحة تجعل الوكلاء يحسون بالفورية الحقيقية. مثالي لجلسات التفاعل السريع والتجريب الكثيف.",
      benefits: [
        "أدنى زمن استجابة في السوق للنماذج المفتوحة.",
        "تجربة تفاعلية شبه لحظية.",
        "طبقة تجريبية للبدء."
      ],
      usage: [
        "احصل على مفتاح CEREBRAS_API_KEY.",
        "شغّل opencode auth login cerebras.",
        "استمتع بسرعات غير مسبوقة."
      ],
      install: {
        code: "opencode auth login cerebras --method key",
        codeType: "bash"
      },
      link: "https://opencode.ai/docs/providers",
      author: "Cerebras",
      tags: ["cerebras", "speed", "inference", "wafer"]
    },
    {
      id: "provider-ollama",
      name: "Ollama (محلي)",
      category: "providers",
      tagline: "نماذج محلية بالكامل على جهازك بلا إنترنت ولا مفاتيح.",
      description:
        "مزود Ollama المحلي المكتشف تلقائيًا: يشغّل OpenCode نماذجك المحلية على العنوان الافتراضي 127.0.0.1:11434 بلا حساب ولا مفتاح ولا إنترنت. بوابة الخصوصية والاستقلال الكامل عن أي مزود سحابي.",
      benefits: [
        "خصوصية مطلقة: كل شيء يبقى على جهازك.",
        "بلا مفاتيح ولا اشتراكات ولا حدود.",
        "اكتشاف تلقائي للنماذج المثبتة."
      ],
      usage: [
        "ثبّت Ollama واسحب نموذجًا: ollama pull qwen3:8b",
        "شغّل الخدمة: ollama serve",
        "افتح OpenCode وستظهر نماذجك المحلية في القائمة."
      ],
      install: {
        code: "ollama serve && ollama pull qwen3:8b",
        codeType: "bash",
        steps: ["ثبّت Ollama من موقعه الرسمي أولًا حسب نظامك."]
      },
      link: "https://opencode.ai/docs/providers",
      author: "Ollama",
      tags: ["ollama", "local", "privacy", "offline"],
      featured: true
    },
    {
      id: "provider-lmstudio",
      name: "LM Studio (محلي)",
      category: "providers",
      tagline: "تشغيل النماذج محليًا بواجهة رسومية واكتشاف تلقائي.",
      description:
        "مزود LM Studio المحلي بواجهته الرسومية السهلة: حمّل نماذج GGUF بالنقر، وفعّل الخادم المحلي، وسيتصل OpenCode بها تلقائيًا. ألطف تجربة محلية لغير الخبراء في إدارة النماذج.",
      benefits: [
        "واجهة رسومية سهلة لإدارة النماذج المحلية.",
        "اكتشاف تلقائي من OpenCode بلا إعداد.",
        "مناسب للأجهزة الشخصية والتجارب."
      ],
      usage: [
        "حمّل LM Studio وثبّت نموذجًا من مكتبته.",
        "فعّل الخادم المحلي من تبويب Developer.",
        "افتح OpenCode واستخدم النموذج المحلي."
      ],
      install: {
        code: "lmstudio serve",
        codeType: "bash",
        steps: ["نزّل LM Studio من lmstudio.ai أولًا، وفعّل الخادم من الواجهة."]
      },
      link: "https://opencode.ai/docs/providers",
      author: "LM Studio",
      tags: ["lmstudio", "local", "gguf", "gui"]
    },
    {
      id: "provider-vllm",
      name: "vLLM (محلي/خادم)",
      category: "providers",
      tagline: "خادم استدلال عالي الأداء للنماذج المفتوحة على عتادك.",
      description:
        "مزود vLLM: خادم الاستدلال مفتوح المصدر الأشهر لتشغيل النماذج المفتوحة بكفاءة إنتاجية عالية على عتادك (أو خوادم شركتك). يكتشفه OpenCode تلقائيًا على منفذه الافتراضي، ويناسب الفرق التي تدير عتاد GPU خاصًا.",
      benefits: [
        "أداء إنتاجي حقيقي على عتادك الخاص.",
        "يدعم أحدث النماذج المفتوحة بتقنيات التسريع.",
        "بلا حدود ولا تكاليف لكل رمز."
      ],
      usage: [
        "شغّل vllm serve لنموذجك على الخادم.",
        "افتح OpenCode وسيكتشف الخدمة تلقائيًا.",
        "استخدم النماذج في عملك اليومي بلا سحابة."
      ],
      install: {
        code: "vllm serve Qwen/Qwen3-32B",
        codeType: "bash",
        steps: ["راجع توثيق vLLM لتثبيته على عتادك (يتطلب GPU)."]
      },
      link: "https://opencode.ai/docs/providers",
      author: "vLLM",
      tags: ["vllm", "self-hosted", "gpu", "performance"]
    }
  );
})(window.OC_DATA = window.OC_DATA || []);
