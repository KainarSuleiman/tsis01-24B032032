# AGENTS.md

## Scope
Static personal website in `src/`. Languages: kk, ru, en. No backend, no login, no third-party scripts.

## Commands
- Serve locally: `cd src && python3 -m http.server 8000`

## Conventions
- All visible text lives in the dictionary in `src/js/i18n.js`; HTML holds the English default and `data-i18n` keys.
- Every language needs every key. Keep terminology identical across languages.
- Required markers: `data-testid="lang-kk|lang-ru|lang-en"`, `data-testid="menu"`, `data-section="intro|education|subjects|activities|projects|plans|contact|privacy"`.
- Switching language must update `<html lang>` and `<title>`.
- Every image has alt text. No horizontal scroll at 375 px. All assets over HTTPS or local.
- Never publish phone, address, grades, documents or private photos. Never commit secrets.

## Acceptance criteria
See `docs/requirements.csv` (AC rows) and `docs/tests.csv`.
