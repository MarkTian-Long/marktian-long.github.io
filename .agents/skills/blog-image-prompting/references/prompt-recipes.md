# Blog Image Prompt Recipes

版本：1.8｜更新：2026-12-21

每篇文章在 tools/blog/visual-prompts/<slug>.md 维护一份制作记录。普通图记录局部图意和提示词。独立回顾图直接按第 8a 节使用完整原文与视觉参考。

**默认从简**：普通场景图 1–3 句足够。先说清独立交付物、唯一阅读任务、主体关系和视觉风格；只有精确图表需要时才增加局部结构化逻辑。不要用堆叠形容词或完整文章背景弥补未想清楚的图片任务。

## 0. 同篇统一调度，逐图隔离

按[生图工作流](../../../../tools/blog/IMAGE_GENERATION_WORKFLOW.md)固定版本，独立任务可并行。每个执行者只处理一张图。调用前核实本图输入和实际指令，不把调度清单、其他图片任务或历史对话传给模型。单图需要返修时按工作流处理，不阻断其他独立任务。

## 1. Editorial hero / 开篇首图

~~~text
Create one standalone 16:9 editorial image for [the article's opening question].
Show [one concrete scene or visual metaphor] that makes [one central relationship] immediately understandable.
Use [the approved medium, palette, and lighting]. No webpage, UI panels, article summary, logos, or unrelated decoration.
~~~

## 2. Concept / scene illustration / 概念与场景图

~~~text
Create one independent editorial illustration for the section about [one local mechanism].
Show [one main subject] doing [one action] with [only the supporting object needed], making [one relationship or trade-off] visible.
Use [the article's approved visual anchor]. Do not add text, data, brands, UI, or other section topics.
~~~

## 3. Mechanism / relationship visual / 机制关系图

~~~text
Create one standalone visual explaining [one relationship].
The exact objects are [short list], and the exact relationship is [one sentence or a short ordered list]; preserve the direction and hierarchy.
Use [visual metaphor / composition / style]. Do not add nodes, branches, labels, numbers, or causal links that are not specified.
~~~

## 4. Before / after workflow comparison / 前后流程对照

~~~text
Create one independent before/after workflow diagram for [one local process].
Before: [short ordered steps]. After: [short ordered steps and only the real branch condition]; keep the same start and acceptable end state.
Use [visual anchor], clear arrows and short exact labels. Do not imply that human work disappears or add performance numbers.
~~~

## 5. Layered evidence / metric hierarchy / 指标层级图

~~~text
Create one standalone diagram distinguishing these levels: [level 1 and its role], [level 2 and its role], [level 3 and its role].
Show [the real cross-cutting guardrails or attribution checks] without implying an unsupported causal hierarchy.
Use [visual anchor], short exact labels and clear spacing. Do not invent values, metrics, arrows, or extra sections.
~~~

## 6. Hub / multiple research directions / 多方向枢纽图

~~~text
Create one standalone conceptual image showing how [one shared organizing principle] relates to [3–5 objects from this same section].
Use one continuous scene with one central anchor and a few clearly distinct supporting objects; avoid numbered modules or chapter-list panels.
Do not summarize the article or combine unrelated sections.
~~~

## 7. Targeted edit / 定向修改

~~~text
Edit the selected image. Change only [one specific issue].
Keep [the approved subject, composition, geometry, palette, lighting and relationships] unchanged.
Do not add new text, objects, panels, labels, or causal relationships.
~~~

## 8. Style-anchor transfer / 同篇视觉一致性

~~~text
Use Image 1 only as a style reference for [palette, materials, lighting and rendering medium].
Create a new independent image for [this section's one task]; do not copy Image 1's subject, layout, or camera angle.
Keep these visual invariants: [2–4 items].
~~~

## 8a. Knowledge review map / 认知回顾图（review）

默认将[生图工作流](../../../../tools/blog/IMAGE_GENERATION_WORKFLOW.md)指定的 Astra 验收图作为一个真实附件，同时参照质感和信息密度。下列通用指令末尾直接接完整原文，不加摘要、预选结论或分区。作者指定其他参考图时按实际附件修改用途，长文改用页图时，把「下方完整发布原文」和「唯一附件」替换为实际附件说明，例如「图 1 只供参考质感与密度，图 2 至图 5 是唯一内容来源，依次为全文第 1 至第 4 页」。按实际页数和阅读顺序标注，不从正文页图借鉴版式。缺图按工作流执行。

~~~text
创作一张独立的中文认知回顾图，横向 4:3，全幅，最高可用分辨率。下方完整发布原文是唯一内容来源。读完再自主决定怎样构图，选取哪些细节与局部图解、场景和对照，使人凭图能复述问题、推理、条件与可以迁移的判断。不要画章节目录或纯文字卡片。
唯一附件只参考质感与信息密度，采用同样精美的科技杂志跨页质感，写实场景与就地标注的局部图解相互配合，米白纸面、深海军蓝文字和克制的铜橙强调色，自然光照，材料精致有质感。不要沿用附件的具体内容、人物、文案、标识、结论和版式。简明简体中文，主判断醒目，手机适屏可辨，放大能顺着图中动作或前后对照查证依据与必要限定，细节丰富，适度减密，不堆重复小字。避免伪造截图、现场、数字或引文，勿作水印。只输出单图。
以下为完整原文。
~~~

完成独立盲读后，按单图清单同尺度对照实际参考图，分别核实质感和图解密度。小字出错时保留合格构图和局部对照，就地修正。

## 9. Prompt review before generation

- Is this one independent image asset for one section-level reading task or the planned knowledge-review task?
- Does the Prompt Packet exist, and is the selected image block marked Ready?
- Does the actual handoff contain this image's Final Prompt and only the necessary image references? For a review first pass, does it attach both the complete pinned article and the verified visual reference?
- Are complete outlines, unrelated materials, other image briefs and webpage previews excluded? Is complete article text limited to the standalone review first pass, without a prior summary or preselected content?
- For inline images, are subject, action, relationship, composition and 2–4 high-signal constraints explicit?
- For inline images, are exact labels, numbers and branches frozen in the logic source and checked after generation?
- Is this the first candidate, or is a single, narrow correction justified?
