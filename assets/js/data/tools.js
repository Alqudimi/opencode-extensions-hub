/* ============================================================================
   tools.js — أدوات وتكاملات مساندة للنظام البيئي
   ========================================================================== */

(function (registry) {
  registry.push(
    {
      id: "opencode-nvim",
      name: "opencode.nvim",
      category: "tools",
      tagline: "دمج OpenCode داخل Neovim بسلاسة تامة أثناء التحرير.",
      description:
        "تكامل Neovim الشهير (آلاف النجوم): يستدعي وكلاء OpenCode من داخل المحرر نفسه، مع مراجع مباشرة للكود المحدد وحالة سير العمل الحالية. يجمع بين قوة تحرير Neovim وقوة وكيل OpenCode دون مغادرة سياق التحرير أبدًا.",
      benefits: [
        "استدعاء الوكيل من داخل المحرر بلا تبديل نوافذ.",
        "إرسال سياق التحديد الحالي تلقائيًا.",
        "التكامل الأشهر بين opencode وأي محرر."
      ],
      usage: [
        "ثبّت الإضافة عبر مدير إضافات Neovim المفضل لديك.",
        "استخدم أوامرها لتشغيل OpenCode على الكود المحدد.",
        "تابع ردود الوكيل داخل نوافذ المحرر."
      ],
      install: {
        code: "{'nickjvandyke/opencode.nvim'}",
        codeType: "lua",
        steps: [
          "أضف السطر إلى ملف إضافات lazy.nvim أو packer حسب مديرك.",
          "راجع المستودع لقائمة الأوامر والإعدادات الكاملة."
        ]
      },
      link: "https://github.com/nickjvandyke/opencode.nvim",
      author: "nickjvandyke",
      tags: ["neovim", "editor", "integration", "vim"],
      featured: true
    },
    {
      id: "opencode-jetbrains",
      name: "OpenCode UI for JetBrains",
      category: "tools",
      tagline: "إضافة JetBrains رسمية تدمج OpenCode في بيئة IDE.",
      description:
        "إضافة تدمج OpenCode داخل بيئات تطوير JetBrains (IntelliJ و PyCharm وغيرها): تشغيل الوكيل والتفاعل معه من نافذة مدمجة داخل IDE دون مغادرة بيئة التطوير المعتادة.",
      benefits: [
        "وصول الوكيل من داخل JetBrains IDE.",
        "بلا تبديل تطبيقات أو نوافذ طرفية.",
        "سير عمل موحد لمحبي JetBrains."
      ],
      usage: [
        "ثبّت الإضافة من سوق JetBrains الرسمي.",
        "افتح نافذة OpenCode داخل IDE.",
        "تفاعل مع الوكيل مباشرة أثناء التطوير."
      ],
      install: {
        code: "git clone https://github.com/LaiZhou/OpenCode_UI",
        codeType: "bash",
        steps: ["راجع المستودع لخطوات البناء والتثبيت المحدثة لسوق JetBrains."]
      },
      link: "https://github.com/LaiZhou/OpenCode_UI",
      author: "LaiZhou",
      tags: ["jetbrains", "ide", "plugin", "integration"]
    },
    {
      id: "opencode-plugin-hub",
      name: "opencode-plugin-hub",
      category: "tools",
      tagline: "مدير إضافات بتطبيق Desktop: تصفح وثبّت وحدّث بضغطات.",
      description:
        "مدير إضافات مجتمعي لتطبيق OpenCode Desktop: يتصفح الإضافات المتاحة على npm من داخل التطبيق ويثبتها ويحدثها ويعرض حالتها بواجهة رسومية بدل أوامر الطرفية. يضيف تجربة متجر حقيقية للنظام البيئي.",
      benefits: [
        "تصفح وتثبيت واجهة رسومية بدل أوامر يدوية.",
        "إدارة تحديثات كل الإضافات من مكان واحد.",
        "عرض حالة ومعلومات كل إضافة مثبتة."
      ],
      usage: [
        "ثبّت الإضافة في تطبيق Desktop.",
        "افتح لوحة الإدارة وتصفح المتاح.",
        "ثبّت وحدث ما تحتاجه بضغطات."
      ],
      install: {
        code: "opencode plugin add opencode-plugin-hub@latest",
        codeType: "bash"
      },
      link: "https://www.npmjs.com/package/opencode-plugin-hub",
      author: "مجتمع OpenCode",
      tags: ["manager", "desktop", "store", "gui"]
    },
    {
      id: "opencode-config-builder",
      name: "opencode-config-builder",
      category: "tools",
      tagline: "محرر تهيئة مرئي: ابنِ opencode.json وإدارة إضافاتك بصريًا.",
      description:
        "أداة ويب لبناء ملف opencode.json بصريًا: اختر النموذج الافتراضي والإضافات وخوادم MCP والوكلاء من واجهة رسومية، وستولد لك التهيئة الصحيحة جاهزة للنسخ. تلغي أخطاء الصيغة والبحث اليدوي في التوثيق.",
      benefits: [
        "توليد تهيئة صحيحة بلا أخطاء صياغة.",
        "اكتشاف الخيارات دون قراءة التوثيق كاملًا.",
        "واجهة مألوفة لمن يكره تحرير JSON يدويًا."
      ],
      usage: [
        "افتح الأداة من المستودع.",
        "اضبط خياراتك بصريًا: نموذج، إضافات، مزودون.",
        "انسخ JSON الناتج إلى ملف opencode.json في مشروعك."
      ],
      install: {
        code: "git clone https://github.com/MikeCase/opencode-config-builder",
        codeType: "bash",
        steps: ["راجع المستودع لطريقة تشغيل الأداة محليًا."]
      },
      link: "https://github.com/MikeCase/opencode-config-builder",
      author: "MikeCase",
      tags: ["config", "builder", "visual", "generator"]
    },
    {
      id: "create-opencode-plugin",
      name: "@involvex/create-opencode-plugin",
      category: "tools",
      tagline: "سقالة رسمية الطابع لإنشاء إضافتك الخاصة في دقائق.",
      description:
        "مولّد سقالات لإنشاء إضافة OpenCode جديدة كاملة الهيكل: شغّل الأمر وأجب عن أسئلة قليلة فتحصل على مشروع إضافة بنائي صحيح (بنية الملفات والتصدير والتسجيل) جاهز للتطوير والنشر على npm. أسرع طريق للانضمام إلى النظام البيئي كصانع لا كمستهلك فقط.",
      benefits: [
        "هيكل إضافة صحيح من أول مرة بلا تخمين.",
        "يوفر ساعات من قراءة التوثيق والتجربة.",
        "يقودك خطوة بخطوة حتى النشر."
      ],
      usage: [
        "شغّل الأمر داخل مجلد فارغ جديد.",
        "أجب عن أسئلة الاسم والوصف والقدرات.",
        "طور منطق إضافتك ثم انشرها على npm لتشاركها."
      ],
      install: {
        code: "npm create @involvex/opencode-plugin@latest",
        codeType: "bash"
      },
      link: "https://www.npmjs.com/package/@involvex/create-opencode-plugin",
      author: "involvex",
      tags: ["scaffold", "generator", "development", "npm"]
    }
  );
})(window.OC_DATA = window.OC_DATA || []);
