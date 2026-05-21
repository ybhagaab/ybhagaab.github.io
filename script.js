// === Entrance animations ===
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.project, .approach-card, .personal-card, .phil-item').forEach(el => {
  el.classList.add('animate-in');
  observer.observe(el);
});

// === i18n ===
// Translations were crafted to read naturally in Simplified Chinese tech writing.
// Industry terms (SQL, MCP, Lambda, Redshift, Slack, etc.) are kept in English
// because that is how Chinese developers/PMs actually refer to them.
const translations = {
  en: {
    'page.title': 'AB Bhagat — Builder',

    'nav.work': 'Work',
    'nav.approach': 'Approach',
    'nav.personal': 'Side Projects',
    'nav.github': 'GitHub',
    'toggle.aria': 'Switch language',

    'hero.label': 'Product Leader · AI Builder',
    'hero.title': 'I find the friction.<br>Then I build the tool<br>that <em>removes</em> it.',
    'hero.sub': 'Seven AI products shipped in 12 months — from natural language analytics to voice-cloning dubbing pipelines. Each one started with a real problem I watched people struggle with, and ended with working software they use every day.',
    'hero.stat1': 'Products shipped',
    'hero.stat2': 'AI models used',
    'hero.stat3': 'Users enabled',

    'phil.01.title': 'See the problem clearly',
    'phil.01.body': 'Spend time with the people who feel the pain. Understand what they actually do, not what the dashboard says they do.',
    'phil.02.title': 'Build the smallest thing that works',
    'phil.02.body': 'Ship a working tool, not a deck. If the first version takes more than two weeks, the scope is wrong.',
    'phil.03.title': "Let usage tell you what's next",
    'phil.03.body': 'Watch how people actually use it. The second version should fix what the first version revealed.',

    'work.title': 'Work',
    'work.sub': 'AI tools built at Amazon for real teams with real problems.',

    'status.live': 'Live',
    'status.in_progress': 'In Progress',
    'status.published': 'Published',
    'status.in_development': 'In Development',
    'status.clinical_eval': 'Clinical Evaluation',

    'p1.title': 'Natural Language Analytics Agent',
    'p1.problem': "Marketing, content, and product teams needed data from a warehouse with 90+ column tables — but none of them knew SQL. They'd wait days for an analyst to run a query.",
    'p1.solution': 'Built a chat agent that understands the full data schema — tables, columns, metrics, query patterns. Teams describe what they need in plain English, and the agent writes optimized SQL, executes it against the data warehouse, and returns formatted results. It can email the analysis, save it, or download it — all from the chat.',
    'p1.out1': 'non-technical users enabled',
    'p1.out2num': 'Days → Seconds',
    'p1.out2': 'time to insight',

    'p2.title': 'Audience Simulation Engine',
    'p2.problem': 'Content acquisition teams buy shows based on gut feel and post-launch analysis. By the time you know a show underperformed with its target audience, the money is already spent.',
    'p2.solution': "Built a system that constructs data-backed synthetic personas from streaming behavioral data — merging viewing patterns, demographics, and consumer interest signals. K-Means clustering across 5 behavioral dimensions produces validated personas with content identity profiles and commercial value scores. The engine evaluates who a show is for before it's bought.",
    'p2.out1': 'behavioral dimensions clustered',
    'p2.out2num': 'Pre-launch',
    'p2.out2': 'audience-fit prediction',

    'p3.title': 'BotBoy — Personalized AI Productivity Assistant',
    'p3.problem': "Knowledge workers context-switch dozens of times a day across browser, Slack, code editors, and email. At the end of the week, they can't reconstruct what they actually worked on or where their time went. Generic productivity tools don't fit because everyone's work looks different.",
    'p3.solution': "Built a local AI assistant that personalizes everything to the individual user. It silently captures activity from Chrome (via CDP), desktop apps (AppleScript), clipboard, and Slack (Socket Mode), then classifies items into knowledge nodes using embeddings + LLM — tuned to each user's domain and vocabulary. The personalization goes all the way to the interface itself: the chat agent has full authority to modify its own dashboard UI, reading the frontend code, understanding context, and reshaping the layout around what each user actually cares about.",
    'p3.out1': 'capture sources personalized per user (browser, apps, clipboard, Slack)',
    'p3.out2num': 'Self-evolving',
    'p3.out2': 'UI shaped by the agent for each user',

    'p4.title': 'SQL Client MCP — Cloud Infrastructure',
    'p4.problem': "AI chat agents are great at conversation but can't access real business data. There was no secure, production-grade bridge between AI assistants and data warehouses.",
    'p4.solution': 'Built an online MCP (Model Context Protocol) server on AWS Lambda that implements the full Streamable HTTP spec — session management, tool discovery, and execution. AI agents send natural language, the server executes SQL against the data warehouse, and returns formatted results. Includes OAuth2 auth, SQL injection protection, schema context presets from S3, and X-Ray tracing.',

    'p5.title': 'SQL Client MCP — Developer Tool',
    'p5.problem': "Developers using AI coding assistants (Kiro, Claude Desktop) couldn't connect them to their team's databases. Every query required manual copy-paste between the AI and a SQL client.",
    'p5.solution': "Built a local MCP server that runs on your machine and connects AI assistants directly to PostgreSQL and Redshift. Supports 3 auth methods (direct, IAM, Secrets Manager), SSH tunnels, and team schema presets — markdown files that teach the AI your domain's tables, filters, and query patterns before it writes SQL.",

    'p6.title': 'DubGround — AI Video Dubbing',
    'p6.problem': 'Dubbing a video into another language requires expensive voice actors and manual audio engineering per language. A 10-minute video can take days and thousands of dollars to dub.',
    'p6.solution': "Built an end-to-end pipeline: upload a video → detect speakers (pyannote) → transcribe (Omnilingual 7B) → contextual translation (Qwen 3.5 4B with overlapping-window batching) → clone each speaker's voice (Qwen3-TTS) → generate dubbed audio. Each speaker's vocal identity is preserved across languages. Alternative SeamlessM4T speech-to-speech path skips the pipeline entirely. TTS uses lazy-loaded models with LRU eviction on a single T4 GPU.",
    'p6.out1': 'AI models in the pipeline',
    'p6.out2num': 'Minutes',
    'p6.out2': 'not days, per video',

    'link.github': 'View on GitHub →',
    'link.gp': 'Google Play →',
    'link.gh': 'GitHub →',
    'link.live_demo': 'Try the live agent →',

    'approach.title': 'Reinventing Product Management',
    'approach.sub': 'What if a PM could go from idea to working demo in hours, not sprints?',
    'approach.01.title': 'Requirements from Code + Data',
    'approach.01.body': 'Instead of writing requirements from scratch, the AI analyzes the existing codebase and real usage data to generate structured requirement documents — with acceptance criteria, edge cases, and technical constraints already filled in.',
    'approach.02.title': 'Automated Design & Task Breakdown',
    'approach.02.body': 'Requirements flow into design documents and implementation task lists. Each task is scoped, ordered by dependency, and ready for execution — no sprint planning meeting needed.',
    'approach.03.title': 'Working Demo from Spec',
    'approach.03.body': 'The AI executes each task against the actual codebase — writing production code, not prototypes. The PM reviews each step, and at the end has a working feature branch ready for engineering review.',
    'approach.04.title': 'Data Analysis on Demand',
    'approach.04.body': "Need to validate an assumption? The analytics agent pulls real data mid-workflow. Need a benchmark for the PRD? It queries the warehouse and fills in the numbers. Data isn't a separate step — it's embedded in the process.",
    'approach.proof': 'Applied this workflow to ship <strong>9 feature specs</strong> for a production Android app — from account recovery flows to subscription metrics. Each spec went from requirement document to working code with tests.',

    'personal.title': 'Side Projects',
    'personal.sub': 'Things I build because I want them to exist.',
    'personal.cdss.title': 'Diabetes CDSS Agent',
    'personal.cdss.lede': 'A clinical decision support agent for diabetes care, currently being evaluated by physicians at government medical colleges and hospitals in India — with a formal medical study underway.',
    'personal.cdss.body': 'A conversational CDSS (Clinical Decision Support System) that helps clinicians reason through diabetes cases — diagnosis pathways, medication decisions, and lifestyle guidance — grounded in established guidelines. Designed for the Indian public-health context: limited-time consultations, mixed literacy among patients, and the realities of generic-drug availability. Doctors are now using it in real clinic flows as part of a pre-study evaluation phase.',
    'personal.neew.body': 'A privacy-first Android TV browser built on GeckoView and published on Google Play. No tracking, no telemetry, built-in uBlock Origin, smart User-Agent for PiP, and a full Leanback experience with DPAD cursor navigation. 43 releases shipped.',
    'personal.dsa.title': 'Domain-Specific AI Agents',
    'personal.dsa.body': 'Built additional conversational agents for specialized business domains. Explored different retrieval strategies — BM25 keyword search in one, RAG-based vector retrieval in another — and implemented a 3-layer memory system (working, episodic, semantic) to keep responses accurate while keeping token usage tight.',

    'footer.tagline': 'Product Leader · AI Builder',
    'footer.gh_work': 'GitHub (work)',
    'footer.gh_personal': 'GitHub (personal)',
    'footer.note': 'Built with Claude & Kiro',
  },

  zh: {
    'page.title': 'AB Bhagat — 构建者',

    'nav.work': '作品',
    'nav.approach': '方法',
    'nav.personal': '业余项目',
    'nav.github': 'GitHub',
    'toggle.aria': '切换语言',

    'hero.label': '产品负责人 · AI 构建者',
    'hero.title': '我先找到摩擦点，<br>再亲手做出<br><em>消除</em>它的工具。',
    'hero.sub': '12 个月内交付了 7 款 AI 产品 —— 从自然语言数据分析，到能克隆人声的视频配音流水线。每一款都源于我亲眼看到的真实痛点，最终都变成了用户每天都在用的软件。',
    'hero.stat1': '已交付产品',
    'hero.stat2': '使用的 AI 模型',
    'hero.stat3': '受益用户',

    'phil.01.title': '把问题看清楚',
    'phil.01.body': '和真正承受这份痛苦的人待在一起。看清他们实际在做什么，而不是仪表盘上写着他们在做什么。',
    'phil.02.title': '只造能跑通的最小那一版',
    'phil.02.body': '交付能用的工具，而不是一份 PPT。如果第一版要花两周以上，说明范围定错了。',
    'phil.03.title': '让用法告诉你下一步',
    'phil.03.body': '观察人们真实的使用方式。第二版应该修复第一版暴露出来的问题。',

    'work.title': '作品',
    'work.sub': '在 Amazon 为真实团队、真实问题打造的 AI 工具。',

    'status.live': '已上线',
    'status.in_progress': '进行中',
    'status.published': '已发布',
    'status.in_development': '开发中',
    'status.clinical_eval': '临床评估中',

    'p1.title': '自然语言数据分析 Agent',
    'p1.problem': '市场、内容、产品团队都要从一个表里有 90+ 列的数据仓库取数 —— 但没人会写 SQL。他们往往要等数据分析师好几天才能跑出一条查询。',
    'p1.solution': '做了一个理解完整数据 schema 的对话式 Agent —— 表、列、指标、查询模式它都清楚。团队用大白话说出需求，Agent 写出优化过的 SQL，到数仓里执行，再把结果格式化返回。分析结果可以直接邮件发出、保存、或下载，全部在对话里完成。',
    'p1.out1': '让非技术用户也能用',
    'p1.out2num': '从几天到几秒',
    'p1.out2': '拿到洞察的速度',

    'p2.title': '受众模拟引擎',
    'p2.problem': '内容采购团队基本靠直觉买剧，再做事后复盘。等你发现一部剧没打中目标人群时,钱已经花出去了。',
    'p2.solution': '做了一套系统,从流媒体行为数据里构建有数据支撑的合成人群画像 —— 把观看行为、人口属性、消费兴趣信号拼到一起。在 5 个行为维度上做 K-Means 聚类,得到带有内容偏好画像和商业价值评分的可验证人群。引擎能在买剧之前先评估这部剧是给谁看的。',
    'p2.out1': '聚类的行为维度',
    'p2.out2num': '上线前',
    'p2.out2': '受众契合度预测',

    'p3.title': 'BotBoy — 个性化 AI 生产力助手',
    'p3.problem': '知识工作者一天要在浏览器、Slack、代码编辑器、邮件之间来回切换几十次。到了周末根本说不清楚自己究竟干了什么、时间花到哪儿去了。通用生产力工具又不好用,因为每个人的工作方式都不一样。',
    'p3.solution': '做了一套本地 AI 助手,把所有东西都按个人习惯做个性化。后台静默采集来自 Chrome(走 CDP)、桌面应用(AppleScript)、剪贴板、Slack(Socket Mode)的活动,再用 embedding + LLM 把条目归类成知识节点 —— 分类逻辑会随每个用户的领域和用语自适应。个性化甚至延伸到界面本身:对话 Agent 有权限改写自己的仪表盘 UI,它会读前端代码、理解上下文,然后围绕每个用户真正在乎的东西重新组织布局。',
    'p3.out1': '为每位用户个性化的采集来源(浏览器、应用、剪贴板、Slack)',
    'p3.out2num': '自我演化',
    'p3.out2': '由 Agent 为每位用户重塑的 UI',

    'p4.title': 'SQL Client MCP — 云端基础设施',
    'p4.problem': 'AI 对话 Agent 很会聊天,但拿不到真实业务数据。AI 助手和数据仓库之间一直缺一座安全、可上生产的桥。',
    'p4.solution': '在 AWS Lambda 上做了一个在线 MCP(Model Context Protocol)服务,完整实现了 Streamable HTTP 规范 —— 包含会话管理、工具发现、工具执行。AI Agent 发自然语言,服务在数据仓库里执行 SQL,把格式化结果返回。包含 OAuth2 鉴权、SQL 注入防护、从 S3 加载的 schema 上下文预设、以及 X-Ray 链路追踪。',

    'p5.title': 'SQL Client MCP — 开发者工具',
    'p5.problem': '使用 AI 编程助手(Kiro、Claude Desktop)的开发者,没办法把它们直接接到团队的数据库上。每次查数都得在 AI 和 SQL 客户端之间手动复制粘贴。',
    'p5.solution': '做了一个跑在本地机器上的 MCP 服务,把 AI 助手直接接到 PostgreSQL 和 Redshift。支持 3 种鉴权方式(直连、IAM、Secrets Manager)、SSH 隧道,以及团队 schema 预设 —— 用 markdown 文件告诉 AI 你这个领域有哪些表、有哪些必加的过滤条件、有哪些惯用的查询模式,然后它再写 SQL。',

    'p6.title': 'DubGround — AI 视频配音',
    'p6.problem': '把一段视频翻配成另一种语言,过去意味着要请昂贵的配音演员,每种语言还要人工调音。一段 10 分钟的视频往往要花几天时间和几千美元才能配完。',
    'p6.solution': '做了一条端到端流水线:上传视频 → 说话人分离(pyannote)→ 转写(Omnilingual 7B)→ 带上下文的翻译(Qwen 3.5 4B,使用滑动窗口批处理)→ 克隆每位说话人的声音(Qwen3-TTS)→ 生成配音音频。换语言后每位说话人的声纹身份依然保持一致。另有一条 SeamlessM4T 的语音到语音通路,能直接跳过整条流水线。TTS 在单卡 T4 GPU 上用懒加载 + LRU 淘汰来管理模型。',
    'p6.out1': '流水线中的 AI 模型数量',
    'p6.out2num': '几分钟',
    'p6.out2': '一条视频不再以天计',

    'link.github': '在 GitHub 查看 →',
    'link.gp': 'Google Play →',
    'link.gh': 'GitHub →',
    'link.live_demo': '体验在线 Agent →',

    'approach.title': '重新定义产品经理',
    'approach.sub': '如果一位 PM 能在几小时之内,把一个想法变成可运行的 demo,而不是排进下一个迭代,会怎么样?',
    'approach.01.title': '从代码 + 数据反推需求',
    'approach.01.body': '不再从零开始写需求文档。AI 直接读现有代码库和真实使用数据,生成结构化的需求文档 —— 验收标准、边界场景、技术约束都已经填好。',
    'approach.02.title': '自动化的设计与任务拆解',
    'approach.02.body': '需求顺势流转成设计文档和实现任务清单。每个任务都已划好范围、按依赖关系排好序,可以直接开工 —— 不再需要专门开一场迭代规划会。',
    'approach.03.title': '从规格直达可运行 Demo',
    'approach.03.body': 'AI 在真实代码库上逐项执行任务 —— 写的是上线代码,而不是原型。PM 逐步审查每一步,流程结束时,已经有一个可供工程评审的 feature 分支。',
    'approach.04.title': '随取随用的数据分析',
    'approach.04.body': '想验证一个假设?分析 Agent 在工作流中途就把真实数据拉过来。要为 PRD 找一个基准?它会去数仓里查、把数字填上。数据不再是另一个独立环节 —— 它就嵌在流程里。',
    'approach.proof': '用这套工作流为一款已上线的 Android App 交付了 <strong>9 份功能规格</strong> —— 从账号恢复流程到订阅指标。每份规格都从需求文档一路走到了带测试的可运行代码。',

    'personal.title': '业余项目',
    'personal.sub': '只是因为我希望它存在,所以就把它做出来了。',
    'personal.cdss.title': '糖尿病 CDSS 临床决策辅助 Agent',
    'personal.cdss.lede': '一款面向糖尿病诊疗的临床决策辅助(CDSS)Agent,目前正由印度政府医学院与公立医院的临床医生进行评估,并已在筹备一项正式的医学研究。',
    'personal.cdss.body': '一套对话式的临床决策辅助系统(CDSS),帮助临床医生梳理糖尿病病例 —— 涵盖诊断路径、用药选择和生活方式指导,推理过程基于权威诊疗指南。专门为印度公共卫生场景而设计:门诊时间紧张、患者文化水平差异较大、还要兼顾基层仿制药的可获得性。目前已有医生在真实门诊流程中使用,作为正式研究启动前的评估阶段。',
    'personal.neew.body': '一款基于 GeckoView、隐私优先的 Android TV 浏览器,已发布到 Google Play。无追踪、无遥测,内置 uBlock Origin,为 PiP 场景做了智能 User-Agent 处理,完整的 Leanback 体验加上 DPAD 光标导航。已发布 43 个版本。',
    'personal.dsa.title': '垂直领域 AI Agent',
    'personal.dsa.body': '为不同业务领域做了若干对话式 Agent。期间尝试了不同的检索策略 —— 一种走 BM25 关键词检索,另一种走基于 RAG 的向量检索;还实现了一套三层记忆体系(工作记忆、情景记忆、语义记忆),在尽量少的 token 消耗下保证回答的准确度。',

    'footer.tagline': '产品负责人 · AI 构建者',
    'footer.gh_work': 'GitHub(工作)',
    'footer.gh_personal': 'GitHub(个人)',
    'footer.note': '由 Claude 与 Kiro 共同构建',
  },
};

const STORAGE_KEY = 'portfolio.lang';

function normalizeLang(value) {
  if (!value) return null;
  const v = String(value).toLowerCase();
  if (v === 'zh' || v.startsWith('zh-') || v === 'cn' || v === 'cmn') return 'zh';
  if (v === 'en' || v.startsWith('en-')) return 'en';
  return null;
}

function getInitialLang() {
  // 1. URL takes priority — supports ?lang=zh, ?lang=en, and #zh / #en
  try {
    const params = new URLSearchParams(window.location.search);
    const fromQuery = normalizeLang(params.get('lang'));
    if (fromQuery) return fromQuery;
    const fromHash = normalizeLang(window.location.hash.replace(/^#/, ''));
    if (fromHash) return fromHash;
  } catch (_) { /* URL APIs may be unavailable */ }

  // 2. Saved preference
  try {
    const saved = normalizeLang(localStorage.getItem(STORAGE_KEY));
    if (saved) return saved;
  } catch (_) { /* localStorage may be unavailable */ }

  // 3. Browser locale
  return normalizeLang(navigator.language) || 'en';
}

function applyLang(lang) {
  const dict = translations[lang] || translations.en;

  // Plain text nodes
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) el.textContent = dict[key];
  });

  // HTML-allowed strings (titles with <br>, <em>, <strong>)
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.getAttribute('data-i18n-html');
    if (dict[key] !== undefined) el.innerHTML = dict[key];
  });

  // Aria labels
  document.querySelectorAll('[data-i18n-aria]').forEach(el => {
    const key = el.getAttribute('data-i18n-aria');
    if (dict[key] !== undefined) el.setAttribute('aria-label', dict[key]);
  });

  // <title>
  if (dict['page.title']) document.title = dict['page.title'];

  // <html lang>
  document.documentElement.setAttribute('lang', lang === 'zh' ? 'zh-CN' : 'en');

  // Body class so CSS can apply CJK font stack only when needed
  document.body.classList.toggle('lang-zh', lang === 'zh');
  document.body.classList.toggle('lang-en', lang !== 'zh');

  // Toggle visual state
  document.querySelectorAll('.lang-opt').forEach(opt => {
    opt.classList.toggle('active', opt.dataset.lang === lang);
  });

  try { localStorage.setItem(STORAGE_KEY, lang); } catch (_) { /* ignore */ }
}

function initLang() {
  const toggle = document.getElementById('lang-toggle');
  if (!toggle) return;

  applyLang(getInitialLang());

  toggle.addEventListener('click', () => {
    const next = document.body.classList.contains('lang-zh') ? 'en' : 'zh';
    applyLang(next);
    // If the URL has ?lang=, drop it so the user's click is the new source of truth
    try {
      const url = new URL(window.location.href);
      if (url.searchParams.has('lang')) {
        url.searchParams.delete('lang');
        window.history.replaceState({}, '', url.toString());
      }
    } catch (_) { /* ignore */ }
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initLang);
} else {
  initLang();
}
