# Initial prompt and first usable output

Tool: Claude (claude.ai chat), model Claude Sonnet 5.5. Date: 2026-12-06.

Context before the build prompt: I uploaded the two assignment PDFs (Lesson 14 TSIS 01 slides and the TSIS #01 Submission Guide) and asked what the task requires (see ai/exchange-01.md).

## Exact message that started the build (sent in Russian, unchanged)

```
1. 24B032032, Thu, 14-17
2. можно Клод?
3. Информационные Системы, хобби футбол бокс, 1 место на районной олимпиаде, 3 место на городской. соцсеть инста kainarsuleiman
4. какие чекпойнты
```

This answered the assistant's earlier questions (student ID and group, vibe platform, personal facts, checkpoints). The assistant then built the first version of the site from the assignment requirements and these facts.

## First usable output

The first version of the site, saved before any fixes, is in `docs/evidence/first_output/` (index.html, css/style.css, js/i18n.js, img/avatar.svg). It passed the first browser check (language switching, html lang, 375 px width, alt text, no console errors) and later showed one defect (menu label), see `t17_first_run_FAIL.txt`.
