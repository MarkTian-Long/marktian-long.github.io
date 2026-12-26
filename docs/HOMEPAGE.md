# 首页维护手册

> 本文档记录 `index.html`（主页面）的结构和改动规范，方便后续自行维护内容、调整区块、增减工具模块。
> 首页使用 [style.css](../assets/css/style.css)，默认浅色，可切换深色。四个信息工具使用独立的[共用样式](../assets/css/information-tools.css)。

---

## 品牌身份

统一使用 `AI Builder` 作为个人身份标签（不使用分隔符拆开 AI 和 Builder）。导航、Hero、页脚、页面标题与社交分享元信息保持一致；SEO 生成源见 `scripts/site-config.js`，默认分享封面为 `assets/images/og-cover.png`。产品设计、产品分析、产品原型和历史产品案例等具有具体含义的术语保留。不要全局删除 Product 或「产品」。

---

## 设计系统：Claude Editorial 风格（2026-04 重设计）

当前首页采用 **Claude 品牌设计令牌** + **Editorial 杂志质感**，核心规则：

| 角色 | 颜色值 | CSS 变量 |
|-----|--------|---------|
| 页面背景 | `#f5f4ed`（Parchment 羊皮纸） | `--bg-primary` |
| 次级背景 | `#f0eee6`（Border Cream） | `--bg-secondary` |
| 卡片背景 | `#faf9f5`（Ivory 象牙白） | `--bg-card` |
| 主文字 | `#141413`（Near Black 暖黑） | `--text-primary` |
| 次要文字 | `#5e5d59`（Olive Gray） | `--text-secondary` |
| **陶土强调色** | `#c96442`（Terracotta） | `--accent-clay` |
| **蓝色 CTA** | `#2563eb` | `--accent-blue` |
| 轻边框 | `#f0eee6` | `--border` |
| 重边框 | `#e8e6dc` | `--border-warm` |

**双轨颜色策略：**
- 陶土色 → 思想性元素（section-label 徽章、观点序号、日期、展开链接）
- 蓝色 → 行动性元素（主 CTA 按钮、外链）

**字体系统：**
- `Libre Baskerville`（衬线 display）→ 标题、序号、日期、宣言句（`--font-serif`）
- `Source Sans 3`（人文主义无衬线）→ 正文、导航、描述（`--font`）

---

## 区块地图

首页结构见 [index.html](../index.html)。导航中的「工具」指向 GitHub 项目，「作品」指向站内原型和信息工具。

| 页面顺序 | 导航与锚点 | 维护位置 |
| --- | --- | --- |
| 首屏与简介 | 站点标识 → `#hero` | `.hero-title`、`.hero-sub`、`.hero-manifesto` 和 `.hero-actions` |
| 思考碎片 | 文章 → `#writing` | `#writingRecommendation`、`#writingRecent` 和归档入口 |
| 工具与工作流 | 工具 → `#resources` | `.resources-list` 下的 `.resource-item` |
| 原型与研究 | 作品 → `#tools` | 两组 `.works-list`，依次为产品原型、信息工具 |
| 过往产品案例 | 案例 → `#cases` | [main.js](../assets/js/main.js) 的 `casesData` 与 `renderCases()` |
| 联系 | 联系 → `#contact` | `#contact-email`、`#contact-phone`、`#contact-site` |

旧链接 `#about` 由首屏中的兼容锚点承接。原「我的判断」内容保留在[历史快照](plans/archive/2026-10-09-homepage-judgment-snapshot.md)。

## 维护首页

### 导航与主题

桌面和移动菜单共用 `#navLinks`。修改 `.nav-link` 的文字和目标时，核对对应区块的 ID、移动端展开与收起、点击后的滚动位置和旧链接。新增区块时同步更新地图、导航与样式，复用 CSS 变量。

首页在加载时读取 `qiuzhi_theme`，由 `#themeToggle` 在 `light` 和 `dark` 间切换。深色变量由 `[data-theme="dark"]` 提供。修改首页配色时复核两种主题。信息工具的页头、控件和状态由工具样式维护。

### 思考碎片与工具推荐

- **文章**　首页脚本读取 [文章索引](../tools/blog/data/posts-meta.json) 和 [精选列表](../tools/blog/data/featured-posts.json)，展示一篇有效推荐和去重后的最近三篇。文章内容与发布按[博客治理入口](../tools/blog/governance/README.md)维护。博客归档链接位于 `#writingArchiveLink`。
- **GitHub 项目**　按[项目精选规范](github-resources-guidelines.md)维护 `#resources`。核对每项用途、使用条件及唯一「了解与使用」入口。此区与站内四个信息工具分开维护。

### 原型与研究（#tools）

两组均为单列直链，点击后在新标签页打开。产品原型包括股权激励数据工作台、A 股 AI 研究助手、智能客服产品设计沙盘和 ASCI 科研任务执行系统。信息工具按首页顺序列出 AI 产品拆解、前沿雷达、热点快照和 Agent 认知全景。

1. **改入口**　在对应 `.works-list` 中查找 `a.works-item`。核对 `href`、`data-portfolio-id`、`target="_blank"` 和 `rel="noopener"`。在 `.works-body` 内维护 `.works-title` 和 `.works-desc`，两侧保留 `.works-icon` 与 `.works-arrow`。按[直链示例](../CONVENTIONS.md#3-在首页注册工具直链)维护，保留[作品证据记录](portfolio-evidence.examples.json)的对应关系。
2. **修改四个信息工具**　按[信息工具的共用界面](../CONVENTIONS.md#信息工具的共用界面)处理导航和视觉。四页顶部按「信源 → 信号 → 分析 → 方法」跳转，左上角返回 `#tools`。各页的筛选、档案和决策逻辑归各工具目录。产品原型按各自场景维护。
3. **增减工具**　新增时使用 [add-tool](../.agents/skills/add-tool/SKILL.md)。调整入口或下线前核对站内引用、四步导航、证据记录、[搜索配置](../scripts/site-config.js)和[公开构建清单](../scripts/public-dist-manifest.js)。移除首页链接后，独立地址可能仍可访问。调整公开范围按已获授权执行。

### 案例与联系方式

`renderCases()` 将 `casesData` 渲染到 `#casesGrid`。修改案例时保留历史阶段、指标口径和原型直链。联系方式同时核对可见文字、链接目标和 `copyPhone()` 的复制行为。

## 排查工具访问问题

- **本地打不开或数据为空**　从站点根目录用 HTTP 预览，检查 `href`、资源相对路径和文件名大小写。直接打开本地文件时，浏览器可能阻止读取 JSON。
- **页面打开但样式丢失**　核对共用 CSS 路径、加载顺序与页面私有样式，检查浏览器中实际返回的资源。
- **本地正常，线上 404 或仍显示旧版**　确认提交中的文件已纳入公开清单，检查新构建的 `dist/` 和资源链接，再核对 Pages 实际部署的提交及线上地址。验证命令见[仓库说明](../README.md)。确认版本和路径正确后再排查缓存。
