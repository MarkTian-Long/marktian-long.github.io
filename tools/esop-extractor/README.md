# ESOP 股权激励数据工作台

## 功能描述

静态 HTML 和原生 JavaScript 实现的股权激励数据提取、复核和跨公司对标演示。默认入口为内置双公司批次，也可独立处理单份材料。系统预置虚构原文、模拟提取结果、错误和建议，浏览器执行证据定位、字段校验、修正记录、比例复算、变更失效及底稿生成。默认体验不读取 PDF 正文、不调用模型、不自动保存结果。

## 体验路径

- **提取与复核**。双公司批次 → 开始模拟提取 → 复核甲的预留股份 → 对照材料原句与模型引文 → 采用原文中的 80,000,000 股。误引的已授购股权 60,000,000 份留在历史错误记录，缺少换算关系时不把份当股。
- **对标表**。确认发行后预留数量仍为 8,000 万股的补充说明 S1。甲按 10 亿股换算为 8%，乙直接披露 9%，并以 4,500 万股 ÷ 5 亿股交叉核验。切到仅直接披露时甲待核，无需完成其余无关字段。未核实的试算不得复制为正式底稿。
- **关联复核**。预览甲的股本变更 → 保存为待核 → 采用替代公告 A2 → 撤回新依据 → 重新确认原值。只有 A2 生效且对应本次发售，8.5 亿股才可用于正式换算。甲变为约 9.41%，领先约 0.41 个百分点。撤证后重新暂停比较。乙和无关授予记录保留。
- **单份材料提取**。可选标准、缺失／歧义、逻辑冲突样例。冲突样例的材料市值为 170 亿元，模型引文为 173 亿元。单份用户可直接核验和导出当前结果。切换材料会结束当前任务，废弃旧回调和导出入口，请先保留需要的底稿。
- **质量评估**。原始引文匹配、原始异常、人工复核历史和当前有效值告警分开。错误案例按本轮历史记录展示，三样例评估与新增批次相互独立。
- **模型与方法**。保留模型设置、同义词映射和 Prompt 预览。选择自定义 API 后仅开放单份文本，须核对外发目标并主动发送。

## 数据与状态边界

双公司样例 `esop-batch-v1` 在 `app.js` 中构造，每家公司一项计划。甲复用标准样例的基础字段并单独注入错误，乙及补充说明、股本更正公告为虚构材料。单份与批次不共用可变结果。每次启动批次均产生独立编号。规则依据当前批次有效字段、审核状态和当前证明重算，历史记录不替代有效证据。重新提取本公司对比相同材料的字段及引文，保留未变化字段的复核。底稿副本带批次与版本，不会自行更新。页面内存不构成跨会话数据库。

## 核心设计亮点
- **三个版本化夹具**：`standard`、`missing-ambiguous`、`logical-conflict`，分别覆盖正常、缺失/歧义和跨字段冲突。
- **指标语义分离**：模型自报高置信占比明确标为 `proxy`；“准确率目标 ≥95%”只有在离线标注评估后才可称为测量值。
- **证据三态匹配**：每个 source 都显示 `exact`、`partial` 或 `missing`，不再用不可核查的虚构页码代替来源；`partial` 至少需要足够长的连续片段，并满足数字/币种/单位或多个语义锚点，不能靠任意短重合。
- **独立复核记录**：人工修正只生成 effective value，不覆盖原始 value 或 confidence；复核包含状态、根因、修复对象和回归结果。
- **跨字段规则校验**：同单位数量检查、份股换算风险、行权价异常、日期倒置、数值冲突和来源缺失仅作提示。
- **Bad Case 回归导出**：导出原始/有效值、原始 confidence、证据、版本号、根因和 regression 状态，便于后续迭代。

## 字段体系
| 分组 | 字段数 | 说明 |
|------|--------|------|
| 公司基本信息 | 11 | 股票代码、上市日期、发行价、股本等 |
| 股权激励计划 | 10 | 计划名称、ESOP股比、行权价格等 |
| 授予信息 | 10 | 被授予人姓名、岗位、授予股数、归属安排等 |

## 模型配置

工具支持两种模式，在「模型配置」面板切换：

| 模式 | 说明 |
|------|------|
| 系统默认 | Demo 模式，返回模拟提取结果，无需 API Key |
| 自定义 API | 当前页面输入 Key / Endpoint / 模型名，兼容 OpenAI Chat 格式接口；只允许 HTTPS，HTTP 仅限明确 loopback |

### 自定义 API 使用边界
自定义 API 的自由文本和 Bearer Key 只会发送到用户确认的准确 origin；Key、Endpoint、模型、输入和结果只保存在当前页面内存，关闭页面后即清除，不会写入 localStorage/sessionStorage。Endpoint 变化会清除 origin 确认；请求不会跟随重定向。接口需要返回完整的 `companyBasic`、`esopPlan`、`grantees` 字段形状，每个字段包含 `value`、`confidence`、`source`。自由文本最多 200,000 字，授予对象最多 100 条；`value` 只接受有限长度的字符串、数字、布尔值、null 或最多 50 项的一层标量数组，source 最多 500 字符；响应体流式读取最多 1,000,000 字符，达到上限会取消读取并进入脱敏错误态。公开页面不会加载 `config.local.js`，也不会内置或部署注入真实 Key。API 错误只显示一次脱敏后的可操作类别。

浏览器跨域请求会触发 CORS 预检；自定义接口必须允许当前页面 `origin`、`POST`、`Content-Type` 和 `Authorization`，否则页面会显示网络 / CORS 类提示。若浏览器禁止 localStorage，页面仍可继续运行，并只提示模式偏好无法保存。

### 离线评估工件

页面使用 app.js 内置的三份合成样例计算独立基线。下列版本化工件供测试核对，新增对标批次不写入这些文件。

```
tools/esop-extractor/data/
├── depth-inputs.json                 # input 文本
├── depth-gold.json                   # gold 标注
├── depth-candidate-predictions.json  # candidate prediction
└── depth-evaluation-meta.json        # reviewer、fixture hash、评估脚本版本、日期
```

当前工件版本为 `esop-depth-artifacts-v1`，评估脚本版本为 `esop-eval-v2`。字段值 exact match 的分母覆盖全集字段，gold 为 null 的正确空值也计入；注入值会被扣分。页面中的合成评估 仍只代表这 3 个合成夹具，不代表真实招股书准确率。

## 文件结构
```
tools/esop-extractor/
├── README.md           # 本文件
├── index.html          # 页面结构与样式
├── app.js              # 交互、Prompt 与演示数据
├── data/               # 独立版本化 input / gold / candidate 评估工件
└── config.example.js   # 历史配置示例（运行时不会加载）
```

## 浏览器存储边界

当前实现只持久化安全的模式偏好；不会自动持久化结果或敏感配置。启动时只检查旧版 key 是否存在，并提示用户主动选择加载或清除。

| Key | 内容 |
|-----|------|
| `qiuzhi_esop_apimode` | 当前模式（`default` / `custom`） |
| `qiuzhi_esop_last_result` | 旧版结果 key，仅在用户主动点击“加载到本会话”时读取 |
| `qiuzhi_esop_apikey` / `qiuzhi_esop_endpoint` / `qiuzhi_esop_model` | 旧版敏感 key，仅提示存在；不会自动读取、上传或删除 |

## 输入模式
| 模式 | 说明 |
|------|------|
| 文本输入 | Demo 模式选择夹具并使用合成文本；自定义 API 模式才会把自由文本发送到用户确认的接口 |
| 上传 PDF（Demo）| 只展示真实文件名、类型和大小，返回标准夹具；不读取 PDF 内容、不推断页数 |

## Bad Case 标注与导出
提取结果中每个字段均可点击「复核」进行标注：
- **复核状态**：已接受、已修正、未解决；原始字段永远只读。
- **错误类型**（多选）：数值/内容错误、缺失、过度自信、来源错误、歧义、逻辑冲突、其他。
- **修正值**（选择已修正时必填）：只影响 effective value，不覆盖原始值或原始 confidence。
- **根因 / 修复对象 / 回归结果**：用于独立复核和 Bad Case 回归追踪。

产生错误记录后，可从当前结果或「质量评估」导出错误案例。以下为部分字段示例。

```json
{
  "promptVersion": "esop-prompt-v2",
  "schemaVersion": "esop-schema-v2",
  "cases": [
    {
      "path": "esopPlan.exercisePrice",
      "section": "esopPlan",
      "field": "exercisePrice",
      "originalValue": "港币15.50元/股",
      "effectiveValue": "港币16.00元/股",
      "originalConfidence": "high",
      "errorTypes": ["value_wrong", "overconfident"],
      "rootCause": "overconfident",
      "repairTarget": "schema",
      "regression": "not-run",
      "source": "行使价为每股港币15.50元",
      "promptVersion": "esop-prompt-v2",
      "schemaVersion": "esop-schema-v2",
      "markedAt": "..."
    }
  ]
}
```

## 维护指南
- **真实模型接入**：优先设计服务端代理；不要向静态页面或 Pages artifact 注入 Key。若保留自定义 API，必须继续执行 HTTPS/loopback、origin 确认和脱敏错误边界。
- **修改交互或演示数据**：编辑 `app.js`；页面结构或样式编辑 `index.html`。
- **修改字段 / Schema / Prompt**：同步更新 `FIELD_LABELS`、`DEPTH_USER_PROMPT_TEMPLATE`、版本常量和对应测试。
- **修改同义词映射**：更新 `SYNONYM_MAP` 数组，并确认 Prompt 预览仍显示版本化约束。
- **迭代优化流程**：夹具运行 → 证据匹配 → 规则检查 → 独立复核 → Bad Case 导出 → 回归验证。

## 专属回归

从仓库根目录运行 `node --test scripts/esop-extractor-depth.test.js scripts/esop-extractor-depth.browser.test.js`。浏览器用例需要已有的 Playwright 和 Chromium，支持通过 `PLAYWRIGHT_EXECUTABLE_PATH` 指定可执行文件。HTTP 服务只监听本机回环地址，模拟接口不连接第三方。可选设置 `ESOP_VISUAL=1`，将双端状态截图写入当前工作树的 `.codex-tmp/`。

集成入口为 `[data-demo-workspace="esop-extractor"] [data-demo-start]`。默认提取后 `#outputContent` 可见，`#reviewReserve` 启动纠错。单份流程先点 `#singleMode`，再选 `[data-scenario-id]` 和 `#extractBtn`。
