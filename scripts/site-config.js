module.exports = Object.freeze({
  siteUrl: 'https://marktian-long.github.io',
  siteName: 'Leo Liu · AI Builder',
  siteDescription: 'Leo Liu — AI 产品与工程实践，写关于 AI 落地的独立观察。',
  author: {
    name: 'Leo Liu'
  },
  blog: {
    title: '思考碎片 — Leo Liu',
    description: 'Leo Liu 关于 AI 技术、产品、商业、行业与实践的长期思考。',
    path: '/tools/blog/',
    feedPath: '/feed.xml',
    imagePath: '/assets/images/og-cover.png',
    imageAlt: 'Leo · AI Builder',
    imageWidth: 1200,
    imageHeight: 630,
    feedLimit: 20
  },
  toolPages: [
    {
      "path": "/tools/agent-hub/",
      "title": "Agent 认知全景 · Leo Liu",
      "description": "用六问规则判断任务是否需要 Agent，并比较架构组合、风险边界、人工介入与失败回退。静态规则工具，不调用模型或生产数据。"
    },
    {
      "path": "/tools/ai-insights/",
      "title": "AI 产品研究档案 · Leo Liu",
      "description": "整理 AI 产品的公开资料与个人判断，按研究视角筛选产品档案，并标注档案日期与待人工事实复核边界。非实时数据。"
    },
    {
      "path": "/tools/asci/",
      "title": "ASCI 科研任务执行系统",
      "description": "用内置研究案例编排文献综述，选择资料范围，定向补查缺失证据，重跑相关步骤并复核研究成果。使用虚构材料，不检索真实论文。"
    },
    {
      "path": "/tools/esop-extractor/",
      "title": "股权激励数据工作台",
      "description": "用模拟招股书提取股权激励（ESOP）字段，核对原文、修正错误，追溯两家公司的预留比例和对标依据。默认使用内置资料，不读取 PDF 正文。"
    },
    {
      "path": "/tools/radar/",
      "title": "前沿雷达 · Leo Liu",
      "description": "按研究意图筛选人工整理的 AI 信息源，查看来源覆盖、复核状态与下一步研究路线；页面读取静态清单，不实时监测外链。"
    },
    {
      "path": "/tools/service-agent/",
      "title": "智能客服产品设计沙盘",
      "description": "比较银行、电商与创业团队的客服设计。调整分流策略，用同一批模拟咨询检查风险漏分、人工接管和故障处理。意图识别结果由样例预设。"
    },
    {
      "path": "/tools/stock/",
      "title": "A 股 AI 研究助手",
      "description": "用模拟行情和公告开展研究，核对事件时点、补查资料、复算指标，维护带引用的研究稿。默认使用固定快照，联网行情需主动选择并提交。不提供投资建议。"
    },
    {
      "path": "/tools/trends/",
      "title": "热点快照 · AI 信号研判台",
      "description": "把五个平台的 AI 热点信号按来源、时间和行动意图整理为静态历史快照；结构复核不等于逐条事实复核，也不是实时热度。"
    }
  ],
  publicProjects: [
    {
      "name": "AI 工作流工具包（Kit）",
      "url": "https://github.com/MarkTian-Long/ai-workflow-kit",
      "description": "按任务取用 Skill、SOP、模板和小工具；不必安装整套 Harness。",
      "featured": true
    },
    {
      "name": "多平台资料库",
      "url": "https://github.com/MarkTian-Long/multi-platform-content-library",
      "description": "Windows 本地资料收集应用：保存主动提交的链接和选定本地文件，支持离线阅读、搜索、校订和导出。",
      "featured": true
    },
    {
      "name": "LocalFolderBridge｜本机文件桥",
      "url": "https://github.com/MarkTian-Long/local-folder-bridge",
      "description": "通过 MCP 连接 AI 与明确授权的本地资料；默认只读，不提供远程 shell。",
      "featured": true
    },
    {
      "name": "Harness Starter",
      "url": "https://github.com/MarkTian-Long/harness-starter",
      "description": "本地文件式 AI 协作套件，提供通用方法、任务模板、验证和续接入口；不包含个人画像或项目资料。",
      "featured": true
    },
    {
      "name": "AI Daily Radar",
      "url": "https://github.com/MarkTian-Long/ai-daily-radar",
      "description": "可交给联网 AI 使用的每日 AI 情报双源工作流，强调来源完整性、事件去重和证据边界。",
      "featured": false
    },
    {
      "name": "Codex Work Watch",
      "url": "https://github.com/MarkTian-Long/codex-work-watch",
      "description": "监测 Codex 与 ChatGPT Work 可用性、路由、额度和容量变化的证据驱动工作流。",
      "featured": false
    },
    {
      "name": "AI Usage Dashboard",
      "url": "https://github.com/MarkTian-Long/ai-usage-dashboard",
      "description": "Windows 本地只读分析 Codex 日志的个人使用看板；真实日志和本机配置留在本地。",
      "featured": false
    },
    {
      "name": "FolderLens",
      "url": "https://github.com/MarkTian-Long/folder-lens",
      "description": "单文件离线文件夹容量与目录层级分析工具；只读取名称和元数据，不上传文件正文。",
      "featured": false
    }
  ]
});
