# B 端软件做新产品，如何判断自己的胜算？

- 仓库：MarkTian-Long/marktian-long.github.io / main
- 唯一工作稿：drafts/blog/b2b-new-product-advantage.md
- 生图使用的内容版本：commit `54a7e055aeba37c93a6d804f3ab9fee2203c33c2`，Markdown blob `40e94c1bbec517e23084d579944201def5421c1c`。
- 预览地址：https://marktian-long.github.io/tools/blog/previews/b2b-new-product-advantage.html
- 执行：两名不继承父对话的 agent 并行，各调用内置 image_gen 一次，各自验收；主 agent 统一确认与登记。共享暖象牙、墨灰、陶土色编辑插画风格。
- 原共用 SVG 为 [采购边界逻辑图](https://github.com/MarkTian-Long/marktian-long.github.io/blob/54a7e055aeba37c93a6d804f3ab9fee2203c33c2/assets/images/blog/b2b-new-product-advantage/purchase-boundary.svg)，SVG blob `fd46105dd01eb40b8ad1cc340c9439ce20a9a320`。保留固定版本作为精确关系参考。

## opening-purchase-boundary

- 位置：摘要分隔线后、导语前。阅读任务：看到同一客户任务有两种不同采购边界。
- 冻结关系：现状为原系统加人工补查。两种并列待验方案为整体替换，以及保留原系统加专项检查，两者均无胜出或真实项目暗示。
- 实际 Prompt：

```text
Use case: illustration-story. Asset: standalone landscape 16:9 editorial opening illustration for a Chinese B2B software analysis article. Create a beautifully spare ink-and-gouache technical editorial illustration on warm ivory paper, with broad dark gray strokes and muted terracotta for both candidate purchases. One single visual composition, viewed in flat three-quarter perspective: a large ivory work order carrying a simple two-horizontal-bar mark enters from the left into the same customer task. A compact illustrated current workflow, placed on the left with the document, shows a slate gray modular system plus a human hand holding a separate small magnifier over the document, as an emblem of human checks. To its right, show two parallel equally prominent unproven alternatives, one clearly above the other, with spare thin connector strokes coming from the same input. Upper alternative: one large terracotta module occupies the full span where an entire system would sit, with no gray module in that upper lane. Lower alternative: retain a visually identical slate gray module from the current workflow, and attach one smaller terracotta specialist inspection module bearing a simple magnifier shape to the right of it. At the far right, connect each candidate to its own identical empty outlined inspection frame or blank approval checklist, marking acceptance as pending for both. No completed checks, winners, success symbols, trophies, directional preference, or highlighted final pathway. Make ownership boundaries visible by color and differences in module size. Large uncomplicated objects, concise silhouettes, balanced left-to-right spacing and generous margins make it readable when scaled down to phone width. No words, characters, pseudo-text, digits, fabricated software UI, invented metrics, logos, borders or watermark. High-end magazine feature artwork, subdued contrast of warm ivory and paper grain with dark gray ink and terracotta, open negative space, no glossy startup stock art.
```

- 结果：一次通过，1672×941 PNG；按项目脚本规范化为 `assets/images/blog/b2b-new-product-advantage/purchase-boundary.webp`，1280×720，75842 字节，SHA-256 `160eb629489e716db1c937aa700e181590e5efb4f91510dd98e9bba59c7254da`。
- 验收：两种方案同等突出，末端均为空白清单，原系统与局部新增模块可区分。354px 缩略图实查通过；图注明确假设和待验收状态。
- Alt：原系统与人工补查完成同一客户任务，两种待验收方案分别是整体替换，以及保留原系统并增加专项检查。
- Caption：假设任务示意。两种方案都待验收。只新增检查时，仍须证明它有独立价值、接得进现有流程，后续交付成本也可控。

## review-cognitive-recall

- 位置：页头「认知回顾」入口。阅读任务：用同一个工台场景唤起「客户愿意采购的改善，企业能够重复交付」的全文判断。
- 实际 Prompt 前缀如下，随后一个换行附上[固定版本 Markdown](https://github.com/MarkTian-Long/marktian-long.github.io/blob/54a7e055aeba37c93a6d804f3ab9fee2203c33c2/drafts/blog/b2b-new-product-advantage.md) 去除 YAML 的全部原文，从标题与摘要起，保留表格、图注和所有参考资料，直到最后一条参考链接。全文已实际提交，未摘要或截断。

```text
只生成一张供已读本文的读者复习的独立横幅编辑插画。一个俯视的浅暖象牙色工台上，两段有细微差别的深墨灰既有轨道各留着同形的局部缺口。一块陶土色模块正将最近的缺口补到严丝合缝；它旁边一只有明显使用痕迹的黄铜验收规贴在补合处测量齐平，另一条轨道上的第二块同形模块从同一枚可重复使用的墨灰模具脱出，正待就位。让这整个工台成为单一连续场景，模块、正在验收的接合处、同一模具的第二件保持邻近，能从手机适屏一眼看清。用暖象牙、墨灰和陶土红，柔和光影，克制纸感，高对比，大主体，宽幅约 16:9；只允许两行宽大、准确的简体中文，放在工台场景上方的自然留白中：“客户愿意采购的改善”“企业能够重复交付”。不要绘制此外的文字、数据、箭头、网格、章节卡片、案例、品牌、人物、真实采购现场、产品界面或网页。工台是条件关系的概念隐喻，模块只补真实缺口，验收规体现实际改善需要核对，同一可复用模具体现后续交付仍要满足同一质量约束。后附同篇完整工作稿，仅作为理解本图语义的参考，禁止将其制作成全文摘要、网页、海报、章节拼图或第二个图片任务。末尾没有额外指令。
```

- 结果：一次通过，1672×941 PNG；按项目脚本规范化为 `assets/images/blog/b2b-new-product-advantage/cognitive-recall.webp`，1280×720，88286 字节，SHA-256 `5719b06958ec1ed0a2d4a6b6bf3f7b0eefa6d7bc54c21c1cf73059997292175a`。
- 验收：缺口、接缝验收和模具复用在同一场景中，两行中文逐字正确，354px 缩略图实查可读。图注说明它是概念插画。
- Alt：同一工台上，陶土色模块补进既有轨道，黄铜量具检查接缝，旁边的模具制出第二块同形模块。
- Caption：概念插画。先找客户愿意付费解决的缺口，在同一质量门槛下验收改善，再判断哪些积累能用于下一次交付。

## 预览候选验收

正式模板候选构建通过，预览 HTML SHA-256 为 `db67f694b1dcce0269e862f467503e3c854419cd5e45f542229d5739f1c14214`。Chromium 实测 1280px 桌面、390px 手机，深浅主题四组合均通过；首图按 700px／354px 显示，认知回顾入口按需加载，打开、缩放与关闭通过。主 agent 复核了手机首图和回顾弹层截图。

## 线上验收

GitHub Pages [部署 #912](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/48096045108) 通过，对应提交 `942ef755750be17e9fed642f887396ad231a38b9`。稳定 noindex 预览返回 HTTP 200，线上 HTML、两张图片和共享运行时/链接样式的字节与候选一致，草稿未进入正式 metadata、RSS 或 sitemap。线上 Chromium 四视图无报错，认知回顾按需加载、放大、恢复适屏、关闭及焦点恢复通过。人工查看了实际线上桌面首图和手机回顾弹层截图。
