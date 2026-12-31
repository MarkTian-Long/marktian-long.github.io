# Visual Prompt Packet

版本：1.8｜更新：2026-12-31

> One file per article: `tools/blog/visual-prompts/<slug>.md`  
> Production record only; not article body content and not a public website asset. The repository is public: do not put confidential information here.  
> **Never send this whole file to image_gen. Select only the active image block. A review first pass also attaches its own pinned, complete article source.**

## Article identity

- Article title:
- Article slug:
- Repository:
- Branch:
- Unique draft path:
- This Prompt Packet:
- Current preview URL:
- Packet status: Draft / In progress / Complete
- Execution mode: One isolated agent per independent image, concurrent when possible. Record any isolated sequential fallback.
- Existing hero / source assets to retain:
- Shared visual anchor for ordinary inline images only (2–4 invariants):
  - Medium/material:
  - Palette:
  - Lighting:
  - Graphic language:

## Session queue (orchestration only; never send as image content)

| Order | Image block ID | Current source asset | Intended final asset | Status |
|---|---|---|---|---|
| 1 | Image 01 |  |  | Draft / Active / Accepted |
| 2 | Image 02 |  |  | Draft / Queued / Accepted |
| 3 | Image 03 |  |  | Draft / Queued / Accepted |

---

## Image 01 — <asset-name>

- Status: Draft / Ready / Active / Generated / Accepted / Rejected
- Current source asset:
- Intended final asset:
- Usage: inline / review (independent review required by SOP for new and unpublished articles)
- Insertion position / review entry:
- Reading task (one sentence):
- Single visual proposition (one sentence):
- Local context (maximum two sentences; include only what this image needs):
- Review first pass only: source path, commit, blob and full publication-text boundaries. Skip article-specific brief, proposition, context, subjects, labels and composition. Use an isolated call with generic rendering requirements, full unchanged article text and separately identified visual references. Record reference order, role, source/version or reason for fallback. Keep private inputs out of the repository. Record any author-specified constraints. Record semantic checks after generation.
- Review reference actually attached: verified asset / pixel dimensions / SHA-256 / order / style and density roles / fallback reason if missing. Never substitute the article hero by default.
- Required subjects / relationships:
- Exact labels or numbers (only if necessary):
- Evidence boundary (facts / metaphor / prohibited invention):
- Composition and aspect ratio:
- Reference images and their roles (style / subject / edit target):
- Final Prompt (only the active instruction; for review first pass append pinned article text):
- Actual Prompt echo (the exact text submitted in the current session):

> <Use 1–3 clear sentences for a simple image. Use a short structured specification only for a complex diagram.>

- Attempt log:
  - Attempt 1: date / actual output / pass-fail / failure class (A/B/C) / specific defect
  - Attempt 2 (only if justified): one change / output / pass-fail / failure class (A/B/C)
- After blind reading, compare the final export and the actual reference at equal width. Record visual consistency, local comparisons and evidence visible on zoom, plus any fixes and rechecks.
- Final decision: Accept / Rework / Reject
- Review record: hard gate / visual score / semantic gate / asset gate / page gate (review: record what was recalled at fit size, what evidence was recovered on zoom, verify every visible label and factual claim on the final export after blind reading, log corrections and rechecks, and test the actual header entry)

---

## Article-level review sync (one per article, never send to generation or blind readers)

After independent reading, maintain a single current `review-sync` block in this Packet. Follow [the record contract](../../../../tools/blog/governance/blog-preview-release-spec.md#回顾图复核记录) and [the two-way review](../../../../tools/blog/IMAGE_REVIEW_CHECKLIST.md#回顾图与当前正文复核). When reusing a map, check new, changed and withdrawn reasoning against the actual image. Keep each surviving link between the text, visible evidence and the independent reader's account. A matching conclusion alone cannot justify reuse.

## Image 02 — <asset-name>

Copy the Image 01 block for another independent image task. Keep all image blocks in this one Packet, but never send the entire Packet to image_gen. The coordinator owns the Packet. Each isolated image agent uses only its assigned block and returns results to the coordinator.
