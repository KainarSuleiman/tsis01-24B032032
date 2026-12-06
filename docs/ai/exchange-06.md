---
id: 6
date: 2026-12-06
tool: Claude (claude.ai chat)
model: Claude Sonnet 5.5
stage: review
---
## Prompt summary
A separate Claude agent reviewed the code for requirements, security, accessibility and maintainability. I verified its findings.

## Exact prompt
```
Review the static website in /home/claude/tsis01-24B032032/src (index.html, css/style.css, js/translations.js, js/i18n.js). Do NOT edit any files; read-only review. Requirements: trilingual kk/ru/en with data-testid="lang-kk|lang-ru|lang-en" and data-testid="menu" button; data-section blocks intro, education, subjects, activities, projects, plans, contact, privacy; html lang and title change on language switch; meta charset utf-8, viewport; every image has alt; no horizontal scroll at 375px; HTTPS only, no insecure assets; no private data (phone, address, grades); accessible (keyboard, aria, contrast); maintainable. Review for: requirement compliance, security, accessibility, maintainability. Return a numbered list of concrete findings (max 8), each with file, line, severity (high/medium/low), explanation and a suggested fix. Be precise and do not invent problems: say explicitly if something is fine.
```
(Prompt written by Claude Sonnet 5.5 and sent to a subagent; the subagent's exact model is not visible.)

## Complete response
Complete report of the review subagent (reproduced unchanged):

Overall the site meets the stated requirements. I read all four files plus `img/avatar.svg` and did not run it in a browser. The only `http:` string in the tree is the SVG XML namespace, which is not a network request.

**Findings (all low or medium severity; nothing high)**

1. **Medium – accessibility – `css/style.css:19`, `index.html:27-29`.** The active language button is white (`#fff`) on `--accent`. In dark mode `--accent` is `#7aa5ff` (line 2), so the contrast is about 2.3:1, below the WCAG AA minimum of 4.5:1. The same applies to `.skip:focus` on line 8, which uses white on `--accent`. In light mode `#0b5fff` on white is about 5.3:1, which is fine.
   Fix: add a `--on-accent` token, dark (`#0b1020`) in dark mode and `#fff` in light mode. Use it on lines 8 and 19.

2. **Medium – accessibility – `css/style.css:15,28-30`, `js/i18n.js:33-39`.** The menu toggle works and has `aria-expanded` and `aria-controls`, but:
   - Escape does not close the menu.
   - Focus is not managed.
   - On narrow screens `display:none` is correct, since it removes the hidden links from the tab order.
   - Above 640px the menu button is hidden, but `.nav.open` may stay set after a resize. That is harmless.
   Fix: add a keydown handler that closes the menu on Escape and returns focus to the button.

3. **Medium – accessibility – `index.html:15,27-29`; `js/i18n.js:21-23`.**
   - The language buttons carry only the text "KZ", "RU" and "EN", with no accessible name that says the language.
   - `aria-pressed` is set only after the script runs, so there is no initial state in the markup.
   - The group label "Language" is hard-coded in English (line 26), as is the `aria-label="Main"` on the nav (line 16). Neither changes on language switch.
   Fix: add `aria-label` or `title` values such as "Қазақша", "Русский" and "English" (with `lang` attributes on the buttons). Add `data-i18n-aria` support for the two group labels.

4. **Low – requirement/SEO – `js/i18n.js:14`.** The meta description is set to `intro_p`, which duplicates body text and has no dedicated key. The static fallback on `index.html:7` is also English only. This is not wrong, but it is hacky.
   Fix: add a `meta_desc` key to each language in `translations.js`.

5. **Low – requirement – `index.html:36`, `js/translations.js:8,27,44`.** The alt text is present and translated, which is good. The wording says "placeholder icon", which reads as unfinished content on a published page. For a purely decorative avatar, `alt=""` would be more accessible. The SVG has `role="img"` and an English-only `<title>Avatar</title>`, which is irrelevant when it is loaded through `<img>`.
   Fix: replace the alt text with something meaningful, or use `alt=""` if the image is decorative. Keep the `alt` attribute either way.

6. **Low – maintainability – `index.html` vs `js/translations.js`.** The English copy is duplicated in the HTML (as no-JS fallback) and in `translations.js`, so the two can drift apart.
   Fix: either keep the HTML as the single English source and add a test that checks it matches `TRANSLATIONS.en`, or document that both must be edited together. The `translations.js` header comment already says "Edit content here", which is slightly misleading because the HTML fallback must be edited as well.

7. **Low – robustness – `js/i18n.js:3,31-32,42-44`.** There are no guards if `window.TRANSLATIONS` is missing, for example when the script load order breaks. `menu` would also throw if the button were removed.
   Line 44 is a little convoluted. The `"kz"` branch is useful, but `navigator.language` values like `kk-KZ` already map via `slice(0,2)`.
   Fix: add `if (!T) return;` and null checks. Simplify the language detection.

8. **Low – security/hardening – `index.html:75`, `css/style.css:5`.**
   - The external Instagram link is HTTPS and has `rel="noopener"`. `noopener` is the key protection, though adding `noreferrer` would also hide the referrer.
   - There is no Content-Security-Policy `<meta>` tag. The site uses only same-origin script and CSS and no inline scripts, so a strict CSP (`default-src 'self'; img-src 'self'; base-uri 'none'; form-action 'none'`) would work and cost nothing.
   - `overflow-x:hidden` on `body` hides overflow rather than preventing it. At 375px this is probably fine, because the layout uses wrapping text, `overflow-wrap:anywhere` and `box-sizing:border-box`. Real overflow would be hidden rather than fixed, so verify at 375px.

**Confirmed fine**
- `data-testid` values `lang-kk`, `lang-ru`, `lang-en` and `menu` are all present.
- All eight `data-section` blocks exist with matching ids and nav anchors.
- `html lang` and `document.title` update on switch, and `kk`, `ru` and `en` all have complete, matching key sets.
- `meta charset` is `utf-8` and the viewport meta is correct.
- The only image has `alt`, and it is translated.
- No private data appears (no phone, address or grades). The text mentions only olympiad placements, which are not grades.
- The `localStorage` calls are wrapped in `try/catch`.
- A skip link, `:focus-visible` outlines, `prefers-reduced-motion` handling and `scroll-margin-top` for the sticky header are all present.
- The page uses `textContent` rather than `innerHTML`, so there is no XSS path.


## Output used
Findings 1, 2, 3 (R-01 to R-03), a corrected version of 5 (R-04), 4 and part of 8 (R-06, R-07).

## Problems found
The agent's contrast numbers were slightly wrong (about 2.3 and 5.3; computed 2.43 and 5.13). Its suggestion alt="" conflicts with the course rule. A strict CSP could not be tested against the host.

## Changes made
Applied R-01, R-02, R-03, R-06, R-07; corrected R-04; rejected R-05. All recorded in docs/05_ai_review.md.

## Verification sources
My own contrast computation, the browser suite (T-09, T-10, T-11, T-07) and reading the changed files.
