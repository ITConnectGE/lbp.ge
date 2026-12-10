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
    "de": "Gesellschaftsrecht",
    "es": "Derecho societario",
    "zh": "公司法"
  },
  {
    "key": "tax",
    "ka": "საგადასახადო",
    "en": "Tax",
    "ru": "Налоги",
    "de": "Steuerrecht",
    "es": "Derecho tributario",
    "zh": "税法"
  },
  {
    "key": "labour",
    "ka": "შრომითი სამართალი",
    "en": "Employment",
    "ru": "Трудовое право",
    "de": "Arbeitsrecht",
    "es": "Derecho laboral",
    "zh": "劳动法"
  },
  {
    "key": "disputes",
    "ka": "დავები და აღსრულება",
    "en": "Disputes",
    "ru": "Споры и исполнение",
    "de": "Streitbeilegung & Vollstreckung",
    "es": "Litigios y ejecución",
    "zh": "争议解决与执行"
  },
  {
    "key": "crypto",
    "ka": "კრიპტო და ვირტ. აქტივები",
    "en": "Crypto",
    "ru": "Криптоактивы",
    "de": "Krypto-Assets",
    "es": "Criptoactivos",
    "zh": "加密资产"
  },
  {
    "key": "criminal",
    "ka": "სისხლის სამართალი",
    "en": "Criminal",
    "ru": "Уголовное право",
    "de": "Strafrecht",
    "es": "Derecho penal",
    "zh": "刑法"
  },
  {
    "key": "ip",
    "ka": "ინტელექტუალური საკუთრება",
    "en": "IP",
    "ru": "Интеллектуальная собственность",
    "de": "Geistiges Eigentum",
    "es": "Propiedad intelectual",
    "zh": "知识产权"
  },
  {
    "key": "it",
    "ka": "IT და მონაცემთა დაცვა",
    "en": "IT & Data",
    "ru": "IT и защита данных",
    "de": "IT & Datenschutz",
    "es": "TI y protección de datos",
    "zh": "信息技术与数据保护"
  },
  {
    "key": "permits",
    "ka": "ნებართვები და ლიცენზიები",
    "en": "Permits & Licensing",
    "ru": "Разрешения и лицензии",
    "de": "Genehmigungen & Lizenzen",
    "es": "Permisos y licencias",
    "zh": "许可与执照"
  },
  {
    "key": "agri",
    "ka": "სამეურნეო სამართალი",
    "en": "Agricultural",
    "ru": "Аграрное право",
    "de": "Agrarrecht",
    "es": "Derecho agrario",
    "zh": "农业法"
  },
  {
    "key": "health",
    "ka": "სამედიცინო სამართალი",
    "en": "Medical",
    "ru": "Медицинское право",
    "de": "Medizinrecht",
    "es": "Derecho sanitario",
    "zh": "医疗卫生法"
  },
  {
    "key": "sport",
    "ka": "სპორტის სამართალი",
    "en": "Sport",
    "ru": "Спортивное право",
    "de": "Sportrecht",
    "es": "Derecho deportivo",
    "zh": "体育法"
  }
];

window.BLOG_POSTS = [
  {
    "slug": "ConstructionProductsRegulation",
    "date": "2026-12-10",
    "cat": "permits",
    "card": "/img/blog/41-construction-products-banner.jpg",
    "hero": "/img/blog/41-construction-products-banner.jpg",
    "read": 7,
    "ka": {
      "title": "სამშენებლო პროდუქტების ტექნიკური რეგლამენტი",
      "subtitle": "რა იცვლება 15 დეკემბრიდან",
      "excerpt": "15 დეკემბრიდან სამშენებლო პროდუქტების ტექნიკური რეგლამენტი სრული ძალით გავრცელდება პროდუქტების კიდევ ერთ დიდ ჯგუფზე: იატაკის მოსაპირკეთებელ და მოსაჭიმ მასალებზე, მინის პროდუქტებზე, სანიტარიულ…",
      "author": ""
    },
    "en": {
      "title": "Technical Regulation on Construction Products",
      "subtitle": "What Changes from December 15",
      "excerpt": "From December 15, the Technical Regulation on Construction Products will apply in full to another large group of products: floor covering and screed materials, glass products, sanitary ware…",
      "author": ""
    },
    "ru": {
      "title": "Технический регламент по строительным продуктам",
      "subtitle": "Что меняется с 15 декабря",
      "excerpt": "С 15 декабря технический регламент по строительным продуктам будет действовать в полную силу ещё в отношении одной большой группы продуктов: материалов для покрытия и стяжки полов, стеклянных…",
      "author": ""
    },
    "de": {
      "title": "Technisches Reglement über Bauprodukte",
      "subtitle": "Was sich ab dem 15. Dezember ändert",
      "excerpt": "Ab dem 15. Dezember gilt das Technische Reglement über Bauprodukte in vollem Umfang für eine weitere große Produktgruppe: Bodenbelags- und Estrichmaterialien, Glaserzeugnisse, Sanitärkeramik…",
      "author": ""
    },
    "es": {
      "title": "Reglamento Técnico sobre Productos de Construcción",
      "subtitle": "Qué cambia a partir del 15 de diciembre",
      "excerpt": "A partir del 15 de diciembre, el Reglamento Técnico sobre Productos de Construcción se aplicará plenamente a otro amplio grupo de productos: suelos, vidrio, sanitarios, selladores, puertas y ventanas…",
      "author": ""
    },
    "zh": {
      "title": "建筑产品技术法规",
      "subtitle": "12月15日起有哪些变化",
      "excerpt": "自12月15日起，《建筑产品技术法规》将全面适用于又一大类产品：地面铺装与找平材料、玻璃制品、卫生洁具、密封胶、门窗及其配件，以及建筑胶粘剂。",
      "author": ""
    }
  },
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
    },
    "es": {
      "title": "Infracciones de las normas aduaneras en la importación",
      "subtitle": "Qué sanciones amenazan a las empresas",
      "excerpt": "Una declaración tardía, un código de mercancía mal seleccionado, una inexactitud en un documento de acompañamiento: a menudo se considera un simple error técnico.",
      "author": ""
    },
    "zh": {
      "title": "进口过程中违反海关规则",
      "subtitle": "企业面临哪些处罚",
      "excerpt": "申报逾期、商品编码选错、随附单据有误，这些常被视为简单的技术性失误。",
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
    },
    "es": {
      "title": "Registro de productos farmacéuticos en Georgia",
      "subtitle": "Cuánto dura el proceso",
      "excerpt": "Una de las preguntas principales que se plantea una empresa farmacéutica al entrar en el mercado georgiano es cuánto tardará el registro y cuándo podrá entrar en el…",
      "author": ""
    },
    "zh": {
      "title": "格鲁吉亚药品注册",
      "subtitle": "注册流程需要多长时间",
      "excerpt": "制药公司进入格鲁吉亚市场时，最主要也最重要的问题之一是：注册需要多长时间，何时才能进入市场……",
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
    },
    "es": {
      "title": "Zonas industriales francas en Georgia",
      "subtitle": "Beneficios fiscales y condiciones",
      "excerpt": "Desde 2008 funcionan en Georgia territorios en los que las normas tributarias ordinarias prácticamente dejan de aplicarse.",
      "author": ""
    },
    "zh": {
      "title": "格鲁吉亚自由工业区",
      "subtitle": "税收优惠与条件",
      "excerpt": "自2008年起，格鲁吉亚设有一些普通税收规则实际上不再适用的区域。",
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
    },
    "es": {
      "title": "Regulación del negocio del juego en Georgia",
      "subtitle": "Quién obtiene una licencia y en qué condiciones",
      "excerpt": "Quien piense en abrir un casino o un salón de máquinas tragaperras en Georgia se encontrará primero con una ley: la Ley de Georgia «Sobre la organización de loterías, juegos de azar y…",
      "author": ""
    },
    "zh": {
      "title": "格鲁吉亚博彩业监管",
      "subtitle": "谁能获得执照，需满足哪些条件",
      "excerpt": "在格鲁吉亚考虑开设赌场或老虎机厅的人，首先会遇到一部法律——《格鲁吉亚彩票、赌博及其他营利性游戏组织法》……",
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
    },
    "es": {
      "title": "Reconocimiento y ejecución de sentencias judiciales extranjeras en Georgia",
      "subtitle": "",
      "excerpt": "Una sentencia de un tribunal extranjero, aunque sea firme, no se ejecuta por sí sola en Georgia.",
      "author": ""
    },
    "zh": {
      "title": "外国法院判决在格鲁吉亚的承认与执行",
      "subtitle": "",
      "excerpt": "外国法院的判决即使已经生效，也不会在格鲁吉亚自动得到执行。",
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
    },
    "es": {
      "title": "Controversias de coautoría en proyectos creativos",
      "subtitle": "A quién pertenece el producto final",
      "excerpt": "Un grupo de personas escribe una canción juntas, rueda un cortometraje, crea la identidad visual de una marca o trabaja en un libro.",
      "author": ""
    },
    "zh": {
      "title": "创作项目中的合作作者争议",
      "subtitle": "最终作品归谁所有",
      "excerpt": "几个人一起写一首歌、拍一部短片、打造品牌的视觉形象，或者合著一本书。",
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
    },
    "es": {
      "title": "Infracciones de las normas de ruido, emisiones y medio ambiente en una empresa",
      "subtitle": "Qué multas afronta una empresa",
      "excerpt": "La fábrica está en marcha, sale humo, la maquinaria del turno de noche hace ruido a pleno volumen y el barrio vecino lleva meses presentando quejas…",
      "author": ""
    },
    "zh": {
      "title": "企业违反噪声、排放及环境标准",
      "subtitle": "企业将面临哪些罚款",
      "excerpt": "工厂在运转，烟雾升腾，夜班设备满负荷轰鸣，而邻近街区几个月来一直在投诉……",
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
    },
    "es": {
      "title": "Controversia entre un influencer y una marca",
      "subtitle": "Consecuencias del incumplimiento de un contrato publicitario",
      "excerpt": "La marca paga al influencer para que anuncie un producto, y el influencer no publica el post, lo publica tarde o publica algo distinto de lo acordado…",
      "author": ""
    },
    "zh": {
      "title": "网红与品牌之间的纠纷",
      "subtitle": "违反广告合同的后果",
      "excerpt": "品牌付费请网红推广产品，网红却没有发布帖子、延迟发布，或发布的内容与约定不符……",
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
    },
    "es": {
      "title": "Alcohol y tabaco en Georgia",
      "subtitle": "Dos mecanismos distintos",
      "excerpt": "Dos empresarios abren sus negocios la misma semana: uno, una pequeña cervecería; el otro, un supermercado que, entre otros productos, también venderá vino y cigarrillos.",
      "author": ""
    },
    "zh": {
      "title": "格鲁吉亚的酒类与烟草监管",
      "subtitle": "两种不同的机制",
      "excerpt": "两位创业者在同一周开业：一位开了一家小型啤酒厂，另一位开了一家超市，除其他商品外还将销售葡萄酒和香烟。",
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
    },
    "es": {
      "title": "Impugnación de los resultados de la contratación pública",
      "subtitle": "Qué opciones tiene un licitador perdedor",
      "excerpt": "Una empresa dedicó meses a preparar una licitación pública y cumplió todos los requisitos, pero ganó otra empresa, y en circunstancias que ponen en duda la integridad del…",
      "author": ""
    },
    "zh": {
      "title": "如何对政府采购结果提出异议",
      "subtitle": "落选投标人有哪些救济途径",
      "excerpt": "一家公司花了数月时间准备国家招标，满足了全部要求，最终却由另一家公司中标，而且中标情形令人对程序的公正性产生怀疑。",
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
    },
    "es": {
      "title": "Ciberataque y filtración de datos: qué obligaciones tiene una empresa",
      "subtitle": "",
      "excerpt": "Un ciberataque es, para una empresa, un problema tanto técnico como jurídico.",
      "author": ""
    },
    "zh": {
      "title": "遭遇网络攻击和数据泄露，公司负有哪些义务",
      "subtitle": "",
      "excerpt": "对公司而言，网络攻击既是技术问题，也是法律问题。",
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
    },
    "es": {
      "title": "Regulación jurídica de la telemedicina en Georgia",
      "subtitle": "",
      "excerpt": "Las consultas en línea con médicos, el análisis a distancia de resultados o las consultas entre un médico regional y un especialista de Tbilisi ya son una práctica habitual…",
      "author": ""
    },
    "zh": {
      "title": "格鲁吉亚远程医疗的法律规制",
      "subtitle": "",
      "excerpt": "在线问诊、远程讨论检查结果，或地方医生与第比利斯专科医生之间的会诊，都已成为常见做法。",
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
    },
    "es": {
      "title": "Arbitraje deportivo (TAS/CAS): por qué lo eligen las partes y cómo se presenta una apelación",
      "subtitle": "",
      "excerpt": "En una disputa deportiva, el tiempo suele ser decisivo: la temporada termina, el mercado de fichajes se cierra, la edad del deportista limita su carrera.",
      "author": ""
    },
    "zh": {
      "title": "国际体育仲裁院（CAS）：各方为何选择它以及如何提起上诉",
      "subtitle": "",
      "excerpt": "体育争议往往由时间决定：赛季结束、转会窗口关闭、运动员的年龄限制着职业生涯。",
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
    },
    "es": {
      "title": "Medicamentos para el TDAH y normas para introducirlos en Georgia desde el extranjero",
      "subtitle": "",
      "excerpt": "Algunos medicamentos utilizados para tratar el TDAH, o trastorno por déficit de atención e hiperactividad, están sujetos a un control legal especial en Georgia.",
      "author": ""
    },
    "zh": {
      "title": "ADHD 药物及从国外携带入境格鲁吉亚的规则",
      "subtitle": "",
      "excerpt": "在格鲁吉亚，部分用于治疗 ADHD（注意缺陷多动障碍）的药物受到特殊的法律管制。",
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
    },
    "es": {
      "title": "Derechos de la persona acusada de un delito relacionado con drogas durante la fase de investigación",
      "subtitle": "",
      "excerpt": "Ser acusado de un delito relacionado con drogas no significa automáticamente que la persona sea culpable.",
      "author": ""
    },
    "zh": {
      "title": "毒品犯罪被告人在侦查阶段的权利",
      "subtitle": "",
      "excerpt": "被指控犯有毒品相关罪行，并不自动意味着当事人有罪。",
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
    },
    "es": {
      "title": "¿Cuándo se considera estupefaciente un medicamento según la legislación georgiana?",
      "subtitle": "",
      "excerpt": "La finalidad terapéutica de un medicamento no significa por sí sola que no le sean aplicables las normas sobre la circulación de estupefacientes o psicotrópicos.",
      "author": ""
    },
    "zh": {
      "title": "根据格鲁吉亚法律，药品在什么情况下被视为麻醉药品？",
      "subtitle": "",
      "excerpt": "药品具有治疗用途，并不意味着麻醉药品或精神药物流通规则对其不适用。",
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
    },
    "es": {
      "title": "Consumo de medicamentos psicotrópicos sin prescripción médica",
      "subtitle": "Qué riesgo existe",
      "excerpt": "Algunos medicamentos están sujetos a control especial en Georgia, y su uso se rige por normas distintas de las aplicables a los medicamentos ordinarios.",
      "author": ""
    },
    "zh": {
      "title": "无医生处方使用精神类药物",
      "subtitle": "存在哪些风险",
      "excerpt": "在格鲁吉亚，某些药品受到特殊管制，其使用适用不同于普通药品的规则。",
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
    },
    "es": {
      "title": "Condiciones legales para recibir subvenciones estatales para la actividad agraria",
      "subtitle": "",
      "excerpt": "Los agricultores suelen hablar de subvenciones estatales, pero el programa vigente prevé formalmente una cofinanciación.",
      "author": ""
    },
    "zh": {
      "title": "获得农业经营国家补贴的法律条件",
      "subtitle": "",
      "excerpt": "农民常常谈论国家补贴，但现行计划在形式上规定的是共同融资。",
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
    },
    "es": {
      "title": "Particularidades de los contratos de suministro en el sector vitivinícola",
      "subtitle": "",
      "excerpt": "En la vendimia, los acuerdos suelen hacerse de palabra: el viticultor promete suministrar uva y el bodeguero promete un precio y un plazo de pago.",
      "author": ""
    },
    "zh": {
      "title": "葡萄酒酿造行业供货合同的特点",
      "subtitle": "",
      "excerpt": "葡萄采收季的交易往往以口头方式达成：种植者承诺供应葡萄，酿酒商承诺价格和付款期限。",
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
    },
    "es": {
      "title": "Derecho de uso del agua de riego y disputas entre vecinos",
      "subtitle": "",
      "excerpt": "El reparto del agua de riego suele ser fuente de tensión entre agricultores vecinos, sobre todo en periodos de sequía, cuando la cantidad de agua es limitada.",
      "author": ""
    },
    "zh": {
      "title": "灌溉用水权与相邻纠纷",
      "subtitle": "",
      "excerpt": "灌溉用水的分配常常引发相邻农户之间的矛盾，在干旱时期水量有限时尤为突出。",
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
    },
    "es": {
      "title": "Seguro agrario",
      "subtitle": "Cómo protege la ley a los agricultores frente a los riesgos climáticos",
      "excerpt": "Los riesgos climáticos son un reto anual para la agricultura georgiana. El granizo, las inundaciones o las tormentas pueden destruir toda una cosecha en una sola temporada.",
      "author": ""
    },
    "zh": {
      "title": "农业保险",
      "subtitle": "法律如何保护农民免受气候风险影响",
      "excerpt": "气候风险每年都给格鲁吉亚农业带来挑战。冰雹、洪水或风暴可能在一季之内毁掉全部收成。",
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
    },
    "es": {
      "title": "Certificación de la agricultura ecológica (productos orgánicos)",
      "subtitle": "Qué exige la ley",
      "excerpt": "Para el consumidor, las indicaciones «bio», «eco» u «orgánico» significan que un producto se ha elaborado conforme a normas especiales.",
      "author": ""
    },
    "zh": {
      "title": "生态农业（有机产品）认证",
      "subtitle": "法律有哪些要求",
      "excerpt": "对消费者而言，“bio”“eco”或“有机”标签意味着产品是按照特殊规则生产的。",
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
    },
    "es": {
      "title": "Licencia de extracción de minerales",
      "subtitle": "Fases y plazos",
      "excerpt": "No está permitido extraer arena y grava, agua mineral u otros minerales sin licencia.",
      "author": ""
    },
    "zh": {
      "title": "矿产开采许可证",
      "subtitle": "办理阶段与期限",
      "excerpt": "未经许可，不得开采砂石、矿泉水或其他矿产资源。",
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
    },
    "es": {
      "title": "Permiso de uso de recursos forestales en Georgia",
      "subtitle": "Quién lo necesita y cómo obtenerlo",
      "excerpt": "Cortar leña, recoger setas o plantas medicinales, instalar un colmenar temporal, construir una instalación turística en el bosque: todo ello es uso forestal, pero la ley…",
      "author": ""
    },
    "zh": {
      "title": "格鲁吉亚森林资源利用许可",
      "subtitle": "谁需要，如何取得",
      "excerpt": "砍伐薪柴、采集蘑菇或药用植物、设置临时养蜂场、在林中建造旅游设施：这些都属于森林利用，但法律……",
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
    },
    "es": {
      "title": "Permiso de uso de recursos hídricos",
      "subtitle": "El ejemplo de las centrales hidroeléctricas",
      "excerpt": "Un proyecto de central hidroeléctrica (CHE) no puede existir sin agua, y en Georgia el agua es propiedad del Estado.",
      "author": ""
    },
    "zh": {
      "title": "水资源使用许可",
      "subtitle": "以水电站为例",
      "excerpt": "水电站（HPP）项目离不开水，而在格鲁吉亚，水是国家财产。",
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
    },
    "es": {
      "title": "Arbitraje y resolución internacional de disputas empresariales en Georgia",
      "subtitle": "",
      "excerpt": "En los acuerdos empresariales, las partes eligen cada vez más el arbitraje como alternativa a los procesos judiciales, sobre todo en las operaciones internacionales…",
      "author": ""
    },
    "zh": {
      "title": "格鲁吉亚商业领域的仲裁与国际争议解决",
      "subtitle": "",
      "excerpt": "在商业协议中，越来越多的当事方选择仲裁这一替代性争议解决方式，而非诉讼，尤其是在国际交易中……",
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
    },
    "es": {
      "title": "Venta o transmisión de una empresa en Georgia",
      "subtitle": "",
      "excerpt": "Vender una empresa no es, en la mayoría de los casos, un procedimiento sencillo: las cuestiones que surgen en el proceso suelen ser más complejas que acordar un precio.",
      "author": ""
    },
    "zh": {
      "title": "在格鲁吉亚出售或转让企业",
      "subtitle": "",
      "excerpt": "在大多数情况下，出售企业并非简单的程序——这一过程中出现的问题往往比商定价格复杂得多。",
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
    },
    "es": {
      "title": "Liquidación de empresas en Georgia",
      "subtitle": "Qué significa realmente cerrar una sociedad",
      "excerpt": "Imagine que el negocio de su SRL ya no es rentable, o que simplemente pasa a otro proyecto, y quiere que la sociedad «simplemente cierre».",
      "author": ""
    },
    "zh": {
      "title": "格鲁吉亚的企业清算",
      "subtitle": "关闭公司究竟意味着什么",
      "excerpt": "设想您的有限责任公司已不再盈利，或者您只是要转向另一个项目，于是希望公司“直接关闭”。",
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
    },
    "es": {
      "title": "Obligaciones tributarias de las empresas en Georgia",
      "subtitle": "¿Qué hay que pagar y cuándo?",
      "excerpt": "Al poner en marcha un negocio, los impuestos suelen ser lo último de la lista. Primero la idea, luego los clientes, después las ventas… ¿y los impuestos?",
      "author": ""
    },
    "zh": {
      "title": "格鲁吉亚企业的纳税义务",
      "subtitle": "需要缴纳哪些税、何时缴纳？",
      "excerpt": "创业时，税收往往排在清单的最后。先有想法，再有客户，然后是销售——那么税呢？",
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
    },
    "es": {
      "title": "Subvenciones y apoyo estatal a las empresas",
      "subtitle": "Cómo acceder a ellos",
      "excerpt": "El apoyo estatal suele parecer algo lejano y burocrático.",
      "author": ""
    },
    "zh": {
      "title": "企业补贴与国家支持",
      "subtitle": "如何获得",
      "excerpt": "国家支持往往看起来遥远而繁琐。",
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
    },
    "es": {
      "title": "Permiso de residencia para inversores en Georgia",
      "subtitle": "Requisitos y plazos",
      "excerpt": "Para un inversor extranjero que inicia un negocio en Georgia, una de las primeras cuestiones prácticas es tramitar un permiso de residencia.",
      "author": ""
    },
    "zh": {
      "title": "格鲁吉亚投资者居留许可",
      "subtitle": "条件与期限",
      "excerpt": "对于在格鲁吉亚创业的外国投资者而言，首先需要解决的实际问题之一就是办理居留许可。",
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
    },
    "es": {
      "title": "Exportar a la UE",
      "subtitle": "Qué certificados y normas se exigen",
      "excerpt": "Imagine que todo está decidido, el contrato firmado, el comprador esperando, el envío casi listo, y solo en el último momento resulta que al producto le falta…",
      "author": ""
    },
    "zh": {
      "title": "向欧盟出口",
      "subtitle": "需要哪些证书、遵守哪些规则",
      "excerpt": "设想一切都已敲定：合同已签署，买方在等待，货物几乎已备好——却在最后一刻发现，产品……",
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
    },
    "es": {
      "title": "Registro de una empresa de zona virtual (IT/Tech/VASP) en Georgia",
      "subtitle": "Beneficios fiscales y lo que deben saber los inversores",
      "excerpt": "Desde hace años, Georgia sigue siendo una de las jurisdicciones más atractivas para las empresas tecnológicas y de activos digitales.",
      "author": ""
    },
    "zh": {
      "title": "在格鲁吉亚注册虚拟区（IT/Tech/VASP）企业",
      "subtitle": "税收优惠及投资者须知",
      "excerpt": "多年来，格鲁吉亚一直是科技和数字资产企业最具吸引力的司法管辖区之一。",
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
    },
    "es": {
      "title": "¿Estafa o socio deshonesto?",
      "subtitle": "Criterios para la valoración penal de las operaciones empresariales en Georgia",
      "excerpt": "Su socio no devolvió la deuda. El proveedor no entregó la mercancía.",
      "author": ""
    },
    "zh": {
      "title": "是诈骗，还是不诚信的合作伙伴？",
      "subtitle": "格鲁吉亚商业交易刑事评价的标准",
      "excerpt": "您的合作伙伴没有偿还债务，供应商没有交付货物。",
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
    },
    "es": {
      "title": "Cómo empezar a importar a Georgia",
      "subtitle": "Aduanas, documentos y costes",
      "excerpt": "Hay casos en que la carga ya está en camino a Georgia y el importador descubre solo entonces que le falta algún documento, o ni siquiera sabía que se requería un permiso especial…",
      "author": ""
    },
    "zh": {
      "title": "开始向格鲁吉亚进口",
      "subtitle": "海关、文件与费用",
      "excerpt": "有时货物已在运往格鲁吉亚途中，进口商才发现缺少某份文件，或根本不知道其商品需要专门许可。",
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
    },
    "es": {
      "title": "Las criptomonedas en la empresa",
      "subtitle": "Regulación jurídica en Georgia",
      "excerpt": "A menudo se dice que las criptomonedas no están reguladas en Georgia. Esto hace ya más de tres años que no es cierto.",
      "author": ""
    },
    "zh": {
      "title": "商业活动中的加密货币",
      "subtitle": "格鲁吉亚的法律规制",
      "excerpt": "人们常说加密货币在格鲁吉亚不受监管。这种说法早在三年多以前就已不再成立。",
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
    },
    "es": {
      "title": "Organizaciones de microfinanzas y préstamos en Georgia",
      "subtitle": "",
      "excerpt": "Junto a los préstamos bancarios, las organizaciones de microfinanzas (OMF) ocupan un lugar importante en el sector financiero de Georgia como canal de crédito alternativo, especialmente accesible…",
      "author": ""
    },
    "zh": {
      "title": "格鲁吉亚的小额信贷组织与贷款",
      "subtitle": "",
      "excerpt": "除银行贷款外，小额信贷组织（MFO）作为另一种信贷渠道，在格鲁吉亚金融业中占有重要地位，尤其便于中小企业获得融资……",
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
    },
    "es": {
      "title": "Requisitos legales para las tiendas en línea en Georgia",
      "subtitle": "",
      "excerpt": "Durante mucho tiempo Georgia no tuvo una ley específica sobre el comercio en línea: las empresas operaban con arreglo al derecho civil general y a las normas de protección del consumidor…",
      "author": ""
    },
    "zh": {
      "title": "格鲁吉亚网店的法律要求",
      "subtitle": "",
      "excerpt": "长期以来，格鲁吉亚没有专门调整网络交易的法律：企业依据一般民法和消费者权益规范经营，这在实践中留下了许多悬而未决的问题……",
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
    },
    "es": {
      "title": "Protección de datos personales en Georgia",
      "subtitle": "Normas similares al RGPD",
      "excerpt": "El Acuerdo de Asociación con la Unión Europea impuso a Georgia numerosas obligaciones, pero una de las consecuencias más prácticas para las empresas fue la actualización de la ley de…",
      "author": ""
    },
    "zh": {
      "title": "格鲁吉亚的个人数据保护",
      "subtitle": "类似 GDPR 的规则",
      "excerpt": "与欧盟签订的联系国协定为格鲁吉亚带来了诸多义务，而对企业影响最为实际的后果之一，是个人数据保护法的更新……",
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
    },
    "es": {
      "title": "Cómo proteger su marca, logotipo y nombre en Georgia",
      "subtitle": "",
      "excerpt": "Imagine que dedica años a construir una marca, invirtiendo tiempo, dinero y reputación, y un día aparece en el mercado un competidor con exactamente el mismo nombre o logotipo.",
      "author": ""
    },
    "zh": {
      "title": "如何在格鲁吉亚保护您的品牌、标志和名称",
      "subtitle": "",
      "excerpt": "设想一下：您花费数年时间打造品牌，投入了时间、金钱和声誉，而有一天，竞争对手带着完全相同的名称或标志出现在市场上。",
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
    },
    "es": {
      "title": "Responsabilidad penal del director en la empresa",
      "subtitle": "Dónde está la línea entre una disputa comercial y un delito",
      "excerpt": "Un director tomó una decisión arriesgada, la empresa sufrió pérdidas y un socio amenaza con acudir a la policía.",
      "author": ""
    },
    "zh": {
      "title": "企业经营中董事的刑事责任",
      "subtitle": "商业纠纷与犯罪的界线在哪里",
      "excerpt": "董事作出了一项有风险的决定，公司蒙受了损失，而合伙人威胁要报警。",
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
    },
    "es": {
      "title": "Sucursal o filial de una empresa extranjera",
      "subtitle": "Registro en Georgia",
      "excerpt": "Imagine que una empresa extranjera decide entrar en el mercado georgiano.",
      "author": ""
    },
    "zh": {
      "title": "外国公司分支机构与子公司之比较",
      "subtitle": "在格鲁吉亚注册",
      "excerpt": "设想一家外国公司决定进入格鲁吉亚市场。",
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
    },
    "es": {
      "title": "Contrato de franquicia en Georgia",
      "subtitle": "Marco jurídico",
      "excerpt": "Imagine que quiere abrir su propia cadena de cafeterías o salones de belleza: no un solo local, sino varios en distintas ciudades, gestionados por otras manos y con capital ajeno…",
      "author": ""
    },
    "zh": {
      "title": "格鲁吉亚的特许经营合同",
      "subtitle": "法律框架",
      "excerpt": "设想您想开设自己的咖啡馆或美容院连锁——不只一家门店，而是在不同城市开设多家，由他人经营、使用他人的资本……",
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
    },
    "es": {
      "title": "Transmisión de una participación en una SRL (LLC)",
      "subtitle": "Procedimiento y cláusulas del contrato",
      "excerpt": "Existe la opinión de que vender una participación en una SRL (LLC) es un proceso casi tan burocrático como transmitir un inmueble: que se requiere el consentimiento de los demás socios, que…",
      "author": ""
    },
    "zh": {
      "title": "有限责任公司（LLC）份额的转让",
      "subtitle": "转让程序及协议中应约定的条款",
      "excerpt": "有一种观点认为，出售有限责任公司的份额几乎和转让不动产一样繁琐：需要其他合伙人同意，还要跑公证处等等。而实际上，法律的设计恰恰相反。",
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
    },
    "es": {
      "title": "Nadie firmó el contrato",
      "subtitle": "¿Puede la correspondencia electrónica convertirse en fundamento de una obligación?",
      "excerpt": "Un precio y un plazo acordados por WhatsApp o por correo electrónico pueden ser considerados por un tribunal georgiano un contrato vinculante: esto es lo que realmente examinan los jueces.",
      "author": ""
    },
    "zh": {
      "title": "没有人签署合同",
      "subtitle": "电子往来函件能否成为债务的依据？",
      "excerpt": "通过 WhatsApp 或电子邮件约定的价格和期限，可能被格鲁吉亚法院认定为具有约束力的合同。本文介绍法官实际关注的要点。",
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
    },
    "es": {
      "title": "Un exchange de criptomonedas pierde su licencia",
      "subtitle": "Quién responde de los activos perdidos de los usuarios en Georgia",
      "excerpt": "El Banco Nacional revoca el registro de una plataforma y la cuenta deja de funcionar. Qué mecanismos jurídicos le quedan realmente al usuario.",
      "author": ""
    },
    "zh": {
      "title": "加密货币交易所失去牌照",
      "subtitle": "在格鲁吉亚，用户资产损失由谁承担责任",
      "excerpt": "国家银行注销了平台的登记，账户随之无法访问。用户实际上还剩下哪些法律救济途径？",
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
    },
    "es": {
      "title": "Registro de la sucursal de una empresa extranjera en Georgia",
      "subtitle": "Procedimiento y consecuencias fiscales",
      "excerpt": "Sucursal o SRL (LLC) filial: los pasos del registro, los documentos necesarios y el régimen fiscal de establecimiento permanente que se deriva.",
      "author": ""
    },
    "zh": {
      "title": "外国公司在格鲁吉亚设立分支机构的登记",
      "subtitle": "程序与税务后果",
      "excerpt": "分支机构还是子公司（LLC）——登记步骤、所需文件以及随之而来的常设机构税收制度。",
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
    },
    "es": {
      "title": "Un inspector de Hacienda en la empresa",
      "subtitle": "Qué hacer en los primeros 10 minutos",
      "excerpt": "Seis pasos en los primeros minutos que determinan cómo se desarrollará todo el procedimiento tributario, y lo que nunca debe firmar en el acto.",
      "author": ""
    },
    "zh": {
      "title": "税务稽查人员来到公司",
      "subtitle": "最初 10 分钟内您应该做什么",
      "excerpt": "最初几分钟内采取的六个步骤，决定了整个税务程序将如何展开，以及哪些文件您绝不应当场签字。",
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
    },
    "es": {
      "title": "Procedimiento de insolvencia (quiebra) en Georgia",
      "subtitle": "Legislación reformada",
      "excerpt": "Qué ofrece la ley reformada a una empresa que necesita un arreglo organizado y simultáneo con todos sus acreedores en lugar de litigios dispersos.",
      "author": ""
    },
    "zh": {
      "title": "格鲁吉亚的无力偿债（破产）程序",
      "subtitle": "改革后的立法",
      "excerpt": "对于需要与全体债权人进行有组织的同步清偿、而非零散诉讼的公司，改革后的法律能提供什么。",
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
    },
    "es": {
      "title": "Un empleado se llevó la cartera de clientes a la competencia",
      "subtitle": "Por qué la cláusula de no competencia a menudo no funciona",
      "excerpt": "Tiene una cláusula de no competencia en el contrato y aun así fracasa en los tribunales: qué determina realmente si una cláusula así se sostiene.",
      "author": ""
    },
    "zh": {
      "title": "员工将客户资源带到了竞争对手那里",
      "subtitle": "为什么竞业禁止条款常常不起作用",
      "excerpt": "合同中订有竞业禁止条款，却仍在法院败诉——究竟是什么决定了此类条款是否有效。",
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
    },
    "es": {
      "title": "Decomiso de bienes en Georgia",
      "subtitle": "Qué significa el decomiso según la legislación georgiana",
      "excerpt": "Un término, dos acciones totalmente distintas, y el límite en el que termina la facultad del Estado sobre los bienes de un acusado.",
      "author": ""
    },
    "zh": {
      "title": "格鲁吉亚的财产没收",
      "subtitle": "格鲁吉亚法律中的没收意味着什么",
      "excerpt": "同一个术语，两种截然不同的行为——以及国家对被告财产的权力边界在哪里。",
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
    },
    "es": {
      "title": "La expulsión como tipo de pena",
      "subtitle": "En qué casos el tribunal no expulsará de Georgia a un extranjero condenado",
      "excerpt": "La expulsión tras el cumplimiento de la condena no es automática: la ley establece motivos concretos por los que no se aplica en absoluto.",
      "author": ""
    },
    "zh": {
      "title": "作为刑罚种类的驱逐出境",
      "subtitle": "在哪些情况下法院不会将被定罪的外国人驱逐出格鲁吉亚",
      "excerpt": "服刑完毕后的驱逐出境并非自动执行——法律规定了完全不适用驱逐出境的具体情形。",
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
    },
    "es": {
      "title": "Protección de la propiedad intelectual para startups",
      "subtitle": "Marca, patente y derechos de autor",
      "excerpt": "Tres instrumentos distintos con tres plazos distintos, y el error más barato de evitar en el entorno de startups de Georgia.",
      "author": ""
    },
    "zh": {
      "title": "初创企业的知识产权保护",
      "subtitle": "商标、专利与著作权",
      "excerpt": "三种不同的工具，三种不同的时间节点，以及在格鲁吉亚创业环境中成本最低、最容易避免的错误。",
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
    },
    "es": {
      "title": "Terminación del contrato de trabajo en Georgia",
      "subtitle": "Obligaciones y riesgos del empleador",
      "excerpt": "El Código del Trabajo establece una lista cerrada de causas. El fallo más común en la práctica no es la causa equivocada, sino una motivación insuficiente.",
      "author": ""
    },
    "zh": {
      "title": "格鲁吉亚劳动合同的解除",
      "subtitle": "雇主的义务与风险",
      "excerpt": "《格鲁吉亚劳动法典》规定了封闭式的解除理由清单。实践中最常见的失误不是理由选错，而是论证不充分。",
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
    },
    "es": {
      "title": "Las principales formas de empresa en Georgia",
      "subtitle": "SRL, empresario individual o SA: ¿cuál conviene elegir?",
      "excerpt": "SRL, empresario individual o SA: responsabilidad, tributación y gobierno corporativo comparados en una sola tabla.",
      "author": "Irakli Tegadze, LBP Law Office",
      "card": "/img/blog/03-company-forms-es.png",
      "hero": "/img/blog/03-company-forms-es.png"
    },
    "zh": {
      "title": "格鲁吉亚公司的主要组织形式",
      "subtitle": "有限责任公司、个体经营者还是股份公司——应该如何选择？",
      "excerpt": "有限责任公司、个体经营者还是股份公司——一张对比表看清责任、税收与治理结构的差异。",
      "author": "Irakli Tegadze, LBP Law Office",
      "card": "/img/blog/03-company-forms-zh.png",
      "hero": "/img/blog/03-company-forms-zh.png"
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
    },
    "es": {
      "title": "Reconocimiento y ejecución de laudos arbitrales",
      "subtitle": "Cinco consejos prácticos",
      "excerpt": "Cinco consejos prácticos sobre tasas judiciales, poderes de representación, convenios originales y traducciones.",
      "author": "Tamar Mazanashvili, asociada en LBP Law Office",
      "card": "/img/blog/04-arbitral-award-es.png",
      "hero": "/img/blog/04-arbitral-award-es.png"
    },
    "zh": {
      "title": "仲裁裁决的承认与执行",
      "subtitle": "五条实用建议",
      "excerpt": "关于国家规费、授权委托书、协议原件及翻译的五条实用建议。",
      "author": "Tamar Mazanashvili，LBP Law Office 律师",
      "card": "/img/blog/04-arbitral-award-zh.png",
      "hero": "/img/blog/04-arbitral-award-zh.png"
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
    },
    "es": {
      "title": "Cómo comprobar la fiabilidad de una empresa georgiana",
      "subtitle": "Due diligence paso a paso",
      "excerpt": "Due diligence paso a paso: registro, titularidad, situación financiera, historial de litigios.",
      "author": "Tamar Mazanashvili, asociada en LBP Law Office",
      "card": "/img/blog/05-due-diligence-es.png",
      "hero": "/img/blog/05-due-diligence-es.png"
    },
    "zh": {
      "title": "如何核查格鲁吉亚公司是否可靠",
      "subtitle": "分步尽职调查指南",
      "excerpt": "分步尽职调查：注册信息、股权结构、财务状况、诉讼记录。",
      "author": "Tamar Mazanashvili，LBP Law Office 律师",
      "card": "/img/blog/05-due-diligence-zh.png",
      "hero": "/img/blog/05-due-diligence-zh.png"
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
    },
    "es": {
      "title": "Cobro de deudas y préstamos empresariales",
      "subtitle": "Guía práctica para empresas extranjeras",
      "excerpt": "Guía práctica para empresas extranjeras sobre el cobro de deudas y la obtención de financiación en Georgia.",
      "author": "Tamar Mazanashvili, asociada en LBP Law Office",
      "card": "/img/blog/06-debt-recovery-es.png",
      "hero": "/img/blog/06-debt-recovery-es.png"
    },
    "zh": {
      "title": "债务追收与企业贷款",
      "subtitle": "外国企业实务指南",
      "excerpt": "面向外国企业的实务指南：如何在格鲁吉亚追收债务并获得融资。",
      "author": "Tamar Mazanashvili，LBP Law Office 律师",
      "card": "/img/blog/06-debt-recovery-zh.png",
      "hero": "/img/blog/06-debt-recovery-zh.png"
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
    },
    "es": {
      "title": "Reglamento interno de trabajo",
      "subtitle": "Por qué toda empresa lo necesita",
      "excerpt": "Por qué el reglamento interno de trabajo es imprescindible para toda empresa con empleados en Georgia.",
      "author": "Keta Medulashvili, asistente jurídica en LBP",
      "card": "/img/blog/07-internal-rules-es.png",
      "hero": "/img/blog/07-internal-rules-es.png"
    },
    "zh": {
      "title": "内部劳动规章",
      "subtitle": "为什么每家企业都需要它",
      "excerpt": "为什么对于在格鲁吉亚雇用员工的每一家企业而言，内部劳动规章都必不可少。",
      "author": "Keta Medulashvili，LBP 法律助理",
      "card": "/img/blog/07-internal-rules-zh.png",
      "hero": "/img/blog/07-internal-rules-zh.png"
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
    },
    "es": {
      "title": "Activos virtuales en Georgia",
      "subtitle": "Regulación y nuevos retos prácticos",
      "excerpt": "Regulación, licencias y retos prácticos para los proveedores de servicios de criptomonedas según la legislación georgiana.",
      "author": "Mariam Zautashvili, asociada principal en LBP",
      "card": "/img/blog/08-virtual-assets-es.png",
      "hero": "/img/blog/08-virtual-assets-es.png"
    },
    "zh": {
      "title": "格鲁吉亚的虚拟资产",
      "subtitle": "监管与新的实务挑战",
      "excerpt": "格鲁吉亚法律框架下加密货币服务提供商的监管、许可及实务挑战。",
      "author": "Mariam Zautashvili，LBP 资深律师",
      "card": "/img/blog/08-virtual-assets-zh.png",
      "hero": "/img/blog/08-virtual-assets-zh.png"
    }
  }
];
