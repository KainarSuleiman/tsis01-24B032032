# 03 Software design (T3)

## Sitemap
Single page `index.html` with anchors. See `docs/diagrams/sitemap.mmd`.

## Wireframes
Low-fidelity desktop and mobile layouts: `docs/diagrams/wireframe_desktop.md` and `docs/diagrams/wireframe_mobile.md`.

## UML (editable Mermaid sources)
- Sequence diagram of language switching: `docs/diagrams/sequence_language_switch.mmd`
- Component diagram: `docs/diagrams/component.mmd`

## Architecture
A static site with no backend. `index.html` holds the structure and English fallback text. `css/style.css` holds presentation (CSS variables, light and dark scheme, one breakpoint at 640 px). `js/translations.js` holds all text for kk, ru and en. `js/i18n.js` holds the logic: language switching, menu behaviour and language memory. `img/avatar.svg` is the only image.

## Page and component structure
Header (brand, menu button, navigation, language buttons), main with eight `section[data-section]` blocks, footer.

## Navigation
In-page anchor links. On screens up to 640 px the navigation is collapsed behind a button (`data-testid="menu"`), opened by tap, closed by link tap or Escape.

## Language-switching mechanism
Every translatable element carries `data-i18n="key"`. On click of `lang-kk`, `lang-ru` or `lang-en` the script writes the dictionary text into the element, sets `<html lang>`, `<title>`, meta description, the aria-labels and the `aria-pressed` state of the buttons.

## Storage approach
The chosen language is kept in the visitor's own browser (`localStorage`, wrapped in try/catch). Nothing is sent to a server. On first visit the browser language is used (kk, ru, otherwise en).

## Design decisions and trade-offs
| ID | Decision | Alternative | Trade-off |
|---|---|---|---|
| D-01 | One page, text switched by JavaScript from a dictionary | Three separate pages (/kk, /ru, /en) | Gain: one structure, no duplicated markup, instant switch, easy consistency check (test T-14). Cost: without JavaScript only the English fallback text is shown, and search engines see one language |
| D-02 | Plain HTML, CSS and JavaScript, no framework | Bootstrap or Tailwind | Gain: no dependencies, tiny size, no licence or supply-chain concerns, easy to explain every line. Cost: I write the responsive rules myself, so less polish than a UI kit |
| D-03 | Translations in a separate file (refactoring R of 2026-12-06) | Text inside the HTML and logic file | Gain: content is separate from logic. Cost: English text exists twice (HTML fallback and dictionary) and must be edited in both |

## Reuse and licences
No components are reused. See `LICENSES.md`.
