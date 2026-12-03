/**
 * Article page extras: reading progress bar, related cards and prev/next links.
 * Everything is derived from window.BLOG_POSTS so a new post needs no page edits.
 */
(function () {
  var article = document.querySelector(".article[data-slug]");
  if (!article) return;

  var lang = (window.location.pathname.match(/^\/(ka|ru|de|es|zh)(\/|$)/) || [0, "en"])[1];
  var base = "/" + lang + "/blog/";

  var T = {
    ka: {
      related: "მსგავსი პუბლიკაციები",
      all: "ყველა პუბლიკაცია",
      prev: "წინა სტატია",
      next: "შემდეგი სტატია",
      min: "წთ"
    },
    ru: {
      related: "Похожие публикации",
      all: "Все публикации",
      prev: "Предыдущая статья",
      next: "Следующая статья",
      min: "мин"
    },
    zh: {
      related: "相关文章",
      all: "全部文章",
      prev: "上一篇",
      next: "下一篇",
      min: "分钟阅读"
    },
    es: {
      related: "Publicaciones relacionadas",
      all: "Todas las publicaciones",
      prev: "Artículo anterior",
      next: "Artículo siguiente",
      min: "min de lectura"
    },
    de: {
      related: "Ähnliche Publikationen",
      all: "Alle Publikationen",
      prev: "Vorheriger Artikel",
      next: "Nächster Artikel",
      min: "Min. Lesezeit"
    },
    en: {
      related: "Related publications",
      all: "All publications",
      prev: "Previous article",
      next: "Next article",
      min: "min read"
    }
  }[lang];

  var MONTHS = {
    ka: ["იანვარი", "თებერვალი", "მარტი", "აპრილი", "მაისი", "ივნისი",
         "ივლისი", "აგვისტო", "სექტემბერი", "ოქტომბერი", "ნოემბერი", "დეკემბერი"],
    ru: ["января", "февраля", "марта", "апреля", "мая", "июня",
         "июля", "августа", "сентября", "октября", "ноября", "декабря"],
    zh: ["1月", "2月", "3月", "4月", "5月", "6月",
         "7月", "8月", "9月", "10月", "11月", "12月"],
    es: ["enero", "febrero", "marzo", "abril", "mayo", "junio",
         "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"],
    de: ["Januar", "Februar", "März", "April", "Mai", "Juni",
         "Juli", "August", "September", "Oktober", "November", "Dezember"],
    en: ["January", "February", "March", "April", "May", "June",
         "July", "August", "September", "October", "November", "December"]
  }[lang];

  function fmtDate(iso) {
    var p = iso.split("-");
    var month = MONTHS[parseInt(p[1], 10) - 1];
    if (lang === "ka") return parseInt(p[2], 10) + " " + month + ", " + p[0];
    if (lang === "de") return parseInt(p[2], 10) + ". " + month + " " + p[0];
    if (lang === "es") return parseInt(p[2], 10) + " de " + month + " de " + p[0];
    if (lang === "zh") return p[0] + "年" + parseInt(p[1], 10) + "月" + parseInt(p[2], 10) + "日";
    return parseInt(p[2], 10) + " " + month + " " + p[0];
  }

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  /* ---------- reading progress ---------- */
  var bar = document.getElementById("readingProgress");
  if (bar) {
    var tick = function () {
      var rect = article.getBoundingClientRect();
      var total = rect.height - window.innerHeight;
      var done = total > 0 ? (-rect.top) / total : 0;
      bar.style.width = Math.min(100, Math.max(0, done * 100)) + "%";
    };
    window.addEventListener("scroll", tick, { passive: true });
    window.addEventListener("resize", tick);
    tick();
  }

  var posts = window.BLOG_POSTS;
  if (!posts) return;

  var slug = article.getAttribute("data-slug");
  var idx = -1;
  for (var i = 0; i < posts.length; i++) {
    if (posts[i].slug === slug) { idx = i; break; }
  }
  if (idx === -1) return;
  var current = posts[idx];

  function catLabel(key) {
    for (var i = 0; i < window.BLOG_CATEGORIES.length; i++) {
      if (window.BLOG_CATEGORIES[i].key === key) return window.BLOG_CATEGORIES[i][lang];
    }
    return key;
  }

  /* ---------- related: same category first, then nearest by date ---------- */
  var relatedBox = document.getElementById("relatedPosts");
  if (relatedBox) {
    var others = posts.filter(function (p) { return p.slug !== slug; });
    var sameCat = others.filter(function (p) { return p.cat === current.cat; });
    var rest = others.filter(function (p) { return p.cat !== current.cat; });
    var picks = sameCat.concat(rest).slice(0, 3);

    relatedBox.innerHTML =
      '<div class="related-head"><h2>' + T.related + "</h2>" +
      '<a href="' + base + '">' + T.all + "</a></div>" +
      '<div class="related-grid">' + picks.map(function (p) {
        return '<a class="post-card" href="' + base + p.slug + '/">' +
          '<div class="post-card-media">' +
            '<img src="' + (p[lang].card || p.card) + '" alt="' + esc(p[lang].title) + '" loading="lazy" />' +
            '<span class="post-badge">' + esc(catLabel(p.cat)) + "</span>" +
          "</div>" +
          '<div class="post-card-body"><h3>' + esc(p[lang].title) + "</h3>" +
          '<p class="post-card-excerpt">' + esc(p[lang].excerpt) + "</p>" +
          '<div class="post-meta">' +
          // posts published without a byline simply omit it
          (p[lang].author
            ? '<span class="post-author">' + esc(p[lang].author) + "</span>" +
              '<span class="dot">·</span>' : "") +
          '<time datetime="' + p.date + '">' + fmtDate(p.date) + "</time>" +
          '<span class="dot">·</span><span>' + p.read + " " + T.min + "</span></div>" +
          "</div></a>";
      }).join("") + "</div>";
  }

  /* ---------- prev / next ---------- */
  var navBox = document.getElementById("articleNav");
  if (navBox) {
    var newer = posts[idx - 1];
    var older = posts[idx + 1];
    var html = "";
    if (newer) {
      html += '<a class="prev" href="' + base + newer.slug + '/">' +
        '<span class="article-nav-label">‹ ' + T.prev + "</span>" +
        '<span class="article-nav-title">' + esc(newer[lang].title) + "</span></a>";
    }
    if (older) {
      html += '<a class="next" href="' + base + older.slug + '/">' +
        '<span class="article-nav-label">' + T.next + " ›</span>" +
        '<span class="article-nav-title">' + esc(older[lang].title) + "</span></a>";
    }
    navBox.innerHTML = html;
    if (!newer || !older) navBox.style.gridTemplateColumns = "1fr";
  }
})();
