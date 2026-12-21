---
name: code-health-check
description: 检查项目代码是否偏离规范，发现潜在的"屎山"风险。当用户感觉代码乱了、或定期维护时使用。
type: workflow
---

# 代码健康检查

检查范围：$ARGUMENTS（留空则检查整个项目）

在[综合维护](../../../docs/agent-context/maintenance.md#综合维护)中，本 Skill 只执行工程检查并返回 HEALTH 证据。按入口选择周检范围，完整月检由 `monthly-review` 第 4 步调用本 Skill 进行全站检查。共用本轮已核实的相同输入和结果，补查未覆盖项。不得反向触发综合维护、月检或另一轮标签巡检。独立调用仍按指定范围执行。

## 0. 输入、覆盖与验证证据

- 固定默认分支 commit SHA，读取共享维护记录、规范、公开发布白名单、实际 Git tree、现有维护问题与最近真实全量 CI 作业步骤。CI 总状态 success 不证明被跳过的检查已执行。
- 按 README 现有命令运行 `npm run check`、`npm run build:public`、`npm run check:public-dist` 及适用的浏览器回归；记录退出码、测试数与实际覆盖。无法运行时明确标记未执行，不以历史 CI 代替本次测试。
- 对线上入口、sitemap 中的正式页面及资源做可用性检查；记录计划 URL、实测 URL、失败及未覆盖 URL。不得将抽样当作全站通过。公开产物检查应解析本站完整 URL 和目录入口；线上检查同时考虑重定向、阻断及外链的临时失败。
- 先运行 `node scripts/check-repository-policy.js`、`node scripts/check-project-skill-compatibility.js`；从 Git tree 独立比对已跟踪 canonical Skill 目录与登记清单，避免清单漏项导致自证通过。

## 检查项目

### 1. CSS 规范检查
读取 `assets/css/style.css`，检查：
- 是否存在非变量色值（如 `#xxx`, `rgba(...)` 出现在变量定义之外）；先区分 CSS 声明、变量、SVG/图表、注释与合理例外，不能把正则命中直接当成缺陷
- 是否有重复定义的样式
- CSS 变量是否都在 `:root` 中统一定义

读取各工具的 CSS（`tools/*/style.css` 或内嵌 `<style>`），检查：
- 是否重复定义了主页面已有的通用样式
- 颜色是否与主页面设计系统一致

### 2. 目录结构检查
检查 `tools/` 下每个工具目录：
- 是否有 `README.md`
- 是否有 `index.html`
- 是否存在孤立文件（无对应工具目录的散落文件）

检查根目录：
- 是否有不属于规范结构的文件（JS/CSS/图片不在 `assets/` 下）

### 3. JS 代码检查
读取 `assets/js/main.js` 和各工具 JS：
- 是否有全局变量污染（在 `window` 上直接挂载变量）
- 函数命名是否遵循 camelCase
- 常量是否使用 UPPER_SNAKE_CASE
- localStorage Key 是否符合 `qiuzhi_<模块>_<版本>` 格式

### 4. 工具独立性检查
从公开白名单与实际目录枚举所有入口 `index.html`（含独立直链，dev-only 单独标记），逐一检查：
- 是否引用了主页面的 CSS 文件路径（如 `../../assets/css/style.css`）
- 如果是，该工具就失去了独立运行能力，需要修复

### 5. index.html 一致性检查
读取 `index.html`：
- 对照 `scripts/public-dist-manifest.js`、根 README、首页 `works-list`、博客独立入口及实际目录，区分公开作品、博客、独立直链、预览和 dev-only 工具；只要求应展示的作品拥有首页卡片。
- 对已公开但不在首页注册的独立入口核实归属、维护说明与公开授权；不能因缺卡片自行扩大公开范围或删除已有页面。

### 6. 博客双主题规范检查
读取 `tools/blog/index.html`（或其内联 CSS）：
- 是否同时定义了 `:root`（浅色）和 `[data-theme="dark"]`（深色）两套变量？
- 主题切换状态是否使用 `blog_theme` 作为 localStorage key？
- 初始化逻辑是否优先读 localStorage，其次回退到 `prefers-color-scheme`？
- CSS 是否**自包含**，没有依赖 `../../assets/css/style.css` 的变量名？

读取 `tools/blog/data/posts-meta.json`：
- 每条条目是否包含完整字段：`slug/date/title/summary/tags/topics/category/url`？
- 日期格式、字段数量与允许空值以当前 `blog-taxonomy.json`、`check-blog-taxonomy.js` 和 Writing Guide 为准；`tags`/`topics` 空数组不能一概视为非法。记录字段错误与语义复核信号，避免机械重标。
- 综合维护中，复用同一索引 SHA 的标签检查结果。工程模块负责索引结构、检测机制和渲染，词义与标注取舍归标签模块。技术修复授权不包含合并语义变更。

### 7. 可信度与生成器只读检查
运行 `node scripts/check-static-client-secrets.js`、`node scripts/check-portfolio-evidence.js` 和 `node scripts/check-generator-contracts.js`：
- 静态安全报告必须排除 `config.local.js`，只报告 workflow 注入、`innerHTML` 和证据敏感表述的位置；不输出 Secret，也不自动修复页面。
- 记录静态安全信号按发布范围（published、repository-only、workflow）和规则的分项统计。只有追踪真实输入到危险操作后才能判为漏洞；正文证据提醒不等同于安全漏洞。
- Portfolio schema 必须区分指标类型，并要求指标定义、来源、日期和 Mock 边界。
- 生成器 contract 报告用于记录模板耦合、直接写公开产物和 partial 数据风险；发现后按迁移方案处理，不能在健康检查中执行生成器写模式。

### 8. 线上体验、部署与检测机制自身

- 对首页、博客归档、代表性文章和工具分别核查移动/桌面性能、键盘与对比度、布局稳定性、外部字体及脚本阻塞；记录 Lighthouse 版本、设备、测试页及 LCP/CLS/可用的 INP。实验室分数不代表真实访客分位数。先定位共同根因，再做小范围修复与同条件复测。
- 核实最新实际部署、最近失败与恢复、构建和 Smoke 步骤是否真正执行，检查是否存在 CI 分类遗漏、只读脚本失效或规则与当前结构不符。
- 回看 `docs/agent-context/maintenance.md` 中全站健康问题台账；每项记录稳定问题 ID、证据、严重度、修复、验证结果及剩余限制；已接受的合理例外不重复告警。检测机制有确定性漏报时补回归测试，不另建重复检查入口。
- 月度依赖检查：在 `scripts/` 读取 package.json 与 lockfile，使用 `npm audit --json` 记录生产/开发依赖的公告和实际影响；网络不可用应记录阻塞，不能声称无漏洞。按根因最小升级、锁文件复核、完整测试，不批量执行 audit fix --force。
- 已有常规技术修复合并授权：独立 PR 的完整 CI、改动审查与冲突检查通过后可合并 main，随后核查 main 与实际部署；不得以自动化提醒或测试总状态替代上述证据。

## 输出格式

综合维护中将检查、修复、阻塞和待决策证据交回统一汇总，不单独通知，不修改 TAX 或月检日期。下列格式仅供独立调用。

### 健康报告
```
## 代码健康检查报告

### 发现的问题
1. [严重] xxx 文件存在硬编码颜色 `#1a1a2e`，应使用 `var(--bg-primary)`
2. [中等] tools/ai-insights/ 缺少 README.md
3. [轻微] localStorage key `jobs` 不符合命名规范，建议改为 `qiuzhi_jobs_v1`

### 建议修复顺序
先修 [严重]，再修 [中等]，[轻微] 可以积累后一起处理。

### 整体评价
当前代码健康度：[良好 / 需要关注 / 建议重构]
```

已有用户技术整改授权时，直接处理确定性技术问题，按根因小步修改并添加回归验证；不用逐项请用户选择技术方案。未经授权不得修改线上内容立场、公开范围、凭据、CI/CD 配置或执行其他既有 HITL 操作。不能执行完整验证时提交候选变更并清楚标注未完成，不关闭问题或重置维护日期。
