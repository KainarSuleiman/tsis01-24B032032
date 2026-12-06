# 01 Requirements baseline and Agile plan (T1)

## Target audience
Classmates, teachers and possible employers or internship hosts who want a short, honest summary of one KBTU Information Systems student. Readers may use Kazakh, Russian or English, on a phone or a computer.

## Goals
- Present who I am, what I study and what I do, in three languages.
- Provide one safe way to contact me.
- Show a documented engineering process (requirements, design, code, tests, review, launch).

## Scope
One static page with eight sections (intro, education, subjects, activities, projects, plans, contact, privacy), language switch KZ / RU / EN, mobile menu, light and dark colour schemes.

## Exclusions
No login, no forms, no comments, no database, no analytics, no cookies, no photos of other people, no custom domain, no grades or documents.

## Constraints
Free hosting only (InfinityFree, free subdomain). No paid vibe-coding subscription. Deadline 2026-12-06 23:59 (UTC+5), so the scope is deliberately small.

## Risks
| Risk | Effect | Mitigation |
|---|---|---|
| Machine-drafted translation is wrong or unnatural | Misleading text | Student reads all three languages; keep sentences short |
| Oversharing personal data | Privacy harm | Public list only: name, university, major, hobbies, olympiad results, Instagram handle |
| Hosting shows ads or a browser-check page | Looks unfinished | Record as a hosting limitation |
| Little time before the deadline | Missing evidence | Small scope, automated tests, honest limitations |

## Requirements (FR, NFR, user stories, acceptance criteria)
Source of truth: `docs/requirements.csv` (12 FR, 8 NFR, 10 user stories, 10 acceptance criteria).

| ID | Type | Parent | Requirement | Priority | Iter |
|---|---|---|---|---|---|
| FR-01 | FR | - | Visitor can switch between Kazakh, Russian and English on every main page | high | 1 |
| FR-02 | FR | - | Switching language updates html lang and the page title | high | 1 |
| FR-03 | FR | - | Home page has a short introduction | high | 1 |
| FR-04 | FR | - | Education section shows KBTU and the major (Information Systems) | high | 1 |
| FR-05 | FR | - | Subjects section describes what is currently being studied | medium | 1 |
| FR-06 | FR | - | Activities section lists hobbies and achievements | medium | 1 |
| FR-07 | FR | - | Projects section describes this website | medium | 1 |
| FR-08 | FR | - | Plans section describes future study plans | medium | 1 |
| FR-09 | FR | - | Contact section offers one safe contact method (Instagram link) | high | 1 |
| FR-10 | FR | - | Privacy section states what is published and what is not | high | 1 |
| FR-11 | FR | - | On small screens navigation is available through a menu button | high | 1 |
| FR-12 | FR | - | The mobile menu closes with the Escape key and returns focus to the menu button | medium | 2 |
| NFR-01 | NFR | - | Responsiveness: no horizontal scrolling at 375 px width | high | 1 |
| NFR-02 | NFR | - | Usability: every section is reachable in one click from the navigation | medium | 1 |
| NFR-03 | NFR | - | Accessibility: every image has alt text, keyboard focus is visible, controls have accessible names | high | 1 |
| NFR-04 | NFR | - | Accessibility: text and control contrast is at least 4.5:1 in light and dark mode | medium | 2 |
| NFR-05 | NFR | - | Privacy: no phone number, home address, grades or documents are published | high | 1 |
| NFR-06 | NFR | - | Security: HTTPS only, no insecure assets, no third-party scripts | high | 1 |
| NFR-07 | NFR | - | Performance: no external dependencies, small static files | medium | 1 |
| NFR-08 | NFR | - | Maintainability: translations are separated from logic; README and AGENTS.md describe the project | medium | 2 |
| US-01 | US | FR-01 | As a Russian-speaking visitor I want to read the site in Russian | high | 1 |
| US-02 | US | FR-01 | As a Kazakh-speaking visitor I want to read the site in Kazakh | high | 1 |
| US-03 | US | FR-01 | As an English-speaking visitor I want to read the site in English | high | 1 |
| US-04 | US | FR-04 | As a reader I want to see the university and major quickly | high | 1 |
| US-05 | US | NFR-01 | As a phone user I want the page to fit my screen without sideways scrolling | high | 1 |
| US-06 | US | FR-11 | As a phone user I want a menu button to reach every section | high | 1 |
| US-07 | US | FR-09 | As a visitor I want a safe way to contact the owner | high | 1 |
| US-08 | US | FR-10 | As a privacy-minded visitor I want to know what the site publishes | medium | 1 |
| US-09 | US | FR-12 | As a keyboard user I want Escape to close the menu | medium | 2 |
| US-10 | US | NFR-04 | As a dark-mode user I want the active language button to be readable | medium | 2 |
| AC-01 | AC | US-01 | Given the home page, When I select RU, Then the heading is Russian and html lang is ru | high | 1 |
| AC-02 | AC | US-02 | Given the home page, When I select KZ, Then the heading is Kazakh and html lang is kk | high | 1 |
| AC-03 | AC | US-03 | Given the home page, When I select EN, Then the heading is English and html lang is en | high | 1 |
| AC-04 | AC | US-04 | Given the education section, When I read it in English or Russian, Then KBTU and Information Systems are shown | high | 1 |
| AC-05 | AC | US-05 | Given a 375 px wide screen, When the page loads in any language, Then there is no horizontal scrolling | high | 1 |
| AC-06 | AC | US-06 | Given a 375 px wide screen, When I tap the menu button, Then the navigation links appear and the button label is in the selected language | high | 1 |
| AC-07 | AC | US-07 | Given the contact section, When I look at the link, Then it points to an https Instagram profile and opens safely (rel noopener) | high | 1 |
| AC-08 | AC | US-08 | Given the page, When I open the privacy section, Then it exists and the page shows no phone number or address | medium | 1 |
| AC-09 | AC | US-09 | Given the mobile menu is open, When I press Escape, Then it closes and focus returns to the menu button | medium | 2 |
| AC-10 | AC | US-10 | Given dark mode, When the active language button is shown, Then its contrast is at least 4.5:1 | medium | 2 |

## Prioritised backlog and iterations
| Iteration | Content | Status |
|---|---|---|
| 1 | FR-01 to FR-11, NFR-01, NFR-02, NFR-03, NFR-05, NFR-06, NFR-07, US-01 to US-08 | Built and tested 2026-12-06 |
| 2 | FR-12, NFR-04, NFR-08, US-09, US-10 | Added after my own testing and the agentic code review on 2026-12-06 |

## What changed after supervision checkpoints
No teacher supervision checkpoint took place (see `08_checkpoints.md`), so nothing changed because of a checkpoint. Iteration 2 changes came from my own browser tests (menu label defect T-17) and the AI code review (contrast, Escape key, accessible names).
