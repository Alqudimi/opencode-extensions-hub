/* ============================================================================
   mcp-data.js — خوادم MCP لقواعد البيانات ومنصات البيانات
   ========================================================================== */

(function (registry) {
  registry.push(
    {
      id: "mcp-supabase",
      name: "Supabase MCP",
      category: "mcp",
      tagline: "إدارة جداول وتكوين واستعلامات مشروع Supabase كاملًا.",
      description:
        "خادم مجتمع Supabase الرسمي: الاتصال بمشروعك وإدارة الجداول وسياستها الأمنية (RLS)، وقراءة التكوين، والاستعلام على البيانات، وتنفيذ الهجرات. يجعل الوكيل شريكًا حقيقيًا في بناء تطبيقك فوق Supabase.",
      benefits: [
        "إدارة كاملة للجداول والهجرات من الجلسة.",
        "فهم بنية مشروعك وسياساته الأمنية.",
        "مدعوم من منظمة Supabase المجتمعية."
      ],
      usage: [
        "أنشئ توكن وصول من لوحة Supabase.",
        "أضف الخادم مع التوكن ومعرف المشروع.",
        "اطلب استكشاف الجداول أو كتابة استعلام أو تعديل مخطط."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"supabase\": {\n      \"type\": \"local\",\n      \"command\": [\"npx\", \"-y\", \"supabase-mcp@latest\"],\n      \"environment\": { \"SUPABASE_ACCESS_TOKEN\": \"your_token\", \"SUPABASE_PROJECT_REF\": \"your_project_ref\" },\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json",
        steps: ["راجع مستودع الخادم لأحدث أمر تشغيل موثق."]
      },
      link: "https://github.com/supabase-community/supabase-mcp",
      author: "supabase-community",
      tags: ["supabase", "postgres", "backend", "baas"],
      featured: true
    },
    {
      id: "mcp-mongodb",
      name: "MongoDB MCP",
      category: "mcp",
      tagline: "خادم MongoDB الرسمي: استكشاف المخطط والاستعلامات والتجميع.",
      description:
        "الخادم الرسمي من فريق MongoDB: يتيح للوكيل استكشاف قواعدك ومخططاتها، وبناء استعلامات وتجميعات (Aggregations)، وتحليل البيانات. معرفته العميقة بلغة استعلام Mongo تجعل مخرجاته دقيقة فعلًا.",
      benefits: [
        "خادم رسمي من MongoDB نفسها.",
        "مساعدة حقيقية في بناء تجميعات معقدة.",
        "استكشاف المخطط والفهرسة بسهولة."
      ],
      usage: [
        "ثبّت الخادم واربطه بقاعدتك (Atlas أو محليًا).",
        "اطلب استكشاف مجموعاتك وكتابة استعلامات.",
        "اطلب تحسين الفهرسة أو بناء تجميع معقد."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"mongodb\": {\n      \"type\": \"local\",\n      \"command\": [\"npx\", \"-y\", \"mongodb-mcp-server\"],\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json",
        steps: ["يقرأ الإعدادات من ملف تكوين خاص؛ راجع المستودع لخطوات الربط."]
      },
      link: "https://github.com/mongodb-js/mongodb-mcp-server",
      author: "MongoDB (رسمي)",
      tags: ["mongodb", "database", "nosql", "aggregation"]
    },
    {
      id: "mcp-clickhouse",
      name: "ClickHouse MCP",
      category: "mcp",
      tagline: "خادم ClickHouse الرسمي: فحص المخطط واستعلامات تحليلية فورية.",
      description:
        "الخادم الرسمي من ClickHouse: فحص مخطط قاعدة البيانات وتنفيذ استعلامات SELECT التحليلية على بياناتك الضخمة. يمكّن الوكيل من فهم بنية مستودع البيانات والمساعدة في استعلامات التحليل.",
      benefits: [
        "خادم رسمي من ClickHouse.",
        "استعلامات تحليلية على مليارات الصفوف.",
        "فهم مباشر لمخطط القاعدة."
      ],
      usage: [
        "أضف الخادم مع بيانات الاتصال لقاعدتك.",
        "اطلب فحص الجداول أو بناء استعلام تحليلي.",
        "استخدمه لتشخيص أداء الاستعلامات."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"clickhouse\": {\n      \"type\": \"local\",\n      \"command\": [\"uvx\", \"mcp-clickhouse\"],\n      \"environment\": { \"CLICKHOUSE_HOST\": \"https://your-host\", \"CLICKHOUSE_USER\": \"user\", \"CLICKHOUSE_PASSWORD\": \"pass\" },\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json",
        steps: ["راجع مستودع الخادم لأحدث أمر تشغيل موثق."]
      },
      link: "https://github.com/ClickHouse/mcp-clickhouse",
      author: "ClickHouse (رسمي)",
      tags: ["clickhouse", "analytics", "olap", "database"]
    },
    {
      id: "mcp-snowflake",
      name: "Snowflake MCP",
      category: "mcp",
      tagline: "خادم Snowflake الرسمي للاستعلامات المنظمة وغير المنظمة.",
      description:
        "الخادم الرسمي من Snowflake Labs: استعلامات SQL منظمة وبحث في البيانات غير المنظمة مع Cortex Agents، وتحليل بيانات المؤسسة. مناسب للفرق التي تعمل على منصة Snowflake للبيانات.",
      benefits: [
        "خادم رسمي من Snowflake Labs.",
        "دعم Cortex Agents للبيانات غير المنظمة.",
        "وصول آمن لبيانات المؤسسة من الجلسة."
      ],
      usage: [
        "أضف الخادم مع بيانات حساب Snowflake لديك.",
        "اطلب استكشاف قواعد البيانات والمخططات.",
        "اسأله عن استعلامات تحليلية على بياناتك."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"snowflake\": {\n      \"type\": \"local\",\n      \"command\": [\"uvx\", \"snowflake-mcp\"],\n      \"environment\": { \"SNOWFLAKE_ACCOUNT\": \"your_account\", \"SNOWFLAKE_USER\": \"user\", \"SNOWFLAKE_PASSWORD\": \"pass\" },\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json",
        steps: ["راجع مستودع الخادم لأحدث أمر تشغيل ومتغيرات موثقة."]
      },
      link: "https://github.com/Snowflake-Labs/mcp",
      author: "Snowflake Labs (رسمي)",
      tags: ["snowflake", "warehouse", "sql", "analytics"]
    },
    {
      id: "mcp-neon",
      name: "Neon MCP",
      category: "mcp",
      tagline: "إنشاء وإدارة قواعد Postgres على Neon Serverless.",
      description:
        "خادم Neon الرسمي: ينشئ قواعد بيانات Postgres جديدة على منصة Neon السحابية بلا خادم، ويدير الفروع (Branching) والاستعلامات. مثالي للنماذج الأولية السريعة والبيئات المؤقتة.",
      benefits: [
        "إنشاء قواعد Postgres خلال ثوان من الجلسة.",
        "استغلال الفروع المنفصلة لكل ميزة تجربة.",
        "مدعوم من Neon نفسها."
      ],
      usage: [
        "أضف الخادم مع مفتاح Neon API.",
        "اطلب إنشاء قاعدة بيانات جديدة للمشروع.",
        "استعلم عليها وادفعها للإنتاج عند الجاهزية."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"neon\": {\n      \"type\": \"local\",\n      \"command\": [\"npx\", \"-y\", \"@neondatabase/mcp-server-neon\"],\n      \"environment\": { \"NEON_API_KEY\": \"your_key\" },\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json"
      },
      link: "https://github.com/neondatabase/mcp-server-neon",
      author: "Neon (رسمي)",
      tags: ["neon", "postgres", "serverless", "database"]
    },
    {
      id: "mcp-elasticsearch",
      name: "Elasticsearch MCP",
      category: "mcp",
      tagline: "خادم Elastic الرسمي للبحث والاستعلام في Elasticsearch.",
      description:
        "خادم Elastic الرسمي للتعامل مع Elasticsearch: استكشاف الفهارس والاستعلام والبحث النصي والتحليلات. يمنح الوكيل قدرة البحث المتقدم في بياناتك المفهرسة.",
      benefits: [
        "خادم رسمي من Elastic.",
        "بحث نصي متقدم واستعلامات تحليلية.",
        "استكشاف فهارسك وفهم مخططاتها."
      ],
      usage: [
        "أضف الخادم مع بيانات الاتصال لخدمتك.",
        "اطلب استكشاف الفهارس أو بناء استعلام بحث.",
        "استخدمه في تحليلات السجلات والبحث النصي."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"elasticsearch\": {\n      \"type\": \"local\",\n      \"command\": [\"docker\", \"run\", \"-i\", \"--rm\", \"-e\", \"ES_URL\", \"-e\", \"ES_API_KEY\", \"docker.elastic.co/mcp/elasticsearch-mcp\"],\n      \"environment\": { \"ES_URL\": \"https://your-es\", \"ES_API_KEY\": \"your_key\" },\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json",
        steps: ["راجع مستودع الخادم لأحدث أمر تشغيل موثق."]
      },
      link: "https://github.com/elastic/mcp-server-elasticsearch",
      author: "Elastic (رسمي)",
      tags: ["elasticsearch", "search", "logs", "observability"]
    },
    {
      id: "mcp-qdrant",
      name: "Qdrant MCP",
      category: "mcp",
      tagline: "البحث المتجهي الرسمي في Qdrant للذاكرة والاسترجاع.",
      description:
        "خادم Qdrant الرسمي للبحث المتجهي: تخزين واسترجاع التضمينات (Embeddings) في قاعدة Qdrant. أساس ممتاز لبناء ذاكرة استرجاعية للوكيل أو أي ميزة بحث دلالي في تطبيقك.",
      benefits: [
        "بحث متجهي عالي الأداء من الجلسة.",
        "خادم رسمي من فريق Qdrant.",
        "مناسب لبناء ذاكرة RAG مخصصة."
      ],
      usage: [
        "أضف الخادم مع عنوان Qdrant وواجهة التضمينات.",
        "اطلب تخزين معرفة أو البحث فيها دلاليًا.",
        "اربطه بمشروع بحثك أو ذاكرة وكلائك."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"qdrant\": {\n      \"type\": \"local\",\n      \"command\": [\"npx\", \"-y\", \"mcp-server-qdrant\"],\n      \"environment\": { \"QDRANT_URL\": \"https://your-qdrant\", \"QDRANT_API_KEY\": \"your_key\" },\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json",
        steps: ["راجع المستودع لتفاصيل إعداد مزود التضمينات."]
      },
      link: "https://github.com/qdrant/mcp-server-qdrant",
      author: "Qdrant (رسمي)",
      tags: ["qdrant", "vector", "rag", "embeddings"]
    },
    {
      id: "mcp-weaviate",
      name: "Weaviate MCP",
      category: "mcp",
      tagline: "استخدام مجموعات Weaviate كقاعدة معرفة وذاكرة محادثة.",
      description:
        "خادم Weaviate الرسمي: استخدام مجموعاتك (Collections) في Weaviate كقاعدة معرفة والبحث فيها والاحتفاظ بذاكرة المحادثة. تكامل طبيعي لأي بنية استرجاع مبنية أصلًا على Weaviate.",
      benefits: [
        "خادم رسمي من فريق Weaviate.",
        "بحث دلالي وذاكرة محادثة جاهزة.",
        "يتكامل مع بنية Weaviate الموجودة لديك."
      ],
      usage: [
        "أضف الخادم مع عنوان خدمة Weaviate ومفتاحها.",
        "اطلب البحث في مجموعات معرفتك.",
        "استخدمه للاحتفاظ بسياق المحادثة عبر الجلسات."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"weaviate\": {\n      \"type\": \"local\",\n      \"command\": [\"uvx\", \"mcp-server-weaviate\"],\n      \"environment\": { \"WEAVIATE_URL\": \"https://your-weaviate\", \"WEAVIATE_API_KEY\": \"your_key\" },\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json",
        steps: ["راجع مستودع الخادم لأحدث أمر تشغيل موثق."]
      },
      link: "https://github.com/weaviate/mcp-server-weaviate",
      author: "Weaviate (رسمي)",
      tags: ["weaviate", "vector", "knowledge", "search"]
    },
    {
      id: "mcp-chroma",
      name: "Chroma MCP",
      category: "mcp",
      tagline: "وصول الوكيل إلى قواعد Chroma المحلية والسحابية.",
      description:
        "خادم للتعامل مع قواعد بيانات Chroma المتجهية المحلية أو السحابية: إنشاء المجموعات وإدارة التضمينات والبحث. خيار خفيف ومحلي شائع لتجارب RAG الصغيرة والمتوسطة.",
      benefits: [
        "يعمل محليًا بالكامل أو على Chroma Cloud.",
        "خفيف ومناسب للتجارب السريعة.",
        "أدوات إدارة وبحث متجهي متكاملة."
      ],
      usage: [
        "أضف الخادم مع بيانات Chroma لديك.",
        "اطلب إنشاء مجموعة وتخزين تضمينات فيها.",
        "ابحث دلاليًا في المعرفة المخزنة."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"chroma\": {\n      \"type\": \"local\",\n      \"command\": [\"uvx\", \"chroma-mcp\"],\n      \"environment\": { \"CHROMA_HOST\": \"http://localhost:8000\" },\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json",
        steps: ["راجع مستودع الخادم لأحدث أمر تشغيل موثق."]
      },
      link: "https://github.com/chroma-core/chroma-mcp",
      author: "chroma-core",
      tags: ["chroma", "vector", "rag", "local"]
    },
    {
      id: "mcp-milvus",
      name: "Milvus MCP",
      category: "mcp",
      tagline: "التعامل مع قواعد Milvus و Zilliz Cloud السحابية.",
      description:
        "خادZilliz الرسمي للتعامل مع قواعد بيانات Milvus و Zilliz Cloud: إنشاء المجموعات وإدراج المتجهات والبحث المتجهي المنظم. مناسب لمن بنى بنية استرجاع على Milvus.",
      benefits: [
        "خادم رسمي من منظومة Zilliz/Milvus.",
        "بحث متجهي منظم على نطاق واسع.",
        "يتكامل مع Milvus المحلي أو Zilliz Cloud."
      ],
      usage: [
        "أضف الخادم مع عنوان خدمتك ومفتاحها.",
        "اطلب إدارة المجموعات أو البحث فيها.",
        "استخدمه في ميزات الاسترجاع الدلالي."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"milvus\": {\n      \"type\": \"local\",\n      \"command\": [\"uvx\", \"mcp-server-milvus\"],\n      \"environment\": { \"MILVUS_URI\": \"http://localhost:19530\" },\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json",
        steps: ["راجع مستودع الخادم لأحدث أمر تشغيل موثق."]
      },
      link: "https://github.com/zilliztech/mcp-server-milvus",
      author: "zilliztech (رسمي)",
      tags: ["milvus", "zilliz", "vector", "search"]
    },
    {
      id: "mcp-neo4j",
      name: "Neo4j MCP",
      category: "mcp",
      tagline: "استعلامات Cypher ورسم معرفة معرفي على Neo4j.",
      description:
        "خادم مجتمع Neo4j: تنفيذ استعلامات Cypher، واستكشاف المخططات الرسمية، وبناء رسم معرفة للذاكرة، وإدارة قواعد Aura السحابية. ربط قوي بين الوكلاء وعالم الرسوم البيانية.",
      benefits: [
        "استعلامات Cypher كاملة من الجلسة.",
        "ذاكرة رسم معرفة متقدمة للوكلاء.",
        "إدارة قواعد Aura السحابية أيضًا."
      ],
      usage: [
        "أضف الخادم مع بيانات اتصال Neo4j.",
        "اطلب استكشاف المخطط أو كتابة استعلام Cypher.",
        "استخدمه لتحليل شبكات العلاقات في بياناتك."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"neo4j\": {\n      \"type\": \"local\",\n      \"command\": [\"uvx\", \"mcp-neo4j-cypher\"],\n      \"environment\": { \"NEO4J_URL\": \"bolt://localhost:7687\", \"NEO4J_USERNAME\": \"neo4j\", \"NEO4J_PASSWORD\": \"pass\" },\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json",
        steps: ["راجع مستودع الخادم لأحدث أمر تشغيل موثق."]
      },
      link: "https://github.com/neo4j-contrib/mcp-neo4j",
      author: "neo4j-contrib",
      tags: ["neo4j", "graph", "cypher", "knowledge"]
    },
    {
      id: "mcp-duckdb",
      name: "DuckDB MCP",
      category: "mcp",
      tagline: "تحليلات SQL خفيفة على ملفات البيانات المحلية عبر DuckDB.",
      description:
        "خادم للتعامل مع DuckDB: فحص المخطط وتنفيذ الاستعلامات على ملفات CSV و Parquet وقواعد البيانات المحلية بلا أي خادم. رائع لتحليل البيانات التشغيلية السريع دون بنية تحتية.",
      benefits: [
        "تحليلات فورية على ملفات CSV/Parquet.",
        "بلا خادم ولا إعداد؛ مكتبة مدمجة فقط.",
        "أداء تحليلي مذهل على الجهاز المحلي."
      ],
      usage: [
        "أضف الخادم مع مسار ملف قاعدة بياناتك.",
        "اطلب استكشاف الجداول أو تحليل بيانات ملف.",
        "احصل على نتائج تحليلية خلال ثوان."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"duckdb\": {\n      \"type\": \"local\",\n      \"command\": [\"uvx\", \"mcp-server-duckdb\", \"--db-path\", \"/path/to/data.db\"],\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json",
        steps: ["راجع مستودع الخادم لأحدث أمر تشغيل موثق."]
      },
      link: "https://github.com/ktanaka101/mcp-server-duckdb",
      author: "ktanaka101",
      tags: ["duckdb", "analytics", "csv", "parquet"]
    },
    {
      id: "mcp-mysql",
      name: "MySQL MCP",
      category: "mcp",
      tagline: "استعلام MySQL مع ضوابط وصول ومخطط واضح.",
      description:
        "خادم MySQL مع ضوابط وصول قابلة للتهيئة واستكشاف المخطط: يقرأ بنية قاعدتك وينفذ الاستعلامات ضمن حدود الأمان التي تحددها. حل مجتمعي عملي لأكثر قواعد البيانات انتشارًا في الويب.",
      benefits: [
        "ضوابط وصول تحمي بياناتك من استعلامات عشوائية.",
        "استكشاف مخطط تلقائي يساعد الوكيل على الفهم.",
        "مناسب لقواعد الإنتاج والتطوير معًا."
      ],
      usage: [
        "أضف الخادم مع بيانات الاتصال لقاعدة MySQL.",
        "حدد وضع الوصول المناسب (قراءة/كتابة).",
        "اطلب استكشاف الجداول أو كتابة استعلامات."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"mysql\": {\n      \"type\": \"local\",\n      \"command\": [\"npx\", \"-y\", \"@benborla29/mcp-server-mysql\"],\n      \"environment\": { \"MYSQL_HOST\": \"localhost\", \"MYSQL_USER\": \"user\", \"MYSQL_PASS\": \"pass\", \"MYSQL_DB\": \"dbname\" },\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json",
        steps: ["راجع مستودع الخادم لأحدث أمر تشغيل موثق."]
      },
      link: "https://github.com/benborla/mcp-server-mysql",
      author: "benborla29",
      tags: ["mysql", "database", "sql", "schema"]
    },
    {
      id: "mcp-alchemy",
      name: "MCP Alchemy",
      category: "mcp",
      tagline: "خادم واحد لكل قواعد SQL عبر SQLAlchemy.",
      description:
        "خادم ذكي يوفر الوصول عبر SQLAlchemy إلى عدة أنظمة SQL من خادم واحد: Postgres و MySQL و MariaDB و SQLite و Oracle و SQL Server وغيرها. الحل العملي لمن يتعامل مع قواعد متعددة الأنواع.",
      benefits: [
        "قاعدة واحدة لأكثر من سبعة أنظمة قواعد.",
        "استكشاف مخطط موحد عبر الأنواع.",
        "بلا أدوات منفصلة لكل نوع قاعدة."
      ],
      usage: [
        "أضف الخادم مع سلسلة اتصال SQLAlchemy لقاعدتك.",
        "اطلب استكشاف المخطط أو كتابة استعلام.",
        "بدّل بين قواعدك بتعديل سلسلة الاتصال."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"alchemy\": {\n      \"type\": \"local\",\n      \"command\": [\"uvx\", \"mcp-alchemy\"],\n      \"environment\": { \"DATABASE_URI\": \"postgresql://user:pass@localhost/db\" },\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json",
        steps: ["راجع مستودع الخادم لأحدث أمر تشغيل موثق."]
      },
      link: "https://github.com/runekaagaard/mcp-alchemy",
      author: "runekaagaard",
      tags: ["sqlalchemy", "sql", "multi-db", "database"]
    },
    {
      id: "mcp-genai-toolbox",
      name: "GenAI Toolbox (Google)",
      category: "mcp",
      tagline: "خادم Google الرسمي لأدوات قواعد البيانات الآمنة السريعة.",
      description:
        "خادم Google مفتوح المصدر (GenAI Toolbox) الذي يتيح بناء أدوات قواعد بيانات للوكلاء بسهولة وأمان وسرعة؛ مع مصادقة مدمجة وتوصيل مع قواعد متعددة. خيار مؤسسي موثوق من Google نفسها.",
      benefits: [
        "مشروع رسمي من Google.",
        "أدوات قاعدة بيانات آمنة جاهزة للإنتاج.",
        "مصادقة وضوابط مدمجة من الأساس."
      ],
      usage: [
        "نزّل Toolbox وعرّف أدوات قاعدتك في ملف YAML.",
        "شغّله وأضفه كخادم MCP في OpenCode.",
        "اطلب من الوكيل استخدام أدواتك المعرفة."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"toolbox\": {\n      \"type\": \"local\",\n      \"command\": [\"toolbox\", \"--tools-file\", \"tools.yaml\"],\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json",
        steps: ["حمّل الإصدار الثنائي أو صورة Docker من المستودع أولًا."]
      },
      link: "https://github.com/googleapis/genai-toolbox",
      author: "Google (رسمي)",
      tags: ["google", "toolbox", "database", "enterprise"]
    },
    {
      id: "mcp-bigquery",
      name: "BigQuery MCP",
      category: "mcp",
      tagline: "الوصول والاستعلام على Google BigQuery من الجلسة.",
      description:
        "خادم للتعامل مع Google BigQuery: الوصول إلى قواعد بياناتك التحليلية والاستعلام عليها وفحص مخططاتها. مفيد لفرق التحليلات التي تخزن بياناتها في بيئة Google Cloud.",
      benefits: [
        "استعلام BigQuery مباشرة من الوكيل.",
        "فحص مخططات مجموعات البيانات.",
        "مناسب لمحللي البيانات ومهندسيها."
      ],
      usage: [
        "أضف الخادم مع بيانات اعتماد GCP الخاصة بك.",
        "اطلب استكشاف مجموعات البيانات.",
        "اطلب بناء استعلامات تحليلية وتحسينها."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"bigquery\": {\n      \"type\": \"local\",\n      \"command\": [\"uvx\", \"mcp-bigquery-server\"],\n      \"environment\": { \"GOOGLE_APPLICATION_CREDENTIALS\": \"/path/to/key.json\" },\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json",
        steps: ["راجع مستودع الخادم لأحدث أمر تشغيل موثق."]
      },
      link: "https://github.com/ergut/mcp-bigquery-server",
      author: "ergut",
      tags: ["bigquery", "google", "analytics", "gcp"]
    },
    {
      id: "mcp-firebase",
      name: "Firebase MCP",
      category: "mcp",
      tagline: "إدارة Firebase Auth و Firestore و Storage من الجلسة.",
      description:
        "خادم للتعامل مع خدمات Firebase: إدارة مصادقة المستخدمين، وقراءة وكتابة Firestore، وملفات Storage. يجعل بناء تطبيقاتك فوق Firebase أسرع مع وكيل يرى ويتفاعل مع بنيتك الخلفية.",
      benefits: [
        "إدارة ثلاث خدمات Firebase من خادم واحد.",
        "مقارنة المخطط واستعلامات Firestore بسهولة.",
        "مناسب للنماذج الأولية السريعة جدًا."
      ],
      usage: [
        "أضف الخادم مع بيانات اعتماد خدمة Firebase.",
        "اطلب استكشاف مجموعات Firestore أو إدارة المستخدمين.",
        "دعه يبني ميزات كاملة فوق Firebase مباشرة."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"firebase\": {\n      \"type\": \"local\",\n      \"command\": [\"npx\", \"-y\", \"firebase-mcp\"],\n      \"environment\": { \"FIREBASE_SERVICE_ACCOUNT\": \"/path/to/key.json\" },\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json",
        steps: ["راجع مستودع الخادم لأحدث أمر تشغيل موثق."]
      },
      link: "https://github.com/gannonh/firebase-mcp",
      author: "gannonh",
      tags: ["firebase", "firestore", "auth", "google"]
    },
    {
      id: "mcp-appwrite",
      name: "Appwrite MCP",
      category: "mcp",
      tagline: "خادم Appwrite الرسمي: قواعد ومستخدمون ودوال وتخزين.",
      description:
        "خادم Appwrite الرسمي: إدارة قواعد البيانات والمستخدمين والدوال السحابية والتخزين والمراسلة. يجعل الوكيل شريكًا في بناء تطبيقاتك فوق منصة Appwrite مفتوحة المصدر.",
      benefits: [
        "خادم رسمي من Appwrite.",
        "تغطية كل خدمات المنظومة تقريبًا.",
        "بديل مفتوح المصدر للمنصات المغلقة."
      ],
      usage: [
        "أنشئ مفتاح API من لوحة Appwrite.",
        "أضف الخادم مع المفتاح ومعرف المشروع.",
        "اطلب إدارة القواعد أو المستخدمين أو الدوال."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"appwrite\": {\n      \"type\": \"local\",\n      \"command\": [\"npx\", \"-y\", \"@appwrite/mcp\"],\n      \"environment\": { \"APPWRITE_API_KEY\": \"your_key\", \"APPWRITE_PROJECT_ID\": \"your_project\" },\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json"
      },
      link: "https://github.com/appwrite/mcp",
      author: "Appwrite (رسمي)",
      tags: ["appwrite", "baas", "database", "open-source"]
    },
    {
      id: "mcp-postgres-maintenance",
      name: "Postgres MCP (Postgres.mcp)",
      category: "mcp",
      tagline: "طبيب Postgres: تحليل أداء وضبط وفحص صحة تلقائي.",
      description:
        "خادم متخصص في صحة Postgres التشغيلية: يحلل الأداء ويقترح فهرسة وضبطًا للمعاملات، ويفحص صحة القاعدة، ويشرح خطط التنفيذ. يتحول الوكيل معه إلى مسؤول قواعد بيانات (DBA) مساعد.",
      benefits: [
        "تحليل أداء واقتراحات ضبط فعلية.",
        "شرح خطط التنفيذ ومساعدتك في فهمها.",
        "فحوصات صحة دورية لقواعد الإنتاج."
      ],
      usage: [
        "أضف الخادم مع سلسلة اتصال Postgres.",
        "اطلب فحص صحة القاعدة أو تحليل استعلام بطيء.",
        "طبّق اقتراحات الفهرسة والضبط التي يقدمها."
      ],
      install: {
        code: "{\n  \"mcp\": {\n    \"postgres-doctor\": {\n      \"type\": \"local\",\n      \"command\": [\"uvx\", \"postgres-mcp\"],\n      \"environment\": { \"DATABASE_URL\": \"postgresql://user:pass@localhost/db\" },\n      \"enabled\": true\n    }\n  }\n}",
        codeType: "json",
        steps: ["راجع مستودع الخادم لأحدث أمر تشغيل موثق."]
      },
      link: "https://github.com/crystaldba/postgres-mcp",
      author: "crystaldba",
      tags: ["postgres", "performance", "dba", "tuning"]
    }
  );
})(window.OC_DATA = window.OC_DATA || []);
