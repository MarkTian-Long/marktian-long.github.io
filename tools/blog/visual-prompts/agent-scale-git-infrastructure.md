# Visual Prompt Packet — agent-scale-git-infrastructure

## 认知回顾 · 2026-12-20

[页头「认知回顾」](https://marktian-long.github.io/tools/blog/posts/agent-scale-git-infrastructure.html) · [完整发布稿](https://github.com/MarkTian-Long/marktian-long.github.io/blob/bb1c332b20c9ab583b90d0a1df1709e7cc71b120/docs/blog/agent-scale-git-infrastructure.md) · [当前成图](../../../assets/images/blog/agent-scale-git-infrastructure/knowledge-review.webp) · [原制作记录](https://github.com/MarkTian-Long/marktian-long.github.io/blob/bb1c332b20c9ab583b90d0a1df1709e7cc71b120/tools/blog/visual-prompts/agent-scale-git-infrastructure.md)

本次只更新已发布文章的独立回顾图。正文和文内配图沿用。下列输入记录对应更换图注前的原稿。

### 全文输入与图面校订

- 文章 `docs/blog/agent-scale-git-infrastructure.md`，commit `bb1c332b20c9ab583b90d0a1df1709e7cc71b120`，blob `931cf5697c329047b8dbb4fbda5b124a9205602c`。由第 11 行一级标题至第 179 行参考资料末一次按原文输入，保留 Markdown、图注、表格和链接，排除 frontmatter。目标为页头认知回顾 `assets/images/blog/agent-scale-git-infrastructure/knowledge-review.webp`。
- 唯一参考图（图 1）`assets/images/blog/gpt-6-3-astra/knowledge-review.webp`，SHA-256 `f65ef8d6a9acdaad8a8773ecd4084bcb0f942d52f34df806b72e7de6fa29d4a5`，已对照制作记录并作为图像参数实附。用其暖纸、深蓝、铜橙色、自然光、写实编辑插画和局部对比的图文层次与信息密度，不借用事实。独立单篇上下文，实际显式输入仅以下指令、本文和图 1，无法判断服务端隐含上下文，未发现他文论证混入。
- 首轮 image_gen 实际指令（末尾方括号仅代记原文，不是输入提示）。

```text
阅读下面从标题到文末的完整中文原文，独立创作一张读者可单独使用的「认知回顾图」。只输出成品图，横向 4:3，尽可能高分辨率。全文是唯一内容源，请读完后自主决定场景、组织和阅读动线，让人一眼看出作者在问什么、判断是什么、判断怎样得出，放大后能查证关键依据和适用条件。用局部图解画出动作、差异、前后对照，保持证据与对象就近对应，不要平铺章节摘要。不要画仿真证据、伪造产品截图或装饰性小字。
唯一所附参考图仅用于视觉质感和信息密度。借鉴暖白纸深蓝字与少量铜橙色、自然光下有真实空间和材质的写实科技杂志插画、图解与中文排字融合的三级阅读层次。保留这种丰富的图解，适度减密，以准确有力的简体中文短句代替冗长段落，加大主干字号，缩到手机宽也能看到主要判断。逐字写对、无乱码。不要照搬参考图的内容、人物、场景、布局或论证。
以下是唯一内容源的全文原文。

[docs/blog/agent-scale-git-infrastructure.md 第 11–179 行原文]
```

- 生成一次，候选 PNG 1448×1086，SHA-256 `81e96a0431299f392abbd27f6f40e2dde252c91ce68e2b22461ef981130b45b9`。原位使用 Sharp 合成精确排字和图标，保留上方办公场景、传统开发与在线并发读写、用旧和建新的天平、三家对照及下方两处机制图、元与分示例、右下三个并列判断分支。覆盖办公室墙面生成的厂商标识，改用分支示意。首轮重复标题及细字压缩，重排简短文字，明确多数团队条件、部分建设成本可能下降、跨分支一致性限制及部署前验证。清除残字并修复天平前的箭头。未进行整图重排，未另调生图。
- 成品 WebP 1280×960，254558 字节，SHA-256 `825b33bd8e01b25e08febca945e56bbbec690cfd4d9844311d1cee42feb41cc9`。制图者已检查 334 像素缩图和原大导出图。缩图突出多数团队仍够用和极端负载下先看瓶颈，细部表格与数字需放大。逐区核对保留字、重排字与箭头。Anthropic 2026 年 5、9 月每日合并约 2500 项、超 3 万项，自动测试每日取代码约 2500 万次，未当成一般团队指标。按正文核对 Scion 重建与 Pando 保留 Git 用法、Rubicon 在 2026 年 11 月 11 日为有限私有预览。研究中提交约增 240%、发布约增 30% 的关联限定为非随机、未同行评审。接口单位案例是假设，两项局部验证通过仍可能在联调时出错。三条改造路径按瓶颈选择，不是次序。

### 独立盲读与正文复核

适屏可见多数团队仍能沿用 Git，遇到极端并发先找瓶颈。放大后能区分每天合并的变更与测试取码次数。接口从元改成分、下游仍按元计算，说明合并后还要联测。若持续集成出现排队，先分别测量取码和测试的耗时。

### 最终登记

- 替代文本为「多个在线 Agent 反复读写和测试。对照 Scion 重建内部系统、Pando 改造后台和 Rubicon 分阶段迁移。金额单位冲突说明合并后仍需验证。」
- 图注为「AI 生成示意图。办公场景和金额例子均为演绎。高并发拖慢交付时，先找出瓶颈，再比较兼容性、迁移风险和全周期成本。三家方案的对照不代表性能排名。」
- 正式文件为 `assets/images/blog/agent-scale-git-infrastructure/knowledge-review.webp`，WebP 1280×960，254558 字节。SHA-256 为 825b33bd8e01b25e08febca945e56bbbec690cfd4d9844311d1cee42feb41cc9。
- 本地浏览器验收通过。以 1280×900 和 360×844 两个视口检查明暗主题，页头入口点击前不请求图像，打开后核对图片字节、替代文本、图注和原图地址。适屏无溢出，手机放大可滚动查看边角，复位、关闭、焦点返回和键盘退出均正常。
