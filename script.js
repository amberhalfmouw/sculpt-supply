/* SCULPT SUPPLY | Interactive B2B Configurator (Kopen/Huren + Anders), 42-Item Catalog & Quote Drawer */
(() => {
  "use strict";

  const PRODUCTS = [
    /* --- REFORMERS & MEGAFORMER (6) --- */
    {
      id: "sculpt-classic-reformer",
      sku: "SC-REF-01",
      category: "reformers",
      categoryLabel: "Reformers",
      name: "SCULPT Classic Reformer",
      variant: "Oak, Walnut, Wit, Zwart · Kopen of huren",
      price: 2690,
      rentPrice: 99,
      unit: "excl. btw",
      image: "assets/reformer-pro.jpg?v=20261219m",
      summary: "Commerciële studio Reformer in massief Natural Oak, Maple, Walnut, Pure White of Matte Black met fluisterstille carriage.",
      customNote: "Full Studio Branding: eigen houtsoort, 20+ leerkleuren en subtiele logo-gravure op elke machine.",
      specs: [
        ["Afwerkingen", "Natural Oak, Walnut, Pure White, Matte Black, Bordeaux Custom"],
        ["Kopen / Huren", "€2.690 excl. btw of vanaf €99/mnd (flexibel / lease)"],
        ["Verenset", "5 commerciële gekalibreerde weerstandsveren"],
        ["Rails", "Precisie geborsteld aluminium, 8-wiel systeem"],
        ["Inclusief", "Double-loop straps, touwen, verstelbare footbar"],
        ["Garantie", "5 jaar commercieel op frame & rails"]
      ]
    },
    {
      id: "sculpt-mega-s3",
      sku: "SC-MEG-01",
      category: "megaformers",
      categoryLabel: "Megaformers",
      name: "SCULPT Megaformer S3",
      variant: "Curved handlebars · Kopen of huren",
      price: 4590,
      rentPrice: 165,
      unit: "excl. btw",
      image: "assets/megaformers/mega-s3.jpg",
      summary: "Commerciële aluminium Megaformer met ergonomische gebogen handlebars voor en achter, brede antislip platforms en soepele heavy-duty carriage.",
      customNote: "Full Studio Branding: eigen bekledingskleur en studio-logo op platforms en carriage.",
      specs: [
        ["Frame", "Commercieel aluminium & matzwart stalen onderstel"],
        ["Handlebars", "Dubbele ergonomisch gebogen handlebars voor- en achterzijde"],
        ["Kopen / Huren", "€4.590 excl. btw of vanaf €165/mnd (flexibel / lease)"],
        ["Belasting", "Getest tot 180 kg intensief groepsgebruik"],
        ["Garantie", "5 jaar commercieel op frame & rails"]
      ]
    },
    {
      id: "sculpt-mega-s5",
      sku: "SC-MEG-02",
      category: "megaformers",
      categoryLabel: "Megaformers",
      name: "SCULPT Megaformer S5",
      variant: "Full-length studio track · Kopen of huren",
      price: 4490,
      rentPrice: 159,
      unit: "excl. btw",
      image: "assets/megaformers/mega-s5.jpg",
      summary: "Strakke full-length studio Megaformer met geïntegreerde voor- en achterplatforms, verstelbare handgrepen en nauwkeurige schaalverdeling op de carriage.",
      customNote: "Full Studio Branding: eigen bekledingskleur en studio-logo mogelijk.",
      specs: [
        ["Frame", "Extra lang commercieel aluminium trackframe"],
        ["Platforms", "Vlakke antislip voor- en achterplatforms met strakke lijnvoering"],
        ["Kopen / Huren", "€4.490 excl. btw of vanaf €159/mnd (flexibel / lease)"],
        ["Belasting", "Getest tot 180 kg intensief groepsgebruik"],
        ["Garantie", "5 jaar commercieel op frame & rails"]
      ]
    },
    {
      id: "sculpt-mega-s5b",
      sku: "SC-MEG-03",
      category: "megaformers",
      categoryLabel: "Megaformers",
      name: "SCULPT Megaformer S5B",
      variant: "Low-profile commercial · Kopen of huren",
      price: 4390,
      rentPrice: 155,
      unit: "excl. btw",
      image: "assets/megaformers/mega-s5b.jpg",
      summary: "Low-profile aluminium Megaformer met minimalistisch gesloten voetprofiel, hoge stabiliteit en geruisloos wagensysteem voor boutique studio's.",
      customNote: "Full Studio Branding: eigen bekledingskleur en studio-logo mogelijk.",
      specs: [
        ["Frame", "Low-profile geanodiseerd zwart aluminium"],
        ["Stabiliteit", "Extra lage instap en verzwaarde commerciële basis"],
        ["Kopen / Huren", "€4.390 excl. btw of vanaf €155/mnd (flexibel / lease)"],
        ["Garantie", "5 jaar commercieel op frame & rails"]
      ]
    },
    {
      id: "sculpt-mega-pro",
      sku: "SC-MEG-04",
      category: "megaformers",
      categoryLabel: "Megaformers",
      name: "SCULPT Mega Pro",
      variant: "Extended side rails · Kopen of huren",
      price: 4790,
      rentPrice: 169,
      unit: "excl. btw",
      image: "assets/megaformers/mega-pro.jpg",
      summary: "Vlaggenschip Mega Pro met verlengde zij-handrails, dubbele platforms en professionele high-intensity veerspanning voor intensieve studio's.",
      customNote: "Full Studio Branding: eigen bekledingskleur, custom accenten en studio-logo.",
      specs: [
        ["Frame", "Heavy-duty commercieel aluminium met verlengde zij-handrails"],
        ["Platforms", "Ruime voor- en achterplatforms met volledige grip-afwerking"],
        ["Kopen / Huren", "€4.790 excl. btw of vanaf €169/mnd (flexibel / lease)"],
        ["Garantie", "5 jaar commercieel op frame & rails"]
      ]
    },
    {
      id: "sculpt-mega-mini-pro",
      sku: "SC-MEG-05",
      category: "megaformers",
      categoryLabel: "Megaformers",
      name: "SCULPT Mega Mini Pro",
      variant: "Compact Pro dual platform · Kopen of huren",
      price: 3690,
      rentPrice: 135,
      unit: "excl. btw",
      image: "assets/megaformers/mega-mini-pro.jpg",
      summary: "Compactere Pro Megaformer met genummerde rail, dubbele platforms en stevige U-handlebars. Ideaal voor studio's die maximaal aantal machines per m² willen.",
      customNote: "Full Studio Branding: eigen bekledingskleur en studio-logo mogelijk.",
      specs: [
        ["Frame", "Compact commercieel aluminium met genummerde positierail"],
        ["Ruimtebesparend", "Volledige Megaformer-workout op compactere vloeroppervlakte"],
        ["Kopen / Huren", "€3.690 excl. btw of vanaf €135/mnd (flexibel / lease)"],
        ["Garantie", "5 jaar commercieel op frame & rails"]
      ]
    },
    {
      id: "sculpt-mega-mini",
      sku: "SC-MEG-06",
      category: "megaformers",
      categoryLabel: "Megaformers",
      name: "SCULPT Mega Mini",
      variant: "Ultra-compact boutique · Kopen of huren",
      price: 3190,
      rentPrice: 119,
      unit: "excl. btw",
      image: "assets/megaformers/mega-mini.jpg",
      summary: "Ultra-compacte Mega Mini met voor- en achterplatform, genummerde track en soepele weerstand. Perfect voor boutique studio's en personal training.",
      customNote: "Full Studio Branding: eigen bekledingskleur en studio-logo mogelijk.",
      specs: [
        ["Frame", "Ultra-compact zwart aluminium trackframe"],
        ["Gebruik", "Boutique studio's, PT-ruimtes en compacte opstellingen"],
        ["Kopen / Huren", "€3.190 excl. btw of vanaf €119/mnd (flexibel / lease)"],
        ["Garantie", "5 jaar commercieel op frame & rails"]
      ]
    },
    {
      id: "sculpt-aluminum-pro",
      sku: "SC-REF-02",
      category: "reformers",
      categoryLabel: "Reformers",
      name: "SCULPT Aluminum Pro",
      variant: "Full-track aluminium · Kopen of huren",
      price: 2950,
      rentPrice: 109,
      unit: "excl. btw",
      image: "assets/reformer-aluminum.jpg?v=20261219h",
      summary: "Full-track geanodiseerd aluminium studioframe met ultra-strakke industriële belijning en zware commerciële loopwagen.",
      customNote: "Full Studio Branding: eigen kleur frame, 20+ leerkleuren en subtiel studio-logo mogelijk.",
      specs: [
        ["Frame", "Commercieel full-track geanodiseerd aluminium"],
        ["Kopen / Huren", "€2.950 excl. btw of vanaf €109/mnd (flexibel / lease)"],
        ["Carriage", "Antibacterieel vegan leer, hoge dichtheid foam"],
        ["Verenset", "5 of 6 commerciële veren naar keuze"],
        ["Belasting", "Getest tot 160 kg intensief groepsgebruik"],
        ["Garantie", "5 jaar commercieel op frame & rails"]
      ]
    },
    {
      id: "sculpt-folding-reformer",
      sku: "SC-REF-03",
      category: "reformers",
      categoryLabel: "Reformers",
      name: "SCULPT Folding Studio",
      variant: "Inklapbaar frame · Kopen of huren",
      price: 2190,
      rentPrice: 89,
      unit: "excl. btw",
      image: "assets/reformer-folding.jpg?v=20261219h",
      summary: "Inklapbare studio-grade Reformer in Oak of aluminium met geïntegreerde transportwielen voor hybride zalen.",
      customNote: "Ideaal voor studio's die één ruimte flexibel inzetten voor zowel Mat als Reformer lessen.",
      specs: [
        ["Materiaal", "Massief Maple/Oak of lichtgewicht aluminium"],
        ["Kopen / Huren", "€2.190 excl. btw of vanaf €89/mnd (flexibel / lease)"],
        ["Mechanisme", "Veilig inklapframe met vergrendeling en wielen"],
        ["Verenset", "5 commerciële weerstandsveren"],
        ["Garantie", "3 jaar commercieel / 5 jaar frame"]
      ]
    },
    {
      id: "sculpt-tower-reformer",
      sku: "SC-REF-04",
      category: "reformers",
      categoryLabel: "Reformers",
      name: "SCULPT Tower Reformer",
      variant: "Reformer + Tower · Kopen of huren",
      price: 3950,
      rentPrice: 139,
      unit: "excl. btw",
      image: "assets/reformer-noir.jpg?v=20261219k",
      summary: "Complete Reformer met geïntegreerde RVS half-trapeze Tower, push-through bar, roll-back bar en mat converter.",
      customNote: "Full Studio Branding: leverbaar in Matte Black, Oak, Walnut en elke custom bekledingskleur.",
      specs: [
        ["Tower frame", "Hoogwaardig RVS of matzwart gepoedercoat staal"],
        ["Kopen / Huren", "€3.950 excl. btw of vanaf €139/mnd (flexibel / lease)"],
        ["Inclusief", "Push-through bar, roll-back bar, mat converter & tower veren"],
        ["Garantie", "5 jaar commercieel op frame & tower"]
      ]
    },
    {
      id: "sculpt-combo-cadillac",
      sku: "SC-REF-05",
      category: "reformers",
      categoryLabel: "Reformers",
      name: "SCULPT Combo Cadillac",
      variant: "Full Trapeze Table · Kopen of huren",
      price: 4850,
      rentPrice: 169,
      unit: "excl. btw",
      image: "assets/reformer-cadillac.jpg?v=20261219k",
      summary: "Volledige commerciële Reformer + Cadillac Trapeze Table voor 1-op-1 privésessies, revalidatie en premium studio's.",
      customNote: "Volledig op maat leverbaar in jouw eigen houttint, bekledingskleur en studio-gravure.",
      specs: [
        ["Canopy", "Volledig 4-punts RVS trapeze canopy frame"],
        ["Kopen / Huren", "€4.850 excl. btw of vanaf €169/mnd (flexibel / lease)"],
        ["Accessoires", "Trapeze bar, fuzzy straps, push-through & roll-back bars"],
        ["Garantie", "5 jaar commercieel op frame & canopy"]
      ]
    },

    /* --- 28 INDIVIDUAL STUDIO PROPS (PAGES 11-14, EVERY SINGLE ONE ORDERABLE ONE BY ONE!) --- */
    {
      id: "prop-pilates-circle",
      sku: "SC-PRP-01",
      category: "props",
      categoryLabel: "Studio Props",
      name: "Pilates Circle (33 cm)",
      variant: "33 cm · Custom logo mogelijk",
      price: 22,
      unit: "excl. btw",
      image: "assets/props/prop-pilates-circle.jpg?v=20261219i",
      summary: "Professionele Pilates Ring (33 × 33 cm) met dubbele ergonomische foam handgrepen en consistente weerstand.",
      customNote: "Full Studio Branding: leverbaar in jouw studiokleur met eigen logo op de greep of ring.",
      specs: [
        ["Formaat", "33 × 33 cm standaard studioformaat"],
        ["Materiaal", "Glasvezel kern met soft-touch siliconen & foam pads"],
        ["Branding", "Eigen studiokleur & logo-opdruk mogelijk"]
      ]
    },
    {
      id: "prop-pilates-ball",
      sku: "SC-PRP-02",
      category: "props",
      categoryLabel: "Studio Props",
      name: "Pilates Ball (20 cm)",
      variant: "20 cm · Anti-burst · Custom logo",
      price: 9,
      unit: "excl. btw",
      image: "assets/props/prop-pilates-ball.jpg?v=20261219i",
      summary: "Matte anti-burst soft Pilates bal (20 cm) met fijne grip voor core, inner-thigh en stabiliteitstraining.",
      customNote: "Full Studio Branding: bedrukking met jouw eigen studio-logo mogelijk.",
      specs: [
        ["Diameter", "20 cm (inclusief rietje / ventiel)"],
        ["Materiaal", "Mat antislip anti-burst PVC, ftalaatvrij"],
        ["Branding", "Eigen kleur en studio-logo opdruk"]
      ]
    },
    {
      id: "prop-weighted-ball",
      sku: "SC-PRP-03",
      category: "props",
      categoryLabel: "Studio Props",
      name: "Weighted Ball (1,5 kg)",
      variant: "1,5 kg · 8,5 cm · Custom logo",
      price: 16,
      unit: "excl. btw",
      image: "assets/props/prop-weighted-ball.jpg?v=20261219i",
      summary: "Compacte soft-touch gewichtsbal van 1,5 kg (8,5 × 8,5 cm) met fijne grip voor arm- en schouderwerk op de Reformer.",
      customNote: "Full Studio Branding: leverbaar in minimalistische tinten met subtiel studio-logo.",
      specs: [
        ["Gewicht", "1,5 kg per bal (8,5 × 8,5 cm)"],
        ["Afwerking", "Matte soft-touch antislip coating"],
        ["Branding", "Eigen studiokleur en logo mogelijk"]
      ]
    },
    {
      id: "prop-balance-ball",
      sku: "SC-PRP-04",
      category: "props",
      categoryLabel: "Studio Props",
      name: "Balance Ball (55 / 65 / 75 cm)",
      variant: "3 maten · Anti-burst · Custom logo",
      price: 24,
      unit: "excl. btw",
      image: "assets/props/prop-balance-ball.jpg?v=20261219i",
      summary: "Commerciële studio Balance Ball verkrijgbaar in 55, 65 en 75 cm met extra dikke anti-burst wand.",
      customNote: "Full Studio Branding: custom tinten en studio-logo bedrukking mogelijk.",
      specs: [
        ["Maten", "55 cm, 65 cm en 75 cm"],
        ["Belasting", "Commercieel anti-burst tot 200 kg"],
        ["Branding", "Eigen logo op de bal mogelijk"]
      ]
    },
    {
      id: "prop-semicircular-ball",
      sku: "SC-PRP-05",
      category: "props",
      categoryLabel: "Studio Props",
      name: "Semicircular Balance Ball (58 cm)",
      variant: "Ø 58 cm · Incl. tubes · Custom logo",
      price: 69,
      unit: "excl. btw",
      image: "assets/props/prop-semicircular-ball.jpg?v=20261219i",
      summary: "Halve balanstrainer (diameter 58 cm) met verstevigde antislip basis en afneembare weerstandstubes.",
      customNote: "Full Studio Branding: leverbaar in studio-zwart, steengrijs of custom kleur met eigen logo.",
      specs: [
        ["Diameter", "58 cm professionele dome"],
        ["Inclusief", "2 afneembare weerstandstubes en voetpomp"],
        ["Branding", "Eigen logo op basis of dome mogelijk"]
      ]
    },
    {
      id: "prop-handbag-dumbbell",
      sku: "SC-PRP-06",
      category: "props",
      categoryLabel: "Studio Props",
      name: "Handbag Dumbbell (10 lbs)",
      variant: "10 lbs (4,5 kg) · Custom kleur & logo",
      price: 34,
      unit: "excl. btw",
      image: "assets/props/prop-handbag-dumbbell.jpg?v=20261219i",
      summary: "Sculpturale soft-touch kettlebell / handbag dumbbell (10 lbs) met zijdezachte siliconen afwerking voor boutique studio's.",
      customNote: "Full Studio Branding: eigen tint en subtiele logo-embossing mogelijk.",
      specs: [
        ["Gewicht", "10 lbs (circa 4,5 kg)"],
        ["Afwerking", "Gietijzeren kern met matte siliconen mantel"],
        ["Branding", "Custom kleur en studio-logo mogelijk"]
      ]
    },
    {
      id: "prop-body-bar",
      sku: "SC-PRP-07",
      category: "props",
      categoryLabel: "Studio Props",
      name: "Studio Body Bar (1 tot 10 kg)",
      variant: "1 t/m 10 kg · Custom logo",
      price: 29,
      unit: "excl. btw",
      image: "assets/props/prop-body-bar.jpg?v=20261219i",
      summary: "Commerciële gewichtsstaaf (beschikbaar in 1, 2, 3, 4, 5, 6, 7, 8, 9 en 10 kg) met zachte antislip bekleding.",
      customNote: "Full Studio Branding: kleurgecodeerde einddoppen en eigen studio-logo mogelijk.",
      specs: [
        ["Gewichten", "1 kg tot en met 10 kg per stap van 1 kg"],
        ["Grip", "Slijtvaste antislip high-density foam"],
        ["Branding", "Eigen studio-logo op de bar mogelijk"]
      ]
    },
    {
      id: "prop-weight-bracelets",
      sku: "SC-PRP-08",
      category: "props",
      categoryLabel: "Studio Props",
      name: "Weight Bracelets (1 / 2 / 4 lb)",
      variant: "Set van 2 · Pols & enkel · Custom logo",
      price: 28,
      unit: "excl. btw",
      image: "assets/props/prop-weight-bracelets.jpg?v=20261219i",
      summary: "Minimalistische siliconen enkel- en polsgewichten (set van 2) in 1 lb, 2 lb of 4 lb met stevige elastische sluiting.",
      customNote: "Full Studio Branding: eigen studiokleur en logo op band of siliconen blokjes.",
      specs: [
        ["Varianten", "1 lb, 2 lb of 4 lb per paar"],
        ["Materiaal", "Waterafstotend siliconen met RVS gewichtskern"],
        ["Branding", "Eigen logo-label en custom kleur"]
      ]
    },
    {
      id: "prop-weight-bracelet-mag",
      sku: "SC-PRP-09",
      category: "props",
      categoryLabel: "Studio Props",
      name: "Magnetic Weight Bracelet",
      variant: "Magneetsluiting · Set van 2 · Custom logo",
      price: 36,
      unit: "excl. btw",
      image: "assets/props/prop-weight-bracelet-mag.jpg?v=20261219i",
      summary: "Luxe enkel- en polsgewicht met snelle magnetische kliksluiting en strakke matte siliconen schakels.",
      customNote: "Full Studio Branding: eigen studio-logo en custom kleurpalet beschikbaar.",
      specs: [
        ["Sluiting", "Snelle magnetische lock-sluiting"],
        ["Materiaal", "Zacht antibacterieel siliconen, eenvoudig te reinigen"],
        ["Branding", "Logo-gravure op sluiting of schakel"]
      ]
    },
    {
      id: "prop-band-silicone",
      sku: "SC-PRP-10",
      category: "props",
      categoryLabel: "Studio Props",
      name: "Silicone Resistance Band",
      variant: "Anti-roll siliconen · Custom logo",
      price: 12,
      unit: "excl. btw",
      image: "assets/props/prop-band-silicone.jpg?v=20261219i",
      summary: "Zijdezachte matte siliconen weerstandsband die niet oprolt, geen haren trekt en moeiteloos schoon te maken is.",
      customNote: "Full Studio Branding: in 6+ tinten met jouw studio-logo gedrukt.",
      specs: [
        ["Materiaal", "100% hypoallergeen premium siliconen"],
        ["Weerstanden", "Light, Medium en Heavy"],
        ["Branding", "Custom kleur en studio-logo opdruk"]
      ]
    },
    {
      id: "prop-band-knitted",
      sku: "SC-PRP-11",
      category: "props",
      categoryLabel: "Studio Props",
      name: "Knitted Fabric Resistance Bands",
      variant: "3-delige set · Geweven · Custom label",
      price: 19,
      unit: "excl. btw",
      image: "assets/props/prop-band-knitted.jpg?v=20261219i",
      summary: "3-delige set stevige geweven booty- en beenbanden met antislip binnenzijde en opbergzakje.",
      customNote: "Full Studio Branding: geweven studio-label en custom tinten per weerstand.",
      specs: [
        ["Inhoud", "Set van 3 (Light, Medium, Heavy) + etui"],
        ["Materiaal", "Katoen-polyester breisel met antislip grip"],
        ["Branding", "Geweven logo-patch op elke band"]
      ]
    },
    {
      id: "prop-band-latex",
      sku: "SC-PRP-12",
      category: "props",
      categoryLabel: "Studio Props",
      name: "TPE & Latex Resistance Bands",
      variant: "Lange studio banden · Custom logo",
      price: 14,
      unit: "excl. btw",
      image: "assets/props/prop-band-latex.jpg?v=20261219i",
      summary: "Elastische lange weerstandsbanden en stretch sheets in TPE of natuurlijk latex voor Reformer en Mat lessen.",
      customNote: "Full Studio Branding: custom kleuren en logo-bedrukking mogelijk.",
      specs: [
        ["Varianten", "TPE loop, Latex loop en stretch sheet"],
        ["Weerstand", "Light tot Extra Heavy"],
        ["Branding", "Eigen logo op de band en verpakking"]
      ]
    },
    {
      id: "prop-pilates-mat",
      sku: "SC-PRP-13",
      category: "props",
      categoryLabel: "Studio Props",
      name: "Studio Pilates Mat (5 mm / 8 mm)",
      variant: "5 mm PU-Rubber of 8 mm TPE · Custom logo",
      price: 38,
      unit: "excl. btw",
      image: "assets/props/prop-pilates-mat.jpg?v=20261219i",
      summary: "High-grip commerciële studio Pilates mat in 5 mm natuurrubber + PU of zachte 8 mm TPE demping.",
      customNote: "Full Studio Branding: lasergravure of reliëfprint van jouw eigen studio-logo.",
      specs: [
        ["Diktes", "5 mm PU + natuurrubber of 8 mm TPE"],
        ["Grip", "Superieure dry & wet grip, vlak liggende hoeken"],
        ["Branding", "Laser-gegraveerd eigen studio-logo"]
      ]
    },
    {
      id: "prop-antislip-mat",
      sku: "SC-PRP-14",
      category: "props",
      categoryLabel: "Studio Props",
      name: "Anti-Slip Reformer Pad (20 × 30 cm)",
      variant: "20 × 30 cm · Carriage grip · Custom logo",
      price: 7,
      unit: "excl. btw",
      image: "assets/props/prop-antislip-mat.jpg?v=20261219i",
      summary: "Antislip gripmatje (20 × 30 cm) voor extra houvast op de Reformer carriage, sitting box of platform.",
      customNote: "Full Studio Branding: direct in bulk op voorraad in zwart of studiokleur.",
      specs: [
        ["Afmeting", "20 × 30 cm"],
        ["Gebruik", "Carriage, platform, sitting box en standing work"],
        ["Onderhoud", "Afwasbaar en direct droog"]
      ]
    },
    {
      id: "prop-knee-pads",
      sku: "SC-PRP-15",
      category: "props",
      categoryLabel: "Studio Props",
      name: "Studio Knee Pads",
      variant: "High-density · Custom kleur & logo",
      price: 11,
      unit: "excl. btw",
      image: "assets/props/prop-knee-pads.jpg?v=20261219i",
      summary: "Comfortabele high-density knie- en polspads voor knielend Reformer- en Matwerk.",
      customNote: "Full Studio Branding: leverbaar in jouw eigen studiokleur met logo-embossing.",
      specs: [
        ["Materiaal", "Gesloten-cel PU / TPE foam, hygiënisch afneembaar"],
        ["Dikte", "15 tot 20 mm gerichte gewrichtsdemping"],
        ["Branding", "Eigen logo-stempel mogelijk"]
      ]
    },
    {
      id: "prop-foam-roller",
      sku: "SC-PRP-16",
      category: "props",
      categoryLabel: "Studio Props",
      name: "EVA Foam Roller",
      variant: "Textuur · Myofascial · Custom logo",
      price: 18,
      unit: "excl. btw",
      image: "assets/props/prop-foam-roller.jpg?v=20261219i",
      summary: "Stevige holle EVA foam roller met triggerpoint-profiel voor mobiliteit en herstel na de les.",
      customNote: "Full Studio Branding: eigen studiokleur en logo op de zijkant of roller.",
      specs: [
        ["Materiaal", "Slijtvaste EVA mantel met sterke binnenkern"],
        ["Gebruik", "Mobiliteit, fascia-release en core"],
        ["Branding", "Custom kleur en studio-logo"]
      ]
    },
    {
      id: "prop-pilates-column",
      sku: "SC-PRP-17",
      category: "props",
      categoryLabel: "Studio Props",
      name: "Pilates Column (45 / 60 / 90 cm)",
      variant: "Gladde studio roller · Custom logo",
      price: 22,
      unit: "excl. btw",
      image: "assets/props/prop-pilates-column.jpg?v=20261219i",
      summary: "Volledig gladde commerciële Pilates roller (45, 60 of 90 cm) voor wervelkolom-mobilisatie en balans.",
      customNote: "Full Studio Branding: eigen kleur en subtiel logo aan het uiteinde.",
      specs: [
        ["Lengtes", "45 cm, 60 cm en 90 cm (Ø 15 cm)"],
        ["Materiaal", "Hoge dichtheid EVA foam, vormvast bij intensief gebruik"],
        ["Branding", "Custom studiokleur en logo"]
      ]
    },
    {
      id: "prop-core-sliders",
      sku: "SC-PRP-18",
      category: "props",
      categoryLabel: "Studio Props",
      name: "Core Sliders (paar)",
      variant: "Dubbelzijdig · Custom kleur & logo",
      price: 8,
      unit: "excl. btw",
      image: "assets/props/prop-core-sliders.jpg?v=20261219i",
      summary: "Dubbelzijdige core sliders (glad voor tapijt, zachte foam voor harde vloeren) voor lunges en planks.",
      customNote: "Full Studio Branding: direct met jouw studio-logo bedrukt vanaf lage aantallen.",
      specs: [
        ["Inhoud", "Set van 2 dubbelzijdige sliders"],
        ["Vloeren", "Geschikt voor hout, gietvloer, beton en tapijt"],
        ["Branding", "Eigen kleur en logo-bedrukking"]
      ]
    },
    {
      id: "prop-grip-socks",
      sku: "SC-PRP-19",
      category: "props",
      categoryLabel: "Studio Props",
      name: "Studio Grip Socks",
      variant: "Combed cotton · Custom ingebreid logo",
      price: 6,
      unit: "excl. btw (vanaf 50 paar)",
      image: "assets/props/prop-grip-socks.jpg?v=20261219i",
      summary: "Ribbed crew studio grip-sokken van gekamd katoen met duurzame siliconen antislipzool. Perfect voor verkoop aan de balie.",
      customNote: "Full Studio Branding: jouw eigen studio-logo ingebreid én als antislip-patroon onder de zool!",
      specs: [
        ["Materiaal", "80% gekamd katoen, 18% nylon, 2% elastaan"],
        ["Grip", "Slijtvaste siliconen antislip dots of custom logo-zool"],
        ["Branding", "Ingebreid studio-logo, eigen kleur & verpakking"]
      ]
    },
    {
      id: "prop-five-toe-socks",
      sku: "SC-PRP-20",
      category: "props",
      categoryLabel: "Studio Props",
      name: "Five-Toe Grip Socks",
      variant: "Vijfteen design · Custom logo",
      price: 7,
      unit: "excl. btw (vanaf 50 paar)",
      image: "assets/props/prop-five-toe-socks.jpg?v=20261219i",
      summary: "Anatomische vijfteen grip-sokken voor maximale teen-articulatie en extra stabiliteit op de footbar.",
      customNote: "Full Studio Branding: custom kleurpalet en eigen studio-logo op de voet of zool.",
      specs: [
        ["Pasvorm", "Vijfteen ontwerp met ademende wreef"],
        ["Grip", "Volledige hiel-tot-teen siliconen grip"],
        ["Branding", "Eigen studiokleur en logo mogelijk"]
      ]
    },
    {
      id: "prop-cork-block",
      sku: "SC-PRP-21",
      category: "props",
      categoryLabel: "Studio Props",
      name: "Cork Yoga Block",
      variant: "100% natuurkurk · Lasergravure logo",
      price: 13,
      unit: "excl. btw",
      image: "assets/props/prop-cork-block.jpg?v=20261219i",
      summary: "Massief, stabiel natuurkurk Pilates- en yogablok met afgeronde randen en warme architecturale uitstraling.",
      customNote: "Full Studio Branding: messcherpe lasergravure van jouw studio-logo.",
      specs: [
        ["Formaat", "23 × 15 × 7,5 cm"],
        ["Materiaal", "100% duurzaam geperst natuurkurk"],
        ["Branding", "Lasergravure studio-logo"]
      ]
    },
    {
      id: "prop-eva-block",
      sku: "SC-PRP-22",
      category: "props",
      categoryLabel: "Studio Props",
      name: "EVA Yoga Block",
      variant: "Lichtgewicht foam · Custom logo",
      price: 8,
      unit: "excl. btw",
      image: "assets/props/prop-eva-block.jpg?v=20261219i",
      summary: "Lichtgewicht high-density EVA blok voor zachte ondersteuning onder hoofd, heupen of handen.",
      customNote: "Full Studio Branding: leverbaar in jouw eigen studiokleur met logo-embossing.",
      specs: [
        ["Formaat", "23 × 15 × 7,5 cm"],
        ["Materiaal", "Hoge dichtheid EVA foam met afgeschuinde randen"],
        ["Branding", "Eigen kleur en studio-logo"]
      ]
    },
    {
      id: "prop-silicone-block",
      sku: "SC-PRP-23",
      category: "props",
      categoryLabel: "Studio Props",
      name: "Yoga Block Silicone Cover",
      variant: "Hygiënische hoes · Custom logo",
      price: 10,
      unit: "excl. btw",
      image: "assets/props/prop-silicone-block.jpg?v=20261219i",
      summary: "Zijdezachte matte siliconen hoes om EVA-blokken waterafstotend, desinfecteerbaar en optisch als nieuw te houden.",
      customNote: "Full Studio Branding: eigen tint en subtiel logo op de voorzijde.",
      specs: [
        ["Pasvorm", "Passend op standaard 23 × 15 × 7,5 cm blokken"],
        ["Materiaal", "Afwasbaar antibacterieel siliconen"],
        ["Branding", "Eigen kleur en logo-embossing"]
      ]
    },
    {
      id: "prop-yoga-wheel",
      sku: "SC-PRP-24",
      category: "props",
      categoryLabel: "Studio Props",
      name: "Studio Yoga Wheel",
      variant: "Tot 100 kg · Custom logo",
      price: 26,
      unit: "excl. btw",
      image: "assets/props/prop-yoga-wheel.jpg?v=20261219i",
      summary: "Versterkt studio wiel (belastbaar tot 100 kg) met zachte TPE buitenzijde voor borst- en rugextensie.",
      customNote: "Full Studio Branding: eigen buitenkleur en logo-bedrukking mogelijk.",
      specs: [
        ["Belasting", "Getest tot 100 kg"],
        ["Materiaal", "ABS/PP kern met zachte antislip TPE laag"],
        ["Branding", "Eigen studiokleur en logo"]
      ]
    },
    {
      id: "prop-yoga-strap",
      sku: "SC-PRP-25",
      category: "props",
      categoryLabel: "Studio Props",
      name: "Cotton Yoga Strap (D-Ring)",
      variant: "Stevig katoen · Custom geweven label",
      price: 9,
      unit: "excl. btw",
      image: "assets/props/prop-yoga-strap.jpg?v=20261219i",
      summary: "Extra stevige katoenen stretch- en alignmentband met dubbele metalen D-ring sluiting.",
      customNote: "Full Studio Branding: leverbaar in custom kleur met geweven studio-label.",
      specs: [
        ["Materiaal", "Zwaar geweven katoen met metalen D-ringen"],
        ["Gebruik", "Stretching, flexibiliteit en uitlijning"],
        ["Branding", "Eigen geweven logo-label"]
      ]
    },
    {
      id: "prop-toe-corrector",
      sku: "SC-PRP-26",
      category: "props",
      categoryLabel: "Studio Props",
      name: "Pilates Toe Corrector",
      variant: "Voet & enkel · Klassieke tool",
      price: 24,
      unit: "excl. btw",
      image: "assets/props/prop-toe-corrector.jpg?v=20261219i",
      summary: "Klassieke Joseph Pilates voet- en teentrainer met gekalibreerde veer voor voetboog- en enkelkracht.",
      customNote: "Compacte studio-essential voor 1-op-1 sessies en voetstabiliteit.",
      specs: [
        ["Constructie", "RVS veermechanisme met zachte stevige banden"],
        ["Doel", "Voetboog, teen-alignment en balans"],
        ["Levering", "Per stuk of als studioset"]
      ]
    },
    {
      id: "prop-massage-ball",
      sku: "SC-PRP-27",
      category: "props",
      categoryLabel: "Studio Props",
      name: "Massage Ball (158 g)",
      variant: "Geribbeld profiel · Custom logo",
      price: 7,
      unit: "excl. btw",
      image: "assets/props/prop-massage-ball.jpg?v=20261219i",
      summary: "Sculpturale myofasciale massagebal (158 g) met subtiel geribbeld profiel voor voeten, schouders en heupen.",
      customNote: "Full Studio Branding: eigen tinten en logo-opdruk mogelijk.",
      specs: [
        ["Gewicht", "158 g per stuk"],
        ["Materiaal", "Stevig soft-touch siliconen"],
        ["Branding", "Custom kleur en studio-logo"]
      ]
    },
    {
      id: "prop-massage-stick",
      sku: "SC-PRP-28",
      category: "props",
      categoryLabel: "Studio Props",
      name: "Studio Massage Stick",
      variant: "Roller stick · Custom logo",
      price: 12,
      unit: "excl. btw",
      image: "assets/props/prop-massage-stick.jpg?v=20261219i",
      summary: "Ergonomische massage roller stick met soepel draaiende segmenten voor snelle spierontspanning.",
      customNote: "Full Studio Branding: leverbaar in zwart/neutraal met eigen logo op de greep.",
      specs: [
        ["Constructie", "Stalen binnenkern met vrij draaiende massagerollers"],
        ["Handgrepen", "Antislip ergonomische grepen"],
        ["Branding", "Eigen logo op de handgreep"]
      ]
    },

    /* --- APPARATUS (4) --- */
    {
      id: "sculpt-pilates-chair",
      sku: "SC-APP-01",
      category: "apparatus",
      categoryLabel: "Apparatus",
      name: "SCULPT Pilates Chair (Wunda)",
      variant: "Split pedal · Custom kleur & logo",
      price: 1190,
      unit: "excl. btw",
      image: "assets/apparatus-chair.jpg",
      summary: "Commerciële split-pedal Wunda Chair met verstelbare handgrepen en 4 gekalibreerde weerstandsveren.",
      customNote: "Full Studio Branding: kleur-gematcht aan jouw Reformers met eigen logo-gravure.",
      specs: [
        ["Pedaal", "Split-pedal (koppelbaar tot single pedal)"],
        ["Veren", "4 commerciële veren met snelverstelling"],
        ["Afwerking", "Walnut, Natural Oak, Pure White, Matte Black of Bordeaux Custom"]
      ]
    },
    {
      id: "sculpt-ladder-barrel",
      sku: "SC-APP-02",
      category: "apparatus",
      categoryLabel: "Apparatus",
      name: "SCULPT Ladder Barrel",
      variant: "Massief hout · Custom kleur & logo",
      price: 1290,
      unit: "excl. btw",
      image: "assets/apparatus-barrel.jpg",
      summary: "Commerciële Ladder Barrel met verschuifbare basis, massieve houten sporten en ergonomische barrel.",
      customNote: "Full Studio Branding: exact dezelfde hout- en leertint als jouw Reformer collectie.",
      specs: [
        ["Frame", "Massief hardhout met verstelbare slide-basis"],
        ["Bekleding", "Slijtvast antibacterieel vegan leer"],
        ["Garantie", "5 jaar commercieel op frame"]
      ]
    },
    {
      id: "sculpt-spine-corrector",
      sku: "SC-APP-03",
      category: "apparatus",
      categoryLabel: "Apparatus",
      name: "SCULPT Spine Corrector & EPP Arc",
      variant: "Hout of lichtgewicht EPP",
      price: 245,
      unit: "excl. btw",
      image: "assets/props-kit.jpg",
      summary: "Ergonomische Spine Corrector en EPP Pilates Arc voor borstopening, core-versterking en wervelkolom-articulatie.",
      customNote: "Verkrijgbaar in gestoffeerd hout of lichtgewicht stapelbaar EPP.",
      specs: [
        ["Uitvoeringen", "Hout + vegan leer of lichtgewicht high-density EPP"],
        ["Gebruik", "Mat, Reformer en 1-op-1 sessies"]
      ]
    },
    {
      id: "sculpt-orbit-wall",
      sku: "SC-APP-04",
      category: "apparatus",
      categoryLabel: "Apparatus",
      name: "SCULPT Orbit & Wall Springboard",
      variant: "Ruimtebesparende studio-uitbreiding",
      price: 490,
      unit: "excl. btw",
      image: "assets/hero-studio.jpg",
      summary: "Wand-gemonteerde Springboard en 360-graden Pilates Orbit voor creatieve core- en krachttraining.",
      customNote: "In eigen houtkleur en met subtiele studio-gravure leverbaar.",
      specs: [
        ["Springboard", "Massieve wandplaat met 4 veren, roll-back bar & straps"],
        ["Montage", "Inclusief professionele wandbevestigingsset"]
      ]
    },

    /* --- ONDERDELEN (4) --- */
    {
      id: "part-jumpboard",
      sku: "SC-PRT-01",
      category: "onderdelen",
      categoryLabel: "Onderdelen",
      name: "Jumpboard (los)",
      variant: "Kleur-gematcht · Alle SCULPT modellen",
      price: 185,
      unit: "excl. btw",
      image: "assets/apparatus-jumpboard.jpg",
      summary: "Stevig bekleed Jumpboard met hoge dichtheid demping voor cardio- en plyometrische Reformer lessen.",
      customNote: "Passend op alle SCULPT Classic, Aluminum, Tower en Cadillac Reformers.",
      specs: [
        ["Kern", "Versterkte multiplex plaat met high-density foam"],
        ["Bekleding", "Kleur-gematcht antibacterieel vegan leer"]
      ]
    },
    {
      id: "part-sitting-box",
      sku: "SC-PRT-02",
      category: "onderdelen",
      categoryLabel: "Onderdelen",
      name: "Sitting Box (los)",
      variant: "70 × 40 × 28 cm · Kleur-gematcht",
      price: 145,
      unit: "excl. btw",
      image: "assets/apparatus-sitting-box.jpg",
      summary: "Commerciële Reformer Sitting Box volledig rondom bekleed met slijtvast vegan leer, afgeronde randen en bijpassende leren draaglus.",
      customNote: "Verkrijgbaar in exact dezelfde leerkleur als jouw Reformers.",
      specs: [
        ["Afmetingen", "70 × 40 × 28 cm (standaard studioformaat)"],
        ["Buitenzijde", "100% volledig bekleed met antibacterieel vegan leer (rondom)"],
        ["Gewicht", "8,2 kg, stabiel op elke carriage"]
      ]
    },
    {
      id: "part-spring-set",
      sku: "SC-PRT-03",
      category: "onderdelen",
      categoryLabel: "Onderdelen",
      name: "Reformer Spring Set (5 stuks)",
      variant: "Gekalibreerde vervangingsveren",
      price: 115,
      unit: "excl. btw",
      image: "assets/reformer-parts.jpg",
      summary: "Complete vervangingset van 5 gekalibreerde commerciële Reformer veren voor direct onderhoud.",
      customNote: "Direct uit voorraad leverbaar voor doorlopende studio supply.",
      specs: [
        ["Inhoud", "5 kleurgecodeerde weerstandsveren (Light tot Heavy)"],
        ["Materiaal", "Hoogwaardig vernikkeld koolstofstaal"]
      ]
    },
    {
      id: "part-straps-ropes",
      sku: "SC-PRT-04",
      category: "onderdelen",
      categoryLabel: "Onderdelen",
      name: "Straps, Handles & Ropes Kit",
      variant: "Double-loop · Custom logo label",
      price: 89,
      unit: "excl. btw",
      image: "assets/props-socks-straps.jpg",
      summary: "Set commerciële double-loop straps, gewatteerde handgrepen en voorgevormde Reformer touwen.",
      customNote: "Met eigen geweven studio-logo label op de straps mogelijk.",
      specs: [
        ["Inhoud", "2× double-loop straps, 2× touwen, clips"],
        ["Materiaal", "Wasbaar zwaar katoen of vegan leer"]
      ]
    }
  ];

  const CONFIG_MODELS = {
    classic: {
      id: "sculpt-classic-reformer",
      name: "SCULPT Classic Reformer",
      shortTag: "CLASSIC",
      price: 2690,
      rentPrice: 99,
      image: "assets/reformer-pro.jpg?v=20261219m"
    },
    megaformer: {
      id: "sculpt-mega-s3",
      name: "SCULPT Megaformer Pro",
      shortTag: "MEGAFORMER PRO",
      price: 4490,
      rentPrice: 159,
      image: "assets/megaformers/mega-s3.jpg"
    },
    aluminum: {
      id: "sculpt-aluminum-pro",
      name: "SCULPT Aluminum Pro",
      shortTag: "ALUMINUM PRO",
      price: 2950,
      rentPrice: 109,
      image: "assets/reformer-aluminum.jpg?v=20261219h"
    },
    folding: {
      id: "sculpt-folding-reformer",
      name: "SCULPT Folding Studio",
      shortTag: "FOLDING STUDIO",
      price: 2190,
      rentPrice: 89,
      image: "assets/reformer-folding.jpg?v=20261219h"
    },
    tower: {
      id: "sculpt-tower-reformer",
      name: "SCULPT Tower Reformer",
      shortTag: "TOWER REFORMER",
      price: 3950,
      rentPrice: 139,
      image: "assets/reformer-noir.jpg?v=20261219k"
    },
    cadillac: {
      id: "sculpt-combo-cadillac",
      name: "SCULPT Combo Cadillac",
      shortTag: "COMBO CADILLAC",
      price: 4850,
      rentPrice: 169,
      image: "assets/reformer-cadillac.jpg?v=20261219k"
    }
  };

  const PROP_BLACK_DEFAULTS = new Set([
    "prop-antislip-mat",
    "prop-band-latex",
    "prop-five-toe-socks",
    "prop-silicone-block",
    "prop-weight-bracelet-mag"
  ]);

  function getProductSwatches(product) {
    if (!product) return [];
    if (product.id === "sculpt-classic-reformer") {
      return [
        { label: "Walnut", hex: "#5C4033", img: "assets/reformer-walnut.jpg?v=20261219m", cfgModel: "classic", cfgFinish: "Walnut" },
        { label: "Natural Oak", hex: "#C9B396", img: "assets/reformer-pro.jpg?v=20261219m", cfgModel: "classic", cfgFinish: "Natural Oak" },
        { label: "Pure White", hex: "#F2F2EF", img: "assets/reformer-white.jpg?v=20261219m", cfgModel: "classic", cfgFinish: "Pure White" },
        { label: "Matte Black", hex: "#161616", img: "assets/reformer-black.jpg?v=20261219m", cfgModel: "classic", cfgFinish: "Matte Black" },
        { label: "Custom · Your Color", hex: null, custom: true, img: "assets/reformer-bordeaux.jpg?v=20261219m", cfgModel: "classic", cfgFinish: "Custom · Your Color" }
      ];
    }
    if (product.id === "sculpt-aluminum-pro") {
      return [
        { label: "Brushed Aluminum", hex: "#B8BCC2", cfgModel: "aluminum", cfgFinish: "Natural Oak" },
        { label: "Matte Black", hex: "#161616", cfgModel: "aluminum", cfgFinish: "Matte Black" },
        { label: "Pure White", hex: "#F2F2EF", cfgModel: "aluminum", cfgFinish: "Pure White" },
        { label: "Custom · Your Color", hex: null, custom: true, cfgModel: "aluminum", cfgFinish: "Custom · Your Color" }
      ];
    }
    if (product.id === "sculpt-folding-reformer") {
      return [
        { label: "Natural Oak", hex: "#C9B396", cfgModel: "folding", cfgFinish: "Natural Oak" },
        { label: "Walnut", hex: "#5C4033", cfgModel: "folding", cfgFinish: "Walnut" },
        { label: "Pure White", hex: "#F2F2EF", cfgModel: "folding", cfgFinish: "Pure White" },
        { label: "Custom · Your Color", hex: null, custom: true, cfgModel: "folding", cfgFinish: "Custom · Your Color" }
      ];
    }
    if (product.id === "sculpt-tower-reformer") {
      return [
        { label: "Matte Black", hex: "#161616", img: "assets/reformer-noir.jpg?v=20261219k", cfgModel: "tower", cfgFinish: "Matte Black" },
        { label: "Natural Oak", hex: "#C9B396", cfgModel: "tower", cfgFinish: "Natural Oak" },
        { label: "Walnut", hex: "#5C4033", cfgModel: "tower", cfgFinish: "Walnut" },
        { label: "Custom · Your Color", hex: null, custom: true, img: "assets/reformer-tower-bordeaux.jpg?v=20261219k", cfgModel: "tower", cfgFinish: "Custom · Your Color" }
      ];
    }
    if (product.id === "sculpt-combo-cadillac") {
      return [
        { label: "Walnut", hex: "#5C4033", cfgModel: "cadillac", cfgFinish: "Walnut" },
        { label: "Natural Oak", hex: "#C9B396", cfgModel: "cadillac", cfgFinish: "Natural Oak" },
        { label: "Matte Black", hex: "#161616", cfgModel: "cadillac", cfgFinish: "Matte Black" },
        { label: "Custom · Your Color", hex: null, custom: true, cfgModel: "cadillac", cfgFinish: "Custom · Your Color" }
      ];
    }
    if (product.category === "megaformers") {
      return [
        { label: "Matte Black", hex: "#181818", img: product.image, cfgModel: "megaformer", cfgFinish: "Matte Black" },
        { label: "Custom · Your Color", hex: null, custom: true, img: "assets/megaformers/mega-bordeaux.jpg", cfgModel: "megaformer", cfgFinish: "Custom · Your Color" }
      ];
    }
    const apparatusSlugMap = {
      "sculpt-pilates-chair": "chair",
      "sculpt-ladder-barrel": "barrel",
      "part-sitting-box": "sitting-box",
      "part-jumpboard": "jumpboard"
    };
    if (apparatusSlugMap[product.id]) {
      const slug = apparatusSlugMap[product.id];
      return [
        { label: "Walnut", hex: "#5C4033", img: `assets/apparatus-${slug}.jpg` },
        { label: "Natural Oak", hex: "#C9B396", img: `assets/apparatus-${slug}-oak.jpg` },
        { label: "Pure White", hex: "#F2F2EF", img: `assets/apparatus-${slug}-white.jpg` },
        { label: "Matte Black", hex: "#161616", img: `assets/apparatus-${slug}-black.jpg` },
        { label: "Custom · Your Color", hex: null, custom: true, img: `assets/apparatus-${slug}-bordeaux.jpg` }
      ];
    }
    if (product.category === "props") {
      const base = (product.image || "").replace(/\.jpg(\?.*)?$/i, "");
      if (product.id === "prop-cork-block") {
        return [
          { label: "Natural Cork", hex: "#C8A47B", img: `${base}-beige.jpg?v=20261219i` },
          { label: "Espresso", hex: "#5C4336", img: `${base}-espresso.jpg?v=20261219i` },
          { label: "Matte Black", hex: "#181818", img: `${base}-black.jpg?v=20261219i` },
          { label: "Custom · Your Color", hex: null, custom: true, img: `${base}-custom.jpg?v=20261219i` }
        ];
      }
      return [
        { label: "Milky Beige", hex: "#DDD3C5", img: `${base}-beige.jpg?v=20261219i` },
        { label: "Espresso", hex: "#5C4336", img: `${base}-espresso.jpg?v=20261219i` },
        { label: "Matte Black", hex: "#181818", img: `${base}-black.jpg?v=20261219i` },
        { label: "Custom · Your Color", hex: null, custom: true, img: `${base}-custom.jpg?v=20261219i` }
      ];
    }
    return [];
  }

  function getConfigPreviewImage(modelKey, finish) {
    if (modelKey === "classic") {
      if (finish === "Walnut") return "assets/reformer-walnut.jpg?v=20261219m";
      if (finish === "Pure White") return "assets/reformer-white.jpg?v=20261219m";
      if (finish === "Matte Black") return "assets/reformer-black.jpg?v=20261219m";
      if (finish === "Custom · Your Color") return "assets/reformer-bordeaux.jpg?v=20261219m";
      return "assets/reformer-pro.jpg?v=20261219m";
    }
    if (modelKey === "tower") {
      if (finish === "Custom · Your Color") return "assets/reformer-tower-bordeaux.jpg?v=20261219k";
      return "assets/reformer-noir.jpg?v=20261219k";
    }
    if (modelKey === "megaformer") {
      if (finish === "Custom · Your Color") return "assets/megaformers/mega-bordeaux.jpg";
      return (CONFIG_MODELS.megaformer && CONFIG_MODELS.megaformer.image) || "assets/megaformers/mega-s3.jpg";
    }
    const m = CONFIG_MODELS[modelKey] || CONFIG_MODELS.classic;
    return m.image;
  }

  const STUDIO_COLOR_KEY = "sculpt_studio_color";

  function syncApparatusStudioColor(colorLabel) {
    if (!colorLabel) return;
    const syncCards = document.querySelectorAll("[data-sync-studio-color]");
    syncCards.forEach((card) => {
      const swatches = Array.from(card.querySelectorAll("[data-swatch-btn]"));
      const matchBtn =
        swatches.find((b) => (b.getAttribute("data-swatch-label") || "") === colorLabel) ||
        swatches.find((b) => b.classList.contains("swatch-btn-custom")) ||
        null;

      if (matchBtn) {
        swatches.forEach((b) => {
          const active = b === matchBtn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", String(active));
        });
        const matchImg = matchBtn.getAttribute("data-swatch-img") || "";
        if (matchImg) {
          card.setAttribute("data-selected-img", matchImg);
          const imgEl = card.querySelector(".card-main-img, .visual-card-media img");
          if (imgEl && imgEl.getAttribute("src") !== matchImg) {
            imgEl.src = matchImg;
            const titleEl = card.querySelector(".card-title");
            imgEl.alt = `${titleEl ? titleEl.textContent : "SCULPT SUPPLY"} in ${colorLabel}`;
          }
        }
      }

      card.setAttribute("data-selected-color", colorLabel);
      const finishNameEl = card.querySelector(".card-finish-name");
      if (finishNameEl) finishNameEl.textContent = colorLabel;

      const chip = card.querySelector(".studio-match-chip");
      const chipColor = card.querySelector(".studio-match-color");
      if (chip && chipColor) {
        chipColor.textContent = `${colorLabel} · Alle kleuren mogelijk`;
        chip.hidden = false;
      }
    });
  }

  function saveStudioColor(colorLabel) {
    if (!colorLabel) return;
    try {
      window.localStorage.setItem(STUDIO_COLOR_KEY, colorLabel);
    } catch (_) {}
    syncApparatusStudioColor(colorLabel);
  }

  function getSpaceAdvice(qty) {
    const n = Math.max(1, Number(qty) || 1);
    const minM2 = Math.max(18, Math.round(n * 7.5));
    const idealM2 = Math.max(24, Math.round(n * 9.5));
    return `Richtlijn ruimte: circa ${minM2} tot ${idealM2} m² inclusief looppaden, entree en instructeurruimte.`;
  }

  const state = {
    filter: "props",
    cfg: {
      mode: "buy", // "buy" or "rent"
      qty: 8,
      customQtyActive: false,
      model: "classic",
      finish: "Walnut",
      branding: true,
      install: true,
      jumpbox: true,
      props: true,
      apparatus: false,
      spares: false
    },
    cart: [],
    specModalProduct: null,
    specModalQty: 1,
    specModalColor: "",
    specModalImage: "",
    brandPreview: "",
    lastConfirmationText: ""
  };

  const formatEUR = (amount) => {
    const rounded = Math.round(amount);
    return "€" + rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  };

  // DOM Elements
  const headerBadge = document.getElementById("header-badge-count");
  const openDrawerBtn = document.getElementById("open-drawer-btn");
  const headerCtaBtn = document.getElementById("header-cta-btn");
  const oemDrawerBtn = document.getElementById("oem-drawer-btn");
  const bottomDrawerBtn = document.getElementById("bottom-drawer-btn");
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileNav = document.getElementById("mobile-nav");
  const mobileCtaBtn = document.getElementById("mobile-cta-btn");

  const catalogGrid = document.getElementById("catalog-grid");
  const filterTabs = document.querySelectorAll(".filter-tab");

  // Configurator Elements
  const modeBtns = document.querySelectorAll("[data-cfg-mode]");
  const qtyPills = document.querySelectorAll("[data-cfg-qty]");
  const qtyOtherBtn = document.getElementById("cfg-qty-other-btn");
  const customQtyWrap = document.getElementById("custom-qty-wrap");
  const customQtyInput = document.getElementById("cfg-custom-qty-input");
  const modelOptions = document.querySelectorAll("[data-cfg-model]");
  const modelPriceLabels = document.querySelectorAll("[data-model-price]");
  const finishPills = document.querySelectorAll("[data-cfg-finish]");

  const addonBranding = document.getElementById("addon-branding");
  const addonInstall = document.getElementById("addon-install");
  const addonInstallPrice = document.getElementById("addon-install-price");
  const addonJumpbox = document.getElementById("addon-jumpbox");
  const addonProps = document.getElementById("addon-props");
  const addonApparatus = document.getElementById("addon-apparatus");
  const addonSpares = document.getElementById("addon-spares");
  const cfgSpaceHint = document.getElementById("cfg-space-hint");

  const sumPreviewImg = document.getElementById("sum-preview-img");
  const sumPreviewTag = document.getElementById("sum-preview-tag");
  const sumTitle = document.getElementById("sum-title");
  const sumFinish = document.getElementById("sum-finish");
  const sumDiscountPill = document.getElementById("sum-discount-pill");
  const sumLines = document.getElementById("sum-lines");
  const sumDiscountRow = document.getElementById("sum-discount-row");
  const sumDiscountLabel = document.getElementById("sum-discount-label");
  const sumDiscountVal = document.getElementById("sum-discount-val");
  const sumTotalLabel = document.getElementById("sum-total-label");
  const sumTotal = document.getElementById("sum-total");
  const sumVat = document.getElementById("sum-vat");
  const sumLeadtime = document.getElementById("sum-leadtime");
  const addBundleBtn = document.getElementById("add-bundle-btn");

  // Modal Elements
  const specBackdrop = document.getElementById("spec-modal-backdrop");
  const specModal = document.getElementById("spec-modal");
  const specClose = document.getElementById("spec-modal-close");
  const specCat = document.getElementById("spec-modal-cat");
  const specTitle = document.getElementById("spec-modal-title");
  const specImg = document.getElementById("spec-modal-img");
  const specLogoWrap = document.getElementById("spec-modal-logo");
  const specLogoText = document.getElementById("spec-modal-logo-text");
  const studioBrandInput = document.getElementById("studio-brand-input");
  const studioBrandReset = document.getElementById("studio-brand-reset");
  const specPrice = document.getElementById("spec-modal-price");
  const specUnit = document.getElementById("spec-modal-unit");
  const specDesc = document.getElementById("spec-modal-desc");
  const specTable = document.getElementById("spec-modal-list");
  const specCustom = document.getElementById("spec-modal-custom");
  const specColors = document.getElementById("spec-modal-colors");
  const specQtyDec = document.getElementById("spec-qty-dec");
  const specQtyInc = document.getElementById("spec-qty-inc");
  const specQtyVal = document.getElementById("spec-qty-val");
  const specAddBtn = document.getElementById("spec-modal-add");

  // Drawer Elements
  const drawerBackdrop = document.getElementById("drawer-backdrop");
  const drawer = document.getElementById("quote-drawer");
  const closeDrawerBtn = document.getElementById("close-drawer-btn");
  const drawerEmpty = document.getElementById("drawer-empty");
  const emptyGoConfig = document.getElementById("empty-go-config");
  const drawerList = document.getElementById("drawer-list");
  const drawerTotals = document.getElementById("drawer-totals");
  const drawerSubtotal = document.getElementById("drawer-subtotal");
  const drawerVat = document.getElementById("drawer-vat");
  const drawerGrand = document.getElementById("drawer-grand");
  const copySummaryBtn = document.getElementById("copy-summary-btn");
  const clearListBtn = document.getElementById("clear-list-btn");

  const quoteForm = document.getElementById("quote-form");
  const formWrap = document.getElementById("drawer-form-wrap");
  const formError = document.getElementById("form-error");
  const confirmationBox = document.getElementById("drawer-confirmation");
  const confirmRefNum = document.getElementById("confirm-ref-num");
  const confirmSummaryText = document.getElementById("confirm-summary-text");
  const confirmCopyBtn = document.getElementById("confirm-copy-btn");
  const confirmResetBtn = document.getElementById("confirm-reset-btn");

  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3000);
  }

  /* ---- LOGO HOME UX: CLOSE ALL OVERLAYS, CLEAR HASH, SCROLL TO TOP ---- */
  function closeMobileMenu() {
    mobileNav.hidden = true;
    mobileMenuBtn.setAttribute("aria-expanded", "false");
  }

  function closeSpecModal() {
    specBackdrop.hidden = true;
    specModal.hidden = true;
    document.body.style.overflow = "";
  }

  function openDrawer() {
    closeMobileMenu();
    closeSpecModal();
    const qStudio = document.getElementById("q-studio");
    if (qStudio && !qStudio.value.trim() && state.brandPreview.trim()) {
      qStudio.value = state.brandPreview.trim();
    }
    drawerBackdrop.hidden = false;
    drawer.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeDrawer() {
    drawerBackdrop.hidden = true;
    drawer.hidden = true;
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-brand-home]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      closeMobileMenu();
      closeSpecModal();
      closeDrawer();
      if (window.location.hash) {
        try {
          window.history.replaceState(null, "", window.location.pathname + window.location.search);
        } catch {}
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  /* ---- CONFIGURATOR CALCULATION (BUY & RENT + CUSTOM QTY 1-50) ---- */
  function computeConfig() {
    const isRent = state.cfg.mode === "rent";
    const qty = Math.max(1, Math.min(50, Number(state.cfg.qty) || 1));
    const model = CONFIG_MODELS[state.cfg.model] || CONFIG_MODELS.classic;
    const finish = state.cfg.finish;

    const machinesSub = isRent ? qty * model.rentPrice : qty * model.price;
    const jumpboxSub = state.cfg.jumpbox ? qty * 265 : 0;
    const propsSub = state.cfg.props ? qty * 185 : 0;
    const apparatusSub = state.cfg.apparatus ? 2380 : 0;
    const sparesSub = state.cfg.spares ? 295 : 0;
    const installIncluded = qty >= 6;
    const installSub = state.cfg.install ? (installIncluded ? 0 : 490) : 0;

    if (isRent) {
      const oneTimeExtras = jumpboxSub + propsSub + apparatusSub + sparesSub + installSub;
      return {
        isRent: true,
        qty,
        model,
        finish,
        machinesSub,
        jumpboxSub,
        propsSub,
        apparatusSub,
        sparesSub,
        installIncluded,
        installSub,
        discountRate: 0,
        discountAmount: 0,
        monthlyTotal: machinesSub,
        oneTimeExtras,
        totalExcl: machinesSub,
        vat: Math.round(machinesSub * 0.21),
        totalIncl: Math.round(machinesSub * 1.21)
      };
    }

    const discountRate = qty >= 10 ? 0.1 : qty >= 6 ? 0.05 : 0;
    const discountable = machinesSub + jumpboxSub + propsSub;
    const discountAmount = Math.round(discountable * discountRate);
    const gross = machinesSub + jumpboxSub + propsSub + apparatusSub + sparesSub + installSub;
    const totalExcl = gross - discountAmount;
    const vat = Math.round(totalExcl * 0.21);
    const totalIncl = totalExcl + vat;

    return {
      isRent: false,
      qty,
      model,
      finish,
      machinesSub,
      jumpboxSub,
      propsSub,
      apparatusSub,
      sparesSub,
      installIncluded,
      installSub,
      discountRate,
      discountAmount,
      monthlyTotal: 0,
      oneTimeExtras: 0,
      totalExcl,
      vat,
      totalIncl
    };
  }

  function renderConfigurator() {
    const c = computeConfig();

    // Update model card price labels live for Kopen vs Huren
    modelPriceLabels.forEach((span) => {
      const key = span.getAttribute("data-model-price");
      const m = CONFIG_MODELS[key];
      if (!m) return;
      span.textContent = c.isRent ? `${formatEUR(m.rentPrice)} / mnd` : `${formatEUR(m.price)} / st`;
    });

    cfgSpaceHint.textContent = getSpaceAdvice(c.qty);
    addonInstallPrice.textContent = c.installIncluded ? "Op aanvraag" : "+€490";

    const previewSrc = getConfigPreviewImage(state.cfg.model, c.finish);
    if (sumPreviewImg.getAttribute("src") !== previewSrc) {
      sumPreviewImg.src = previewSrc;
    }
    sumPreviewImg.alt = `${c.model.name} (${c.finish})`;
    sumPreviewTag.textContent = `${c.model.shortTag} · ${c.isRent ? "HUUR" : "KOPEN"}`;

    sumTitle.textContent = `${c.qty}× ${c.model.name}`;
    sumFinish.textContent = `Afwerking: ${c.finish}${state.cfg.branding ? " · Incl. Full Studio Branding" : ""}`;

    if (c.isRent) {
      sumDiscountPill.textContent = "FLEXIBEL / LEASE";
      sumDiscountPill.hidden = false;
    } else if (c.discountRate > 0) {
      sumDiscountPill.textContent = `${Math.round(c.discountRate * 100)}% STAFFEL`;
      sumDiscountPill.hidden = false;
    } else {
      sumDiscountPill.hidden = true;
    }

    const lines = [];
    if (c.isRent) {
      lines.push([`${c.qty}× ${c.model.name} (${formatEUR(c.model.rentPrice)}/mnd)`, `${formatEUR(c.machinesSub)}/mnd`]);
    } else {
      lines.push([`${c.qty}× ${c.model.name} (${formatEUR(c.model.price)}/st)`, formatEUR(c.machinesSub)]);
    }
    if (state.cfg.branding) {
      lines.push(["Full Studio Branding (eigen logo)", "Op maat"]);
    }
    if (state.cfg.install) {
      lines.push(["A tot Z opbouw, indeling & plaatsing", c.installIncluded ? "Op aanvraag" : formatEUR(c.installSub)]);
    }
    if (state.cfg.jumpbox) {
      lines.push([`${c.qty}× Jumpboard & Sitting Box${c.isRent ? " (eenmalig)" : ""}`, formatEUR(c.jumpboxSub)]);
    }
    if (state.cfg.props) {
      lines.push([`${c.qty}× Branded Prop- & Grip-Socks Pakket${c.isRent ? " (eenmalig)" : ""}`, formatEUR(c.propsSub)]);
    }
    if (state.cfg.apparatus) {
      lines.push([`Wunda Chair + Ladder Barrel${c.isRent ? " (eenmalig)" : ""}`, formatEUR(c.apparatusSub)]);
    }
    if (state.cfg.spares) {
      lines.push([`Reserve Veren, Straps & Cleaner${c.isRent ? " (eenmalig)" : ""}`, formatEUR(c.sparesSub)]);
    }

    sumLines.innerHTML = lines
      .map(([label, val]) => `<div class="summary-line"><span>${label}</span><strong>${val}</strong></div>`)
      .join("");

    if (!c.isRent && c.discountAmount > 0) {
      sumDiscountRow.hidden = false;
      sumDiscountLabel.textContent = `Staffelkorting (${Math.round(c.discountRate * 100)}%)`;
      sumDiscountVal.textContent = `-${formatEUR(c.discountAmount)}`;
    } else {
      sumDiscountRow.hidden = true;
    }

    if (c.isRent) {
      sumTotalLabel.textContent = "Indicatie huur per maand excl. btw";
      sumTotal.textContent = `${formatEUR(c.monthlyTotal)}/mnd`;
      sumVat.textContent = c.oneTimeExtras > 0
        ? `Flexibel of lease · Opties eenmalig ${formatEUR(c.oneTimeExtras)} excl. btw`
        : "Indicatie huur per maand excl. btw · Flexibel of lease";
      sumLeadtime.textContent = "Levertijd: 3 tot 6 weken";
      addBundleBtn.textContent = "Voeg huurpakket toe aan lijst";
    } else {
      sumTotalLabel.textContent = "Indicatie excl. btw";
      sumTotal.textContent = formatEUR(c.totalExcl);
      sumVat.textContent = `${formatEUR(c.totalIncl)} incl. 21% btw`;
      sumLeadtime.textContent = c.qty >= 10 || state.cfg.branding ? "Levertijd: 5 tot 7 weken" : "Levertijd: 3 tot 5 weken";
      addBundleBtn.textContent = "Voeg pakket toe aan lijst";
    }
  }

  /* ---- CATALOG RENDERING (COHESIVE SINGLE-PRODUCT STUDIO PHOTOS + COLOR & QTY CONTROLS) ---- */
  function renderSwatchesHtml(swatches, productName) {
    if (!swatches.length) return "";
    return swatches.map((sw, idx) => `
      <button
        type="button"
        class="swatch-btn${sw.custom ? " swatch-btn-custom" : ""}${idx === 0 ? " is-active" : ""}"
        ${sw.hex ? `style="--sw:${sw.hex}"` : ""}
        title="${sw.custom ? "Eigen studio-kleur (alle kleuren mogelijk)" : sw.label}"
        aria-label="${sw.label} voor ${productName}"
        aria-pressed="${idx === 0 ? "true" : "false"}"
        data-swatch-btn
        data-swatch-label="${sw.label}"
        ${sw.img ? `data-swatch-img="${sw.img}"` : ""}
        ${sw.cfgModel ? `data-config-model="${sw.cfgModel}"` : ""}
        ${sw.cfgFinish ? `data-config-finish="${sw.cfgFinish}"` : ""}
      ></button>
    `).join("");
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getBrandPreviewLabel() {
    const cleaned = (state.brandPreview || "").trim();
    return cleaned ? cleaned.toUpperCase() : "YOUR LOGO";
  }

  function syncPropBrandOverlays() {
    const hasCustom = Boolean((state.brandPreview || "").trim());
    const label = getBrandPreviewLabel();
    document.querySelectorAll("#catalog-grid .prop-logo-overlay").forEach((wrap) => {
      wrap.classList.toggle("is-custom-brand", hasCustom);
      const mark = wrap.querySelector(".prop-logo-mark");
      if (mark) mark.textContent = label;
    });
    if (specLogoWrap && specLogoText) {
      specLogoWrap.classList.toggle("is-custom-brand", hasCustom);
      specLogoText.textContent = label;
    }
    if (studioBrandReset) {
      studioBrandReset.hidden = !hasCustom;
    }
  }

  function renderCatalog() {
    const items = state.filter === "all"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === state.filter);
    const hasCustomBrand = Boolean((state.brandPreview || "").trim());
    const brandLabel = escapeHtml(getBrandPreviewLabel());

    catalogGrid.innerHTML = items.map((p) => {
      const swatches = getProductSwatches(p);
      const defaultColor = swatches.length ? swatches[0].label : "";
      const isProp = p.category === "props";
      const isStudioCutout = isProp || p.category === "reformers" || p.category === "megaformers" || p.id === "sculpt-pilates-chair" || p.id === "sculpt-ladder-barrel" || p.id === "part-sitting-box" || p.id === "part-jumpboard";
      return `
      <article class="visual-card${isProp ? " is-prop-card" : ""}" data-product-id="${p.id}" data-selected-color="${defaultColor}" data-selected-img="${p.image}">
        <button type="button" class="visual-card-media${isStudioCutout ? " is-studio-cutout" : ""}" data-spec-id="${p.id}" aria-label="Specificaties ${p.name}">
          <img src="${p.image}" alt="${p.name}" class="card-main-img" loading="lazy">
          ${isProp ? `<span class="prop-logo-overlay${hasCustomBrand ? " is-custom-brand" : ""}" aria-hidden="true"><span class="prop-logo-mark">${brandLabel}</span></span>` : ""}
          
          ${p.rentPrice ? `<span class="card-rent-pill">Kopen / ${formatEUR(p.rentPrice)} mnd</span>` : ""}
        </button>
        <div class="visual-card-body">
          <h3 class="card-title">${p.name}</h3>
          <p class="card-price"><strong>${formatEUR(p.price)}</strong> <span>${p.unit}</span></p>
          ${swatches.length ? `
          <div class="prop-color-block">
            <div class="swatch-row prop-swatch-row" role="group" aria-label="Kies kleur voor ${p.name}">
              ${renderSwatchesHtml(swatches, p.name)}
            </div>
            <p class="prop-color-label">
              <strong class="card-finish-name">${defaultColor}</strong>
              <span> · alle kleuren mogelijk</span>
            </p>
          </div>
          ` : `<p class="prop-card-variant">${p.variant}</p>`}
          ${isProp ? `
          <div class="prop-order-row">
            <div class="card-qty-stepper" aria-label="Aantal voor ${p.name}">
              <button type="button" class="card-qty-btn" data-card-qty-dec aria-label="Minder">&minus;</button>
              <input type="number" class="card-qty-input" value="1" min="1" max="500" inputmode="numeric" aria-label="Aantal">
              <button type="button" class="card-qty-btn" data-card-qty-inc aria-label="Meer">+</button>
            </div>
            <button type="button" class="btn btn-dark btn-xs card-add-btn" data-add-id="${p.id}">+ Lijst</button>
          </div>
          <button type="button" class="btn btn-link-subtle btn-xs prop-specs-link" data-spec-id="${p.id}">Specificaties &amp; logo</button>
          ` : `
          <div class="card-actions-compact">
            <button type="button" class="btn btn-dark btn-xs" data-add-id="${p.id}">+ Lijst</button>
            <button type="button" class="btn btn-link-subtle btn-xs" data-spec-id="${p.id}">Specs</button>
          </div>
          `}
        </div>
      </article>
    `;
    }).join("");
  }

  /* ---- QUOTE / ORDER LIST ---- */
  function getCartTotals() {
    let subtotal = 0;
    let count = 0;
    state.cart.forEach((item) => {
      subtotal += item.unitPrice * item.qty;
      count += item.qty;
    });
    const vat = Math.round(subtotal * 0.21);
    return { subtotal, vat, grand: subtotal + vat, count };
  }

  function addToCart(item) {
    const existing = state.cart.find((x) => x.key === item.key);
    if (existing) {
      existing.qty += item.qty;
    } else {
      state.cart.push({ ...item });
    }
    renderCart();
  }

  function addProductById(productId, qty = 1, options = {}) {
    const p = PRODUCTS.find((x) => x.id === productId);
    if (!p) return;
    const safeQty = Math.max(1, Math.min(500, parseInt(qty, 10) || 1));
    const color = options.color ? String(options.color).trim() : "";
    const image = options.image || p.image;
    const key = color ? `${p.id}::${color}` : p.id;
    const metaParts = [];
    if (color) metaParts.push(`Kleur: ${color}`);
    metaParts.push(p.sku);
    metaParts.push(`${formatEUR(p.price)} ${p.unit}`);
    addToCart({
      key,
      title: p.name,
      meta: metaParts.join(" · "),
      image,
      unitPrice: p.price,
      qty: safeQty
    });
    const colorTag = color ? ` (${color})` : "";
    showToast(`${safeQty}× ${p.name}${colorTag} toegevoegd aan je offertelijst.`);
  }

  function addConfiguredBundle() {
    const c = computeConfig();
    const extras = [`Finish: ${c.finish}`];
    if (state.cfg.branding) extras.push("Full Studio Branding");
    if (state.cfg.install) extras.push(c.installIncluded ? "A tot Z opbouw inbegrepen" : "A tot Z opbouw");
    if (state.cfg.jumpbox) extras.push(`${c.qty}× jumpboard & box`);
    if (state.cfg.props) extras.push(`${c.qty}× branded props & socks`);
    if (state.cfg.apparatus) extras.push("Chair + Ladder Barrel");
    if (state.cfg.spares) extras.push("reservekit");
    if (!c.isRent && c.discountRate > 0) extras.push(`${Math.round(c.discountRate * 100)}% staffel`);

    const prefix = c.isRent ? "[HUUR] " : "";
    const metaSuffix = c.isRent
      ? `Indicatie ${formatEUR(c.monthlyTotal)}/mnd excl. btw` + (c.oneTimeExtras > 0 ? ` (+ ${formatEUR(c.oneTimeExtras)} opties eenmalig)` : "")
      : `Aanschaf excl. btw`;

    const bundleKey = `bundle-${c.isRent ? "rent" : "buy"}-${c.qty}-${state.cfg.model}-${c.finish}-${Number(state.cfg.branding)}${Number(state.cfg.install)}${Number(state.cfg.jumpbox)}${Number(state.cfg.props)}${Number(state.cfg.apparatus)}${Number(state.cfg.spares)}`;
    addToCart({
      key: bundleKey,
      title: `${prefix}Studiopakket: ${c.qty}× ${c.model.name}`,
      meta: `${metaSuffix} · ${extras.join(" · ")}`,
      image: getConfigPreviewImage(state.cfg.model, c.finish),
      unitPrice: c.totalExcl,
      qty: 1
    });
    showToast(`${prefix}Studiopakket toegevoegd aan je offertelijst.`);
    openDrawer();
  }

  function renderCart() {
    const { subtotal, vat, grand, count } = getCartTotals();
    headerBadge.textContent = String(count);

    if (state.cart.length === 0) {
      drawerEmpty.hidden = false;
      drawerList.innerHTML = "";
      drawerTotals.hidden = true;
      return;
    }

    drawerEmpty.hidden = true;
    drawerTotals.hidden = false;

    drawerList.innerHTML = state.cart.map((item, idx) => `
      <div class="drawer-item">
        ${item.image ? `<img class="drawer-item-img" src="${item.image}" alt="${item.title}">` : `<div class="drawer-item-img"></div>`}
        <div class="drawer-item-info">
          <h5>${item.title}</h5>
          <p class="drawer-item-meta">${item.meta}</p>
          <div class="drawer-item-controls">
            <div class="mini-qty">
              <button type="button" data-dec-idx="${idx}" aria-label="Aantal verlagen">&minus;</button>
              <span>${item.qty}</span>
              <button type="button" data-inc-idx="${idx}" aria-label="Aantal verhogen">+</button>
            </div>
            <span class="drawer-item-price">${formatEUR(item.unitPrice * item.qty)}</span>
            <button type="button" class="drawer-remove" data-remove-idx="${idx}" aria-label="Verwijder ${item.title}">Verwijder</button>
          </div>
        </div>
      </div>
    `).join("");

    drawerSubtotal.textContent = formatEUR(subtotal);
    drawerVat.textContent = formatEUR(vat);
    drawerGrand.textContent = formatEUR(grand);
  }

  function buildPlainSummary(extraContact = null) {
    const { subtotal, vat, grand } = getCartTotals();
    const lines = ["SCULPT SUPPLY | B2B OFFERTE-OVERZICHT", ""];
    if (state.cart.length === 0) {
      lines.push("Selectie: Algemene studio-aanvraag / Full Studio Branding advies");
    } else {
      lines.push("Geselecteerde artikelen (indicatie excl. btw):");
      state.cart.forEach((item) => {
        lines.push(`- ${item.qty}x ${item.title}: ${formatEUR(item.unitPrice * item.qty)} (${item.meta})`);
      });
      lines.push("");
      lines.push(`Subtotaal excl. btw: ${formatEUR(subtotal)}`);
      lines.push(`Btw (21%): ${formatEUR(vat)}`);
      lines.push(`Totaal incl. btw: ${formatEUR(grand)}`);
    }
    if (state.brandPreview && state.brandPreview.trim()) {
      lines.push(`Custom studio logo op props: ${state.brandPreview.trim().toUpperCase()}`);
    }
    if (extraContact) {
      lines.push("");
      lines.push(`Referentie: ${extraContact.ref}`);
      lines.push(`Studio / Bedrijf: ${extraContact.studio}`);
      if (extraContact.name) lines.push(`Contactpersoon: ${extraContact.name}`);
      lines.push(`E-mail: ${extraContact.email}`);
      lines.push(`Telefoon / WhatsApp: ${extraContact.phone}`);
      lines.push(`Planning: ${extraContact.timeline}`);
      if (extraContact.notes) lines.push(`Wensen: ${extraContact.notes}`);
    }
    return lines.join("\n");
  }

  async function copyToClipboard(text, successMsg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMsg);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch {}
      document.body.removeChild(ta);
      showToast(successMsg);
    }
  }

  /* ---- QUICK-SPEC MODAL ---- */
  function openSpecModal(productId, initialColor = "", initialImage = "") {
    const p = PRODUCTS.find((x) => x.id === productId);
    if (!p) return;
    const swatches = getProductSwatches(p);
    const matched = swatches.find((s) => s.label === initialColor) || swatches[0] || null;
    state.specModalProduct = p;
    state.specModalQty = 1;
    state.specModalColor = matched ? matched.label : (initialColor || "");
    state.specModalImage = initialImage || (matched && matched.img) || p.image;

    specCat.textContent = `${p.categoryLabel.toUpperCase()} · ${p.sku}`;
    specTitle.textContent = p.name;
    specImg.src = state.specModalImage;
    specImg.alt = state.specModalColor ? `${p.name} in ${state.specModalColor}` : p.name;
    if (specLogoWrap && specLogoText) {
      const isPropModal = p.category === "props";
      specLogoWrap.hidden = !isPropModal;
      specLogoWrap.classList.toggle("is-custom-brand", Boolean((state.brandPreview || "").trim()));
      specLogoText.textContent = getBrandPreviewLabel();
    }
    specPrice.textContent = formatEUR(p.price);
    specUnit.textContent = p.rentPrice ? `${p.unit} · of ${formatEUR(p.rentPrice)}/mnd huur` : p.unit;
    specDesc.textContent = p.summary;
    specCustom.textContent = p.customNote;
    specQtyVal.textContent = "1";
    specTable.innerHTML = p.specs
      .map(([k, v]) => `<div class="spec-table-row"><dt>${k}</dt><dd>${v}</dd></div>`)
      .join("");

    if (specColors) {
      if (swatches.length) {
        specColors.hidden = false;
        specColors.innerHTML = `
          <div class="spec-color-head">
            <span>Kleur: <strong id="spec-color-label">${state.specModalColor}</strong></span>
            ${p.category === "props" ? `<span class="spec-color-note">Alle studio-kleuren mogelijk</span>` : ""}
          </div>
          <div class="swatch-row spec-swatch-row" role="group" aria-label="Kies kleur">
            ${swatches.map((sw) => {
              const isAct = sw.label === state.specModalColor;
              return `
                <button
                  type="button"
                  class="swatch-btn${sw.custom ? " swatch-btn-custom" : ""}${isAct ? " is-active" : ""}"
                  ${sw.hex ? `style="--sw:${sw.hex}"` : ""}
                  title="${sw.custom ? "Eigen studio-kleur (alle kleuren mogelijk)" : sw.label}"
                  aria-label="${sw.label}"
                  aria-pressed="${isAct ? "true" : "false"}"
                  data-modal-swatch
                  data-swatch-label="${sw.label}"
                  ${sw.img ? `data-swatch-img="${sw.img}"` : ""}
                ></button>
              `;
            }).join("")}
          </div>
        `;
      } else {
        specColors.hidden = true;
        specColors.innerHTML = "";
      }
    }

    specBackdrop.hidden = false;
    specModal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  /* ---- EVENT BINDINGS ---- */
  // Kopen / Huren segmented toggle
  modeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.cfg.mode = btn.dataset.cfgMode;
      modeBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-checked", String(active));
      });
      renderConfigurator();
    });
  });

  // Preset qty pills
  qtyPills.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.cfg.qty = Number(btn.dataset.cfgQty);
      state.cfg.customQtyActive = false;
      customQtyWrap.hidden = true;
      qtyPills.forEach((p) => {
        const active = p === btn;
        p.classList.toggle("is-active", active);
        p.setAttribute("aria-checked", String(active));
      });
      qtyOtherBtn.classList.remove("is-active");
      qtyOtherBtn.setAttribute("aria-checked", "false");
      renderConfigurator();
    });
  });

  // Custom "Anders" qty pill + numeric input (1-50)
  qtyOtherBtn.addEventListener("click", () => {
    state.cfg.customQtyActive = true;
    qtyPills.forEach((p) => {
      p.classList.remove("is-active");
      p.setAttribute("aria-checked", "false");
    });
    qtyOtherBtn.classList.add("is-active");
    qtyOtherBtn.setAttribute("aria-checked", "true");
    customQtyWrap.hidden = false;
    const val = Math.max(1, Math.min(50, Number(customQtyInput.value) || 7));
    customQtyInput.value = String(val);
    state.cfg.qty = val;
    renderConfigurator();
    customQtyInput.focus();
  });

  customQtyInput.addEventListener("input", () => {
    const raw = parseInt(customQtyInput.value, 10);
    if (!Number.isNaN(raw)) {
      state.cfg.qty = Math.max(1, Math.min(50, raw));
      renderConfigurator();
    }
  });

  customQtyInput.addEventListener("blur", () => {
    const val = Math.max(1, Math.min(50, parseInt(customQtyInput.value, 10) || 1));
    customQtyInput.value = String(val);
    state.cfg.qty = val;
    renderConfigurator();
  });

  // Model photo cards
  modelOptions.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.cfg.model = btn.dataset.cfgModel;
      modelOptions.forEach((m) => {
        const active = m === btn;
        m.classList.toggle("is-active", active);
        m.setAttribute("aria-checked", String(active));
      });
      renderConfigurator();
    });
  });

  // Finish pills
  finishPills.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.cfg.finish = btn.dataset.cfgFinish;
      finishPills.forEach((f) => {
        const active = f === btn;
        f.classList.toggle("is-active", active);
        f.setAttribute("aria-checked", String(active));
      });
      saveStudioColor(state.cfg.finish);
      renderConfigurator();
    });
  });

  // Add-ons
  addonBranding.addEventListener("change", () => { state.cfg.branding = addonBranding.checked; renderConfigurator(); });
  addonInstall.addEventListener("change", () => { state.cfg.install = addonInstall.checked; renderConfigurator(); });
  addonJumpbox.addEventListener("change", () => { state.cfg.jumpbox = addonJumpbox.checked; renderConfigurator(); });
  addonProps.addEventListener("change", () => { state.cfg.props = addonProps.checked; renderConfigurator(); });
  addonApparatus.addEventListener("change", () => { state.cfg.apparatus = addonApparatus.checked; renderConfigurator(); });
  addonSpares.addEventListener("change", () => { state.cfg.spares = addonSpares.checked; renderConfigurator(); });

  addBundleBtn.addEventListener("click", addConfiguredBundle);

  // Filter tabs
  filterTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      state.filter = tab.dataset.filter;
      filterTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      renderCatalog();
    });
  });

  // Delegated product clicks (interactive color swatches, card qty steppers, add-to-list, specs)
  document.addEventListener("click", (e) => {
    const modalSw = e.target.closest("[data-modal-swatch]");
    if (modalSw) {
      const label = modalSw.getAttribute("data-swatch-label") || "";
      const img = modalSw.getAttribute("data-swatch-img") || "";
      state.specModalColor = label;
      if (img) {
        state.specModalImage = img;
        specImg.src = img;
        specImg.alt = `${state.specModalProduct ? state.specModalProduct.name : "Product"} in ${label}`;
      }
      const lblEl = document.getElementById("spec-color-label");
      if (lblEl) lblEl.textContent = label;
      if (specColors) {
        specColors.querySelectorAll("[data-modal-swatch]").forEach((b) => {
          const active = b === modalSw;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", String(active));
        });
      }
      return;
    }

    const megaPill = e.target.closest("[data-mega-model-pill]");
    if (megaPill) {
      const card = megaPill.closest("[data-mega-card]");
      if (card) {
        const modelId = megaPill.getAttribute("data-model-id") || "sculpt-mega-s3";
        const modelName = megaPill.getAttribute("data-model-name") || "SCULPT Megaformer S3";
        const modelSub = megaPill.getAttribute("data-model-sub") || "";
        const modelPrice = Number(megaPill.getAttribute("data-model-price") || 4590);
        const modelRent = Number(megaPill.getAttribute("data-model-rent") || 165);
        const modelImg = megaPill.getAttribute("data-model-img") || "assets/megaformers/mega-s3.jpg";

        card.querySelectorAll("[data-mega-model-pill]").forEach((p) => {
          const active = p === megaPill;
          p.classList.toggle("is-active", active);
          p.setAttribute("aria-pressed", String(active));
        });

        card.setAttribute("data-card-product", modelId);
        card.setAttribute("data-mega-model-img", modelImg);
        card.setAttribute("data-selected-img", modelImg);
        card.setAttribute("data-selected-color", "Matte Black");

        const titleEl = card.querySelector(".card-title");
        if (titleEl) titleEl.textContent = modelName;
        const subEl = card.querySelector(".mega-model-sub");
        if (subEl) subEl.textContent = modelSub;
        const priceEl = card.querySelector(".mega-price-val");
        if (priceEl) priceEl.textContent = formatEUR(modelPrice);
        const rentEl = card.querySelector(".mega-rent-val");
        if (rentEl) rentEl.textContent = `· ${formatEUR(modelRent)}/mnd huur`;

        const imgEl = card.querySelector(".card-main-img");
        if (imgEl && imgEl.getAttribute("src") !== modelImg) {
          imgEl.classList.add("is-swapping");
          imgEl.src = modelImg;
          imgEl.alt = `${modelName} in Matte Black`;
          window.setTimeout(() => imgEl.classList.remove("is-swapping"), 180);
        }

        const blackSw = card.querySelector("[data-mega-black-swatch]");
        if (blackSw) {
          blackSw.setAttribute("data-swatch-img", modelImg);
          card.querySelectorAll("[data-swatch-btn]").forEach((b) => {
            const active = b === blackSw;
            b.classList.toggle("is-active", active);
            b.setAttribute("aria-pressed", String(active));
          });
        }

        const finishNameEl = card.querySelector(".card-finish-name");
        if (finishNameEl) finishNameEl.textContent = "Matte Black";

        const mediaBtn = card.querySelector(".visual-card-media[data-spec-id]");
        if (mediaBtn) {
          mediaBtn.setAttribute("data-spec-id", modelId);
          mediaBtn.setAttribute("aria-label", `Specificaties ${modelName}`);
        }
        const addBtn = card.querySelector("[data-add-id]");
        if (addBtn) addBtn.setAttribute("data-add-id", modelId);
        const specBtn = card.querySelector(".card-actions-compact [data-spec-id]");
        if (specBtn) specBtn.setAttribute("data-spec-id", modelId);
        const cfgBtn = card.querySelector("[data-select-config]");
        if (cfgBtn) cfgBtn.setAttribute("data-select-config", "megaformer|Matte Black");

        if (CONFIG_MODELS.megaformer) {
          CONFIG_MODELS.megaformer.name = modelName;
          CONFIG_MODELS.megaformer.unitPrice = modelPrice;
          CONFIG_MODELS.megaformer.rentPrice = modelRent;
          CONFIG_MODELS.megaformer.image = modelImg;
        }
      }
      return;
    }

    const cardSw = e.target.closest("[data-swatch-btn]");
    if (cardSw) {
      const card = cardSw.closest(".visual-card");
      if (card) {
        const label = cardSw.getAttribute("data-swatch-label") || "";
        const img = cardSw.getAttribute("data-swatch-img") || "";
        const cfgModel = cardSw.getAttribute("data-config-model") || "";
        const cfgFinish = cardSw.getAttribute("data-config-finish") || "";

        card.setAttribute("data-selected-color", label);
        if (img) {
          card.setAttribute("data-selected-img", img);
          const imgEl = card.querySelector(".card-main-img, .visual-card-media img");
          if (imgEl && imgEl.getAttribute("src") !== img) {
            imgEl.classList.add("is-swapping");
            imgEl.src = img;
            const titleEl = card.querySelector(".card-title");
            imgEl.alt = `${titleEl ? titleEl.textContent : "SCULPT SUPPLY"} in ${label}`;
            window.setTimeout(() => imgEl.classList.remove("is-swapping"), 180);
          }
        }

        const finishNameEl = card.querySelector(".card-finish-name");
        if (finishNameEl) finishNameEl.textContent = label;

        card.querySelectorAll("[data-swatch-btn]").forEach((b) => {
          const active = b === cardSw;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", String(active));
        });

        if (cfgModel && cfgFinish) {
          const cfgTrigger = card.querySelector("[data-select-config]");
          if (cfgTrigger) {
            cfgTrigger.setAttribute("data-select-config", `${cfgModel}|${cfgFinish}`);
          }
        }

        if (card.hasAttribute("data-studio-color-source")) {
          saveStudioColor(label);
        } else if (card.hasAttribute("data-sync-studio-color")) {
          const chip = card.querySelector(".studio-match-chip");
          if (chip) {
            let saved = "";
            try { saved = window.localStorage.getItem(STUDIO_COLOR_KEY) || ""; } catch (_) {}
            chip.hidden = !saved || saved !== label;
          }
        }
      }
      return;
    }

    const qtyDec = e.target.closest("[data-card-qty-dec]");
    if (qtyDec) {
      const inp = qtyDec.parentElement && qtyDec.parentElement.querySelector(".card-qty-input");
      if (inp) {
        const cur = parseInt(inp.value, 10) || 1;
        inp.value = String(Math.max(1, cur - 1));
      }
      return;
    }

    const qtyInc = e.target.closest("[data-card-qty-inc]");
    if (qtyInc) {
      const inp = qtyInc.parentElement && qtyInc.parentElement.querySelector(".card-qty-input");
      if (inp) {
        const cur = parseInt(inp.value, 10) || 1;
        inp.value = String(Math.min(500, cur + 1));
      }
      return;
    }

    const addBtn = e.target.closest("[data-add-id]");
    if (addBtn) {
      const card = addBtn.closest(".visual-card");
      const qtyInput = card ? card.querySelector(".card-qty-input") : null;
      const qty = qtyInput ? Math.max(1, Math.min(500, parseInt(qtyInput.value, 10) || 1)) : 1;
      const color = card ? (card.getAttribute("data-selected-color") || "") : "";
      const image = card ? (card.getAttribute("data-selected-img") || "") : "";
      addProductById(addBtn.getAttribute("data-add-id"), qty, { color, image });
      return;
    }

    const specBtn = e.target.closest("[data-spec-id]");
    if (specBtn) {
      const card = specBtn.closest(".visual-card");
      const color = card ? (card.getAttribute("data-selected-color") || "") : "";
      const image = card ? (card.getAttribute("data-selected-img") || "") : "";
      openSpecModal(specBtn.getAttribute("data-spec-id"), color, image);
      return;
    }

    const cfgBtn = e.target.closest("[data-select-config]");
    if (cfgBtn) {
      e.preventDefault();
      const raw = cfgBtn.getAttribute("data-select-config") || "";
      const [modelKey, finishName] = raw.split("|");
      if (modelKey && CONFIG_MODELS[modelKey]) {
        state.cfg.model = modelKey;
        modelOptions.forEach((btn) => {
          const active = btn.getAttribute("data-cfg-model") === modelKey;
          btn.classList.toggle("is-active", active);
          btn.setAttribute("aria-checked", String(active));
        });
      }
      if (finishName) {
        state.cfg.finish = finishName;
        finishPills.forEach((btn) => {
          const active = btn.getAttribute("data-cfg-finish") === finishName;
          btn.classList.toggle("is-active", active);
          btn.setAttribute("aria-checked", String(active));
        });
      }
      renderConfigurator();
      const cfgSection = document.getElementById("configurator");
      if (cfgSection) cfgSection.scrollIntoView({ behavior: "smooth", block: "start" });
      showToast(`Configurator ingesteld op ${CONFIG_MODELS[state.cfg.model].name}.`);
    }
  });

  // Modal controls
  specClose.addEventListener("click", closeSpecModal);
  specBackdrop.addEventListener("click", closeSpecModal);
  specQtyDec.addEventListener("click", () => {
    state.specModalQty = Math.max(1, state.specModalQty - 1);
    specQtyVal.textContent = String(state.specModalQty);
  });
  specQtyInc.addEventListener("click", () => {
    state.specModalQty = Math.min(99, state.specModalQty + 1);
    specQtyVal.textContent = String(state.specModalQty);
  });
  specAddBtn.addEventListener("click", () => {
    if (state.specModalProduct) {
      addProductById(state.specModalProduct.id, state.specModalQty, {
        color: state.specModalColor,
        image: state.specModalImage
      });
      closeSpecModal();
    }
  });

  // Drawer controls
  [openDrawerBtn, headerCtaBtn, oemDrawerBtn, bottomDrawerBtn, mobileCtaBtn].forEach((btn) => {
    if (btn) btn.addEventListener("click", openDrawer);
  });
  closeDrawerBtn.addEventListener("click", closeDrawer);
  drawerBackdrop.addEventListener("click", closeDrawer);
  emptyGoConfig.addEventListener("click", () => {
    closeDrawer();
    const el = document.getElementById("configurator");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  });

  drawerList.addEventListener("click", (e) => {
    const dec = e.target.closest("[data-dec-idx]");
    if (dec) {
      const i = Number(dec.dataset.decIdx);
      if (state.cart[i]) {
        state.cart[i].qty -= 1;
        if (state.cart[i].qty <= 0) state.cart.splice(i, 1);
        renderCart();
      }
      return;
    }
    const inc = e.target.closest("[data-inc-idx]");
    if (inc) {
      const i = Number(inc.dataset.incIdx);
      if (state.cart[i]) {
        state.cart[i].qty += 1;
        renderCart();
      }
      return;
    }
    const rem = e.target.closest("[data-remove-idx]");
    if (rem) {
      const i = Number(rem.dataset.removeIdx);
      state.cart.splice(i, 1);
      renderCart();
    }
  });

  copySummaryBtn.addEventListener("click", () => {
    copyToClipboard(buildPlainSummary(), "Offerteoverzicht gekopieerd.");
  });

  clearListBtn.addEventListener("click", () => {
    state.cart = [];
    renderCart();
    showToast("Offertelijst geleegd.");
  });

  const SCULPT_FORM_ENDPOINT = "https://api.web3forms.com/submit";
  const SCULPT_FORM_KEY = "fb3661d8-7d07-4a8b-849a-5df00ab9de7c";

  // Quote Form
  quoteForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const studio = document.getElementById("f-studio").value.trim();
    const name = document.getElementById("f-name").value.trim();
    const email = document.getElementById("f-email").value.trim();
    const phone = document.getElementById("f-phone").value.trim();
    const timeline = document.getElementById("f-timeline").value;
    const notes = document.getElementById("f-notes").value.trim();

    if (!studio || !name || !email || !email.includes("@") || !phone) {
      formError.textContent = "Vul je studionaam, contactpersoon, e-mailadres en telefoonnummer in.";
      formError.hidden = false;
      return;
    }

    formError.hidden = true;
    const submitBtn = quoteForm.querySelector('button[type="submit"]');
    const origBtnText = submitBtn ? submitBtn.textContent : "";
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Aanvraag versturen...";
    }

    const ref = `SC-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    state.lastConfirmationText = buildPlainSummary({ ref, studio, name, email, phone, timeline, notes });

    try {
      const resp = await fetch(SCULPT_FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: SCULPT_FORM_KEY,
          from_name: "SCULPT SUPPLY Offerte-aanvraag",
          subject: `SCULPT SUPPLY Offerte · ${studio} (${ref})`,
          replyto: email,
          botcheck: "",
          Referentie: ref,
          Studio: studio,
          Contactpersoon: name,
          "E-mail": email,
          Telefoon: phone,
          "Geplande opening": timeline,
          "Wensen / opmerkingen": notes || "-",
          Offerteoverzicht: state.lastConfirmationText,
        }),
      });
      const resData = await resp.json().catch(() => ({}));
      if (!resp.ok || !resData.success) {
        throw new Error(resData.message || "Versturen mislukt");
      }
      confirmRefNum.textContent = ref;
      confirmSummaryText.textContent = state.lastConfirmationText;
      formWrap.hidden = true;
      confirmationBox.hidden = false;
      showToast("Offerte-aanvraag verzonden!");
    } catch (err) {
      formError.textContent = "Het versturen lukte even niet. Probeer het opnieuw of kopieer het overzicht hierboven.";
      formError.hidden = false;
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = origBtnText;
      }
    }
  });

  confirmCopyBtn.addEventListener("click", () => {
    copyToClipboard(state.lastConfirmationText || buildPlainSummary(), "Volledig overzicht gekopieerd.");
  });

  confirmResetBtn.addEventListener("click", () => {
    confirmationBox.hidden = true;
    formWrap.hidden = false;
  });

  // Mobile Menu
  mobileMenuBtn.addEventListener("click", () => {
    const willOpen = mobileNav.hidden;
    mobileNav.hidden = !willOpen;
    mobileMenuBtn.setAttribute("aria-expanded", String(willOpen));
  });

  mobileNav.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", closeMobileMenu);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!specModal.hidden) closeSpecModal();
      if (!drawer.hidden) closeDrawer();
      if (!mobileNav.hidden) closeMobileMenu();
    }
  });

  document.addEventListener("focusout", (e) => {
    if (e.target && e.target.classList && e.target.classList.contains("card-qty-input")) {
      const val = Math.max(1, Math.min(500, parseInt(e.target.value, 10) || 1));
      e.target.value = String(val);
    }
  });

  // Live Custom Studio Branding Preview on all 28 Studio Props
  if (studioBrandInput) {
    studioBrandInput.addEventListener("input", () => {
      state.brandPreview = studioBrandInput.value.slice(0, 24);
      syncPropBrandOverlays();
    });
  }
  if (studioBrandReset && studioBrandInput) {
    studioBrandReset.addEventListener("click", () => {
      studioBrandInput.value = "";
      state.brandPreview = "";
      syncPropBrandOverlays();
      studioBrandInput.focus();
    });
  }

  // Initial Render
  renderConfigurator();
  renderCatalog();
  try {
    const savedStudioColor = window.localStorage.getItem(STUDIO_COLOR_KEY);
    if (savedStudioColor) syncApparatusStudioColor(savedStudioColor);
  } catch (_) {}
  renderCart();

  // --- DIRECT CONTACT FORM ---
  (function initContactForm() {
    const cForm = document.getElementById("contact-form");
    const cErr = document.getElementById("contact-form-error");
    const cSuccess = document.getElementById("contact-success");
    const cMailto = document.getElementById("contact-mailto-btn");
    const cCopy = document.getElementById("contact-copy-btn");
    const cReset = document.getElementById("contact-reset-btn");
    if (!cForm || !cSuccess) return;
    let lastContactSummary = "";

    cForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = (document.getElementById("c-name")?.value || "").trim();
      const studio = (document.getElementById("c-studio")?.value || "").trim();
      const email = (document.getElementById("c-email")?.value || "").trim();
      const phone = (document.getElementById("c-phone")?.value || "").trim();
      const topic = (document.getElementById("c-topic")?.value || "").trim();
      const message = (document.getElementById("c-message")?.value || "").trim();

      if (!name || !email || !email.includes("@") || !message) {
        if (cErr) {
          cErr.textContent = "Vul je naam, geldig e-mailadres en bericht in.";
          cErr.hidden = false;
        }
        return;
      }
      if (cErr) cErr.hidden = true;

      const submitBtn = cForm.querySelector('button[type="submit"]');
      const origBtnText = submitBtn ? submitBtn.textContent : "";
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Versturen...";
      }

      lastContactSummary = [
        `Onderwerp: ${topic}`,
        `Naam: ${name}`,
        studio ? `Studio / Bedrijf: ${studio}` : "",
        `E-mail: ${email}`,
        phone ? `Telefoon: ${phone}` : "",
        "",
        message
      ].filter(Boolean).join("\n");

      try {
        const resp = await fetch(SCULPT_FORM_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: SCULPT_FORM_KEY,
            from_name: "SCULPT SUPPLY Contactformulier",
            subject: `SCULPT SUPPLY · ${topic} (${studio || name})`,
            replyto: email,
            botcheck: "",
            Onderwerp: topic,
            Naam: name,
            "Studio / Bedrijf": studio || "-",
            "E-mail": email,
            Telefoon: phone || "-",
            Bericht: message,
          }),
        });
        const resData = await resp.json().catch(() => ({}));
        if (!resp.ok || !resData.success) {
          throw new Error(resData.message || "Versturen mislukt");
        }
        cForm.hidden = true;
        cSuccess.hidden = false;
        showToast("Bericht verzonden!");
      } catch (err) {
        if (cErr) {
          cErr.textContent = "Het versturen lukte even niet. Probeer het nog een keer.";
          cErr.hidden = false;
        }
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = origBtnText;
        }
      }
    });

    if (cCopy) {
      cCopy.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(lastContactSummary);
          cCopy.textContent = "Gekopieerd";
          setTimeout(() => { cCopy.textContent = "Kopieer bericht"; }, 1800);
        } catch (_) {}
      });
    }

    if (cReset) {
      cReset.addEventListener("click", () => {
        cForm.reset();
        cSuccess.hidden = true;
        cForm.hidden = false;
      });
    }
  })();


  /* ---- FLOATING PILL HEADER SCROLL STATE ---- */
  (function initFloatingHeader() {
    const header = document.getElementById("site-header");
    if (!header) return;
    const syncHeader = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 28);
    };
    window.addEventListener("scroll", syncHeader, { passive: true });
    syncHeader();
  })();

  /* ---- INTERACTIVE REFORMER + HOTSPOT EXPLORER ---- */
  (function initReformerExplorer() {
    const stage = document.getElementById("hotspot-stage");
    const img = document.getElementById("explorer-reformer-img");
    const stepEl = document.getElementById("explorer-detail-step");
    const titleEl = document.getElementById("explorer-detail-title");
    const descEl = document.getElementById("explorer-detail-desc");
    const tagEl = document.getElementById("explorer-detail-tag");
    if (!stage || !img || !titleEl || !descEl) return;

    const HOTSPOTS = {
      "1": {
        step: "01 / 05",
        title: "Footbar",
        desc: "Ergonomische multi-positie footbar met snelsluiting en zachte matte bekleding in jouw studiokleur.",
        tag: "5 standen · Anti-slip matte finish"
      },
      "2": {
        step: "02 / 05",
        title: "Carriage & Bekleding",
        desc: "Fluisterstille commerciële carriage met 8 precisielagers en 20+ kleuropties vegan leer.",
        tag: "8 precisielagers · 20+ studiokleuren"
      },
      "3": {
        step: "03 / 05",
        title: "Schoudersteunen & Straps",
        desc: "Snel afneembare schoudersteunen en dubbele studio-loops, optioneel met jouw logo-label.",
        tag: "Quick-release · Eigen logo-label mogelijk"
      },
      "4": {
        step: "04 / 05",
        title: "Massief Frame & Branding",
        desc: "Massief hardhout (Walnut, Oak, Wit, Zwart of custom) met subtiele laser-gravure van jouw studio-logo.",
        tag: "Commercieel hardhout · Custom laser-gravure"
      },
      "5": {
        step: "05 / 05",
        title: "Risers & Verensysteem",
        desc: "RVS risers met stille katrollen en 5 gekalibreerde commerciële veren voor intensief dagelijks gebruik.",
        tag: "RVS hardware · 5 gekalibreerde veren"
      }
    };

    const pinBtns = Array.from(document.querySelectorAll("[data-hotspot-btn]"));
    const tabBtns = Array.from(document.querySelectorAll("[data-hotspot-tab]"));
    const finishBtns = Array.from(document.querySelectorAll("[data-explorer-finish]"));
    let activeId = "1";

    function renderHotspot(id) {
      activeId = id;
      pinBtns.forEach((btn) => {
        const isOn = btn.dataset.hotspotBtn === id;
        btn.classList.toggle("is-active", isOn);
        btn.setAttribute("aria-expanded", String(isOn));
      });
      tabBtns.forEach((tab) => {
        const isOn = tab.dataset.hotspotTab === id;
        tab.classList.toggle("is-active", isOn);
        tab.setAttribute("aria-selected", String(isOn));
      });

      if (id && HOTSPOTS[id]) {
        const data = HOTSPOTS[id];
        if (stepEl) stepEl.textContent = data.step;
        titleEl.textContent = data.title;
        descEl.textContent = data.desc;
        if (tagEl) tagEl.textContent = data.tag;
      } else {
        if (stepEl) stepEl.textContent = "5 HOTSPOTS";
        titleEl.textContent = "Ontdek elk detail";
        descEl.textContent = "Klik op een + punt op de Reformer om de specificaties van de footbar, carriage, straps, het frame en de veren te bekijken.";
        if (tagEl) tagEl.textContent = "Walnut · Oak · Black · White · Custom";
      }
    }

    pinBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.hotspotBtn;
        renderHotspot(activeId === id ? null : id);
      });
    });

    tabBtns.forEach((tab) => {
      tab.addEventListener("click", () => {
        renderHotspot(tab.dataset.hotspotTab);
      });
    });

    finishBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextSrc = btn.dataset.explorerImg;
        const label = btn.dataset.explorerLabel || "Walnut";
        finishBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
        if (nextSrc && img.getAttribute("src") !== nextSrc) {
          img.classList.add("is-swapping");
          img.onload = () => img.classList.remove("is-swapping");
          img.setAttribute("src", nextSrc);
          img.setAttribute("alt", `SCULPT Classic Reformer in ${label} met interactieve hotspots`);
          setTimeout(() => img.classList.remove("is-swapping"), 260);
        }
      });
    });
  })();

  /* ---- SUBTLE SCROLL-REVEAL MOTION ---- */
  (function initScrollReveal() {
    const targets = document.querySelectorAll(".reveal");
    if (!targets.length) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -24px 0px" });

    targets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96) {
        el.classList.add("is-visible");
      } else {
        io.observe(el);
      }
    });
  })();

})();
