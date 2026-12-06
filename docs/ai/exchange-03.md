---
id: 3
date: 2026-12-06
tool: Claude (claude.ai chat)
model: Claude Sonnet 5.5
stage: testing
---
## Prompt summary
After I said I had tested everything myself and no checkpoints took place, Claude wrote a full automated browser test suite and ran it.

## Exact prompt
```
1. все работает, скриншоты отправить?
2.  я сам все затестил
3. чекпоинты с учителем я не проходил
```
(sent in response to the request to check the deployed site; the assistant then prepared the tests)

## Complete response
Claude wrote `docs/evidence/autotest.py` (16 checks) and ran it against the local site. The first run crashed with a ValueError in the contrast function (the test script could not parse the short colour #fff). Claude fixed the script (expand 3-digit hex) and re-ran it. Final output:

```
T-01 PASS | h1='Привет, я Кайнар' html lang=ru title='Кайнар Сулейман | Личный сайт'
T-02 PASS | h1='Сәлем, мен Қайнармын' html lang=kk title='Қайнар Сүлейман | Жеке сайт'
T-03 PASS | h1='Hi, I am Kainar' html lang=en title='Kainar Suleiman | Personal Website'
T-04 PASS | en has KBTU+Information Systems; ru has КБТУ+Информационные системы
T-05 PASS | scrollWidth=375 at viewport 375 (checked after each language)
T-06 PASS | nav hidden before tap=True, visible after tap=True
T-07 PASS | href=https://www.instagram.com/kainarsuleiman rel=noopener noreferrer
T-08 PASS | privacy section present; phone-like pattern=False
T-09 PASS | nav closed after Esc=True, focused element data-testid=menu
T-10 PASS | contrast dark=7.80:1 light=5.13:1 (min 4.5)
T-11 PASS | images without alt=0; viewport/charset meta present=True
T-12 PASS | non-local http:// requests=[]; total requests=5
T-13 PASS | console errors=[]; responses>=400=[]
T-14 PASS | keys(en)=36; missing in ru/kk=[[], []]
T-15 PASS | data-section blocks: ['intro', 'education', 'subjects', 'activities', 'projects', 'plans', 'contact', 'privacy']
T-18 PASS | menu button text per language=[('kk', 'Мәзір'), ('ru', 'Меню'), ('en', 'Menu')]
TOTAL 16 / 16
```


## Output used
The test script and its output became the automated evidence for tests.csv.

## Problems found
My own test script had a bug (short hex colour). Claude also told me that my own manual check was not the second-person test the brief requires.

## Changes made
Fixed the script. I decided to report only my own manual test (T-16) and not claim a second tester.

## Verification sources
docs/evidence/autotest.py and docs/evidence/autotest_run_after_fixes.txt, both reproducible by running the script against src/.
