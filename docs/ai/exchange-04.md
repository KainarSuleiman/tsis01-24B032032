---
id: 4
date: 2026-12-06
tool: Claude (claude.ai chat)
model: Claude Sonnet 5.5
stage: debugging
---
## Prompt summary
Claude reproduced and fixed a defect: the menu button text stayed 'Menu' in Russian and Kazakh.

## Exact prompt
```
(Same message as in exchange 03; Claude continued the work and reproduced the problem with a small script.)
```

## Complete response
Script output before the fix:
```
kk menu text= 'Menu' aria-label= Мәзір
ru menu text= 'Menu' aria-label= Меню
en menu text= 'Menu' aria-label= Menu
```
Cause: the button only had data-i18n-aria (aria-label), so the visible text was never translated. Fix: replace it with data-i18n="menu" on the button and remove the aria-label handler. Output after the fix:
```
kk menu text= 'Мәзір' aria-label= None
ru menu text= 'Меню' aria-label= None
en menu text= 'Menu' aria-label= None
```


## Output used
The one-line fix in index.html and the regression test T-18.

## Problems found
The visible menu label was not translated (test T-17 FAIL on the first run).

## Changes made
index.html: data-i18n="menu" on the button; i18n.js: aria handler removed (later restored for nav and language group labels, exchange 06).

## Verification sources
docs/evidence/t17_first_run_FAIL.txt; test T-18 in autotest_run_after_fixes.txt.
