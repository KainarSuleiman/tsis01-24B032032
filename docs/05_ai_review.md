# 05 Agentic review (T7)

Reviewer: a separate Claude agent (general-purpose subagent started by Claude Sonnet 5.5; the subagent's exact model is not visible). Date: 2026-12-06. The agent only read `src/` and did not run the site. The exact prompt and its complete report are in `docs/ai/exchange-06.md`. I (with Claude) verified each finding myself before acting.

| ID | Suggestion | Decision | Reason | Evidence (commit, file, test) |
|---|---|---|---|---|
| R-01 | Dark mode: white text on #7aa5ff is below 4.5:1; add an --on-accent colour token | accepted | I computed the ratio: 2.43:1 (the agent estimated about 2.3). Real defect | src/css/style.css, test T-10 (dark 7.80:1, light 5.13:1) |
| R-02 | Close the mobile menu with Escape and return focus to the button | accepted | Keyboard users need it; simple and testable | src/js/i18n.js, test T-09 |
| R-03 | Give language buttons accessible names with lang attributes; translate the group and nav aria-labels | accepted | The buttons said only KZ, RU, EN and the labels were English only | src/index.html, src/js/translations.js |
| R-04 | Replace the alt text "placeholder icon" with alt="" because the avatar is decorative | corrected | The first part is right (wording looked unfinished) but an empty alt conflicts with the course rule that every image has alt text and may fail the automatic check. I used a short meaningful alt in all three languages ("Site owner avatar icon" and translations) | src/index.html, src/js/translations.js, test T-11 |
| R-05 | Add a strict Content-Security-Policy meta tag | rejected | Low gain on a static site with no inline scripts, and I could not test it against what the free hosting injects into pages before the deadline; a wrong policy could break the live site | No change; reason recorded here |
| R-06 | Add a dedicated meta_desc key per language instead of reusing the intro text | accepted | Cleaner and translated descriptions | src/js/translations.js, src/js/i18n.js |
| R-07 | Add noreferrer to the external link | accepted | Free hardening | src/index.html, test T-07 |

## Findings noted but not changed
- English text is duplicated in the HTML fallback and in the dictionary (drift risk). Accepted as design decision D-03.
- No guard if `window.TRANSLATIONS` is missing. Low risk because both scripts ship together; not changed.
- `overflow-x:hidden` on body could hide real overflow. I verified 375 px separately (T-05: scrollWidth equals 375).

## Other notes on the review
The agent's contrast numbers were slightly off (about 2.3 and 5.3 versus my computed 2.43 and 5.13), which is why every finding was verified and not copied.
