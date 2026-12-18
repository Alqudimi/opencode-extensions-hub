/* ============================================================================
   themes.js — السمات والمظهر
   يضم OpenCode v2 أكثر من 34 سمة مدمجة (اخترها بأمر /themes أو من إعدادات
   cli.json عبر theme.name)، وهذه أشهر سمات وأدوات المجتمع حولها.
   ========================================================================== */

(function (registry) {
  registry.push(
    {
      id: "opencode-theme-select",
      name: "opencode-theme-select",
      category: "themes",
      tagline: "أمر /theme-select لتبديل السمات داخل الواجهة فورًا.",
      description:
        "إضافة صغيرة عملية تضيف أمر /theme-select إلى واجهة TUI: قائمة تفاعلية تتصفح كل السمات المتاحة (المدمجة والمخصصة) وتطبقها فورًا بلا تعديل يدوي لملفات التهيئة. أسرع طريقة للتبديل بين السمات أثناء العمل.",
      benefits: [
        "تبديل السمات من داخل الواجهة بلا تحرير ملفات.",
        "معاينة فورية لكل سمة قبل اعتمادها.",
        "يكتشف السمات المخصصة تلقائيًا أيضًا."
      ],
      usage: [
        "ثبّت الإضافة.",
        "اكتب /theme-select في الواجهة.",
        "اختر السمة التي تعجبك وستطبق فورًا."
      ],
      install: {
        code: "opencode plugin add opencode-theme-select@latest",
        codeType: "bash"
      },
      link: "https://www.npmjs.com/package/opencode-theme-select",
      author: "مجتمع OpenCode",
      tags: ["theme", "switcher", "tui", "plugin"],
      featured: true
    },
    {
      id: "opencode-theme-studio",
      name: "opencode-theme-studio",
      category: "themes",
      tagline: "محرر سمات بمعاينة حية يبدأ من سماتك الحالية.",
      description:
        "أداة لتحرير سمات OpenCode بمعاينة حية: تبدأ من سمة مدمجة أو من سمتك المحلية وتعدل ألوان الوضعين الداكن والفاتح معًا كحزمة واحدة، ثم تصدر ملف JSON الجاهز للنسخ إلى مجلد السمات.",
      benefits: [
        "تحرير مرئي بلا كتابة JSON يدويًا.",
        "ضبط الوضعين الداكن والفاتح معًا.",
        "تصدير ملف سمة جاهز للاستخدام والمشاركة."
      ],
      usage: [
        "شغّل الأداة واختر سمة البداية.",
        "عدّل الألوان مع المعاينة الحية.",
        "صدّر الملف وضعه في ~/.config/opencode/themes/."
      ],
      install: {
        code: "git clone https://github.com/kkugot/opencode-theme-studio",
        codeType: "bash",
        steps: ["راجع مستودع الأداة لخطوات التشغيل الكاملة."]
      },
      link: "https://github.com/kkugot/opencode-theme-studio",
      author: "kkugot",
      tags: ["theme", "editor", "preview", "tool"]
    },
    {
      id: "opencode-themes-pack",
      name: "opencode-themes",
      category: "themes",
      tagline: "تسع سمات أنيقة مُضبوطة بعناية لوضعين داكن وفاتح.",
      description:
        "حزمة سمات مجتمعية تعطيك تسع سمات مختارة بعناية بأوضاع داكن وفاتح متوازنة، تُثبّت كإضافة واحدة وتظهر فورًا في قائمة السمات. نقطة بداية ممتازة لمن يريد تنويعًا جاهزًا بدل بناء سمة خاصة.",
      benefits: [
        "تسع سمات جاهزة بضغطة تثبيت واحدة.",
        "كل سمة مضبوطة للوضعين الداكن والفاتح.",
        "تظهر مباشرة في قائمة /themes."
      ],
      usage: [
        "ثبّت الإضافة.",
        "افتح /themes واختر إحدى السمات الجديدة.",
        "بدّل بينها حسب مزاجك أو إضاءة المكان."
      ],
      install: {
        code: "opencode plugin add opencode-themes@latest",
        codeType: "bash"
      },
      link: "https://github.com/IsaVonxz-type/opencode-themes",
      author: "IsaVonxz",
      tags: ["themes", "pack", "dark", "light"]
    },
    {
      id: "opencode-zedokai",
      name: "@falentio/opencode-zedokai",
      category: "themes",
      tagline: "كل سيمات Zedokai/Monokai Pro الأربعة عشر لـ OpenCode v2.",
      description:
        "نقل كامل لعائلة Zedokai (Monokai Pro) الشهيرة إلى صيغة سمات OpenCode v2: أربعة عشر سمة بألوانها الأصلية بدقة، موزعة كإضافة تثبتها وتبدو فورًا. من أجمل التحويلات المجتمعية وأكثرها اكتمالًا.",
      benefits: [
        "أربعة عشر سمة من عائلة Monokai Pro.",
        "منقولة بدقة إلى صيغة v2 الرسمية.",
        "تثبيت واحد وتبديل حر بينها."
      ],
      usage: [
        "ثبّت الإضافة.",
        "اختر أي سمة Zedokai من /themes.",
        "استمتع بألوان Monokai Pro الكلاسيكية."
      ],
      install: {
        code: "opencode plugin add @falentio/opencode-zedokai@latest",
        codeType: "bash"
      },
      link: "https://www.npmjs.com/package/@falentio/opencode-zedokai",
      author: "falentio",
      tags: ["zedokai", "monokai", "themes", "v2"]
    },
    {
      id: "opencode-material-theme",
      name: "@sandlada/opencode-material-theme",
      category: "themes",
      tagline: "194 سمة Material Design 3 عبر 9 متغيرات و12 تدرجًا.",
      description:
        "أضخم حزمة سمات للمشروع: 194 سمة ثابتة بصيغة JSON مبنية على نظام Material Design 3 عبر تسعة متغيرات (تشمل OLED) واثني عشر تدرجًا لونيًا. لو أردت لونًا معينًا بتوازن MD3، فهذه الحزمة تحتويه غالبًا.",
      benefits: [
        "194 سمة جاهزة بكل التوازنات اللونية الشائعة.",
        "متغيرات OLED لتوفير الطاقة والعمق الحقيقي.",
        "ملفات JSON قياسية تعمل بلا أدوات إضافية."
      ],
      usage: [
        "ثبّت الحزمة أو انسخ ملفات السمات لمجلد السمات.",
        "افتح /themes وتصفح السيمات المضافة.",
        "اختر التدرج اللوني المفضل لديك."
      ],
      install: {
        code: "opencode plugin add @sandlada/opencode-material-theme@latest",
        codeType: "bash"
      },
      link: "https://www.npmjs.com/package/@sandlada/opencode-material-theme",
      author: "sandlada",
      tags: ["material", "md3", "themes", "oled"]
    },
    {
      id: "opencode-theme-opencraft",
      name: "opencode-theme-opencraft",
      category: "themes",
      tagline: "سيمة مستوحاة من عالم Minecraft لواجهة OpenCode.",
      description:
        "سيمة ممتعة مستوحاة من Minecraft: ألوان عالم المكعبات الشهير بأسلوبه المميز في واجهة عملك اليومية. إضافة مرحبة تحظى بشعبية في المجتمع وتُظهر مرونة نظام السمات في OpenCode.",
      benefits: [
        "أجواء Minecraft المميزة في الطرفية.",
        "تنفيذ مجتمعي محبب ومشهور.",
        "سهلة التثبيت كسيمة JSON قياسية."
      ],
      usage: [
        "ثبّت الإضافة.",
        "اختر opencraft من قائمة /themes.",
        "استمتع بلمسة المرح في جلسات العمل."
      ],
      install: {
        code: "opencode plugin add opencode-theme-opencraft@latest",
        codeType: "bash"
      },
      link: "https://www.npmjs.com/package/opencode-theme-opencraft",
      author: "مجتمع OpenCode",
      tags: ["minecraft", "fun", "theme", "community"]
    },
    {
      id: "opencode-theme-ubuntu",
      name: "opencode-theme-ubuntu",
      category: "themes",
      tagline: "روح Ubuntu الكلاسيكية: برتقالي وباذنجاني داكن وفاتح.",
      description:
        "سيمة تحمل هوية Ubuntu الكلاسيكية بألوانها البرتقالية والباذنجانية المعروفة في وضعي داكن وفاتح. اختيار محبب لمستخدمي Ubuntu الذين يريدون أدواتهم متناسقة مع هوية نظامهم.",
      benefits: [
        "هوية Ubuntu البصرية الكلاسيكية.",
        "وضعان داكن وفاتح متكاملان.",
        "تثبيت مباشر عبر أمر الإضافات."
      ],
      usage: [
        "ثبّت السيمة.",
        "اخترها من /themes.",
        "تمتع بواجهة متناسقة مع سطح مكتبك."
      ],
      install: {
        code: "opencode plugin add opencode-theme-ubuntu@latest",
        codeType: "bash"
      },
      link: "https://www.npmjs.com/package/opencode-theme-ubuntu",
      author: "مجتمع OpenCode",
      tags: ["ubuntu", "theme", "linux", "community"]
    },
    {
      id: "catppuccin-opencode",
      name: "Catppuccin for OpenCode",
      category: "themes",
      tagline: "سيمات Catppuccin المخملية الشهيرة بنقل رسمي.",
      description:
        "النقل الرسمي لسيمات Catppuccin الشهيرة إلى OpenCode: ألوان معجينة دافئة ناعمة موزونة بعناية لتقليل إجهاد العين. Catppuccin منظمة متخصصة بنقل سيماتها لكل أدوات المطورين، وهذه نسخة OpenCode.",
      benefits: [
        "سيمات Catppuccin الرسمية من المنظمة نفسها.",
        "ألوان مريحة للعين للجلسات الطويلة.",
        "بأوضاع Frappé و Macchiato المعروفة."
      ],
      usage: [
        "انسخ ملفات السيمات من المستودع إلى مجلد السيمات.",
        "أعد تشغيل OpenCode وافتح /themes.",
        "اختر نكهة Catppuccin المفضلة لديك."
      ],
      install: {
        code: "cp catppuccin/themes/*.json ~/.config/opencode/themes/",
        codeType: "bash",
        steps: [
          "استنسخ المستودع أولًا: git clone https://github.com/catppuccin/opencode",
          "ثم افتح /themes واختر السيمة."
        ]
      },
      link: "https://github.com/catppuccin/opencode",
      author: "Catppuccin (رسمي)",
      tags: ["catppuccin", "pastel", "theme", "official"],
      featured: true
    },
    {
      id: "dracula-opencode",
      name: "Dracula for OpenCode",
      category: "themes",
      tagline: "سيمة Dracula المظلمة الكلاسيكية لكل أدواتك.",
      description:
        "النقل الرسمي لسيمة Dracula الشهيرة إلى OpenCode: لوحة ألوان داكنة بنفسجية مختبرة عبر مئات الأدوات والمحررات. من أشهر سيمات العالم ومعها ستجد واجهتك متناسقة مع بقية أدواتك المظلمة.",
      benefits: [
        "سيمة عالمية رسمية من منظمة Dracula.",
        "ألوان داكنة موزونة للعين.",
        "تناسق كامل مع أدواتك الأخرى بنفس السيمة."
      ],
      usage: [
        "انسخ ملف السيمة إلى مجلد السيمات.",
        "افتح /themes واختر dracula.",
        "استمتع بالواجهة الكلاسيكية المظلمة."
      ],
      install: {
        code: "cp dracula/opencode/dracula.json ~/.config/opencode/themes/",
        codeType: "bash",
        steps: [
          "استنسخ المستودع أولًا: git clone https://github.com/dracula/opencode",
          "راجع المستودع لخطوات التثبيت المحدثة."
        ]
      },
      link: "https://github.com/dracula/opencode",
      author: "Dracula (رسمي)",
      tags: ["dracula", "dark", "theme", "classic"]
    },
    {
      id: "opencode-ayu-theme",
      name: "opencode-ayu-theme",
      category: "themes",
      tagline: "سيمة Ayu Dark الأنيقة المستوحاة من محرر Sublime.",
      description:
        "نقل سيمة Ayu Dark الشهيرة من محرر Sublime Text إلى OpenCode؛ لوحة أنيقة متوازنة بين الدفء والوضوح عالية الشعبية في مجتمع المطورين.",
      benefits: [
        "ألوان Ayu الأنيقة في طرفيتك.",
        "توازن ممتاز بين التباين والراحة البصرية.",
        "ملف JSON واحد سهل التركيب."
      ],
      usage: [
        "انسخ ملف السيمة إلى مجلد السيمات.",
        "افتح /themes واخترها.",
        "استمتع بأناقة Sublime في أداة عملك."
      ],
      install: {
        code: "cp opencode-ayu-theme/ayu.json ~/.config/opencode/themes/",
        codeType: "bash",
        steps: [
          "استنسخ المستودع أولًا: git clone https://github.com/postrednik/opencode-ayu-theme"
        ]
      },
      link: "https://github.com/postrednik/opencode-ayu-theme",
      author: "postrednik",
      tags: ["ayu", "sublime", "theme", "dark"]
    },
    {
      id: "opencode-moonlight-theme",
      name: "opencode-moonlight-theme",
      category: "themes",
      tagline: "سيمة Moonlight الهادئة المبنية على ألوان ضوء القمر.",
      description:
        "نقل سيمة Moonlight الشهيرة (المستوحاة من atom/vscode) إلى OpenCode: لوحة بنفسجية-زرقاء هادئة مريحة للجلسات الليلية الطويلة، مع توازن دقيق بين الدفء والهدوء البصري.",
      benefits: [
        "ألوان ليلية هادئة مريحة للعين.",
        "نقل دقيق لسيمة Moonlight المعروفة.",
        "ملف واحد سهل التثبيت والتعديل."
      ],
      usage: [
        "انسخ ملف السيمة إلى مجلد السيمات.",
        "افتح /themes واختر moonlight.",
        "استمتع بجلسات ليلية مريحة."
      ],
      install: {
        code: "cp opencode-moonlight-theme/moonlight.json ~/.config/opencode/themes/",
        codeType: "bash",
        steps: [
          "استنسخ المستودع أولًا: git clone https://github.com/brunogabriel/opencode-moonlight-theme"
        ]
      },
      link: "https://github.com/brunogabriel/opencode-moonlight-theme",
      author: "brunogabriel",
      tags: ["moonlight", "night", "theme", "calm"]
    },
    {
      id: "opencode-poimandres-theme",
      name: "opencode-ai-poimandres-theme",
      category: "themes",
      tagline: "سيمة Poimandres المظلمة النيتروفاتة.",
      description:
        "نقل سيمة Poimandres الشهيرة من VS Code إلى OpenCode: لوحة داكنة حديثة بمزيج نيتروفاتي مميز شائعة لدى محبي الأناقة التقنية الحديثة.",
      benefits: [
        "نمط Poimandres العصري في طرفيتك.",
        "توازن ممتاز بين الأسود العميق واللون الواحد البارز.",
        "تثبيت بملف JSON واحد."
      ],
      usage: [
        "انسخ ملف السيمة إلى مجلد السيمات.",
        "افتح /themes واختر poimandres.",
        "تمتع بالمظهر العصري."
      ],
      install: {
        code: "cp opencode-ai-poimandres-theme/poimandres.json ~/.config/opencode/themes/",
        codeType: "bash",
        steps: [
          "استنسخ المستودع أولًا: git clone https://github.com/ajaxdude/opencode-ai-poimandres-theme"
        ]
      },
      link: "https://github.com/ajaxdude/opencode-ai-poimandres-theme",
      author: "ajaxdude",
      tags: ["poimandres", "dark", "theme", "modern"]
    },
    {
      id: "opencode-light-themes",
      name: "opencode-light-themes",
      category: "themes",
      tagline: "21 سيمة فاتحة منقولة من أشهر سيمات VS Code.",
      description:
        "أكبر مجموعة سيمات فاتحة للمشروع: 21 سيمة منقولة بعناية من أشهر سيمات VS Code الفاتحة، بأمر تثبيت واحد وواجهات موثقة بالعربية والإنجليزية. الكنز الحقيقي لمن يفضل العمل النهاري الفاتح.",
      benefits: [
        "21 سيمة فاتحة جاهزة بأمر واحد.",
        "منقولة من سيمات VS Code المحببة.",
        "توثيق ثنائي اللغة (عربي/إنجليزي)."
      ],
      usage: [
        "ثبّت المجموعة بأمر التثبيت الموجود في المستودع.",
        "افتح /themes وتصفح السيمات الفاتحة الجديدة.",
        "اختر ما يناسب إضاءة بيئتك."
      ],
      install: {
        code: "npx opencode-light-themes",
        codeType: "bash",
        steps: ["راجع المستودع لأمر التثبيت الموثق المحدث."]
      },
      link: "https://github.com/fatihtoprakk/opencode-light-themes",
      author: "fatihtoprakk",
      tags: ["light", "themes", "vscode", "pack"]
    },
    {
      id: "base16-opencode",
      name: "base16-opencode",
      category: "themes",
      tagline: "كل سيمات base16 النظامية عبر مولد tinted-theming.",
      description:
        "مشروع يستخدم منظومة tinted-theming لتوليد كل سيمات base16/base24 الشهيرة بصيغة OpenCode؛ أي لوحة ألوان منهجية من عالم base16 تصبح متاحة لواجهتك، مع إمكانية توليد سيمات إضافية بنفس الطريقة.",
      benefits: [
        "مئات السيمات المنهجية من نظام base16.",
        "بنية قابلة للتوليد لسيمات إضافية.",
        "اتساق لوني علمي مدروس."
      ],
      usage: [
        "استنسخ المستودع وانسخ السيمة التي تعجبك.",
        "أو ولّد سيماتك عبر قوالب tinted-theming.",
        "افتح /themes واختر السيمة."
      ],
      install: {
        code: "cp base16-opencode/themes/*.json ~/.config/opencode/themes/",
        codeType: "bash",
        steps: [
          "استنسخ المستودع أولًا: git clone https://github.com/scaryrawr/base16-opencode"
        ]
      },
      link: "https://github.com/scaryrawr/base16-opencode",
      author: "scaryrawr",
      tags: ["base16", "schemes", "generator", "themes"]
    },
    {
      id: "opencode-win95",
      name: "opencode-win95",
      category: "themes",
      tagline: "سيمة Windows 95 الكاملة لتطبيق OpenCode Desktop.",
      description:
        "سيمة وقالب مظهر كامل يعيدان تطبيق OpenCode Desktop إلى حقبة Windows 95 الكلاسيكية. مشروع مرح متقن التصميم يحظى بشعبية في المجتمع، ويصلح أيضًا كهيكل مرجعي لتخصيصات سطح المكتب.",
      benefits: [
        "حنين كامل لعصر Windows 95.",
        "تنفيذ متقن لواجهة سطح المكتب.",
        "مرجع عملي لتخصيصات Desktop المتقدمة."
      ],
      usage: [
        "استنسخ المستودع وطبق السيمة على تطبيق سطح المكتب.",
        "راجع المستودع لخطوات التطبيق التفصيلية.",
        "استمتع بجلساتك بنكهة التسعينات."
      ],
      install: {
        code: "git clone https://github.com/IvanLindgren/opencode-win95",
        codeType: "bash",
        steps: ["راجع المستودع لخطوات تطبيق السيمة على Desktop."]
      },
      link: "https://github.com/IvanLindgren/opencode-win95",
      author: "IvanLindgren",
      tags: ["win95", "desktop", "retro", "fun"]
    },
    {
      id: "opencode-nier-automata",
      name: "opencode-nier-automata",
      category: "themes",
      tagline: "سيمة NieR Automata مع خط YoRHa ومظهر خاص لـ v2.",
      description:
        "سيمة مستوحاة من لعبة NieR Automata مع خط YoRHa Mono المميز وإضافات مظهر مخصصة، مصممة خصيصًا لـ OpenCode v2. من أجمل السيمات الفنية المجتمعية وأكثرها التزامًا بالتفاصيل.",
      benefits: [
        "تجربة NieR كاملة بخطها المميز.",
        "تصميم أصيل مبني خصيصًا للإصدار v2.",
        "دليل عملي لتخصيصات TUI المتقدمة."
      ],
      usage: [
        "استنسخ المستودع وثبّت السيمة وخطها.",
        "اختر السيمة من /themes.",
        "استمتع بمظهر YoRHa في جلساتك."
      ],
      install: {
        code: "git clone https://github.com/rodionuser12345/opencode-nier-automata",
        codeType: "bash",
        steps: ["راجع المستودع لخطوات تثبيت السيمة والخط."]
      },
      link: "https://github.com/rodionuser12345/opencode-nier-automata",
      author: "rodionuser12345",
      tags: ["nier", "game", "theme", "art"]
    }
  );
})(window.OC_DATA = window.OC_DATA || []);
