# AGENTS.md

Instructions for an agent working on **SOGTM Studio Development (`sogtm-studio`)**. When producing videos or asset kits for users, read [skills/sogtm-studio/SKILL.md](skills/sogtm-studio/SKILL.md) and [skills/sogtm-studio-assets/SKILL.md](skills/sogtm-studio-assets/SKILL.md), plus workspace orchestrator rules in `../AGENTS.md`.

## Rules

1. Keep the UI minimalist, fast, and tailored for the Learning Development Division (`#090d14`, `#0f1520`, `#14b8a6`, `#057a7c`).
2. Maintain bilingual (`[Indonesian, English]`) entries in `TEXT` inside `src/editor.html` for every `L(...)`, `data-label`, and `data-t` key.
3. Preserve the deterministic `<canvas id="c">` page contract (`window.renderAt(t)`, `window.TOTAL`, `window.ready`, `window.EVENTS`) and `/__sogtm/*` runtime modules.
4. Never store user projects or render outputs inside `SOGTM_Studio_Development/`.

## Verification

- `npm test`
- `sogtm-studio doctor`
