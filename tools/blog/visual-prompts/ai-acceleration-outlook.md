# 当智能开始扩张自身供给，价值会流向哪里？｜视觉制作记录

- slug: ai-acceleration-outlook
- repository: MarkTian-Long/marktian-long.github.io / main
- 唯一工作稿: drafts/blog/ai-acceleration-outlook.md
- planned preview: tools/blog/previews/ai-acceleration-outlook.html（首次公开部署未获授权）
- 共用视觉：暖米白 #faf9f5、深海军蓝 #080c18、陶土橙、支撑蓝；不伪造事实。

## opening-forecast

- 位置：摘要分隔线后、无编号导语前。
- Brief：为历史预测可信度提供量级入口，不把整个数据中心与单一训练集群写成同口径实测。
- 来源：https://situational-awareness.ai/racing-to-the-trillion-dollar-cluster/ 与 https://epoch.ai/data/ai-data-centers/directory/colossus-2 。
- 源图/目标资产：assets/images/blog/ai-acceleration-outlook/opening-forecast.svg
- alt：2024 年预测的 2026 年最大训练集群约 100 万 H100 等效算力，与 2026 年 Colossus 2 整个数据中心约 147.5 万 H100 等效算力的量级对照
- caption：据阿申布伦纳 2024 年预测表及 Epoch AI 2026 年 11 月 23 日设施估算自绘。两者数量级接近，但设施汇总并不等于单一同步训练集群。
- Final Prompt：不适用；确定性真实数值比较，0 次生图。1280×720，项目自制。
- 2026-12-06：复核新导语仍以同一历史量级作为阅读入口，保留原图（blob 47270efc7d70f6a2b3b5e7e46b2bd1aff7c4f666）。重新用相同字节（Git blob SHA 一致）渲染 720px 和 340px，实际查看 340px 图，数值、对象及不同口径限定可读，无裁切；页面复核仍待验。

## rd-feedback-loops

- 位置：第二章“两条研发反馈为什么会改变生产能力”的信件机制说明之后。
- Brief：把被引用的两种反馈关系就近呈现，读者不必跳出文章理解机制；算法与物理反馈分开标识，预测边界不得丢失。
- 来源：腾讯科技 2026-11-29 报道第一节所附《The Two Loops of RSI》（上传的同文 PDF 第 3 页图、第 4 页图注及正文）；https://www.huxiu.com/article/4909287.html。本轮重开报告并实际查看该图。JP Caparas 的公开核查 https://news.sulat.com/2026/11/28/situational-awareness-letter/ 明确原信标记保密；未取得可核实的二次转载许可，原图不截图、下载入仓或热链展示。按可核验的概念关系自行绘制独立 SVG，并在正文保留原图所在来源页链接；不冒充原信原图。
- 逻辑源：共同节点“更强的模型”；蓝色算法反馈：模型辅助改进算法与训练/实验→提高算力效率→可能形成更强模型；橙色虚线物理反馈：AI 参与芯片设计与机器人建设→可能扩大实际算力→更强模型（2028 起的设想）。蓝色实线仅表示有早期信号的机制，不表示完整闭环已证实。箭头表达条件性反馈，非精确速率。制造、建设、实验等约束保留。
- 源图/目标资产：assets/images/blog/ai-acceleration-outlook/rd-feedback-loops.svg
- alt：两条研发反馈：更强模型可能通过改进算法提高算力效率，也可能通过参与芯片设计和机器人建设扩大实际算力供给；两条路径的证据成熟度不同
- caption：据腾讯科技 2026 年 11 月 29 日报道所附 Situational Awareness LP《The Two Loops of RSI》自绘。算法反馈已有早期信号，物理反馈是阿申布伦纳对 2028 年起的预测；两条路径均不代表完整 RSI 已获验证。
- Final Prompt：不适用；本次是对来源关系的确定性解释图，自制 SVG，0 次生图，不模仿原图具体构图；1280×1024，沿用同篇颜色字体。依据来源图事实关系，而非生成式重构证据。
- 2026-12-06 单图检查：本地 CairoSVG 720px 和 340px 渲染，实际查看 340px 图；两路径、箭头、共同节点与现实/预测区分可读，无裁切；对应 Git blob SHA 为 bbd96726f52392a0b7d1d375b7fa452a98400e54。页面中的图注、布局和交互仍待实际候选检查。其他来源情景图保留图题及准确出处，不把所有被引用的图一律复制入正文。

## acceleration-conditions

- 位置：第四章“从优势的强度，转向优势能够持续多久”算例之后。
- Brief：同一投入、采用与单位净贡献，比较不同替代时间下回收结果；此为精确数值示意，不是行业实测或真实投资预测。
- 逻辑源：t0 投入 120；t2 采用；每月净现金贡献 20；t8 为累计 120 的回收点。情景 A t10 替代，已回收；情景 B t5 替代，累计 60，新增净贡献停止；虚线只表示未兑现的原预计回收时间。相同时间轴每月 114px；采用之前为灰、有效贡献窗口为实色。
- 源图/目标资产：assets/images/blog/ai-acceleration-outlook/acceleration-conditions.svg
- alt：两种假设回收窗口：采用均在第 2 个月开始，原预计第 8 个月回收投入；差异在第 10 个月被替代时可以回收，在第 5 个月被替代时不能回收
- caption：假设算例，非实际企业数据。均投入 120、采用后每月增加净现金贡献 20，差异被替代后新增贡献停止；暂不计折现、残值与追加研发。AI 可能加快创新，也可能加快替代；采用、追赶和回收的相对速度决定这次投入能否收回。
- Final Prompt：不适用；假设数值和同尺度时间关系须准确，采用静态 SVG 排版；不请求模型生成数字或时间轴。0 次生图。1280×720，项目自制。
- 迭代：2026-12-06 新主线获确认后，原“能力—数字产能—经济结果”两道条件图不再承担核心判断；同路径重绘为上述回收窗口对照。旧图只保留 Git 历史，不与新图并行。将月份与事件分两行，去除可能的标签碰撞。修订图已用 CairoSVG 渲染 720px 与 340px，实际查看 340px；时间轴比例、两情景区分、节点与未兑现回收虚线可读，无截断。图源 blob 应为 5cd20be9d42dfdd3f0ff94d6f0a56c97126f69bf。实际页面验收待完成。

## 认知回顾

- 评估：复用 acceleration-conditions.svg：同一个算例能提醒读者同时看创新、替代、采用与回收的相对速度，而不是只记住技术提速。图注说明关键假设及关系，不要求图复述全文。frontmatter review_map 同路径同描述登记；不复制图片、不在正文增加重复图。未完成实际入口打开、缩放、关闭、深浅主题、按需加载与兼容测试，不宣称回顾交互验收。

## 边界

本轮仅准备当前单篇 Markdown、同篇 SVG 资产与制作记录。未获首次公开预览部署授权，不新增正式索引、public-dist 预览白名单或线上预览。
