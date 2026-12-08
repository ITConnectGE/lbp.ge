(function () {
  "use strict";

  var path = window.location.pathname;
  var lang = (path.match(/^\/(ka|ru|de|es|zh)(\/|$)/) || [0, "en"])[1];
  var base = "/" + lang + "/";

  var t = lang === "zh"
    ? {
        home: "首页",
        about: "关于我们",
        aboutGroup: "关于我们",
        founder: "创始人",
        keyPeople: "团队",
        services: "业务领域",
        clientsGroup: "客户",
        clients: "客户",
        results: "案例成果",
        jurisdictions: "司法管辖区",
        insightsGroup: "资讯",
        publications: "文章",
        media: "媒体报道",
        gallery: "图库",
        faq: "常见问题",
        careers: "招聘",
        contact: "联系我们",
        consultation: "预约咨询"
      }
    : lang === "es"
    ? {
        home: "Inicio",
        about: "Nosotros",
        aboutGroup: "Nosotros",
        founder: "Fundador",
        keyPeople: "Equipo",
        services: "Áreas de práctica",
        clientsGroup: "Clientes",
        clients: "Clientes",
        results: "Resultados",
        jurisdictions: "Jurisdicciones",
        insightsGroup: "Recursos",
        publications: "Publicaciones",
        media: "Medios",
        gallery: "Galería",
        faq: "FAQ",
        careers: "Empleo",
        contact: "Contacto",
        consultation: "Reservar consulta"
      }
    : lang === "de"
    ? {
        home: "Start",
        about: "Über uns",
        aboutGroup: "Über uns",
        founder: "Gründer",
        keyPeople: "Team",
        services: "Rechtsgebiete",
        clientsGroup: "Mandanten",
        clients: "Mandanten",
        results: "Ergebnisse",
        jurisdictions: "Jurisdiktionen",
        insightsGroup: "Insights",
        publications: "Publikationen",
        media: "Medien",
        gallery: "Galerie",
        faq: "FAQ",
        careers: "Karriere",
        contact: "Kontakt",
        consultation: "Beratung buchen"
      }
    : lang === "ru"
    ? {
        home: "Главная",
        about: "О нас",
        aboutGroup: "О нас",
        founder: "Основатель",
        keyPeople: "Команда",
        services: "Практики",
        clientsGroup: "Клиенты",
        clients: "Клиенты",
        results: "Результаты",
        jurisdictions: "Юрисдикции",
        insightsGroup: "Ресурсы",
        publications: "Публикации",
        media: "СМИ",
        gallery: "Галерея",
        faq: "FAQ",
        careers: "Карьера",
        contact: "Контакты",
        consultation: "Записаться на консультацию"
      }
    : lang === "ka"
    ? {
        home: "მთავარი",
        about: "ჩვენ შესახებ",
        aboutGroup: "ჩვენ შესახებ",
        founder: "დამფუძნებელი",
        keyPeople: "გუნდი",
        services: "სფეროები",
        clientsGroup: "კლიენტები",
        clients: "კლიენტები",
        results: "შედეგები",
        jurisdictions: "იურისდიქციები",
        insightsGroup: "რესურსები",
        publications: "პუბლიკაციები",
        media: "მედია",
        gallery: "გალერია",
        faq: "FAQ",
        careers: "კარიერა",
        contact: "კონტაქტი",
        consultation: "კონსულტაციის დაჯავშნა"
      }
    : {
        home: "Home",
        about: "About",
        aboutGroup: "About",
        founder: "Founder",
        keyPeople: "Key People",
        services: "Practice",
        clientsGroup: "Clients",
        clients: "Clients",
        results: "Results",
        jurisdictions: "Jurisdictions",
        insightsGroup: "Insights",
        publications: "Publications",
        media: "Media",
        gallery: "Gallery",
        faq: "FAQ",
        careers: "Careers",
        contact: "Contact",
        consultation: "Book a Consultation",
      };

  var header = document.querySelector(".header");
  if (!header) return;

  var LANGS = [
    { code: "en", label: "EN", name: "English" },
    { code: "ka", label: "KA", name: "ქართული" },
    { code: "ru", label: "RU", name: "Русский" },
    { code: "de", label: "DE", name: "Deutsch" },
    { code: "es", label: "ES", name: "Español" },
    { code: "zh", label: "ZH", name: "简体中文" }
  ];

  function langSwitcher(id) {
    var cur = LANGS.filter(function (l) { return l.code === lang; })[0] || LANGS[0];
    var items = LANGS.map(function (l) {
      return '<li><button type="button" role="option" data-lang="' + l.code + '"' +
        (l.code === lang ? ' class="active" aria-selected="true"' : ' aria-selected="false"') +
        ' lang="' + l.code + '"><span class="lang-item-code">' + l.label + '</span><span class="lang-item-name">' + l.name + '</span>' +
        (l.code === lang ? '<span class="lang-item-check" aria-hidden="true"></span>' : '') + '</button></li>';
    }).join('');
    return (
      '<div class="lang-switch" id="' + id + '">' +
        '<button type="button" class="lang-switch-btn" aria-haspopup="listbox" aria-expanded="false" aria-label="Language: ' + cur.name + '">' +
          '<svg class="lang-globe" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/></svg>' +
          '<span class="lang-code">' + cur.label + '</span><span class="lang-caret" aria-hidden="true"></span>' +
        '</button>' +
        '<ul class="lang-switch-menu" role="listbox">' + items + '</ul>' +
      '</div>'
    );
  }

  function navItem(href, cls, label) {
    return '<li class="item-container"><a href="' + href + '" class="item ' + cls + '">' + label + '</a></li>';
  }

  function dropdown(label, items) {
    var children = items.map(function (it) {
      return '<li><a href="' + it.href + '">' + it.label + '</a></li>';
    }).join('');
    return (
      '<li class="item-container has-dropdown">' +
        '<button class="item dropdown-toggle" type="button" aria-expanded="false">' +
          label +
          '<span class="dropdown-caret" aria-hidden="true"></span>' +
        '</button>' +
        '<ul class="dropdown-menu">' + children + '</ul>' +
      '</li>'
    );
  }

  var aboutGroup = dropdown(t.aboutGroup, [
    { href: base + '#about', label: t.about },
    { href: base + '#founder', label: t.founder },
    { href: base + '#services', label: t.services },
    // { href: base + 'key-people/', label: t.keyPeople },  // TEMP HIDDEN: restore when Key People content is ready
  ]);

  // TEMP HIDDEN: Clients dropdown — restore when Clients/Results content is ready.
  // var clientsGroup = dropdown(t.clientsGroup, [
  //   { href: base + 'clients/', label: t.clients },
  //   { href: base + 'results/', label: t.results },
  //   { href: base + '#jurisdictions', label: t.jurisdictions },
  // ]);

  var insightsGroup = dropdown(t.insightsGroup, [
    { href: base + 'publications/', label: t.publications },
    { href: base + 'media/', label: t.media },
    { href: base + 'gallery/', label: t.gallery },
    { href: base + 'clients/', label: t.clients },
    { href: base + 'faq/', label: t.faq },
  ]);

  header.innerHTML =
    '<div class="logo">' +
      '<a href="' + base + '">' +
        '<img src="/img/logo.png" alt="LBP Logo" />' +
      '</a>' +
    '</div>' +
    '<ul class="nav">' +
      '<li class="header-cta-container"><a href="' + base + 'consultation/" class="header-cta">' + t.consultation + '</a></li>' +
      navItem(base + '#home', 'home', t.home) +
      aboutGroup +
      // clientsGroup +  // TEMP HIDDEN — restore when Clients/Results content is ready
      navItem(base + '#jurisdictions', '', t.jurisdictions) +  // TEMP standalone — remove when clientsGroup is restored
      insightsGroup +
      navItem(base + 'vacancies/', 'careers', t.careers) +
      navItem(base + 'contact/', 'contact', t.contact) +
      '<li class="nav-right-start">' + langSwitcher('lang-switch-desktop') + '</li>' +
      '<li><button id="themeToggle" aria-label="Switch to dark mode"></button></li>' +
    '</ul>' +
    '<div class="burder-content">' +
      langSwitcher('lang-switch-mobile') +
      '<button id="themeToggle" aria-label="Switch to dark mode"></button>' +
      '<div class="burger" onclick="toggleMenu()">' +
        '<span></span><span></span><span></span>' +
      '</div>' +
    '</div>';

  // Language switcher: button + dropdown list (a native <select> can't show images).
  document.querySelectorAll(".lang-switch").forEach(function (sw) {
    var btn = sw.querySelector(".lang-switch-btn");
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = !sw.classList.contains("open");
      document.querySelectorAll(".lang-switch.open").forEach(function (o) { o.classList.remove("open"); });
      sw.classList.toggle("open", open);
      btn.setAttribute("aria-expanded", open);
    });
    sw.querySelectorAll("[data-lang]").forEach(function (opt) {
      opt.addEventListener("click", function (e) {
        e.stopPropagation();
        sw.classList.remove("open");
        if (typeof changeLanguage === "function") changeLanguage(opt.getAttribute("data-lang"));
      });
    });
  });
  document.addEventListener("click", function () {
    document.querySelectorAll(".lang-switch.open").forEach(function (o) {
      o.classList.remove("open");
      o.querySelector(".lang-switch-btn").setAttribute("aria-expanded", "false");
    });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") document.querySelectorAll(".lang-switch.open").forEach(function (o) { o.classList.remove("open"); });
  });

  // Dropdown toggle handling — click on mobile, hover on desktop (CSS).
  document.querySelectorAll(".has-dropdown .dropdown-toggle").forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      var parent = btn.parentElement;
      var open = parent.classList.toggle("open");
      btn.setAttribute("aria-expanded", open);
      // close siblings
      document.querySelectorAll(".has-dropdown.open").forEach(function (other) {
        if (other !== parent) {
          other.classList.remove("open");
          var b = other.querySelector(".dropdown-toggle");
          if (b) b.setAttribute("aria-expanded", "false");
        }
      });
    });
  });

  // Callback Request modal (floating button + [data-callback] triggers)
  if (!document.querySelector('script[src="/scripts/callback.js"]')) {
    var cb = document.createElement("script");
    cb.src = "/scripts/callback.js";
    cb.defer = true;
    document.body.appendChild(cb);
  }

  // click outside closes dropdowns
  document.addEventListener("click", function () {
    document.querySelectorAll(".has-dropdown.open").forEach(function (el) {
      el.classList.remove("open");
      var b = el.querySelector(".dropdown-toggle");
      if (b) b.setAttribute("aria-expanded", "false");
    });
  });
})();
