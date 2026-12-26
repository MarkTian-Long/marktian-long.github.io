---
name: add-tool
description: 在个人网站新增可独立访问的产品原型或信息工具，按所属分组注册首页直链，并核对样式、证据、公开范围与构建结果。
type: workflow
---

# 添加新工具

用户希望新增的工具为 $ARGUMENTS。以下项目路径均从仓库根目录起算。

## 1. 确定用途和范围

先从用户要求和项目资料确认名称、英文目录名（kebab-case）、一句话用途、数据来源、是否需要图表及公开范围。信息充分时直接推进，只有影响功能、数据或发布范围的缺口才询问。

- 站内场景演示归「产品原型」，信息查找、研判或方案判断归「信息工具」。从 [首页维护手册](../../../docs/HOMEPAGE.md) 查阅分组与结构。
- 外部 GitHub 项目走[工具与工作流精选规范](../../../docs/github-resources-guidelines.md)，文章走[博客治理入口](../../../tools/blog/governance/README.md)。仅限本地开发的页面保留在公开入口与清单之外。

## 2. 选择参考页面

读 [CONVENTIONS.md](../../../CONVENTIONS.md) 的新工具接入规范、`index.html` 的 `#tools` 和目标分组的一份现有实现及 README。按实际任务选参照，例如信源筛选参考 [Radar](../../../tools/radar/README.md)，场景决策原型可参考[客服沙盘](../../../tools/service-agent/README.md)。

## 3. 创建独立页面

在 `tools/<name>/` 创建 `index.html` 和 `README.md`，按需放置私有样式、脚本与数据。README 写清用途、数据来源、文件结构、维护和验证方法。

- 以独立地址运行，设置 favicon，核对脚本、样式和数据路径。使用 CSS 变量，专用样式由工具自己维护，不依赖首页的 `assets/css/style.css`。
- 信息工具按[共用界面规范](../../../CONVENTIONS.md#信息工具的共用界面)复用暖白背景、深色文字、陶土色强调和标准控件。在私有样式之后加载 `../../assets/css/information-tools.css`，共用变量直接引用 `--it-*`。保留各页任务所需的操作区和数据提示。
- 现有四步导航适用于信源、信号、分析、方法四个已登记页面。新增独立工具不自动增加第五步，不把现有步骤标作自己的当前页。若明确调整研究路径，同步核对受影响页面、相对链接、当前步骤及跨页测试。产品原型保留场景所需布局。
- 仅在需要本地持久化时使用 `qiuzhi_<toolname>_v1` 格式的键，按项目规范处理备份和敏感信息。区分静态资料、历史快照、模拟与实测结果。
- 静态页面不得加载 `config.local.js` 或注入服务端秘密。涉及真实模型或受保护凭据，先设计服务端代理与最小权限边界并提交用户确认。不得自动修改 CI/CD、Secrets 或扩大公开范围。

## 4. 登记公开入口

只处理已经确认公开的工具。

1. 在「原型与研究」区（`#tools`）对应的 `.works-list` 中按[直链示例](../../../CONVENTIONS.md#3-在首页注册工具直链)添加 `a.works-item`。使用 `target="_blank" rel="noopener"`，按[证据结构](../../../docs/portfolio-evidence.schema.json)补全[作品证据记录](../../../docs/portfolio-evidence.examples.json)，将 `data-portfolio-id` 与记录 ID 对齐。区分实际能力与模拟部分，写清指标口径、证据、限制和核对日期。
2. 在 `scripts/public-dist-manifest.js` 逐项登记必要页面和运行资源，已有共用资源不重复登记。核对 `scripts/site-config.js` 的收录边界，按项目约定同步受影响的搜索资产。README、生成器和开发配置保留在发布产物之外。
3. 核对项目入口和对应 README。新增公开工具时，在 `scripts/works-tools-integration.test.js` 和 `scripts/works-tools-visual.browser.test.js` 中同步页面清单与数量，补上新工具的加载条件和行为断言。保留原有工具覆盖和私有案例断言。

## 5. 验证并交付

- [ ] 从网站根目录用 HTTP 打开独立地址。核对主操作、错误或空状态、资源加载、键盘焦点和数据边界，按[页面视觉复核](../../../CONVENTIONS.md#页面视觉复核)检查实际截图。
- [ ] 对已登记的公开工具，从首页新标签页打开并验证返回路径。改共用样式时复核四个信息工具；只改原型时检查对应场景，避免把研究导航套到原型上。
- [ ] 在仓库根目录运行 `node scripts/check-portfolio-evidence.js`、`node scripts/check-repository-policy.js` 和受影响的专属与集成测试。涉及公开资源时，在 `scripts/` 中运行 `npm run build:public` 与 `npm run check:public-dist`。默认构建目录须为空，已有产物时按照构建脚本的 `--out` 用法在新的空目录构建和校验。
- [ ] 向用户说明文件位置、访问方式、实际验证和限制。区分本地完成、公开构建和线上发布。推送与发布按项目权限执行，发布后检查实际线上入口。
