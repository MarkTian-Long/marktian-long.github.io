---
name: add-tool
description: 按项目规范添加新的嵌入式工具模块。当用户要添加新功能页面、新工具到网站时使用。
type: workflow
---

# 添加新工具

用户想添加的工具：$ARGUMENTS

## 执行步骤

### 第一步：理解需求
先向用户确认：
1. 工具名称（英文，用于目录名，kebab-case）
2. 工具功能描述（一句话）
3. 数据来源（手动输入 / JSON 文件 / localStorage）
4. 是否需要图表（ECharts）

### 第二步：检查现有代码
读取以下文件，了解现有模式：
- `index.html`：找到 `works-list` 区域（PM 作品 / 信息工具两组），理解直链卡片注册方式
- `tools/dashboard/index.html`：作为工具页面的参考模板
- `assets/css/style.css`：获取可用的 CSS 变量列表

### 第三步：创建工具文件

创建目录结构：
```
tools/<tool-name>/
├── README.md      # 必须
├── index.html     # 工具主页面
└── script.js      # 工具逻辑（如果 JS 较多）
```

**README.md 必须包含**：功能描述、数据来源、文件结构、维护指南

**index.html 要求**：
- 必须可独立在浏览器打开运行
- 样式自包含（不依赖主页面 CSS）
- 但风格与主页面一致（暗色系、毛玻璃卡片、同款字体）
- 使用 CSS 变量时需在工具内部 `:root` 重新定义

**localStorage Key 格式**：`qiuzhi_<toolname>_v1`

### 第四步：在 index.html 注册

主页工具区采用 `works-list` 直链卡片模式，分两组：PM 作品（上）、信息工具（下）。在对应分组的 `<div class="works-list">` 中追加卡片：

```html
<a class="works-item" href="tools/<name>/index.html" target="_blank" rel="noopener">
  <span class="works-icon">[合适的 emoji]</span>
  <div class="works-body">
    <span class="works-title">工具名称</span>
    <span class="works-desc">一句话描述，突出核心能力</span>
  </div>
  <span class="works-arrow">↗</span>
</a>
```

### 第五步：验证清单
完成后逐项确认：
- [ ] `tools/<name>/README.md` 存在且内容完整
- [ ] 工具页面可独立打开（不依赖主页面）
- [ ] index.html 的 `works-list` 对应分组已添加直链卡片（`<a class="works-item" ... target="_blank" rel="noopener">`）
- [ ] 没有硬编码颜色值（使用 CSS 变量）
- [ ] localStorage Key 符合命名规范（`qiuzhi_<toolname>_v1`）
- [ ] 仅在已确认公开范围内登记 `scripts/public-dist-manifest.js` 所需的精确文件路径；运行 `cd scripts; npm run build:public; npm run check:public-dist`，并确认仓库文件策略通过。仅跟踪文件不等于已经部署。
- [ ] `<head>` 有 favicon 引用（`<link rel="icon" href="...">`）
- [ ] 新标签页打开（`tools/<name>/index.html`）验证功能正常
- [ ] 所有资源路径使用绝对路径或正确相对路径（避免 iframe 嵌套层级导致路径错误）
- [ ] 静态客户端不得加载 `config.local.js` 或向公开产物注入服务端秘密。若需要真实模型或受保护凭据，先设计服务端代理及最小权限边界并提交用户确认；不得自动修改 CI/CD、Secrets 或扩大公开范围。

### 第六步：告知用户
说明创建了哪些文件，如何在浏览器中查看效果。
