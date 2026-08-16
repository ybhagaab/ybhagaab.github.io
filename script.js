document.documentElement.classList.add('js-enabled');

const translations = {
  zh: {
    'page.title': 'AB Bhagat — AI Agent 系统与应用型生成式 AI',
    'page.description': 'AB Bhagat 在 Amazon AMXP 构建企业级 AI Agent、上下文系统与应用型生成式 AI 产品，并发表可靠 Agent 架构研究。',

    'a11y.skip': '跳到主要内容',
    'a11y.nav': '主导航',
    'toggle.aria': '切换语言',
    'nav.projects': '项目',
    'nav.research': '研究',
    'nav.about': '关于',

    'hero.eyebrow': '产品负责人 · 企业级 AI 系统 · Amazon AMXP',
    'hero.title': '我构建的<br>AI Agent，既<em>懂业务</em>，<br>也能把工作做完。',
    'hero.lede': '我设计并交付企业级 Agent、上下文基础设施与应用型生成式 AI 系统，再用研究验证这些系统背后的方法。',
    'hero.cta.projects': '查看系统 <span aria-hidden="true">↘</span>',
    'hero.cta.paper': '阅读已发表论文 <span aria-hidden="true">↗</span>',
    'hero.practice.aria': '专业方向',
    'hero.practice.1.title': 'Agent 架构',
    'hero.practice.1.body': '从角色与边界，到可验证的执行',
    'hero.practice.2.title': '上下文工程',
    'hero.practice.2.body': '把业务知识封装成可可靠复用的系统',
    'hero.practice.3.title': '应用研究',
    'hero.practice.3.body': '表征、检索与可量化证据',

    'map.aria': '可靠 AI Agent 的四大支柱',
    'map.core': '可靠地<br>完成工作',
    'map.identity': '身份',
    'map.knowledge': '知识',
    'map.capabilities': '能力',
    'map.execution': '执行',
    'map.caption': '先定义架构，再选择实现。',
    'signal.aria': '重点方向',

    'projects.kicker': '精选系统',
    'projects.title': 'Agent 不应只会回答。<br><em>它应该理解工作。</em>',
    'projects.lede': '四套应用型生成式 AI 系统，覆盖企业分析、内容决策、内容发现与多语言媒体。',

    'fatafat.status': '早期体验 · QuickSuite',
    'fatafat.domain': '企业分析 Agent · Amazon AMXP',
    'fatafat.lede': '一套具备领域知识的 QuickSuite Agent，把自然语言业务问题转化为受治理的 Redshift 分析。',
    'fatafat.body': '它不只是生成 SQL。每次规划分析前，Agent 都会加载带版本的预设，获取产品模型、schema、必加过滤条件、指标定义与经过验证的查询模式。它能完成多步骤分析，并在人工审核后将结果输出到邮件、下载文件或 QuickSuite Spaces。',
    'fatafat.flow.aria': '提问、加载上下文、规划、查询、解释',
    'fatafat.flow.1': '提问',
    'fatafat.flow.2': '加载上下文',
    'fatafat.flow.3': '规划',
    'fatafat.flow.4': '查询',
    'fatafat.flow.5': '解释',
    'fatafat.cta': '查看早期体验介绍 <span aria-hidden="true">↗</span>',

    'screening.status': '提案系统 · 2026',
    'screening.domain': '制作前决策智能',
    'screening.lede': '在绿灯决策前，让故事梗概、剧本或预告片接受基于真实行为的受众画像“试映”。',
    'screening.body': '系统围绕五类由真实观看行为形成的受众画像设计，并以约 400 部已上线节目作为校准记录。LLM 编排故事理解、受众反应预测、片库契合度与可解释的分集结论，而最终决策仍由内容团队做出。',
    'screening.flow.aria': '故事、故事信号、受众小组、试映报告',
    'screening.flow.1': '故事',
    'screening.flow.2': '故事信号',
    'screening.flow.3': '受众小组',
    'screening.flow.4': '报告',
    'screening.cta': '阅读概念说明 <span aria-hidden="true">↗</span>',

    'mood.status': '可运行原型 · 研究中',
    'mood.domain': 'LLM 原生内容发现',
    'mood.lede': '一套按“看起来是什么感受”来检索内容的框架，而不只依赖类型、演员或情节。',
    'mood.body': '我设计了包含十个维度、约 40 个结构化字段与显著性机制的叙事分类体系，并构建混合检索栈：融合池化稠密检索与逐 token 后期交互，再由 LLM 重排。',
    'mood.metric': '初步 12 查询基准中的 recall@350',
    'mood.metric.note': '+9.2 个百分点 / 相对提升 12.4%。属于早期方向性结果。',
    'mood.cta': '体验 Mood Match <span aria-hidden="true">↗</span>',

    'dub.status': '在线原型 · 持续开发',
    'dub.domain': '多模态视频本地化',
    'dub.lede': '一套端到端视频配音平台，目标是在跨语言配音中保留说话人的身份特征。',
    'dub.body': '主流程组合说话人分离、可选 ASR、上下文感知的 LLM 翻译、参考片段提取与说话人感知的声音克隆。另一条语音到语音流程支持模型对比；GPU 服务通过懒加载与 LRU 淘汰适配受限算力。',
    'dub.flow.aria': '视频、说话人分离、语音识别、上下文翻译、声音克隆',
    'dub.flow.1': '视频',
    'dub.flow.2': '说话人分离',
    'dub.flow.4': '翻译',
    'dub.flow.5': '声音克隆',
    'dub.cta': '打开在线原型 <span aria-hidden="true">↗</span>',

    'context.kicker': '上下文层',
    'context.title': '模型只有<em>金鱼般的记忆。</em><br>预设让它真正懂业务。',
    'context.lede': '再强的模型也不会天然了解你的 schema、指标定义、操作规则与多年积累的查询经验。我把 Context Presets 构建成带版本、按需加载的知识模块，让 Agent 在行动前获得这些信息。',
    'context.principle.label': '设计原则',
    'context.principle.body': '将业务知识放在提示词之外，使其能跨模型复用，并且只加载当前任务需要的部分。',
    'context.diagram.aria': '上下文预设加载流程',
    'context.diagram.preset': '带版本的操作知识',
    'context.diagram.item1': '产品语义',
    'context.diagram.item2': 'Schema + 指标',
    'context.diagram.item3': '护栏 + 方法论',
    'context.diagram.agent': '为当前任务完成知识接地',

    'online.status': '已部署 · 仅 QuickSuite',
    'online.lede': 'Fatafat Analytics Agent 背后的共享上下文与数据层。',
    'online.body': '一套运行于 AWS Lambda 与 API Gateway 的 Streamable HTTP MCP 服务。QuickSuite 通过它获得 Federate 鉴权的只读 Redshift 工具，以及存储在 S3 中的预设；这些预设编码了 Fatafat 的 schema、业务规则、必加过滤条件和分析方法。Lambda 是运行基础设施，QuickSuite 才是产品入口。',

    'local.status': '已发布 · Amazon 内部包',
    'local.lede': '把同一套“记忆”模式封装成可供本地 AI 助手复用的框架。',
    'local.body': '它将 Agent 连接到 PostgreSQL 与 Redshift，支持直连、IAM、Secrets Manager 鉴权，以及按需加载的 Markdown 或 JSON 预设。已通过 NpmPrettyMuch 在 Amazon 内部发布，并收录于 Amazon MCP Registry；GitHub 上也提供公开参考源码。',
    'local.cta.github': '公开 GitHub <span aria-hidden="true">↗</span>',
    'local.cta.registry': 'Amazon MCP Registry <span class="internal-label">内部</span> <span aria-hidden="true">↗</span>',
    'local.internal': '内部',

    'research.kicker': '研究',
    'research.title': '构建系统。<br><em>追问它为何有效。</em>',
    'research.lede': '我用研究把实现模式提炼成可复用原则，也用评估把有趣的演示与站得住脚的结果区分开来。',

    'paper.status': '已发表于 SSRN',
    'paper.overline': '技术论文 · Agent 架构',
    'paper.subtitle': '构建可靠 AI Agent 的架构框架与设计原则',
    'paper.body': '该框架将 Agent 为可靠完成用户任务所必需的要素，与实现时采用的模型、协议、SDK、检索方法和记忆设计分离。论文提出四大支柱、七项设计原则与以任务为起点的设计方法。',
    'paper.cta': '在 SSRN 阅读论文 <span aria-hidden="true">↗</span>',
    'paper.pillars.aria': 'Practical AI Agent Framework 的四大支柱',
    'pillar.identity': '身份',
    'pillar.identity.body': '角色、职责、边界',
    'pillar.knowledge': '知识',
    'pillar.knowledge.body': '操作知识、检索知识、运行时上下文',
    'pillar.capabilities': '能力',
    'pillar.capabilities.body': '观察并改变外部环境',
    'pillar.execution': '执行',
    'pillar.execution.body': '规划、行动、验证、恢复',

    'moodresearch.status': '论文撰写中',
    'moodresearch.title': '一种表征能否捕捉一部内容“看起来是什么感受”？',
    'moodresearch.body': '这项研究探索叙事画像能否成为类型与简介之外的表征、显著性与覆盖约束的作用，以及信息在池化检索与逐 token 检索中如何保留。现有结果令人鼓舞；独立人工验证仍是决定性的下一步实验。',
    'evidence.profiles': '叙事画像 AUC',
    'evidence.metadata': '类型 + 简介 AUC',
    'evidence.recall': '融合检索 recall@350',
    'evidence.note': '早期内部基准采用由 schema 推导的标签；召回结果基于 12 个查询。仅代表方向性证据，不是终端用户推荐效果声明。',

    'practice.status': '研究方法',
    'practice.title': '先看证据，再写形容词。',
    'practice.1': '明确基准究竟测量什么。',
    'practice.2': '分别测试表征、检索与评审模型。',
    'practice.3': '让限制条件与标题结果同时出现。',
    'practice.4': '让每次上线结果回流到校准体系。',

    'explore.kicker': '更多作品',
    'explore.title': '其他领域的 Agent，以及 Agent 之外的产品。',
    'botboy.body': '一套本地优先的个人 Agent，连接由用户授权的活动来源，将信息组织成具备领域语义的知识，并围绕用户的工作上下文调整仪表盘。',
    'link.github': '在 GitHub 查看 <span aria-hidden="true">↗</span>',
    'cdss.body': '一套基于诊疗指南的糖尿病对话式决策支持原型，围绕印度公共医疗问诊的现实约束设计，目前正接受临床医生评估。',
    'cdss.cta': '打开原型 <span aria-hidden="true">↗</span>',
    'neew.body': '一款基于 GeckoView、隐私优先的 Android TV 浏览器，支持 DPAD 导航、内容拦截与画中画，不含追踪或遥测。',

    'about.kicker': '关于',
    'about.title': '一位真正<em>动手构建</em>的<br>产品负责人。',
    'about.lede': '我在 Amazon AMXP 组织内工作于产品、数据、工程与 AI 的交叉点。',
    'about.body1': '我的工作从用户任务出发，通常会深入技术栈：检查 schema、设计上下文契约、搭建 Agent 工作流原型、编排模型流水线，并构建用来验证想法是否成立的评估体系。',
    'about.body2': '贯穿这些项目的主题是可靠的应用型 AI：系统理解自己的领域，能够调用真实能力，解释推理过程，并且始终对最终决策者负责。',
    'about.quote': '模型只是组件。真正的产品，是围绕它构建的整个系统。',

    'footer.line': '企业级 AI Agent · 上下文系统 · 应用型生成式 AI 研究',
    'footer.links.aria': '个人资料链接',
    'footer.personal': '个人作品',
    'footer.amazon': 'ybhagaab @ Amazon',
    'footer.coda': '定义任务。构建系统。衡量结果。'
  }
};

const STORAGE_KEY = 'portfolio.lang';

function normalizeLang(value) {
  if (!value) return null;
  const normalized = String(value).toLowerCase();
  if (normalized === 'zh' || normalized.startsWith('zh-') || normalized === 'cn' || normalized === 'cmn') return 'zh';
  if (normalized === 'en' || normalized.startsWith('en-')) return 'en';
  return null;
}

const INLINE_HTML_KEYS = new Set([
  'hero.cta.projects',
  'hero.cta.paper',
  'fatafat.cta',
  'screening.cta',
  'mood.cta',
  'dub.cta',
  'local.cta.github',
  'local.cta.registry',
  'paper.cta',
  'link.github',
  'cdss.cta'
]);

function captureBaseContent() {
  const base = {
    'page.title': document.title,
    'page.description': document.querySelector('meta[name="description"]')?.content || ''
  };

  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const key = element.dataset.i18n;
    base[key] = INLINE_HTML_KEYS.has(key) ? element.innerHTML : element.textContent;
  });
  document.querySelectorAll('[data-i18n-html]').forEach((element) => {
    base[element.dataset.i18nHtml] = element.innerHTML;
  });
  document.querySelectorAll('[data-i18n-aria]').forEach((element) => {
    base[element.dataset.i18nAria] = element.getAttribute('aria-label') || '';
  });

  return base;
}

function getInitialLang() {
  try {
    const url = new URL(window.location.href);
    const fromQuery = normalizeLang(url.searchParams.get('lang'));
    if (fromQuery) return fromQuery;

    const fromHash = normalizeLang(url.hash.replace(/^#/, ''));
    if (fromHash) return fromHash;
  } catch (_) {
    // Continue to stored/browser preferences.
  }

  try {
    const saved = normalizeLang(localStorage.getItem(STORAGE_KEY));
    if (saved) return saved;
  } catch (_) {
    // Storage can be unavailable in privacy modes.
  }

  return normalizeLang(navigator.language) || 'en';
}

function updatePageMetadata(title, description) {
  document.title = title;

  const selectors = [
    'meta[name="description"]',
    'meta[property="og:description"]',
    'meta[name="twitter:description"]'
  ];
  selectors.forEach((selector) => {
    const element = document.querySelector(selector);
    if (element) element.setAttribute('content', description);
  });

  ['meta[property="og:title"]', 'meta[name="twitter:title"]'].forEach((selector) => {
    const element = document.querySelector(selector);
    if (element) element.setAttribute('content', title);
  });
}

function applyLang(lang, baseContent) {
  const selected = translations[lang] || {};
  const valueFor = (key) => selected[key] ?? baseContent[key];

  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const key = element.dataset.i18n;
    const value = valueFor(key);
    if (value === undefined) return;
    if (INLINE_HTML_KEYS.has(key)) {
      element.innerHTML = value;
    } else {
      element.textContent = value;
    }
  });

  document.querySelectorAll('[data-i18n-html]').forEach((element) => {
    const value = valueFor(element.dataset.i18nHtml);
    if (value !== undefined) element.innerHTML = value;
  });

  document.querySelectorAll('[data-i18n-aria]').forEach((element) => {
    const value = valueFor(element.dataset.i18nAria);
    if (value !== undefined) element.setAttribute('aria-label', value);
  });

  updatePageMetadata(valueFor('page.title'), valueFor('page.description'));
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  document.body.classList.toggle('lang-zh', lang === 'zh');
  document.body.classList.toggle('lang-en', lang !== 'zh');

  document.querySelectorAll('.lang-opt').forEach((option) => {
    option.classList.toggle('active', option.dataset.lang === lang);
  });

  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch (_) {
    // The language still applies for this page view.
  }
}

function initLanguage(baseContent) {
  const toggle = document.getElementById('lang-toggle');
  if (!toggle) return;

  applyLang(getInitialLang(), baseContent);

  toggle.addEventListener('click', () => {
    const next = document.body.classList.contains('lang-zh') ? 'en' : 'zh';
    applyLang(next, baseContent);

    try {
      const url = new URL(window.location.href);
      if (url.searchParams.has('lang')) {
        url.searchParams.delete('lang');
        window.history.replaceState({}, '', url.toString());
      }
    } catch (_) {
      // URL cleanup is nonessential.
    }
  });
}

function initRevealAnimations() {
  const targets = document.querySelectorAll('.reveal');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reducedMotion || !('IntersectionObserver' in window)) {
    targets.forEach((target) => target.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, {
    threshold: 0.08,
    rootMargin: '0px 0px -45px 0px'
  });

  targets.forEach((target) => observer.observe(target));
}

function initNavigation() {
  const header = document.getElementById('site-header');
  const links = [...document.querySelectorAll('[data-nav-target]')];
  const sections = [...document.querySelectorAll('[data-nav-section]')];
  if (!header || !links.length || !sections.length) return;

  let scheduled = false;

  function update() {
    const scrollY = window.scrollY;
    header.classList.toggle('is-scrolled', scrollY > 20);
    header.classList.toggle('is-dimmed', scrollY > 130);

    const marker = scrollY + Math.min(window.innerHeight * 0.32, 280);
    let current = null;

    sections.forEach((section) => {
      if (marker >= section.offsetTop) current = section.dataset.navSection;
    });

    links.forEach((link) => {
      const isActive = link.dataset.navTarget === current;
      link.classList.toggle('active', isActive);
      if (isActive) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });

    scheduled = false;
  }

  function scheduleUpdate() {
    if (scheduled) return;
    scheduled = true;
    window.requestAnimationFrame(update);
  }

  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate);
  window.addEventListener('hashchange', scheduleUpdate);
  update();
}

function init() {
  const baseContent = captureBaseContent();
  initLanguage(baseContent);
  initRevealAnimations();
  initNavigation();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init, { once: true });
} else {
  init();
}
