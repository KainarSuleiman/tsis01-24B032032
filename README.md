# Personal website (TSIS #01)

Trilingual (Kazakh, Russian, English) personal website of a KBTU Information Systems student. Static site: HTML, CSS and vanilla JavaScript, no build step and no dependencies.

## Structure
- `src/` the website, uploaded as-is to InfinityFree `htdocs`
- `docs/` requirements, design, tests, AI exchanges, evidence
- `submission/` the five submission files

## Run locally
```
cd src
python3 -m http.server 8000
```
Open http://localhost:8000

## Deploy
Upload the contents of `src/` (not the folder itself) to `htdocs` through the InfinityFree File Manager or FTP. Use the HTTPS URL of the subdomain.

## Scope
One-page site with sections: intro, education, subjects, activities, projects, plans, contact, privacy. Language switch KZ / RU / EN. No login, no forms, no cookies.

## Acceptance criteria
See `docs/requirements.csv` and `docs/tests.csv`.
