(function () {
  "use strict";
  var T = {
    en: {
      title: "Kainar Suleiman | Personal Website",
      skip: "Skip to content", brand: "Kainar Suleiman", menu: "Menu",
      nav_intro: "Home", nav_education: "Education", nav_subjects: "Subjects", nav_activities: "Activities",
      nav_projects: "Projects", nav_plans: "Plans", nav_contact: "Contact", nav_privacy: "Privacy",
      avatar_alt: "Illustrated avatar placeholder icon",
      intro_h: "Hi, I am Kainar",
      intro_p: "I study Information Systems at KBTU. I enjoy football and boxing, and I am learning to build software.",
      edu_h: "Education", edu_1: "Kazakh-British Technical University (KBTU)", edu_2: "Major: Information Systems",
      sub_h: "Subjects", sub_p: "Currently studying Software Engineering as part of my Information Systems program.",
      act_h: "Hobbies and achievements", act_1: "Hobbies: football and boxing",
      act_2: "1st place at a district olympiad", act_3: "3rd place at a city olympiad",
      pro_h: "Projects", pro_p: "This website: built with an AI coding assistant as part of the Software Engineering course.",
      plan_h: "Future plans", plan_p: "To keep studying information systems and to build more software projects.",
      con_h: "Contact", con_p: "Instagram:",
      pri_h: "Privacy", pri_p: "This site publishes only the information shown here. It has no forms, no cookies and no analytics. Your language choice is kept only in your own browser.",
      foot: "Software Engineering, TSIS #01"
    },
    ru: {
      title: "Кайнар Сулейман | Личный сайт",
      skip: "Перейти к содержимому", brand: "Кайнар Сулейман", menu: "Меню",
      nav_intro: "Главная", nav_education: "Образование", nav_subjects: "Предметы", nav_activities: "Увлечения",
      nav_projects: "Проекты", nav_plans: "Планы", nav_contact: "Контакты", nav_privacy: "Приватность",
      avatar_alt: "Иллюстрация: значок аватара",
      intro_h: "Привет, я Кайнар",
      intro_p: "Я учусь на специальности «Информационные системы» в КБТУ. Увлекаюсь футболом и боксом и учусь создавать программное обеспечение.",
      edu_h: "Образование", edu_1: "Казахстанско-Британский технический университет (КБТУ)", edu_2: "Специальность: Информационные системы",
      sub_h: "Предметы", sub_p: "Сейчас изучаю программную инженерию в рамках программы «Информационные системы».",
      act_h: "Хобби и достижения", act_1: "Хобби: футбол и бокс",
      act_2: "1 место на районной олимпиаде", act_3: "3 место на городской олимпиаде",
      pro_h: "Проекты", pro_p: "Этот сайт: создан с помощью ИИ-ассистента в рамках курса по программной инженерии.",
      plan_h: "Планы на будущее", plan_p: "Продолжать изучать информационные системы и создавать новые программные проекты.",
      con_h: "Контакты", con_p: "Instagram:",
      pri_h: "Приватность", pri_p: "Сайт публикует только ту информацию, что показана здесь. На нём нет форм, cookie и аналитики. Выбранный язык хранится только в вашем браузере.",
      foot: "Программная инженерия, TSIS #01"
    },
    kk: {
      title: "Қайнар Сүлейман | Жеке сайт",
      skip: "Мазмұнға өту", brand: "Қайнар Сүлейман", menu: "Мәзір",
      nav_intro: "Басты бет", nav_education: "Білім", nav_subjects: "Пәндер", nav_activities: "Қызығушылықтар",
      nav_projects: "Жобалар", nav_plans: "Жоспарлар", nav_contact: "Байланыс", nav_privacy: "Құпиялылық",
      avatar_alt: "Иллюстрация: аватар белгісі",
      intro_h: "Сәлем, мен Қайнармын",
      intro_p: "Мен ҚБТУ-да «Ақпараттық жүйелер» мамандығында оқимын. Футбол мен боксты ұнатамын және бағдарламалық жасақтама жасауды үйреніп жүрмін.",
      edu_h: "Білім", edu_1: "Қазақстан-Британ техникалық университеті (ҚБТУ)", edu_2: "Мамандық: Ақпараттық жүйелер",
      sub_h: "Пәндер", sub_p: "Қазір «Ақпараттық жүйелер» бағдарламасы аясында бағдарламалық инженерияны оқып жатырмын.",
      act_h: "Хобби және жетістіктер", act_1: "Хобби: футбол және бокс",
      act_2: "Аудандық олимпиадада 1 орын", act_3: "Қалалық олимпиадада 3 орын",
      pro_h: "Жобалар", pro_p: "Осы сайт: бағдарламалық инженерия курсы аясында ЖИ-көмекшінің көмегімен жасалды.",
      plan_h: "Болашақ жоспарлар", plan_p: "Ақпараттық жүйелерді оқуды жалғастыру және жаңа бағдарламалық жобалар жасау.",
      con_h: "Байланыс", con_p: "Instagram:",
      pri_h: "Құпиялылық", pri_p: "Сайт тек осында көрсетілген ақпаратты жариялайды. Онда формалар, cookie және аналитика жоқ. Таңдалған тіл тек сіздің браузеріңізде сақталады.",
      foot: "Бағдарламалық инженерия, TSIS #01"
    }
  };

  function saved() { try { return localStorage.getItem("lang"); } catch (e) { return null; } }
  function save(l) { try { localStorage.setItem("lang", l); } catch (e) {} }

  function apply(lang) {
    if (!T[lang]) lang = "en";
    var d = T[lang];
    document.documentElement.setAttribute("lang", lang);
    document.title = d.title;
    var m = document.querySelector('meta[name="description"]');
    if (m) m.setAttribute("content", d.intro_p);
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n"); if (d[k] != null) el.textContent = d[k];
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-alt"); if (d[k]) el.setAttribute("alt", d[k]);
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-aria"); if (d[k]) el.setAttribute("aria-label", d[k]);
    });
    document.querySelectorAll("[data-lang]").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-lang") === lang ? "true" : "false");
    });
    save(lang);
  }

  document.querySelectorAll("[data-lang]").forEach(function (b) {
    b.addEventListener("click", function () { apply(b.getAttribute("data-lang")); });
  });

  var menu = document.querySelector('[data-testid="menu"]');
  var nav = document.getElementById("nav");
  menu.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    menu.setAttribute("aria-expanded", open ? "true" : "false");
  });
  nav.addEventListener("click", function (e) {
    if (e.target.tagName === "A") { nav.classList.remove("open"); menu.setAttribute("aria-expanded", "false"); }
  });

  var start = saved();
  if (!T[start]) {
    var n = (navigator.language || "en").slice(0, 2);
    start = T[n] ? n : (n === "kz" ? "kk" : "en");
  }
  apply(start);
})();
