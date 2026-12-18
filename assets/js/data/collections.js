/* ============================================================================
   collections.js — قوالب الأوامر والوكلاء والمهارات الجاهزة
   نظام OpenCode الأصلي: أوامر slash في .opencode/commands/*.md
   ووكلاء في .opencode/agents/*.md — وهذه مجموعات جاهزة للاستنساخ.
   ========================================================================== */

(function (registry) {
  registry.push(
    {
      id: "awesome-opencode",
      name: "awesome-opencode",
      category: "collections",
      tagline: "الدليل المجتمعي المرجعي لكل إضافات ووكلاء وموارد OpenCode.",
      description:
        "القائمة المرجعية الرسمية للمجتمع (أكثر من 11 ألف نجمة): تجمع أفضل الإضافات والسمات والوكلاء والمشاريع والموارد في مكان واحد مصنف ومرتب. نقطة البداية الطبيعية لأي مستكشف للنظام البيئي، وقد بُني هذا الدليل الذي تتصفحه الآن بالاستناد إلى مصادر موثقة مثلها.",
      benefits: [
        "أشمل قائمة مرجعية للنظام البيئي بأكمله.",
        "تصنيف واضح: إضافات، وكلاء، سمات، مشاريع، موارد.",
        "تحديث مستمر من مئات المساهمين."
      ],
      usage: [
        "تصفح المستودع وابدأ من قسم الحاجة التي تريد حلها.",
        "انسخ ما يناسبك من وكلاء وأوامر إلى مجلد .opencode لديك.",
        "ساهم بما تبنيه أنت أيضًا ليستفيد الجميع."
      ],
      install: {
        code: "git clone https://github.com/awesome-opencode/awesome-opencode",
        codeType: "bash"
      },
      link: "https://github.com/awesome-opencode/awesome-opencode",
      author: "مجتمع OpenCode",
      tags: ["awesome", "directory", "resources", "reference"],
      featured: true
    },
    {
      id: "awesome-opencode-subagents",
      name: "awesome-opencode-subagents",
      category: "collections",
      tagline: "128 وكيلًا فرعيًا متخصصًا جاهزًا للنسخ.",
      description:
        "مجموعة ضخمة من الوكلاء الفرعيين المتخصصين (مراجع كود، مخطط معماري، خبير أمن، كاتب توثيق...) بصيغة ملفات Markdown جاهزة. انسخ ما تحتاجه إلى مجلد الوكلاء وستظهر مباشرة في قائمة الوكلاء داخل OpenCode.",
      benefits: [
        "128 تعريف وكيل جاهز بلا كتابة من الصفر.",
        "تغطية تخصصات شتى من الأمن للتوثيق للعمارة.",
        "تثبيت بسيط: انسخ الملفات إلى مجلد الوكلاء."
      ],
      usage: [
        "استنسخ المستودع واختر الوكلاء الذين تحتاجهم.",
        "انسخ ملفاتهم إلى ~/.config/opencode/agents/ للمحلي أو .opencode/agents/ للمشروع.",
        "استدعِ الوكيل المناسب داخل جلساتك عند الحاجة."
      ],
      install: {
        code: "cp awesome-opencode-subagents/agents/*.md ~/.config/opencode/agents/",
        codeType: "bash",
        steps: [
          "استنسخ المستودع أولًا: git clone https://github.com/ankitmundada/awesome-opencode-subagents"
        ]
      },
      link: "https://github.com/ankitmundada/awesome-opencode-subagents",
      author: "ankitmundada",
      tags: ["subagents", "agents", "pack", "markdown"]
    },
    {
      id: "awesome-opencode-skills",
      name: "awesome-opencode-skills",
      category: "collections",
      tagline: "أكثر من 179 تعريف مهارة منقولة من منظومة Codex.",
      description:
        "مجموعة تنقل تعريفات وكلاء Codex الشهيرة إلى صيغة SKILL.md المتوافقة مع OpenCode: مئات المهارات المتخصصة المنقولة بعناية، من مراجعة الكود إلى تخطيط المشاريع، جاهزة للنسخ والتشغيل.",
      benefits: [
        "خبرة منظومة Codex منقولة بالكامل.",
        "179+ مهارة بصيغة متوافقة مع OpenCode.",
        "مجتمع نشط يضيف المنقولات الجديدة باستمرار."
      ],
      usage: [
        "استنسخ المستودع واختر المهارات المفيدة لك.",
        "انسخها إلى مجلد المهارات لديك.",
        "استدعِ المهارة داخل الجلسة عند الحاجة إليها."
      ],
      install: {
        code: "git clone https://github.com/jshsakura/awesome-opencode-skills",
        codeType: "bash",
        steps: ["راجع المستودع لمسارات النسخ المحدثة لمجلدات المهارات."]
      },
      link: "https://github.com/jshsakura/awesome-opencode-skills",
      author: "jshsakura",
      tags: ["skills", "codex", "port", "pack"]
    },
    {
      id: "superpowers",
      name: "Superpowers",
      category: "collections",
      tagline: "منهجية تطوير متكاملة بمهارات متسلسلة قابلة للتشغيل.",
      description:
        "مشروع منهجي شهير (من معروف منظومة Claude Code): منهجية تطوير متكاملة مع مهارات متسلسلة تتكامل مع بعضها — من التخطيط للتنفيذ للتحقق — بصيغة مهارات قابلة للتنفيذ في جلسات الوكيل. يرفع جودة سير العمل من عشوائي إلى منهجي.",
      benefits: [
        "منهجية عمل كاملة وليست مجرد مطالبات متفرقة.",
        "مهارات متسلسلة تتكامل في ما بينها.",
        "مجرب على نطاق واسع في أكثر من أداة وكلاء."
      ],
      usage: [
        "استنسخ المستودع وانسخ المهارات إلى مجلد .opencode الخاص بك.",
        "ابدأ جلساتك بمهارة التخطيط ثم تابع التسلسل.",
        "خصص المنهجية على مقاس فريقك مع الوقت."
      ],
      install: {
        code: "git clone https://github.com/obra/superpowers",
        codeType: "bash",
        steps: ["راجع المستودع لخطوات التثبيت المحدثة لأداة الوكلاء التي تستخدمها."]
      },
      link: "https://github.com/obra/superpowers",
      author: "obra",
      tags: ["methodology", "skills", "workflow", "quality"]
    },
    {
      id: "joelhooks-opencode-config",
      name: "joelhooks/opencode-config",
      category: "collections",
      tagline: "تهيئة شخصية مجربة: أوامر ووكلاء ومعرفة جاهزة.",
      description:
        "مستودع تهيئة شخصي شاركه صاحبه علنًا ليستفيد منه الجميع: أوامر مخصصة، وأدوات، ووكلاء، وملفات معرفة جاهزة للاستنساخ. مثال واقعي ممتاز لتنظيم ملفات .opencode الخاصة بك، ومحتوى جاهز مجرب بذات الوقت.",
      benefits: [
        "محتوى مجرب من مستخدم محترف يومي.",
        "مرجع واقعي لبنية تهيئة منظمة.",
        "جاهز للاستنساخ والتعديل."
      ],
      usage: [
        "استنسخ المستودع.",
        "انسخ الأوامر والوكلاء الذين تناسبك إلى مجلد .opencode.",
        "عدّل التفاصيل على مقاس عملك."
      ],
      install: {
        code: "git clone https://github.com/joelhooks/opencode-config",
        codeType: "bash"
      },
      link: "https://github.com/joelhooks/opencode-config",
      author: "joelhooks",
      tags: ["config", "dotfiles", "commands", "agents"]
    },
    {
      id: "jjmartres-opencode",
      name: "jjmartres/opencode",
      category: "collections",
      tagline: "طقم متكامل: وكلاء وأوامر وقواعد ومهارات بإعداد مسبق.",
      description:
        "مجموعة متكاملة من الوكلاء والأوامر والقواعد والمهارات مع إعداد مسبق يسهل البدء: توثيق مرتب يحاكي أفضل الممارسات في تنظيم العمل مع الوكلاء. مناسبة كنقطة انطلاق لفرق كاملة لا أفراد فقط.",
      benefits: [
        "كل مكونات سير العمل في مستودع واحد.",
        "إعداد مسبق يقلل حاجز البدء.",
        "بنية مرتبة تصلح كمرجع تنظيمي."
      ],
      usage: [
        "استنسخ المستودع واكتب في بداية مطالباتك ما تحتاجه.",
        "انسخ ما يناسبك إلى مجلدات .opencode.",
        "اعتمد بنيتها التنظيمية في مشاريعك."
      ],
      install: {
        code: "git clone https://github.com/jjmartres/opencode",
        codeType: "bash"
      },
      link: "https://github.com/jjmartres/opencode",
      author: "jjmartres",
      tags: ["suite", "agents", "commands", "rules"]
    },
    {
      id: "opencode-crew",
      name: "opencode-crew",
      category: "collections",
      tagline: "فريق تطوير كامل من 14 وكيلًا مع 9 أوامر سير عمل.",
      description:
        "عدة بدء متكاملة تحاكي فريق تطوير حقيقي: 14 وكيلًا بأدوار مختلفة (بناء، تخطيط، مراجعة، أمن، توثيق...) مع 9 أوامر سير عمل جاهزة ومهارات ومنسق عبر MCP. لمحاكاة عمل الفرق الكبيرة داخل جلساتك الفردية.",
      benefits: [
        "14 دورًا متخصصًا كفريق حقيقي.",
        "9 أوامر سير عمل تجعل التنظيم سهلًا.",
        "منسق MCP يدين التعاون بين الوكلاء."
      ],
      usage: [
        "استنسخ المستودع وطبق أوامر التثبيت.",
        "استدعِ أعضاء الفريق حسب دورهم في كل مهمة.",
        "استخدم أوامر السير لبدء التدفقات المتكاملة."
      ],
      install: {
        code: "git clone https://github.com/vaibhavtayade07/opencode-crew",
        codeType: "bash",
        steps: ["راجع المستودع لخطوات تثبيت المنسق والأوامر."]
      },
      link: "https://github.com/vaibhavtayade07/opencode-crew",
      author: "vaibhavtayade07",
      tags: ["team", "crew", "workflow", "mcp"]
    },
    {
      id: "opencode-workspace",
      name: "opencode-workspace",
      category: "collections",
      tagline: "حزمة تنسيق متعددة الوكلاء مع وكلاء خلفيين و worktrees.",
      description:
        "حزمة أدوات تنظيم متقدمة من مشروع واحد: مساحات عمل متعددة الوكلاء، ووكلاء خلفيون يعملون بالتوازي، وإدارة git worktrees لعمل عدة وكلاء على نفس المشروع بلا تعارضات. للمطورين الجديين في الأتمتة متعددة الوكلاء.",
      benefits: [
        "تنسيق وكلاء متوازٍ على نفس المشروع.",
        "عزل عمل كل وكيل عبر worktrees.",
        "مساحات عمل جاهزة تحاكي بيئات الفرق."
      ],
      usage: [
        "استنسخ المستودع وضع مكوناته في مجلدات .opencode.",
        "اطلق وكلاء خلفيين على مهام متوازية.",
        "ادمج نتائجهم عبر أوامر الدمج المرفقة."
      ],
      install: {
        code: "git clone https://github.com/kdcokenny/opencode-workspace",
        codeType: "bash",
        steps: ["راجع المستودع لخطوات تفعيل الوكلاء الخلفيين و worktrees."]
      },
      link: "https://github.com/kdcokenny/opencode-workspace",
      author: "kdcokenny",
      tags: ["workspace", "background", "worktrees", "orchestration"]
    },
    {
      id: "caveman-opencode",
      name: "caveman-opencode",
      category: "collections",
      tagline: "ردود مقتضبة وأوامر مدمجة ومراجعات مضغوطة وذاكرة.",
      description:
        "طقم إنتاجية ممتع وفلسفته: إجابات مقتضبة مباشرة بلا حشو، وأوامر مدمجة، ومراجعات مضغوطة، وذاكرة مدمجة. يحول تجربة الوكيل إلى نمط «كهمان» عملي للغاية يوفر رموزًا ووقتًا.",
      benefits: [
        "توفير رموز كبير عبر الإجابات المقتضبة.",
        "أوامر مدمجة تختصر السير اليومي.",
        "فلسفة كاملة جاهزة للتجربة والتبني."
      ],
      usage: [
        "استنسخ المستودع وطبق مكوناته.",
        "استخدم أوامره المدمجة في العمل اليومي.",
        "لاحظ انخفاض الفاتورة مع تكرار الاستخدام."
      ],
      install: {
        code: "git clone https://github.com/anthonystepvoy/caveman-opencode",
        codeType: "bash",
        steps: ["راجع المستودع لمسارات النسخ المحدثة."]
      },
      link: "https://github.com/anthonystepvoy/caveman-opencode",
      author: "anthonystepvoy",
      tags: ["concise", "productivity", "commands", "memory"]
    }
  );
})(window.OC_DATA = window.OC_DATA || []);
