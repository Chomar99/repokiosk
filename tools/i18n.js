// Interface strings for every language of RepoKiosk.
// en is served at the site root, the others under /fr/, /es/, /de/, /ar/.
// Repo presentations live in data/articles/<lang>/*.txt (English: data/articles/*.txt).

const LANGS = ['en', 'fr', 'es', 'de', 'ar'];

const CAT_I18N = {
  'ai-agents-skills': {
    fr: ['Agents IA & skills', 'agents IA & skills', 'Agents IA open source, assistants de code, skills Claude Code et Codex, plugins et frameworks d’agents à exécuter, étendre et auto-héberger.'],
    es: ['Agentes de IA y skills', 'agentes de IA y skills', 'Agentes de IA open source, asistentes de programación, skills de Claude Code y Codex, plugins y frameworks de agentes que puedes ejecutar, ampliar y alojar tú mismo.'],
    de: ['KI-Agenten & Skills', 'KI-Agenten & Skills', 'Open-Source-KI-Agenten, Coding-Assistenten, Skills für Claude Code und Codex, Plugins und Agenten-Frameworks zum Ausführen, Erweitern und Selbsthosten.'],
    ar: ['وكلاء الذكاء الاصطناعي والمهارات', 'وكلاء الذكاء الاصطناعي والمهارات', 'وكلاء ذكاء اصطناعي مفتوحو المصدر، ومساعدو برمجة، ومهارات Claude Code وCodex، وإضافات وأطر عمل للوكلاء يمكنك تشغيلها وتوسيعها واستضافتها بنفسك.'],
  },
  'mcp-servers': {
    fr: ['Serveurs MCP', 'serveurs MCP', 'Serveurs et passerelles MCP (Model Context Protocol) qui connectent des assistants IA comme Claude, ChatGPT et Cursor à vos outils, applications et données.'],
    es: ['Servidores MCP', 'servidores MCP', 'Servidores y pasarelas MCP (Model Context Protocol) que conectan asistentes de IA como Claude, ChatGPT y Cursor con tus herramientas, apps y datos.'],
    de: ['MCP-Server', 'MCP-Server', 'MCP-Server und -Gateways (Model Context Protocol), die KI-Assistenten wie Claude, ChatGPT und Cursor mit deinen Tools, Apps und Daten verbinden.'],
    ar: ['خوادم MCP', 'خوادم MCP', 'خوادم وبوابات MCP (بروتوكول سياق النموذج) تربط مساعدي الذكاء الاصطناعي مثل Claude وChatGPT وCursor بأدواتك وتطبيقاتك وبياناتك.'],
  },
  'security-osint': {
    fr: ['Sécurité & OSINT', 'outils de sécurité & OSINT', 'Outils open source de sécurité, d’OSINT, d’investigation numérique et de tests d’intrusion autorisés.'],
    es: ['Seguridad y OSINT', 'herramientas de seguridad y OSINT', 'Herramientas open source de seguridad, OSINT, análisis forense y pruebas de penetración autorizadas.'],
    de: ['Sicherheit & OSINT', 'Sicherheits- & OSINT-Tools', 'Open-Source-Tools für Sicherheit, OSINT, Forensik und autorisierte Penetrationstests.'],
    ar: ['الأمن وOSINT', 'أدوات الأمن وOSINT', 'أدوات مفتوحة المصدر للأمن السيبراني والاستخبارات مفتوحة المصدر والتحقيق الرقمي واختبارات الاختراق المصرّح بها.'],
  },
  'video-audio-3d': {
    fr: ['Vidéo, audio & 3D', 'outils vidéo, audio & 3D', 'Outils gratuits et open source pour le montage vidéo, l’enregistrement d’écran, la voix IA, la musique, la génération d’images, l’animation et la 3D.'],
    es: ['Vídeo, audio y 3D', 'herramientas de vídeo, audio y 3D', 'Herramientas gratuitas y open source para edición de vídeo, grabación de pantalla, voz con IA, música, generación de imágenes, animación y 3D.'],
    de: ['Video, Audio & 3D', 'Video-, Audio- & 3D-Tools', 'Kostenlose Open-Source-Tools für Videoschnitt, Bildschirmaufnahme, KI-Stimmen, Musik, Bildgenerierung, Animation und 3D.'],
    ar: ['فيديو وصوت وثلاثي الأبعاد', 'أدوات الفيديو والصوت والثلاثي الأبعاد', 'أدوات مجانية ومفتوحة المصدر لمونتاج الفيديو وتسجيل الشاشة والأصوات بالذكاء الاصطناعي والموسيقى وتوليد الصور والرسوم المتحركة والتصميم ثلاثي الأبعاد.'],
  },
  'llms-models': {
    fr: ['LLM & modèles', 'LLM & modèles d’IA', 'Grands modèles de langage open source, moteurs d’inférence locaux, OCR et outils de machine learning à faire tourner sur votre propre matériel.'],
    es: ['LLM y modelos', 'LLM y modelos de IA', 'Modelos de lenguaje open source, motores de inferencia locales, OCR y herramientas de machine learning para tu propio hardware.'],
    de: ['LLMs & Modelle', 'LLMs & KI-Modelle', 'Open-Source-Sprachmodelle, lokale Inferenz-Engines, OCR und Machine-Learning-Tools für deine eigene Hardware.'],
    ar: ['النماذج اللغوية', 'النماذج اللغوية ونماذج الذكاء الاصطناعي', 'نماذج لغوية كبيرة مفتوحة المصدر، ومحركات تشغيل محلية، وأدوات التعرف على النصوص والتعلم الآلي لتشغيلها على جهازك.'],
  },
  'windows-mac-apps': {
    fr: ['Applis Windows & Mac', 'applications Windows & Mac', 'Applications et utilitaires de bureau gratuits et open source pour Windows et macOS.'],
    es: ['Apps para Windows y Mac', 'apps para Windows y Mac', 'Aplicaciones y utilidades de escritorio gratuitas y open source para Windows y macOS.'],
    de: ['Windows- & Mac-Apps', 'Windows- & Mac-Apps', 'Kostenlose Open-Source-Desktop-Apps und -Tools für Windows und macOS.'],
    ar: ['تطبيقات ويندوز وماك', 'تطبيقات ويندوز وماك', 'تطبيقات وأدوات مكتبية مجانية ومفتوحة المصدر لنظامي ويندوز وماك.'],
  },
  'developer-tools': {
    fr: ['Outils développeur', 'outils pour développeurs', 'Outils de développement, frameworks, CLI, éditeurs et bibliothèques plébiscités par la communauté open source.'],
    es: ['Herramientas para desarrolladores', 'herramientas para desarrolladores', 'Herramientas de desarrollo, frameworks, CLI, editores y librerías favoritas de la comunidad open source.'],
    de: ['Entwickler-Tools', 'Entwickler-Tools', 'Entwickler-Tools, Frameworks, CLIs, Editoren und Bibliotheken, die die Open-Source-Community liebt.'],
    ar: ['أدوات المطورين', 'أدوات المطورين', 'أدوات تطوير وأطر عمل وأدوات سطر أوامر ومحررات ومكتبات يحبها مجتمع المصادر المفتوحة.'],
  },
  'self-hosted': {
    fr: ['Auto-hébergé', 'applications auto-hébergées', 'Alternatives auto-hébergées aux services cloud populaires : gardez vos données sur votre propre serveur.'],
    es: ['Autoalojado', 'apps autoalojadas', 'Alternativas autoalojadas a servicios en la nube populares: guarda tus datos en tu propio servidor.'],
    de: ['Selbst gehostet', 'selbst gehostete Apps', 'Selbst gehostete Alternativen zu beliebten Cloud-Diensten: Deine Daten bleiben auf deinem eigenen Server.'],
    ar: ['استضافة ذاتية', 'تطبيقات الاستضافة الذاتية', 'بدائل للخدمات السحابية الشهيرة تستضيفها بنفسك: بياناتك تبقى على خادمك الخاص.'],
  },
  productivity: {
    fr: ['Productivité', 'applications de productivité', 'Applications de productivité open source : notes, bases de connaissances, documents, PDF, e-mail, CRM et gestion des tâches.'],
    es: ['Productividad', 'apps de productividad', 'Apps de productividad open source: notas, bases de conocimiento, documentos, PDF, correo, CRM y gestión de tareas.'],
    de: ['Produktivität', 'Produktivitäts-Apps', 'Open-Source-Produktivitäts-Apps: Notizen, Wissensdatenbanken, Dokumente, PDFs, E-Mail, CRM und Aufgabenverwaltung.'],
    ar: ['الإنتاجية', 'تطبيقات الإنتاجية', 'تطبيقات إنتاجية مفتوحة المصدر: ملاحظات وقواعد معرفة ومستندات وملفات PDF وبريد إلكتروني وإدارة علاقات العملاء والمهام.'],
  },
  'finance-trading': {
    fr: ['Finance & trading', 'outils de finance & trading', 'Outils open source de finance, d’investissement et de trading, moteurs de backtest et plateformes de données de marché.'],
    es: ['Finanzas y trading', 'herramientas de finanzas y trading', 'Herramientas open source de finanzas, inversión y trading, motores de backtesting y plataformas de datos de mercado.'],
    de: ['Finanzen & Trading', 'Finanz- & Trading-Tools', 'Open-Source-Tools für Finanzen, Investieren und Trading, Backtesting-Engines und Marktdaten-Plattformen.'],
    ar: ['المال والتداول', 'أدوات المال والتداول', 'أدوات مفتوحة المصدر للمال والاستثمار والتداول، ومحركات اختبار الاستراتيجيات ومنصات بيانات السوق.'],
  },
  'games-emulation': {
    fr: ['Jeux & émulation', 'jeux & émulateurs', 'Moteurs de jeu, émulateurs, mods et outils de jeu open source.'],
    es: ['Juegos y emulación', 'juegos y emuladores', 'Motores de juego, emuladores, mods y herramientas de juego open source.'],
    de: ['Spiele & Emulation', 'Spiele & Emulatoren', 'Open-Source-Spiele-Engines, Emulatoren, Mods und Gaming-Tools.'],
    ar: ['الألعاب والمحاكيات', 'الألعاب والمحاكيات', 'محركات ألعاب ومحاكيات وتعديلات وأدوات ألعاب مفتوحة المصدر.'],
  },
  mobile: {
    fr: ['Mobile', 'applications mobiles', 'Applications et outils open source pour Android, iPhone et iPad.'],
    es: ['Móvil', 'apps móviles', 'Apps y herramientas open source para Android, iPhone y iPad.'],
    de: ['Mobil', 'mobile Apps', 'Open-Source-Apps und -Tools für Android, iPhone und iPad.'],
    ar: ['الهاتف', 'تطبيقات الهاتف', 'تطبيقات وأدوات مفتوحة المصدر لأندرويد وآيفون وآيباد.'],
  },
  'seo-web': {
    fr: ['SEO & web', 'outils SEO & web', 'Outils SEO open source, analytics web, bibliothèques d’interface et créateurs de sites.'],
    es: ['SEO y web', 'herramientas de SEO y web', 'Herramientas SEO open source, analítica web, librerías de interfaz y creadores de sitios web.'],
    de: ['SEO & Web', 'SEO- & Web-Tools', 'Open-Source-SEO-Tools, Web-Analytics, UI-Bibliotheken und Website-Builder.'],
    ar: ['السيو والويب', 'أدوات السيو والويب', 'أدوات تحسين محركات البحث مفتوحة المصدر، وتحليلات المواقع، ومكتبات الواجهات، ومنشئو المواقع.'],
  },
  other: {
    fr: ['Autres', 'outils', 'D’autres projets open source utiles qui ne rentrent pas dans une seule catégorie.'],
    es: ['Otros', 'herramientas', 'Más proyectos open source útiles que no encajan en una sola categoría.'],
    de: ['Sonstiges', 'Tools', 'Weitere nützliche Open-Source-Projekte, die in keine einzelne Kategorie passen.'],
    ar: ['أخرى', 'أدوات', 'مشاريع مفيدة أخرى مفتوحة المصدر لا تندرج تحت فئة واحدة.'],
  },
};

const T = {
  en: {
    name: 'English', locale: 'en-US', dir: 'ltr',
    tagline: 'The best open-source tools on GitHub, curated and explained',
    nav: { categories: 'Categories', about: 'About', submit: 'Submit a repo', home: 'Home', contact: 'Contact', privacy: 'Privacy policy', terms: 'Terms' },
    footer: 'Open-source tools directory · Project data from GitHub. Not affiliated with GitHub.',
    theme: 'Switch light / dark mode', language: 'Language',
    one: '{n} tool', many: '{n} tools', sort: 'Sort', sortStars: 'Most stars', sortName: 'Name (A–Z)', empty: 'No tools match your search.',
    searchHome: 'Search a tool, e.g. video, mcp, windows…', filter: n => `Filter ${n}…`, searchLabel: 'Search tools',
    homeDesc: n => `Discover ${n}+ hand-picked open-source GitHub projects: AI agents, Claude Code skills, MCP servers, self-hosted apps, video tools and Windows & Mac apps, each explained in plain words.`,
    homeH1: 'The best <span>open-source</span><br>tools on GitHub, in one place',
    homeP: 'AI agents, Claude Code skills, MCP servers, self-hosted apps, video tools… curated, explained in plain English and kept up to date.',
    statTools: 'tools', statStars: 'total stars', statCats: 'categories',
    catsTitle: 'All categories', catsDesc: l => `Browse open-source GitHub tools by category: ${l}.`, catsH1: 'Browse by category', catsP: n => `${n} categories of hand-picked open-source tools.`, top: 'Top',
    catTitle: (t, y) => `Best open-source ${t} on GitHub (${y})`, catH1: t => `Best open-source <span>${t}</span>`, catP: (i, n) => `${i} ${n} projects, ranked by GitHub stars.`,
    catDesc: (i, n, top) => `${i} ${n} projects ranked by GitHub stars: ${top} and more.`, itemList: t => `Open-source ${t}`,
    by: 'by', stars: 'GitHub stars', license: 'License', maintainer: 'Maintainer', categories: 'Categories',
    whatIs: n => `What is ${n}?`, features: 'Key features', whoFor: 'Who is it for?',
    ready: n => `Ready to try ${n}?`, readySub: 'Free and open source on GitHub.', viewGh: 'View on GitHub', site: 'Official website',
    authors: 'What the authors say', howGet: n => `How to get ${n}`,
    howGetText: (n, lic, gh, web) => `${n} is open source and free to use${lic ? ` under the ${lic} license` : ''}. Visit the ${gh} for installation instructions, releases and documentation${web ? `, or check the ${web}` : ''}.`,
    ghRepo: 'GitHub repository', webLink: 'official website', topics: 'Topics', similar: c => `Similar ${c} tools`,
    website: 'Website', details: 'Details', github: 'GitHub',
    repoDescTail: (o, s, l) => `Open-source project by ${o} on GitHub, ${s} stars${l ? ', ' + l + ' license' : ''}.`,
    suggest: { text: 'This page is available in English.', go: 'Read in English' },
    notFound: ['Page not found', 'This page does not exist.', 'Browse all tools'],
  },
  fr: {
    name: 'Français', locale: 'fr-FR', dir: 'ltr',
    tagline: 'Les meilleurs outils open source de GitHub, sélectionnés et expliqués',
    nav: { categories: 'Catégories', about: 'À propos', submit: 'Proposer un repo', home: 'Accueil', contact: 'Contact', privacy: 'Confidentialité', terms: 'Conditions' },
    footer: 'Annuaire d’outils open source · Données des projets issues de GitHub. Non affilié à GitHub.',
    theme: 'Basculer mode clair / sombre', language: 'Langue',
    one: '{n} outil', many: '{n} outils', sort: 'Trier', sortStars: 'Plus d’étoiles', sortName: 'Nom (A–Z)', empty: 'Aucun outil ne correspond à votre recherche.',
    searchHome: 'Chercher un outil : vidéo, mcp, windows…', filter: n => `Filtrer ${n}…`, searchLabel: 'Rechercher des outils',
    homeDesc: n => `Découvrez ${n}+ projets GitHub open source sélectionnés à la main : agents IA, skills Claude Code, serveurs MCP, applis auto-hébergées, outils vidéo et applis Windows & Mac, chacun expliqué simplement.`,
    homeH1: 'Les meilleurs outils <span>open source</span><br>de GitHub, au même endroit',
    homeP: 'Agents IA, skills Claude Code, serveurs MCP, applis auto-hébergées, outils vidéo… sélectionnés, expliqués simplement et tenus à jour.',
    statTools: 'outils', statStars: 'étoiles au total', statCats: 'catégories',
    catsTitle: 'Toutes les catégories', catsDesc: l => `Parcourez les outils open source de GitHub par catégorie : ${l}.`, catsH1: 'Parcourir par catégorie', catsP: n => `${n} catégories d’outils open source sélectionnés.`, top: 'Top',
    catTitle: (t, y) => `Meilleurs ${t} open source sur GitHub (${y})`, catH1: t => `Meilleurs <span>${t}</span> open source`, catP: (i, n) => `${i} ${n} projets, classés par étoiles GitHub.`,
    catDesc: (i, n, top) => `${i} ${n} projets classés par étoiles GitHub : ${top} et plus.`, itemList: t => `${t} open source`,
    by: 'par', stars: 'étoiles GitHub', license: 'Licence', maintainer: 'Mainteneur', categories: 'Catégories',
    whatIs: n => `Qu’est-ce que ${n} ?`, features: 'Fonctionnalités clés', whoFor: 'Pour qui ?',
    ready: n => `Prêt à essayer ${n} ?`, readySub: 'Gratuit et open source sur GitHub.', viewGh: 'Voir sur GitHub', site: 'Site officiel',
    authors: 'Ce qu’en disent les auteurs (en anglais)', howGet: n => `Comment obtenir ${n}`,
    howGetText: (n, lic, gh, web) => `${n} est open source et gratuit${lic ? ` sous licence ${lic}` : ''}. Consultez le ${gh} pour l’installation, les versions et la documentation${web ? `, ou visitez le ${web}` : ''}.`,
    ghRepo: 'dépôt GitHub', webLink: 'site officiel', topics: 'Sujets', similar: c => `Outils similaires : ${c}`,
    website: 'Site web', details: 'Détails', github: 'GitHub',
    repoDescTail: (o, s, l) => `Projet open source de ${o} sur GitHub, ${s} étoiles${l ? ', licence ' + l : ''}.`,
    suggest: { text: 'Cette page existe en français.', go: 'Lire en français' },
    notFound: ['Page introuvable', 'Cette page n’existe pas.', 'Voir tous les outils'],
  },
  es: {
    name: 'Español', locale: 'es-ES', dir: 'ltr',
    tagline: 'Las mejores herramientas open source de GitHub, seleccionadas y explicadas',
    nav: { categories: 'Categorías', about: 'Acerca de', submit: 'Proponer un repo', home: 'Inicio', contact: 'Contacto', privacy: 'Privacidad', terms: 'Términos' },
    footer: 'Directorio de herramientas open source · Datos de los proyectos de GitHub. No afiliado a GitHub.',
    theme: 'Cambiar modo claro / oscuro', language: 'Idioma',
    one: '{n} herramienta', many: '{n} herramientas', sort: 'Ordenar', sortStars: 'Más estrellas', sortName: 'Nombre (A–Z)', empty: 'Ninguna herramienta coincide con tu búsqueda.',
    searchHome: 'Busca una herramienta: vídeo, mcp, windows…', filter: n => `Filtrar ${n}…`, searchLabel: 'Buscar herramientas',
    homeDesc: n => `Descubre más de ${n} proyectos open source de GitHub seleccionados a mano: agentes de IA, skills de Claude Code, servidores MCP, apps autoalojadas, herramientas de vídeo y apps para Windows y Mac, cada uno explicado con palabras sencillas.`,
    homeH1: 'Las mejores herramientas <span>open source</span><br>de GitHub, en un solo lugar',
    homeP: 'Agentes de IA, skills de Claude Code, servidores MCP, apps autoalojadas, herramientas de vídeo… seleccionadas, explicadas con claridad y siempre actualizadas.',
    statTools: 'herramientas', statStars: 'estrellas en total', statCats: 'categorías',
    catsTitle: 'Todas las categorías', catsDesc: l => `Explora herramientas open source de GitHub por categoría: ${l}.`, catsH1: 'Explorar por categoría', catsP: n => `${n} categorías de herramientas open source seleccionadas.`, top: 'Top',
    catTitle: (t, y) => `Mejores ${t} open source en GitHub (${y})`, catH1: t => `Mejores <span>${t}</span> open source`, catP: (i, n) => `${i} ${n} proyectos, ordenados por estrellas de GitHub.`,
    catDesc: (i, n, top) => `${i} ${n} proyectos ordenados por estrellas de GitHub: ${top} y más.`, itemList: t => `${t} open source`,
    by: 'por', stars: 'estrellas en GitHub', license: 'Licencia', maintainer: 'Mantenedor', categories: 'Categorías',
    whatIs: n => `¿Qué es ${n}?`, features: 'Funciones principales', whoFor: '¿Para quién es?',
    ready: n => `¿Listo para probar ${n}?`, readySub: 'Gratis y open source en GitHub.', viewGh: 'Ver en GitHub', site: 'Sitio oficial',
    authors: 'Lo que dicen los autores (en inglés)', howGet: n => `Cómo obtener ${n}`,
    howGetText: (n, lic, gh, web) => `${n} es open source y de uso gratuito${lic ? ` bajo la licencia ${lic}` : ''}. Visita el ${gh} para ver las instrucciones de instalación, las versiones y la documentación${web ? `, o consulta el ${web}` : ''}.`,
    ghRepo: 'repositorio de GitHub', webLink: 'sitio oficial', topics: 'Temas', similar: c => `Herramientas similares: ${c}`,
    website: 'Sitio web', details: 'Detalles', github: 'GitHub',
    repoDescTail: (o, s, l) => `Proyecto open source de ${o} en GitHub, ${s} estrellas${l ? ', licencia ' + l : ''}.`,
    suggest: { text: 'Esta página está disponible en español.', go: 'Leer en español' },
    notFound: ['Página no encontrada', 'Esta página no existe.', 'Ver todas las herramientas'],
  },
  de: {
    name: 'Deutsch', locale: 'de-DE', dir: 'ltr',
    tagline: 'Die besten Open-Source-Tools auf GitHub, ausgewählt und erklärt',
    nav: { categories: 'Kategorien', about: 'Über uns', submit: 'Repo vorschlagen', home: 'Start', contact: 'Kontakt', privacy: 'Datenschutz', terms: 'Nutzungsbedingungen' },
    footer: 'Verzeichnis für Open-Source-Tools · Projektdaten von GitHub. Nicht mit GitHub verbunden.',
    theme: 'Hell- / Dunkelmodus wechseln', language: 'Sprache',
    one: '{n} Tool', many: '{n} Tools', sort: 'Sortieren', sortStars: 'Meiste Sterne', sortName: 'Name (A–Z)', empty: 'Keine Tools passen zu deiner Suche.',
    searchHome: 'Tool suchen, z. B. Video, MCP, Windows…', filter: n => `${n} filtern…`, searchLabel: 'Tools durchsuchen',
    homeDesc: n => `Entdecke über ${n} handverlesene Open-Source-Projekte auf GitHub: KI-Agenten, Claude-Code-Skills, MCP-Server, selbst gehostete Apps, Video-Tools sowie Windows- und Mac-Apps, jeweils einfach erklärt.`,
    homeH1: 'Die besten <span>Open-Source</span>-Tools<br>auf GitHub an einem Ort',
    homeP: 'KI-Agenten, Claude-Code-Skills, MCP-Server, selbst gehostete Apps, Video-Tools… ausgewählt, verständlich erklärt und aktuell gehalten.',
    statTools: 'Tools', statStars: 'Sterne insgesamt', statCats: 'Kategorien',
    catsTitle: 'Alle Kategorien', catsDesc: l => `Open-Source-Tools auf GitHub nach Kategorie: ${l}.`, catsH1: 'Nach Kategorie stöbern', catsP: n => `${n} Kategorien mit handverlesenen Open-Source-Tools.`, top: 'Top',
    catTitle: (t, y) => `Die besten Open-Source-${t} auf GitHub (${y})`, catH1: t => `Die besten Open-Source-<span>${t}</span>`, catP: (i, n) => `${i} ${n} Projekte, sortiert nach GitHub-Sternen.`,
    catDesc: (i, n, top) => `${i} ${n} Projekte nach GitHub-Sternen: ${top} und mehr.`, itemList: t => `Open-Source-${t}`,
    by: 'von', stars: 'GitHub-Sterne', license: 'Lizenz', maintainer: 'Maintainer', categories: 'Kategorien',
    whatIs: n => `Was ist ${n}?`, features: 'Wichtigste Funktionen', whoFor: 'Für wen ist es?',
    ready: n => `Bereit, ${n} auszuprobieren?`, readySub: 'Kostenlos und Open Source auf GitHub.', viewGh: 'Auf GitHub ansehen', site: 'Offizielle Website',
    authors: 'Was die Autoren sagen (auf Englisch)', howGet: n => `So bekommst du ${n}`,
    howGetText: (n, lic, gh, web) => `${n} ist Open Source und kostenlos nutzbar${lic ? ` unter der Lizenz ${lic}` : ''}. Im ${gh} findest du Installationsanleitung, Releases und Dokumentation${web ? `; oder besuche die ${web}` : ''}.`,
    ghRepo: 'GitHub-Repository', webLink: 'offizielle Website', topics: 'Themen', similar: c => `Ähnliche Tools: ${c}`,
    website: 'Website', details: 'Details', github: 'GitHub',
    repoDescTail: (o, s, l) => `Open-Source-Projekt von ${o} auf GitHub, ${s} Sterne${l ? ', Lizenz ' + l : ''}.`,
    suggest: { text: 'Diese Seite gibt es auch auf Deutsch.', go: 'Auf Deutsch lesen' },
    notFound: ['Seite nicht gefunden', 'Diese Seite existiert nicht.', 'Alle Tools ansehen'],
  },
  ar: {
    name: 'العربية', locale: 'en-US', dir: 'rtl',
    tagline: 'أفضل الأدوات مفتوحة المصدر على GitHub، مختارة ومشروحة',
    nav: { categories: 'الفئات', about: 'من نحن', submit: 'اقترح مستودعًا', home: 'الرئيسية', contact: 'اتصل بنا', privacy: 'سياسة الخصوصية', terms: 'شروط الاستخدام' },
    footer: 'دليل الأدوات مفتوحة المصدر · بيانات المشاريع من GitHub. لا علاقة لنا بشركة GitHub.',
    theme: 'التبديل بين الوضع الفاتح والداكن', language: 'اللغة',
    one: 'أداة واحدة', many: '{n} أداة', sort: 'ترتيب', sortStars: 'الأكثر نجومًا', sortName: 'الاسم (A–Z)', empty: 'لا توجد أدوات تطابق بحثك.',
    searchHome: 'ابحث عن أداة: فيديو، mcp، windows…', filter: n => `تصفية ${n}…`, searchLabel: 'البحث عن أدوات',
    homeDesc: n => `اكتشف أكثر من ${n} مشروعًا مفتوح المصدر على GitHub مختارة بعناية: وكلاء ذكاء اصطناعي، مهارات Claude Code، خوادم MCP، تطبيقات استضافة ذاتية، أدوات فيديو وتطبيقات ويندوز وماك، كل منها مشروح بكلمات بسيطة.`,
    homeH1: 'أفضل الأدوات <span>مفتوحة المصدر</span><br>على GitHub في مكان واحد',
    homeP: 'وكلاء ذكاء اصطناعي، مهارات Claude Code، خوادم MCP، تطبيقات استضافة ذاتية، أدوات فيديو… مختارة بعناية، مشروحة ببساطة ومحدّثة باستمرار.',
    statTools: 'أداة', statStars: 'نجمة إجمالًا', statCats: 'فئة',
    catsTitle: 'كل الفئات', catsDesc: l => `تصفح أدوات GitHub مفتوحة المصدر حسب الفئة: ${l}.`, catsH1: 'تصفح حسب الفئة', catsP: n => `${n} فئة من الأدوات مفتوحة المصدر المختارة.`, top: 'الأبرز',
    catTitle: (t, y) => `أفضل ${t} مفتوحة المصدر على GitHub (${y})`, catH1: t => `أفضل <span>${t}</span> مفتوحة المصدر`, catP: (i, n) => `${i} ${n} مشروعًا مرتبة حسب نجوم GitHub.`,
    catDesc: (i, n, top) => `${i} ${n} مشروعًا مرتبة حسب نجوم GitHub: ${top} وغيرها.`, itemList: t => `${t} مفتوحة المصدر`,
    by: 'من', stars: 'نجمة على GitHub', license: 'الرخصة', maintainer: 'المطوّر', categories: 'الفئات',
    whatIs: n => `ما هو ${n}؟`, features: 'أهم المميزات', whoFor: 'لمن هذه الأداة؟',
    ready: n => `جاهز لتجربة ${n}؟`, readySub: 'مجاني ومفتوح المصدر على GitHub.', viewGh: 'عرض على GitHub', site: 'الموقع الرسمي',
    authors: 'ما يقوله المطورون (بالإنجليزية)', howGet: n => `كيف تحصل على ${n}`,
    howGetText: (n, lic, gh, web) => `${n} مفتوح المصدر ومجاني الاستخدام${lic ? ` بموجب رخصة ${lic}` : ''}. زر ${gh} للاطلاع على تعليمات التثبيت والإصدارات والتوثيق${web ? `، أو تفقد ${web}` : ''}.`,
    ghRepo: 'مستودع GitHub', webLink: 'الموقع الرسمي', topics: 'المواضيع', similar: c => `أدوات مشابهة: ${c}`,
    website: 'الموقع', details: 'التفاصيل', github: 'GitHub',
    repoDescTail: (o, s, l) => `مشروع مفتوح المصدر من ${o} على GitHub، ${s} نجمة${l ? '، رخصة ' + l : ''}.`,
    suggest: { text: 'هذه الصفحة متوفرة باللغة العربية.', go: 'اقرأ بالعربية' },
    notFound: ['الصفحة غير موجودة', 'هذه الصفحة غير موجودة.', 'تصفح كل الأدوات'],
  },
};

// Static pages (about, contact, privacy, terms). a = { NAME, SITE, email, today, link(path) }
const PAGES = {
  en: {
    about: a => ['About', `What ${a.NAME} is and how projects are selected.`, `<h1>About ${a.NAME}</h1>
<p>${a.NAME} is a curated directory of useful open-source projects hosted on GitHub. Every tool listed here comes with a short presentation so you can quickly decide whether it is worth a closer look.</p>
<h2>How projects are selected</h2>
<p>We follow trending open-source projects every day and add the ones that solve a real problem: AI agents and skills, MCP servers, self-hosted alternatives to paid apps, video and audio tools, developer utilities and desktop apps for Windows and Mac. Star counts and licenses come from GitHub and are refreshed regularly.</p>
<h2>Independence</h2>
<p>${a.NAME} is an independent project. It is not affiliated with GitHub or with the authors of the listed projects. All trademarks belong to their owners.</p>
<p>Want your project listed? <a href="${a.link('/contact/')}">Get in touch</a>.</p>`],
    contact: a => ['Contact', `Contact ${a.NAME} or suggest an open-source project.`, `<h1>Contact</h1>
<p>Suggest an open-source project, report a broken link or ask for a correction:</p>
<p><a href="mailto:${a.email}">${a.email}</a></p>
<p>When suggesting a project, please include the GitHub URL and one sentence describing what it does.</p>`],
    privacy: a => ['Privacy policy', `Privacy policy of ${a.NAME}.`, `<h1>Privacy policy</h1>
<p>Last updated: ${a.today}</p>
<p>This privacy policy explains how ${a.NAME} ("we", "us") handles information when you visit ${a.SITE}.</p>
<h2>Information we collect</h2>
<p>We do not ask you to create an account and we do not collect personal information directly. Like most websites, our hosting provider may log technical data such as IP address, browser type and pages visited for security and performance. Your theme and language choices are stored only in your browser (local storage).</p>
<h2>Cookies and advertising</h2>
<p>We use Google AdSense to show advertisements. Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this website or other websites. Google's use of advertising cookies enables it and its partners to serve ads to you based on your visit to this site and/or other sites on the Internet.</p>
<p>You may opt out of personalized advertising by visiting <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener">Google Ads Settings</a>. You can also opt out of some third-party vendors' use of cookies for personalized advertising at <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener">www.aboutads.info</a>. Learn more about <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener">how Google uses information from sites that use its services</a>.</p>
<p>Visitors in the European Economic Area, the United Kingdom and Switzerland are asked for consent through a certified consent management platform before personalized ads are shown.</p>
<h2>External links</h2>
<p>This site links to GitHub and to project websites. We are not responsible for the content or privacy practices of those sites.</p>
<h2>Images</h2>
<p>Project avatars are loaded from GitHub.</p>
<h2>Contact</h2>
<p>Questions about this policy: <a href="mailto:${a.email}">${a.email}</a></p>`],
    terms: a => ['Terms of use', `Terms of use of ${a.NAME}.`, `<h1>Terms of use</h1>
<p>Last updated: ${a.today}</p>
<p>${a.NAME} provides a list of third-party open-source projects for information only. Projects are owned and maintained by their respective authors and are provided under their own licenses. We do not guarantee that any project is safe, maintained or fit for a particular purpose: review the code and license before use.</p>
<p>Content on this site (descriptions, layout) may not be copied in bulk without permission. Project names and logos belong to their owners.</p>
<p>Contact: <a href="mailto:${a.email}">${a.email}</a></p>`],
  },
  fr: {
    about: a => ['À propos', `Ce qu’est ${a.NAME} et comment les projets sont sélectionnés.`, `<h1>À propos de ${a.NAME}</h1>
<p>${a.NAME} est un annuaire de projets open source utiles hébergés sur GitHub. Chaque outil est accompagné d’une courte présentation pour vous aider à décider rapidement s’il mérite un coup d’œil.</p>
<h2>Comment les projets sont sélectionnés</h2>
<p>Nous suivons chaque jour les projets open source en vogue et ajoutons ceux qui résolvent un vrai problème : agents IA et skills, serveurs MCP, alternatives auto-hébergées aux applis payantes, outils vidéo et audio, utilitaires pour développeurs et applications de bureau pour Windows et Mac. Les étoiles et les licences proviennent de GitHub et sont mises à jour régulièrement.</p>
<h2>Indépendance</h2>
<p>${a.NAME} est un projet indépendant, sans lien avec GitHub ni avec les auteurs des projets présentés. Toutes les marques appartiennent à leurs propriétaires.</p>
<p>Vous voulez voir votre projet ici ? <a href="${a.link('/contact/')}">Contactez-nous</a>.</p>`],
    contact: a => ['Contact', `Contacter ${a.NAME} ou proposer un projet open source.`, `<h1>Contact</h1>
<p>Proposez un projet open source, signalez un lien cassé ou demandez une correction :</p>
<p><a href="mailto:${a.email}">${a.email}</a></p>
<p>Pour proposer un projet, indiquez son URL GitHub et une phrase qui décrit ce qu’il fait.</p>`],
    privacy: a => ['Politique de confidentialité', `Politique de confidentialité de ${a.NAME}.`, `<h1>Politique de confidentialité</h1>
<p>Dernière mise à jour : ${a.today}</p>
<p>Cette politique explique comment ${a.NAME} (« nous ») traite les informations lorsque vous visitez ${a.SITE}.</p>
<h2>Informations collectées</h2>
<p>Nous ne vous demandons pas de créer de compte et ne collectons pas directement de données personnelles. Comme la plupart des sites, notre hébergeur peut enregistrer des données techniques (adresse IP, type de navigateur, pages visitées) pour la sécurité et les performances. Vos choix de thème et de langue sont enregistrés uniquement dans votre navigateur (stockage local).</p>
<h2>Cookies et publicité</h2>
<p>Nous utilisons Google AdSense pour afficher des publicités. Des fournisseurs tiers, dont Google, utilisent des cookies pour diffuser des annonces en fonction de vos visites précédentes sur ce site ou sur d’autres sites. Les cookies publicitaires de Google lui permettent, ainsi qu’à ses partenaires, de vous proposer des annonces en fonction de vos visites sur ce site et/ou d’autres sites Internet.</p>
<p>Vous pouvez désactiver la publicité personnalisée dans les <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener">paramètres des annonces Google</a>, ou refuser les cookies de certains fournisseurs tiers sur <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener">www.aboutads.info</a>. En savoir plus sur <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener">l’utilisation des informations par Google</a>.</p>
<p>Les visiteurs de l’Espace économique européen, du Royaume-Uni et de la Suisse sont invités à donner leur consentement via une plateforme de gestion du consentement certifiée avant l’affichage d’annonces personnalisées.</p>
<h2>Liens externes</h2>
<p>Ce site renvoie vers GitHub et vers les sites des projets. Nous ne sommes pas responsables de leur contenu ni de leurs pratiques en matière de confidentialité.</p>
<h2>Images</h2>
<p>Les avatars des projets sont chargés depuis GitHub.</p>
<h2>Contact</h2>
<p>Questions sur cette politique : <a href="mailto:${a.email}">${a.email}</a></p>`],
    terms: a => ['Conditions d’utilisation', `Conditions d’utilisation de ${a.NAME}.`, `<h1>Conditions d’utilisation</h1>
<p>Dernière mise à jour : ${a.today}</p>
<p>${a.NAME} présente des projets open source tiers à titre informatif uniquement. Les projets appartiennent à leurs auteurs et sont distribués sous leurs propres licences. Nous ne garantissons pas qu’un projet soit sûr, maintenu ou adapté à un usage particulier : vérifiez le code et la licence avant de l’utiliser.</p>
<p>Le contenu de ce site (descriptions, mise en page) ne peut pas être copié en masse sans autorisation. Les noms et logos des projets appartiennent à leurs propriétaires.</p>
<p>Contact : <a href="mailto:${a.email}">${a.email}</a></p>`],
  },
  es: {
    about: a => ['Acerca de', `Qué es ${a.NAME} y cómo se seleccionan los proyectos.`, `<h1>Acerca de ${a.NAME}</h1>
<p>${a.NAME} es un directorio de proyectos open source útiles alojados en GitHub. Cada herramienta incluye una breve presentación para que decidas rápidamente si vale la pena echarle un vistazo.</p>
<h2>Cómo seleccionamos los proyectos</h2>
<p>Seguimos a diario los proyectos open source del momento y añadimos los que resuelven un problema real: agentes de IA y skills, servidores MCP, alternativas autoalojadas a apps de pago, herramientas de vídeo y audio, utilidades para desarrolladores y apps de escritorio para Windows y Mac. Las estrellas y licencias provienen de GitHub y se actualizan con regularidad.</p>
<h2>Independencia</h2>
<p>${a.NAME} es un proyecto independiente, sin relación con GitHub ni con los autores de los proyectos. Todas las marcas pertenecen a sus propietarios.</p>
<p>¿Quieres que aparezca tu proyecto? <a href="${a.link('/contact/')}">Escríbenos</a>.</p>`],
    contact: a => ['Contacto', `Contacta con ${a.NAME} o propón un proyecto open source.`, `<h1>Contacto</h1>
<p>Propón un proyecto open source, informa de un enlace roto o pide una corrección:</p>
<p><a href="mailto:${a.email}">${a.email}</a></p>
<p>Si propones un proyecto, incluye su URL de GitHub y una frase que explique qué hace.</p>`],
    privacy: a => ['Política de privacidad', `Política de privacidad de ${a.NAME}.`, `<h1>Política de privacidad</h1>
<p>Última actualización: ${a.today}</p>
<p>Esta política explica cómo ${a.NAME} («nosotros») trata la información cuando visitas ${a.SITE}.</p>
<h2>Información que recopilamos</h2>
<p>No te pedimos crear una cuenta ni recopilamos datos personales directamente. Como la mayoría de los sitios, nuestro proveedor de alojamiento puede registrar datos técnicos (dirección IP, tipo de navegador, páginas visitadas) por motivos de seguridad y rendimiento. Tus preferencias de tema e idioma se guardan solo en tu navegador (almacenamiento local).</p>
<h2>Cookies y publicidad</h2>
<p>Usamos Google AdSense para mostrar anuncios. Proveedores externos, incluido Google, utilizan cookies para mostrar anuncios basados en tus visitas anteriores a este u otros sitios web. Las cookies publicitarias permiten a Google y a sus socios mostrarte anuncios según tus visitas a este sitio y/o a otros sitios de Internet.</p>
<p>Puedes desactivar la publicidad personalizada en la <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener">configuración de anuncios de Google</a> o rechazar las cookies de algunos proveedores en <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener">www.aboutads.info</a>. Más información sobre <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener">cómo usa Google la información</a>.</p>
<p>A los visitantes del Espacio Económico Europeo, el Reino Unido y Suiza se les pide su consentimiento mediante una plataforma certificada antes de mostrar anuncios personalizados.</p>
<h2>Enlaces externos</h2>
<p>Este sitio enlaza a GitHub y a los sitios de los proyectos. No somos responsables de su contenido ni de sus prácticas de privacidad.</p>
<h2>Imágenes</h2>
<p>Los avatares de los proyectos se cargan desde GitHub.</p>
<h2>Contacto</h2>
<p>Preguntas sobre esta política: <a href="mailto:${a.email}">${a.email}</a></p>`],
    terms: a => ['Términos de uso', `Términos de uso de ${a.NAME}.`, `<h1>Términos de uso</h1>
<p>Última actualización: ${a.today}</p>
<p>${a.NAME} ofrece una lista de proyectos open source de terceros solo con fines informativos. Los proyectos pertenecen a sus autores y se distribuyen bajo sus propias licencias. No garantizamos que ningún proyecto sea seguro, esté mantenido o sirva para un fin concreto: revisa el código y la licencia antes de usarlo.</p>
<p>El contenido de este sitio (descripciones, diseño) no puede copiarse de forma masiva sin permiso. Los nombres y logotipos de los proyectos pertenecen a sus propietarios.</p>
<p>Contacto: <a href="mailto:${a.email}">${a.email}</a></p>`],
  },
  de: {
    about: a => ['Über uns', `Was ${a.NAME} ist und wie Projekte ausgewählt werden.`, `<h1>Über ${a.NAME}</h1>
<p>${a.NAME} ist ein kuratiertes Verzeichnis nützlicher Open-Source-Projekte auf GitHub. Zu jedem Tool gibt es eine kurze Vorstellung, damit du schnell entscheiden kannst, ob es einen genaueren Blick wert ist.</p>
<h2>Wie Projekte ausgewählt werden</h2>
<p>Wir verfolgen täglich angesagte Open-Source-Projekte und nehmen diejenigen auf, die ein echtes Problem lösen: KI-Agenten und Skills, MCP-Server, selbst gehostete Alternativen zu kostenpflichtigen Apps, Video- und Audio-Tools, Entwickler-Werkzeuge und Desktop-Apps für Windows und Mac. Sterne und Lizenzen stammen von GitHub und werden regelmäßig aktualisiert.</p>
<h2>Unabhängigkeit</h2>
<p>${a.NAME} ist ein unabhängiges Projekt und steht in keiner Verbindung zu GitHub oder den Autoren der Projekte. Alle Marken gehören ihren Inhabern.</p>
<p>Soll dein Projekt hier erscheinen? <a href="${a.link('/contact/')}">Schreib uns</a>.</p>`],
    contact: a => ['Kontakt', `${a.NAME} kontaktieren oder ein Open-Source-Projekt vorschlagen.`, `<h1>Kontakt</h1>
<p>Schlage ein Open-Source-Projekt vor, melde einen defekten Link oder bitte um eine Korrektur:</p>
<p><a href="mailto:${a.email}">${a.email}</a></p>
<p>Bitte gib bei Vorschlägen die GitHub-URL und einen Satz zur Funktion des Projekts an.</p>`],
    privacy: a => ['Datenschutzerklärung', `Datenschutzerklärung von ${a.NAME}.`, `<h1>Datenschutzerklärung</h1>
<p>Zuletzt aktualisiert: ${a.today}</p>
<p>Diese Datenschutzerklärung erläutert, wie ${a.NAME} („wir“) mit Informationen umgeht, wenn du ${a.SITE} besuchst.</p>
<h2>Welche Daten wir erheben</h2>
<p>Du musst kein Konto anlegen, und wir erheben keine personenbezogenen Daten direkt. Wie bei den meisten Websites kann unser Hosting-Anbieter technische Daten wie IP-Adresse, Browsertyp und besuchte Seiten aus Sicherheits- und Leistungsgründen protokollieren. Deine Auswahl von Design und Sprache wird nur in deinem Browser gespeichert (Local Storage).</p>
<h2>Cookies und Werbung</h2>
<p>Wir verwenden Google AdSense, um Werbung anzuzeigen. Drittanbieter, einschließlich Google, verwenden Cookies, um Anzeigen auf Grundlage deiner früheren Besuche auf dieser oder anderen Websites zu schalten. Mit Werbe-Cookies können Google und seine Partner dir Anzeigen auf Basis deiner Besuche auf dieser und/oder anderen Websites zeigen.</p>
<p>Du kannst personalisierte Werbung in den <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener">Google-Anzeigeneinstellungen</a> deaktivieren oder Cookies einiger Drittanbieter unter <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener">www.aboutads.info</a> ablehnen. Mehr dazu, <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener">wie Google Informationen nutzt</a>.</p>
<p>Besucher aus dem Europäischen Wirtschaftsraum, dem Vereinigten Königreich und der Schweiz werden über eine zertifizierte Consent-Management-Plattform um Einwilligung gebeten, bevor personalisierte Anzeigen erscheinen.</p>
<h2>Externe Links</h2>
<p>Diese Website verlinkt auf GitHub und auf Projekt-Websites. Für deren Inhalte und Datenschutzpraktiken sind wir nicht verantwortlich.</p>
<h2>Bilder</h2>
<p>Projekt-Avatare werden von GitHub geladen.</p>
<h2>Kontakt</h2>
<p>Fragen zu dieser Erklärung: <a href="mailto:${a.email}">${a.email}</a></p>`],
    terms: a => ['Nutzungsbedingungen', `Nutzungsbedingungen von ${a.NAME}.`, `<h1>Nutzungsbedingungen</h1>
<p>Zuletzt aktualisiert: ${a.today}</p>
<p>${a.NAME} stellt eine Liste von Open-Source-Projekten Dritter ausschließlich zu Informationszwecken bereit. Die Projekte gehören ihren Autoren und stehen unter eigenen Lizenzen. Wir garantieren nicht, dass ein Projekt sicher, gepflegt oder für einen bestimmten Zweck geeignet ist: Prüfe Code und Lizenz vor der Nutzung.</p>
<p>Inhalte dieser Website (Beschreibungen, Layout) dürfen ohne Erlaubnis nicht massenhaft kopiert werden. Projektnamen und Logos gehören ihren Inhabern.</p>
<p>Kontakt: <a href="mailto:${a.email}">${a.email}</a></p>`],
  },
  ar: {
    about: a => ['من نحن', `ما هو ${a.NAME} وكيف نختار المشاريع.`, `<h1>عن ${a.NAME}</h1>
<p>${a.NAME} دليل مختار لمشاريع مفيدة مفتوحة المصدر مستضافة على GitHub. ترافق كل أداة نبذة قصيرة تساعدك على أن تقرر بسرعة إن كانت تستحق نظرة أعمق.</p>
<h2>كيف نختار المشاريع</h2>
<p>نتابع يوميًا المشاريع مفتوحة المصدر الرائجة ونضيف التي تحل مشكلة حقيقية: وكلاء الذكاء الاصطناعي والمهارات، خوادم MCP، بدائل الاستضافة الذاتية للتطبيقات المدفوعة، أدوات الفيديو والصوت، أدوات المطورين وتطبيقات سطح المكتب لويندوز وماك. أعداد النجوم والرخص مأخوذة من GitHub ويتم تحديثها بانتظام.</p>
<h2>الاستقلالية</h2>
<p>${a.NAME} مشروع مستقل لا علاقة له بشركة GitHub ولا بمؤلفي المشاريع المعروضة. جميع العلامات التجارية مملوكة لأصحابها.</p>
<p>تريد إدراج مشروعك؟ <a href="${a.link('/contact/')}">تواصل معنا</a>.</p>`],
    contact: a => ['اتصل بنا', `تواصل مع ${a.NAME} أو اقترح مشروعًا مفتوح المصدر.`, `<h1>اتصل بنا</h1>
<p>اقترح مشروعًا مفتوح المصدر، أو أبلغ عن رابط معطّل، أو اطلب تصحيحًا:</p>
<p><a href="mailto:${a.email}" dir="ltr">${a.email}</a></p>
<p>عند اقتراح مشروع، أرفق رابطه على GitHub وجملة واحدة تشرح ما يفعله.</p>`],
    privacy: a => ['سياسة الخصوصية', `سياسة الخصوصية لموقع ${a.NAME}.`, `<h1>سياسة الخصوصية</h1>
<p>آخر تحديث: ${a.today}</p>
<p>توضح هذه السياسة كيف يتعامل ${a.NAME} («نحن») مع المعلومات عند زيارتك ${a.SITE}.</p>
<h2>المعلومات التي نجمعها</h2>
<p>لا نطلب منك إنشاء حساب ولا نجمع بيانات شخصية بشكل مباشر. مثل معظم المواقع، قد يسجل مزوّد الاستضافة بيانات تقنية مثل عنوان IP ونوع المتصفح والصفحات التي زرتها لأغراض الأمان والأداء. يتم حفظ اختيارك للمظهر واللغة في متصفحك فقط (التخزين المحلي).</p>
<h2>ملفات تعريف الارتباط والإعلانات</h2>
<p>نستخدم Google AdSense لعرض الإعلانات. يستخدم موردون خارجيون، منهم Google، ملفات تعريف الارتباط لعرض إعلانات بناءً على زياراتك السابقة لهذا الموقع أو لمواقع أخرى. تتيح ملفات تعريف الارتباط الإعلانية لـ Google وشركائها عرض إعلانات لك بناءً على زيارتك لهذا الموقع و/أو مواقع أخرى على الإنترنت.</p>
<p>يمكنك إيقاف الإعلانات المخصصة من <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener">إعدادات إعلانات Google</a>، أو رفض ملفات تعريف الارتباط لبعض الموردين عبر <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener">www.aboutads.info</a>. اعرف المزيد عن <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener">كيفية استخدام Google للمعلومات</a>.</p>
<p>يُطلب من زوار المنطقة الاقتصادية الأوروبية والمملكة المتحدة وسويسرا الموافقة عبر منصة معتمدة لإدارة الموافقة قبل عرض الإعلانات المخصصة.</p>
<h2>الروابط الخارجية</h2>
<p>يحتوي هذا الموقع على روابط إلى GitHub ومواقع المشاريع. لسنا مسؤولين عن محتوى تلك المواقع أو ممارساتها المتعلقة بالخصوصية.</p>
<h2>الصور</h2>
<p>يتم تحميل صور المشاريع الرمزية من GitHub.</p>
<h2>التواصل</h2>
<p>لأي سؤال حول هذه السياسة: <a href="mailto:${a.email}" dir="ltr">${a.email}</a></p>`],
    terms: a => ['شروط الاستخدام', `شروط استخدام ${a.NAME}.`, `<h1>شروط الاستخدام</h1>
<p>آخر تحديث: ${a.today}</p>
<p>يقدّم ${a.NAME} قائمة بمشاريع مفتوحة المصدر تابعة لأطراف أخرى لأغراض إعلامية فقط. المشاريع مملوكة لمؤلفيها وتخضع لرخصها الخاصة. لا نضمن أن أي مشروع آمن أو محدّث أو مناسب لغرض معين: راجع الشيفرة والرخصة قبل الاستخدام.</p>
<p>لا يجوز نسخ محتوى هذا الموقع (الأوصاف والتصميم) بشكل جماعي دون إذن. أسماء المشاريع وشعاراتها مملوكة لأصحابها.</p>
<p>للتواصل: <a href="mailto:${a.email}" dir="ltr">${a.email}</a></p>`],
  },
};

module.exports = { LANGS, T, CAT_I18N, PAGES };
