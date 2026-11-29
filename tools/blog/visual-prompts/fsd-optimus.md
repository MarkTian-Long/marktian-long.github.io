# 特斯拉的 FSD 经验，究竟能迁移到机器人多少？｜视觉 Prompt Packet

- Article slug: `fsd-optimus`
- Repository: `MarkTian-Long/marktian-long.github.io`
- Branch: `main`
- 正式 Markdown：`docs/blog/fsd-optimus.md`
- 已发布正文基线 blob：`5080d0601b37f0fc66eefa3158dc25ef316b81ce`
- 线上页面：[正式文章](https://marktian-long.github.io/tools/blog/posts/fsd-optimus.html)
- Prompt Packet：`tools/blog/visual-prompts/fsd-optimus.md`

## Review 01 · FSD 可迁移优势的验证

- 使用位置：页头「认知回顾」独立入口。
- 阅读任务：当读者再遇到跨本体迁移主张时，恢复“可能的训练起点 → 怎样识别额外收益 → 能否转化为真实交付优势”的判断。
- 唯一命题：FSD 可提供学习或工程起点，机器人仍要积累接触与操作经验。分别验证模型／数据的学习增益和工程体系的效率，再以真实客户任务对照其他路线。
- 冻结节点与关系：① 起点与接触操作门槛；② 平行的模型与数据、工程体系两组判断；③ 比较其他路线的稳定性、人工干预和成本。汇合线表示两类候选收益均要接受同一交付检验，不表示两类收益都必须成立，也不表示固定训练顺序。
- 冻结判据：模型与数据侧先看任务规律是否相关和目标模型能否吸收，并控制硬件、目标机器人数据和训练投入；工程侧观察研发周期、失败修复和开发成本；业务侧比较真实任务的稳定性、干预和成本。
- 证据边界：公开披露支持部分复用，独立收益未量化。图为文章分析框架，无实测图像、收益数值或竞争优势已经兑现的暗示。
- 取舍：两张既有正文插图分别解释避障与抓取差异、训练经验的互补，均不能独立恢复这项判断，采用独立图。暖米白底、海军蓝、陶土橙和支撑蓝沿用文章视觉语言。可编辑 SVG 同时作为图源和发布资产。
- 工具／模型：确定性 SVG 排版，模型调用 0。未发送任何生成提示词或文章全文。
- 成品：`assets/images/blog/fsd-optimus/knowledge-review.svg`，1280×1024，2,852 bytes，SHA-256 `ab0719de3f430b9777c98e999c3a28b31f4d6dfcd519c53524b21aeee6e30ab1`。
- Alt 与 caption：以同篇 Markdown `review_map` 为准。
- 验收：单图语义门与 SVG 规范通过。用原正式页正文和共享 runtime 在 Chromium 本地核对深浅主题，1280×920 的图像适屏宽 828 px，390×844 的适屏宽 364 px，无横向裁切。适屏可读主结论、两组判据、交付比较和证据边界。验证了按需加载、打开、放大、复位、查看原图和按 Esc 返回入口。状态为本地验收通过，正式部署后回读待完成。

**2026-11-29 线上验收。** [Pages 46272783886](https://github.com/MarkTian-Long/marktian-long.github.io/actions/runs/46272783886) 全量检查和部署通过，发布提交 `55e13a4f9c5fde5ba1890b353fea81121582a4ba`。正式地址与回顾资产均回读匹配候选字节。Chromium 1280×920 和 390×844 的深浅主题通过，验证页头分享入口左侧的「认知回顾」、按需加载、放大、原图和 Esc 后的焦点恢复。 仅补回顾登记和入口，正文、日期及 URL 沿用原版本。
