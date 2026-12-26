# qiuzhi - 个人品牌网站

## 跨 Agent 共享上下文（必须先读）
本项目同时使用 Claude Code 与 Codex 维护。任何 Agent 开始修改或审查本项目之前，必须先按顺序读取：

1. `CONVENTIONS.md`
2. `docs/agent-context/README.md`
3. `docs/agent-context/memory.md`
4. `docs/agent-context/skills.md`
5. `docs/agent-context/maintenance.md`
6. 当前任务相关的 `.agents/skills/<name>/SKILL.md`

`AGENTS.md` 是 Codex 入口适配层；跨 Agent 的长期规范、skill 规则、memory 沉淀必须写回 `docs/agent-context/` 或 `CONVENTIONS.md`，不能只留在 Codex 私有记忆里。

## 项目概览
Leo Liu（刘洋）的个人品牌站，定位为 AI Builder 的长期思想输出与实践站。品牌身份统一用 AI Builder；具体产品工作和历史经历中的产品术语保留，详见 `docs/HOMEPAGE.md`。线上运行是无应用后端的静态前端；开发与发布通过 Node.js 脚本、浏览器测试与 GitHub Actions 构建经白名单筛选的 `dist/`。

**入口文件**：`index.html`（唯一入口，锚点导航）
**工具目录**：`tools/<tool-name>/index.html`（独立直链页面）
**规范文档**：`CONVENTIONS.md`（完整开发规范，有疑问先查这里）

## 技术栈
- HTML5 + CSS3 + Vanilla JS（线上运行无需 Node.js 服务）
- localStorage（数据持久化，Key 格式：`qiuzhi_<模块>_<版本>`）
- 无应用后端；网页由浏览器直接加载，发布前须通过 Node.js 测试及 `dist/` 构建验证

## 目录结构（快速定位）
```
index.html                      # 主页面，所有区块都在这里
assets/css/style.css            # 首页样式与 CSS 变量
assets/css/information-tools.css # 四个信息工具的共用样式
assets/js/main.js               # 导航、动画、案例数据
assets/js/interview.js          # 面试练习器逻辑
tools/dashboard/                # 求职追踪 Dashboard
tools/ai-insights/              # AI 产品拆解（研究档案见 data/products.json）
tools/product-collector/        # AI 产品信息采集器（手动录入）
tools/radar/                    # 前沿雷达（研究意图 + 信源覆盖 + 工作流去向）
tools/trends/                   # 热点快照（历史信号 + 新鲜度 + 来源账本）
tools/agent-hub/                # Agent 认知全景（六问判断与场景预设）
tools/service-agent/            # 智能客服决策沙盘（场景验收+故障注入+HITL）
scripts/                        # Node.js 构建、验证、浏览器回归与数据候选采集
content/                        # 可共享的 Markdown 内容资料
docs/                           # 项目文档（仅 personal/ 和根目录二进制原稿排除）
docs/repository-policy.md       # GitHub / 本地文件边界的唯一规则
docs/agent-context/             # Claude/Codex 共享上下文、memory、维护手册
.agents/skills/                 # 项目自定义 skill 唯一编辑源（纳入 Git）
.claude/skills/                 # Claude 兼容层（自定义 skill 必须与源同步）
```

## 已有工具模块
首页「原型与研究」区（`#tools`）先列出四个产品原型，再列出四个信息工具。每组用一列直链，在新标签页打开。博客从「思考碎片」区（`#writing`）进入。

首页入口见[首页维护手册](docs/HOMEPAGE.md)。四个信息工具的页头、导航和控件按[信息工具的共用界面](CONVENTIONS.md#信息工具的共用界面)维护。各页的操作、数据边界与验证方法见对应目录的 `README.md`。

| 工具 | 路径 | 功能 | 分组 |
|------|------|------|------|
| ESOP 字段提取 Demo | `tools/esop-extractor/index.html` | 字段证据核验、人工复核、离线评估与会话级自定义接口 | 产品原型 |
| A股 AI 助手 | `tools/stock/index.html` | 6-Tab 金融研究原型：显式数据模式、逐 Claim 引用、反馈回归、工具轨迹与合规边界 | 产品原型 |
| 智能客服产品设计沙盘 | `tools/service-agent/index.html` | 三场景产品决策：验收卡、四类故障注入、节点状态、HITL、运行复盘与安全 JSON 导出；由 `gen_index.js` 生成 | 产品原型 |
| ASCI 科研任务执行系统 | `tools/asci/index.html` | 14 节点研究协议、审计轨迹、人工检查点、失败回退和安全导出 | 产品原型 |
| AI 产品拆解 | `tools/ai-insights/index.html` | 筛选档案，按决策核对取舍与来源，支持分区深链接和返回筛选列表 | 信息工具 |
| 前沿雷达 | `tools/radar/index.html` | 按问题推荐信源，区分推荐总数与筛选匹配数，查看用途、盲区和复核状态 | 信息工具 |
| 热点快照 | `tools/trends/index.html` | 按平台和行动筛选历史信号，回查指标来源、观察日期和判断依据 | 信息工具 |
| Agent 认知全景 | `tools/agent-hub/index.html` | 用六问或场景预设判断方案，核对缺失与冲突、替代方案、人工接管和停止条件 | 信息工具 |
| 思考碎片博客 | `tools/blog/index.html` | 按年份归档文章，文章数由元数据驱动，支持双主题 | 思考碎片（独立栏目） |
| 求职 Dashboard | `tools/dashboard/index.html` | 投递表格 + 漏斗图 + 待办 | 隐藏（dev only） |
| 产品信息采集器 | `tools/product-collector/index.html` | 结构化表单 → JSON，localStorage 草稿 | 隐藏（dev only） |
| 面试练习器 | `assets/js/interview.js` | 20 题练习，内嵌在主页 | 隐藏（dev only） |

## 核心规范（必须遵守）
- CSS 颜色/间距**必须用 CSS 变量**，禁止硬编码色值
- 新工具放 `tools/<name>/`，必须能独立运行
- 每个工具必须有 `README.md`
- 公开原型与信息工具在 `index.html` 的 `#tools` 对应分组下注册到 `.works-list`，保留 `data-portfolio-id` 与证据记录的对应关系
- Commit 格式：`feat/fix/style/refactor/docs/chore: 描述`

## 常见修改位置
- 个人联系方式见 `index.html` 的 `#contact`，复制逻辑见 `assets/js/main.js` 的 `copyPhone()`
- 产品案例：`assets/js/main.js` → `casesData` 数组
- AI 产品数据：`tools/ai-insights/data/products.json`
- GitHub 工具与工作流：先读 `docs/github-resources-guidelines.md`，再在 `index.html` 的 `id="resources"` 中维护精选项目的价值介绍、使用条件和唯一入口；不自动展示所有仓库。博客快捷入口在 `.blog-site-nav`，旧判断快照见 `docs/plans/archive/2026-10-09-homepage-judgment-snapshot.md`。
- 博客写作治理真源：`tools/blog/governance/README.md`；写作前按需读取 `blog-sop.md`、`blog-review-checklist.md`、`blog-charts-spec.md` 与对应 `tools/blog/series/*.md`
- 博客工作稿：未发布完整稿维护在 `drafts/blog/<slug>.md`；确认发布后迁移为 `docs/blog/<slug>.md`，再同步 `tools/blog/data/posts-meta.json`。最终 Markdown 是内容语义真源，`posts-meta.json` 是网站运行索引
- 搜索发现配置与生成：`scripts/site-config.js`、`scripts/generate-search-assets.js`、`scripts/check-search-foundation.js`
- GitHub / 本地文件归属：`docs/repository-policy.md`；提交前运行 `node scripts/check-repository-policy.js`

## 给 Codex 的工作指令
- **共享上下文优先**：每次对话开始时，先读取 `docs/agent-context/README.md`、`memory.md`、`skills.md`、`maintenance.md`。Codex 新沉淀的长期项目知识必须同步写回这些共享文档，确保 Claude 下次也能继承。
- **月度维护提醒**：每次对话开始时，检查 `docs/agent-context/maintenance.md` 顶部的 `<!-- monthly-review: last=... next=YYYY-MM-DD -->` 注释。若今天日期 ≥ next 日期，在第一条回复末尾追加提示：「📋 月度维护已到期（next=YYYY-MM-DD），可输入 /monthly-review 执行。」
- 修改代码前先读相关文件，不要靠猜
- 准备博客候选预览、部署公开预览或正式发布时使用 `/publish-blog` skill，按任务分流并核对各自授权；必须完成远端同步与线上验证后才能声称相应部署完成
- 样式改动必须用已有 CSS 变量，需要新变量时先在 `:root` 定义
- 添加新工具时使用 `/add-tool` skill
- 采集新 AI 产品数据时使用 `/analyze-product 产品名` skill（联网搜索 → 生成 JSON → 写入 products.json）
- 更新热点快照数据时使用 `/update-trends`：默认 `node fetch-trends.js --check` 只读校验；显式 `--discover --candidate <build/candidate-site/...>` 只生成候选；人工逐条复核完整 JSON 后，才允许 `--write --input <reviewed.json>` 写入公开快照。
- 静态页面不得加载 `config.local.js`，也不得从部署工作流注入公开 API Key。ESOP 自定义 Key 仅存于当前页面会话；Stock 只有用户主动选择的行情请求可联网，其他分析为演示；Service Agent 为 Mock-only。
- 如需接入真实模型，必须先设计服务端代理和最小权限边界；禁止把 credential 写入 Pages artifact。
- Pages 只上传 `dist/` 白名单产物。新增公开页面、脚本、数据或图片时，先更新 `scripts/public-dist-manifest.js`，再运行 `cd scripts; npm run build:public; npm run check:public-dist`。
- 怀疑代码偏离规范时使用 `/code-health-check` skill
- 任何 UI 可见改动完成后，必须按 `CONVENTIONS.md` 的「页面视觉复核」在真实本地页面使用视觉模型截图审查；交付时记录页面、视口、状态和结论，不能只做静态检查
- UI 视觉美化时：先 `/impeccable` 加载设计知识，再用 `/audit` 诊断，用 `/polish`、`/typeset`、`/layout` 等子命令定向改动
- 文档和代码不同步时使用 `/sync-docs` skill
- 保持最小改动，不要顺手重构没有被要求改的代码
- **仓库边界**：线上资产、源码、测试、规范、共享 Skill 和项目文档必须提交；密钥、个人文件、本机权限、缓存、备份、Worktree 和 stash 只留本地。不得用 `git add -f` 绕过 `docs/repository-policy.md`
- **大文件写入**（>300行的 HTML/JS）：不要用 Write tool 或 bash heredoc，应把生成脚本写到工具目录（如 `tools/<name>/gen_index.js`），用 `node tools/<name>/gen_index.js` 执行，完成后删除脚本（Windows 下 `/tmp` 不可用，统一用项目内路径）
- **大文件修改**（已存在的大文件）：用 Edit tool 精确替换，每次 Edit 前先重新读取目标区域；涉及一个函数多处改动时，整段替换比小步插入更安全；连续多个 Task 修改同一文件时，注意前 Task 新增的变量/字段会影响后 Task 的代码锚点

## 危险操作 HITL 清单（必须暂停等用户确认）
在执行以下操作前，必须明确告知用户并等待确认，不得自动执行：
- git push / git push --force（推送到远程）
- 删除任何文件或目录（rm、unlink）
- 停止 Git 跟踪已经推送到 GitHub 的文件（即使使用 `git rm --cached` 保留本地副本）
- 修改 .github/workflows/ 下的 CI/CD 配置
- 提示用户修改 GitHub Secrets
- git reset --hard 或其他丢弃本地改动的操作
- 修改 config.local.js（API key 文件）

## Skill 选择树（任务类型 → 触发哪个 Skill）
| 场景 | 必用 Skill |
|------|-----------|
| 新建功能/组件 | /brainstorming 然后 /writing-plans，不要直接写代码 |
| 实现已有 plan | /executing-plans 或 /subagent-driven-development |
| 遇到 bug | /systematic-debugging 或 /investigate，禁止不调查直接改代码 |
| AI 早报、Follow Builders 或 AIHOT | /blog-daily-briefing，默认双源合报，明确指定时单查 |
| Blog 研究复盘 | 按 [Blog 治理入口](tools/blog/governance/README.md#研究复盘) 执行，只读 |
| 个人网站综合维护 | 按 [综合维护](docs/agent-context/maintenance.md#综合维护) 分派标签巡检、/code-health-check 和到期的 /monthly-review |
| 博客候选预览、公开预览或正式发布 | /publish-blog |
| 添加新工具页面 | /add-tool |
| 采集 AI 产品数据 | /analyze-product 产品名 |
| 更新热点快照 | /update-trends |
| 套用品牌设计风格 | /brand-design-md 品牌名 |
| 声称完成前 | /verification-before-completion |
| 提交代码前 | /review |
| 代码质量存疑 | /code-health-check |
| 文档与代码不同步 | /sync-docs |
| 样式/UI 改动后 | /design-review 或 /impeccable audit（更细致的设计审查） |
| 安全相关改动 | /insecure-defaults 加 /sharp-edges |
| 2+ 独立并行任务 | /dispatching-parallel-agents |
| 月度维护（记忆+规范+架构） | /monthly-review |

## Skill 管理（项目级 skill 维护指南）

项目自定义 skill 清单维护在 `scripts/repository-policy.json`，正文统一维护在 `.agents/skills/<name>/SKILL.md` 并纳入 Git。`.claude/skills/` 是 Claude 兼容层，其中项目自定义 skill 必须与 `.agents/skills/` 文件名和内容一致；第三方设计 skill 由 `skills-lock.json` 管理，本机 `.agents/skills/` 安装产物不提交。Agent 专属说明写在 AGENTS.md / CLAUDE.md，不分叉共享 Skill。不要再新建独立的 `.Codex/skills/` 作为项目规范源。

| Skill | 用途 | 最近更新 |
|-------|------|----------|
| `add-tool` | 新建独立工具、区分首页分组并核对共用界面 | 2026-12-27 |
| `analyze-product` | 联网采集 AI 产品数据→写入 products.json | 2026-04 |
| `blog-daily-briefing` | 双源独立核验、精简合报与统一研究候选索引 | 2026-12-24 |
| `blog-human-writing` | 博客写作阶段与人工表达规范 | 见规范源 |
| `blog-image-prompting` | 博客图片简报、Prompt 与质检交接 | 2026-12-21 |
| `brand-design-md` | 获取品牌 DESIGN.md 规范并生成 UI | 2026-04 |
| `code-health-check` | 全站技术健康、覆盖证据与回归检查 | 2026-12-21 |
| `sync-docs` | 代码变更后按责任文件同步文档（含博客预览/发布分流） | 2026-11-22 |
| `update-trends` | 候选发现 → 人工事实复核 → 显式写入 trends.json | 2026-08 |
| `monthly-review` | 月度维护、健康复核与季度架构快照 | 2026-12-21 |
| `publish-blog` | 博客候选预览、公开预览与正式发布执行及验证 | 2026-11-22 |

**维护规则：**
- skill 文件必须以 `.agents/skills/<name>/SKILL.md` 为源（不能是根目录裸 `.md` 文件）
- 修改项目 skill 后只从 `.agents/skills/` 单向运行 `scripts/sync-agent-context.ps1 -Write` 更新 `.claude/skills/`，再运行 `node scripts/check-project-skill-compatibility.js`、只读同步检查和 `node scripts/check-repository-policy.js`；兼容副本不得反向同步或独立演化。`blog-human-writing` 的长期权威目录是 `.agents/skills/blog-human-writing/`。
- 每个 SKILL.md 必须有 `---` frontmatter，包含 `name`/`description`/`type` 字段
- Windows 环境下路径限制：skill 内的 shell 命令禁止使用 `/tmp`，统一用项目内路径（如 `tools/.design-tmp/`）
- 系统级 skill（pbakaus/impeccable 的 17 个设计 skill）由 `skills-lock.json` 哈希锁管理，更新用：`npx skills-manager@latest update`（或重新 install）；不要手动编辑兼容目录副本
- 当 skill 的检查项/流程与项目规范出现偏差时，优先更新 skill 文件，同步更新本表格的「最近更新」日期
