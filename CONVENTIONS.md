# 项目开发规范 CONVENTIONS

> 本文档定义了项目的开发标准和扩展规范，确保项目增长时保持一致性和可维护性。

---

## 一、目录结构规范

```
qiuzhi/
├── index.html              # 唯一入口文件
├── assets/                 # 静态资源（CSS / JS / 图片）
│   ├── css/                # 样式文件
│   ├── js/                 # 脚本文件
│   └── images/             # 图片资源
│       └── blog/<slug>/   # 博客单篇封面与正文图
├── tools/                  # 独立工具页与博客（各自单独目录）
│   └── <tool-name>/
│       └── index.html
├── content/                # Markdown 内容资料
├── drafts/
│   └── blog/               # 未发布博客的单一当前工作稿（不进入 Pages 发布链）
└── docs/                   # 文档目录（分两类）
    ├── plans/              # 设计文档、复盘（纳入版本控制）
    │   └── archive/        # 已完结的计划文档归档
    └── personal/           # 个人文件（简历等，.gitignore 排除）
```

### 关键规则

1. **index.html 是唯一入口**，所有页面内容通过锚点导航，不新增独立页面
2. **静态资源统一放 `assets/`**，禁止在根目录放散落的 CSS/JS/图片
3. **工具类页面放 `tools/<tool-name>/`**，保持可独立运行，并从主页以 `target="_blank" rel="noopener"` 直链打开；不得恢复旧 iframe 面板入口
4. **每个工具必须有 `README.md`**，说明功能、数据来源和维护方式
5. **内容资料放 `content/`**，与代码分离，方便独立编辑和管理
6. **设计文档放 `docs/plans/`**，纳入版本控制；**个人文件放 `docs/personal/`**，已在 `.gitignore` 中排除
7. **博客未发布完整稿放 `drafts/blog/`**；确认发布后迁移到 `docs/blog/` 并删除对应 draft。博客写作治理从 `tools/blog/governance/README.md` 进入，不再以 Project Source 作为长期真源

---

## 二、命名规范

### 文件命名

| 类型 | 规则 | 示例 |
|------|------|------|
| HTML | 小写 kebab-case | `index.html` |
| CSS | 小写 kebab-case | `style.css`, `dashboard-dark.css` |
| JS | 小写 kebab-case | `main.js`, `interview.js` |
| Markdown | 小写 snake_case | `case_analysis.md` |
| 图片 | 小写 kebab-case + 用途 | `hero-bg.webp`, `icon-ai.svg` |

### CSS 命名

- **类名**：BEM 简化版（`block-element`），如 `hero-title`, `nav-link`
- **CSS 变量**：语义化前缀，如 `--bg-primary`, `--accent-blue`, `--text-secondary`
- **不使用**：ID 选择器做样式（ID 仅用于 JS 操作 和锚点）

### JS 命名

- **函数名**：camelCase，如 `renderCases()`, `togglePrediction()`
- **常量**：UPPER_SNAKE_CASE，如 `STATUS_LABELS`, `STORAGE_KEY`
- **DOM 元素 ID**：camelCase，如 `casesGrid`, `timerDisplay`

### Pages 发布白名单

- GitHub Pages 仅上传 `dist/`，该目录由 `scripts/public-dist-manifest.js` 的显式白名单生成。
- 新增或重命名公开页面、数据、脚本、样式或图片时，必须同步更新 manifest，并运行 `npm run build:public` 与 `npm run check:public-dist`。
- 博客图片例外由 `posts-meta.json` v4 的 `visuals` 精确声明，manifest 只收集已声明资产，不递归公开 `assets/images/blog/` 整个目录。
- `docs/`、`scripts/`、README、生成器、配置示例和 dev-only 工具不得加入白名单。
- `npm run build:candidate` 仅可写入 `build/candidate-site/`；候选构建经 Eleventy 处理首页与博客入口的冻结兼容模板，模板输入来自 `site/candidate/frozen-page-source.js` 的受版本控制基线快照，并按 manifest 精确 passthrough 其余公开文件，默认不得回写公开源或 `dist/`。

---

## 三、CSS 设计系统

### Design Tokens（在 `assets/css/style.css` 的 `:root` 中定义）

所有颜色、间距、圆角、字体 **必须使用 CSS 变量**，禁止硬编码色值。

```css
/* ✅ 正确 */
color: var(--text-primary);
background: var(--bg-card);

/* ❌ 错误 */
color: #f0f4ff;
background: rgba(255, 255, 255, 0.04);
```

### 当前 Token 体系

| 类别 | 变量前缀 | 完整列表 |
|------|----------|----------|
| 背景色 | `--bg-` | `--bg-primary`, `--bg-secondary`, `--bg-card`, `--bg-card-hover` |
| 强调色（实色） | `--accent-` | `--accent-blue`, `--accent-purple`, `--accent-cyan`, `--accent-green`, `--accent-clay`, `--accent-coral`, `--accent-yellow`, `--accent-red` |
| 强调色（Alpha·蓝） | `--accent-blue-NN` | `--accent-blue-06`, `-08`, `-10`, `-12`, `-15`, `-20`, `-25`, `-30`, `-35`, `-40`, `-50` |
| 强调色（Alpha·陶） | `--accent-clay-NN` | `--accent-clay-06`, `-10`, `-15`, `-25`, `-35` |
| 文字色 | `--text-` | `--text-primary`, `--text-secondary`, `--text-muted`, `--text-on-gradient` |
| 边框 | `--border` | `--border`, `--border-warm`, `--border-hover` |
| 渐变 | `--grad-` | `--grad-primary`, `--grad-text` |
| 阴影 | `--shadow-` | `--shadow-glow`, `--shadow-card` |
| 圆角 | `--radius-` | `--radius-sm`, `--radius-md`, `--radius-lg`, `--radius-xl` |
| 字体 | `--font` | `--font`（无衬线）, `--font-serif`（衬线） |
| 首页条目排版 | `--home-item-` | 标题 / 简介 / 辅助信息的 `size` 和 `leading`，见下表 |
| 过渡 | `--transition` | 统一动画曲线 |

### 首页条目字号层级

思考碎片列表、工具与工作流、原型与研究、过往产品案例是同级内容条目，共用以下字号和行高。CSS 使用 `rem`，下列像素值按当前 16px 根字号换算。

| 层级 | 字号变量 | 字号 | 行高变量 / 倍数 | 用途 |
| --- | --- | --- | --- | --- |
| 条目标题 | `--home-item-title-size` | `1.125rem` / 18px | `--home-item-title-leading` / 1.4 | 文章名、项目名、案例名；字重 600 |
| 条目简介 | `--home-item-body-size` | `1rem` / 16px | `--home-item-body-leading` / 1.6 | 文章摘要、项目与案例介绍 |
| 辅助信息 | `--home-item-meta-size` | `0.8125rem` / 13px | `--home-item-meta-leading` / 1.5 | 用途标签、分类、日期、分组提示、案例指标 |

- 新模块按信息角色复用共享变量，不单独扩大同级标题或介绍；各视口和主题沿用同一尺度，窄屏优先换行，不靠缩小正文字号解决拥挤。
- 首屏、区块大标题、区块导语及操作链接保留各自层级；案例展开详情、博客独立页面与工具内部页面不套用这张首页列表表。
- 修改共享变量前检查四个模块，尤其是长标题、长摘要及移动端；结构差异通过布局、间距与背景表达。

### 通用组件类

| 类名 | 用途 |
|------|------|
| `.glass-card` | 毛玻璃卡片：背景透明 + border + blur |
| `.btn` + `.btn-primary` / `.btn-ghost` | 按钮样式 |
| `.section-header` + `.section-label` + `.section-title` | 区块标题组 |
| `.reveal` + `.visible` | 滚动入场动画 |
| `.grad-text` | 渐变文字 |
| `.container` | 内容最大宽度容器 |
| `.resources-layout` + `.resource-item` | GitHub 工具与工作流的编辑式项目列表（见下方） |
| `.resource-link` + `.resource-primary` | 项目的唯一「了解与使用」入口 |

### 页面视觉复核

- 任何会改变页面可见结果的修改（新增或替换 UI 图标、布局与间距、字体与颜色、状态反馈、图表、图片、响应式样式等）完成后，必须在本地页面运行，并使用具备图像理解能力的视觉模型审查真实截图；不能只依赖 DOM、文本或静态代码检查。
- 审查至少覆盖受影响的默认状态和可交互状态，确认图标位置与含义、对齐、层级、文字溢出、触控/点击区域，以及关键视口下的布局是否合理。修改既有 UI 时，在条件允许时使用同一页面与视口做改前/改后对照；发现问题后修正并重新截图确认。
- 交付说明必须记录已审查的页面（URL 或本地路径）、视口和状态，以及结论；截图本身无需作为仓库资产提交，除非它是产品内容或测试基线。
- 纯文案、数据或不可见逻辑改动不强制截图；若页面已无法运行，应明确说明视觉复核未完成及原因。

### 信息工具的共用界面

[前沿雷达](tools/radar/README.md)、[热点快照](tools/trends/README.md)、[AI 产品拆解](tools/ai-insights/README.md)和 [Agent 认知全景](tools/agent-hub/README.md) 可独立访问。四页使用同一套导航和视觉样式，各自维护数据和交互。

- **入口与顺序**　左上角的站点标识链接到 `../../index.html#tools`。每页顶部只放一个 `nav[data-workflow-nav]`，依次为「1 信源 → 2 信号 → 3 分析 → 4 方法」，用相对链接指向上述四页。仅当前页的链接带 `aria-current="step"`。首页列表的展示顺序与这条研究路径分别维护。跨页导航不自动传递筛选条件或问卷答案。
- **共用样式**　四页在私有样式之后加载 [`../../assets/css/information-tools.css`](assets/css/information-tools.css)。以 `body.info-tool` 和 `.info-frame` 统一版心，使用 `.info-masthead`、`.info-steps`、`.info-intro` 和 `.info-meta` 承载导航、标题、用途及状态。暖白底、深色正文、陶土色强调、本地字体和控件尺寸由 `--it-*` 变量维护。选项、表单、分区和状态按需复用 `.info-choice`、`.info-control`、`.info-tabs` 和 `.info-badge`。
- **各页职责**　雷达保留研究问题和信源筛选，快照保留榜单与来源账本，产品拆解保留档案与详情分区，认知全景保留六问与结果。各页用文字说明数据时间、复核范围或规则限制。共用样式不改变业务判断，也不默认应用于产品原型和博客。
- **改动验证**　改共用样式时，用相同桌面和窄屏视口对照四页的导航、标题起点、内容宽度、选中状态与键盘焦点。长提示允许自然换行。按[页面视觉复核](#页面视觉复核)检查代表性交互，核对四步跳转和返回首页工具区。改动仅涉及某个工具时，重点检查该工具及受影响的入口。[发布清单](scripts/public-dist-manifest.js)保留共用 CSS，随公开构建一起核对。

### GitHub 工具与工作流（`#resources`）

首页正文顺序为个人介绍 → 思考碎片 → 工具与工作流 → 原型与研究 → 过往产品案例 → 联系。导航顺序为文章 / 工具 / 作品 / 案例 / 联系；旧 `#about` 锚点保留在个人介绍，避免历史链接失效。

- 选品、文案、链接和上下架统一遵循 [`docs/github-resources-guidelines.md`](docs/github-resources-guidelines.md)。默认精选 3 项，通常保持 2–4 项；新增 GitHub 仓库不自动进入首页。
- GitHub 项目仅在 `index.html` 的 `.resource-item` 中维护公开展示：名称、面向读者的价值介绍、使用条件和唯一行动链接。每项只保留「了解与使用」，模块全局保留「更多 GitHub 项目」。
- 行动链接直达用途和使用步骤完整的入口；只有确有可用服务时才标注「在线体验」，只有存在发布包时才标注「下载」。
- 明确区分本地运行的软件和需自行配置平台的 AI 工作流。不统一宣称所有公开仓库均为开源，不将平台受限能力写成无条件可用。
- 链接用独立 `a` 元素，不嵌套链接；「了解与使用」通过 `aria-label` 带上项目名。新标签页统一带 `rel="noopener"`。
- 采用文字、分隔线和单一行动入口，使用 `--resource-*` 与已有主题变量；覆盖深浅主题、移动布局、键盘焦点和至少 44px 点击高度。
- 模块不运行 GitHub API、不抓取仓库统计，也不代访客启用自动化。新增条目时人工核对公开状态、实际文档和能力边界。
- 博客归档的等价入口是站点导航，不是文章分类；文章正文、元数据及精选仍遵循博客原有单一来源。
- 旧「我的判断」完整内容保存于 `docs/plans/archive/2026-10-09-homepage-judgment-snapshot.md`，其中时效性结论需在再使用前重新核验。

### 过往产品案例（`#cases`）

- 早期案例按历史项目回顾展示，注明项目阶段与指标对应当时情况；不让读者误以为仍在开展。标题、指标和个人贡献保持可核对。
- 项目年份或年份区间应来自作者确认或明确资料；Git 提交时间、页面生成时间不作为项目开展时间。年份暂不明确时，先使用「过往」表达，不编造日期。
- 案例价值落在业务问题、约束、关键取舍、个人角色与实际结果。近期项目以完整复盘补充，GitHub 工具入口与项目复盘各司其职。
- 详情仍在当前页展开；没有外部链接的案例行不展示跳转角标。

---

## 四、新工具接入规范

当需要添加新工具时，遵循以下步骤：

### 1. 创建工具目录

```text
tools/
└── <new-tool>/
    ├── README.md     # 必须：工具说明文档
    ├── index.html    # 工具主页面（可独立运行）
    ├── style.css     # 工具私有样式（可选）
    ├── script.js     # 工具私有脚本（可选）
    └── data/         # 数据文件目录（可选，内容驱动型工具用）
        └── *.json
```

### 2. 每个工具的 README.md 模板

```markdown
# 工具名称

## 功能描述
一句话说明这个工具做什么。

## 数据来源
说明数据从哪来、如何更新。

## 文件结构
列出本工具包含的文件及各自用途。

## 维护指南
如何添加新内容、修改配置等。
```

### 3. 在首页注册工具直链

首页「原型与研究」区按「产品原型」「信息工具」分组。将链接追加到对应的 `.works-list`，用 `data-portfolio-id` 对应 [作品证据记录](docs/portfolio-evidence.examples.json) 中该工具的 ID。以下取自现有前沿雷达入口。新增工具时替换 ID、路径、图标、名称和用途。

```html
<a class="works-item" data-portfolio-id="radar" href="tools/radar/index.html" target="_blank" rel="noopener">
  <span class="works-icon">🛰</span>
  <div class="works-body">
    <span class="works-title">前沿雷达</span>
    <span class="works-desc">按研究问题寻找信源，了解信息覆盖与盲区，安排下一步阅读</span>
  </div>
  <span class="works-arrow">↗</span>
</a>
```

### 4. 设计原则

- 工具可通过 `tools/<name>/index.html` 独立访问。读取静态 JSON 的页面请从网站根目录通过本地 HTTP 服务预览。
- 需要持久化的本地数据沿用 `localStorage`，键名格式为 `qiuzhi_<tool>_v<version>`。
- 工具不依赖首页的 `assets/css/style.css`。四个信息工具按[信息工具的共用界面](#信息工具的共用界面)复用站内样式，专用布局和交互保留在各自目录。

---

## 五、数据存储规范

| 工具 | localStorage Key | 数据格式 |
|------|------------------|----------|
| 求职追踪 Dashboard | `qiuzhi_jobs_v1`, `qiuzhi_todos_v1`, `qiuzhi_notes_v1` | JSON Array / String |
| 面试练习器 | （暂无持久化，未来可加）| - |

### 规则

- Key 命名：`qiuzhi_<模块>_<版本>`（新工具遵守此格式）
- 所有数据存 `localStorage`，不依赖后端
- 敏感信息（手机号、身份证）**不得** 存入 localStorage
- 有持久化需求的工具须提供导出/导入 JSON 备份功能，防止浏览器清缓存丢失数据

---

## 六、Git 提交规范

### Commit 格式

```
<type>: <简短描述>

type 可选值：
- feat:     新功能
- fix:      修复
- style:    样式调整（不影响逻辑）
- refactor: 重构
- docs:     文档
- chore:    杂项（构建、依赖、配置）
```

### 示例

```
feat: 添加面试练习器分类筛选功能
style: 统一 Dashboard 为暗色主题
docs: 更新 README 项目结构说明
refactor: 迁移文件到 assets/ 目录结构
```

---

## 七、GitHub 与本地文件边界

完整分类表和例外处理见 `docs/repository-policy.md`。核心原则：

- 决定线上结果、可复现开发、测试验证、项目规范和共享上下文的文件必须提交。
- 密钥、个人隐私、本机路径、本机权限、IDE 状态、依赖缓存、临时预览、备份、Worktree 和 stash 只留本地。
- `.agents/skills/` 是项目自定义 Skill 唯一编辑源，已在 AGENTS.md 登记的项目 Skill 必须提交；第三方设计 Skill 由 `skills-lock.json` 管理，其本机安装产物不提交。`.claude/skills/` 中的项目自定义兼容副本必须同步提交且内容一致，方向只允许 `.agents` → 兼容副本；运行 `node scripts/check-project-skill-compatibility.js` 检查整目录（含 references）漂移。`blog-human-writing` 的唯一长期规则源为 `.agents/skills/blog-human-writing/`。
- `*.local.js`、`.env*`、`.claude/settings.local.json` 和 `docs/personal/` 永远不得提交；只提交脱敏的示例配置。
- 线上直接读取的生成物（博客 HTML、`robots.txt`、`sitemap.xml`、`feed.xml`）必须提交，不能仅保留生成脚本。
- 无法归类的文件默认不提交；确需新增例外时，先同步修改 `docs/repository-policy.md`、`.gitignore` 和自动检查。

提交前运行：

```powershell
node scripts/check-repository-policy.js
git status --short
```

禁止使用 `git add -f` 绕过边界规则。停止跟踪已经进入 GitHub 的本地专用文件、修改 `.github/workflows/` 或执行 `git push` 前，仍须按 HITL 规则获得用户确认。

### GitHub 推送网络排查

- 本地 `git commit` 成功但 `git push` 报 `Failed to connect to github.com port 443`、`Recv failure: Connection was reset` 时，通常是 **Git CLI 网络链路问题**，不是 GitHub 权限问题。
- 先检查状态：`git status --short --branch`。若显示 `main...origin/main [ahead 1]`，说明本地提交已存在，只是还没推到远端。
- 若浏览器能访问 GitHub，但 Git CLI 不能访问，优先检查本机代理。常见 Clash Verge/Mihomo 端口如 `127.0.0.1:7897`。
- 可用临时代理推送，不改全局 Git 配置：
  ```bash
  git -c http.proxy=http://127.0.0.1:7897 -c https.proxy=http://127.0.0.1:7897 push origin main
  ```
- 在 Codex 受限环境中，若代理 `ls-remote` 能读取远端，但 `push` 无输出退出，或 Git Credential Manager 报 `Unable to persist credentials with the 'wincredman' credential store`，说明网络已通、失败点在 Windows 凭据访问。应在用户确认后使用系统级执行权限重试同一条临时代理命令；不得改用明文凭据存储、向用户索要 Token，或修改全局 Git 代理。
- 若系统级授权在命令启动前报 `Unknown parameter: input[...].namespace`，这是 Codex 授权审查通道故障，不是仓库或 GitHub 配置问题。停止重复尝试，重启 Codex 并直接以本仓库为工作区恢复任务，再重新核对 `ahead` 状态后推送。
- 没有已配置 SSH key 时，不把 SSH 作为 HTTPS 推送失败的自动回退方案。
- 推送成功后确认：`git status --short --branch` 不再显示 ahead，`git log -1 --oneline --decorate` 中应同时出现 `HEAD -> main, origin/main`。
- GitHub Pages 发布还需验证线上结果：文章 URL 返回 HTTP 200，且页面正文或标题包含本次文章的唯一标题。远端分支同步不等于页面已刷新完成。

---

## 八、博客内容规范

本节保留站点层面的约束；博客任务先读 `tools/blog/governance/README.md`，再按阶段读取唯一责任文件。字段语法、视觉规格、流程和执行命令不在本节另维护一套。

### 内容源稿与运行索引

- 最终 Markdown 是标题、摘要及 frontmatter 内容语义的唯一来源；`tools/blog/data/posts-meta.json` 是供首页、列表、分享和搜索资产读取的统一派生运行索引。主页和列表通过 `fetch` 读取索引，不在 HTML 内联重复文章数组。
- 未发布唯一工作稿维护在 `drafts/blog/<slug>.md`。正式发布获准后迁移为 `docs/blog/<slug>.md`，同步运行索引并生成 `tools/blog/posts/<slug>.html`，不保留两份可编辑正文。预览按 `blog-preview-release-spec.md` 隔离构建，不为让生成器通过而把草稿加入正式索引。
- 历史文章可能存在 HTML 与 Markdown 不一致，禁止批量从旧 Markdown 重新生成并覆盖已发布 HTML。
- 主页与 Blog 列表保持纯文字；单篇图片只在文章页、分享元数据和结构化数据中使用，不为列表增加封面或缩略图。

### 字段、taxonomy 与分享文案

- 完整 frontmatter、字段来源、视觉声明及确定性同步契约由 `tools/blog/WRITING_GUIDE.md` 维护。写作阶段确定 `category / tags / topics / concepts / share_quote / relations`，发布端仅校验和同步，不重新选择语义字段。
- `summary` 来自标题下唯一 Markdown blockquote；`share_quote` 在写作阶段选定并保存在 frontmatter，必须真实来自最终正文。摘要、分享句的职责和选句标准遵守 Writing Guide；分享句不替代摘要，也不进入 SEO 或 RSS。
- category、tags、topics、concepts 的合法词义和选用规则以 `tools/blog/data/blog-taxonomy.json` 为唯一源；按文章核心问题分类，不因作者职业、公司数量或标题关键词套类。
- `concepts` 只用于历史语义召回，不进入前台、SEO，也不能据此推导显式关系。文章页「继续阅读」按 Writing Guide 和共享运行时计算；未来关系不得回写历史正文。

### 博客图片契约

- 当前新文章及尚未首次完整预览文章的开篇独立首图要求、位置和作者例外按 Blog SOP 与 `tools/blog/VISUAL_GUIDE.md` 执行；OG 分享封面不能替代正文首图，历史已发布文章不自动追补。
- 其他正文图片按阅读任务选择，不设固定张数；封面按需声明，未声明封面时使用默认分享图，与正文首图是否存在独立。
- Markdown 正文图的路径、alt 和 caption 必须与对应视觉声明一致；预览资产、实际呈现和公开白名单按当前预览契约核验，不公开整个草稿目录。
- 素材许可、SVG 与栅格图的制作方式、规格和检查由 Visual Guide、Writing Guide 及当前脚本维护。机器校验、实际页面视觉验收分别记录；脚本通过不替代图意、清晰度和移动端检查。

### 历史文章两阶段检索

- 按 Blog SOP 先保留独立研究起点，再按 `tools/blog/WRITING_GUIDE.md` 的「历史博客滚动检索与复用」读取 `posts-meta.json` 的 `title`、`summary`、`concepts`、`topics`、`tags` 与 `category`，形成高相关/潜在相关/弱相关候选池；出现实质论点、机制、边界或案例变化时动态重搜，正式大纲前完成最终覆盖扫描。
- 已发布文章以 `docs/blog/<slug>.md` 为编辑与生成源；判断历史发表事实、引用资格或观点冲突时，正文按“线上正式页 → 仓库 HTML → Markdown”读取。禁止为了检索而批量重新生成或补写历史源稿。
- 命中元数据不等于应引用。只有核心问题、因果机制、观点延伸/修正、可复用框架、直接证据或读者需要理解的观点连续性成立时，才在新文章中引用旧文；共享关键词、分类、公司或模型名称，以及仅为增加内链的需求均不足以构成引用理由。

### 搜索元数据与发现资产

- 正式发布后的 `posts-meta.json` 为 canonical、description、JSON-LD、OG/Twitter、RSS 与 sitemap 提供统一运行数据，由脚本派生这些资产，不在文章中维护重复数据源。已声明的封面用于对应分享元数据；无封面时回退全站默认图。
- 正式发布按 `tools/blog/WRITING_GUIDE.md` 与 `.agents/skills/publish-blog/SKILL.md` 执行源稿同步、生成、检查和发现入口核验；隔离候选及公开预览按 `blog-preview-release-spec.md` 执行，不提前进入首页、正式索引、搜索、RSS 或 sitemap。公开预览与正式发布分别取得明确授权。
- `summary` 是确定性提取和同步字段，发布端不得二次创作。发布须完成当前脚本与 public-dist 校验，并核验桌面/移动、浅色/深色及图片加载失败状态；机器检查不能替代实际页面与线上结果。
- 未来更换搜索资产与自动生成页面 head 使用的域名，只修改 `scripts/site-config.js`，再运行 `node scripts/generate-search-assets.js --write`；该命令会同步入口页、文章 head、`robots.txt`、`sitemap.xml` 与 `feed.xml`。正文中的显式链接不在生成范围内，仍需按内容语义单独核对。
- 现有元数据只有月份，不伪造精确 `pubDate`、`datePublished` 或 `dateModified`。
- Search Console、Bing Webmaster、自定义域名和账号验证 token 属于后续人工步骤；`robots.txt` 当前不区分 GPTBot 等 crawler。
- 8 个公开工具页（Agent Hub、AI Insights、ASCI、ESOP Extractor、Radar、Service Agent、Stock、Trends）的标题、description 和收录范围集中维护在 `scripts/site-config.js` 的 `toolPages`；生成器负责 canonical、Open Graph、Twitter Card 与 `WebPage` JSON-LD。新增工具必须先审核是否公开，再显式加入配置，禁止递归扫描整个 `tools/`。
- Sitemap 仅包含首页、博客归档、metadata 中的正式文章及上述显式工具白名单；旅行页、开发页、候选预览和其他未筛选资源不得因目录存在而自动进入。
- `llms.txt` 从站点配置、`posts-meta.json`、`featured-posts.json` 和显式 `publicProjects` 生成；公开 GitHub 项目必须逐项确认后加入，禁止自动枚举账号仓库。其用途是内容导航，不代表搜索排名或模型引用保证。
- 博客归档的源 HTML 保留 JavaScript 增强；仅 public-dist 构建将 metadata 渲染为 5 篇精选、首屏 10 篇普通文章和完整 `<noscript>` 后备链接。标题、摘要、分类和标签须转义；不维护第二份手工文章清单。
- 相关检查：`node scripts/generate-search-assets.js --check`、`node scripts/check-search-foundation.js`、`node --test scripts/blog-archive.test.js scripts/search-foundation.test.js scripts/llms-index.test.js scripts/public-dist.test.js`、`node scripts/build-public-dist.js --out dist/smoke`、`node scripts/check-public-dist.js --out dist/smoke`。

### 分类原则

分类词义与边界统一读取 `tools/blog/data/blog-taxonomy.json`，按核心问题和正文证据选择；叙事视角、第一人称或教程形式不自动决定分类。发现词义缺口或需要变更时，按 Blog SOP 的 taxonomy change 流程处理，不在本节扩展第二套词典。

### 目录导航
- 目录服务于读者建立论证地图，不是正文标题的逐条镜像：所有核心 `h2` 作为一级目录；只有可独立跳转的关键 `h3` 才作为可折叠二级项。
- 参考资料、附录和协作要点等辅助区块默认不展开二级目录，避免与正文论证争夺侧栏注意力。
- 参考资料是默认收起的辅助信息层：标题按钮显示“展开 N 条来源”，让读者先看到其后的「继续阅读」；点击、键盘操作或通过目录/URL 锚点跳至该标题时才展开全部来源。语义结构由文章维护，紧凑字号、行距、链接状态、展开状态和浅深色呈现统一由 `tools/blog/article-runtime.js` 维护；不得为历史文章批量重写正文或在新文章复制局部样式。
- 目录文字可压缩正文标题，但必须保留同一核心概念；正文使用一级编号时，目录必须保留相同编号。详细结构和交互规范见 `tools/blog/WRITING_GUIDE.md`。
- 双栏文章的返回入口使用 `.top-bar { position: sticky; top: 16px; }`；桌面端 `.toc-wrap` 使用 `top: 72px`，为该入口留出间距。小于 800px 时目录隐藏、顶部入口改为 `top: 8px`。

### 博客双主题规范
- 列表页和文章页 CSS 均**自包含**（不依赖 style.css 变量名）
- **列表页**：`:root`（浅色默认）+ `[data-theme="dark"]`（深色覆盖），切换按钮在左侧导航栏底部
- **文章页**：`:root`（深色默认）+ `[data-theme="light"]`（浅色覆盖），自动同步列表页设置（无独立切换按钮）
- 主题状态持久化到 `localStorage` key：`blog_theme`（`'dark'` = 深色，`''` = 跟随系统浅色）
- 列表页初始化逻辑：先读 localStorage → 无则读 `prefers-color-scheme`
- 文章页初始化逻辑：读取 `blog_theme`，`'dark'` 则深色，否则浅色
- CSS 变量命名体系：`--text-1/2/3`、`--clay`、`--clay-soft`、`--font-serif`（详见 WRITING_GUIDE.md）

### 本地开发注意
- `fetch` 在 `file://` 协议下因 CORS 失败，需用 HTTP server：`python -m http.server 8080`

## 九、公开内容可信度与生成物规范

1. **静态客户端不承载服务端秘密**：公开静态文件和 workflow 不得把 Secret 注入浏览器可读取的产物；发现后先用只读检查记录，架构修复进入有 HITL 的安全 Track。
2. **不可信文本不直接注入 HTML**：外部输入、模型输出和远端数据进入 DOM 前必须追踪来源；优先 `textContent` 或 DOM API，确需 HTML 时使用经过审查的 allowlist。
3. **公开指标必须可解释**：任何数字指标必须声明 `kind`、定义、来源和日期；`target`、`proxy`、`offline-measured`、`production-result`、`external-research` 不得混用。
4. **Mock 边界前置**：Demo 必须在首次交互位置明确真实部分、Mock 部分和限制，不能把脚本输出、示例数据或目标值表述为生产结果。
5. **生成物必须可检查**：每个公开生成物应有唯一源、默认无写入的 check 路径、限定 candidate 输出和显式 `--write` 替换流程；不得通过批量重生覆盖历史发布物。
6. **Skill 创建门槛**：只有已经重复至少三次、步骤稳定且可复用的流程才创建新项目 Skill；其余经验先留在 handoff 的候选区。

## 十、Skill 管理规范

### 目录结构

```
.agents/skills/
├── <name>/
│   └── SKILL.md        # canonical source：含 frontmatter 的 skill 定义
└── ...
.claude/skills/         # Claude 兼容层，优先使用 Junction
skills-lock.json        # 系统级 skill 哈希锁（不要手动编辑）
```

### SKILL.md frontmatter 格式

```markdown
---
name: skill-name
description: 一句话描述，会显示在 Skill 列表里，要准确反映触发场景
type: workflow
---

# Skill 标题

...
```

### 关键规则

1. **目录结构固定**：`<name>/SKILL.md`，不允许根目录裸 `.md` 文件
2. **frontmatter 必须完整**：缺少 `name`、`description` 或 `type` 时 skill 可能无法被正确识别
3. **路径兼容 Windows**：shell 命令中禁止 `/tmp`，统一用项目内路径（如 `tools/.design-tmp/`）
4. **系统级 skill 不手动改**：`adapt/animate/audit` 等 17 个 impeccable skill 由 `skills-lock.json` 管理
5. **skill 与规范同步**：新增规范后，检查相关 skill 是否覆盖（反之亦然）；变更时同步更新 CLAUDE.md 的「Skill 管理」表格

### 新增项目级 Skill 流程

1. 在 `scripts/repository-policy.json` 的 `projectSkills` 中登记名称
2. 创建 `.agents/skills/<name>/SKILL.md`，写完整 frontmatter + 内容
3. 运行 `powershell -ExecutionPolicy Bypass -File scripts/sync-agent-context.ps1 -Write` 生成或更新 `.claude/skills/` 兼容副本
4. 同步更新 AGENTS.md 和 CLAUDE.md 的「Skill 选择树」与「Skill 管理」表格
5. 运行 `node scripts/check-repository-policy.js` 和只读的 `scripts/sync-agent-context.ps1` 检查

---

## 十一、待办：未来规范扩展

- [ ] 响应式断点标准化（目前仅 768px 一个断点）
- [ ] 图片资源优化规范（WebP 格式、尺寸限制）
- [ ] 无障碍可访问性规范（ARIA 标签、键盘导航）
- [ ] 扩展部署目标规范（当前 GitHub Pages 已按 `docs/repository-policy.md` 管理）
