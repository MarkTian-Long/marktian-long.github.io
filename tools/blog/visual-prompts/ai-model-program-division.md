# 当 AI 成为软件的一部分，模型与程序应该怎样分工？

MarkTian-Long/marktian-long.github.io · main · ai-model-program-division · 2026-12-18
- 唯一稿 `drafts/blog/ai-model-program-division.md`，本轮起点 c70396ceb657165e1a4bdc336dbb1af2af2599c9，blob 64070068a6d283a21e42949c44612324b069af06。
- 记录 `tools/blog/visual-prompts/ai-model-program-division.md`，预览 https://marktian-long.github.io/tools/blog/previews/ai-model-program-division.html
- Complete。每张图启用全新无历史 agent，不传其他图。每图初始一次，必要时一次定向修订。手工纸雕、暖白与深青配朱橙、左上侧光。均为概念隐喻，无参考图，无生成文字、数据、界面或现场。回顾由正文三问表承担。

## Image 01 — two-intents
- Accepted · inline · 摘要分隔线后。原 `assets/images/blog/ai-model-program-division/ticket.svg` 移到第一章解释信息丢失处，首图突出一单两诉，避免提前给答案。目标 `assets/images/blog/ai-model-program-division/two-intents.webp`。
- 一张工单上同时保留两项诉求。两个标记不能分为两张工单。
- Final Prompt / Actual Prompt echo（逐字一致）

> 生成一幅独立横版 16:9 编辑插画，近景俯视一只敞开的深青色纸质信封，从中伸出唯一一张象牙白客服工单，工单上并排夹着两枚醒目的大号纸质标记，一枚朱橙色带硬币和回转箭头的浮雕图标表示请求退款，一枚深青色带盾牌和问号的浮雕图标表示质疑扣款授权。两枚标记同等醒目，明确附着在同一张纸上，主体略斜横贯画面中央，四周留足裁切余量；手工分层纸雕，微露纸纤维，左上方暖光投下真实短阴影，浅米白工作台，克制、利落。除指定的图形符号外无任何文字数字，禁止品牌、人物、界面、网页、拼贴或流程图。


- 2026-12-18，image_gen，独立无历史会话，调用一次，未传参考图。原图 1672×941 PNG，以 prepare-blog-image.js 转为 1280×720 WebP，质量 82，130078 B。SHA-256 `93ea4c2b8c9cf0332630ba72fca3f5e0277db900aa0362ede58e64d7aea396f1`。
- 同一张纸、两枚独立图标，信封下缘自然出画，主体未裁切。 硬性门、语义和资产通过，无串图，无需修订。任务、层级、构图、表现、一致性、尺度 3/3/2/3/3/3。通过候选网页显示门，Accept。
- 登记 同一张工单上夹着退款和质疑扣款授权两枚标记。 图注为“客户发来一条消息，提出了两件事。AI 生成概念示意。”

## Image 02 — selected-window
- Accepted · inline · 第四章解释事后挑选七天之后。新增 `assets/images/blog/ai-model-program-division/selected-window.webp`。
- 被挑出的七天与原本存在的其他日期同框。只说明选择，不表示真实实验数值。
- Final Prompt / Actual Prompt echo（逐字一致）

> 生成独立横版 16:9 编辑插画，俯视一张平铺的无字纸日历，暖白纸面上四排整齐的正方形日期格，每排恰好七格，细深青色格线清晰。一个有厚度的朱橙色空心长方形纸框只圈中完整的一排七格，框外其他日期格仍然清楚可见，视觉重点是从许多天里只挑这一周。手工分层纸雕，有纸纤维和左上暖光形成的短投影，深青色桌面，居中完整构图，四周留白，无文字、数字、图表数据、人物、品牌、网页或多图拼贴。

- 2026-12-18，image_gen，独立无历史会话，调用一次，未传参考图。原图 1672×941 PNG，以 prepare-blog-image.js 转为 1280×720 WebP，质量 82，97094 B。SHA-256 `d30cf379f34b1e1138a10d20228e7a82bd743cd30f677c1e5148a8079ecd0ebf`。
- 日历四行各七格，橙框中为第三排。格略宽于高，无影响阅读的偏差，不作数据证据。 硬性门、语义和资产通过，无串图，无需修订。任务、层级、构图、表现、一致性、尺度 3/3/2/2/3/3。通过候选网页显示门，Accept。
- 登记 四排日期格中，橙色纸框只圈出了其中一周，框外的日期仍然可见。 图注为“只看框里这一周，你能知道它是怎么被选中的吗？AI 生成概念示意，格数不代表某次实验的实际周期。”

## 当前工作稿与核验

- 修订后 Markdown blob `976c63396cb90a8408508252ffb69b4e8392c2dc`。原 SVG 保留在第一章，说明两种返回方式，说明文字同步区分返回和存储。
- [隔离候选浏览器检查](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/50230508360)。1280 与 390 像素、明暗主题，首图与正文图解码、尺寸和替代文本，三问表及参考资料检查。线上核验单独记录于本次交付。
