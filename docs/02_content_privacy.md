# 02 Content, privacy and ethics (T2)

## Content inventory (all three languages)
All text lives in `src/js/translations.js` (36 keys per language, no missing keys, test T-14).

| Section | English | Russian | Kazakh | Source and owner |
|---|---|---|---|---|
| intro | Hi, I am Kainar. Short introduction | Привет, я Кайнар | Сәлем, мен Қайнармын | Facts from me; wording drafted by Claude |
| education | KBTU, major Information Systems | КБТУ, Информационные системы | ҚБТУ, Ақпараттық жүйелер | Facts from me; wording by Claude |
| subjects | Software Engineering (current course) | Программная инженерия | Бағдарламалық инженерия | Facts from me; wording by Claude |
| activities | Football, boxing; 1st place district olympiad; 3rd place city olympiad | Футбол, бокс; 1 место районная, 3 место городская олимпиада | Футбол, бокс; аудандық 1 орын, қалалық 3 орын | Facts from me; wording by Claude |
| projects | This website | Этот сайт | Осы сайт | Me with Claude |
| plans | Keep studying information systems and build more projects | Продолжать учиться и создавать проекты | Оқуды жалғастыру, жобалар жасау | Wording by Claude from my statement |
| contact | Instagram link | Instagram | Instagram | Me (public handle) |
| privacy | Statement of what is published | Заявление о публикации | Жариялау туралы мәлімдеме | Claude, based on the real behaviour of the site |

## Media and external items
| Item | Source | Owner | Licence |
|---|---|---|---|
| avatar.svg (generic person icon) | Created for this project with Claude | Me | Own work |
| Fonts | System font stack, nothing downloaded | n/a | n/a |
| Frameworks, icons, photos, certificates | None used | n/a | n/a |

## Classification of personal details
| Detail | Class | Note |
|---|---|---|
| Name (first and last) | public | Shown as the site title |
| University and major | public | KBTU, Information Systems |
| Hobbies (football, boxing) | public | |
| Olympiad results (1st district, 3rd city) | public | Stated by me; no certificate published |
| Instagram handle | public | Only contact method |
| Previous high school | omitted | Not provided for publication |
| Detailed list of completed subjects | omitted | Not provided; only the current Software Engineering course is named |
| Grades, documents, phone number, home address, ID numbers | private | Never published and never committed |
| Photos of me or other people | omitted | No photo used; nobody else is shown |

## Privacy and ethical risk assessment
| Risk | Assessment | Control |
|---|---|---|
| Oversharing | Medium: a public repository and site | Only the public items above; no phone or address; checked by test T-08 |
| Copyright | Low | No third-party photos, icons, fonts or code; LICENSES.md lists everything |
| False claims | Medium: olympiad results cannot be verified from the site | They are my own true statements; no invented subjects, school or projects were added |
| Bias or errors in generated text | Medium: Kazakh and Russian wording was drafted by Claude | Short plain sentences; checked by me; remaining limitation is listed |
| Account security | Medium | GitHub and InfinityFree accounts are mine; no passwords, tokens or keys in the repository; two-step login recommended on both accounts |

## Contact method
The only contact is a public Instagram link (`https://www.instagram.com/kainarsuleiman`), opened with `rel="noopener noreferrer"`. No email address, phone number or form is published.
