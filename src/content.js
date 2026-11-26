// ─────────────────────────────────────────────────────────────
//  Gelati am Dom – alle Texte, Bilder & Daten an einem Ort.
//  Texte bearbeiten: einfach den Wert in "de" bzw. "en" ändern.
// ─────────────────────────────────────────────────────────────

// Unsplash-Platzhalter (Symbolfotos), lokal gespeichert in /public/images/stock:
// keine Anfrage an Unsplash beim Besuch. Neue Bilder → `node scripts/stock-images.mjs`.
// `crop` = optionaler Bildausschnitt (Fokuspunkt), wird beim Herunterladen angewendet.
export const stockName = (id, w, h) => `${id}-${w}x${h}.jpg`
export const unsplash = (id, w, h) => `/images/stock/${stockName(id, w, h)}`

// Bildquelle: eigene Fotos aus /public ({ src }) oder Unsplash ({ id })
export const imageSrc = (img, w, h) => (img.src ? img.src : unsplash(img.id, w, h, img.crop))

export const site = {
  name: 'Gelati am Dom',
  street: 'Schulerstraße 1–3',
  city: '1010 Wien',
  instagram: 'https://www.instagram.com/gelatiamdom/',
  // Öffnungszeiten als Stunden (Wiener Zeit), für „Jetzt geöffnet“ bei „Besuch uns“; täglich gleich
  open: { from: 10, to: 22 },
  // Gelato wird im Salon selbst gemacht (vom Kunden bestätigt, Okt. 2026); die Patisserie NICHT.
  // „Hausgemacht“ daher nur beim Gelato verwenden (sonst irreführende Werbung, UWG).
  madeInHouse: true,
  // ® am Logo nur, wenn „Gelati am Dom“ als Marke eingetragen ist (Registernummer beim Kunden erfragen)
  registeredMark: false,
  // Teilweise Unsplash-Bilder im Einsatz → Hinweis „Teilweise Symbolfotos“ in der Fußzeile
  stockPhotos: true,
  // Google Maps nur als Link (öffnet erst auf Klick, keine eingebettete Karte ohne Einwilligung)
  mapsLink: (lang) => `https://www.google.com/maps/dir/?api=1&destination=Schulerstra%C3%9Fe+1-3%2C+1010+Wien&hl=${lang}`,
  // am Computer füllt das Video drei Fünftel des Bildschirms: dort die schärfere 1080p-Fassung, am Handy die leichte
  video: { webm: '/hero.webm', mp4: '/hero.mp4', webmHD: '/hero-1080.webm', mp4HD: '/hero-1080.mp4', poster: '/hero-poster.jpg', blur: '/hero-blur.jpg' },
  // Eingang laut OpenStreetMap (Mittelpunkt der Karte)
  coords: { lat: 48.2085676, lng: 16.3746127 },
  // Route von einem Startpunkt (Name oder "lat,lng") zum Salon, zu Fuß oder mit den Öffis
  routeLink: (origin, lang, mode = 'walking') =>
    `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(origin)}&destination=Schulerstra%C3%9Fe+1-3%2C+1010+Wien&travelmode=${mode}&hl=${lang}`,
}

// ─────────────────────────────────────────────────────────────
//  Impressum (§ 5 ECG, § 25 MedienG) und Datenschutz.
//  ⚠ Vor dem Livegang vom Kunden ausfüllen lassen. Leere Pflichtangaben erscheinen
//  auf der Seite als „Angabe folgt“ und in der Konsole als Warnung.
// ─────────────────────────────────────────────────────────────
export const legal = {
  owner: 'Gelati Am Dom GmbH', // Firma laut Firmenbuch
  legalForm: 'GmbH',
  address: 'Wlassakstraße 75, 1130 Wien', // Sitz der Gesellschaft (der Salon steht unter site.street)
  manager: 'Arijeta Ahmeti', // Inhaberin und Geschäftsführerin
  email: 'office@gelatiamdom.at',
  phone: '+43 664 1747393',
  vat: 'ATU83468846',
  register: 'FN 674694y, Handelsgericht Wien',
  business: 'Gastgewerbe (Eissalon und Café)',
  chamber: 'Wirtschaftskammer Wien, Fachgruppe Gastronomie',
  authority: 'Magistratisches Bezirksamt für den 1. und 8. Bezirk',
  updated: 'Oktober 2026',
}

// Startpunkte für „Der Weg zu uns“ (Texte je Sprache unter content.*.route.from)
export const routeOrigins = [
  { key: 'dom', origin: 'Stephansdom, Stephansplatz, 1010 Wien' },
  { key: 'u', origin: 'U-Bahn Station Stephansplatz, 1010 Wien' },
  { key: 'graben', origin: 'Graben, 1010 Wien' },
  { key: 'stubentor', origin: 'U-Bahn Station Stubentor, 1010 Wien' },
]

// Alle Sorten aus der Vitrine (Speisekarte und Schilder), Name & Text je Sprache; Fotos im einheitlichen Stil in /images/sorten
export const flavors = [
  {
    key: 'pistazie',
    image: { local: 'pistazie' },
    de: { name: 'Pistazie', note: 'Nussig & cremig', text: 'Cremiges Pistazieneis, nussig, mild und unverwechselbar.' },
    en: { name: 'Pistachio', note: 'Nutty & creamy', text: 'Creamy pistachio gelato, nutty, mild and unmistakable.' },
  },
  {
    key: 'stracciatella',
    image: { local: 'stracciatella' },
    de: { name: 'Stracciatella', note: 'Ein Klassiker', text: 'Cremiges Milcheis mit hauchdünnen Splittern aus Zartbitterschokolade.' },
    en: { name: 'Stracciatella', note: 'A classic', text: 'Creamy milk gelato with wafer thin shards of dark chocolate.' },
  },
  {
    key: 'erdbeere',
    image: { local: 'erdbeere' },
    de: { name: 'Erdbeere', note: 'Fruchtig & leuchtend', text: 'Fruchtig und leuchtend. Einfach gut, ohne Schnickschnack.' },
    en: { name: 'Strawberry', note: 'Fruity & bright', text: 'Fruity and bright. Simply good, nothing else needed.' },
  },
  {
    key: 'haselnuss',
    image: { local: 'haselnuss' },
    de: { name: 'Haselnuss', note: 'Nussig & fein', text: 'Warm, nussig und wunderbar cremig. Ein Liebling für Nussfans.' },
    en: { name: 'Hazelnut', note: 'Nutty & smooth', text: 'Warm, nutty and wonderfully creamy. A favourite for nut lovers.' },
  },
  {
    key: 'mango',
    image: { local: 'mango' },
    de: { name: 'Mango', note: 'Fruchtig & erfrischend', text: 'Fruchtig, leicht und herrlich erfrischend.' },
    en: { name: 'Mango', note: 'Fruity & refreshing', text: 'Fruity, light and wonderfully refreshing.' },
  },
  {
    key: 'schokolade',
    image: { local: 'schokolade' },
    de: { name: 'Schokolade', note: 'Dunkel & intensiv', text: 'Dunkle Schokolade, intensiv und samtig. Für echte Schokoladenliebhaber.' },
    en: { name: 'Chocolate', note: 'Dark & intense', text: 'Dark chocolate, intense and velvety. For true chocolate lovers.' },
  },
  {
    key: 'vanille',
    image: { local: 'vanille' },
    de: { name: 'Vanille', note: 'Sanft & klassisch', text: 'Cremiges Vanilleeis, mild und fein. Der Klassiker, der zu allem passt.' },
    en: { name: 'Vanilla', note: 'Smooth & classic', text: 'Creamy vanilla gelato, mild and delicate. The classic that goes with everything.' },
  },
  {
    key: 'banane',
    image: { local: 'banane' },
    de: { name: 'Banane', note: 'Fruchtig & cremig', text: 'Reife Banane, cremig gerührt. Mild, süß und beliebt bei Groß und Klein.' },
    en: { name: 'Banana', note: 'Fruity & creamy', text: 'Ripe banana, churned creamy. Mild, sweet and loved by young and old.' },
  },
  {
    key: 'amarena',
    image: { local: 'amarena' },
    de: { name: 'Amarena', note: 'Kirschig & cremig', text: 'Cremiges Eis mit Amarenakirschen. Süß, fruchtig und ein bisschen italienisch.' },
    en: { name: 'Amarena', note: 'Cherry & creamy', text: 'Creamy gelato with amarena cherries. Sweet, fruity and a little Italian.' },
  },
  {
    key: 'maroni',
    image: { local: 'maroni' },
    de: { name: 'Maroni', note: 'Winterlich & nussig', text: 'Cremiges Maronieis, das nach Wiener Winter schmeckt.' },
    en: { name: 'Chestnut', note: 'Wintry & nutty', text: 'Creamy chestnut gelato that tastes of a Viennese winter.' },
  },
  {
    key: 'lotus',
    image: { local: 'lotus' },
    de: { name: 'Lotus', note: 'Karamellig & knusprig', text: 'Mit Lotus Keksen: karamellig, würzig und ein bisschen knusprig.' },
    en: { name: 'Lotus', note: 'Caramel & crunchy', text: 'With Lotus biscuits: caramelised, spiced and a little crunchy.' },
  },
  {
    key: 'cookies',
    image: { local: 'cookies' },
    de: { name: 'Cookies', note: 'Knusprig & schokoladig', text: 'Cremiges Eis mit Keksstücken. Für alle, die gern ein bisschen knuspern.' },
    en: { name: 'Cookies', note: 'Crunchy & chocolatey', text: 'Creamy gelato with cookie pieces. For everyone who likes a little crunch.' },
  },
  {
    key: 'joghurt',
    image: { local: 'joghurt' },
    de: { name: 'Joghurt', note: 'Frisch & leicht', text: 'Frisches Joghurteis, leicht säuerlich und angenehm leicht.' },
    en: { name: 'Yoghurt', note: 'Fresh & light', text: 'Fresh yoghurt gelato, slightly tangy and pleasantly light.' },
  },
  {
    key: 'limetta',
    image: { local: 'limetta' },
    de: { name: 'Limetta', note: 'Spritzig & frisch', text: 'Limette, spritzig und erfrischend. Perfekt an warmen Tagen.' },
    en: { name: 'Limetta', note: 'Zesty & fresh', text: 'Lime, zesty and refreshing. Perfect on warm days.' },
  },
  {
    key: 'orange',
    image: { local: 'orange' },
    de: { name: 'Orange', note: 'Sonnig & fruchtig', text: 'Fruchtig und sonnig, mit dem Geschmack reifer Orangen.' },
    en: { name: 'Orange', note: 'Sunny & fruity', text: 'Fruity and sunny, with the taste of ripe oranges.' },
  },
  {
    key: 'acai',
    image: { local: 'acai' },
    de: { name: 'Açaí', note: 'Beerig & exotisch', text: 'Açaí mit dunkler, beeriger Note. Fruchtig und ein bisschen exotisch.' },
    en: { name: 'Açaí', note: 'Berry & exotic', text: 'Açaí with a dark, berry note. Fruity and a little exotic.' },
  },
]

// Alle Sorten als [Deutsch, Englisch], z. B. für die Speisekarte
export const allFlavors = flavors.map((f) => [f.de.name, f.en.name])

export const images = {
  // „Mehr als Gelato“: Videos aus dem Salon (vom Kunden), Kaffee als Foto
  offer: [
    { video: 'gelato-vitrine' },
    { id: '1534778101976-62847782c213' },
    { video: 'patisserie' },
  ],
  // „Einblicke“: kurze Videos aus dem Salon
  reels: ['gelato-sorten', 'patisserie-2', 'torten', 'salon'],
  // Redaktionelles Raster: span = Spalten von 12 (Desktop), ratio = Breite/Höhe
  // Nur Bilder und Videos aus dem Salon (video = Name in /public/videos, z. B. von Instagram); full = am Handy volle Breite
  gallery: [
    { src: '/images/vitrine.jpg', span: 7, ratio: 3 / 2 },
    { src: '/images/salon-tables.jpg', span: 5, ratio: 4 / 5 },
    { video: 'salon-tour', span: 4, ratio: 4 / 5 },
    // die Vitrine mit unserem Gelato, langsam hin und zurück (aus dem Rundgang-Video)
    { video: 'vitrine-eis', span: 4, ratio: 4 / 5 },
    { src: '/images/salon-xmas.jpg', span: 4, ratio: 4 / 5 },
  ],
}

export const content = {
  de: {
    nav: { story: 'Geschichte', flavors: 'Sorten', menu: 'Speisekarte', visit: 'Besuch', switchLabel: 'Sprache wählen' },
    menu: { eyebrow: 'Speisekarte', title: 'Unsere Karte.', allergensTitle: 'Allergene' },
    reels: { eyebrow: 'Einblicke', title: 'Frisch aus der Vitrine.', labels: ['Unsere Sorten', 'Patisserie', 'Torten & Cheesecakes', 'Der Salon'] },
    hero: {
      kicker: 'Artisan Gelato · Caffè & Desserts',
      tagline: 'Hausgemachtes Gelato, feiner Kaffee und Desserts, eine Minute vom Stephansdom.',
      cta: 'Unsere Karte entdecken',
      videoLabel: 'Ein Blick in unsere Gelateria in der Schulerstraße',
    },
    process: {
      eyebrow: 'Handwerk',
      title: 'So entsteht unser Gelato.',
      steps: [
        { title: 'Auswählen', text: 'Gute Zutaten sind die Basis: reife Früchte, feine Nüsse und frische Milch.' },
        { title: 'Rühren', text: 'In Ruhe gerührt, damit es schön cremig wird.' },
        { title: 'Verfeinern', text: 'Jede Sorte wird abgeschmeckt, bis Geschmack und Konsistenz stimmen.' },
        { title: 'Servieren', text: 'Mit der Spatel serviert, cremig und mit Liebe angerichtet.' },
      ],
    },
    offer: {
      eyebrow: 'Mehr als Gelato',
      title: 'Ein Salon für den süßen Moment.',
      items: [
        { title: 'Gelato', text: 'Hausgemacht und cremig aus unserer Vitrine, dazu Eisbecher, Milchshakes und Wiener Eiskaffee.' },
        { title: 'Kaffee & Matcha', text: 'Espresso, Wiener Melange und Cappuccino, dazu Iced Matcha und Iced Coffee Latte mit Milch nach Wahl.' },
        { title: 'Süßes', text: 'Feine Patisserie aus der Vitrine, Waffeln, Palatschinken und Açaí Bowls.' },
      ],
      cta: 'Zur Speisekarte',
    },
    story: {
      eyebrow: 'Unsere Geschichte',
      // erst das Gelato, darunter der Salon in einem Text, danach „Der Weg zu uns“
      title: 'Gelato aus eigener Hand.',
      text: 'Unser Gelato machen wir selbst: mit guten Zutaten, viel Geduld und Freude an dem, was wir tun. Cremig, voller Geschmack und in vielen Sorten in unserer Vitrine.',
      imageAlt: 'Unser Gelato kommt frisch aus der Eismaschine',
      shop: {
        eyebrow: 'Gelati am Dom',
        lead: 'Eine Gelateria mitten im ersten Bezirk, nur wenige Schritte vom Stephansdom entfernt.',
        imageAlt: 'Der Salon von Gelati am Dom mit der großen Gelato-Skulptur an der Wand',
        text: 'In unserem Salon in Salbeigrün, Messing und warmem Licht servieren wir hausgemachtes Gelato, frisch zubereitete Waffeln und Palatschinken, Kaffee und feine Patisserie. Ob eine schnelle Kugel auf dem Weg durch die Stadt oder eine ruhige Pause am Tisch: Bei uns bist du herzlich willkommen.',
        facts: [
          { title: 'Hausgemachtes Gelato', text: 'Von uns selbst gemacht, in vielen Sorten.' },
          { title: 'Kaffee & Süßes', text: 'Kaffee, Waffeln, Palatschinken und Patisserie aus der Vitrine.' },
          { title: 'Am Stephansplatz', text: 'Schulerstraße 1–3, drei Minuten vom Dom.' },
        ],
      },
    },
    route: {
      eyebrow: 'Der Weg zu uns',
      title: 'Gleich hinter dem Stephansdom.',
      imageAlt: 'Der Weg vom Stephansdom zu Gelati am Dom in der Schulerstraße',
      choose: 'Woher kommst du?',
      walk: 'zu Fuß',
      from: {
        dom: { label: 'Stephansdom', time: '3 Min.', text: 'Vom Haupttor links halten und an der Nordseite des Doms entlang. Wo der Platz endet, beginnt die Schulerstraße. Dort sind wir.' },
        u: { label: 'U1 · U3 Stephansplatz', time: '3 Min.', text: 'Aus der U-Bahn auf den Stephansplatz, am Dom vorbei bis ans andere Ende des Platzes. Dort beginnt die Schulerstraße.' },
        graben: { label: 'Graben', time: '5 Min.', text: 'Den Graben entlang bis zum Stephansplatz, am Dom vorbei bis ans andere Ende des Platzes und in die Schulerstraße.' },
        stubentor: { label: 'U3 Stubentor', time: '5 Min.', text: 'Vom Ausgang Dr. Karl Lueger Platz die Schulerstraße entlang Richtung Dom. Wir sind am Ende der Straße, direkt am Stephansplatz.' },
      },
      go: 'Route starten',
      mapsHere: 'Von meinem Standort',
      mapsHint: 'Route in Google Maps',
      map: {
        shop: 'Gelati am Dom',
        dom: 'Stephansdom',
        gate: 'Riesentor',
        zoomIn: 'Hineinzoomen',
        zoomOut: 'Herauszoomen',
        reset: 'Zurück zum Salon',
        hintTouch: 'Mit zwei Fingern erkunden',
        hintMouse: 'Ziehen zum Erkunden',
      },
    },
    flavors: {
      eyebrow: 'Unsere Sorten',
      title: 'Sechzehn Sorten.',
      subtitle: 'Alle Sorten aus unserer Vitrine, zum Durchwischen.',
      hint: 'Zum Entdecken wischen',
      prev: 'Zurück',
      next: 'Weiter',
    },
    stats: {
      eyebrow: 'Hausgemacht',
      title: 'Unser Gelato machen wir selbst.',
      items: [
        { value: 8, suffix: '', label: 'Limonaden', note: 'Hausgemacht, still oder prickelnd' },
        { value: 10, suffix: '', label: 'Eisbecher', note: 'Von Amarena bis Lotus' },
        { value: 1, suffix: '', label: 'Minute zum Stephansdom', note: 'Zu Fuß, versprochen' },
      ],
    },
    gallery: {
      eyebrow: 'Galerie',
      title: 'Ein Löffel Genuss.',
      alt: 'Impressionen aus dem Salon',
    },
    visit: {
      eyebrow: 'Besuch uns',
      title: 'Gleich ums Eck vom Stephansdom.',
      hoursTitle: 'Öffnungszeiten',
      hours: [
        { days: 'Täglich', time: '10 bis 22 Uhr' },
      ],
      hoursNote: '',
      addressTitle: 'Adresse',
      directions: 'Route planen',
      instagram: 'Instagram',
      call: 'Anrufen',
      daily: 'Täglich geöffnet',
      clock: 'Uhr',
      openNow: 'Jetzt geöffnet',
      closedNow: 'Gerade geschlossen',
      until: (h) => `bis ${h} Uhr`,
      opensAt: (h) => `öffnet um ${h} Uhr`,
    },
    footer: {
      claim: 'Hausgemachtes Gelato, Kaffee und Genuss, mitten in Wien.',
      photos: 'Teilweise Symbolfotos',
      imprint: 'Impressum',
      privacy: 'Datenschutz',
      top: 'Nach oben',
      credit: 'Erstellt mit',
    },
  },

  en: {
    nav: { story: 'Story', flavors: 'Flavours', menu: 'Menu', visit: 'Visit', switchLabel: 'Choose language' },
    menu: { eyebrow: 'Menu', title: 'Our menu.', allergensTitle: 'Allergens' },
    reels: { eyebrow: 'Inside', title: 'Fresh from the display.', labels: ['Our flavours', 'Patisserie', 'Cakes & cheesecakes', 'The salon'] },
    hero: {
      kicker: 'Artisan Gelato · Caffè & Desserts',
      tagline: 'Artisan gelati, fine coffee and desserts, one minute from St. Stephen’s Cathedral.',
      cta: 'Discover our menu',
      videoLabel: 'A look inside our gelateria in Schulerstraße',
    },
    process: {
      eyebrow: 'Craft',
      title: 'How our gelato is made.',
      steps: [
        { title: 'Select', text: 'Good ingredients are the basis: ripe fruit, fine nuts and fresh milk.' },
        { title: 'Churn', text: 'Churned with patience, so it turns out lovely and creamy.' },
        { title: 'Refine', text: 'Every flavour is tasted and adjusted until taste and texture are just right.' },
        { title: 'Serve', text: 'Served with a spatula, creamy and lovingly presented.' },
      ],
    },
    offer: {
      eyebrow: 'More than gelato',
      title: 'A salon for the sweet moment.',
      items: [
        { title: 'Gelato', text: 'Homemade and creamy from our display, plus sundaes, milkshakes and Viennese iced coffee.' },
        { title: 'Coffee & Matcha', text: 'Espresso, Wiener Melange and cappuccino, plus iced matcha and iced coffee latte with milk of your choice.' },
        { title: 'Sweets', text: 'Fine patisserie from the display, waffles, Palatschinken and açaí bowls.' },
      ],
      cta: 'See the menu',
    },
    story: {
      eyebrow: 'Our story',
      title: 'Artisan gelati, made by us.',
      text: 'We make our gelato ourselves: with good ingredients, plenty of patience and real joy in what we do. Creamy, full of flavour and in many varieties in our display.',
      imageAlt: 'Our gelato fresh from the machine',
      shop: {
        eyebrow: 'Gelati am Dom',
        lead: 'A gelateria in the heart of Vienna’s first district, just a few steps from St. Stephen’s Cathedral.',
        imageAlt: 'The Gelati am Dom salon with the large gelato sculpture on the wall',
        text: 'In our salon of sage green, brass and warm light we serve homemade gelato, freshly made waffles and Palatschinken, coffee and fine patisserie. Whether it is a quick scoop on your way through the city or a quiet break at the table, you are always welcome.',
        facts: [
          { title: 'Homemade gelato', text: 'Made by us, in many flavours.' },
          { title: 'Coffee & sweets', text: 'Coffee, waffles, Palatschinken and patisserie from the display.' },
          { title: 'On Stephansplatz', text: 'Schulerstraße 1–3, three minutes from the cathedral.' },
        ],
      },
    },
    route: {
      eyebrow: 'Finding us',
      title: 'Just behind St. Stephen’s.',
      imageAlt: 'The way from St. Stephen’s Cathedral to Gelati am Dom in Schulerstraße',
      choose: 'Where are you coming from?',
      walk: 'on foot',
      from: {
        dom: { label: 'St. Stephen’s', time: '3 min', text: 'From the main gate keep left and walk along the north side of the cathedral. Where the square ends, Schulerstraße begins. That is where you find us.' },
        u: { label: 'U1 · U3 Stephansplatz', time: '3 min', text: 'Up onto Stephansplatz and past the cathedral to the far end of the square, where Schulerstraße begins.' },
        graben: { label: 'Graben', time: '5 min', text: 'Stroll down the Graben to Stephansplatz, past the cathedral to the far end of the square and into Schulerstraße.' },
        stubentor: { label: 'U3 Stubentor', time: '5 min', text: 'From the Dr. Karl Lueger Platz exit, walk up Schulerstraße towards the cathedral. We are at the end of the street, right on Stephansplatz.' },
      },
      go: 'Start route',
      mapsHere: 'From my location',
      mapsHint: 'Directions in Google Maps',
      map: {
        shop: 'Gelati am Dom',
        dom: 'St. Stephen’s',
        gate: 'Main portal',
        zoomIn: 'Zoom in',
        zoomOut: 'Zoom out',
        reset: 'Back to the salon',
        hintTouch: 'Explore with two fingers',
        hintMouse: 'Drag to explore',
      },
    },
    flavors: {
      eyebrow: 'Our flavours',
      title: 'Sixteen flavours.',
      subtitle: 'Every flavour in our display, swipe through.',
      hint: 'Swipe to discover',
      prev: 'Previous',
      next: 'Next',
    },
    stats: {
      eyebrow: 'Homemade',
      title: 'We make our gelato ourselves.',
      items: [
        { value: 8, suffix: '', label: 'lemonades', note: 'Homemade, still or sparkling' },
        { value: 10, suffix: '', label: 'sundaes', note: 'From amarena to Lotus' },
        { value: 1, suffix: '', label: 'minute to St. Stephen’s', note: 'On foot, promise' },
      ],
    },
    gallery: {
      eyebrow: 'Gallery',
      title: 'A spoonful of indulgence.',
      alt: 'Impressions from the salon',
    },
    visit: {
      eyebrow: 'Visit us',
      title: 'Just around the corner from St. Stephen’s Cathedral.',
      hoursTitle: 'Opening hours',
      hours: [
        { days: 'Every day', time: '10 am to 10 pm' },
      ],
      hoursNote: '',
      addressTitle: 'Address',
      directions: 'Get directions',
      instagram: 'Instagram',
      call: 'Call us',
      daily: 'Open every day',
      clock: 'h',
      openNow: 'Open now',
      closedNow: 'Closed right now',
      until: (h) => `until ${h}:00`,
      opensAt: (h) => `opens at ${h}:00`,
    },
    footer: {
      claim: 'Artisan gelati, coffee and indulgence, in the heart of Vienna.',
      photos: 'Some photos are illustrative',
      imprint: 'Imprint',
      privacy: 'Privacy',
      top: 'Back to top',
      credit: 'Created with',
    },
  },
}

// ─────────────────────────────────────────────────────────────
//  Speisekarte, übernommen von der gedruckten Karte im Salon.
//  name/desc: Text oder { de, en }. price: "12,50" oder prices: [[Größe, Preis], …]
//  allergens: Codes laut österreichischer Allergenverordnung (Legende unten)
// ─────────────────────────────────────────────────────────────
const t2 = (de, en) => ({ de, en })
const lemonade = (de, en, descDe, descEn) => ({
  name: t2(de, en),
  desc: t2(descDe, descEn),
  prices: [
    ['0,25 l', '4,50'],
    ['0,5 l', '7,50'],
  ],
})

export const menu = {
  tagline: t2('Gelato ♥ Kaffee ♥ Genuss', 'Gelato ♥ Coffee ♥ Indulgence'),
  categories: [
    {
      key: 'eis',
      title: t2('Eisbecher', 'Sundaes'),
      // die Sorten stehen über den Bechern, damit man weiß, was es gibt
      flavorsTitle: t2('Unsere Sorten', 'Our flavours'),
      tagline: t2('Fruchtig ♥ Cremig ♥ Verführerisch', 'Fruity ♥ Creamy ♥ Irresistible'),
      groups: [
        {
          items: [
            { name: t2('Erdbeerbecher', 'Strawberry sundae'), allergens: 'GHE', price: '12,50', desc: t2('2 Kugeln Eis · frische Erdbeeren · Schlagobers · Erdbeersauce', '2 scoops · fresh strawberries · whipped cream · strawberry sauce') },
            { name: 'Bananen Split', allergens: 'HEG', price: '12,50', desc: t2('2 Kugeln Bananeneis · eine ganze Banane · Schlagobers · Schokosauce', '2 scoops banana gelato · a whole banana · whipped cream · chocolate sauce') },
            { name: t2('Schwarzwälder Becher', 'Black Forest sundae'), allergens: 'HEG', price: '13,00', desc: t2('2 Kugeln Vanilleeis · Sauerkirschen · Likör · Schlagobers · Schokostreusel', '2 scoops vanilla · sour cherries · liqueur · whipped cream · chocolate sprinkles') },
            { name: 'Maronita', allergens: 'GHE', price: '13,00', desc: t2('2 Kugeln Maronieis · Maronipüree · Schlagobers · Nussnougatcreme', '2 scoops chestnut gelato · chestnut purée · whipped cream · nut nougat cream') },
            { name: t2('Amarena Becher', 'Amarena sundae'), allergens: 'GHE', price: '12,50', desc: t2('2 Kugeln Amarenaeis · Amarenakirschen · Schlagobers', '2 scoops amarena gelato · amarena cherries · whipped cream') },
            { name: t2('Pistazien Becher', 'Pistachio sundae'), allergens: 'GHE', price: '13,00', desc: t2('2 Kugeln Pistazieneis · Schlagobers · Pistaziencreme', '2 scoops pistachio gelato · whipped cream · pistachio cream') },
            { name: t2('Pralinen Becher', 'Praline sundae'), allergens: 'EGH', price: '13,50', desc: t2('2 Kugeln Haselnusseis · Pralinen · Schlagobers · Nussnougatcreme', '2 scoops hazelnut gelato · pralines · whipped cream · nut nougat cream') },
            { name: t2('Lotus Becher', 'Lotus sundae'), allergens: 'GHE', price: '13,50', desc: t2('2 Kugeln Lotuseis · Lotuskekse · Schlagobers · Karamellcreme', '2 scoops Lotus gelato · Lotus biscuits · whipped cream · caramel cream') },
            { name: 'Heiße Liebe', allergens: 'HEG', price: '12,50', desc: t2('2 Kugeln Vanilleeis · heiße Himbeeren · Schlagobers · Erdbeersauce', '2 scoops vanilla · hot raspberries · whipped cream · strawberry sauce') },
            { name: t2('Früchte Becher', 'Fruit sundae'), allergens: 'GHE', price: '15,50', desc: t2('3 Kugeln Eis · frische Früchte · Schlagobers · Fruchtcreme', '3 scoops · fresh fruit · whipped cream · fruit cream') },
            { name: t2('Maroniportion mit Schlagobers', 'Chestnut portion with whipped cream'), allergens: 'GHE', price: '7,50' },
          ],
        },
        {
          title: t2('Eisspezialitäten', 'Ice cream specialities'),
          items: [
            { name: t2('Wiener Eiskaffee', 'Viennese iced coffee'), price: '9,50', desc: t2('2 Kugeln Vanilleeis · Kaffee · Schlagobers · Kaffeepulver', '2 scoops vanilla · coffee · whipped cream · coffee powder') },
            { name: t2('Milchschokolade', 'Iced milk chocolate'), allergens: 'G', price: '9,50', desc: t2('2 Kugeln Schokoladeneis · Milch · Schlagobers · Schokosauce', '2 scoops chocolate gelato · milk · whipped cream · chocolate sauce') },
            { name: 'Milchshake', allergens: 'G', price: '8,50', desc: t2('Erdbeere · Banane · Schokolade · Vanille', 'Strawberry · banana · chocolate · vanilla') },
          ],
        },
      ],
      note: t2('Gemischtes Eis: ab 2 Kugeln, mit oder ohne Schlagobers, mit Sauce nach Wahl.', 'Mixed gelato: from 2 scoops, with or without whipped cream, sauce of your choice.'),
    },
    {
      key: 'kaffee',
      title: t2('Kaffee & Tee', 'Coffee & Tea'),
      tagline: t2('Aromatisch ♥ Genussvoll ♥ Entspannend', 'Aromatic ♥ Indulgent ♥ Relaxing'),
      groups: [
        {
          title: t2('Kaffee', 'Coffee'),
          items: [
            { name: 'Espresso', price: '3,50' },
            { name: t2('Doppelter Espresso', 'Double espresso'), price: '6,00' },
            { name: t2('Verlängerter', 'Verlängerter (long espresso)'), allergens: 'G', price: '4,50' },
            { name: 'Wiener Melange', allergens: 'G', price: '4,50' },
            { name: 'Affogato', allergens: 'G', price: '5,50' },
            { name: t2('Cappuccino mit Schaum', 'Cappuccino with foam'), allergens: 'G', price: '5,50' },
            { name: t2('Cappuccino mit Schlagobers', 'Cappuccino with whipped cream'), allergens: 'G', price: '5,90' },
            { name: t2('Heiße Schokolade in der Kanne mit Schlagobers', 'Hot chocolate in a pot with whipped cream'), allergens: 'G', price: '7,50' },
            { name: 'Latte Macchiato', allergens: 'G', price: '6,50' },
          ],
        },
        {
          title: t2('Tee in der Kanne', 'Tea by the pot'),
          items: [
            { name: t2('Kamillentee', 'Chamomile'), price: '6,50' },
            { name: t2('Minztee', 'Mint'), price: '6,50' },
            { name: t2('Früchtetee', 'Fruit tea'), price: '6,50' },
            { name: t2('Grüner Tee', 'Green tea'), price: '6,50' },
            { name: t2('Schwarzer Tee', 'Black tea'), price: '6,50' },
          ],
        },
      ],
    },
    {
      key: 'matcha',
      title: t2('Matcha & Iced Latte', 'Matcha & Iced Latte'),
      tagline: t2('Fruchtig ♥ Cremig ♥ Erfrischend', 'Fruity ♥ Creamy ♥ Refreshing'),
      groups: [
        {
          title: 'Iced Matcha',
          items: [
            { name: 'Iced Matcha Mango', price: '8,50', desc: t2('Mango · Matcha · Milch nach Wahl', 'Mango · matcha · milk of your choice') },
            { name: 'Iced Matcha Maracuja', price: '8,50', desc: t2('Maracuja · Matcha · Milch nach Wahl', 'Passion fruit · matcha · milk of your choice') },
            { name: t2('Iced Matcha Erdbeer', 'Iced Matcha Strawberry'), price: '8,50', desc: t2('Erdbeere · Matcha · Milch nach Wahl', 'Strawberry · matcha · milk of your choice') },
            { name: t2('Iced Matcha Blaubeer', 'Iced Matcha Blueberry'), price: '8,50', desc: t2('Blaubeere · Matcha · Milch nach Wahl', 'Blueberry · matcha · milk of your choice') },
          ],
        },
        {
          title: 'Iced Coffee Latte',
          items: [
            { name: 'Iced Coffee Latte Classic', price: '8,50', desc: t2('Espresso · Milch nach Wahl', 'Espresso · milk of your choice') },
            { name: 'Iced Coffee Latte Caramel', price: '8,50', desc: t2('Espresso · Milch nach Wahl · Karamell', 'Espresso · milk of your choice · caramel') },
            { name: t2('Iced Coffee Latte Haselnuss', 'Iced Coffee Latte Hazelnut'), price: '8,50', desc: t2('Espresso · Milch nach Wahl · Haselnuss', 'Espresso · milk of your choice · hazelnut') },
            { name: t2('Iced Coffee Latte Vanille', 'Iced Coffee Latte Vanilla'), price: '8,50', desc: t2('Espresso · Milch nach Wahl · Vanille', 'Espresso · milk of your choice · vanilla') },
          ],
        },
      ],
      note: t2('Milch nach Wahl: Vollmilch, Hafermilch, Kokosmilch oder Mandelmilch. To go oder zum Hiertrinken zum gleichen Preis.', 'Milk of your choice: whole, oat, coconut or almond milk. To go or to stay at the same price.'),
    },
    {
      key: 'waffeln',
      title: t2('Waffeln & Palatschinken', 'Waffles & Palatschinken'),
      tagline: t2('Frisch ♥ Knusprig ♥ Ein Klassiker', 'Fresh ♥ Crispy ♥ A classic'),
      groups: [
        {
          title: t2('Waffeln', 'Waffles'),
          items: [
            { name: t2('Waffel mit Puderzucker und Zimt', 'Waffle with icing sugar and cinnamon'), allergens: 'ACG', price: '6,50' },
            { name: t2('Waffel mit Eis und Banane', 'Waffle with gelato and banana'), allergens: 'ACG', price: '9,50', desc: t2('1 Kugel Eis · Bananen · Nussnougatcreme', '1 scoop gelato · banana · nut nougat cream') },
            { name: t2('Waffel mit Vanilleeis und Früchten', 'Waffle with vanilla and fruit'), allergens: 'ACG', price: '10,50', desc: t2('1 Kugel Vanilleeis · Erdbeeren · Kiwi · Nussnougatcreme', '1 scoop vanilla · strawberries · kiwi · nut nougat cream') },
          ],
        },
        {
          title: t2('Palatschinken', 'Palatschinken (Austrian crêpes)'),
          items: [
            { name: t2('Palatschinken mit Vanilleeis und Banane', 'Palatschinken with vanilla and banana'), allergens: 'ACG', price: '10,50', desc: t2('2 Stück · 1 Kugel Vanilleeis · Nussnougatcreme · Bananen', '2 pieces · 1 scoop vanilla · nut nougat cream · banana') },
            { name: 'Palatschinken Lotus', allergens: 'ACG', price: '11,50', desc: t2('2 Stück · Lotuscreme · Erdbeeren · 1 Kugel Vanilleeis', '2 pieces · Lotus cream · strawberries · 1 scoop vanilla') },
            { name: t2('Palatschinken mit Puderzucker und Zimt', 'Palatschinken with icing sugar and cinnamon'), allergens: 'ACG', price: '8,50', desc: t2('2 Stück', '2 pieces') },
          ],
        },
      ],
    },
    {
      key: 'acai',
      title: t2('Açaí Bowls', 'Açaí Bowls'),
      tagline: t2('Fruchtig ♥ Gesund ♥ Lecker', 'Fruity ♥ Healthy ♥ Delicious'),
      groups: [
        {
          items: [
            { name: 'Açaí Bowl Nutella', price: '13,50', desc: t2('Açaí · Granola · Chiasamen · frische Früchte · Nutella', 'Açaí · granola · chia seeds · fresh fruit · Nutella') },
            { name: t2('Açaí Bowl Karamell', 'Açaí Bowl Caramel'), price: '13,50', desc: t2('Açaí · Granola · Chiasamen · frische Früchte · Karamell', 'Açaí · granola · chia seeds · fresh fruit · caramel') },
            { name: 'Açaí Bowl Lotus', price: '13,50', desc: t2('Açaí · Granola · Chiasamen · frische Früchte · Lotus', 'Açaí · granola · chia seeds · fresh fruit · Lotus') },
            { name: t2('Açaí Bowl Früchte', 'Açaí Bowl Fruit'), price: '13,50', desc: t2('Açaí · Granola · Chiasamen · frische Früchte', 'Açaí · granola · chia seeds · fresh fruit') },
          ],
        },
      ],
      note: t2('Auch to go im Becher erhältlich. Toppings nach Wahl: frische Früchte, Nutella, Karamell, Lotus.', 'Also available to go in a cup. Toppings of your choice: fresh fruit, Nutella, caramel, Lotus.'),
    },
    {
      key: 'getraenke',
      title: t2('Getränke', 'Drinks'),
      tagline: t2('Erfrischend ♥ Fruchtig ♥ Hausgemacht', 'Refreshing ♥ Fruity ♥ Homemade'),
      groups: [
        {
          title: t2('Hausgemachte Limonaden', 'Homemade lemonades'),
          items: [
            lemonade('Himbeere', 'Raspberry', 'Frische Himbeeren · Eiswürfel · still oder prickelnd', 'Fresh raspberries · ice · still or sparkling'),
            lemonade('Mango', 'Mango', 'Frische Mango · Eiswürfel · still oder prickelnd', 'Fresh mango · ice · still or sparkling'),
            lemonade('Maracuja', 'Passion fruit', 'Frische Maracuja · Eiswürfel · still oder prickelnd', 'Fresh passion fruit · ice · still or sparkling'),
            lemonade('Wassermelone', 'Watermelon', 'Frische Wassermelone · Eiswürfel · still oder prickelnd', 'Fresh watermelon · ice · still or sparkling'),
            lemonade('Holunder', 'Elderflower', 'Eiswürfel · Limette · still oder prickelnd', 'Ice · lime · still or sparkling'),
            lemonade('Erdbeere', 'Strawberry', 'Frische Erdbeeren · Eiswürfel · still oder prickelnd', 'Fresh strawberries · ice · still or sparkling'),
            lemonade('Apfelsaft', 'Apple juice', 'Still oder prickelnd', 'Still or sparkling'),
            lemonade('Johannisbeere', 'Blackcurrant', 'Still oder prickelnd', 'Still or sparkling'),
            {
              name: t2('Soda oder Wasser mit Zitrone', 'Soda or water with lemon'),
              desc: t2('Frische Zitronen · Eiswürfel', 'Fresh lemons · ice'),
              prices: [
                ['0,25 l', '4,50'],
                ['0,5 l', '6,50'],
              ],
            },
          ],
        },
        {
          title: t2('In der Glasflasche', 'Bottled'),
          items: [
            { name: 'Cola 0,33 l', price: '4,50' },
            { name: 'Fanta 0,33 l', price: '4,50' },
            { name: t2('Eistee 0,33 l', 'Iced tea 0.33 l'), price: '4,50' },
            { name: 'Acqua Panna 0,25 l', price: '3,90' },
            { name: 'San Pellegrino 0,25 l', price: '3,90' },
            { name: 'Red Bull 0,25 l', price: '5,50' },
            { name: t2('Orangensaft 0,25 l', 'Orange juice 0.25 l'), price: '4,50' },
          ],
        },
        {
          title: t2('Bier', 'Beer'),
          items: [
            { name: t2('Hirter vom Fass 0,3 l', 'Hirter on draught 0.3 l'), allergens: 'A', price: '5,00' },
            { name: t2('Hirter vom Fass 0,5 l', 'Hirter on draught 0.5 l'), allergens: 'A', price: '6,50' },
            { name: t2('Schneider Weizen 0,3 l', 'Schneider wheat beer 0.3 l'), allergens: 'A', price: '5,30' },
            { name: t2('Schneider Weizen alkoholfrei 0,5 l', 'Schneider wheat beer alcohol free 0.5 l'), allergens: 'O', price: '6,50' },
            { name: 'Radler 0,3 l', allergens: 'A', price: '4,70' },
            { name: t2('Alkoholfrei (0,0 %) 0,3 l', 'Alcohol free (0.0 %) 0.3 l'), price: '4,00' },
          ],
        },
        {
          title: t2('Wein & Spritzer', 'Wine & spritzer'),
          items: [
            { name: t2('Hugo alkoholfrei', 'Alcohol free Hugo'), price: '7,50' },
            { name: 'Spritzer', price: '5,90' },
            { name: 'Grüner Veltliner ⅛', price: '4,90' },
            { name: 'Grüner Veltliner ¼', price: '7,90' },
            { name: 'Zweigelt ⅛', allergens: 'O', price: '4,90' },
            { name: 'Zweigelt ¼', allergens: 'O', price: '7,90' },
          ],
        },
      ],
    },
  ],
  prices: t2('Alle Preise in Euro inklusive Mehrwertsteuer.', 'All prices in euros including VAT.'),
  allergens: {
    de: 'Allergene: A Gluten · C Ei · E Erdnüsse · G Milch · H Schalenfrüchte · O Sulfite. Trotz sorgfältiger Herstellung können Spuren anderer Stoffe enthalten sein, die in unserer Küche verwendet werden.',
    en: 'Allergens: A gluten · C egg · E peanuts · G milk · H tree nuts · O sulphites. Despite careful preparation, traces of other ingredients used in our kitchen may be present.',
  },
}
