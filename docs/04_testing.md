# 04 Testing, security and quality (T6)

Working sources: `docs/tests.csv`, `docs/requirements.csv`, `docs/evidence/autotest.py` and its saved output `docs/evidence/autotest_run_after_fixes.txt`.

## Traceability: acceptance criterion to test to result
| AC | User story | Test(s) | Final result |
|---|---|---|---|
| AC-01 | US-01 | T-01 | PASS |
| AC-02 | US-02 | T-02 | PASS |
| AC-03 | US-03 | T-03 | PASS |
| AC-04 | US-04 | T-04 | PASS |
| AC-05 | US-05 | T-05 | PASS |
| AC-06 | US-06 | T-06, T-17, T-18, T-19, T-20 | PASS (T-19 FAIL on the old hosted build, closed by T-20) |
| AC-07 | US-07 | T-07 | PASS |
| AC-08 | US-08 | T-08 | PASS |
| AC-09 | US-09 | T-09 | PASS |
| AC-10 | US-10 | T-10 | PASS |

## Executed tests (20 in total)
| Test | AC | Category | Expected | Actual | Result |
|---|---|---|---|---|---|
| T-01 | AC-01 | language | Russian heading, html lang=ru | h1 'Привет, я Кайнар', html lang=ru | PASS |
| T-02 | AC-02 | language | Kazakh heading, html lang=kk | h1 'Сәлем, мен Қайнармын', html lang=kk | PASS |
| T-03 | AC-03 | language | English heading, html lang=en | h1 'Hi, I am Kainar', html lang=en | PASS |
| T-04 | AC-04 | content | KBTU and Information Systems shown in both | Both present (KBTU, КБТУ, Информационные системы) | PASS |
| T-05 | AC-05 | responsive | scrollWidth <= 375 | scrollWidth=375 | PASS |
| T-06 | AC-06 | responsive | Nav hidden before, visible after | hidden=True, visible=True | PASS |
| T-07 | AC-07 | links | https Instagram URL with rel noopener | https://www.instagram.com/kainarsuleiman, rel=noopener noreferrer | PASS |
| T-08 | AC-08 | privacy | Section exists; no phone or address | Section present; no phone-like pattern | PASS |
| T-09 | AC-09 | accessibility | Menu closes, focus on menu button | closed=True, focus=menu | PASS |
| T-10 | AC-10 | accessibility | Both modes >= 4.5:1 | dark 7.80:1, light 5.13:1 | PASS |
| T-11 | - | accessibility | 0 images without alt; metas present | 0 without alt; metas present | PASS |
| T-12 | - | security | No non-local http:// requests | None (5 requests, all local) | PASS |
| T-13 | - | error handling | No console errors, no 4xx/5xx | None | PASS |
| T-14 | - | language | No missing keys | 36 keys, 0 missing | PASS |
| T-15 | - | structure | 8 required blocks present | All 8 present | PASS |
| T-16 | - | deployed site (manual) | Everything works over HTTPS | Student reported that everything works. Performed by the student alone, not by a second person | PASS |
| T-17 | AC-06 | language | Menu label translated: Мәзір, Меню, Menu | Label stayed 'Menu' in all languages | FAIL |
| T-18 | AC-06 | language | Мәзір, Меню, Menu | Мәзір, Меню, Menu | PASS |
| T-19 | AC-06 | deployed site, second person | Menu label translated | Content correct in all three languages; menu button still "Menu" in RU and KZ on the hosted copy | FAIL |
| T-20 | AC-06 | deployed site (manual) | Меню (RU), Мәзір (KZ) | Меню and Мәзір shown on the live site after re-upload | PASS |

## Automated checks
`docs/evidence/autotest.py` runs in Chromium (Playwright) against the local site: language switching, html lang, titles, 375 px width, menu, alt text, insecure requests, console errors, translation completeness, section markers, contrast. Final run: 16 of 16 PASS. Only Chromium was tested automatically, so browser compatibility beyond Chromium is a limitation.

## Manual testing
I tested the deployed HTTPS site myself on a computer and on a phone (T-16, no screenshot saved). A friend then opened the hosted site on an iPhone and sent three screenshots (English, Russian, Kazakh; `docs/evidence/second_tester_phone_*.jpg`) (T-19). The pages, text and Kazakh letters displayed correctly. The screenshots also showed that the hosted copy still had the old build: the menu button read "Menu" in Russian and Kazakh (defect D-A). This is recorded as FAIL (T-19). I then re-uploaded the current `src/` and re-checked the live site on a phone at 23:32; the menu now reads Меню and Мәзір (T-20, screenshots `recheck_phone_ru.jpg`, `recheck_phone_kk.jpg`). The re-check screenshots do not show who held the phone, so the only second-person test remains T-19 (screenshots only). The friend sent screenshots only; no other feedback is recorded.

## Defects found and corrected
| Defect | Found by | Correction | Evidence |
|---|---|---|---|
| D-A: menu button label stayed "Menu" in Russian and Kazakh | My browser check (T-17) | data-i18n on the button (T-18 passes) | evidence/t17_first_run_FAIL.txt |
| D-B: white text on the dark-mode accent colour, 2.43:1 | Agentic review, verified by computing the ratio | --on-accent token, now 7.80:1 (T-10) | evidence/autotest_run_after_fixes.txt |
| D-D: hosted site still served the old build (menu button "Menu" in RU and KZ) | Second person, T-19 | Re-uploaded current `src/` to htdocs; T-20 PASS | evidence/recheck_phone_ru.jpg, recheck_phone_kk.jpg |
| D-C: first version of the test script crashed on a 3-digit colour such as #fff | Running the script | Parser expands short hex colours | evidence/autotest.py |

## Security and dependability review
- HTTPS: the site is opened over HTTPS on InfinityFree; no http:// requests (T-12).
- Input validation: the site has no input fields, forms or user data, so there is nothing to validate; all text is written with textContent, never innerHTML.
- Secrets: none in the repository; no API keys, tokens, passwords or test logins; hosting credentials are never stored in files.
- Authentication: not implemented (optional in the brief); has_auth is false.
- Graceful failure: if localStorage is blocked the page still works (try/catch); without JavaScript the English text stays readable.
- Backup of source files: GitHub repository plus a local copy on my computer.
- External link: opens with rel noopener noreferrer.
