/**
 * Single source of truth for the blog index, search, filters and related cards.
 * Add a post here and it appears everywhere; `slug` must match the folder name
 * under /ka/blog/ and /en/blog/. Posts are ordered newest first.
 */
window.BLOG_CATEGORIES = [
  {
    "key": "corporate",
    "ka": "კორპორაციული სამართალი",
    "en": "Corporate",
    "ru": "Корпоративное право",
    "de": "Gesellschaftsrecht"
  },
  {
    "key": "tax",
    "ka": "საგადასახადო",
    "en": "Tax",
    "ru": "Налоги",
    "de": "Steuerrecht"
  },
  {
    "key": "labour",
    "ka": "შრომითი სამართალი",
    "en": "Employment",
    "ru": "Трудовое право",
    "de": "Arbeitsrecht"
  },
  {
    "key": "disputes",
    "ka": "დავები და აღსრულება",
    "en": "Disputes",
    "ru": "Споры и исполнение",
    "de": "Streitbeilegung & Vollstreckung"
  },
  {
    "key": "crypto",
    "ka": "კრიპტო და ვირტ. აქტივები",
    "en": "Crypto",
    "ru": "Криптоактивы",
    "de": "Krypto-Assets"
  },
  {
    "key": "criminal",
    "ka": "სისხლის სამართალი",
    "en": "Criminal",
    "ru": "Уголовное право",
    "de": "Strafrecht"
  },
  {
    "key": "ip",
    "ka": "ინტელექტუალური საკუთრება",
    "en": "IP",
    "ru": "Интеллектуальная собственность",
    "de": "Geistiges Eigentum"
  },
  {
    "key": "it",
    "ka": "IT და მონაცემთა დაცვა",
    "en": "IT & Data",
    "ru": "IT и защита данных",
    "de": "IT & Datenschutz"
  },
  {
    "key": "permits",
    "ka": "ნებართვები და ლიცენზიები",
    "en": "Permits & Licensing",
    "ru": "Разрешения и лицензии",
    "de": "Genehmigungen & Lizenzen"
  },
  {
    "key": "agri",
    "ka": "სამეურნეო სამართალი",
    "en": "Agricultural",
    "ru": "Аграрное право",
    "de": "Agrarrecht"
  },
  {
    "key": "health",
    "ka": "სამედიცინო სამართალი",
    "en": "Medical",
    "ru": "Медицинское право",
    "de": "Medizinrecht"
  },
  {
    "key": "sport",
    "ka": "სპორტის სამართალი",
    "en": "Sport",
    "ru": "Спортивное право",
    "de": "Sportrecht"
  }
];

window.BLOG_POSTS = [
  {
    "slug": "CustomsViolations",
    "date": "2026-11-27",
    "cat": "tax",
    "card": "/img/blog/19-customs-banner.png",
    "hero": "/img/blog/19-customs-banner.png",
    "read": 4,
    "ka": {
      "title": "საბაჟო წესების დარღვევა იმპორტისას",
      "subtitle": "რა სანქციები ემუქრება ბიზნესს",
      "excerpt": "დაგვიანებული დეკლარაცია, არასწორად შერჩეული სასაქონლო კოდი, უზუსტობა თანმხლებ დოკუმენტში - ეს ხშირად უბრალო ტექნიკურ შეცდომად ითვლება.",
      "author": ""
    },
    "en": {
      "title": "Customs Rule Violations During Import",
      "subtitle": "What Sanctions Threaten Businesses",
      "excerpt": "A late declaration, an incorrectly selected commodity code, an inaccuracy in an accompanying document, this is often considered a simple technical mistake.",
      "author": ""
    },
    "ru": {
      "title": "Нарушение таможенных правил при импорте",
      "subtitle": "Какие санкции грозят бизнесу",
      "excerpt": "Задержанная декларация, неправильно выбранный товарный код, неточность в сопроводительном документе, это часто считается простой технической ошибкой.",
      "author": ""
    },
    "de": {
      "title": "Verstöße gegen Zollvorschriften bei der Einfuhr",
      "subtitle": "Welche Sanktionen Unternehmen drohen",
      "excerpt": "Eine verspätete Anmeldung, ein falsch gewählter Warencode, eine Ungenauigkeit in einem Begleitdokument – all das gilt oft als einfacher technischer Fehler.",
      "author": ""
    }
  },
  {
    "slug": "PharmaRegistration",
    "date": "2026-11-27",
    "cat": "health",
    "card": "/img/blog/39-pharma-banner.png",
    "hero": "/img/blog/39-pharma-banner.png",
    "read": 4,
    "ka": {
      "title": "ფარმაცევტული პროდუქტის რეგისტრაცია საქართველოში",
      "subtitle": "რამდენ ხანს გრძელდება პროცესი",
      "excerpt": "ერთ-ერთი მთავარი და მნიშვნელოვანი კითხვა, რომელსაც ფარმაცევტული კომპანია სვამს საქართველოს ბაზარზე შესვლისას, არის ის, თუ რამდენ ხანს გასტანს რეგისტრაცია და როდის შეუძლია…",
      "author": ""
    },
    "en": {
      "title": "Pharmaceutical Product Registration in Georgia",
      "subtitle": "How Long Does the Process Take",
      "excerpt": "One of the main and most important questions a pharmaceutical company asks when entering the Georgian market is how long registration will take and when it can enter the…",
      "author": ""
    },
    "ru": {
      "title": "Регистрация фармацевтической продукции в Грузии",
      "subtitle": "Сколько длится процесс",
      "excerpt": "Один из главных и важнейших вопросов, который задаёт фармацевтическая компания при выходе на рынок Грузии, это то, сколько продлится регистрация и когда она сможет выйти на…",
      "author": ""
    },
    "de": {
      "title": "Registrierung pharmazeutischer Produkte in Georgien",
      "subtitle": "Wie lange dauert das Verfahren?",
      "excerpt": "Eine der wichtigsten Fragen, die sich ein Pharmaunternehmen beim Eintritt in den georgischen Markt stellt, lautet: Wie lange dauert die Registrierung und wann kann es auf den Markt…",
      "author": ""
    }
  },
  {
    "slug": "FreeIndustrialZones",
    "date": "2026-11-27",
    "cat": "tax",
    "card": "/img/blog/29-free-zone-banner.png",
    "hero": "/img/blog/29-free-zone-banner.png",
    "read": 6,
    "ka": {
      "title": "თავისუფალი ინდუსტრიული ზონები საქართველოში",
      "subtitle": "საგადასახადო შეღავათები და პირობები",
      "excerpt": "2008 წლიდან საქართველოში მოქმედებენ ტერიტორიები, სადაც ჩვეულებრივი საგადასახადო წესები პრაქტიკულად აღარ მოქმედებენ.",
      "author": ""
    },
    "en": {
      "title": "Free Industrial Zones in Georgia",
      "subtitle": "Tax Benefits and Conditions",
      "excerpt": "Since 2008, territories have been operating in Georgia where ordinary tax rules practically no longer apply.",
      "author": ""
    },
    "ru": {
      "title": "Свободные индустриальные зоны в Грузии",
      "subtitle": "Налоговые льготы и условия",
      "excerpt": "С 2008 года в Грузии действуют территории, где обычные налоговые правила практически больше не действуют.",
      "author": ""
    },
    "de": {
      "title": "Freie Industriezonen in Georgien",
      "subtitle": "Steuervorteile und Bedingungen",
      "excerpt": "Seit 2008 gibt es in Georgien Gebiete, in denen die gewöhnlichen Steuerregeln praktisch nicht mehr gelten.",
      "author": ""
    }
  },
  {
    "slug": "GamblingRegulation",
    "date": "2026-11-27",
    "cat": "permits",
    "card": "/img/blog/30-gambling-license-banner.png",
    "hero": "/img/blog/30-gambling-license-banner.png",
    "read": 6,
    "ka": {
      "title": "აზარტული თამაშების ბიზნესის რეგულირება საქართველოში",
      "subtitle": "ვინ იღებს ლიცენზიას და რა პირობებით",
      "excerpt": "ვინც საქართველოში კაზინოს ან სათამაშო აპარატების სალონის გახსნაზე ფიქრობს, პირველ რიგში ერთ კანონს შეხვდება „ლატარიების, აზარტული და მომგებიანი თამაშობების მოწყობის შესახებ\"…",
      "author": ""
    },
    "en": {
      "title": "Gambling Business Regulation in Georgia",
      "subtitle": "Who Gets a License and Under What Conditions",
      "excerpt": "Anyone thinking about opening a casino or a slot machine salon in Georgia will first encounter one law the Law of Georgia \"On the Arrangement of Lotteries, Gambling and…",
      "author": ""
    },
    "ru": {
      "title": "Регулирование игорного бизнеса в Грузии",
      "subtitle": "Кто получает лицензию и на каких условиях",
      "excerpt": "Тот, кто задумывается об открытии казино или салона игровых автоматов в Грузии, в первую очередь столкнётся с одним законом Законом Грузии \"Об организации лотерей, азартных и…",
      "author": ""
    },
    "de": {
      "title": "Regulierung des Glücksspielgeschäfts in Georgien",
      "subtitle": "Wer eine Lizenz erhält und unter welchen Bedingungen",
      "excerpt": "Wer in Georgien ein Kasino oder eine Spielautomatenhalle eröffnen möchte, stößt zuerst auf das Gesetz Georgiens „Über die Veranstaltung von Lotterien, Glücksspielen und Gewinnspielen“…",
      "author": ""
    }
  },
  {
    "slug": "ForeignJudgmentEnforcement",
    "date": "2026-11-27",
    "cat": "disputes",
    "card": "/img/blog/26-foreign-judgment-banner.png",
    "hero": "/img/blog/26-foreign-judgment-banner.png",
    "read": 3,
    "ka": {
      "title": "უცხოური სასამართლო გადაწყვეტილების ცნობა და აღსრულება საქართველოში",
      "subtitle": "",
      "excerpt": "უცხოეთის სასამართლოს გადაწყვეტილება, თუნდაც კანონიერ ძალაში იყოს შესული, საქართველოში თავისთავად არაფერს აღასრულებს.",
      "author": ""
    },
    "en": {
      "title": "Recognition and Enforcement of Foreign Court Judgments in Georgia",
      "subtitle": "",
      "excerpt": "A foreign court's judgment, even if it has entered into legal force, does not enforce itself in Georgia.",
      "author": ""
    },
    "ru": {
      "title": "Признание и исполнение решений иностранных судов в Грузии",
      "subtitle": "",
      "excerpt": "Решение иностранного суда, даже вступившее в законную силу, само по себе ничего не исполняет в Грузии.",
      "author": ""
    },
    "de": {
      "title": "Anerkennung und Vollstreckung ausländischer Gerichtsurteile in Georgien",
      "subtitle": "",
      "excerpt": "Das Urteil eines ausländischen Gerichts wird in Georgien nicht von selbst vollstreckt, selbst wenn es rechtskräftig geworden ist.",
      "author": ""
    }
  },
  {
    "slug": "CoAuthorshipDisputes",
    "date": "2026-11-27",
    "cat": "ip",
    "card": "/img/blog/15-coauthorship-banner.png",
    "hero": "/img/blog/15-coauthorship-banner.png",
    "read": 7,
    "ka": {
      "title": "თანაავტორობის დავა შემოქმედებით პროექტებში",
      "subtitle": "ვის ეკუთვნის საბოლოო პროდუქტი",
      "excerpt": "ჯგუფი ადამიანები ერთად წერს სიმღერას, იღებს მოკლემეტრაჟიან ფილმს, ქმნის ბრენდის ვიზუალურ სახეს ან წიგნზე მუშაობს.",
      "author": ""
    },
    "en": {
      "title": "Co-Authorship Disputes in Creative Projects",
      "subtitle": "Who Owns the Final Product",
      "excerpt": "A group of people writes a song together, shoots a short film, creates a brand's visual identity, or works on a book.",
      "author": ""
    },
    "ru": {
      "title": "Спор о соавторстве в творческих проектах",
      "subtitle": "Кому принадлежит конечный продукт",
      "excerpt": "Группа людей вместе пишет песню, снимает короткометражный фильм, создаёт визуальный образ бренда или работает над книгой.",
      "author": ""
    },
    "de": {
      "title": "Streitigkeiten über Miturheberschaft in kreativen Projekten",
      "subtitle": "Wem gehört das Endprodukt?",
      "excerpt": "Eine Gruppe von Menschen schreibt gemeinsam einen Song, dreht einen Kurzfilm, entwickelt das visuelle Erscheinungsbild einer Marke oder arbeitet an einem Buch.",
      "author": ""
    }
  },
  {
    "slug": "EnvironmentalViolations",
    "date": "2026-11-27",
    "cat": "permits",
    "card": "/img/blog/23-environmental-banner.png",
    "hero": "/img/blog/23-environmental-banner.png",
    "read": 5,
    "ka": {
      "title": "ხმაურის, ემისიისა და გარემოსდაცვითი ნორმების დარღვევა საწარმოში",
      "subtitle": "რა ჯარიმები ემუქრება ბიზნესს",
      "excerpt": "ქარხანა მუშაობს, კვამლი ადის, ღამის ცვლაში აგრეგატი ბოლომდე ხმაურობს და მეზობელი უბანი უკვე თვეებია საჩივრებს წერს.",
      "author": ""
    },
    "en": {
      "title": "Violations of Noise, Emission and Environmental Standards at an Enterprise",
      "subtitle": "What Fines a Business Faces",
      "excerpt": "The factory is running, smoke is rising, the machinery in the night shift is making noise at full volume, and the neighboring district has been writing complaints for months…",
      "author": ""
    },
    "ru": {
      "title": "Нарушение норм шума, эмиссии и охраны окружающей среды на предприятии",
      "subtitle": "Какие штрафы грозят бизнесу",
      "excerpt": "Завод работает, поднимается дым, в ночную смену агрегат шумит на полную мощность, а соседний квартал уже месяцами пишет жалобы.",
      "author": ""
    },
    "de": {
      "title": "Verstöße gegen Lärm-, Emissions- und Umweltstandards in Unternehmen",
      "subtitle": "Welche Geldbußen einem Unternehmen drohen",
      "excerpt": "Die Fabrik läuft, Rauch steigt auf, die Anlagen der Nachtschicht lärmen mit voller Lautstärke, und das Nachbarviertel schreibt seit Monaten Beschwerden…",
      "author": ""
    }
  },
  {
    "slug": "InfluencerBrandDispute",
    "date": "2026-11-27",
    "cat": "disputes",
    "card": "/img/blog/32-influencer-banner.png",
    "hero": "/img/blog/32-influencer-banner.png",
    "read": 3,
    "ka": {
      "title": "ონლაინ ინფლუენსერისა და ბრენდის დავა",
      "subtitle": "სარეკლამო კონტრაქტის დარღვევის შედეგები",
      "excerpt": "ბრენდი უხდის ინფლუენსერს პროდუქტის რეკლამირებისთვის, ხოლო ინფლუენსერი პოსტს არ აქვეყნებს, აქვეყნებს დაგვიანებით, ან იმაზე განსხვავებულად ვიდრე შეთანხმდნენ, ან პირიქით…",
      "author": ""
    },
    "en": {
      "title": "Online Influencer and Brand Dispute",
      "subtitle": "Consequences of Breaching an Advertising Contract",
      "excerpt": "The brand pays the influencer to advertise a product, and the influencer does not publish the post, publishes it late, or publishes something different from what was agreed…",
      "author": ""
    },
    "ru": {
      "title": "Спор онлайн-инфлюенсера и бренда",
      "subtitle": "Последствия нарушения рекламного контракта",
      "excerpt": "Бренд платит инфлюенсеру за рекламу продукта, а инфлюенсер не публикует пост, публикует его с опозданием или иначе, чем было согласовано, или наоборот: контент уже…",
      "author": ""
    },
    "de": {
      "title": "Streit zwischen Online-Influencer und Marke",
      "subtitle": "Folgen der Verletzung eines Werbevertrags",
      "excerpt": "Die Marke bezahlt den Influencer für die Bewerbung eines Produkts, und der Influencer veröffentlicht den Beitrag nicht, zu spät oder anders als vereinbart…",
      "author": ""
    }
  },
  {
    "slug": "AlcoholTobaccoRegulation",
    "date": "2026-11-27",
    "cat": "permits",
    "card": "/img/blog/9-alcohol-tobacco-banner.png",
    "hero": "/img/blog/9-alcohol-tobacco-banner.png",
    "read": 4,
    "ka": {
      "title": "ალკოჰოლი და თამბაქო საქართველოში",
      "subtitle": "ორი განსხვავებული მექანიზმი",
      "excerpt": "ორი მეწარმე ხსნის ბიზნესს ერთსა და იმავე კვირაში: ერთი პატარა ლუდსახარშს, მეორე ხსნის სუპერმარკეტს, სადაც სხვა საქონელთან ერთად ღვინოსა და სიგარეტსაც გაყიდის.",
      "author": ""
    },
    "en": {
      "title": "Alcohol and Tobacco in Georgia",
      "subtitle": "Two Different Mechanisms",
      "excerpt": "Two entrepreneurs open businesses in the same week: one a small brewery, the other a supermarket that, among other goods, will also sell wine and cigarettes.",
      "author": ""
    },
    "ru": {
      "title": "Алкоголь и табак в Грузии",
      "subtitle": "Два разных механизма",
      "excerpt": "Два предпринимателя открывают бизнес на одной и той же неделе: один, небольшую пивоварню, другой, супермаркет, где, наряду с другими товарами, будет продавать вино и сигареты.",
      "author": ""
    },
    "de": {
      "title": "Alkohol und Tabak in Georgien",
      "subtitle": "Zwei unterschiedliche Mechanismen",
      "excerpt": "Zwei Unternehmer eröffnen in derselben Woche ein Geschäft: der eine eine kleine Brauerei, der andere einen Supermarkt, der neben anderen Waren auch Wein und Zigaretten verkaufen wird.",
      "author": ""
    }
  },
  {
    "slug": "PublicProcurementAppeals",
    "date": "2026-11-27",
    "cat": "disputes",
    "card": "/img/blog/40-procurement-banner.png",
    "hero": "/img/blog/40-procurement-banner.png",
    "read": 4,
    "ka": {
      "title": "სახელმწიფო შესყიდვების შედეგების გასაჩივრება",
      "subtitle": "რა გზა აქვს დამარცხებულ პრეტენდენტს",
      "excerpt": "კომპანია თვეების განმავლობაში ემზადებოდა სახელმწიფო ტენდერისთვის, ყველა მოთხოვნას აკმაყოფილებდა, მაგრამ გაიმარჯვა სხვა კომპანიამ, და ისეთ გარემოებებში, რომლებიც პროცედურის…",
      "author": ""
    },
    "en": {
      "title": "Challenging the Results of Public Procurement",
      "subtitle": "What Options Does a Losing Bidder Have",
      "excerpt": "A company spent months preparing for a state tender and met every requirement, but another company won, and under circumstances that cast doubt on the integrity of the…",
      "author": ""
    },
    "ru": {
      "title": "Обжалование результатов государственных закупок",
      "subtitle": "Какой путь есть у проигравшего претендента",
      "excerpt": "Компания месяцами готовилась к государственному тендеру, соответствовала всем требованиям, но победила другая компания, причём при обстоятельствах, которые ставят под…",
      "author": ""
    },
    "de": {
      "title": "Anfechtung der Ergebnisse öffentlicher Vergabeverfahren",
      "subtitle": "Welche Möglichkeiten hat ein unterlegener Bieter?",
      "excerpt": "Ein Unternehmen hat sich monatelang auf eine staatliche Ausschreibung vorbereitet und alle Anforderungen erfüllt, doch gewonnen hat ein anderes – unter Umständen, die Zweifel an der Integrität des…",
      "author": ""
    }
  },
  {
    "slug": "CyberattackDataBreach",
    "date": "2026-11-27",
    "cat": "it",
    "card": "/img/blog/46-cyber-banner.png",
    "hero": "/img/blog/46-cyber-banner.png",
    "read": 7,
    "ka": {
      "title": "კიბერშეტევა და მონაცემთა გაჟონვა, რა ვალდებულებები აქვს კომპანიას",
      "subtitle": "",
      "excerpt": "კიბერშეტევა კომპანიისთვის ერთდროულად ტექნიკური და სამართლებრივი პრობლემაა. სისტემის აღდგენასთან ერთად უნდა გადაწყდეს, ვის უნდა ეცნობოს, რა ვადაში და რა ინფორმაციით.",
      "author": ""
    },
    "en": {
      "title": "Cyberattack and Data Breach, What Obligations Does a Company Have",
      "subtitle": "",
      "excerpt": "A cyberattack is both a technical and a legal problem for a company.",
      "author": ""
    },
    "ru": {
      "title": "Кибератака и утечка данных",
      "subtitle": "Какие обязанности есть у компании",
      "excerpt": "Кибератака для компании является одновременно технической и юридической проблемой.",
      "author": ""
    },
    "de": {
      "title": "Cyberangriff und Datenpanne: Welche Pflichten hat ein Unternehmen?",
      "subtitle": "",
      "excerpt": "Ein Cyberangriff ist für ein Unternehmen zugleich ein technisches und ein rechtliches Problem.",
      "author": ""
    }
  },
  {
    "slug": "TelemedicineRegulation",
    "date": "2026-11-27",
    "cat": "health",
    "card": "/img/blog/54-telemedicine-banner.png",
    "hero": "/img/blog/54-telemedicine-banner.png",
    "read": 5,
    "ka": {
      "title": "ტელემედიცინის სამართლებრივი რეგულირება საქართველოში",
      "subtitle": "",
      "excerpt": "ონლაინ კონსულტაცია ექიმთან, ანალიზის პასუხის დისტანციური განხილვა ან რეგიონის ექიმის გასაუბრება თბილისელ სპეციალისტთან უკვე ჩვეულებრივი პრაქტიკაა.",
      "author": ""
    },
    "en": {
      "title": "Legal Regulation of Telemedicine in Georgia",
      "subtitle": "",
      "excerpt": "Online consultations with doctors, remote discussions of test results, or consultations between a regional doctor and a specialist in Tbilisi have already become common…",
      "author": ""
    },
    "ru": {
      "title": "Правовое регулирование телемедицины в Грузии",
      "subtitle": "",
      "excerpt": "Онлайн-консультации с врачами, дистанционное обсуждение результатов анализов или консультации между региональным врачом и специалистом из Тбилиси уже стали обычной практикой.",
      "author": ""
    },
    "de": {
      "title": "Rechtliche Regulierung der Telemedizin in Georgien",
      "subtitle": "",
      "excerpt": "Online-Konsultationen beim Arzt, die Fernbesprechung von Laborbefunden oder die Beratung eines Arztes aus der Region mit einem Spezialisten in Tbilisi sind bereits gängige…",
      "author": ""
    }
  },
  {
    "slug": "SportsArbitrationCAS",
    "date": "2026-11-27",
    "cat": "sport",
    "card": "/img/blog/50-sports-cas-banner.png",
    "hero": "/img/blog/50-sports-cas-banner.png",
    "read": 5,
    "ka": {
      "title": "სპორტული არბიტრაჟი (CAS): რატომ ირჩევენ და როგორ შეიტანება საჩივარი",
      "subtitle": "",
      "excerpt": "სპორტულ დავას ხშირად დრო წყვეტს: სეზონი მთავრდება, სატრანსფერო ფანჯარა იხურება, სპორტსმენის ასაკი კარიერას ზღუდავს.",
      "author": ""
    },
    "en": {
      "title": "Sports Arbitration (CAS): Why Parties Choose It and How to File an Appeal",
      "subtitle": "",
      "excerpt": "Time often decides a sports dispute: the season ends, the transfer window closes, an athlete’s age limits a career.",
      "author": ""
    },
    "ru": {
      "title": "Спортивный арбитраж (CAS): почему его выбирают и как подаётся жалоба",
      "subtitle": "",
      "excerpt": "Спортивный спор часто решает время: сезон заканчивается, трансферное окно закрывается, возраст спортсмена ограничивает карьеру.",
      "author": ""
    },
    "de": {
      "title": "Sportschiedsgerichtsbarkeit (CAS): Warum die Parteien sie wählen und wie man Berufung einlegt",
      "subtitle": "",
      "excerpt": "Über eine Sportstreitigkeit entscheidet oft die Zeit: Die Saison endet, das Transferfenster schließt sich, das Alter eines Sportlers begrenzt seine Karriere.",
      "author": ""
    }
  },
  {
    "slug": "ADHDMedicationImport",
    "date": "2026-11-27",
    "cat": "criminal",
    "card": "/img/blog/44-adhd-banner.png",
    "hero": "/img/blog/44-adhd-banner.png",
    "read": 4,
    "ka": {
      "title": "ADHD-ის სამკურნალო პრეპარატები და მათი საზღვარგარეთიდან შემოტანის წესები",
      "subtitle": "",
      "excerpt": "ADHD-ის, ანუ ყურადღების დეფიციტისა და ჰიპერაქტივობის სინდრომის, სამკურნალოდ გამოყენებული ზოგიერთი პრეპარატი საქართველოში სპეციალურ სამართლებრივ კონტროლს ექვემდებარება.",
      "author": ""
    },
    "en": {
      "title": "ADHD Medications and the Rules for Bringing Them into Georgia from Abroad",
      "subtitle": "",
      "excerpt": "Some medications used to treat ADHD, or attention deficit hyperactivity disorder, are subject to special legal control in Georgia.",
      "author": ""
    },
    "ru": {
      "title": "Препараты для лечения СДВГ и правила их ввоза в Грузию из-за границы",
      "subtitle": "",
      "excerpt": "Некоторые препараты, используемые для лечения СДВГ, то есть синдрома дефицита внимания и гиперактивности, в Грузии подпадают под специальный правовой контроль.",
      "author": ""
    },
    "de": {
      "title": "ADHS-Medikamente und die Regeln für ihre Einfuhr nach Georgien aus dem Ausland",
      "subtitle": "",
      "excerpt": "Einige Medikamente zur Behandlung von ADHS, der Aufmerksamkeitsdefizit-/Hyperaktivitätsstörung, unterliegen in Georgien einer besonderen rechtlichen Kontrolle.",
      "author": ""
    }
  },
  {
    "slug": "DrugCaseSuspectRights",
    "date": "2026-11-27",
    "cat": "criminal",
    "card": "/img/blog/45-criminal-banner.png",
    "hero": "/img/blog/45-criminal-banner.png",
    "read": 4,
    "ka": {
      "title": "ნარკოდანაშაულში ბრალდებულის უფლებები გამოძიების ეტაპზე",
      "subtitle": "",
      "excerpt": "ნარკოდანაშაულში ბრალდებულად ყოფნა ავტომატურად არ ნიშნავს, რომ პირი დამნაშავეა.",
      "author": ""
    },
    "en": {
      "title": "The Rights of a Person Accused of a Drug-Related Offence During the Investigation Stage",
      "subtitle": "",
      "excerpt": "Being accused of a drug-related offence does not automatically mean that a person is guilty.",
      "author": ""
    },
    "ru": {
      "title": "Права обвиняемого в совершении наркопреступления на стадии расследования",
      "subtitle": "",
      "excerpt": "Обвинение в совершении наркопреступления автоматически не означает, что лицо виновно.",
      "author": ""
    },
    "de": {
      "title": "Die Rechte einer wegen eines Betäubungsmitteldelikts beschuldigten Person im Ermittlungsverfahren",
      "subtitle": "",
      "excerpt": "Wer einer Betäubungsmittelstraftat beschuldigt wird, ist damit nicht automatisch schuldig.",
      "author": ""
    }
  },
  {
    "slug": "MedicineAsNarcotic",
    "date": "2026-11-27",
    "cat": "criminal",
    "card": "/img/blog/47-drug-definition-banner.png",
    "hero": "/img/blog/47-drug-definition-banner.png",
    "read": 6,
    "ka": {
      "title": "როდის ითვლება მედიკამენტი ნარკოტიკულ საშუალებად საქართველოს კანონმდებლობით?",
      "subtitle": "",
      "excerpt": "მედიკამენტის სამკურნალო დანიშნულება თავისთავად არ ნიშნავს, რომ მასზე ნარკოტიკული ან ფსიქოტროპული ნივთიერებების ბრუნვის წესები არ ვრცელდება.",
      "author": ""
    },
    "en": {
      "title": "When Is a Medicine Considered a Narcotic Drug Under Georgian Legislation?",
      "subtitle": "",
      "excerpt": "The therapeutic purpose of a medicine does not in itself mean that the rules on the circulation of narcotic or psychotropic substances do not apply to it.",
      "author": ""
    },
    "ru": {
      "title": "Когда лекарственное средство считается наркотическим средством по законодательству Грузии?",
      "subtitle": "",
      "excerpt": "Лечебное назначение лекарственного средства само по себе не означает, что на него не распространяются правила оборота наркотических или психотропных веществ.",
      "author": ""
    },
    "de": {
      "title": "Wann gilt ein Arzneimittel nach georgischem Recht als Betäubungsmittel?",
      "subtitle": "",
      "excerpt": "Der therapeutische Zweck eines Arzneimittels bedeutet für sich genommen nicht, dass die Regeln über den Verkehr mit Betäubungsmitteln oder psychotropen Stoffen nicht für es gelten.",
      "author": ""
    }
  },
  {
    "slug": "PsychotropicWithoutPrescription",
    "date": "2026-11-27",
    "cat": "criminal",
    "card": "/img/blog/49-psychotropic-banner.png",
    "hero": "/img/blog/49-psychotropic-banner.png",
    "read": 4,
    "ka": {
      "title": "ექიმის დანიშნულების გარეშე ფსიქოტროპული წამლის მოხმარება",
      "subtitle": "რა რისკი არსებობს",
      "excerpt": "ზოგიერთი მედიკამენტი საქართველოში სპეციალურ კონტროლს ექვემდებარება და მათი გამოყენება ჩვეულებრივი წამლებისგან განსხვავებულ წესებს ემორჩილება.",
      "author": ""
    },
    "en": {
      "title": "Use of Psychotropic Medication Without a Doctor’s Prescription",
      "subtitle": "What Risk Exists",
      "excerpt": "Some medications in Georgia are subject to special control, and their use is governed by rules different from those applicable to ordinary medications.",
      "author": ""
    },
    "ru": {
      "title": "Употребление психотропного препарата без назначения врача",
      "subtitle": "Какой существует риск",
      "excerpt": "Некоторые лекарственные препараты в Грузии подлежат специальному контролю, и их использование регулируется правилами, отличающимися от правил, применяемых к обычным…",
      "author": ""
    },
    "de": {
      "title": "Einnahme psychotroper Arzneimittel ohne ärztliche Verordnung",
      "subtitle": "Welches Risiko besteht",
      "excerpt": "Einige Arzneimittel unterliegen in Georgien einer besonderen Kontrolle, und für ihre Verwendung gelten andere Regeln als für gewöhnliche Arzneimittel.",
      "author": ""
    }
  },
  {
    "slug": "FarmSubsidies",
    "date": "2026-11-27",
    "cat": "agri",
    "card": "/img/blog/56-farm-subsidies-banner.png",
    "hero": "/img/blog/56-farm-subsidies-banner.png",
    "read": 5,
    "ka": {
      "title": "ფერმერული საქმიანობისთვის სახელმწიფო სუბსიდიის მიღების იურიდიული პირობები",
      "subtitle": "",
      "excerpt": "ფერმერები სახელმწიფო სუბსიდიაზე ხშირად საუბრობენ, თუმცა მოქმედი პროგრამა ფორმალურად თანადაფინანსებას ითვალისწინებს.",
      "author": ""
    },
    "en": {
      "title": "Legal Conditions for Receiving State Subsidies for Farming Activities",
      "subtitle": "",
      "excerpt": "Farmers often talk about state subsidies, but the current program formally provides co-financing.",
      "author": ""
    },
    "ru": {
      "title": "Юридические условия получения государственной субсидии для фермерской деятельности",
      "subtitle": "",
      "excerpt": "Фермеры часто говорят о государственной субсидии, однако действующая программа формально предусматривает софинансирование.",
      "author": ""
    },
    "de": {
      "title": "Rechtliche Voraussetzungen für staatliche Subventionen in der Landwirtschaft",
      "subtitle": "",
      "excerpt": "Landwirte sprechen oft von staatlichen Subventionen, doch das geltende Programm sieht formal eine Kofinanzierung vor.",
      "author": ""
    }
  },
  {
    "slug": "WineSupplyContracts",
    "date": "2026-11-27",
    "cat": "agri",
    "card": "/img/blog/53-winemaking-banner.png",
    "hero": "/img/blog/53-winemaking-banner.png",
    "read": 6,
    "ka": {
      "title": "მეღვინეობის დარგში მოწოდების ხელშეკრულებების სპეციფიკა",
      "subtitle": "",
      "excerpt": "რთველზე გარიგებები ხშირად სიტყვიერად იდება: მევენახე ყურძნის მოწოდებას ჰპირდება, მეღვინე კი ფასსა და გადახდის ვადას.",
      "author": ""
    },
    "en": {
      "title": "Specific Features of Supply Contracts in the Winemaking Sector",
      "subtitle": "",
      "excerpt": "Deals at the grape harvest are often made orally: the grower promises to supply grapes, and the winemaker promises a price and a payment deadline.",
      "author": ""
    },
    "ru": {
      "title": "Особенности договоров поставки в виноделии",
      "subtitle": "",
      "excerpt": "Сделки во время сбора винограда часто заключаются устно: виноградарь обещает поставить виноград, а винодел обещает цену и срок оплаты.",
      "author": ""
    },
    "de": {
      "title": "Besonderheiten von Lieferverträgen in der Weinwirtschaft",
      "subtitle": "",
      "excerpt": "Geschäfte bei der Weinlese werden oft mündlich geschlossen: Der Winzer verspricht die Lieferung von Trauben, der Weinhersteller einen Preis und eine Zahlungsfrist.",
      "author": ""
    }
  },
  {
    "slug": "IrrigationWaterRights",
    "date": "2026-11-27",
    "cat": "agri",
    "card": "/img/blog/52-irrigation-banner.png",
    "hero": "/img/blog/52-irrigation-banner.png",
    "read": 3,
    "ka": {
      "title": "სარწყავი წყლის სარგებლობის უფლება და სამეზობლო დავები",
      "subtitle": "",
      "excerpt": "სარწყავი წყლის განაწილება ხშირად მეზობელ ფერმერებს შორის დაძაბულობის წყაროა, განსაკუთრებით გვალვიან პერიოდში, როცა წყლის რაოდენობა შეზღუდულია.",
      "author": ""
    },
    "en": {
      "title": "Irrigation Water Use Rights and Neighbor Disputes",
      "subtitle": "",
      "excerpt": "The distribution of irrigation water is often a source of tension between neighboring farmers, particularly during drought periods when water quantity is limited.",
      "author": ""
    },
    "ru": {
      "title": "Право пользования оросительной водой и соседские споры",
      "subtitle": "",
      "excerpt": "Распределение оросительной воды часто становится источником напряжённости между соседними фермерами, особенно в засушливый период, когда количество воды ограничено.",
      "author": ""
    },
    "de": {
      "title": "Nutzungsrechte an Bewässerungswasser und Nachbarstreitigkeiten",
      "subtitle": "",
      "excerpt": "Die Verteilung von Bewässerungswasser sorgt oft für Spannungen zwischen benachbarten Landwirten, besonders in Dürreperioden, wenn die Wassermenge begrenzt ist.",
      "author": ""
    }
  },
  {
    "slug": "AgroInsurance",
    "date": "2026-11-27",
    "cat": "agri",
    "card": "/img/blog/57-agro-insurance-banner.png",
    "hero": "/img/blog/57-agro-insurance-banner.png",
    "read": 2,
    "ka": {
      "title": "აგროდაზღვევა",
      "subtitle": "როგორ იცავს კანონი ფერმერს კლიმატური რისკებისგან",
      "excerpt": "კლიმატური რისკები ქართული სოფლის მეურნეობისთვის ყოველწლიურ გამოწვევას წარმოადგენს. სეტყვა, წყალდიდობა თუ ქარიშხალი ერთ სეზონში შეიძლება მთელი მოსავალი გაანადგუროს.",
      "author": ""
    },
    "en": {
      "title": "Agro-Insurance",
      "subtitle": "How the Law Protects Farmers from Climate Risks",
      "excerpt": "Climate risks pose an annual challenge for Georgian agriculture. Hail, flooding, or storms can destroy an entire harvest in a single season.",
      "author": ""
    },
    "ru": {
      "title": "Агрострахование",
      "subtitle": "Как закон защищает фермера от климатических рисков",
      "excerpt": "Климатические риски представляют собой ежегодный вызов для грузинского сельского хозяйства.",
      "author": ""
    },
    "de": {
      "title": "Agrarversicherung",
      "subtitle": "Wie das Gesetz Landwirte vor Klimarisiken schützt",
      "excerpt": "Klimarisiken sind jedes Jahr eine Herausforderung für die georgische Landwirtschaft. Hagel, Überschwemmungen oder Stürme können in einer einzigen Saison die gesamte Ernte vernichten.",
      "author": ""
    }
  },
  {
    "slug": "OrganicCertification",
    "date": "2026-11-27",
    "cat": "agri",
    "card": "/img/blog/55-organic-banner.png",
    "hero": "/img/blog/55-organic-banner.png",
    "read": 7,
    "ka": {
      "title": "ეკომეურნეობის (ორგანული პროდუქციის) სერტიფიცირება",
      "subtitle": "რას მოითხოვს კანონი",
      "excerpt": "მომხმარებლისთვის „ბიო“, „ეკო“ და „ორგანული“ წარწერა ნიშნავს, რომ პროდუქტი განსაკუთრებული წესებით არის წარმოებული.",
      "author": ""
    },
    "en": {
      "title": "Certification of Eco-Farming (Organic Products)",
      "subtitle": "What the Law Requires",
      "excerpt": "For consumers, the label “bio”, “eco” or “organic” means that a product has been made under special rules.",
      "author": ""
    },
    "ru": {
      "title": "Сертификация экохозяйств (органической продукции)",
      "subtitle": "Что требует закон",
      "excerpt": "Для потребителя надпись «био», «эко» или «органический» означает, что продукт произведён по особым правилам.",
      "author": ""
    },
    "de": {
      "title": "Zertifizierung des ökologischen Landbaus (Bio-Produkte)",
      "subtitle": "Was das Gesetz verlangt",
      "excerpt": "Für Verbraucher bedeutet die Aufschrift „bio“, „öko“ oder „organisch“, dass ein Produkt nach besonderen Regeln hergestellt wurde.",
      "author": ""
    }
  },
  {
    "slug": "MineralExtractionLicence",
    "date": "2026-11-27",
    "cat": "permits",
    "card": "/img/blog/48-mining-license-banner.png",
    "hero": "/img/blog/48-mining-license-banner.png",
    "read": 5,
    "ka": {
      "title": "სასარგებლო წიაღისეულის მოპოვების ლიცენზია",
      "subtitle": "ეტაპები და ვადები",
      "excerpt": "ქვიშა-ხრეშის, მინერალური წყლის ან სხვა წიაღისეულის მოპოვება ლიცენზიის გარეშე არ შეიძლება.",
      "author": ""
    },
    "en": {
      "title": "Mineral Extraction License",
      "subtitle": "Stages and Deadlines",
      "excerpt": "Extracting sand and gravel, mineral water or other minerals without a license is not allowed.",
      "author": ""
    },
    "ru": {
      "title": "Лицензия на добычу полезных ископаемых",
      "subtitle": "Этапы и сроки",
      "excerpt": "Добывать песок и гравий, минеральную воду или другие полезные ископаемые без лицензии нельзя.",
      "author": ""
    },
    "de": {
      "title": "Lizenz zum Abbau von Bodenschätzen",
      "subtitle": "Verfahrensschritte und Fristen",
      "excerpt": "Der Abbau von Sand und Kies, Mineralwasser oder anderen Bodenschätzen ist ohne Lizenz nicht zulässig.",
      "author": ""
    }
  },
  {
    "slug": "ForestUsePermit",
    "date": "2026-11-27",
    "cat": "permits",
    "card": "/img/blog/58-forest-permit-banner.png",
    "hero": "/img/blog/58-forest-permit-banner.png",
    "read": 7,
    "ka": {
      "title": "ტყის რესურსით სარგებლობის ნებართვა საქართველოში",
      "subtitle": "ვის სჭირდება და როგორ მოიპოვება",
      "excerpt": "შეშის მოჭრა, სოკოს ან სამკურნალო მცენარეების შეგროვება, ფუტკრის დროებითი სადგომის მოწყობა, ტყეში ტურისტული ობიექტის აშენება: ყველა ეს ტყით სარგებლობაა, მაგრამ კანონი მათ…",
      "author": ""
    },
    "en": {
      "title": "Forest Resource Use Permit in Georgia",
      "subtitle": "Who Needs It and How to Obtain It",
      "excerpt": "Cutting firewood, gathering mushrooms or medicinal plants, setting up a temporary apiary, building a tourist facility in the forest: all of these are forest use, but the law…",
      "author": ""
    },
    "ru": {
      "title": "Разрешение на пользование лесными ресурсами в Грузии",
      "subtitle": "Кому оно нужно и как его получить",
      "excerpt": "Рубка дров, сбор грибов или лекарственных растений, устройство временной пасеки, строительство туристического объекта в лесу: всё это лесопользование, но закон оценивает эти…",
      "author": ""
    },
    "de": {
      "title": "Genehmigung zur Nutzung von Waldressourcen in Georgien",
      "subtitle": "Wer sie braucht und wie man sie erhält",
      "excerpt": "Brennholz schlagen, Pilze oder Heilpflanzen sammeln, einen vorübergehenden Bienenstand einrichten, eine touristische Anlage im Wald errichten: All das ist Waldnutzung, doch das Gesetz…",
      "author": ""
    }
  },
  {
    "slug": "WaterUsePermit",
    "date": "2026-11-27",
    "cat": "permits",
    "card": "/img/blog/51-water-license-banner.png",
    "hero": "/img/blog/51-water-license-banner.png",
    "read": 7,
    "ka": {
      "title": "წყლის რესურსებით სარგებლობის ნებართვა",
      "subtitle": "ჰიდროელექტროსადგურების მაგალითზე",
      "excerpt": "ჰიდროელექტროსადგურის (ჰესის) პროექტი წყლის გარეშე არ არსებობს, საქართველოში კი წყალი სახელმწიფოს საკუთრებაა.",
      "author": ""
    },
    "en": {
      "title": "Permit for the Use of Water Resources",
      "subtitle": "Using Hydropower Plants as an Example",
      "excerpt": "A hydropower plant (HPP) project cannot exist without water, and in Georgia water is the property of the state.",
      "author": ""
    },
    "ru": {
      "title": "Разрешение на пользование водными ресурсами",
      "subtitle": "На примере гидроэлектростанций",
      "excerpt": "Проект гидроэлектростанции (ГЭС) невозможен без воды, а в Грузии вода является собственностью государства.",
      "author": ""
    },
    "de": {
      "title": "Genehmigung zur Nutzung von Wasserressourcen",
      "subtitle": "Am Beispiel von Wasserkraftwerken",
      "excerpt": "Ein Wasserkraftwerksprojekt ist ohne Wasser nicht denkbar, und in Georgien ist Wasser Eigentum des Staates.",
      "author": ""
    }
  },
  {
    "slug": "ArbitrationInBusiness",
    "date": "2026-11-27",
    "cat": "disputes",
    "card": "/img/blog/59-arbitration-business-banner.png",
    "hero": "/img/blog/59-arbitration-business-banner.png",
    "read": 5,
    "ka": {
      "title": "არბიტრაჟი და საერთაშორისო დავების გადაწყვეტა ბიზნესში საქართველოში",
      "subtitle": "",
      "excerpt": "ბიზნეს ხელშეკლებებში მხარეები სულ უფრო ხშირად ირჩევენ დავის გადაწყვეტის ალტერნატიულ გზას არბიტრაჟს - სასამართლო პროცესის ნაცვლად, განსაკუთრებით საერთაშორისო გარიგებებში…",
      "author": ""
    },
    "en": {
      "title": "Arbitration and International Dispute Resolution in Business in Georgia",
      "subtitle": "",
      "excerpt": "In business agreements, parties are increasingly choosing arbitration, an alternative method of dispute resolution over court proceedings, especially in international…",
      "author": ""
    },
    "ru": {
      "title": "Арбитраж и разрешение международных споров в бизнесе в Грузии",
      "subtitle": "",
      "excerpt": "В деловых договорах стороны всё чаще выбирают альтернативный способ разрешения споров,арбитраж —-вместо судебного разбирательства, особенно в международных сделках, где…",
      "author": ""
    },
    "de": {
      "title": "Schiedsgerichtsbarkeit und internationale Streitbeilegung im Geschäftsverkehr in Georgien",
      "subtitle": "",
      "excerpt": "In Geschäftsverträgen wählen die Parteien zunehmend die Schiedsgerichtsbarkeit als alternative Methode der Streitbeilegung statt eines Gerichtsverfahrens, vor allem bei internationalen…",
      "author": ""
    }
  },
  {
    "slug": "BusinessSale",
    "date": "2026-11-27",
    "cat": "corporate",
    "card": "/img/blog/60-business-sale-banner.png",
    "hero": "/img/blog/60-business-sale-banner.png",
    "read": 4,
    "ka": {
      "title": "ბიზნესის გაყიდვა ან გადაცემა საქართველოში",
      "subtitle": "",
      "excerpt": "ბიზნესის გაყიდვა უმეტეს შემთხვევაში მარტივი პროცედურა არ არის, ამ პროცედურის დროს გაცენილი ის კითხვები ხშირად უფრო რთულია, ვიდრე ფასზე შეთანხმება - რას ყიდი, კომპანიას თუ მის…",
      "author": ""
    },
    "en": {
      "title": "Selling or Transferring a Business in Georgia",
      "subtitle": "",
      "excerpt": "Selling a business is, in most cases, not a simple procedure - the questions raised during this process are often more complex than agreeing on a price.",
      "author": ""
    },
    "ru": {
      "title": "Продажа или передача бизнеса в Грузии",
      "subtitle": "",
      "excerpt": "Продажа бизнеса в большинстве случаев не является простой процедурой - вопросы, возникающие в ходе этого процесса, зачастую сложнее, чем согласование цены.",
      "author": ""
    },
    "de": {
      "title": "Verkauf oder Übertragung eines Unternehmens in Georgien",
      "subtitle": "",
      "excerpt": "Der Verkauf eines Unternehmens ist in den meisten Fällen kein einfaches Verfahren - die dabei auftretenden Fragen sind oft komplexer als die Einigung über den Preis.",
      "author": ""
    }
  },
  {
    "slug": "BusinessLiquidation",
    "date": "2026-11-27",
    "cat": "corporate",
    "card": "/img/blog/12-business-liquidation-banner.png",
    "hero": "/img/blog/12-business-liquidation-banner.png",
    "read": 3,
    "ka": {
      "title": "ბიზნესის ლიკვიდაცია საქართველოში",
      "subtitle": "რას ნიშნავს კომპანიის დახურვა სინამდვილეში",
      "excerpt": "წარმოიდგინეთ, რომ თქვენი შპს-ის საქმიანობა აღარ არის მომგებიანი, ან უბრალოდ სხვა პროექტზე გადადიხართ – და გინდათ კომპანია „უბრალოდ დაიხუროს“.",
      "author": ""
    },
    "en": {
      "title": "Business Liquidation in Georgia",
      "subtitle": "What Closing a Company Actually Means",
      "excerpt": "Imagine your LLC's business is no longer profitable, or you're simply moving on to another project – and you want the company to \"just close.\"",
      "author": ""
    },
    "ru": {
      "title": "Ликвидация бизнеса в Грузии",
      "subtitle": "Что на самом деле означает закрытие компании",
      "excerpt": "Представьте, что деятельность вашего ООО больше не приносит прибыли, или вы просто переходите к другому проекту - и хотите, чтобы компания «просто закрылась».",
      "author": ""
    },
    "de": {
      "title": "Liquidation eines Unternehmens in Georgien",
      "subtitle": "Was die Schließung einer Gesellschaft tatsächlich bedeutet",
      "excerpt": "Stellen Sie sich vor, das Geschäft Ihrer GmbH (LLC) ist nicht mehr rentabel oder Sie wenden sich einem anderen Projekt zu – und Sie möchten, dass die Gesellschaft „einfach geschlossen“ wird.",
      "author": ""
    }
  },
  {
    "slug": "BusinessTaxObligations",
    "date": "2026-11-27",
    "cat": "tax",
    "card": "/img/blog/14-business-tax-obligations-banner.png",
    "hero": "/img/blog/14-business-tax-obligations-banner.png",
    "read": 3,
    "ka": {
      "title": "ბიზნესის საგადასახადო ვალდებულებები საქართველოში",
      "subtitle": "რა და როდის უნდა გადაიხადოთ?",
      "excerpt": "ბიზნესის დაწყებისას გადასახადები ხშირად ბოლო ადგილზეა. ჯერ იდეა, მერე კლიენტები, მერე გაყიდვები, და გადასახადი?",
      "author": ""
    },
    "en": {
      "title": "Business Tax Obligations in Georgia",
      "subtitle": "What and When Do You Need to Pay?",
      "excerpt": "When starting a business, taxes are often the last thing on the list. First the idea, then clients, then sales - and taxes?",
      "author": ""
    },
    "ru": {
      "title": "Налоговые обязательства бизнеса в Грузии",
      "subtitle": "Что и когда нужно платить?",
      "excerpt": "Когда начинаешь бизнес, налоги чаще всего стоят в конце списка. Сначала идея, потом клиенты, потом продажи - а налоги?",
      "author": ""
    },
    "de": {
      "title": "Steuerpflichten von Unternehmen in Georgien",
      "subtitle": "Was müssen Sie wann zahlen?",
      "excerpt": "Bei der Gründung eines Unternehmens stehen Steuern oft ganz unten auf der Liste. Zuerst die Idee, dann die Kunden, dann der Vertrieb - und die Steuern?",
      "author": ""
    }
  },
  {
    "slug": "BusinessSubsidies",
    "date": "2026-11-27",
    "cat": "corporate",
    "card": "/img/blog/13-business-subsidies-banner.png",
    "hero": "/img/blog/13-business-subsidies-banner.png",
    "read": 3,
    "ka": {
      "title": "ბიზნესის სუბსიდიები და სახელმწიფო დახმარება",
      "subtitle": "როგორ მივიღოთ",
      "excerpt": "სახელმწიფო დახმარება ხშირად წარმოგვიდგება როგორც რაღაც შორეული და ბიუროკრატიული.",
      "author": ""
    },
    "en": {
      "title": "Business Subsidies and State Support",
      "subtitle": "How to Access Them",
      "excerpt": "State support often seems like something distant and bureaucratic.",
      "author": ""
    },
    "ru": {
      "title": "Субсидии для бизнеса и государственная поддержка",
      "subtitle": "Как их получить",
      "excerpt": "Государственная поддержка часто кажется чем-то далёким и бюрократическим.",
      "author": ""
    },
    "de": {
      "title": "Unternehmenssubventionen und staatliche Förderung",
      "subtitle": "Wie Sie Zugang dazu erhalten",
      "excerpt": "Staatliche Förderung erscheint oft als etwas Fernes und Bürokratisches.",
      "author": ""
    }
  },
  {
    "slug": "InvestorResidencePermit",
    "date": "2026-11-27",
    "cat": "permits",
    "card": "/img/blog/34-investor-residence-banner.png",
    "hero": "/img/blog/34-investor-residence-banner.png",
    "read": 3,
    "ka": {
      "title": "ბინადრობის ნებართვა ინვესტორებისთვის საქართველოში",
      "subtitle": "მოთხოვნები და ვადები",
      "excerpt": "უცხოელი ინვესტორისთვის, რომელიც საქართველოში ბიზნესს იწყებს, ერთ-ერთი პირველი პრაქტიკული საკითხი სწორედ ბინადრობის ნებართვის მოწესრიგებაა.",
      "author": ""
    },
    "en": {
      "title": "Residence Permit for Investors in Georgia",
      "subtitle": "Requirements and Terms",
      "excerpt": "For a foreign investor starting a business in Georgia, one of the first practical issues is arranging a residence permit.",
      "author": ""
    },
    "ru": {
      "title": "Разрешение на проживание для инвесторов в Грузии",
      "subtitle": "Требования и сроки",
      "excerpt": "Для иностранного инвестора, начинающего бизнес в Грузии, одним из первых практических вопросов является именно урегулирование разрешения на проживание.",
      "author": ""
    },
    "de": {
      "title": "Aufenthaltserlaubnis für Investoren in Georgien",
      "subtitle": "Voraussetzungen und Fristen",
      "excerpt": "Für einen ausländischen Investor, der in Georgien ein Unternehmen gründet, ist eine der ersten praktischen Fragen die Regelung der Aufenthaltserlaubnis.",
      "author": ""
    }
  },
  {
    "slug": "ExportToEU",
    "date": "2026-11-27",
    "cat": "permits",
    "card": "/img/blog/24-eu-export-banner.png",
    "hero": "/img/blog/24-eu-export-banner.png",
    "read": 3,
    "ka": {
      "title": "ექსპორტი ევროკავშირში",
      "subtitle": "რა სერტიფიკატები და წესებია",
      "excerpt": "წარმოიდგინე რომ ყველაფერი გადაწყვეტილია, ხელშეკრულება გაფორმებულია, მყიდველიც ელოდება, ტვირთიც თითქმის მზადაა და მხოლოდ ბოლო მომენტში აღმოჩნდება,რომ პროდუქციას ვეტერინარული…",
      "author": ""
    },
    "en": {
      "title": "Exporting to the EU",
      "subtitle": "What Certificates and Rules Are Required",
      "excerpt": "Imagine everything has been decided, the contract is signed, the buyer is waiting, the shipment is almost ready — and only at the last moment it turns out that the product is…",
      "author": ""
    },
    "ru": {
      "title": "Экспорт в Европейский союз",
      "subtitle": "Какие сертификаты и правила необходимы",
      "excerpt": "Представьте, что всё уже решено, договор подписан, покупатель ждёт, груз почти готов - и только в последний момент выясняется, что продукции не хватает ветеринарного…",
      "author": ""
    },
    "de": {
      "title": "Export in die EU",
      "subtitle": "Welche Zertifikate und Regeln erforderlich sind",
      "excerpt": "Stellen Sie sich vor, alles ist entschieden, der Vertrag ist unterzeichnet, der Käufer wartet, die Sendung ist fast fertig — und erst im letzten Moment stellt sich heraus, dass das Produkt…",
      "author": ""
    }
  },
  {
    "slug": "VirtualZoneRegistration",
    "date": "2026-11-27",
    "cat": "tax",
    "card": "/img/blog/61-virtual-zone-banner.png",
    "hero": "/img/blog/61-virtual-zone-banner.png",
    "read": 6,
    "ka": {
      "title": "ვირტუალური ზონის (IT/Tech/VASP) საწარმოს რეგისტრაცია საქართველოში",
      "subtitle": "საგადასახადო შეღავათები და ის, რაც ინვესტორმა უნდა იცოდეს",
      "excerpt": "საქართველო წლებია რჩება ერთ-ერთ მიმზიდველ იურისდიქციად ტექნოლოგიური და ციფრული აქტივების ბიზნესისთვის.",
      "author": ""
    },
    "en": {
      "title": "Registration of a Virtual Zone (IT/Tech/VASP) Enterprise in Georgia",
      "subtitle": "Tax Benefits and What Investors Should Know",
      "excerpt": "For years, Georgia has remained one of the most attractive jurisdictions for technology and digital asset businesses.",
      "author": ""
    },
    "ru": {
      "title": "Регистрация предприятия в виртуальной зоне (IT/Tech/VASP) в Грузии",
      "subtitle": "Налоговые льготы и то, что должен знать инвестор",
      "excerpt": "Грузия годами остаётся одной из наиболее привлекательных юрисдикций для технологического бизнеса и бизнеса в сфере цифровых активов.",
      "author": ""
    },
    "de": {
      "title": "Registrierung eines Unternehmens der Virtuellen Zone (IT/Tech/VASP) in Georgien",
      "subtitle": "Steuervorteile und was Investoren wissen sollten",
      "excerpt": "Georgien gehört seit Jahren zu den attraktivsten Rechtsordnungen für Technologie- und Digital-Asset-Unternehmen.",
      "author": ""
    }
  },
  {
    "slug": "FraudOrBadFaithPartner",
    "date": "2026-11-27",
    "cat": "criminal",
    "card": "/img/blog/28-fraud-partner-banner.png",
    "hero": "/img/blog/28-fraud-partner-banner.png",
    "read": 4,
    "ka": {
      "title": "თაღლითობა თუ არაკეთილსინდისიერი პარტნიორი?",
      "subtitle": "ბიზნეს გარიგებების სისხლისსამართლებრივი შეფასების კრიტერიუმები საქართველოში",
      "excerpt": "პარტნიორმა ვალი არ დაგიბრუნათ. მომწოდებელმა საქონელი არ ჩამოგზავნა.",
      "author": ""
    },
    "en": {
      "title": "Fraud or Dishonest Partner?",
      "subtitle": "Criteria for Criminal Assessment of Business Transactions in Georgia",
      "excerpt": "Your partner did not repay the debt. The supplier did not deliver the goods.",
      "author": ""
    },
    "ru": {
      "title": "Мошенничество или недобросовестный партнер?",
      "subtitle": "Критерии уголовно-правовой оценки бизнес-сделок в Грузии",
      "excerpt": "Партнер не вернул долг. Поставщик не отгрузил товар.",
      "author": ""
    },
    "de": {
      "title": "Betrug oder unredlicher Partner?",
      "subtitle": "Kriterien für die strafrechtliche Bewertung von Geschäftsvorgängen in Georgien",
      "excerpt": "Ihr Partner hat die Schuld nicht zurückgezahlt. Der Lieferant hat die Ware nicht geliefert.",
      "author": ""
    }
  },
  {
    "slug": "StartingImport",
    "date": "2026-11-27",
    "cat": "tax",
    "card": "/img/blog/31-import-customs-banner.png",
    "hero": "/img/blog/31-import-customs-banner.png",
    "read": 4,
    "ka": {
      "title": "იმპორტის დაწყება საქართველოში",
      "subtitle": "საბაჟო, დოკუმენტები და ხარჯები",
      "excerpt": "არსებობს შემთხვევები,როცა ტვირთი უკვე გზაშია საქართველოსკენ და იმპორტიორი მხოლოდ მაშინ იგებს, რომ რაღაც დოკუმენტი აკლია, ან საერთოდ არ იცოდა რომ მისი კონკრეტული საქონლისთვის…",
      "author": ""
    },
    "en": {
      "title": "Starting Import to Georgia",
      "subtitle": "Customs, Documents and Costs",
      "excerpt": "There are cases where cargo is already on its way to Georgia and the importer only then finds out that some document is missing, or didn't even know that a special permit was…",
      "author": ""
    },
    "ru": {
      "title": "Начало импорта в Грузию",
      "subtitle": "Таможня, документы и расходы",
      "excerpt": "Бывают случаи, когда груз уже находится в пути в Грузию, а импортёр только тогда узнаёт, что не хватает какого-то документа, или вовсе не знал, что для его конкретного товара…",
      "author": ""
    },
    "de": {
      "title": "Einstieg in den Import nach Georgien",
      "subtitle": "Zoll, Dokumente und Kosten",
      "excerpt": "Es kommt vor, dass die Ladung bereits unterwegs nach Georgien ist und der Importeur erst dann feststellt, dass ein Dokument fehlt, oder nicht wusste, dass eine Sondergenehmigung…",
      "author": ""
    }
  },
  {
    "slug": "CryptoInBusiness",
    "date": "2026-11-27",
    "cat": "crypto",
    "card": "/img/blog/17-crypto-business-banner.png",
    "hero": "/img/blog/17-crypto-business-banner.png",
    "read": 4,
    "ka": {
      "title": "კრიპტოვალუტა ბიზნესში",
      "subtitle": "სამართლებრივი რეგულაციები საქართველოში",
      "excerpt": "ხშირად ისმის მოსაზრება, რომ კრიპტოვალუტა საქართველოში არარეგულირებულია. ეს სამ წელზე მეტია, აღარ შეესაბამება სიმართლეს.",
      "author": ""
    },
    "en": {
      "title": "Cryptocurrency in Business",
      "subtitle": "Legal Regulations in Georgia",
      "excerpt": "It is often said that cryptocurrency is unregulated in Georgia. This has not been true for more than three years now.",
      "author": ""
    },
    "ru": {
      "title": "Криптовалюта в бизнесе",
      "subtitle": "Правовое регулирование в Грузии",
      "excerpt": "Часто можно услышать мнение, что криптовалюта в Грузии никак не регулируется. Это утверждение не соответствует действительности уже более трёх лет.",
      "author": ""
    },
    "de": {
      "title": "Kryptowährungen im Geschäftsverkehr",
      "subtitle": "Rechtliche Regelungen in Georgien",
      "excerpt": "Oft heißt es, Kryptowährungen seien in Georgien nicht reguliert. Das stimmt seit mehr als drei Jahren nicht mehr.",
      "author": ""
    }
  },
  {
    "slug": "MicrofinanceLoans",
    "date": "2026-11-27",
    "cat": "corporate",
    "card": "/img/blog/37-microfinance-banner.png",
    "hero": "/img/blog/37-microfinance-banner.png",
    "read": 6,
    "ka": {
      "title": "მიკროსაფინანსო ორგანიზაციები და სესხები საქართველოში",
      "subtitle": "",
      "excerpt": "საქართველოს საფინანსო სექტორში საბანკო სესხების გვერდით მნიშვნელოვან ადგილს იკავებს მიკროსაფინანსო ორგანიზაციები (მისო) ალტერნატიული საკრედიტო არხი, რომელიც განსაკუთრებით…",
      "author": ""
    },
    "en": {
      "title": "Microfinance Organizations and Loans in Georgia",
      "subtitle": "",
      "excerpt": "Alongside bank loans, microfinance organizations (MFOs) occupy an important place in Georgia's financial sector as an alternative credit channel, particularly accessible to…",
      "author": ""
    },
    "ru": {
      "title": "Микрофинансовые организации и кредиты в Грузии",
      "subtitle": "",
      "excerpt": "Наряду с банковскими кредитами важное место в финансовом секторе Грузии занимают микрофинансовые организации (МФО) - альтернативный кредитный канал, особенно доступный малому…",
      "author": ""
    },
    "de": {
      "title": "Mikrofinanzorganisationen und Kredite in Georgien",
      "subtitle": "",
      "excerpt": "Neben Bankkrediten nehmen Mikrofinanzorganisationen (MFO) einen wichtigen Platz im Finanzsektor Georgiens ein – als alternativer Kreditkanal, besonders zugänglich für kleine Unternehmen…",
      "author": ""
    }
  },
  {
    "slug": "OnlineStoreRequirements",
    "date": "2026-11-27",
    "cat": "it",
    "card": "/img/blog/38-online-store-banner.png",
    "hero": "/img/blog/38-online-store-banner.png",
    "read": 4,
    "ka": {
      "title": "ონლაინ მაღაზიის სამართლებრივი მოთხოვნები საქართველოში",
      "subtitle": "",
      "excerpt": "საქართველოში დიდი ხნის განმავლობაში ონლაინ ვაჭრობას სპეციალური კანონი არ ჰქონდა: ვაჭრობდნენ ზოგადი სამოქალაქო და მომხმარებელთა უფლებების ნორმების საფუძველზე, რაც პრაქტიკაში…",
      "author": ""
    },
    "en": {
      "title": "Legal Requirements for Online Stores in Georgia",
      "subtitle": "",
      "excerpt": "For a long time, Georgia had no special law governing online trade: businesses operated under general civil law and consumer rights norms, which in practice left many open…",
      "author": ""
    },
    "ru": {
      "title": "Правовые требования к онлайн-магазинам в Грузии",
      "subtitle": "",
      "excerpt": "В течение долгого времени в Грузии не было специального закона, регулирующего онлайн-торговлю: бизнес работал на основании общих норм гражданского права и защиты прав…",
      "author": ""
    },
    "de": {
      "title": "Rechtliche Anforderungen an Online-Shops in Georgien",
      "subtitle": "",
      "excerpt": "Lange Zeit gab es in Georgien kein spezielles Gesetz für den Online-Handel: Unternehmen arbeiteten nach allgemeinem Zivilrecht und Verbraucherschutznormen, was in der Praxis viele Fragen offenließ…",
      "author": ""
    }
  },
  {
    "slug": "PersonalDataProtection",
    "date": "2026-11-27",
    "cat": "it",
    "card": "/img/blog/20-data-protection-banner.png",
    "hero": "/img/blog/20-data-protection-banner.png",
    "read": 4,
    "ka": {
      "title": "პერსონალურ მონაცემთა დაცვა საქართველოში",
      "subtitle": "GDPR-ის მსგავსი წესები",
      "excerpt": "ევროკავშირთან ასოცირების შეთანხმებამ საქართველოს ბევრი რამ დააკისრა, მაგრამ ბიზნესისთვის ერთ-ერთი ყველაზე პრაქტიკული შედეგი პერსონალურ მონაცემთა დაცვის კანონის განახლება იყო.",
      "author": ""
    },
    "en": {
      "title": "Personal Data Protection in Georgia",
      "subtitle": "GDPR-Like Rules",
      "excerpt": "The Association Agreement with the European Union imposed a lot of obligations on Georgia, but one of the most practical consequences for business was the update to the…",
      "author": ""
    },
    "ru": {
      "title": "Защита персональных данных в Грузии",
      "subtitle": "Правила, похожие на GDPR",
      "excerpt": "Соглашение об ассоциации с Евросоюзом наложило на Грузию немало обязательств, но одним из самых практичных последствий для бизнеса стало обновление закона о защите…",
      "author": ""
    },
    "de": {
      "title": "Schutz personenbezogener Daten in Georgien",
      "subtitle": "Regeln nach dem Vorbild der DSGVO",
      "excerpt": "Das Assoziierungsabkommen mit der EU hat Georgien viele Verpflichtungen auferlegt, doch eine der praktischsten Folgen für Unternehmen war die Novellierung des Datenschutzgesetzes…",
      "author": ""
    }
  },
  {
    "slug": "BrandProtection",
    "date": "2026-11-27",
    "cat": "ip",
    "card": "/img/blog/11-brand-protection-banner.png",
    "hero": "/img/blog/11-brand-protection-banner.png",
    "read": 3,
    "ka": {
      "title": "როგორ დაიცვათ თქვენი ბრენდი, ლოგო და სახელი საქართველოში",
      "subtitle": "",
      "excerpt": "წარმოიდგინეთ: წლობით ქმნიდით ბრენდს, დახარჯეთ დრო, ფული, რეპუტაცია და ერთ დღეს კონკურენტი ზუსტად იმავე სახელით ან ლოგოთი გამოჩნდება ბაზარზე.",
      "author": ""
    },
    "en": {
      "title": "How to Protect Your Brand, Logo, and Name in Georgia",
      "subtitle": "",
      "excerpt": "Imagine this: you spend years building a brand, investing time, money, and reputation, and one day a competitor appears on the market with the exact same name or logo.",
      "author": ""
    },
    "ru": {
      "title": "Как защитить ваш бренд, логотип и название в Грузии",
      "subtitle": "",
      "excerpt": "Представьте себе: годами вы создавали бренд, вкладывали время, деньги, репутацию, и в один день конкурент появляется на рынке точно с таким же названием или логотипом.",
      "author": ""
    },
    "de": {
      "title": "Wie Sie Ihre Marke, Ihr Logo und Ihren Namen in Georgien schützen",
      "subtitle": "",
      "excerpt": "Stellen Sie sich vor: Sie bauen jahrelang eine Marke auf, investieren Zeit, Geld und Ansehen – und eines Tages erscheint ein Wettbewerber mit genau demselben Namen oder Logo auf dem Markt.",
      "author": ""
    }
  },
  {
    "slug": "DirectorCriminalLiability",
    "date": "2026-11-27",
    "cat": "criminal",
    "card": "/img/blog/16-commercial-dispute-crime-banner.png",
    "hero": "/img/blog/16-commercial-dispute-crime-banner.png",
    "read": 4,
    "ka": {
      "title": "დირექტორის სისხლისსამართლებრივი პასუხისმგებლობა ბიზნესში",
      "subtitle": "სად გადის ზღვარი კომერციულ დავასა და დანაშაულს შორის",
      "excerpt": "დირექტორმა მიიღო რისკიანი გადაწყვეტილება, კომპანიამ დაზარალდა, პარტნიორი კი მუქარობს საქმეს პოლიციაში მიმართავსო.",
      "author": ""
    },
    "en": {
      "title": "Director's Criminal Liability in Business",
      "subtitle": "Where the Line Runs Between a Commercial Dispute and a Crime",
      "excerpt": "A director made a risky decision, the company suffered a loss, and a partner is threatening to go to the police.",
      "author": ""
    },
    "ru": {
      "title": "Уголовная ответственность директора в бизнесе",
      "subtitle": "Где проходит граница между коммерческим спором и преступлением",
      "excerpt": "Директор принял рискованное решение, компания понесла убытки, а партнер угрожает обратиться в полицию.",
      "author": ""
    },
    "de": {
      "title": "Strafrechtliche Haftung des Geschäftsführers im Unternehmen",
      "subtitle": "Wo die Grenze zwischen einem Handelsstreit und einer Straftat verläuft",
      "excerpt": "Ein Geschäftsführer hat eine riskante Entscheidung getroffen, die Gesellschaft hat einen Verlust erlitten, und ein Gesellschafter droht mit der Polizei.",
      "author": ""
    }
  },
  {
    "slug": "BranchVsSubsidiary",
    "date": "2026-11-27",
    "cat": "corporate",
    "card": "/img/blog/10-branch-vs-subsidiary-banner.png",
    "hero": "/img/blog/10-branch-vs-subsidiary-banner.png",
    "read": 4,
    "ka": {
      "title": "უცხოური კომპანიის ფილიალი vs შვილობილი საწარმო",
      "subtitle": "რეგისტრაცია საქართველოში",
      "excerpt": "წარმოიდგინეთ, რომ უცხოური კომპანია გადაწყვეტს საქართველოში ბაზარზე შესვლას.",
      "author": ""
    },
    "en": {
      "title": "Foreign Company Branch vs Subsidiary",
      "subtitle": "Registration in Georgia",
      "excerpt": "Imagine a foreign company deciding to enter the Georgian market.",
      "author": ""
    },
    "ru": {
      "title": "Филиал иностранной компании или дочернее предприятие",
      "subtitle": "Регистрация в Грузии",
      "excerpt": "Представьте, что иностранная компания решила выйти на рынок Грузии. Скорее всего, первый вопрос, который возникает: открыть филиал или учредить независимую дочернюю компанию?",
      "author": ""
    },
    "de": {
      "title": "Zweigniederlassung oder Tochtergesellschaft eines ausländischen Unternehmens",
      "subtitle": "Registrierung in Georgien",
      "excerpt": "Stellen Sie sich vor, ein ausländisches Unternehmen beschließt, in den georgischen Markt einzutreten.",
      "author": ""
    }
  },
  {
    "slug": "FranchiseAgreement",
    "date": "2026-11-27",
    "cat": "corporate",
    "card": "/img/blog/27-franchise-agreement-banner.png",
    "hero": "/img/blog/27-franchise-agreement-banner.png",
    "read": 7,
    "ka": {
      "title": "ფრენჩაიზინგის ხელშეკრულება საქართველოში",
      "subtitle": "სამართლებრივი ჩარჩო",
      "excerpt": "წარმოიდგინეთ, გინდათ საკუთარი კაფეს ან სილამაზის სალონის ქსელი გახსნათ, მაგრამ არა ერთი ობიექტი, არამედ რამდენიმე ქალაქში, სხვისი ხელით და სხვისი კაპიტალით.",
      "author": ""
    },
    "en": {
      "title": "Franchising Agreement in Georgia",
      "subtitle": "Legal Framework",
      "excerpt": "Imagine wanting to open your own chain of cafés or beauty salons - not just one location, but several across different cities, run by someone else's hands and someone else's…",
      "author": ""
    },
    "ru": {
      "title": "Франчайзинговое соглашение в Грузии",
      "subtitle": "Правовая основа",
      "excerpt": "Представьте, что вы хотите открыть собственную сеть кафе или салонов красоты - не одну точку, а несколько в разных городах, управляемых чужими руками и за чужой счет.",
      "author": ""
    },
    "de": {
      "title": "Franchisevertrag in Georgien",
      "subtitle": "Rechtlicher Rahmen",
      "excerpt": "Stellen Sie sich vor, Sie möchten Ihre eigene Kette von Cafés oder Schönheitssalons eröffnen – nicht nur einen Standort, sondern mehrere in verschiedenen Städten, mit fremdem Kapital…",
      "author": ""
    }
  },
  {
    "slug": "ShareTransferLLC",
    "date": "2026-11-27",
    "cat": "corporate",
    "card": "/img/blog/36-llc-share-transfer-banner.png",
    "hero": "/img/blog/36-llc-share-transfer-banner.png",
    "read": 5,
    "ka": {
      "title": "წილის გასხვისება შპს-ში",
      "subtitle": "პროცედურა და დათქმები შეთანხმებაში",
      "excerpt": "გვხვდება მოსაზრება, რომ შპს-ში წილის გაყიდვა თითქმის ისეთივე ბიუროკრატიული პროცესია, როგორც უძრავი ქონების გასხვისება საჭიროა დანარჩენი პარტნიორების თანხმობა, ნოტარიუსთან…",
      "author": ""
    },
    "en": {
      "title": "Transfer of a Share in an LLC",
      "subtitle": "Procedure and Stipulations in the Agreement",
      "excerpt": "There is a view that selling a share in an LLC is almost as bureaucratic a process as transferring real estate — that the consent of the other partners is required, that one…",
      "author": ""
    },
    "ru": {
      "title": "Передача доли в ООО",
      "subtitle": "Процедура и оговорки в договоре",
      "excerpt": "Бытует мнение, что продажа доли в ООО - процесс почти такой же бюрократический, как отчуждение недвижимости: требуется согласие остальных партнёров, беготня к нотариусу и так…",
      "author": ""
    },
    "de": {
      "title": "Übertragung eines Anteils an einer GmbH (LLC)",
      "subtitle": "Verfahren und Vertragsklauseln",
      "excerpt": "Es gibt die Ansicht, der Verkauf eines GmbH-Anteils sei fast so bürokratisch wie die Übertragung einer Immobilie – die Zustimmung der übrigen Gesellschafter sei erforderlich, man müsse zum Notar…",
      "author": ""
    }
  },
  {
    "slug": "UnsignedContract",
    "date": "2026-08-24",
    "cat": "disputes",
    "card": "/img/blog/43-unsigned-contract-banner.png",
    "hero": "/img/blog/43-unsigned-contract-banner.png",
    "read": 7,
    "ka": {
      "title": "ხელშეკრულებაზე ხელი არავის მოუწერია",
      "subtitle": "შეიძლება თუ არა ელექტრონული მიმოწერა გახდეს ვალდებულების საფუძველი?",
      "excerpt": "WhatsApp-ში ან ელფოსტაზე შეთანხმებული ფასი და ვადები სასამართლომ შეიძლება ნამდვილ ხელშეკრულებად მიიჩნიოს — რას აქცევს მოსამართლე ყურადღებას.",
      "author": ""
    },
    "en": {
      "title": "No One Signed the Contract",
      "subtitle": "Can Electronic Correspondence Become the Basis for an Obligation?",
      "excerpt": "A price and deadline agreed over WhatsApp or email can be treated by a Georgian court as a binding contract — here is what judges actually look at.",
      "author": ""
    },
    "ru": {
      "title": "Никто не подписывал договор",
      "subtitle": "Может ли электронная переписка стать основанием возникновения обязательства?",
      "excerpt": "Представьте ситуацию: две стороны договариваются о цене, сроках и условиях поставки.",
      "author": ""
    },
    "de": {
      "title": "Niemand hat den Vertrag unterschrieben",
      "subtitle": "Kann elektronische Korrespondenz die Grundlage einer Verpflichtung sein?",
      "excerpt": "Ein über WhatsApp oder E-Mail vereinbarter Preis und Termin kann von einem georgischen Gericht als verbindlicher Vertrag gewertet werden – worauf Richter tatsächlich achten.",
      "author": ""
    }
  },
  {
    "slug": "CryptoExchangeLicence",
    "date": "2026-08-24",
    "cat": "crypto",
    "card": "/img/blog/18-crypto-exchange-license-banner.png",
    "hero": "/img/blog/18-crypto-exchange-license-banner.png",
    "read": 6,
    "ka": {
      "title": "კრიპტოვალუტის ბირჟამ ლიცენზია დაკარგა",
      "subtitle": "ვინ აგებს პასუხს მომხმარებლის დაკარგულ აქტივებზე საქართველოში",
      "excerpt": "ეროვნულმა ბანკმა პლატფორმას რეგისტრაცია გაუუქმა, ანგარიში კი მიუწვდომელია. რა მექანიზმები რჩება მომხმარებელს რეალურად.",
      "author": ""
    },
    "en": {
      "title": "Cryptocurrency Exchange Loses Its License",
      "subtitle": "Who Is Liable for Users' Lost Assets in Georgia",
      "excerpt": "The National Bank revokes a platform's registration and the account goes dark. What legal mechanisms actually remain available to the user.",
      "author": ""
    },
    "ru": {
      "title": "Криптовалютная биржа лишилась лицензии",
      "subtitle": "Кто несет ответственность за утраченные активы пользователей в Грузии",
      "excerpt": "Предположим ситуацию, при которой ваши криптоактивы годами хранились на бирже, зарегистрированной в Тбилиси, и в один день вы узнаете, что Национальный банк аннулировал…",
      "author": ""
    },
    "de": {
      "title": "Kryptobörse verliert ihre Lizenz",
      "subtitle": "Wer in Georgien für verlorene Vermögenswerte der Nutzer haftet",
      "excerpt": "Die Nationalbank widerruft die Registrierung einer Plattform, und das Konto ist nicht mehr erreichbar. Welche rechtlichen Mechanismen dem Nutzer tatsächlich bleiben.",
      "author": ""
    }
  },
  {
    "slug": "ForeignBranchRegistration",
    "date": "2026-08-24",
    "cat": "corporate",
    "card": "/img/blog/25-foreign-branch-registration-banner.png",
    "hero": "/img/blog/25-foreign-branch-registration-banner.png",
    "read": 8,
    "ka": {
      "title": "უცხოური კომპანიის ფილიალის რეგისტრაცია საქართველოში",
      "subtitle": "პროცედურა და საგადასახადო შედეგები",
      "excerpt": "ფილიალი თუ შვილობილი შპს — რეგისტრაციის ეტაპები, საჭირო დოკუმენტები და მუდმივი დაწესებულების საგადასახადო რეჟიმი.",
      "author": ""
    },
    "en": {
      "title": "Registration of a Foreign Company's Branch in Georgia",
      "subtitle": "Procedure and Tax Consequences",
      "excerpt": "Branch or subsidiary LLC — the registration steps, the documents required, and the permanent-establishment tax regime that follows.",
      "author": ""
    },
    "ru": {
      "title": "Регистрация филиала иностранной компании в Грузии",
      "subtitle": "Процедура и налоговые последствия",
      "excerpt": "Возьмём для примера немецкую инжиниринговую компанию, которая хочет работать над строительным проектом в Грузии, или турецкую торговую компанию, которой нужно местное…",
      "author": ""
    },
    "de": {
      "title": "Registrierung der Zweigniederlassung eines ausländischen Unternehmens in Georgien",
      "subtitle": "Verfahren und steuerliche Folgen",
      "excerpt": "Zweigniederlassung oder Tochter-GmbH (LLC) – die Registrierungsschritte, die erforderlichen Dokumente und das anschließende Steuerregime der Betriebsstätte.",
      "author": ""
    }
  },
  {
    "slug": "TaxInspection",
    "date": "2026-08-24",
    "cat": "tax",
    "card": "/img/blog/42-tax-inspector-banner.png",
    "hero": "/img/blog/42-tax-inspector-banner.png",
    "read": 5,
    "ka": {
      "title": "საგადასახადო ინსპექტორი კომპანიაშია",
      "subtitle": "რას აკეთებ პირველ 10 წუთში",
      "excerpt": "ექვსი ნაბიჯი, რომელიც პირველივე წუთებში განსაზღვრავს, როგორი იქნება მთელი შემდგომი საგადასახადო პროცესი.",
      "author": ""
    },
    "en": {
      "title": "A Tax Inspector Is at the Company",
      "subtitle": "What You Do in the First 10 Minutes",
      "excerpt": "Six steps taken in the first minutes that decide how the entire tax procedure will unfold — and what you should never sign on the spot.",
      "author": ""
    },
    "ru": {
      "title": "Налоговый инспектор в компании",
      "subtitle": "Что делать в первые 10 минут",
      "excerpt": "Эту сцену уже знают многие компании, остальные рано или поздно с ней столкнутся: у дверей стоит человек, показывает удостоверение и заявляет, что пришёл из налоговой службы.",
      "author": ""
    },
    "de": {
      "title": "Ein Steuerprüfer ist im Unternehmen",
      "subtitle": "Was Sie in den ersten 10 Minuten tun",
      "excerpt": "Sechs Schritte in den ersten Minuten, die über den Verlauf des gesamten Steuerverfahrens entscheiden – und was Sie niemals sofort unterschreiben sollten.",
      "author": ""
    }
  },
  {
    "slug": "InsolvencyProcedure",
    "date": "2026-08-24",
    "cat": "corporate",
    "card": "/img/blog/33-insolvency-banner.png",
    "hero": "/img/blog/33-insolvency-banner.png",
    "read": 4,
    "ka": {
      "title": "გადახდისუუნარობის (გაკოტრების) პროცედურა საქართველოში",
      "subtitle": "რეფორმირებული კანონმდებლობა",
      "excerpt": "რას სთავაზობს ახალი კანონი კომპანიას, რომელსაც კრედიტორებთან ერთდროული, ორგანიზებული მოწესრიგება სჭირდება.",
      "author": ""
    },
    "en": {
      "title": "Insolvency (Bankruptcy) Procedure in Georgia",
      "subtitle": "Reformed Legislation",
      "excerpt": "What the reformed law offers a company that needs an organised, simultaneous settlement with all of its creditors rather than piecemeal litigation.",
      "author": ""
    },
    "ru": {
      "title": "Процедура несостоятельности (банкротства) в Грузии",
      "subtitle": "Реформированное законодательство",
      "excerpt": "Речь идет о компании, которая после пандемии не смогла восстановить оборот, процентов по банковскому кредиту уже не хватает, а поставщики вместо скидок пишут иски.",
      "author": ""
    },
    "de": {
      "title": "Insolvenzverfahren (Konkursverfahren) in Georgien",
      "subtitle": "Die reformierte Gesetzgebung",
      "excerpt": "Was das reformierte Gesetz einem Unternehmen bietet, das statt vereinzelter Rechtsstreitigkeiten eine geordnete, gleichzeitige Regelung mit allen Gläubigern benötigt.",
      "author": ""
    }
  },
  {
    "slug": "ClientDatabaseTheft",
    "date": "2026-08-24",
    "cat": "labour",
    "card": "/img/blog/62-client-database-banner.png",
    "hero": "/img/blog/62-client-database-banner.png",
    "read": 4,
    "ka": {
      "title": "თანამშრომელმა კლიენტების ბაზა წაიღო კონკურენტთან",
      "subtitle": "რატომ არ მუშაობს ხშირად კონკურენციის აკრძალვის პუნქტი",
      "excerpt": "არაკონკურენციის პუნქტი ხელშეკრულებაში გაქვთ, მაგრამ სასამართლოში მაინც ვერ დგება — რა განაპირობებს მის ნამდვილობას.",
      "author": ""
    },
    "en": {
      "title": "An Employee Took the Client Base to a Competitor",
      "subtitle": "Why the Non-Compete Clause Often Doesn't Work",
      "excerpt": "You have a non-compete clause in the contract and it still fails in court — what actually determines whether such a clause holds.",
      "author": ""
    },
    "ru": {
      "title": "Сотрудник забрал клиентскую базу конкуренту",
      "subtitle": "Почему пункт о запрете конкуренции часто не работает",
      "excerpt": "Представьте ситуацию: менеджер по продажам, который проработал у вас три года и знает всю клиентскую базу, завтра переходит в конкурирующую компанию, и половина клиентов…",
      "author": ""
    },
    "de": {
      "title": "Ein Mitarbeiter hat den Kundenstamm zur Konkurrenz mitgenommen",
      "subtitle": "Warum das Wettbewerbsverbot oft nicht greift",
      "excerpt": "Sie haben ein Wettbewerbsverbot im Vertrag, und dennoch scheitert es vor Gericht – was tatsächlich darüber entscheidet, ob eine solche Klausel Bestand hat.",
      "author": ""
    }
  },
  {
    "slug": "PropertyConfiscation",
    "date": "2026-08-24",
    "cat": "criminal",
    "card": "/img/blog/41-property-confiscation-banner.png",
    "hero": "/img/blog/41-property-confiscation-banner.png",
    "read": 4,
    "ka": {
      "title": "ქონების ჩამორთმევა საქართველოში",
      "subtitle": "რას ნიშნავს კონფისკაცია საქართველოს კანონმდებლობით",
      "excerpt": "ერთი ტერმინი, ორი სრულიად განსხვავებული ქმედება — და ის ზღვარი, სადაც სახელმწიფოს უფლებამოსილება მთავრდება.",
      "author": ""
    },
    "en": {
      "title": "Property Confiscation in Georgia",
      "subtitle": "What Confiscation Means Under Georgian Law",
      "excerpt": "One term, two entirely different actions — and the line where the state's authority over a defendant's property ends.",
      "author": ""
    },
    "ru": {
      "title": "Конфискация имущества в Грузии",
      "subtitle": "Что означает конфискация по законодательству Грузии",
      "excerpt": "Говоря об уголовном деле, мы обычно задаем два вопроса - сколько времени человек проведет в тюрьме или какой штраф заплатит.",
      "author": ""
    },
    "de": {
      "title": "Vermögenseinziehung in Georgien",
      "subtitle": "Was Einziehung nach georgischem Recht bedeutet",
      "excerpt": "Ein Begriff, zwei völlig unterschiedliche Maßnahmen – und die Grenze, an der die Befugnis des Staates über das Vermögen eines Angeklagten endet.",
      "author": ""
    }
  },
  {
    "slug": "DeportationAsPunishment",
    "date": "2026-08-24",
    "cat": "criminal",
    "card": "/img/blog/21-deportation-banner.png",
    "hero": "/img/blog/21-deportation-banner.png",
    "read": 4,
    "ka": {
      "title": "დეპორტაცია სასჯელის სახედ",
      "subtitle": "რომელ შემთხვევებში არ გააძევებს სასამართლო მსჯავრდებულ უცხოელს საქართველოდან",
      "excerpt": "სასჯელის მოხდის შემდეგ გაძევება ავტომატური არ არის — კანონი კონკრეტულ გამონაკლისებს ითვალისწინებს.",
      "author": ""
    },
    "en": {
      "title": "Deportation as a Type of Punishment",
      "subtitle": "In Which Cases Will the Court Not Expel a Convicted Foreigner from Georgia",
      "excerpt": "Expulsion after serving a sentence is not automatic — the law sets out specific grounds on which it does not apply at all.",
      "author": ""
    },
    "ru": {
      "title": "Депортация как вид наказания",
      "subtitle": "В каких случаях суд не выдворит осужденного иностранца из Грузии",
      "excerpt": "Ситуация, когда гражданин иностранного государства годами живет в Грузии, у него открыт бизнес, и однажды он оказывается замешан в правонарушении, которое предусматривает…",
      "author": ""
    },
    "de": {
      "title": "Ausweisung als Strafart",
      "subtitle": "In welchen Fällen das Gericht einen verurteilten Ausländer nicht aus Georgien ausweist",
      "excerpt": "Die Ausweisung nach Verbüßung der Strafe erfolgt nicht automatisch – das Gesetz nennt konkrete Gründe, bei denen sie überhaupt nicht angewendet wird.",
      "author": ""
    }
  },
  {
    "slug": "StartupIPProtection",
    "date": "2026-08-24",
    "cat": "ip",
    "card": "/img/blog/35-ip-startup-banner.png",
    "hero": "/img/blog/35-ip-startup-banner.png",
    "read": 4,
    "ka": {
      "title": "ინტელექტუალური საკუთრების დაცვა სტარტაპისთვის",
      "subtitle": "სავაჭრო ნიშანი, პატენტი და საავტორო უფლება",
      "excerpt": "სამი განსხვავებული ინსტრუმენტი, სამი განსხვავებული ვადა — და ყველაზე იაფად თავიდან ასაცილებელი შეცდომა ქართულ სტარტაპ გარემოში.",
      "author": ""
    },
    "en": {
      "title": "Intellectual Property Protection for Startups",
      "subtitle": "Trademark, Patent, and Copyright",
      "excerpt": "Three different instruments on three different timelines — and the cheapest mistake to avoid in the Georgian startup environment.",
      "author": ""
    },
    "ru": {
      "title": "Защита интеллектуальной собственности для стартапа",
      "subtitle": "Товарный знак, патент и авторское право",
      "excerpt": "Представьте ситуацию: вы два года работаете над стартапом, название и логотип уже узнаваемы, у вас есть клиенты, инвестор проявил интерес, и вдруг вы обнаруживаете, что…",
      "author": ""
    },
    "de": {
      "title": "Schutz des geistigen Eigentums für Startups",
      "subtitle": "Marke, Patent und Urheberrecht",
      "excerpt": "Drei unterschiedliche Instrumente mit drei unterschiedlichen Zeitplänen – und der am günstigsten zu vermeidende Fehler im georgischen Startup-Umfeld.",
      "author": ""
    }
  },
  {
    "slug": "EmploymentTermination",
    "date": "2026-08-24",
    "cat": "labour",
    "card": "/img/blog/22-employment-termination-banner.png",
    "hero": "/img/blog/22-employment-termination-banner.png",
    "read": 4,
    "ka": {
      "title": "შრომითი ხელშეკრულების შეწყვეტა საქართველოში",
      "subtitle": "დამსაქმებლის ვალდებულებები და რისკები",
      "excerpt": "შრომის კოდექსი დახურულ ჩამონათვალს იცნობს. ყველაზე ხშირი პრობლემა საფუძვლის შერჩევა კი არა, დასაბუთების უკმარისობაა.",
      "author": ""
    },
    "en": {
      "title": "Termination of the Labor Contract in Georgia",
      "subtitle": "The Employer's Obligations and Risks",
      "excerpt": "The Labor Code sets a closed list of grounds. The most common failure in practice is not the wrong ground, but insufficient justification.",
      "author": ""
    },
    "ru": {
      "title": "Прекращение трудового договора в Грузии",
      "subtitle": "Обязанности и риски работодателя",
      "excerpt": "Представьте ситуацию: вы увольняете сотрудника, думаете, что сделали всё в соответствии с законом, а через год суд обязывает вас восстановить его на работе и выплатить ему…",
      "author": ""
    },
    "de": {
      "title": "Beendigung des Arbeitsvertrags in Georgien",
      "subtitle": "Pflichten und Risiken des Arbeitgebers",
      "excerpt": "Das Arbeitsgesetzbuch legt eine abschließende Liste von Gründen fest. Der häufigste Fehler in der Praxis ist nicht der falsche Grund, sondern eine unzureichende Begründung.",
      "author": ""
    }
  },
  {
    "slug": "CompanyForms",
    "date": "2026-07-03",
    "cat": "corporate",
    "card": "/img/blog/03-company-forms.png",
    "hero": "/img/blog/03-company-forms.png",
    "read": 5,
    "ka": {
      "title": "კომპანიის ძირითადი ფორმები საქართველოში",
      "subtitle": "შპს, ინდივიდუალური მეწარმე თუ სხვა — რომლის არჩევაა მიზანშეწონილი?",
      "excerpt": "შპს, ინდივიდუალური მეწარმე თუ სს — პასუხისმგებლობა, გადასახადები და მმართველობა შედარებით ცხრილში.",
      "author": "ირაკლი თეგაძე, LBP Law Office"
    },
    "en": {
      "title": "The Main Forms of a Company in Georgia",
      "subtitle": "LLC, Individual Entrepreneur or JSC — which one is appropriate to choose?",
      "excerpt": "LLC, individual entrepreneur or JSC — liability, taxation and governance side by side in one comparison table.",
      "author": "Irakli Tegadze, LBP Law Office"
    },
    "ru": {
      "title": "Основные формы компаний в Грузии",
      "subtitle": "ООО, индивидуальный предприниматель или другие: какую форму целесообразно выбрать?",
      "excerpt": "Представьте, что вы начинаете бизнес. У вас есть идея, у вас есть клиенты, возможно, и партнёр.",
      "author": "Иракли Тегадзе, LBP Law Office",
      "card": "/img/blog/03-company-forms-ru.png",
      "hero": "/img/blog/03-company-forms-ru.png"
    },
    "de": {
      "title": "Die wichtigsten Gesellschaftsformen in Georgien",
      "subtitle": "GmbH (LLC), Einzelunternehmer oder AG – welche Form ist die richtige?",
      "excerpt": "GmbH (LLC), Einzelunternehmer oder AG – Haftung, Besteuerung und Unternehmensführung im direkten Vergleich in einer Tabelle.",
      "author": "Irakli Tegadze, LBP Law Office",
      "card": "/img/blog/03-company-forms-de.png",
      "hero": "/img/blog/03-company-forms-de.png"
    }
  },
  {
    "slug": "ArbitralAward",
    "date": "2026-06-11",
    "cat": "disputes",
    "card": "/img/blog/04-arbitral-award.png",
    "hero": "/img/blog/04-arbitral-award.png",
    "read": 3,
    "ka": {
      "title": "საარბიტრაჟო გადაწყვეტილების ცნობა და აღსრულება",
      "subtitle": "5 პრაქტიკული რჩევა",
      "excerpt": "5 პრაქტიკული რჩევა სახელმწიფო ბაჟის, მინდობილობის, შეთანხმების და თარგმანების შესახებ.",
      "author": "თამარ მაზანაშვილი, იურისტი LBP Law Office-ში"
    },
    "en": {
      "title": "Arbitral Award Recognition & Enforcement",
      "subtitle": "Five practical tips",
      "excerpt": "Five practical tips on state fees, powers of attorney, original agreements, and translations.",
      "author": "Tamar Mazanashvili, Associate at LBP Law Office"
    },
    "ru": {
      "title": "Признание и исполнение арбитражных решений",
      "subtitle": "Пять практических рекомендаций",
      "excerpt": "Пять практических рекомендаций о государственной пошлине, доверенности, оригинале арбитражного соглашения и переводе документов.",
      "author": "Тамар Мазанашвили, юрист LBP Law Office",
      "card": "/img/blog/04-arbitral-award-ru.png",
      "hero": "/img/blog/04-arbitral-award-ru.png"
    },
    "de": {
      "title": "Anerkennung und Vollstreckung von Schiedssprüchen",
      "subtitle": "Fünf praktische Hinweise",
      "excerpt": "Fünf praktische Hinweise zu Gerichtsgebühren, Vollmachten, dem Original der Schiedsvereinbarung und Übersetzungen.",
      "author": "Tamar Mazanashvili, Associate bei LBP Law Office",
      "card": "/img/blog/04-arbitral-award-de.png",
      "hero": "/img/blog/04-arbitral-award-de.png"
    }
  },
  {
    "slug": "CompanyReliability",
    "date": "2026-06-11",
    "cat": "corporate",
    "card": "/img/blog/05-due-diligence.png",
    "hero": "/img/blog/05-due-diligence.png",
    "read": 7,
    "ka": {
      "title": "კომპანიის სანდოობის გადამოწმება",
      "subtitle": "დიუ დილიჯენსი ეტაპობრივად",
      "excerpt": "დიუ-დილიჯენსი ეტაპობრივად: რეგისტრაცია, საკუთრება, ფინანსური მდგომარეობა, სასამართლო ისტორია.",
      "author": "თამარ მაზანაშვილი, იურისტი LBP Law Office-ში"
    },
    "en": {
      "title": "How to Check if a Georgian Company is Reliable",
      "subtitle": "Step-by-step due diligence",
      "excerpt": "Step-by-step due diligence: registration, ownership, financial standing, litigation history.",
      "author": "Tamar Mazanashvili, Associate at LBP Law Office"
    },
    "ru": {
      "title": "Как проверить надежность грузинской компании",
      "subtitle": "Due diligence шаг за шагом",
      "excerpt": "Пошаговая проверка контрагента (due diligence): регистрация, структура собственности, финансовое положение, история судебных споров.",
      "author": "Тамар Мазанашвили, юрист LBP Law Office",
      "card": "/img/blog/05-due-diligence-ru.png",
      "hero": "/img/blog/05-due-diligence-ru.png"
    },
    "de": {
      "title": "Wie Sie die Zuverlässigkeit eines georgischen Unternehmens prüfen",
      "subtitle": "Due Diligence Schritt für Schritt",
      "excerpt": "Due Diligence Schritt für Schritt: Registrierung, Eigentumsverhältnisse, Finanzlage, Prozesshistorie.",
      "author": "Tamar Mazanashvili, Associate bei LBP Law Office",
      "card": "/img/blog/05-due-diligence-de.png",
      "hero": "/img/blog/05-due-diligence-de.png"
    }
  },
  {
    "slug": "DebtRecoveryAndLoans",
    "date": "2026-06-11",
    "cat": "disputes",
    "card": "/img/blog/06-debt-recovery.png",
    "hero": "/img/blog/06-debt-recovery.png",
    "read": 8,
    "ka": {
      "title": "დავალიანებების ამოღება და ბიზნესსესხები",
      "subtitle": "პრაქტიკული გზამკვლევი უცხოური ბიზნესებისთვის",
      "excerpt": "პრაქტიკული გზამკვლევი უცხოური ბიზნესებისთვის — სამართლებრივი მექანიზმები და დაფინანსების მოთხოვნები.",
      "author": "თამარ მაზანაშვილი, იურისტი LBP Law Office-ში"
    },
    "en": {
      "title": "Debt Recovery & Business Loans",
      "subtitle": "A practical guide for foreign businesses",
      "excerpt": "A practical guide for foreign businesses on recovering debts and obtaining financing in Georgia.",
      "author": "Tamar Mazanashvili, Associate at LBP Law Office"
    },
    "ru": {
      "title": "Взыскание задолженности и бизнес-кредиты",
      "subtitle": "Практическое руководство для иностранных компаний",
      "excerpt": "Практическое руководство для иностранных компаний по взысканию задолженности и получению финансирования в Грузии.",
      "author": "Тамар Мазанашвили, юрист LBP Law Office",
      "card": "/img/blog/06-debt-recovery-ru.png",
      "hero": "/img/blog/06-debt-recovery-ru.png"
    },
    "de": {
      "title": "Forderungsbeitreibung & Unternehmenskredite",
      "subtitle": "Ein praktischer Leitfaden für ausländische Unternehmen",
      "excerpt": "Ein praktischer Leitfaden für ausländische Unternehmen zur Beitreibung von Forderungen und zur Finanzierung in Georgien.",
      "author": "Tamar Mazanashvili, Associate bei LBP Law Office",
      "card": "/img/blog/06-debt-recovery-de.png",
      "hero": "/img/blog/06-debt-recovery-de.png"
    }
  },
  {
    "slug": "LabourRegulation",
    "date": "2026-02-28",
    "cat": "labour",
    "card": "/img/blog/07-internal-rules.png",
    "hero": "/img/blog/07-internal-rules.png",
    "read": 3,
    "ka": {
      "title": "შრომის შინაგანაწესი",
      "subtitle": "რატომ სჭირდება ის ყველა ბიზნესს",
      "excerpt": "რატომ არის შრომის შინაგანაწესი აუცილებელი ყველა ბიზნესისთვის, რომელსაც დასაქმებულები ჰყავს საქართველოში.",
      "author": "ქეთა მედულაშვილი, LBP-ს იურიდიული ასისტენტი"
    },
    "en": {
      "title": "Labour Regulation",
      "subtitle": "Why every business needs one",
      "excerpt": "Why Internal Labor Regulations are essential for every business with employees in Georgia.",
      "author": "Keta Medulashvili, Legal Assistant at LBP"
    },
    "ru": {
      "title": "Правила внутреннего трудового распорядка",
      "subtitle": "Почему они нужны каждому бизнесу",
      "excerpt": "Почему правила внутреннего трудового распорядка необходимы каждой компании, имеющей работников в Грузии.",
      "author": "Кета Медулашвили, помощник юриста LBP",
      "card": "/img/blog/07-internal-rules-ru.png",
      "hero": "/img/blog/07-internal-rules-ru.png"
    },
    "de": {
      "title": "Interne Arbeitsordnung",
      "subtitle": "Warum jedes Unternehmen eine braucht",
      "excerpt": "Warum eine interne Arbeitsordnung für jedes Unternehmen mit Mitarbeitern in Georgien unverzichtbar ist.",
      "author": "Keta Medulashvili, Legal Assistant bei LBP",
      "card": "/img/blog/07-internal-rules-de.png",
      "hero": "/img/blog/07-internal-rules-de.png"
    }
  },
  {
    "slug": "VirtualAssets",
    "date": "2026-02-28",
    "cat": "crypto",
    "card": "/img/blog/08-virtual-assets.png",
    "hero": "/img/blog/08-virtual-assets.png",
    "read": 4,
    "ka": {
      "title": "ვირტუალური აქტივები საქართველოში",
      "subtitle": "რეგულირება და ახალი პრაქტიკული გამოწვევები",
      "excerpt": "კრიპტოვალუტის მომსახურების პროვაიდერებისთვის რეგულაცია, ლიცენზირება და პრაქტიკული გამოწვევები საქართველოს კანონმდებლობით.",
      "author": "მარიამ ზაუტაშვილი, LBP-ს უფროსი იურისტი"
    },
    "en": {
      "title": "Virtual Assets in Georgia",
      "subtitle": "Regulation and New Practical Challenges",
      "excerpt": "Regulation, licensing, and practical challenges for cryptocurrency service providers under Georgian law.",
      "author": "Mariam Zautashvili, Leading Associate at LBP"
    },
    "ru": {
      "title": "Виртуальные активы в Грузии",
      "subtitle": "Регулирование и новые практические вызовы",
      "excerpt": "Регулирование, регистрация и практические вызовы для провайдеров услуг в сфере виртуальных активов по законодательству Грузии.",
      "author": "Мариам Зауташвили, ведущий юрист LBP",
      "card": "/img/blog/08-virtual-assets-ru.png",
      "hero": "/img/blog/08-virtual-assets-ru.png"
    },
    "de": {
      "title": "Virtuelle Vermögenswerte in Georgien",
      "subtitle": "Regulierung und neue praktische Herausforderungen",
      "excerpt": "Regulierung, Registrierung und praktische Herausforderungen für Anbieter von Kryptowährungsdienstleistungen nach georgischem Recht.",
      "author": "Mariam Zautashvili, Leading Associate bei LBP",
      "card": "/img/blog/08-virtual-assets-de.png",
      "hero": "/img/blog/08-virtual-assets-de.png"
    }
  }
];
