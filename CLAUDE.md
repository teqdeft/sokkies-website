# Sokkies — front-end

## WORDPRESS-FASE GESTART (2026-08-18) — nieuwe mappenstructuur

- `htmlv/` — de COMPLETE statische site (alle 22 pagina's + assets/), op
  2026-08-18 verplaatst vanaf de main-root (matcht de dev-serverstructuur
  dev.studioubique.com/sokkies/htmlv/). Alle padverwijzingen in dit
  document naar pagina's/assets zijn relatief aan htmlv/.
  .vscode/livePreview default wijst nu naar /htmlv/collectie.html.
- `sokkies-local/` — WordPress 7.0.4-installatie (core gestaged; wp-config
  klaar met db sokkies_local/root/root + eigen salts, prefix `sokkies_`,
  WP_DEBUG+log aan). LET OP: op deze machine ontbreken php/mysql —
  draaien vereist een lokale serveromgeving (LocalWP/MAMP/Herd).
- BESLUITEN (2026-08-18, Kulwant): meertalig via TRANSLATEPRESS,
  formulieren via GRAVITY FORMS; CMS = custom theme met ACF
  (Flexible Content section-builder, strategie besproken — layouts 1:1
  uit de htmlv-secties, CPT's Soktype/Case/FAQ/Testimonial/Partnerlogo/
  Download, opties-pagina met contactgegevens/TIERS/review-score).
- THEMA-VOORTGANG (2026-08-18, werkwijze = kleine chunks die Kulwant
  telkens test): chunks 1-2 GETEST (skelet: functions/enqueues met
  filemtime-versies, header/footer-chrome 1:1 uit htmlv, pagina's
  aangemaakt, permalinks werkend — mod_rewrite stond uit in MAMP
  httpd.conf r179, aangezet + herstart). Chunk 3 GETEST: page.php
  (secties-loop via ACF Flexible Content 'secties') +
  template-parts/sections/section-cta_final.php. LES: thema stond nog op
  twentytwentyfive — verklaarde álle symptomen (geen Secties-box, geen
  ACF-sync, Gutenberg bleef); na activeren van Sokkies werkte alles.
  ACF-velden gaan via PHP-REGISTRATIE in inc/acf-fields.php
  (acf_add_local_field_group op acf/init) — de acf-json/sync-route is
  VERVALLEN (geen sync-stap, klant kan velddefinities niet slopen).
  Gutenberg: Classic Editor-PLUGIN actief (door Kulwant geïnstalleerd;
  de use_block_editor-filters werkten niet in WP 7.0.4) + editor-support
  voor pages verwijderd → bewerkscherm = titel + Secties-builder.
  Chunk 4 GEBOUWD (2026-08-18): opties-pagina "Website-instellingen" (menu-label hernoemd van Site-instellingen, 2026-08-18; slug blijft sokkies-instellingen)
  (menu-positie 25; tabs Contactgegevens / Cijfers & reviews: telefoon
  weergave + internationaal, e-mail, adres-textarea, review_score,
  review_aantal, minimale_afname) + chrome gewired: topbar "Vanaf X
  paar" + reviewregel, mega-USP "Vanaf X paar", footer tel/WhatsApp/
  e-mail/adres — alles via sokkies_optie($naam,$fallback) in
  functions.php (fallback = de oude hardcoded waarde zolang de
  opties-pagina niet is opgeslagen; ACF-defaults gelden pas ná eerste
  keer opslaan) + sokkies_tel_href()/sokkies_wa_href() (strippen het
  internationale nummer). Footer-reviewbadges (300+/120+) bewust nog
  hard — QA #7-klantvraag. Mega-bestsellerprijzen hard tot de
  Soktype-CPT-chunk. Chunk 5 GEBOUWD (2026-08-18): layout 'hero'
  (section-hero.php — hero-section > breadcrumb + banner-section 1:1 uit
  htmlv; velden breadcrumb/titel/subtekst + button_group 'stijl' die
  alleen de huisje-icoonkleur stuurt: wit op coral, donker op beige — de
  sectiekleur zelf komt uit de page-scope class). NIEUW patroon:
  <main> krijgt in page.php automatisch de PAGINA-SLUG als class
  (sokkies_main_class(), met uitzonderingsmap slug→CSS-class:
  veelgestelde-vragen→faq-page; oude-pagina-slugs gecheckt = 0
  CSS-hits, dus onschadelijk) — zo werken alle page-scope-regels uit
  htmlv vanzelf. NIEUWE helper sokkies_kop(): [woord] in een titelveld
  wordt <span class="text-yellow">, <br> toegestaan, rest ge-escaped —
  hét patroon voor alle kop-velden vanaf nu. Chunk 5 GETEST; daarbij
  sokkies_kop() verbreed: naast [woord] werkt nu óók <span>woord</span>
  (Kulwant typte de htmlv-notatie — beide worden text-yellow; overige
  HTML blijft geneutraliseerd), en de Slot-CTA-h2 loopt ook via
  sokkies_kop (downloads-CTA "Mis niets" heeft geel). BUGFIX chunk 3:
  ACF-linkvelden geven 'title', geen 'label' — cta-knoplabel gebruikte
  $knop['label'] en viel dus altijd terug op de default; gefixt (geldt
  als les voor alle linkvelden). Chunk 6 GEBOUWD (2026-08-18): layout
  'coll_hero' ("Hero met verticale fotosliders", section-coll_hero.php —
  hero-section hero-slider-section > coll-hero 1:1 uit collectie.html):
  breadcrumb/titel/subtekst, optionele knop_1 (.cta) + knop_2
  (.cta-transparent), usps-repeater (ul class-vrij), en 2
  GALLERY-velden voor de ch-swiper-1/2-marquees (return_format array;
  leeg = standaardset slider1/4/7/2 resp. 5/8/3/6 uit thema-assets —
  custom.js verticalMarquee pakt de markup vanzelf op). Sectie-kiezer-UX
  (2026-08-18, verzoek Kulwant): ACF EXTENDED (gratis plugin) levert de
  popup-kiezer — acfe_flexible_modal (full, 3 kolommen, categorieën
  aan) + acfe_flexible_category/thumbnail per layout in
  inc/acf-fields.php (keys zijn inert zonder de plugin); thumbnails =
  ECHTE sectie-screenshots via headless Chrome uit htmlv-minipages
  (alleen de sectie + site-CSS), 800px breed in
  theme/assets/acf-previews/{layout}.png — bij elke nieuwe layout ook
  zo'n screenshot maken. ADMIN-TAAL = SCHOON NEDERLANDS (afspraak
  2026-08-18, klant is Nederlands): layout-labels hernoemd naar
  "Paginakop (kruimelpad + titel)" / "Paginakop met fotokolommen" /
  "Afsluitend actieblok (rood paneel)"; popup-categorieën "Paginakoppen"
  en "Actieblokken"; veldlabels Kruimelpad-label/Pluspunten — GEEN
  Engels jargon (hero/CTA/breadcrumb/USP) in admin-labels bij nieuwe
  chunks; interne name-keys/CSS blijven Engels (hero, coll_hero,
  cta_final). Chunk 7 GEBOUWD (2026-08-18): CPT
  'sokkies_faq' (inc/cpt.php — menu "Veelgestelde vragen", titel = vraag,
  ACF-wysiwyg 'antwoord' (basic toolbar, geen media) via groep
  group_sokkies_faq) + layout 'faq' ("Veelgestelde vragen (accordeon)",
  categorie Veelgestelde vragen): titel (leeg = standaard home-titel),
  intro-wysiwyg (default = home-introtekst met FAQ-/contactlinks),
  relationship 'vragen' (leeg = 8 nieuwste), toggles eerste_open +
  link_alle_vragen (faq-more). section-faq.php 1:1 uit home.html;
  accordeon-JS pakt het vanzelf op. GESEED: de 8 home-vragen als CPT-
  posts (ID 50-57, datums aflopend zodat de nieuwste-8-fallback de
  home-volgorde toont; antwoorden 1:1 uit htmlv incl. het bekende
  "minimum 50 paar" — 30-vs-50 blijft klantvraag). faq.png-thumbnail in
  acf-previews. FAQ-HERSTRUCTURERING (2026-08-18, n.a.v.
  veelgestelde-vragen.html): taxonomie 'sokkies_faq_cat' (hiërarchisch,
  admin-kolom aan; slugs = de data-cat-waarden bestellen/ontwerp/
  levering/prijs/materiaal/account zodat de latere FAQ-paginachunk 1:1
  op terms kan renderen) + in de faq-layout een bron-keuze "Zelf
  kiezen" / "Alles uit één categorie" (conditional: relationship óf
  taxonomy-select). GESEED: 6 categorieën + de 14 paginavragen (ID
  63-75; antwoorden = volledige faq-a-inner-HTML; datums aflopend per
  paginavolgorde zodat date-DESC de originele volgorde geeft). De
  upload-vraag bestond al uit de home-seed (ID 53) → alleen categorie +
  datum-slot gekregen, antwoord ongewijzigd. De 7 overige home-vragen
  zijn bewust ONGECATEGORISEERD (home kiest handmatig; klant kan ze in
  admin categoriseren). LET OP: de nieuwste-8-fallback toont nu de
  FAQ-paginavragen; secties horen 'Zelf kiezen' of een categorie te
  gebruiken. Bekende content-issues reizen mee (min. 30 vs 50;
  13/14 concept-antwoorden). Chunk 8 GEBOUWD (2026-08-18): CPT
  'sokkies_soktype' (menu "Soktypes", titel = typenaam, uitgelichte
  afbeelding = kaartfoto; ACF prijs_vanaf ("€2,99", site rendert "Vanaf
  … per paar"), badge-select bestseller/nieuw (allow_null),
  korte_beschrijving (voor de collectiepagina-kaarten, latere chunk),
  pagina_link (leeg = /product-detail/)) + layout 'collection'
  ("Sokkencollectie (kaartenrij)", categorie Collectie):
  titel/stijl standaard|beige (collection-beige-compound)/soktypes-
  relationship (leeg = 4 nieuwste)/knop_tonen+knop (leeg = "Bekijk
  collectie" → /collectie/). section-collection.php 1:1 uit home.html
  incl. collection-nav-pijlen (band-CSS + custom.js). GESEED: de 4
  home-typen (ID 78/80/82/84) met foto's als featured (FLEUROPP_LARGE_2,
  CocaCola, Bamboe-gecomprimeerd, APMsok — via media-sideload,
  hergebruik-guard op slug); Reguliere = bestseller-badge.
  collection.png-thumbnail in acf-previews. NOG HARD: mega-menu-
  bestsellers/prijzen (aparte chunk), de 6 overige typen komen bij de
  Collectie-paginachunk (type-cards). COLLECTIE-LAYOUT-AUDIT + UITBOUW
  (2026-08-18, verzoek Kulwant "alle collectie-layouts kiesbaar"):
  inventaris = 4 componenten — (1) kaartenrij .collection (home geel /
  toepassingen beige / configurator .conf-types = zelfde kaarten met
  sokkenpatroon+blauwe golf), (2) types-grid (collectie.html), (3)
  cards-suggestion-slider (PDP), (4) bedankt's "Terwijl je wacht" =
  GEEN collectie (contentkaarten, aparte chunk t.z.t.). GEBOUWD: stijl
  'patroon' op layout collection (wrapper conf-types + .conf-bg-div,
  zelfde inner; stijl-labels eerlijk hernoemd: standaard = "Gele golf
  (home)"), layout 'types_grid' ("Alle soktypes (grid met beschrijving)"
  — titel + relationship leeg=alle; teller "N resultaten" telt zelf;
  kaart = badge/foto/h3/korte_beschrijving (fallback = de bekende
  placeholder-zin)/prijs-strong/"Vanaf X paar" via minimale_afname-optie/
  "Bekijken"), layout 'cards_suggestion' ("Soktypes-slider (Bekijk ook
  deze)" — titel + knop rechtsboven (leeg = "Bekijk alle sokken" →
  /collectie/) + relationship leeg=8 nieuwste; swiper-init zit al in
  custom.js). GESEED: de 6 resterende soktypes uit collectie.html (ID
  90-99: Yoga €4,99, Werk €4,49, Wieler €5,49 (foto = bestaand
  slider6-attachment #46), Antislip €3,99, Kids €2,99, Zorg €3,99
  NIEUW-badge) — alle 10 hebben nu de collectie-paginavolgorde als
  datum-slots (4-nieuwste-fallback van de kaartenrij = R/S/B/Yoga, wijkt
  af van home's R/S/B/Kerst → home hoort z'n 4 handmatig te kiezen) en
  de placeholder-beschrijving (klantcopy blijft open). Werk.png/sd.png
  = 65px-thumbs (bekend, exports pending). Thumbnails types_grid.png +
  cards_suggestion.png in acf-previews. FAMILIE-AUDIT ACTIEBLOKKEN/HERO'S/
  FAQ'S (2026-08-18, zelfde verzoek): (1) cta_final UITGEBREID —
  voetjes_positie achter|over het paneel (DOM-volgorde, over-ons-variant),
  knop_2 (.cta-final-actions, duurzaamheid/over-ons), contactregel-toggle
  (.cta-final-row "Of bel … • WhatsApp …" uit Website-instellingen,
  veelgestelde-vragen-variant); partners-variant = voetjes uit; witte
  basis komt uit de page-scope class. NIEUW layout 'cta_formulier'
  ("Actieblok met formulier (Mis niets)", downloads) — formulier is de
  htmlv-stub #dlMisNietsForm tot de Gravity Forms-fase.
  reviews-detail's compound .cta-final-detail bewust NIET als optie
  (komt bij de case-detailchunk). (2) hero UITGEBREID tot de volledige
  banner-familie: breadcrumb_tonen (uit op home), usps-repeater,
  rating_tonen (score/aantal uit opties + stars-svg 1:1), knop_1/knop_2,
  onderregel tekst+link (banner-bottom-info), compact-toggle
  (offerte-banner-class, funnel) en fotos-gallery → rendert de
  homepage-fotoslider (section.gallery ín hero-section, slides cyclen
  tot ≥16 zoals htmlv; gallery-nav 1:1; custom.js-init multi-instance).
  (3) faq: stijl-toggle standaard|licht (faq-light + link wordt
  .faq-all, offerte-variant) + NIEUW layout 'faq_geel' ("Veelgestelde
  vragen (geel, gecentreerd)" = partners' pt-faq; zelfde bron/categorie/
  vragen-trio, eerste item open). Thumbnails faq_geel.png +
  cta_formulier.png. De grote gecategoriseerde FAQ-PAGINA (hero+zoek+
  chips+groepen) is bewust een eigen latere chunk. Chunk 10 GEBOUWD
  (2026-08-18): CPT 'sokkies_logo' (menu "Merklogo's", titel = merknaam,
  featured = logo) + layout 'brands' ("Merkenstrip (logo-loop)",
  categorie Merken): titel (leeg = "Gebruikt door bedrijven in heel
  Europa"), stijl standaard|beige (brands-beige)|inner (brands-inner,
  funnel), logos-relationship (leeg = alle). Audit: 3 varianten op 4
  pagina's (home/reviews-en-cases/offerte+sample), inhoud overal
  identiek. section-brands.php — custom.js kloont slides tot ≥4x
  viewport (marquee-fix van 2026-08-06 geldt automatisch). GESEED: de
  10 logo's in home-volgorde (ID 101-119; Hornbach/Google/Heineken/
  Pinterest/Heinz/PwC/Fuze Tea/Yakult/Aldi/EU). brands.png-thumbnail. Chunk 11 GEBOUWD (2026-08-18):
  process-familie — audit: home .process (grid, 4 stappen mét eigen
  icoon-svg's), collectie/toepassingen .process-split (li-stappen +
  chevron + knop + uc-process-collage), configurator .process-split
  .conf-works (3 STAPPEN — niet 4!, titel boven de split, conf-check-
  contactblok met e-mail/bel/WhatsApp/Chat-knoppen, FLEUROPP-collage);
  werkwijze .steps-section = eigen component, komt bij de werkwijze-
  paginachunk. TWEE layouts (categorie Werkwijze): 'process'
  ("Stappenblok (4 stappen met iconen)": titel/stappen-repeater
  (icoon-image + titel + tekst, nummers tellen zelf; leeg = de 4
  home-stappen mét inline svg's)/knop) en 'process_split' ("Stappen met
  fotocollage": variant standaard|configurator, stappen-repeater +
  knop (standaard) óf contactblok kop/tekst/sub (conf; knoppen uit
  Website-instellingen, Chat = #-stub) + collage-gallery (leeg =
  variant-set)). sokkies_kop() kreeg een $klasse-parameter
  (default text-yellow; conf-check-kop gebruikt text-coral — [woord]
  wordt dáár rood). Thumbnails process.png + process_split.png (retina,
  1600px — alle previews zijn 2026-08-18 op retina herschoten na
  blur-melding Kulwant). Chunk 12 GEBOUWD (2026-08-18): layout
  'impact' ("Cijferblok met fotocollage (geel)", categorie Cijfers) —
  stats-repeater (getal+label; leeg = 5.000+/1.000.000+ met de
  stat-arrow-svg), beschrijving, fotos-gallery (round-robin over de 3
  v-swiper-kolommen, elke kolom doorgecycled tot ≥4 slides; leeg = de
  statische slider-sets), pluspunten_tonen-toggle (uit = de egale
  over-ons-weergave — het vlak zelf wordt egaal via de page-scope
  class) + pluspunten-repeater (icoon-image + label; leeg = de 6
  standaardchips — dat zijn LOSSE svg-bestanden in media:
  gratis-ontwerp/Snelle-levering/premium-kwaliteit/Lage-min-afname/
  Tevreden-klanten/Geen-addertjes). .promises (PDP "Onze beloftes"-
  kaarten) bewust naar de PDP-chunk. impact.png-thumbnail (retina).
  Chunk 13 GEBOUWD (2026-08-18): CALCULATOR + TIERS NAAR CMS —
  opties-SUBpagina "Prijzen & staffels" (onder Website-instellingen,
  slug sokkies-prijzen): repeater 'staffel' (naam + geneste
  prijzen-repeater vanaf/prijs) = DE prijsbron; GESEED 1:1 uit de
  statische TIERS (10 typen × 7 regels; naam-veld = de nette
  dropdownnamen). sokkies_staffel_matrix() (functions.php) bouwt het
  JS-formaat { sanitize_title(naam): {label: lowercase, rows} } en
  wp_add_inline_script zet window.SOKKIES_TIERS vóór custom.js;
  THEMA-custom.js gepatcht: `const TIERS = window.SOKKIES_TIERS || {…}`
  (htmlv-custom.js ONGEWIJZIGD — statische site blijft op de oude
  matrix draaien). Layout 'calculator' ("Prijscalculator met
  staffeltabel", categorie Prijzen): titel, stijl standaard|beige
  (calculator-bg)|roze (calculator-pink), knop (leeg = proefdesign →
  /offerte/); partial rendert skelet + dropdown uit de matrix
  (data-values = nieuwe sleutels bijv. reguliere-sokken — JS is
  sleutel-agnostisch), #staffelRows leeg (JS vult), range-min =
  eerste staffelregel (nu 50 — 30-vs-50 blijft klantvraag; bij besluit
  evt. aan minimale_afname koppelen). LET OP: door de element-id's
  (qtyRange/sockType/…) max ÉÉN calculator per pagina (comment in
  partial). calculator.png-thumbnail. Chunk 14 GEBOUWD (2026-08-18): layouts
  'gift' ("Geschenk-opties (kaartenrij)", categorie Extra's — titel +
  kaarten-repeater (foto/titel/punten-subrepeater/link; leeg = de 4
  home-kaarten incl. gift-nav-pijlen)) en 'brand_intro' ("Tekstblok
  merkverhaal", categorie Tekstblokken — stijl standaard|licht|
  licht_werkwijze (brand-light + ww-brand-marker)|geel
  (brand-intro-yellow), titel/tekst_1/tussenkop/tekst_2/link (leeg =
  home-teksten, link → /over-ons/); duddle-iconen vast). LET OP: de
  .designed-strip ("Door onze klanten ontworpen") zit IN home's
  cases-sectie → bewust doorgeschoven naar de cases-chunk (Case-CPT).
  gift.png + brand_intro.png thumbnails. Chunk 15 GEBOUWD (2026-08-18): CASES —
  CPT 'sokkies_case' (menu Cases, titel = casetitel; ACF foto_groot/
  foto_klein_1/foto_klein_2, badge (leeg = Klantcase), probleem/aanpak/
  resultaat-textareas, link (leeg = /reviews-en-cases/)). Layout 'cases'
  ("Klantcases (slider)", categorie Cases): stijl blauw|effen
  (cases-solid)|roze (cases-bg-pink)|pdp (cases-pdp)|reviews
  (review-cases) — compound-conventie; titel; cases-relationship (leeg =
  3 nieuwste); voetjes_tonen (Voeten-in-de-lucht; effen/pdp hebben ze
  ontwerp-technisch niet); fotostrip_tonen + titel/link/fotos
  (conditional) = de .designed-strip ÍN de sectie (home/werkwijze-
  compositie). Gedeeld deel template-parts/sections/deel-designed.php
  (get_template_part met args; slides cyclen tot ≥9) + layout 'designed'
  ("Fotostrip klantontwerpen (cyaan)", categorie Foto's) = standalone
  section.cases.conf-designed (strip DIRECT in de sectie — geen
  case-section-outer, geverifieerd op configurator.html). cases-nav zit
  per slide (2x per sectie, fade-slider — custom.js sectie-gescoped).
  GESEED: de 2 home-democases (ID 122/126, slider-grid1-3 naar media,
  demo-copy = bekende klant-placeholder). Thumbnails cases.png +
  designed.png. ALLE HOMEPAGE-SECTIES ZIJN NU CMS-BAAR (hero+gallery,
  brands, impact, collection, process, calculator, gift, cases+strip,
  brand_intro, faq, cta_final). MEGA-MENU DYNAMISCH (2026-08-18):
  header.php-mega leest nu de Soktype-CPT — Website-instellingen kreeg
  tab "Uitklapmenu (Sokkencollectie)" met mega_bestsellers (relationship
  max 4; foto = featured 'large', prijs = prijs_vanaf, link =
  pagina_link → /product-detail/), mega_meer_types (relationship;
  label = NIEUW soktype-veld 'korte_naam' ?: titel, thumb = featured
  'thumbnail') en mega_usps-repeater (de "Vanaf X paar"-regel staat er
  altijd automatisch boven); "Bekijk collectie" is nu een <a> naar
  /collectie/ (was <button>-stub). GESEED: bestsellers R/S/B/Kerst +
  meer-types in XD-VOLGORDE Yoga/Wieler/Kids/Werk/Antislip/Zorg + korte
  namen (Yoga & pilates, Kids & baby, Antislip). LES: soktype-titels
  met & staan als &amp;-entity in de DB (uit de seed) — een
  WP_Query-'title'-lookup op de decoded titel MIST ze; matchen dus in
  PHP op html_entity_decode(get_the_title()) (weergave is overal
  correct). Wieler-menuthumb is nu de betere slider6-featured (was
  het 65px-Eindhoven-thumbnail). CASE-DETAILPAGINA'S (2026-08-18,
  verzoek Kulwant "detailpagina's automatisch uit de CPT"): CPT
  sokkies_case is PUBLIEK (rewrite /cases/{slug}/, has_archive false,
  exclude_from_search; flush_rewrite_rules via seedscript gedaan) —
  elke case krijgt automatisch een detailpagina via
  single-sokkies_case.php (1:1 uit reviews-en-cases-detail.html:
  simple-hero met breadcrumb Home→Reviews en cases→titel, case-story
  (impact-hergebruik, 3 v-swiper-kolommen die per kolom een foto
  verschoven cyclen; leeg = de 3 kaartfoto's), case-specs
  (label/waarde-repeater), case-result-detail (3 foto's + quote +
  auteur + doodles), case-video (still + play; url-veld maakt er een
  link van, anders de statische stub-button) en case-others (AUTO: 4
  nieuwste andere cases als case-cards met taxonomie-tags +
  kaart_ondertitel) + vaste slot-CTA cta-final-detail. Secties
  verschijnen alleen bij gevulde velden. Veldgroep kreeg tabs
  "Kaart & slider"/"Detailpagina" + kaart_ondertitel; NIEUWE
  taxonomieën sokkies_case_type + sokkies_case_branche (admin-kolommen;
  = de filterdimensies van de toekomstige overzichtspagina; terms
  geseed uit de statische kaart-tags). "Bekijk case" in de
  cases-slider linkt nu standaard naar de EIGEN permalink. GESEED:
  case 1 = volledige Sanquin-democontent (sanquin-1/2/3 naar media,
  intro/aanleiding/resultaat/specs/quote/video-still) + tags
  Werk/Bedrijf; case 2 ondertitel + tags Regulier/Evenement. Statische
  detailpagina had GEEN <main> (oude-paginapatroon) — template gebruikt
  een kale <main>. SOKTYPE-PRODUCTPAGINA'S (2026-08-18, zelfde
  verzoek): CPT sokkies_soktype PUBLIEK op /collectie/{slug}/ (rewrite
  slug 'collectie' — de collectie-PAGINA op /collectie/ blijft werken,
  exacte match wint; geverifieerd 200/200; flush gedaan).
  single-sokkies_soktype.php (42 KB) = product-detail.html: DYNAMISCH
  zijn de hero (breadcrumb Home→Sokkencollectie→titel; pdp_titel leeg =
  "{naam} bedrukken"; pdp_beschrijving + auto Specificaties-anker;
  pdp_fotos-gallery: eerste = prodMain, rest = thumbs — leeg = alleen
  featured, GEEN video-thumb in dynamische galerij; rating uit opties;
  STAFFELTABEL uit de Prijzen & staffels-matrix o.b.v.
  sanitize_title(titel) — zelfde sleutels als de calculator, badge
  "Meest gekozen" op de 250-regel, laatste regel krijgt +, 10.000 →
  offerte), suggestieslider (8 andere typen), cases via deel-cases
  (pdp-stijl; section-cases.php is GEREFACTORD tot dunne wrapper om het
  nieuwe deel-cases.php), FAQ (8 nieuwste; titel "Vragen over {naam
  lowercase} bedrukken"), CTA + prod-cost + pdp-sticky (knoppen →
  offerte/sample). VERBATIM (met asset-/href-herschrijving) : promises,
  specs-section, weave, versus, design-now, usecases,
  testimonial-yellow (Testimonial-CPT later), brand-intro brand-light.
  Nieuwe soktype-tab "Productpagina" (pdp_titel/pdp_beschrijving/
  pdp_fotos). Alle type-linkfallbacks (collection/types_grid/
  cards_suggestion/header-mega 2x) → get_permalink van het type.
  PDP-GALERIJ + VIDEO (2026-08-18, melding Kulwant): soktype-velden
  pdp_video (file mp4/webm/mov) + pdp_video_still (leeg = eerste foto) —
  rendert als laatste prod-thumb-video met play-overlay; THEMA-custom.js
  uitgebreid (statisch was de play-knop een STUB die alleen de still
  toonde): klik op de video-thumb vervangt prodMain door een spelende
  <video controls autoplay> in het vak, fotothumb herstelt de
  afbeelding. Reguliere sokken kreeg de statische demo-fotoset als
  pdp_fotos (4 stuks) zodat de miniaturenrij zichtbaar is. PDP VOLLEDIG
  BEWERKBAAR (2026-08-18, vraag Kulwant "hele pagina dynamisch?"): (1)
  'pdp_specs'-repeater PER TYPE (titel+tekst; leeg = statische set van
  6; rendert in 2 kolommen via array_chunk); (2) opties-SUBpagina
  "Productpagina — vaste secties" (slug sokkies-pdp-secties, tabs Onze
  beloftes (3 kaarten + 6 pluspunten-chips)/Druktechniek (titel + 2
  kaarten met punten-subrepeater; kaart 2 krijgt positioneel de
  sublimation/coral-classes)/Ontwerp-promo (titel/foto/knop → nu een
  echte <a> naar /configurator/, was stub-button)/Toepassingen (exact 6
  kaarten, min=max=6 — masonry-skelet met 6 vaste posities behouden,
  alleen de inhoud is dynamisch; sectietitel volgt het type)) — 1x
  bewerken geldt voor alle typen; GESEED met de statische inhoud incl.
  iconen/foto's naar de mediabibliotheek. Template-fallbacks = de
  geëxtraheerde statische arrays (leeg-opties blijven 1:1 htmlv). NOG
  BEWUST VAST op de PDP: versus-tabel (marketingtabel), testimonial
  (wacht op Testimonial-CPT-chunk) en brand-intro (merkverhaal).
  Weave-kaart 2 heette 'weave-card weave-card-sublimation' —
  extractieles: variantclasses in de kaart-regex meenemen. Chunk 16
  GEBOUWD (2026-08-18): REVIEWS — CPT 'sokkies_review' (menu Reviews,
  ster-icoon; titel = klantnaam, ACF quote (zonder aanhalingstekens,
  site zet ze erom)/functie ("Naam — Functie")/sterren 1-5) + layout
  'testimonial' ("Reviews-slider", categorie Reviews): stijl standaard|
  licht (testimonial-light)|geel (testimonial-yellow)|offerte
  (testimonial-offer), titel (leeg = "Wat klanten zeggen"),
  reviews-relationship (leeg = alle). deel-testimonial.php gedeeld
  (kopscore/aantal uit opties; sets <8 cyclen tot ≥8 slides zoals
  htmlv); PDP-template's verbatim testimonial-yellow VERVANGEN door het
  deel. GESEED: de 5 unieke reviews uit collectie's slider (demo-copy,
  ID 150-154). over-ons' .overons-reviews = ander component
  (over-ons-chunk). testimonial.png-thumbnail. Chunk 17 GEBOUWD
  (2026-08-18): layout 'case_grid' ("Cases-overzicht met filters",
  categorie Cases — de kern van de reviews-en-cases-pagina): titel +
  cases-relationship (leeg = alle); filterchips worden AUTOMATISCH
  gegenereerd uit de sokkies_case_type/-branche-termen die op de
  getoonde cases staan (data-value = termslug, kaarten dragen
  data-type/data-branche — custom.js' bestaande filter+Meer laden-IIFE
  (#caseGrid/#caseEmpty/#caseMore, STEP 8) pakt het 1:1 op; kaartlink =
  eigen detailpagina). Extra branche-terms geseed uit de statische
  chips (Bouw/Sponsor/Goed doel). De pagina zelf is nu samenstelbaar:
  hero + case_grid + cases (stijl reviews) + brands (beige) + faq +
  cta_final. case_grid.png-thumbnail. Chunk 18 GEBOUWD (2026-08-18): layout
  'faq_pagina' ("FAQ-pagina (zoeken + categorieën)", categorie
  Veelgestelde vragen) — de complete veelgestelde-vragen-opbouw in één
  layout: simple-hero met breadcrumb/titel/sub + zoekformulier
  (#faqSearch), chips + dropdown-variant (.faq-cats-select, eerste term
  actief) en de faq-cats-list met per FAQ-categorie een groep
  (id/data-cat = termslug, h2-kop, vragen uit de CPT; allereerste vraag
  open). Groepvolgorde = term-aanmaakvolgorde (orderby id — de seed
  volgde de paginavolgorde); hide_empty dus lege categorieën verschijnen
  niet. Zoekfilter/chips/dropdown-JS was al class-gebaseerd in custom.js
  — geen JS-wijzigingen. Velden: titel/subtekst/zoekveld-placeholder.
  Pagina = faq_pagina + cta_final (contactregel aan). faq_pagina.png-
  thumbnail. PAGINA-ASSEMBLAGE GESTART (2026-08-18, koerswissel
  Kulwant: "componenten klaar → pagina's vullen"): secties worden
  PROGRAMMATISCH gevuld via update_field(field_sokkies_secties, rows)
  met acf_fc_layout + veldkeys. (1) HOMEPAGE (#22) = 11 secties 1:1
  htmlv-volgorde: hero (breadcrumb uit, [bedrukken]-geel, 3 usps,
  rating, 2 knoppen, onderregel → /downloads/, gallery slider1-9 —
  slider9 alsnog naar media), brands, impact, collection (R/S/B/Kerst
  handmatig), process, calculator, gift, cases (fotostrip AAN), 
  brand_intro, faq (bron kies: home-vragen ID 50-57, link_alle UIT —
  home had geen faq-more) en cta_final. (2) NEGEN ONTBREKENDE PAGINA'S
  AANGEMAAKT (#156-164: veelgestelde-vragen, reviews-en-cases,
  toepassingen, partners, downloads, waarom-sokkies, offerte,
  sample-request, bedankt — chunk 2 had er maar 7) + rewrite-flush.
  (3) veelgestelde-vragen = faq_pagina + cta_final (contactregel,
  voetjes uit). (4) reviews-en-cases = hero + case_grid + cases
  (reviews-stijl) + brands (beige) + faq (categorie bestellen) +
  cta_final; hero-copy 1:1 nagezet na een parafrase-misser (les:
  eerst extraheren, dan pas invullen). Sectievolgordes geverifieerd
  via curl op alle drie. WERKWIJZE COMPLEET (2026-08-18): NIEUW
  layout 'steps' ("Stappenkaarten (slider met foto's)", categorie
  Werkwijze — steps-swiper + steps-nav uit custom.js; kaart zonder foto
  toont de "Image placeholder"-chip zoals het ontwerp; leeg = de 4
  statische stappen) + pagina #16 samengesteld met 7 secties 1:1:
  coll_hero (standaard fotoset = werkwijze's set), steps, cases (roze +
  fotostrip), calculator (roze), brand_intro (licht_werkwijze met de
  eigen "Zo laat je sokken bedrukken bij Sokkies"-teksten), faq (de 8
  werkwijze-vragen GESEED als ONGECATEGORISEERDE CPT-posts ID 165-171 —
  bewust zonder categorie zodat ze NIET op de FAQ-pagina verschijnen;
  datum = gisteren zodat de nieuwste-8-fallback intact blijft; "Wat als
  ik nog geen ontwerp heb?" bestond al en is hergebruikt) en cta_final.
  Volgorde server-side geverifieerd. steps.png-thumbnail. COLLECTIE COMPLEET (2026-08-18): NIEUW layout
  'compare' ("Vergelijkingstabel soktypes", categorie Collectie —
  kolommen-repeater (naam+badge; kolom 1/3/5 positioneel is-featured) +
  rijen-repeater met waarden-subrepeater (LEEG veld = groen vinkje);
  leeg = de statische 5x7-tabel) + cases-stijl 'collectie' via NIEUWE
  sectie_klasse-override in deel-cases (sectie heet daar
  case-inner-page, NIET cases; voetjes/strip uit). Pagina #12
  samengesteld met 9 secties 1:1 (oude TESTsecties van de chunk-rondes
  vervangen): coll_hero (2 knoppen + 6 usps), types_grid, compare,
  calculator (beige = calculator-bg), process_split, cases (collectie),
  testimonial, faq (home-set 50-57 mét Bekijk alle vragen), cta_final.
  LES scriptedits: bash-quoting verminkte een python-replace 2x
  (assert! en uiteindelijk sed op regelnummer) — scratch-scripts
  voortaan met sed/regelnummer patchen of het script opnieuw schrijven.
  compare.png-thumbnail. TESTRESTEN-SWEEP (2026-08-18, n.a.v. Kulwants
  "collectie was testdata"): alle 17 pagina's doorlopen — collectie
  bleek al de echte htmlv-opbouw te dragen (herbouwd in dezelfde
  chunk); GEWIST: contact (test-cta_final uit chunk 3) en duurzaamheid
  (test-hero uit chunk 5) — beide nu leeg tot hun eigen
  assemblage-chunk; WP's standaard Sample Page naar de prullenbak.
  Status samengesteld: home/collectie/werkwijze/veelgestelde-vragen/
  reviews-en-cases; leeg wachtend: configurator/over-ons/contact/
  duurzaamheid/toepassingen/partners/downloads/waarom-sokkies/offerte/
  sample-request/bedankt. CONFIGURATOR COMPLEET (2026-08-18):
  hero-veld 'compact' VERVANGEN door 'variant' (standaard|offerte|
  configurator — banner-class + knoppenwrapper conf-hero-btns; geen
  data-migratie nodig, compact was nergens 1); NIEUW layout 'conf_demo'
  ("Configurator-voorbeeld", categorie Extra's: foto + 3 punten, leeg =
  statisch incl. doodles); NIEUW STICKY-SYSTEEM: paginaveld
  'mobiele_balk' (geen|knop=conf-sticky|twee_knoppen=uc-sticky|
  contact=funnel-sticky via deel-funnel-sticky.php met opties-gegevens)
  gerenderd in page.php ná de secties; single-case kreeg de conf-sticky
  hard (conform statisch); PDP had pdp-sticky al. Balken gezet:
  collectie=twee_knoppen, werkwijze/vgv/reviews-en-cases/configurator=
  knop, home=geen. Pagina #14 samengesteld met 10 secties 1:1: hero
  (configurator-variant, knop 1 = '#'-stub — configurator-app is latere
  fase), conf_demo, process_split (configurator), collection (patroon,
  "Met welk type sok start je?", "Bekijk alle types"), designed, cases
  (effen, geen voetjes), testimonial (licht), brand_intro (geel), faq
  (home-set + Bekijk alle vragen), cta_final. LES: veld-insert in de
  secties-groep brak 1x de arraystructuur (veld belandde buiten
  'fields') — parse-error direct gefixt; altijd meteen linten.
  conf_demo.png-thumbnail. Funnel-sticky-extractie: knoppen zijn kale
  <a>'s met <span>-labels (geen btn-class) — regex daarop aangepast. DOWNLOADS + CONTACT COMPLEET (2026-08-18): (1)
  layout 'dl_cards' ("Download-kaarten", Extra's): kaarten-repeater met
  foto (leeg = placeholder-chip zoals ontwerp), titel/tekst, BESTAND
  (file-veld, wint en krijgt download-attribuut) óf link; leeg = de 4
  statische kaarten (Aanvragen → #mis-niets). Downloads (#160) = hero
  (beige) + dl_cards + cta_formulier + conf-sticky. (2) layout
  'contact_formulier' ("Contactformulier met contactkaart",
  Actieblokken — alleen een message-veld: formulier = htmlv-stub
  #contactForm tot de formulierenfase; ct-direct-kaart en legal-links
  1:1, tel/wa/mail uit opties). NIEUW FOOTER-SYSTEEM: paginaveld
  'footer_variant' (volledig|mini) — footer.php rendert
  deel-mini-footer.php (1:1 uit contact.html, opties-gewired) en stopt
  dan; volledige footer ongemoeid (home geverifieerd). Contact (#20) =
  hero (coral, "Neem [contact] op") + contact_formulier + contactbalk
  (funnel-sticky) + MINI-footer; main.contact-slugclass geeft de
  pagina-achtergrond. 8/16 pagina's samengesteld. TOEPASSINGEN COMPLEET (2026-08-18): layouts
  'usecase_why' ("Waarom-blok (intro + 4 punten)", Tekstblokken) en
  'usecases_flat' ("Toepassingen (6 kaarten)", Extra's — usecases-head/
  usecases-grid-wrappers 1:1); PROMOKAART-SYSTEEM: opties-tab Promokaart
  (actief/foto/titel/tekst/link, defaults = de kerstkaart met "Bekijk")
  + paginaveld promo_kaart (aan|uit) — gerenderd in footer.php (alleen
  volle footer; nooit op soktype-singles conform XD; uit gezet op vgv +
  downloads); coll_hero-titel gebruikt nu sokkies_kop(…,'title-accent')
  (toepassingen-conventie) en eigen kolomfoto's cyclen tot ≥4 slides.
  BUGFIX: de chunk-11 upgrade sokkies_kop($tekst,$klasse) bleek NOOIT
  geland (eerste build brak vóór de functions.php-edit; de rerun miste
  die stap — PHP slikt extra argumenten geruisloos, dus conf-checks
  text-coral was stil kapot) — nu écht toegepast en geverifieerd
  (title-accent + text-coral live). Pagina #158 = 10 secties 1:1: hero
  (eigen use-case-hero1-4-marquees), usecase_why, usecases_flat,
  collection (beige), cases, calculator (beige), process_split,
  brand_intro (licht), faq (8 pillar-vragen geseed, "Wat is de minimale
  afname?" hergebruikt), cta_final + uc-sticky + promokaart. 9/16. DUURZAAMHEID COMPLEET (2026-08-18): drie
  layouts in NIEUWE categorie Duurzaamheid — 'dz_certs'
  ("Certificaten-tabs (coral)": introregel ([geel]/<br>), tabs-repeater
  label/titel/tekst/noot/foto, leeg = de 6 statische tabs (tab 1 =
  echte OEKO-TEX-copy, 2-6 = bekende concepten; pane-foto's 2-6 =
  slider-placeholders); tabs-JS + 992-dropdown was al class-gebaseerd),
  'dz_keur' ("Keurmerk-kaarten": titel + kaarten logo/titel/tekst, leeg
  = OEKO-TEX/GOTS/BSCI) en 'dz_points' ("Puntenblok met fotocollage":
  story-collage klein+groot (leeg = duur-img2/3), titel/intro/punten-
  repeater (nummers auto)/slotregel/knop → contact). Pagina #28 = hero
  ("[Hoe duurzaam] zijn we nu écht?") + dz_certs + dz_keur + dz_points
  + cta_final ("Sokken met een verhaal?", 2 knoppen, voetjes achter;
  witte basis via page-scope). LES HERHAALD: CTA-copy eerst 2x fout
  geparafraseerd, daarna 1:1 uit htmlv gezet ("Vraag gratis
  proefdesign aan" + sub met <br>) — cta_final-sub kreeg daarvoor
  nl2br-ondersteuning. conf-sticky aan. 10/16. PARTNERS COMPLEET (2026-08-18): NIEUWE
  taxonomie sokkies_logo_cat (Partnercategorieën, admin-kolom) op de
  Merklogo-CPT + vier layouts in NIEUWE categorie Partners —
  'pt_perks' (titel + 4 kaarten), 'pt_partners' (logo-grid: chips =
  termen-in-gebruik, wrapper .pt-partners-chips met kale buttons
  (class 'active' op Alle — NIET chip/is-active, JS-contract
  geverifieerd), kaart data-cat = termslug; CMS toont elk logo 1x
  (statisch = 26 herhaalde demo-kaarten voor dichtheid — bewust
  verschil); round-robin-democategorieën geseed = bekende klantvraag),
  'pt_otp' (vaste legs/doodle-exports + collage klein/groot leeg =
  op-img1/2 + titel/tekst) en 'pt_dl' (2 brochure-kaarten met
  bestand-of-link + placeholder-chips + formulier-kaart
  #partnerDownloadsForm-stub + sticker-tekst). Pagina #159 = 7 secties
  1:1: coll_hero (eigen fotoset incl. sock-img-right/slider-grid1 naar
  media), pt_perks, pt_partners, pt_otp, faq_geel ("Veelgestelde
  vragen voor partners", 8 vragen geseed ongecategoriseerd, antwoord 1
  echt/2-8 concept), pt_dl, cta_final (voetjes uit) + conf-sticky +
  promokaart. 11/16. WAAROM-SOKKIES COMPLEET (2026-08-18): drie
  layouts in NIEUWE categorie Waarom Sokkies — 'ws_intro'
  ("Waarom-intro (6 fotokaarten)": breadcrumb + titel/sub + kaarten-
  repeater min=max=6 in het VASTE masonry-skelet (ws-row-sm-lg/
  lg-sm/offset/gap — skelet verbatim, inhoud per positie via
  counter-substitutie zoals de PDP-usecases)), 'ws_compare' ("Sokkies
  vs. de rest": rijen-repeater label/wij/rest — wij leeg = groene
  check, rest 'X' = rode X, tekst (Soms/Vaak) = tekst; kop met
  SOKKIES-logo-svg; leeg = de statische 10 rijen X/X/X/Soms/Vaak/Soms/
  X/Soms/Soms/X, server-side geverifieerd) en 'ws_gets' ("Wat je
  krijgt": punten-repeater (nummers auto) + collage-gallery kolom 1 =
  foto 1+3, kolom 2 = 2+4; wrappers ws-gets-inner/left/imgs/imgcol
  1:1 — eerste generatie had een fout skelet (extra div + collage in
  de linkerkolom), herschreven). LES: tbody-rijen hadden
  <th scope="row"> (regex-mis #1) en de gets-wrappers heetten
  imgs/imgcol (niet collage/col). Pagina #161 = ws_intro + ws_compare
  + ws_gets + cta_final ("Benieuwd wat het<br>voor jou kost?", witte
  basis via page-scope, feet aan) + conf-sticky + promokaart. 12/16 —
  alleen over-ons en de funnel (offerte/sample/bedankt) resten. OVER-ONS
  COMPLEET (2026-08-18): vijf layouts — 'overons_story' (categorie Over
  ons: titel + wysiwyg-tekst (default = de 2 statische alinea's incl.
  strong) + collage-gallery dambord sm/lg om-en-om, leeg = howit-1..4),
  'timeline' ("Tijdlijn-slider": slides-repeater foto/jaar/titel/tekst
  — elke REGEL in het tekstveld wordt een eigen <p>; leeg = de 8
  statische jaren 2025-2016; t-prev/t-next + timeline-dashes 1:1),
  'overons_values' (waarden-repeater met optioneel icoon — leeg vak =
  de bewuste dashed placeholder), 'overons_reviews' (categorie Reviews:
  volle-breedte carrousel uit de Review-CPT — functie-veld = de
  rolregel, quotes in ldquo/rdquo, cyclet tot ≥6; kop met score/aantal
  uit opties + "Uit X reviews" → reviews-pagina) en 'overons_duurz'
  (titel/tussenkop/tekst (default bevat de bekende "[Korte tekst
  overnemen.]"-placeholder 1:1)/collage groot+2 klein (leeg =
  sustain-1..3)/link → duurzaamheid; doodle vast). Pagina #18 = 8
  secties 1:1: hero ([De mensen]-geel + about-hero-1..7-gallery naar
  media), story, timeline, impact (pluspunten UIT = egaal geel via
  page-scope), values, reviews, duurz, cta_final ("Benieuwd wat we
  voor<br>je kunnen maken?" — br-positie eerst fout, 1:1 nagezet; 2
  knoppen; voetjes OVER het paneel = de over-ons-variant) +
  conf-sticky. 13/16 — alleen de funnel (offerte/sample/bedankt) rest. FUNNEL
  COMPLEET MET STUBS (2026-08-18, besluit Kulwant "static stubs now,
  Gravity Forms later"): drie VERBATIM layouts in NIEUWE categorie
  Funnel (elk alleen een message-veld; asset-/href-herschrijving +
  tel/wa/mail uit opties) — 'offerte_funnel' (quote-section-wizard +
  application-section; custom.js-wizard werkt incl. stepper),
  'sample_funnel' (sample-quote + application-sample-request) en
  'bedankt_inhoud' (thanks-hero + thanks-status + follow).
  Pagina's: offerte (#162) = hero (offerte-variant, 3 usps, rating,
  [vrijblijvende<br>offerte]-geel) + wizard + testimonial (offerte) +
  faq (licht, 6 offerte-vragen geseed ongecategoriseerd, "Vragen
  over<br>de offerte.") + brands (inner); sample-request (#163) = hero
  (4 usps) + sample_funnel + testimonial (offerte) + brands (inner);
  bedankt (#164) = bedankt_inhoud. Alle drie: mini-footer +
  contactbalk (funnel-sticky). TESTRONDE-KULWANT GESTART (2026-08-19).
  FIX #1: hero-layout plakte 'hero-slider-section' op de sectie zodra
  de fotoslider aanstond — die class is van de coll_hero (beige) en
  maakte de home/over-ons-hero beige i.p.v. coral; conditionele class
  verwijderd (statisch home r222 = kale hero-section), geverifieerd op
  home (coral)/collectie (slider-class blijft)/offerte. Kleurmodel
  blijft bewust page-scope + expliciete stijl-switches — geen vrije
  kleurvelden. BEWUSTE AFWIJKING #1 (verzoek Kulwant): hero-subtekst
  op HOME gestyled (het XD heeft daar geen sub) — `.home .banner-section
  p` in THEMA-style.css (zelfde recept als duurzaamheid: wit/body-lg/
  880px/26px; gecommentarieerd als WP-toevoeging; htmlv onaangeroerd;
  geen bandregels nodig — tokens schalen mee). FIX #2: SVG-uploads
  stonden WP-standaard uit ("cannot be processed") — upload_mimes +
  wp_check_filetype_and_ext-filters in functions.php, ALLEEN voor
  manage_options-gebruikers (meer redacteuren later → Safe SVG-plugin);
  admin-css voor svg-previews; end-to-end getest via sideload (mime
  image/svg+xml ✓, testbestand opgeruimd). FIX #3: kaartenrij-layout
  (collection) accepteerde >4 soktypes en brak het grid — relationship
  'max' => 4 + harde array_slice(0,4) in de partial (geldt voor alle 3
  stijlen; instructie verwijst naar types_grid voor alle 10); home
  rendert weer 4 ondanks oude 6-selectie. JURIDISCHE PAGINA CMS-BAAR (2026-08-21, verzoek Kulwant): NIEUWE
  categorie Juridisch met layout 'juridisch' ("Juridische pagina (index +
  artikelen)"). juridisch.html is in htmlv expliciet een TEMPLATE ("titel
  en datum per juridische pagina aanpassen"), dus ÉÉN layout voor álle
  juridische pagina's (voorwaarden/privacy/cookies). Velden: kruimelpad
  (leeg = titel), titel (leeg = paginatitel), datum, intro (wysiwyg),
  index_titel (leeg = "Op deze pagina:"), artikelen-repeater (kop +
  wysiwyg-tekst) en print_knop (default aan); rijke tekst loopt via
  sokkies_rijke_tekst() — zelfde guard als de FAQ-antwoorden.
  NUMMERING + ANKERS TELLEN ZELF: artikel N krijgt id="jr-N", de kop
  wordt "N. Titel" en het index-item linkt naar #jr-N — index en
  artikelen kunnen niet meer uit de pas lopen (statisch stonden ze los
  van elkaar onderhouden). BEWUSTE AFWIJKING #3 van de "leeg = statische
  inhoud"-regel: de juridische INHOUD (titel/datum/intro/artikelen) valt
  NIET terug op de statische tekst — een lege privacyverklaring zou
  anders de volledige algemene voorwaarden tonen, en een overgeërfde
  "laatst bijgewerkt"-datum is op een juridische pagina misleidend;
  alleen de chrome (index-kop, printknop) heeft een fallback.
  PAGE-SCOPE NIEUW PATROON: .juridisch hangt in htmlv aan de slug, maar
  sokkies_main_class() zet die class nu op basis van de SECTIE (de
  secties-meta bevat 'juridisch') — zo krijgt elke nieuwe juridische
  pagina de beige kop zonder dat de uitzonderingsmap moet meegroeien.
  Pagina #813 'Juridisch' (slug juridisch) aangemaakt en 1:1 geseed uit
  juridisch.html via DOM-EXTRACTIE i.p.v. overtypen (de bekende
  parafrase-les): 15 artikelen, index-labels bleken exact gelijk aan de
  artikelkoppen en de ids liepen sequentieel jr-1..jr-15, dus de
  auto-nummering is een getrouwe reproductie. Geen mobiele balk,
  volledige footer, promokaart uit — conform de statische pagina.
  VERIFICATIE: .jr-content genormaliseerd BYTE-IDENTIEK aan htmlv (5680
  bytes), de kop identiek op twee bewuste verschillen na (home-link →
  home_url(), svg-fill → currentColor conform de kruimelpad-teamfeedback
  van 2026-08-20, en de svg-export-id's eruit zoals in simple_hero); op
  390 gemeten tégen de statische pagina = identiek (bodyTop 407,
  indexTop 770, index position:fixed onderbalk, 0 h-scroll); accordeon
  toggelt, alle 15 ankers resolven, printknop aanwezig, 0 console-errors.
  Thumbnail juridisch.png (1600px) via een tijdelijke minipagina —
  htmlv daarna weer opgeruimd (0 wijzigingen in htmlv/). LET OP: de
  footer-legal-links (Algemene voorwaarden / Cookieverklaring /
  Privacy) zijn nog #-stubs, dus de pagina is voorlopig alleen via
  /juridisch/ bereikbaar; privacy- en cookiepagina wachten op echte
  klantteksten. HOOFDMENU CMS-BAAR (2026-08-21,
  verzoek Kulwant): Website-instellingen kreeg het tabblad Hoofdmenu met
  de repeater 'hoofdmenu' — per item label, link (ACF-linkveld, dus
  paginakiezer óf eigen adres), toggle "Uitklapmenu tonen" (hangt de
  mega eronder), toggle "Alleen in het mobiele menu" (= de menu-home-
  class, waarmee Home op desktop verborgen blijft zoals in het XD) en
  'actief_bij' (post_object, meerdere pagina's) voor verzamelitems.
  Slepen = volgorde. header.php loopt nu over sokkies_hoofdmenu()
  (functions.php); de mega is losgetrokken naar
  template-parts/deel-mega.php zodat de loop leesbaar blijft.
  ACTIEF-STATE WORDT ZELF BEPAALD: url_to_postid() op de link + de
  pagina's uit actief_bij — Inspiratie licht zo nog steeds op bij
  toepassingen/reviews-en-cases/downloads. BUGFIX daarbij: het
  Home-item had 'active' HARDCODED in de markup, dus élke WP-pagina
  markeerde Home als huidige pagina (statisch verspringt 'active' netjes
  per pagina — geverifieerd op home/contact/over-ons/werkwijze). Dat is
  nu data-gestuurd en klopt weer. Leeg = de statische nav 1:1 uit htmlv
  (zelfde fallbackregel als de secties), en de 7 items zijn geseed zodat
  ze in de admin zichtbaar en sleepbaar zijn. OPGERUIMD:
  register_nav_menus('hoofdmenu') stond sinds chunk 1 in sokkies_setup()
  maar werd nergens gerenderd (geen wp_nav_menu in het thema, 0 menu's
  in de DB) — weg, anders bouwt de klant straks een menu onder
  Weergave → Menu's dat niets doet. VERIFICATIE: de <ul class="menu">
  is genormaliseerd BYTE-IDENTIEK aan htmlv/home.html (742 bytes, mega
  eruit gefilterd omdat die CMS-gestuurd is), zowel op de fallback als
  op de geseede CMS-data; active-state gecontroleerd op 9 pagina's;
  mega opent/sluit met 4 bestsellers, 6 types, 3 usps, mega-back en
  mob-title; op 390 opent de burger alle 7 items incl. Home, submenu +
  terugknop werken, 0 h-scroll; 18 routes 200, 0 console-errors.
  Los getest met een hernoemd item + een extra item (Juridisch kreeg
  vanzelf 'active' op zijn eigen pagina), daarna teruggezet.
  LET OP: de optiewaarde staat in de DB, dus LIVE draait op de
  code-fallback tot iemand het tabblad één keer opslaat — dat rendert
  exact hetzelfde menu, dus de site is meteen goed; pas bij wijzigen
  moeten de items daar worden ingevuld. HEADERKNOP "GRATIS PROEFDESIGN" DYNAMISCH
  (2026-08-21, melding Kulwant: knop had geen link): in htmlv is dit op
  alle 21 pagina's een <button class="cta"> ZONDER href — een stub, net
  als "Bekijk collectie" in de mega was. Dezelfde knoptekst staat elders
  in dezelfde build wél als <a href="offerte.html">, dus /offerte/ is de
  bedoelde bestemming en nu ook de fallback. Website-instellingen →
  Hoofdmenu kreeg onderaan: cta_tonen (default aan), cta_label (leeg =
  "Gratis proefdesign") en cta_link (leeg = /offerte/, target
  ondersteund) — gerenderd via sokkies_header_cta() in functions.php.
  BEWUSTE AFWIJKING #4 (pixels): een <button> erft géén font-family, dus
  de statische knop rendert in ARIAL terwijl élke andere .cta op de site
  roc-grotesk is. Als <a> erft hij wel, waardoor de knop 43→45px hoog en
  185,9→189,8px breed wordt op 1920/1600/1440/1280 (768: 35→36 en
  145,6→148,9). Font-size blijft 15px, padding/kleur/radius identiek, de
  .nav-wrap blijft 68px hoog (geen layoutverschuiving) en ≤520 is de
  knop in beide varianten display:none. De knop volgt nu dus de
  huisstijl in plaats van de Arial-toevalligheid van de stub — terug te
  draaien met één regel als het XD de smallere knop wil.
  Getest: standaard/aangepast label+link+target/uit-toggle, 10 routes
  200, 0 console-errors. FOOTERMENU CMS-BAAR (2026-08-21, verzoek
  Kulwant): Website-instellingen kreeg het tabblad Footermenu — veld
  footer_titel (leeg = "Sokkies") en de repeater 'footermenu' met per
  link label, link (ACF-linkveld) en KOLOM (button_group Links/Rechts,
  want .footer-links-cols is een grid van twee <ul>'s: statisch 5 + 6).
  Slepen = volgorde; lege rijen worden overgeslagen; een kolom zonder
  items rendert geen <ul>. Gerenderd via sokkies_footermenu() in
  functions.php, dat array(1 => [...], 2 => [...]) teruggeeft. Leeg =
  de statische lijst 1:1 (zelfde fallbackregel als secties/hoofdmenu),
  en de 11 links zijn geseed zodat ze in de admin zichtbaar zijn.
  VERIFICATIE: .footer-links genormaliseerd BYTE-IDENTIEK aan
  htmlv/home.html (541 bytes) op zowel de fallback als de geseede data;
  grid blijft 2 kolommen 5+6, gap 24px, 0 h-scroll, 0 console-errors;
  los getest met hernoemen, een andere link, een item naar de andere
  kolom en een extra item — daarna teruggezet. De mini-footer
  (contact/offerte/sample/bedankt) heeft géén linkkolommen en is dus
  ongemoeid. NOG HARDCODED IN DE FOOTER (bewust buiten scope, zijn geen
  menu): de socials (3x #-stub), de reviewregels "uit 300+/120+
  reviews" (#-stub, QA #7-klantvraag) en de legal-regel met Algemene
  voorwaarden/Cookieverklaring — die laatste staan nog op # terwijl de
  Juridisch-pagina inmiddels bestaat. LOSSE VONDST: in
  deel-mini-footer.php staat het telefoonnummer als ZICHTBARE TEKST
  hardcoded (+31 (0)413 410 411) terwijl de href wél
  sokkies_tel_href() gebruikt — wijzigt iemand het nummer in
  Website-instellingen, dan verspringt de link maar niet de tekst. MERKVERHAAL INKLAPBAAR (2026-08-24, verzoek Kulwant +
  referentievideo uit het XD): layout brand_intro kreeg twee velden —
  'inklappen' (true_false, default UIT) en 'inklap_hoogte' (number,
  default 340px, conditional). Staat inklappen aan, dan wordt de tekst
  (tekst_1 + tussenkop + tekst_2) in .brand-collapse gewikkeld en wordt
  de Lees meer-link een UITKLAPKNOP (href="#", data-brand-toggle,
  aria-expanded) in plaats van een doorlink — precies wat de XD-video
  toont: ingeklapt "Lees meer" met pijl omlaag, uitgeklapt dezelfde
  tekst met de pijl 180° gedraaid. JS in THEMA-custom.js, CSS in
  THEMA-style.css (htmlv onaangeroerd). BEWUST GEEN gradient-fade over
  de afknip: masks zijn op dit project verboden (Chrome/macOS-incident),
  dus een nette clip. De ingeklapte hoogte wordt in JS AFGEROND OP HELE
  TEKSTREGELS (lineHeight van de eerste <p>) — een kale px-waarde knipt
  anders willekeurig dwars door een regel; 340 wordt zo 336 = 14 regels.
  Past de tekst al binnen de hoogte, dan verdwijnt de knop en gaat de
  clip eraf (geen dode "Lees meer"). <noscript> zet de max-height uit,
  zodat de tekst zonder JS volledig staat; de content zit sowieso altijd
  in de DOM (SEO/screenreaders ongemoeid). AAN op HOME sectie 9;
  werkwijze/configurator/toepassingen staan UIT en houden hun gewone
  doorlink (geverifieerd: wrapper 0, href /over-ons/ resp.
  /toepassingen/). Getest 1600 + 390: ingeklapt 336px, uitgeklapt 946
  resp. 1471px, alle tekst zichtbaar, 0 h-scroll, 0 console-errors; ook
  de "past-al"-situatie getest met hoogte 5000. LES bij testen in een
  VERBORGEN browserpaneel: CSS-transities lopen daar niet door, dus meet
  met transition:none — anders lijkt de hoogte onveranderd. LOKALE DB:
  home's titel/tekst_1 zijn uit de LIVE site overgenomen (het team had
  daar SEO-tekst toegevoegd die lokaal ontbrak) — anders viel er niets
  in te klappen; dat betekent ook dat lokaal en live NIET overal gelijk
  zijn, live loopt op content voor.  MERKVERHAAL — VERVOLG (2026-08-24, teamfeedback na
  livegang van het inklappen): (1) STATISCHE FALLBACK ERUIT op de hele
  brand_intro-layout — titel/tekst_1/tussenkop/tekst_2 tonen niets meer
  als het veld leeg is. Op de homepage stonden Tussenkop en Tekst (onder)
  leeg in de admin terwijl de frontend tóch tekst liet zien; dat kwam uit
  de `?:`-fallbacks in de partial, die bovendien de tekst van werkwijze/
  configurator dupliceerden. Ook <h2>, de eerste <p> en de Lees meer-link
  staan nu achter een guard: geen lege tags meer, en zonder link én zonder
  inklappen verdwijnt de link helemaal. LET OP: werkwijze/configurator
  hadden die teksten als ECHTE veldwaarden (geseed), dus die pagina's
  veranderen niet. (2) LUCHT boven de knop: .brand-intro-toggle krijgt
  margin-top 22px — alleen op de inklap-variant, zodat de gewone doorlink
  op de andere pagina's niet verspringt. (3) SOEPEL INKLAPPEN: na het
  uitklappen zet de transitionend-handler max-height op `none`, en van
  `none` naar een px-waarde animeert niet — vandaar de sprong bij sluiten.
  Nu wordt eerst de huidige hoogte vastgepind, een reflow geforceerd en
  dan pas ingeklapt. Geverifieerd op 1440: 336px dicht (14 regels), 769px
  open, weer 336px dicht, marge 22px, geen h6/tweede alinea bij lege
  velden. LES bij meten in het browserpaneel: is het paneel verborgen dan
  is innerWidth 0 en wordt élke hoogte onzin (een alinea werd 5976px) —
  altijd eerst een echte viewport zetten. (4) COPY voor tussenkop/
  tekst_2 is als VOORSTEL aangeleverd, niet zelf op live gezet: het is
  klantcopy. Bewust geen minimale afname genoemd zolang 30-vs-50 open
  staat.  MERKVERHAAL — RONDE 3 (2026-08-24): (5) KNOPTEKST WISSELT: nieuw veld
  label_open ("Knoptekst uitgeklapt", leeg = "Lees minder"); de labels
  gaan als data-label-dicht/-open mee en JS wisselt de tekst in een
  <span data-brand-label>. Die span komt ALLEEN bij inklappen, zodat de
  markup op werkwijze/configurator/toepassingen ongewijzigd blijft. Het
  XD toont daar 2x "Lees meer" met alleen een gedraaide pijl; op verzoek
  van Kulwant wisselt de tekst nu wel. (6) AFKNIP OP MOBIEL: afronden op
  regelhoogte bleek niet genoeg — de marges TUSSEN alinea's schuiven de
  regels op, waardoor de knip verderop alsnog dwars door een regel viel
  op 390. Nu zoekt knipHoogte via een TreeWalker plus
  Range.getClientRects de onderkant van de laatste regel die nog helemaal
  past, en dat wordt de hoogte: 340 wordt 333 op zowel 390 als 1440, met
  0 doorgesneden regels. Herberekend na document.fonts.ready, want
  webfonts veranderen de afbreking, en debounced bij resize. LES: meten
  in het VERBORGEN browserpaneel misleidt dubbel — innerWidth is 0 en
  CSS-transities lopen niet door, dus max-height stond al op 333 terwijl
  offsetHeight nog 340 gaf. Zet transition:none of meet headless.  LIJSTEN IN SPEC-ANTWOORDEN (2026-08-24, melding Kulwant op
  /collectie/bamboesokken/): het team zette in de wysiwyg van pdp_specs
  een <ul>, maar htmlv kende daar geen lijsten, dus er was GEEN styling —
  <li> viel terug op de donkere basiskleur (onleesbaar op het blauwe
  vlak), met browser-bullets en 40px inspring, terwijl .spec-a-inner p wel
  wit is. Toegevoegd in THEMA-style.css: .spec-a-inner ul/ol/li krijgen
  dezelfde kleur, fontgrootte en regelhoogte als de alinea, 24px inspring
  en 10px tussenruimte. Op verzoek GENUMMERD: list-style decimal op zowel
  ul als ol, zodat een bullet-lijst uit de editor toch 1. 2. 3. toont —
  semantisch netter is de nummerlijst-knop in de editor (ol), die krijgt
  identieke opmaak. Alleen binnen .spec-a-inner, dus lijsten elders
  veranderen niet. LET OP: .faq-a-inner heeft hetzelfde gat — lijsten in
  FAQ-antwoorden zijn nog ongestyled (staat op lichte achtergrond, dus
  leesbaar, maar zonder marges/markeropmaak). LOKAAL: de 9 spec-rijen van
  Bamboesokken zijn uit LIVE overgenomen om dit te kunnen testen; lokaal
  stonden er 0.  SPECS-SECTIE GROEIT NU MEE (2026-08-24, vervolgmelding): met een lang
  spec-antwoord liep de tekst ONDER het blauwe vlak door en stond hij op
  wit. Oorzaak: .specs-section gebruikt bg_sock_dark-blue.svg met
  background-size:cover, en die vorm loopt onderin taps toe — de onderrand
  van het blauw zit op 62-82% van de SVG-hoogte (rechts ~67%). Zolang de
  sectie kort is valt die rand buiten beeld en oogt het vlak recht; groeit
  de sectie (accordeon open, CMS-tekst), dan schuift de punt mee omhoog en
  valt de tekst eronder. Een simpele background-color kon niet: de
  BOVENkant van de vorm is gebogen (de vorm begint op y=104 tot y=233,
  vandaar padding-top 234px) en zou dan dichtgesmeerd worden.
  OPLOSSING: nieuw asset bg_sock_dark-blue-tall.svg — identieke bovenrand,
  plus een rect vanaf y=260 (daar is de vorm sowieso schermbreed, gemeten:
  100% dekking van y=260 t/m y=1000) tot de onderkant van het canvas. Zo
  vult het blauw altijd door tot onder de tekst, ongeacht de hoogte.
  Geverifieerd door de SVG op canvas te sampelen: bovenrand exact gelijk
  (104/152/233 per kolom) en 100% dekking t/m y=1644. Alleen de
  THEMA-css wijst naar het nieuwe bestand; het origineel blijft staan en
  htmlv is onaangeroerd.  HERO-GALERIJ LIEP VAST (2026-08-24, melding Kulwant): de
  fotostrip onder de hero draaide tot het eind en STOPTE i.p.v. door te
  lussen. Zelfde familie als het merkenstrip-euvel van 2026-08-12/13, maar
  een andere oorzaak: met slidesPerView:'auto' houdt Swiper 11 standaard
  maar ÉÉN slide buffer aan (loopedSlides 1, loopAdditionalSlides 0). De
  strip is full-bleed en dus BREDER dan het venster (2640px op een
  1920-scherm), waardoor de continue drift die ene buffer voorbijliep, op
  isEnd kwam en bleef staan. Gemeten: doorklikken met slideNext liep op
  1920 vast bij stap 26; op 1440 viel het niet op, vandaar dat het eerder
  niet opviel. FIX: loopAdditionalSlides: 8 (loopedSlides wordt dan 9) +
  slides klonen tot de strip 4x de EIGEN containerbreedte vult — de
  drempel stond eerst op window.innerWidth, wat bij een full-bleed strip
  te laag is. Vloer van 200px per slide bij het meten, want op een koude
  load meten nog niet geladen foto's 0px (zelfde truc als de logo-vloer
  bij brands). Geverifieerd op 1920/1440/390: 90-100 stappen vooruit zonder
  vastlopen (3/2/6 volledige wraps), achteruit ook niet, 0 h-scroll, 0
  console-errors, pijlen werken nog. LET OP bij het patchen: str_replace op
  "loop: true, grabCursor: true" raakte OOK verticalMarquee en de
  designed-strip — die twee draaien prima en zijn teruggedraaid;
  loopAdditionalSlides staat nu alleen op de hero-galerij.  VOETJES OVER DE FAQ-TEKST (2026-08-24, melding Kulwant): met alle
  accordeons dicht viel het sokkenbeeld over de introtekst links. Het beeld
  is .cta-final-feet uit het VOLGENDE actieblok, absoluut op top:-90% (per
  band -79%/-70%), dus het steekt ~400px omhoog de FAQ in. In htmlv stonden
  er altijd 8 vragen en was links ruimte zat; via het CMS koos het team er
  6, waardoor de rechterkolom en dus de sectie krimpt en het beeld over de
  tekst schuift. Lokaal niet te reproduceren tot ik het aantal vragen naar 6
  bracht — toen 27px overlap op 1920. FIX: de linkerkolom reserveert de
  ruimte zelf via padding-bottom min(20vw, 380px), gescoped met :has() op
  .faq:has(+ .cta-final .cta-final-feet) en pas vanaf 992px (daaronder
  stapelt de grid en is er geen overlap). Omdat de grid align-items:start
  heeft, zet die padding een ONDERGRENS onder de sectiehoogte: is de
  rechterkolom lang genoeg, dan verandert er niets. Gemeten 1920: 8 vragen
  881px (was 875), 6 en 3 vragen 842px, overal 86-126px lucht; 1440: met 8
  vragen 769px = exact als voorheen, met 3 vragen 64px lucht; 390: regel
  slaat niet aan, 0 h-scroll. Geldt ook voor collectie/werkwijze, die
  dezelfde combinatie hebben; partners (faq_geel) en de FAQ-pagina
  (faq_pagina) matchen niet en blijven ongemoeid. LET OP bij testen:
  resizen herlaadt de pagina NIET, dus een eerder weggeknipt item blijft
  weg — meting leek daardoor drie keer hetzelfde.  PDP-THUMBNAILKOLOM SCROLLT (2026-08-24, melding Kulwant op
  /collectie/kerstsokken/): meer dan 5 productfoto's brak de layout. De
  kolom is een flex-column van thumbs van 140px met gap 10 — 5 x 140 +
  4 x 10 = 740, precies de hoogte van .prod-main. Bij 6+ rekte de grid-rij
  mee (gemeten 1490px bij 10 thumbs) en stak de strip 750px onder de
  hoofdfoto uit. FIX in THEMA-style.css, gescoped op min-width 992px:
  .prod-thumbs krijgt height:0 (haalt de kolom uit de rijberekening) plus
  min-height:100% (trekt hem terug tot exact de rijhoogte) en overflow-y
  auto. Zo hoeft er GEEN bandhoogte hardgecodeerd te worden: de kolom
  volgt automatisch de 740/590/445px die .prod-main per band heeft.
  .prod-thumb krijgt flex:0 0 auto zodat de thumbs niet platgedrukt
  worden. Onder 992px is .prod-gallery display:block met een eigen opzet;
  daar geldt de regel bewust niet. LET OP: met een zichtbare scrollbar
  worden de thumbs 130px breed i.p.v. 140 (scrollbar-width:thin kost 10px;
  het via ::-webkit-scrollbar op 4px zetten werkt NIET, Chrome laat
  scrollbar-width voorgaan en het werd zelfs 125px). Bewuste keuze: liever
  10px smaller met een zichtbare scrollhint dan een onzichtbare scrollbar.
  Bij 5 of minder foto's verandert er niets.  ZOEKEN TERUGGEDRAAID (2026-08-24, verzoek Kulwant: "werkt niet goed").
  De twee zoek-commits zijn met git revert ongedaan gemaakt (13ab738 en
  3225375 → reverts 2a47328 en 15aca30), dus: search.php weg, de
  zoekfilters uit functions.php weg, de .zr-*-opmaak uit style.css weg, de
  mobiele veldfix uit responsive.css weg en het headerformulier terug naar
  de stub zonder action/name. De site draait verder ongewijzigd
  (steekproef home/collectie/werkwijze/juridisch/PDP/FAQ allemaal 200).
  LET OP voor wie dit oppakt: /?s=… geeft nu weer 200 via index.php — dat
  is de kale thema-placeholder, niet iets bruikbaars; het formulier
  verzendt echter niets meer, dus bezoekers komen er niet. Wat er wél
  werkte staat in de teruggedraaide commits: doorzoeken van de
  ACF-sectievelden (post_content is leeg bij de sectiebuilder, dus
  standaardzoeken vindt alleen titels) plus een bereik van page/soktype/
  case. Het concrete gebrek dat tot terugdraaien leidde is NIET vastgelegd
  — navragen voordat dit opnieuw wordt gebouwd.  MERKENSTRIP STOPT NA EEN PAAR MINUTEN (2026-08-25, melding Kulwant
  met video): de marquee is GEEN doorlopende animatie maar een ketting van
  losse transities van 4s per slide, en Swiper plant elke volgende stap
  UITSLUITEND op het transitionend-event van de wrapper (waitForTransition
  staat standaard aan; in de bundle: wrapperEl.removeEventListener(
  "transitionend", y) … C()). Blijft die ene event uit, dan plant niemand
  een volgende stap en staat de strip stil terwijl autoplay.running gewoon
  true blijft — vandaar dat het in devtools nergens op lijkt. Twee
  bronnen daarvoor in de Swiper 11-broncode: slideNext no-opt zolang
  animating true is (loopPreventsSliding staat standaard aan: "if(n&&!d&&
  r.loopPreventsSliding)return!1") en een geannuleerde transitie vuurt
  transitioncancel, waar niets naar luistert. Eén gemiste event is dus
  fataal en onherstelbaar; de eerdere kloon-fix van 2026-08-12/13 stelde
  het moment alleen uit (40 slides x 4s = 2,7 min per ronde op 1280, meer
  op een breder scherm — dat verklaart de gemelde 3-4 minuten).
  WAT ER IS GEDAAN: een waakhond die elke 2s kijkt of de wrapper écht
  verschuift en de drift opnieuw aantrapt na ~4s stilstand (animating
  vrijgeven, autoplay herstarten, slideNext). Hij grijpt alleen in bij
  stilstand en stapt uit zodra document.hidden true is, want dan bevriest
  de browser de transities zelf. Plus loopAdditionalSlides: 4.
  WAT ER NIET IS AANGETOOND — eerlijk vastleggen: de storing is NIET
  gereproduceerd. Een basislijnrun van 260s liep gewoon door, en drie
  pogingen om de storing te injecteren (setTransition(0), animating=true,
  autoplay.stop() met running=true) herstelden ZOWEL met als zonder fix
  binnen 1s — die tests bewijzen dus niets. Wat wél is aangetoond: in een
  verborgen tab (document.hidden) staat de strip aantoonbaar stil met
  running=true en index 0, en de herstelactie van de waakhond haalt hem
  daar uit (index 0 -> 1 -> 2, translate 0 -> -187 -> -318). De waakhond
  is dus een bewezen vangnet voor een bewezen stilstandtoestand, maar de
  precieze oorzaak van de 3-4 minuten-melding blijft onbevestigd.
  VERMOEDEN dat het beste past: een tab die naar de achtergrond gaat —
  browsers leveren transitionend daar niet, en bij terugkomst is de ketting
  dood. Dat is precies wat de waakhond opvangt. loopPreventsSliding:false
  is bewust WEER VERWIJDERD: onbewezen en het kan een zichtbare sprong
  geven; de waakhond zet animating zelf al vrij. Marquees die nu goed
  lopen (hero-galerij, designed-strip, verticale kolommen) hebben hetzelfde
  patroon en dus hetzelfde risico, maar zijn bewust NIET aangeraakt. 
CONTACTFORMULIER — NEDERLANDSE MELDINGEN + GENUMMERDE FOUTENLIJST WEG
  (2026-08-25, melding Kulwant met twee screenshots, waarvan één het
  originele productieformulier als referentie).
  (1) DE GENUMMERDE LIJST (1..5) boven het formulier is geen opmaakkwestie
  maar de formulierinstelling `validationSummary` van GF. Die staat nu op
  false voor formulier 4 (GFAPI::update_form); GF laat de <ol> dan helemaal
  weg en zet class `hide_summary` op de h2 (form_display.php:5620-5640).
  BEWUST GEEN CSS-verstopping: de items in die lijst zijn focuslinks naar
  de foutieve velden — wegstylen laat ze in de tab-/screenreadervolgorde
  staan, weglaten niet.
  (2) NEDERLANDSE TEKSTEN. De site draait op locale en_US (WPLANG leeg) en
  Gravity Forms is een commerciële plugin: er komt dus géén nl_NL-taalpakket
  via WordPress.org — gravityforms/languages/ bevat alleen een .pot. Alle
  meldingen lopen wél door __()/esc_html__() met textdomain 'gravityforms'.
  Daarom in functions.php een vertaalkaart (sokkies_gf_nl_meldingen) op de
  filters gettext + gettext_with_context, ALLEEN front-end (is_admin()
  bewaakt) zodat het GF-beheer Engels blijft en niet half vertaald raakt.
  De site-locale is bewust NIET omgezet: dat raakt admin, thema en datums.
  Formuleringen 1-op-1 van productie: "Er was een probleem met je inzending."
  + "Controleer de onderstaande velden." (GF plakt die twee aan elkaar) en
  "Dit veld is vereist."
  (3) OOK GEVONDEN: de ingebouwde Engelse standaardbevestiging "Thanks for
  contacting us! We will get in touch with you shortly." verscheen na een
  geslaagde inzending, omdat alle drie de bevestigingen van formulier 4 op
  isActive=false stonden én naar pagina's 2556/2501/2554 wezen die lokaal
  niet bestaan. De standaardbevestiging is nu actief als Nederlandse
  boodschap (type=message), niet als paginaredirect — dat werkt lokaal en
  live zonder pagina-ID-afhankelijkheid. /bedankt/ (ID 164) bestaat wél;
  omzetten naar een redirect kan alsnog, dat is een keuze van Kulwant.
  GEVERIFIEERD via de echte iframe-verzending in de browser: leeg formulier
  → samenvatting "Er was een probleem met je inzending. Controleer de
  onderstaande velden.", géén <ol>, 5x "Dit veld is vereist." en 0 keer
  "is required" in de respons; geldige inzending → Nederlandse bevestiging.
  Beide notificatiemails ("Beheerdersmelding", "Bedankt!") waren al
  volledig Nederlands (gerenderd met GFCommon::replace_variables).
  LET OP: het label van het verborgen landveld blijft "Country" (Engels) en
  komt zo in de beheerdersmail. Bewust niet hernoemd — Kulwant heeft
  gevraagd de veldnamen exact gelijk te houden aan productie.
  TESTARTEFACTEN die géén bug zijn: example.com staat op de afwijslijst van
  GF (GF_Field_Email::is_email_rejected) → "ongeldig e-mailadres"; en een
  <select> die niet wordt meegepost geeft "Ongeldige keuze" — een echte
  browser post het verborgen landveld altijd mee. Twee testinzendingen zijn
  weer verwijderd; de 3 inzendingen van Kulwant staan er nog.
  GECOMMIT/GEPUSHT op verzoek van Kulwant (zie vervolg hieronder).
  VERVOLG DEZELFDE DAG (2026-08-25, drie meldingen Kulwant met screenshots):
  (a) KEUZEVELD WEG + KOP GEWIJZIGD. Het radioveld 40 ("Wat wil je laten
  bedrukken?" met de opties "Ik wil contact opnemen" / "Ik wil een gratis
  proefdesign") is uit formulier 4 verwijderd; de kop heet nu "Neem contact
  op". Veld 40 was het ENIGE veld dat niet op productie voorkomt, dus dit
  brengt het formulier juist dichter bij productiepariteit — de zichtbare
  velden zijn nu exact 3/4/5/6/9/7 plus het verborgen landveld 10, gelijk
  aan sokkies.com. De kop staat BEWUST in de sectietemplate als statische
  <h3 class="ct-form-kop">, niet als GF-veld: zo reist hij mee met de CODE
  en is er één databasestap minder op live. Hij pakt de bestaande
  .ct-form-card h3-opmaak (h5−1), gemeten 18px.
  LET OP: inzendingen 4/5/6 hebben nog wél een waarde voor veld 40 in de
  database staan; die is nu wees en wordt niet meer getoond. Dat zijn
  testinzendingen, dus bewust laten staan.
  (b) KNOPPEN RECHTS I.P.V. LINKS. In style.css stonden TWEE regels voor
  .ct-form-card .gform_footer: de eerste met justify-content:flex-end, en
  verderop een override met flex-start die won. Die override kwam uit een
  eerdere eigen (foutieve) conclusie "de voet lijnt in het ontwerp links
  uit" — die staat ook zo in de opmerking erboven. In htmlv is
  .ct-form-foot echter display:flex + justify-content:space-between
  (style.css:7958), dus de juridische tekst staat links en .ct-form-actions
  RECHTS. De override is verwijderd en de opmerking gecorrigeerd. Gemeten
  in de browser: justifyContent flex-end, knoppen eindigen 36px van de
  kaartrand bij een padding-right van 35px + 1px rand — dus exact op de
  contentrand. De ≤520-band blijft stapelen (kolom, full width).
  (c) DODE CSS OPGERUIMD: alle .ct-form-card .gfield--type-radio-regels zijn
  weg (0 verwijzingen over, accolades in balans 1413/1413). De htmlv-eigen
  .ct-radios-regels zijn BEWUST blijven staan — die horen bij de statische
  htmlv-kaart en het thema spiegelt htmlv.
  DATABASE-EXPORT voor live: exports/sokkies-contactformulier-form4.json
  (49,4 KB, GF 3.0.3.1), gemaakt met GFFormsModel::get_form_meta_by_id +
  GFExport::prepare_forms_for_export. LET OP: GFExport::export_forms() zelf
  is onbruikbaar in CLI — die zet headers en doet die() na de echo.
  De export bevat alles wat vandaag in de database is veranderd: 28 velden
  (zonder 40), validationSummary=false, de actieve Nederlandse bevestiging
  en beide notificaties.
  DEPLOYRISICO dat hierbij hoort: de sectietemplate roept gravity_form(4)
  aan, maar formulier 4 bestaat ALLEEN lokaal — live had op het moment van
  schrijven nog de statische stub en geen enkel gform-wrapper op
  /sokkies-website/sokkies-local/contact/. Code deployt, database niet. De
  import op live moet dus ID 4 opleveren, anders wijst de template naar een
  niet-bestaand formulier.
  DEPLOY-AUDIT VOOR DE PUSH (2026-08-25) — twee blokkers gevonden en opgelost.
  BLOKKER 1: HET FORMULIER-ID IS OP LIVE NIET 4. Gravity Forms gooit bij een
  import het geëxporteerde ID weg: GFAPI::add_form doet
  $form_id = RGFormsModel::insert_form( self::unique_title($titel) ) en zet
  $form_meta["id"] = $form_id (gravityforms/includes/api.php:487-493, zelf
  nagelezen). Live heeft een eigen GF-installatie met een eigen
  auto-increment, dus de kans dat het formulier daar óók 4 wordt is toeval.
  Er stonden DRIE hardgecodeerde vieren: gravity_form(4) in de sectie,
  add_filter("gform_submit_button_4") en de ID-check in gform_form_theme_slug.
  BLOKKER 2: WAT ER DAN GEBEURT IS ERGER DAN EEN LEGE KAART. De sectie riep
  gravity_form(...) met ajax=true aan. Bij een onbekend ID valt GF terug op
  get_form_not_found_html(), en die kent GEEN enkele rechtencontrole — een
  uitgelogde bezoeker ziet hetzelfde als een beheerder. Met ajax=true gaat
  dat door get_ajax_postback_html(), die er een COMPLEET genest
  <!DOCTYPE html>-document van maakt, midden in de kaart. Zelf uitgevoerd op
  de lokale bootstrap met een ontbrekend ID: ajax=true gaf 188 bytes
  "<!DOCTYPE html>…<p class=\"gform_not_found\">…", ajax=false 85 bytes met
  alleen de <p>. Extra wrang: door de nieuwe vertaalkaart zou die fout in
  keurig Nederlands verschijnen ("Er ging iets mis: we konden het formulier
  niet vinden.") en dus opzettelijk lijken in plaats van kapot.
  OPGELOST: geen hardgecodeerd ID meer. sokkies_contactformulier_id() zoekt
  het formulier op titel ("Contact — website"), met voorrang voor de
  constante SOKKIES_CONTACT_FORM_ID of de optie sokkies_contact_form_id, en
  geeft 0 als het formulier er niet is. sokkies_is_contactformulier($form)
  vervangt de ID-checks in beide filters; gform_submit_button_4 is daarmee
  het generieke gform_submit_button geworden (GF vuurt via gf_apply_filters
  allebei, form_display.php:1842). De sectie roept gravity_form() alleen nog
  aan als het ID bestaat en toont anders de eigen nette zin. De kaart en de
  kop renderen altijd, zodat de pagina nooit half leeg is.
  BEWUST NIET GEDAAN: ajax op false zetten. Dat zou de verzendroute wijzigen
  die net getest is (iframe-postback met de Nederlandse bevestiging); de
  bewaking dekt het probleem al af.
  OOK VERWIJDERD: de wp_dequeue_style-haak op gravity_forms_orbital_theme /
  gravity_forms_theme_framework. Die werkte hier niet (GF zet ze later in de
  wachtrij — het legacy-thema is wat het oplost) én hij stond site-breed aan
  zonder formulier- of paginacheck, dus elk toekomstig formulier zou
  onopgemaakt zijn. Dood én riskant, dus eruit.
  VOET NU GELIJK AAN HTMLV (2026-08-25, melding Kulwant: "vergelijk met de
  HTML-versie, de privacyregel breekt over twee regels"). GF zet de
  juridische regel als HTML-veld bovenin het veldenraster, over de volle
  breedte, met de knoppen eronder. In htmlv is .ct-form-foot juist één
  flexrij met space-between: tekst links, knoppen rechts. De
  gform_submit_button-filter haalt de inhoud van het HTML-veld nu op en zet
  hem als <p class="ct-form-legal"> in de voet; het veld zelf is verborgen
  in style.css. Eén bron blijft het HTML-veld in GF, dus de klant kan de
  tekst gewoon blijven bewerken.
  De htmlv-tekst heeft een <br> die de regel op ~580px afbreekt; de tekst uit
  productie heeft die niet, dus .ct-form-legal krijgt max-width:580px.
  GEMETEN, htmlv naast WordPress: op 1920 kaart 1195 vs 1195, tekst 579 vs
  580, 2 regels vs 2 regels, zelfde rij, knoppen 51px van de rand — gelijk.
  Op 1440 wikkelt de voetrij in BEIDE versies (kaart 795, tekst 2 regels).
  AFWIJKING VAN HTMLV, bewust: in htmlv belanden de knoppen na het wikkelen
  LINKS (304px van de rechterrand gemeten). Kulwant vroeg expliciet om ze
  rechts, dus .ct-form-actions krijgt margin-left:auto — op één rij doet
  space-between het werk, na wikkelen deze marge. Gemeten 51px van de rand
  op zowel 1920 als 1440. Op ≤520 wordt de marge weer 0 (stapelen, full
  width, knoppen 283/283 op 375px, geen horizontale scroll).
  HYGIENE naar aanleiding van dezelfde audit: exports/ en de lokale
  hulpplugins (wp-migrate-db, mu-plugins) staan nu in .gitignore, en
  **/CLAUDE.md is uit de deploy-exclude gehaald in deploy.yml. Dat laatste
  omdat dit bestand publiek opvraagbaar bleek op
  dev.studioubique.com/sokkies-website/CLAUDE.md (HTTP 200, ~193 KB interne
  notities). LET OP: de exclude voorkomt alleen NIEUWE uploads —
  dangerous-clean-slate staat op false, dus het bestand dat er al staat moet
  handmatig van de server verwijderd worden.
  NOG OPEN: wp-content/plugins/gravityforms/ is untracked gelaten. Live heeft
  een eigen GF-installatie die niet uit deze repo komt; committen zou die via
  FTPS overschrijven (18 MB). Bewuste keuze om dat hier niet te doen.
  LANDVELD UIT DE NOTIFICATIEMAIL (2026-08-25, melding Kulwant met screenshot
  van de ontvangen mail). Het formulier werkt op live en de mail komt aan,
  maar in de mail stond nog een rij "Country" met de placeholderwaarde
  "Select country". Het veld is op de pagina al verborgen (cssClass
  'language'), maar {all_fields} kijkt niet naar CSS.
  BELANGRIJK — het veld is NIET verwijderd. input_10 wordt nog steeds
  verzonden en opgeslagen bij de inzending (gecontroleerd op inzending 4/5/6:
  veld 10 = "Select country"), zodat het systeem dat de data later ophaalt
  niets mist. Kulwant heeft expliciet gevraagd de veldnamen 1:1 gelijk te
  houden aan productie; alleen de weergave in de mail is veranderd.
  HOE: {all_fields:exclude[10]} bestaat NIET in GF 3.0 — common.php:1417-1422
  parseert alleen de modifiers value/empty/admin. Wat wel kan: het filter
  gform_merge_tag_filter, waar false teruggeven het veld laat overslaan
  (common.php:1941-1943, "if ( $field_value === false ) break;"). Dat is
  hier gebruikt, met sokkies_veld_verborgen_in_mail() die op dezelfde
  cssClass 'language' matcht als de CSS-regel. Eén begrip dus:
  language-velden zijn verborgen voor de bezoeker én voor de mail.
  BEWUST IN CODE EN NIET IN DE DATABASE: een aangepaste notificatietekst zou
  een databasewijziging zijn en die deployt niet mee — dan had Kulwant het op
  live nog een keer handmatig moeten doen. Nu reist de fix mee met de push.
  Het filter is afgebakend op het contactformulier (formId vergeleken met
  sokkies_contactformulier_id()) en op merge tags die met all_fields
  beginnen, dus andere formulieren en de "Bedankt!"-autoresponder (die geen
  {all_fields} gebruikt) blijven ongemoeid.
  GEVERIFIEERD door de notificatie te renderen met GFCommon::replace_variables
  op een echte inzending: Voornaam / Achternaam / E-mailadres / Telefoon /
  Bedrijfsnaam / Uw bericht / URL staan er nog, de Country-rij is weg.
  VETGEDRUKTE TEKST ZWART OP BLAUW IN DE SPECS-ACCORDEON (2026-08-25, melding
  Kulwant met screenshot van skisokken; hij noemde het "de FAQ-sectie", maar
  het gaat om de spec-accordeon op de PDP — dezelfde accordeonopmaak).
  WAT ER MIS WAS: in het antwoord "In productie" stonden de vetgezette
  bedragen (Oplage / Prijs per paar / Voorbeeld / €10,99 / €6,99 / €4,49)
  vrijwel onleesbaar zwart op het blauwe vlak. Op de live pagina gemeten: 21
  <strong>-elementen in .spec-a-inner, waarvan 15 wit en 6 op rgb(0,0,0).
  OORZAAK: die 6 zijn DIRECTE kinderen van .spec-a-inner — de tekst in de
  wysiwyg staat daar zonder <p>-wrapper (het ziet eruit als een geplakte
  tabel die platgeslagen is). De kleur stond alleen op .spec-a-inner p en op
  ul/ol, dus losse inhoud viel terug op de donkere basiskleur. htmlv kende
  het probleem niet: daar staat alle inhoud in <p>.
  FIX: color:rgba(255,255,255,.9) op de CONTAINER .spec-a-inner, zodat élke
  inhoud (losse tekst, strong, tabellen) de goede kleur erft. BEWUST rgba en
  geen opacity: .spec-a-inner p en ul/ol hebben al opacity:.9, en een
  opacity op de container zou daar overheen stapelen (0,81 i.p.v. 0,9). Nu
  blijft de weergave van p/li exact gelijk en veranderen alleen de kale
  elementen. Tweede aanpassing: de semibold-regel gold alleen voor
  .spec-a-inner li strong/b en geldt nu voor alle strong/b in het antwoord —
  anders stonden de kale strongs op de browserstandaard 700 terwijl die in
  lijsten op 600 staan.
  GEVERIFIEERD: eerst de fix op de LIVE pagina geinjecteerd om te bewijzen
  dat hij op de echte inhoud werkt, daarna lokaal doorgevoerd en opnieuw
  gemeten: 21/21 strong wit (15x rgb(255,255,255) binnen p/li met hun eigen
  opacity, 6x rgba(255,255,255,.9)) en 21/21 op font-weight 600.
  NIET AANGERAAKT: .faq-a-inner (de echte FAQ). Die staat op een lichte
  achtergrond met color:var(--text), dus een kale <strong> valt daar terug
  op een donkere kleur die gewoon leesbaar is — geen zichtbaar defect, dus
  geen wijziging. De spec-accordeon staat altijd op het donkerblauwe vlak
  (.specs-section heeft bg_sock_dark-blue-tall.svg, er is geen lichte
  variant) en wordt alleen door single-sokkies_soktype.php gerenderd, dus wit
  is daar onvoorwaardelijk goed.
  TABEL UIT DE WYSIWYG WERD PLATGESLAGEN (2026-08-25, vervolgmelding Kulwant
  met screenshot van de CMS-editor naast de front-end). Dit is de ECHTE
  oorzaak achter de zwarte vetgedrukte tekst van hierboven: het was geen
  kleurprobleem maar een weggestripte tabel.
  WAT ER MIS WAS: de prijstabel staat correct in de database. Gecontroleerd op
  pdp_specs rij "In productie" van Skisokken (ID 862): <table><tbody><tr><td>
  <strong>Oplage</strong>… met vier rijen en drie kolommen. Op de front-end
  bleef daar alleen losse tekst van over.
  OORZAAK: sokkies_rijke_tekst() draait wp_kses met een witte lijst waarin
  géén tabeltags stonden (alleen p/br/strong/em/b/i/u/a/ul/ol/li). wp_kses
  verwijdert dan de tabeltags maar houdt de inhoud, dus alle celtekst kwam
  achter elkaar te staan — met de <strong> nog intact, want die stond wél op
  de lijst. Dat verklaart precies het beeld: kale <strong>-elementen als
  directe kinderen van .spec-a-inner, zonder <p> eromheen.
  FIX 1 — table/thead/tbody/tfoot/tr/th/td/caption toegevoegd aan de witte
  lijst. BEWUST GEEN width/style/align: de opgeslagen HTML komt uit Word/Excel
  en bevat width="602" en width="200" per cel; die vaste breedtes zouden de
  responsive kolommen breken. wp_kses gooit niet-toegestane attributen weg en
  houdt de tag, dus de tabel blijft en de opmaak komt uit de stylesheet.
  Geverifieerd: het width-attribuut is op de gerenderde tabel null.
  FIX 2 — tabelopmaak toegevoegd (htmlv kende geen tabellen, dus die was er
  helemaal niet). De structuurregels zijn gedeeld door de drie plekken die
  sokkies_rijke_tekst gebruiken: .spec-a-inner, .faq-a-inner en .jr-body.
  De tekstkleur wordt NIET opnieuw vastgelegd maar geërfd van de container,
  zodat dezelfde regels werken op het donkerblauwe specvlak en op de lichte
  FAQ-/juridische pagina's. Alleen de lijnkleur verschilt: rgba(255,255,255,
  .25) in de spec-accordeon, rgba(0,0,0,.12) elders.
  FIX 3 — het tabblad "Tekst" stond uit op de wysiwyg-velden (tabs =>
  'visual'), dus er was geen enkele manier om tabelmarkup te plaatsen of te
  corrigeren. Nu tabs => 'all' op zowel field_soktype_spec_tekst als
  field_jr_art_tekst, met een instructie die uitlegt dat een tabel geplakt
  kan worden vanuit Word/Excel/Docs of via het tabblad Tekst.
  GEEN ECHTE TABELKNOP: WordPress levert de TinyMCE-table-plugin niet mee
  (wp-includes/js/tinymce/plugins bevat charmap, colorpicker, hr, image,
  link, lists, media, paste, tabfocus, textcolor, wordpress, wpautoresize,
  wpdialogs, wpeditimage, wpemoji, wpgallery, wplink, wptextpattern, wpview —
  geen table), en er staat ook geen plugin die hem toevoegt. Een knop in de
  toolbar vereist dus of een plugin (Advanced Editor Tools is de gangbare) of
  het meeleveren van de TinyMCE-table-plugin in het thema. Bewust NIET
  eenzijdig gedaan — dat is externe JS in de repo en een keuze van Kulwant.
  Plakken werkt sowieso al: zo is deze tabel er ook in gekomen.
  GEVERIFIEERD lokaal na de fix: 1 tabel, 4 rijen, 3 kolommen, inhoud
  "Oplage | Prijs per paar | Voorbeeld" en "50 paar | €10,99 | kleinere
  groepen", celkleur rgba(255,255,255,.9), rijlijn rgba(255,255,255,.25),
  width-attribuut weg, en 0 kale <strong> meer direct onder .spec-a-inner.
  Op 375px: tabel 373px in een container van 381px, geen overloop en geen
  horizontale paginascroll.
  VERKEERDE VOETJESFOTO OP OVER-ONS (2026-08-25, melding Kulwant met een
  screenshot van de WP-pagina naast die van htmlv). Onder de
  duurzaamheidssectie stond het beeld niet uitgelijnd met het corale paneel:
  de benen werden afgekapt en raakten het paneel nauwelijks.
  OORZAAK: niet de positionering maar het BEELD. htmlv gebruikt niet overal
  dezelfde voetjesfoto — alle elf pagina's nagelopen: over-ons.html en
  duurzaamheid.html tonen cta-foot.png (369x659, groene groentesokken), de
  overige negen socks-transparent.png (600x516). De sectietemplate had
  socks-transparent.png hard als standaard, dus over-ons kreeg het beeld van
  de homepage. Dat botst met de CSS, want .over-ons/.duurzaamheid
  .cta-final-feet zet top:-500px, right:0 en width/height:auto — dat is
  afgestemd op de smalle, hoge cta-foot.png. Met de brede, lage homepagefoto
  klopt de uitsnede dan niet.
  FIX: het standaardbeeld volgt nu de page-scope (sokkies_main_class), net
  als de CSS dat doet: over-ons/duurzaamheid krijgen cta-foot.png, de rest
  socks-transparent.png. Een eigen keuze in het ACF-veld 'voetjes_foto' wint
  nog steeds. Bewust in de TEMPLATE en niet als databasewaarde per pagina:
  zo geldt het meteen voor elke nieuwe over-ons-/duurzaamheidsachtige pagina
  en hoeft er niets geimporteerd te worden op live.
  cta-foot.png stond al in het thema (assets/media, 252864 bytes, identiek
  aan htmlv) — er hoefde dus geen bestand toegevoegd te worden.
  GEVERIFIEERD op 1920, WordPress naast de htmlv-referentie:
    htmlv : cta-foot.png 369x659, top -500px, right 0, overlap met het
            paneel 159px, rechterrand 15px van de viewport
    WP    : cta-foot.png 369x659, top -500px, right 0, overlap 159px,
            rechterrand 15px  -> identiek
  Voor de fix was het op WP socks-transparent.png 600x516 met een overlap van
  slechts 16px; vandaar het afgekapte beeld.
  GEEN REGRESSIE: de andere pagina's gecontroleerd op de gerenderde src —
  home, collectie en werkwijze houden socks-transparent.png, duurzaamheid
  krijgt net als over-ons cta-foot.png. Precies de verdeling van htmlv.
  USP-STRIP OVER DE SAMPLE-KNOP OP DE PDP (2026-08-25, melding Kulwant met
  screenshot van reguliere-sokken; hij noemde het "overlap list items", maar
  de vier <li> botsen onderling niet — de hele strip valt over de rechterkolom).
  OORZAAK: de CSS is byte-identiek aan htmlv, dus daar zat het niet in.
  .pdp-usps-main staat in htmlv IN .prod-gallery-col en wordt met
  left:calc((min(1720px,100vw - 120px) - 100%)/2) 410px naar rechts geduwd,
  zodat hij onder BEIDE kolommen gecentreerd oogt. Dat is een truc die alleen
  standhoudt zolang de rechterkolom korter is dan de linker.
  GEMETEN op 1920, htmlv naast WP-live:
    htmlv : galerijkolom 225-1034, .prod-info 225-952, strip 1015-1034
            -> 63px speling onder de sample-knop
    WP    : galerijkolom 225-1034, .prod-info 225-1031, strip 1015-1034
            -> -16px, dus overlap
  De rechterkolom is in WP 79px hoger dan in het ontwerp (de staffeltabel is
  redactioneel en telt hier 8 regels), en dat eet precies de 63px speling op.
  Met CMS-inhoud is dit dus geen incident maar een terugkerend risico.
  FIX (BEWUSTE AFWIJKING VAN HTMLV in DOM-positie, niet in opmaak): het blok
  staat nu NA .prod-top, als kind van .container. Daar heeft het van nature de
  volle containerbreedte en is de left-berekening 0 — (1720 - 1720)/2 — dus de
  regel mocht ongewijzigd blijven staan.
  WAAROM DIT HETZELFDE BEELD GEEFT: de ul is justify-content:center. In htmlv
  centreert die binnen een 900px-blok dat 410px naar rechts staat (midden op
  953); nu centreert hij binnen de 1720px-container (midden op 953). Gemeten
  itemposities voor en na de verplaatsing: 644-748, 778-890, 920-1103,
  1133-1261 — identiek. Ook de verticale plek klopt: zou htmlv deze structuur
  gebruiken, dan is .prod-top 965 hoog en komt de strip op 1015 — exact waar
  htmlv hem heeft.
  GEVERIFIEERD na de fix: 1920 -> strip 1081-1100, 50px onder de sample-knop,
  geen overlap; 1280 -> 75px speling; 375 -> strip 20-355 binnen een viewport
  van 401, items wikkelen netjes over twee regels, 0 botsingen, geen
  horizontale paginascroll. Op alle drie de breedtes botsen de <li> onderling
  niet.
  THUMBNAILKOLOM PLATGEDRUKT OP 768 (2026-08-25, melding Kulwant met
  screenshot van kerstsokken). De tien thumbs waren 41px hoge streepjes.
  OORZAAK: in de banden 768-991 en 521-767 staat .prod-thumbs absoluut
  (top:0 tot bottom:0, breedte 110px) met grid-auto-rows:minmax(0,1fr). Die
  1fr verdeelt de VOLLE kolomhoogte over het aantal thumbs: bij 5 stuks is
  dat (547 - 4x15)/5 = 97px, bij 10 stuks (547 - 9x15)/10 = 41px. Het
  ontwerp ging uit van maximaal 5 foto's; met een CMS is dat niet houdbaar.
  DIT IS DEZELFDE KLASSE FOUT als de scrollfix van eerder op 2026-08-24, maar
  die is destijds bewust achter @media (min-width:992px) gezet met de notitie
  "onder 992px is de galerij display:block met een eigen opzet, daar geldt dit
  niet". Die aanname klopte niet: de kleinere banden hebben hun eigen variant
  van hetzelfde probleem. Nu alsnog afgedekt.
  FIX: grid-auto-rows:calc((100% - 60px) / 5) in plaats van minmax(0,1fr),
  plus overflow-y:auto en dezelfde dunne scrollbar als in de >=992-band. De
  60px is 4 gaps van 15px, dus de rijhoogte is exact die van 5 thumbs — bij
  5 of minder verandert er dus niets en scrollt de kolom pas daarboven.
  Percentages in grid-auto-rows werken hier omdat de kolom door top/bottom
  een bepaalde hoogte heeft.
  DE BAND <=520 IS NIET AANGERAAKT: daar is .prod-thumbs een horizontale
  flexrij met overflow-x:auto en vaste 90px-thumbs, die had het probleem al
  niet.
  GEVERIFIEERD lokaal:
    768, kerstsokken (10) : thumbs 41px -> 97px, kolom 547 met scrollHoogte
                            1109, scrollt, blijft binnen de hoofdfoto
    600, kerstsokken (10) : thumbs 75px = (434-60)/5, scrollt, geen
                            horizontale paginascroll
    768, reguliere (5)    : 97px, volle 110px breed, GEEN scrollbalk, laatste
                            thumb sluit exact op de kolomrand — identiek aan
                            de situatie voor de fix
  Let op: zodra de kolom scrolt, kost de dunne scrollbalk ~10px breedte
  (thumb 100 i.p.v. 110). Dat gedrag heeft de >=992-band ook, dus het is
  consistent; alleen zichtbaar bij 6+ foto's.
  TABELOPMAAK NAAR HET AANGELEVERDE ONTWERP (2026-08-25, screenshot Kulwant
  van hoe de prijstabel op skisokken eruit moet zien). Inhoud ongewijzigd,
  alleen de opmaak.
  EERST GEMETEN, TOEN PAS AANGEPAST. Het screenshot is 909px breed en de
  accordeonregels lopen daarin van x=42 tot x=866, dus 824px; live is die
  houder 830px. De schaal is daarmee ~1:1, zodat schermafbeeldingspixels
  direct met CSS-pixels te vergelijken zijn. Dat maakte drie verschillen
  hard meetbaar:
    kolomposities : screenshot 0/208/471, live 4/214/473 -> klopte al, de
                    auto-layout van de tabel geeft exact dezelfde verdeling
    rijlijnen     : screenshot heeft er GEEN, live had 1px rgba(255,255,255,
                    .25) per rij
    rijhoogte     : screenshot 32px per rij, live 47px
  AANGEPAST:
  1. De randen zijn weer weg (border:0 op tr). Die had ik er zelf bij gezet
     toen de tabellen werden toegestaan; het ontwerp toont de tabel als
     uitgelijnde kolommen zonder lijnen.
  2. Celpadding van 9px naar 2px verticaal. Met line-height 1.6 (27px) komt
     een rij daarmee op 32px, precies de rijafstand uit het screenshot.
  3. margin-top van de tabel van 14px naar 8px. Ook die 14px was een eigen
     keuze zonder ontwerpbron; met 8px zit er 38px tussen de laatste regel
     van de inleiding en de koprij, exact zoals in het screenshot.
  NIET AANGEPAST omdat het al klopte: kolombreedtes, tekstgrootte (17px),
  kleur (wit op .9) en de gewichten — koprij en bedragen staan op 600 via de
  <strong> uit de CMS-inhoud, de rest op 400.
  GEVERIFIEERD na de wijziging, naast de doelwaarden uit het screenshot:
    rijstappen 33/32/32 (doel 32), randen 0px (doel 0), inleiding->koprij
    38px (doel 38), laatste rij->volgende alinea 27px (doel ~28),
    kolomoffsets 4/214/473 (doel 0/208/471).
  De ruimte ONDER de tabel komt niet uit de CSS maar uit een lege <p>&nbsp;</p>
  in de CMS-inhoud; die stond er al en levert de ~27px.
  De regels gelden gedeeld voor .spec-a-inner, .faq-a-inner en .jr-body, dus
  een tabel op de FAQ- of juridische pagina's krijgt dezelfde strakke opmaak.
  LIJSTEN IN FAQ-ANTWOORDEN GLOBAAL OPGEMAAKT (2026-08-25, verzoek Kulwant met
  twee screenshots: de huidige weergave en een referentiebeeld met bullets).
  WAT ER MIS WAS: er stond helemaal geen opmaak op .faq-a-inner ul/ol/li, dus
  alles viel terug op de browserstandaard. Live gemeten: 16px in plaats van
  het body-token 17px, line-height "normal" (19px per item i.p.v. 27px),
  kleur rgb(0,0,0) i.p.v. --text (#28121B), en padding-left:0. Dat laatste is
  waarom er GEEN bullets te zien waren: list-style stond gewoon op disc, maar
  met outside-positie en nul padding vallen de markers buiten de tekstkolom.
  htmlv kende dit niet — daar staat in elk FAQ-antwoord alleen een <p>.
  FIX: grootte, regelafstand en kleur volgen nu .faq-a-inner p, zodat een
  lijst naadloos aansluit op de lopende tekst, plus padding-left:32px zodat de
  bullets weer binnen de kolom vallen. <ul> krijgt disc, <ol> decimal, zodat
  een genummerde lijst uit de editor ook werkt.
  GLOBAAL IN ÉÉN REGEL: alle vier de FAQ-weergaven renderen via
  sokkies_faq_antwoord() in een .faq-a-inner — section-faq, section-faq_geel,
  section-faq_pagina en de FAQ op de PDP. Eén selector dekt ze dus allemaal.
  Ook de max-width-uitzonderingen zijn meegenomen: .faq-light (100%),
  .faq-page (none) en .pt-faq (none) golden alleen voor p en gelden nu ook
  voor ul/ol, anders zou een lijst breder lopen dan de alinea erboven.
  NIET GERAAKT: de lijsten in de spec-accordeon op de PDP. Die zijn op verzoek
  van de klant genummerd en wit (zie de eerdere notitie van 2026-08-24) en
  staan onder .spec-a-inner, een andere scope. Gecontroleerd op skisokken:
  spec blijft decimal/24px/wit, de FAQ op diezelfde pagina wordt disc/32px/
  --text.
  GEVERIFIEERD op de homepage: item 17px / 27.2px / rgb(40,18,27) — exact
  gelijk aan de alinea erboven — afstand tussen items 27-28px (was 19),
  inspringing 32px t.o.v. de alinea, bullets zichtbaar.
  LET OP: het referentiebeeld heeft ~24px tussen de items, hier is dat 27px
  omdat de regelafstand van de FAQ-alinea (1.6) is aangehouden — dat was de
  expliciete vraag ("consistent appearance"). Wil Kulwant het strakker, dan
  is line-height 1.4 op .faq-a-inner li genoeg.
  MERKVERHAAL: TEKSTVELDEN NAAR WYSIWYG (2026-08-25, verzoek Kulwant: "een
  optie zoals CKEditor om inhoud en links te beheren, alleen voor deze
  module"). Tekst (boven) en Tekst (onder) van brand_intro waren platte
  textarea's die met nl2br(esc_html()) in EEN <p> werden gezet — een link of
  vetgedrukt woord was dus onmogelijk.
  GEDAAN: beide velden zijn type wysiwyg met toolbar 'sokkies_eenvoudig'
  (vet/cursief/link/unlink/lijsten), media_upload uit, tabs 'all'. De
  rendering gaat door sokkies_rijke_tekst(), dezelfde witte lijst als de FAQ,
  spec- en juridische teksten. Alleen deze module, zoals gevraagd.
  ADVERSARIEEL NAGEKEKEN (3 parallelle reviewers op security, editor-vs-output
  pariteit en hergebruik). Wat daaruit kwam en wat ermee is gedaan:
  - VEILIG: ~45 XSS-payloads door de echte functie gehaald (javascript:/
    vbscript:/data: met tab-, newline-, nullbyte- en entity-obfuscatie, on*-
    handlers, script/style/iframe/svg/object/meta, attribuut-breakouts,
    kapotte nesting). Allemaal onschadelijk. wp_kses is de laatste stap voor
    echo en krijgt een expliciete array mee, dus ACF's wp_kses_allowed_html-
    hook (die alleen op context 'acf' reageert) kan de lijst niet verbreden.
  - GEFIKST, script/style-inhoud: wp_kses haalt <script>/<style> weg maar
    LAAT DE TEKST ERIN STAAN. Een geplakt style-blok of een [gravityform]-
    shortcode dumpte zo zijn hele geminificeerde JS als zichtbare alineatekst.
    sokkies_rijke_tekst() knipt die inhoud nu eerst weg met een preg_replace.
    Dat hardt meteen ook de drie andere aanroepers (FAQ, spec, juridisch).
  - GEFIKST, links waren onopgemaakt: .brand-intro-inner a bestond niet, dus
    een redacteurslink kwam browser-blauw en onderstreept op het cyaan.
    Nu donker + 600 + onderstreept. BEWUST NIET het roze van .faq-a-inner a:
    dit blok heeft vier achtergronden (cyaan/licht/licht-werkwijze/geel) en
    roze op cyaan leest slecht. De CTA .brand-intro-link is zelf ook een <a>
    in dit blok en houdt zijn eigen opmaak via :not().
  - GEFIKST, bullets onzichtbaar: er was geen ul/ol/li-regel voor dit blok.
    De globale reset (* {padding:0}) haalt de inspringing weg en
    .brand-collapse heeft overflow:hidden, dus de marker buiten de tekstkolom
    werd weggeknipt — precies hetzelfde patroon als bij de FAQ eerder vandaag.
    Nu padding-left:32px, disc/decimal, en li-typografie gelijk aan de alinea.
  - GEFIKST, tabellen: de gedeelde tabelopmaak was gescoped op spec/faq/
    juridisch; brand-intro stond er niet bij terwijl de witte lijst tabellen
    wel doorlaat. Selectors uitgebreid.
  - GECORRIGEERD IN MIJN EIGEN COMMENTAAR: ik schreef dat wpautop() nodig was
    omdat de velden nog platte tekst bevatten. Dat klopt niet — ACF's wysiwyg
    format_value draait de acf_the_content-keten en dus wpautop al vóór de
    template. Gemeten op alle vier de pagina's: met en zonder wpautop scheelt
    exact één afsluitende newline. De aanroep blijft staan als vangnet en om
    gelijk te lopen met single-sokkies_soktype.php, maar het commentaar zegt
    nu wat er echt gebeurt.
  - NIET OPGELOST, wel vastgelegd: als wysiwyg loopt de waarde nu ook door
    autoembed en do_shortcode. Een kale URL op een eigen regel wordt een
    <iframe> die de witte lijst er weer uit haalt, dus die URL is spoorloos.
    Staat nu in de veldinstructies én in het docblock. Iframe toelaten is
    NIET de oplossing.
  GEVERIFIEERD: alle vier de pagina's (Home, Toepassingen, Werkwijze,
  Configurator) renderen hun volledige tekst — 16/16 veldwaarden woordelijk
  teruggevonden in de HTML. Inklappen op Home werkt nog: de omschakeling van
  één <p>-met-<br> naar losse <p>'s kost +4px totale hoogte en 1-2px op het
  afkappunt, kort() geeft hetzelfde oordeel, en de knop klapt uit naar de
  volle hoogte met de laatste alinea intact. Toolbarnaam gecontroleerd in
  plaats van aangenomen: ACF maakt van 'Sokkies eenvoudig' via sanitize_title
  + '-'->'_' de sleutel 'sokkies_eenvoudig', dus de compacte toolbar wordt
  echt geladen. Link/lijst-opmaak in de browser gemeten: link #28121B/600/
  onderstreept op het cyaan, CTA zonder onderstreping, marker binnen de
  kolom, li 15px/24px gelijk aan de alinea.
  PDP-BESCHRIJVING NAAR WYSIWYG (2026-08-25, vervolgverzoek Kulwant, zelfde
  wens als bij het merkverhaal maar dan voor het veld Beschrijving op het
  soktype — de tekst naast de grote productfoto).
  GEDAAN: field_soktype_pdp_beschrijving van textarea naar wysiwyg met
  toolbar 'sokkies_eenvoudig', media_upload uit, tabs 'all'. Rendering via
  sokkies_rijke_tekst( wpautop() ), dezelfde witte lijst als elders.
  DRIE DINGEN DIE HIER ANDERS LAGEN DAN BIJ HET MERKVERHAAL:
  1. DE SPECIFICATIES-LINK STOND IN DEZELFDE <p> als de tekst en hoort daar
     te blijven — het ontwerp zet hem achter de laatste zin, niet als los
     blok eronder. De template bouwt de link nu apart op en schuift hem met
     strrpos IN de laatste </p> van de gerenderde tekst. Bewust strrpos en
     geen preg_replace: de svg in die link bevat tekens die in een
     vervangingsstring een eigen betekenis hebben. Valt er geen </p> te
     vinden (leeg veld), dan komt de link in een eigen <p>.
  2. .prod-info IS OP MOBIEL EEN FLEXCONTAINER met expliciete volgorde:
     h1 order 1, > p order 2, rating 3, galerij 4, usps 5, prijstitel 6,
     staffel 7, knoppen 8 (responsive.css, banden <=991, <=767 en <=520).
     Een <ul> uit de editor is een DIRECT kind van .prod-info en zou zonder
     eigen order op 0 uitkomen — dus bovenaan, boven de titel. In alle drie
     de banden staat nu ook > ul/ol/table op order 2, zodat ze bij de tekst
     blijven. In de <=520-band houdt alleen de <p> zijn text-align:center;
     een gecentreerde bullet-lijst ziet er niet uit.
     OM DEZELFDE REDEN GEEN WRAPPER-DIV om de tekst: dat zou .prod-info > p
     breken en de mobiele volgorde slopen.
  3. LINKKLEUR: roze + 600, dezelfde conventie als redacteurslinks in de FAQ-
     en spec-teksten (lichte achtergrond, dus dat leest goed). Anders dan bij
     het merkverhaal, waar donker is gekozen omdat dat blok vier
     achtergronden heeft. .prod-spec-link is zelf ook een <a> in die alinea
     en houdt zijn coral via :not(.prod-spec-link).
  VERDER, net als bij het merkverhaal: lijstopmaak toegevoegd (padding-left
  32px, disc/decimal, typografie gelijk aan .prod-info p) omdat de globale
  reset de inspringing weghaalt en de marker anders buiten de kolom valt, en
  .prod-info is toegevoegd aan de gedeelde tabelselectors.
  GECONTROLEERD VOORAF: pdp_beschrijving heeft maar één consument (de
  template), dus er lekt geen HTML in een SEO- of excerpt-pad. In .prod-info
  zat nog geen enkele <ul>/<ol>/<table> — de staffel is div-gebaseerd — dus
  de nieuwe selectors raken niets bestaands.
  GEVERIFIEERD: de pagina rendert 2 alinea's met de Specificaties-link BINNEN
  de laatste alinea (positie van de link ligt vóór de laatste </p>), geen
  PHP-fouten. In de browser gemeten: redacteurslink roze/600, spec-link nog
  steeds coral/600/onderstreept, lijst disc met 32px inspringing en marker
  binnen de kolom, li-typografie exact gelijk aan de alinea, en order 2 op de
  lijst.
  SPECIFICATIES OP EEN EIGEN REGEL + COMPACTERE ALINEA'S (2026-08-25,
  vervolgmelding Kulwant met screenshot van skisokken). Twee kleine
  correcties op de wysiwyg-omzetting van hierboven.
  (1) DE SPECIFICATIES-LINK stond inline achter de laatste zin ("...in eigen
  huisstijl Specificaties"). Hij moet een regel lager. Opgelost met een <br>
  vóór de link in plaats van een spatie — dus nog steeds BINNEN dezelfde
  alinea. Bewust geen eigen <p>: dan komt de alineamarge erbij en staat hij
  te ver van de tekst. Bewust ook geen display:block op .prod-spec-link, want
  dan wordt het klikvlak de volle kolombreedte; nu is het 105px, precies de
  link (gemeten op 1280).
  (2) ALINEA-AFSTAND van 20-25px naar 12px, maar ALLEEN tussen alinea's
  onderling. De laatste alinea houdt zijn marge, want die bepaalt de afstand
  tot de ratingregel (gemeten: onveranderd 20px). Gedaan met
  .prod-info p:not(:last-of-type) — die selector heeft specificiteit (0,2,1)
  tegen (0,1,1) voor .prod-info p, dus hij wint ook van de band-overrides in
  responsive.css (20px op 1440/1280/992, 30/33px lager) zonder dat elke band
  apart aangepast hoefde te worden. Eén regel dekt alle breedtes.
  GEVERIFIEERD op alle negen productpagina's (skisokken, reguliere, sport,
  bamboe, werk, kerst, zorg, wieler, antislip): overal 2 alinea's, de link
  binnen de laatste alinea met een <br> ervoor. In de browser gemeten op 1280:
  marge tussen alinea's 12px, laatste alinea 20px, link links uitgelijnd met
  de tekst, klikvlak 105px van de 440px kolombreedte, gat tot de rating 20px,
  kleur nog steeds coral. Op 401px (band <=520) klopt het ook; daar staat de
  tekst gecentreerd, dus de link volgt die centrering — dat is bestaand
  gedrag van die band, geen afwijking.
  SOK-DOODLES ONTBRAKEN OP HET GELE CASES-VLAK (2026-08-25, melding Kulwant
  met een screenshot van htmlv naast bamboesokken, doodles rood omcirkeld).
  WAT ER MIS WAS: deel-cases.php rendert wel de voetjes (home-variant) maar
  nooit de .case-duddle-icons. In htmlv heeft de PDP-variant die wel:
  product-detail.html zet <div class="case-duddle-icons"> met
  sock-duddle-red-l.png en sock-duddle-red-r.png BINNEN .case-section-outer,
  direct voor .container.
  DE CSS EN DE TWEE PNG'S ZATEN AL IN HET THEMA — alleen de markup ontbrak.
  Basisregels op style.css:4662/4669 (.dubble-left top:-22% left:31% 344px,
  .dubble-right bottom:-15% right:4% 380px) plus een PDP-override op 6152
  (.cases.cases-pdp .dubble-left top:-64% left:28%). Dat verklaart ook de
  plek op het screenshot: de linker doodle steekt ver boven de sectie uit,
  richting de navigatie.
  BINNEN .case-section-outer, niet erbuiten: die heeft position:relative
  (style.css:1908) en de doodles zijn absolute. Buiten het blok zouden ze
  t.o.v. de hele sectie of de pagina gaan rekenen en verkeerd landen.
  GESCOPED: nieuw argument 'duddles', standaard aan zodra stijl_klasse
  cases-pdp bevat. Dat is precies de variant die htmlv ze geeft. De andere
  varianten blijven zoals htmlv: home = voetjes (Voeten-in-de-lucht.png),
  collectie = niets.
  DE CONFIGURATOR IS BEWUST NIET AANGERAAKT: htmlv gebruikt daar
  .cases.cases-solid met doodles PLUS een .case-sock-right, maar de
  WP-pagina rendert een eigen variant (.cases.conf-designed) die niet uit de
  stijl-map van section-cases.php komt. Dat is een andere keuze dan htmlv en
  valt buiten deze melding — apart bekijken als het alsnog moet.
  GECONTROLEERD OP LIVE, alle vier de varianten: bamboesokken
  (cases cases-pdp) had 0 doodles = de melding; configurator
  (cases conf-designed) 0; home (cases) 0 doodles maar wel 1 voetjes-
  afbeelding, conform htmlv; collectie (case-inner-page) niets, ook conform.
  LET OP BIJ HET NALEZEN: de lokale XAMPP-stack lag stil op het moment van
  deze wijziging (Apache en MariaDB allebei down, site gaf HTTP 000 en WP een
  "Error establishing a database connection"). Er is dus NIET lokaal getest;
  de verificatie is op live gedaan na de deploy. De wijziging is puur
  additief — twee absolute gepositioneerde <img>'s in een div zonder eigen
  opmaak, dus buiten de flow en zonder invloed op de swiper.
  NA DE DEPLOY GEMETEN OP LIVE (bamboesokken): op 1920 staan beide doodles er
  — links 344x346 en 314px boven de sectie uit (dat is de PDP-override
  top:-64%, precies het beeld uit de melding), rechts 380x230 met 74px onder
  de sectierand en 76px van rechts. Geen horizontale scroll.
  NIET SCHRIKKEN ONDER 1680px: .case-duddle-icons .dubble-right staat daar in
  ELKE band op display:none. Dat is geen fout en geen gevolg van deze
  wijziging — die regels in responsive.css zijn byte-identiek aan htmlv
  (gecontroleerd met diff). De rechter doodle hoort dus alleen op de breedste
  band te verschijnen; de linker blijft overal staan. Wie later op 1280 kijkt
  en denkt dat de fix niet werkt: dat is by design.
  TWEE RECHTERFOTO'S ONTBRAKEN IN "HOE HET BEGON" (2026-08-25, melding
  Kulwant met htmlv ernaast). over-ons.html heeft VIER foto's in dit blok:
  .story-collage links van de tekst met howit-img1/2, en
  .story-collage.story-collage-right ERONDER met howit-img3/4 — die tweede is
  een zusje van .overons-story-text binnen .overons-story-right.
  OORZAAK: section-overons_story.php kende maar één collage. Alle foto's uit
  het galerijveld gingen in de linker, en de rechtercollage werd nergens
  gerenderd. De class stond ook niet in de template, dus het was geen
  opmaakprobleem maar ontbrekende markup.
  WAT ER OP LIVE STOND: de galerij bevatte maar twee foto's (howit-img3 en
  howit-img2) en die belandden allebei links. In het TEKSTVELD stond
  bovendien een leeg <div class="story-collage story-collage-right"></div>,
  overgebleven markup die ooit uit htmlv is meegeplakt. Die haalt de template
  er nu uit met een preg_replace op lege story-collage-divs, anders zou hij
  naast de echte rechtercollage staan met dezelfde class en opmaak. BETER is
  hem ook in de CMS-tekst zelf weg te halen; dat kon hier niet, zie hieronder.
  FIX: vier vaste plekken, 1-2 links en 3-4 rechts, per collage klein/groot
  zoals in het ontwerp. Een plek die de redacteur niet vult valt terug op de
  standaardfoto uit assets/media. Dat is dezelfde gedachte als de bestaande
  fallback (die gold alleen als het hele veld leeg was) en voorkomt dat de
  collage half leeg staat — precies wat er op live gebeurde. Zet de klant
  eigen foto's op plek 3 en 4, dan winnen die gewoon.
  NA DE EERSTE DEPLOY GEZIEN EN METEEN GECORRIGEERD: er stonden wel vier
  foto's, maar howit-img3 twee keer. De galerij op live bevat howit-img3 en
  howit-img2, en howit-img3 was toevallig ook de standaard voor de derde
  plek — dus dezelfde foto op plek 1 en 3. Het aanvullen slaat een
  standaardfoto nu over als de redacteur hem zelf al gekozen heeft
  (vergelijking op bestandsnaam uit het URL-pad). Resultaat op live: vier
  verschillende foto's.
  CSS EN BESTANDEN WAREN ER AL: .story-collage-right staat in style.css:6937
  en is byte-identiek aan htmlv (met diff gecontroleerd), en howit-img1 t/m 4
  staan alle vier in assets/media. Alleen de markup ontbrak.
  NIET LOKAAL GETEST: de XAMPP-stack lag nog steeds stil, dus de verificatie
  is opnieuw op live gedaan na de deploy.
  OMGEVINGSVALKUIL (tweede keer vandaag tegengekomen, dus hier vastgelegd):
  de PHP-CLI is een Windows-binary en kan /tmp van Git Bash NIET lezen. Een
  file_get_contents("/tmp/...") geeft dan false; schrijf je dat resultaat
  door, dan zet je een LEEG bestand neer — en php -l meldt over een leeg
  bestand netjes "No syntax errors detected". Gebruik voor uitwisseling
  tussen bash en de PHP-CLI altijd een pad dat Windows óók ziet (de
  scratchpad), en controleer na het schrijven de bytegrootte.
  PRIMAIRE CTA OVERAL ÉÉN LABEL (2026-08-25, verzoek Kulwant): "Gratis
  ontwerp aanvragen" naar /offerte/. Er stonden drie varianten door elkaar:
  "Gratis proefdesign", "Gratis ontwerp binnen 24 uur" en "Vraag gratis
  proefdesign aan". BEWUST ZONDER "binnen 24 uur" op de knop — die belofte
  staat al in de topbalk, de USP-regel en de subregel onder de voettekst-CTA.
  ÉÉN BRON: nieuwe helper sokkies_cta_label() in functions.php. Alle dertien
  plekken verwijzen daar nu naar, in plaats van dertien losse teksten. Een
  volgende labelwijziging is daarmee één regel.
  WAT ER IS AANGEPAST: de header-CTA (functions.php), de standaardwaarden van
  section-process (het "Hoe wij tot de perfecte sokken komen"-blok),
  section-calculator, section-cta_final en section-process_split, plus de
  hardgecodeerde knoppen in 404.php, page.php (beide stickybalken),
  single-sokkies_case.php (2x) en single-sokkies_soktype.php (3x). Ook de
  CMS-teksten in acf-fields.php zijn meegegaan (7 instructies/placeholders),
  anders zegt het beheerscherm "Leeg = ..." met een tekst die niet meer klopt.
  BEWUST NIET AANGERAAKT, want beloftes en geen knoppen: de vergelijkingsrij
  "Gratis ontwerp binnen 24 uur" in single-sokkies_soktype.php:312 en
  section-ws_compare.php, en de USP-kaart "Gratis proefdesign binnen 24 uur"
  (single-sokkies_soktype.php:28). Dat is precies de scheiding die Kulwant
  zelf aangaf: de knop noemt de handeling, de tekst eromheen de belofte.
  VALKUIL ONDERWEG, hier vastgelegd omdat hij makkelijk te missen is: in
  page.php staat de stickybalk-markup BINNEN een php-string (echo '<a …>').
  Een eerste, te generieke vervanging zette daar <?php echo … ?> in, wat als
  platte tekst op de pagina zou verschijnen. Daar moet concatenatie staan
  (' . esc_html( sokkies_cta_label() ) . '). In de gewone templates is de
  inline-php-variant juist wél goed. Gecontroleerd en gecorrigeerd.
  DE HERO IS NIET IN CODE TE ZETTEN: section-hero.php rendert knop_1/knop_2
  volledig uit ACF-linkvelden en toont ze alleen als er een URL staat. Label
  én bestemming komen daar dus uit de DATABASE en verhuizen niet mee met een
  deploy. Datzelfde geldt voor elke andere plek waar de redacteur een eigen
  linktitel heeft ingevuld: die wint van de standaard. Na de deploy is op
  live nagelopen welke knoppen nog een oude tekst tonen; dat zijn precies de
  plekken die in het CMS aangepast moeten worden.
  VERVOLG: ALLEEN DE STANDAARD AANPASSEN WAS NIET GENOEG. Na de eerste deploy
  bleek op live dat alle vijf de genoemde plekken een eigen linktitel in de
  DATABASE hebben; die wint van de standaard. Gemeten per pagina:
    header      "Gratis proefdesign"           (op elke pagina)
    hero        "Gratis ontwerp binnen 24 uur" (home, collectie)
    procesblok  "Proefdesign aanvragen"        (home) — een VIERDE variant
    calculator  "Vraag gratis proefdesign aan"
    cta-final   "Vraag gratis proefdesign aan"
  De nieuwe tekst verscheen wél waar géén titel was ingevuld (o.a. 3x op de
  PDP, 2x op collectie), dus de codekant deed het goed.
  OPGELOST MET sokkies_cta_tekst( $titel, $url ): leeg -> de standaard, een
  van de BEKENDE OUDE varianten -> ook de standaard, en een zelfgekozen
  afwijkende tekst blijft staan. Alleen op links die naar /offerte wijzen,
  zodat een knop met dezelfde tekst naar een andere bestemming ongemoeid
  blijft. Zo hoeft er niets in het CMS bijgewerkt te worden en werkt het
  meteen op alle pagina's — een DB-wijziging zou bovendien niet meedeployen.
  Toegepast op de header-CTA, section-process, section-process_split,
  section-calculator, section-cta_final en de hero. De hero heeft een eigen
  wikkel omdat knop_1/knop_2 overal heen kunnen wijzen: alleen bij een
  offerte-link wordt genormaliseerd, anders blijft de eigen titel met de
  'Lees meer'-terugval intact.
  GETEST met de functies geïsoleerd uit functions.php (9 gevallen, allemaal
  goed): leeg, de vier oude varianten, hoofdletters, een eigen tekst op een
  offerte-link (blijft), en oude teksten op niet-offerte-links (blijven).
  WIE HET LIEVER NETJES IN HET CMS ZET: leeg het titelveld van de link, dan
  pakt de knop automatisch sokkies_cta_label(). De normalisatie is dan een
  vangnet dat niets meer doet.
  NOG ÉÉN PLEK GEVONDEN NA DE TWEEDE DEPLOY: de collectiepagina heeft een
  EIGEN hero (section-coll_hero.php met .coll-hero-btns), los van
  section-hero.php. Daar stond nog "Gratis ontwerp binnen 24 uur". Ook
  gekoppeld, net als de tweede knop van section-cta_final. De helper heeft nu
  een derde parameter $terugval, zodat een sectie met een eigen standaard
  ('Bekijk collectie', 'Lees meer') die behoudt als het titelveld leeg is en
  alleen de OUDE CTA-teksten worden opgeruimd.
  NIET GEKOPPELD, bewust: section-cards_suggestion, section-collection en
  section-dz_points. Hun knoppen wijzen naar de collectie of contact, niet
  naar de offertepagina, en hun standaardteksten zijn geen CTA-varianten.
  SECUNDAIRE CTA "ZELF ONTWERPEN" (2026-08-25, verzoek Kulwant): in de hero
  vervangt die "Bekijk collectie", bestemming de configurator. De tekstlink
  "Eigen ontwerp? Klik hier voor de templates" eronder vervalt; templates
  staan in de footer onder Downloads & templates.
  EERST GEMETEN, EN DAT VERANDERDE DE AANPAK. Anders dan bij de primaire CTA
  is dit GEEN site-brede wijziging maar één pagina. Alle live pagina's
  nagelopen op de tweede heroknop:
    home           "Bekijk collectie" -> /collectie/   + de onderregel
    collectie      "Open configurator" -> /configurator/
    configurator   "Bekijk voorbeelden" -> /reviews-en-cases/
    toepassingen   "Bekijk geschikte sokken" -> /collectie/
    werkwijze, over-ons, duurzaamheid, reviews, contact, waarom-sokkies: geen
  De andere pagina's hebben dus bewust een eigen tweede knop. Een
  code-normalisatie zoals bij de primaire CTA zou die kunnen kapen, en de
  onderregel is een ALGEMEEN veld (Onderregel tekst + link) dat niet
  permanent uitgezet mag worden — dan is het veld voorgoed onbruikbaar.
  DAAROM BEWUST GEEN CODEWIJZIGING aan de rendering: dit is een
  inhoudswijziging op één pagina en hoort in het CMS. Twee/drie velden op
  Home > Secties > Hero: Knop 2 (label + link) en de twee Onderregel-velden
  leegmaken.
  LET OP bij het controleren: "Bekijk collectie" staat op vrijwel elke pagina
  in de HTML, maar dat is de knop in het megamenu (.mega-usps in de header),
  niet de hero. Die valt buiten dit verzoek.
  WEL IN CODE GEDAAN: de drie ACF-instructies bij de hero bijgewerkt, zodat
  het beheerscherm niet meer naar het oude patroon wijst — Knop 2 noemt nu
  "Zelf ontwerpen" naar de configurator als secundaire CTA, en beide
  Onderregel-velden vermelden dat de templates-link vervallen is en in de
  footer staat.
  FIX #4 (2026-08-19,
  gift-sectie home): volledig lege repeater-rijen renderden als blanco
  kaart → array_filter in de partial (leeg = geen foto/titel/punten/
  link); kaarten-repeater 'max' => 4 + harde array_slice; en de
  "Meer informatie"-link rendert alleen nog bij gevuld linkveld (eigen
  titel + target ondersteund; divider zit op .gift-link en verdwijnt
  mee) — statische fallback ongewijzigd; getest via tijdelijke pagina
  met 5 rijen (3 gevuld/1 leeg/1 extra → 4 kaarten, 1 link), commit
  8732806. FIX #5 (2026-08-19, cases-slider home): slider stopte na
  één stap — (a) de cases-nav-pijlen zitten IN elke slide (crossfade
  stapelt ze) maar alleen de eerste set was gewired → nu arrays van
  álle .case-prev/.case-next naar Swiper (thema-custom.js; htmlv
  bewust ongewijzigd, zelfde latente bug zit daar nog); (b) Swiper
  11-loop hapert op precies 2 slides (andere slide is tegelijk
  prev+next) → bij exact 2 cases verdubbelt deel-cases.php de set
  (zelfde truc als testimonial ≥8/hero ≥16, crossfade maakt het
  onzichtbaar). Geldt voor alle cases-secties. Browser-geverifieerd
  (wrapt beide richtingen oneindig; LET OP pane-testles: bevroren
  transitieklok laat sw.animating vast op true hangen — bij
  slidertests animating resetten + speed 0). Autoplay blijft bewust
  uit (staat óók in htmlv uitgecommentarieerd — designkeuze), commit
  370609a. BEWUSTE AFWIJKING #2 (2026-08-19, verzoek Kulwant):
  .case-text h3 max-width:560px in THEMA-style.css-basis — lange
  CMS-casetitels liepen desktop de blauwe shape in; banden zetten
  alleen font-size (geen conflict), smallere kolommen al <560 dus
  inert; htmlv onaangeroerd (commit 2c7aac6). FIX #6 (2026-08-19,
  verzoek Kulwant): designed-strip navigatiepijlen (.designed-nav
  d-prev/d-next) verwijderd uit deel-designed.php — de strip
  autoscrollt sinds QA #11 continu, pijlen overbodig; JS-wiring is
  null-guarded en bleef staan (commit 5353d37). CI/CD DOOR TEAM
  (2026-08-19, commit 4baaad2): .github/workflows/deploy.yml —
  elke push naar main die sokkies-local/** raakt deployt automatisch
  via FTPS (SamKirkland/FTP-Deploy-Action) naar
  /public_html/sokkies-website/sokkies-local/ op dev.studioubique.com
  (secrets FTP_* in GitHub; wp-config.php/.env/.git uitgesloten;
  clean-slate uit). HANDMATIG git pull OP DE SERVER IS VERVALLEN —
  pushen = live; na push even wachten en live curl-verifiëren. LET OP:
  de CI synct alléén sokkies-local/** — documentation/ (staat live via
  de eerdere handmatige pull) vergt bij updates een handmatige pull.
  TEAM (Teqdeft, feedback via Slack #lennart-sokkies-feedback):
  Rakesh = projectmanager, Devinder + Sham Lal (nieuw, 2026-08-20) =
  testen/content vullen; feedbackloop-workflow staat in het
  scratchpad-statusbestand slack-feedback-state.md. TEAMFEEDBACK-FIXES
  (2026-08-20): timeline-dashes verplaatst naar ín .timeline-nav
  (mobiele onderbalk rendert nu; 1a177da), steps-layout kreeg de 6
  pluspunten-chips die de statische werkwijze onderin de sectie heeft
  (toggle null-default aan; 8fd911f), .step-icon svg-maatregels
  verbreed naar svg+img (geuploade PNG-iconen waren natuurlijke
  grootte; 35e9b9b), en NIEUW layout 'simple_hero' ("Paginakop licht
  (beige, gecentreerd)", categorie Paginakoppen — reviews-en-cases
  bleek statisch de lichte simple-hero te gebruiken, de pagina was met
  de coral banner-hero samengesteld; veldnamen breadcrumb/titel/
  subtekst matchen de hero-layout, leeg = statische copy; 65d9412 —
  LET OP: de LIVE pagina moet door het team in het CMS geswapt worden,
  lokaal is de swap via meta-script gedaan; team heeft de swap
  2026-08-20 uitgevoerd en bevestigd). Verder: reviews-slider kreeg de
  ontbrekende t-prev/t-next-pijlen in deel-testimonial (9d4b3d3), de
  chips-repeaters (steps+impact) max 6 + lege-rijenfilter (112c8c2),
  .feat-icon img max-height 41px basis (7fbb188) en de mobiele
  tijdlijn-onderbalk padding 70→120 + z-index:2 (57f8091 — LES:
  statisch goedgekeurde spacing ging uit van korte demo-teksten; lange
  CMS-teksten schoven de swiper-wrapper over de balk waardoor kliks
  stierven; bij vaste zones altijd rekenen op variabele contentlengte).
  STAANDE REGEL (Kulwant 2026-08-20): elke fix vóór push ook op mobiel
  (390) verifiëren + grep welke banden de geraakte selector zetten.
  GIT + GITHUB OPGEZET
  (2026-08-19): repo op main/ (initial commit 8e9a791, branch main) —
  .gitignore sluit wp-config.php/uploads/logs uit;
  wp-config.example.php + SETUP.md (Engels, team-onboarding) erbij;
  ACF Pro zit IN de private repo (agency-praktijk). Remote:
  git@github.com:teqdeft/sokkies-website.git (PRIVATE; via Kulwants
  Chrome-sessie aangemaakt — teqdeft is een gedeeld agency-account,
  er stond al een "Vishal MacBook Key"). Push via NIEUWE ssh-sleutel
  ~/.ssh/id_ed25519 ("Kulwant MacBook — sokkies dev" in GitHub-keys);
  git-identity gezet (Kulwant/onlykulwantjee@gmail.com, initial commit
  ge-amend met --reset-author). LES: '/' typen in GitHub-formulieren
  opent de zoek-overlay — velden via form_input zetten. VOLGENDE:
  live-server (URL/SSH/DB van Kulwant) → dump met serialized-safe
  URL-replace + uploads-sync + .htaccess/RewriteBase + flush. ALLE 16 PAGINA'S SAMENGESTELD —
  formulierverzending/wizard-eindpunt = Gravity Forms-fase; daarna
  TranslatePress + launch-checklist (mediacompressie, DEV-logger uit
  custom.js, favicon-export, analytics/cookiebanner). Mediabibliotheek: standaardset slider1-8
  geïmporteerd (ID 41-48) via wp-load-script met MAMP-php
  (mysqli.default_socket naar /Applications/MAMP/tmp/mysql/mysql.sock).

OFFERTEFORMULIER (/offerte/) — NIEUW GRAVITY FORM, STAP ONTHOUDEN NA
  VERVERSEN + "GEEN EXTRA'S" EXCLUSIEF (2026-08-26, opdracht Kulwant).
  STATUS: LOKAAL, NOG NIET GECOMMIT/GEPUSHT — op zijn uitdrukkelijke
  verzoek eerst volledig lokaal testen.
  WAT ER IS GEBOUWD: het statische wizardblok in
  template-parts/sections/section-offerte_funnel.php is vervangen door een
  echt meerstaps Gravity Form ("Offerte — website", lokaal ID 5) in
  .quote-card. Serverlogica in inc/offerte-formulier.php, gedrag in
  assets/js/offerte.js, opmaak achter .quote-card in style.css.
  Stap 1 soktypes (max 2) + aantal paar (min 50, standaard 50) + optionele
  upload + wensen; stap 2 aanvullende opties + Jouw input; stap 3
  adres (postcode+huisnummer -> straat/plaats/provincie via PDOK) +
  contactgegevens. Berichtgeving 1-op-1 overgenomen van formulier 4.
  HET FORMULIER-ID WORDT NERGENS HARDGECODEERD (sokkies_offerte_form_id:
  constante -> optie -> titel -> 0) — GF hernummert bij import, zie de
  blokker die eerder bij het contactformulier is beschreven.
  (1) STAP + INGEVULDE GEGEVENS OVERLEVEN EEN VERVERSING.
  WAT ER MIS WAS: F5 op stap 2 of 3 zette de bezoeker terug op stap 1 met
  een leeg formulier — bij een offerteaanvraag van drie stappen is dat het
  hele verhaal opnieuw typen.
  FIX: sessionStorage-sleutel 'sokkies-offerte' met de ingevulde velden en
  de stap. Bij het laden worden de waarden teruggezet en klikt het script
  "Volgende" tot de bewaarde stap bereikt is (de drie .gform_page-divs
  staan allemaal in de DOM, maar de STAP zelf vergt een serveromgang, dus
  doorlopen is nodig).
  BEWUST sessionStorage EN NIET localStorage: stap 3 bevat naam, e-mail en
  adres. Die horen niet permanent op de machine van de bezoeker te blijven
  staan; nu verdwijnen ze met het tabblad. Er wordt niets serverzijdig
  opgeslagen, dus er ontstaan ook geen halve inzendingen met persoonsgegevens.
  Bij een geslaagde inzending wist gform_confirmation_loaded de opslag.
  DRIE ECHTE VALKUILEN die tijdens het testen boven kwamen:
    (a) het script hing aan gform_post_render maar was zonder
        afhankelijkheden geregistreerd, dus het kon vóór jQuery draaien en
        bond die haak nooit — de bewaarde stap bleef daardoor op 1 staan.
        Nu wp_enqueue_script(..., array('jquery'), ...).
    (b) tijdens het teruglopen naar de bewaarde stap schreef de
        klik-handler de stap waar we LANGS kwamen terug in de opslag, zodat
        een tweede verversing weer op stap 1 uitkwam. Nu blokkeert een vlag
        'herstellen' het bewaren tijdens het doorlopen; bij aankomst (of bij
        een blijvende veldmelding) gaat de vlag uit en wordt één keer bewaard.
    (c) het doorlopen klikte TWEE keer op "Volgende": een keer vanuit
        DOMContentLoaded en een keer vanuit de eerste gform_post_render,
        die immers ook bij het gewone laden vuurt. GF brak de tweede af
        ("Another submission is already in progress for form #5") — het
        werkte, maar op geluk. Nu een rem (wachtOpStap) EN het doorlopen
        wordt uitsluitend door gform_post_render gestuurd; herstel() zet
        alleen de bewaarde stap klaar en klikt zelf niet meer.
  NIET TERUG TE ZETTEN: gekozen BESTANDEN. Een browser staat het om
  veiligheidsredenen niet toe een file-veld te vullen. De bezoeker moet zijn
  ontwerp na een verversing opnieuw kiezen; alle andere velden staan er wel.
  (2) "GEEN EXTRA'S" WERKT NU ALS IN HTMLV.
  WAT ER MIS WAS: de eerste versie zette de tegenoverliggende opties op
  disabled. Daardoor was precies het OMSCHAKELEN onmogelijk: wie eenmaal
  "Labels" aanvinkte kon "Geen extra's" niet meer aanklikken en andersom —
  de bezoeker zat vast in zijn eerste keuze.
  FIX: exact het gedrag uit htmlv/assets/js/custom.js:430-443 nagebouwd, en
  er wordt NIETS meer uitgeschakeld: "Geen extra's" aanklikken zet de rest
  uit; een van de eerste vier aanklikken zet "Geen extra's" uit; die eerste
  vier zijn vrij te combineren; blijft er niets over, dan valt de keuze
  terug op "Geen extra's". Net als in htmlv staat "Geen extra's" standaard
  aan (isSelected op de keuze in formulier 5).
  DAARBIJ EEN TWEEDE BUG GEVONDEN EN GEFIXT: in de opslag staan alleen de
  AANGEVINKTE hokjes, dus wat de server standaard aanvinkt bleef na een
  verversing staan naast de keuze van de bezoeker — "Labels" + "Geen
  extra's" tegelijk. Het terugzetten wist nu eerst alle checkboxes/radio's
  van het formulier en zet daarna pas de bewaarde waarden.
  De servervalidatie (gform_field_validation) die de combinatie weigert
  blijft staan als vangnet; met dit gedrag kan de combinatie niet meer
  ontstaan, maar JS kan uitvallen.
  GEVERIFIEERD in de browser op de echte pagina:
    - acht klikscenario's op de extra-opties (vers laden, los aanvinken,
      drie combineren, terug naar "Geen extra's", vandaar weer een optie,
      de laatste weghalen, en "Geen extra's" nog eens): telkens de
      verwachte stand, .is-selected loopt mee, 0 velden disabled.
    - stap 1 -> 2 -> 3 invullen, verversen: stap 3, alle acht waarden terug,
      geen enkele veldmelding; nog eens verversen: opnieuw stap 3 (dat was
      de tweede valkuil). Terug naar stap 2 schrijft de stap ook terug.
    - keuze die AFWIJKT van de standaard (Labels + Kaartjes) overleeft de
      verversing zonder dat "Geen extra's" blijft hangen.
    - volledige inzending: Nederlandse bevestiging, opslag daarna leeg.
      Uitgaande mail tijdens die test geblokkeerd met een tijdelijke
      mu-plugin (pre_wp_mail), zodat er niets naar support@ of een
      bezoeker ging; mu-plugin en testinzendingen zijn weer verwijderd
      (0 inzendingen op formulier 5).
  TESTARTEFACT, GEEN BUG: example.com staat op de afwijslijst van GF
  (GF_Field_Email::is_email_rejected) -> "Het ingevoerde e-mailadres is
  ongeldig." Dat is dezelfde valkuil als eerder bij formulier 4.
  LET OP — DATABASEWERK DAT NIET MEEDEPLOYT: formulier 5 zelf en de
  standaardkeuze "Geen extra's" zitten in de DATABASE. Code deployt, de
  database niet. Op live moet het formulier dus geïmporteerd/aangemaakt
  worden; de titel "Offerte — website" is wat de code opzoekt, dus die moet
  exact gelijk blijven (GF ontdubbelt titels bij import — controleer dat er
  geen "Offerte — website 1" ontstaat).
  OPEN: de adresopzoeking is NEDERLAND-ONLY (PDOK Locatieserver, gratis en
  zonder sleutel). België/Europa vraagt een betaalde dienst met sleutel;
  de provider staat daarom geïsoleerd in sokkies_offerte_adres_provider(),
  dus alleen die functie hoeft om.

  STAP 3 GELIJKGETROKKEN MET HTMLV + NAVIGATIE AF (2026-08-26, vervolg
  dezelfde dag, opdracht Kulwant met een screenshot van htmlv waarin het
  adrespaneel en de terugknop omcirkeld staan).
  WAT ER IS BIJGEKOMEN, 1:1 uit htmlv/offerte.html regels 491-540:
    - kop "Jouw gegevens" (GF-html-veld; stap 1 en 2 halen hun kop uit het
      eerste veldlabel, stap 3 heeft zo'n veld niet);
    - het paneel "Gevonden adres" met "Klopt niet? Handmatig invullen"
      (ook een html-veld, met exact de markup uit het ontwerp);
    - label "E-mail" i.p.v. "E-mailadres" en verzendknop "Vraag offerte aan";
    - terugknop "Terug" MET het pijltje uit het ontwerp;
    - "Overslaan" naast "Volgende" op stap 2 (htmlv regel 484).
  VELD-ID'S ZIJN NIET AANGERAAKT; er zijn alleen velden bijgekomen (38, 39).
  WAAROM "PREVIOUS" ENGELS BLEEF: de terugknop van de LAATSTE pagina komt
  niet uit het paginaveld maar uit de formulierinstelling `lastPageButton`
  (form_display.php:6055), en die stond leeg — GF viel dus terug op
  __('Previous'). Nu gevuld met "Terug". De paginavelden zelf stonden al
  goed, wat het zo verwarrend maakte.
  LAYOUT: .quote-card .gform_fields is van display:grid naar FLEX met wrap
  gegaan (gap 22px 20px). Bewust geen grid: de postcoderij heeft vaste
  kolommen van 155px en de rijen eronder halve breedtes, en dat past niet in
  één grid-template. Alle velden staan standaard op flex:0 0 100%; alleen de
  velden van stap 3 krijgen hun eigen breedte.
  LET OP: de 19 verborgen trackingvelden staan wél in de flow. Zonder een
  expliciete display:none op .gfield--type-hidden trokken ze elk een rij-gat
  van 22px onder het formulier.
  STRAAT/PLAATS/PROVINCIE blijven gewone velden — ze gaan mee de notificatie
  in en dus naar het vervolgsysteem — maar staan verborgen achter het paneel.
  "Handmatig invullen" klapt ze open, en dat gebeurt ook AUTOMATISCH als de
  opzoeking niets vindt of de dienst plat ligt: anders kan de bezoeker zijn
  adres nergens kwijt en loopt de aanvraag daar dood.
  Het paneel zelf staat via CSS uit tot er echt een adres is (een leeg groen
  vlak is geen "gevonden adres"). Verbergen gebeurt op het VELD en niet op
  het paneel erin, want een leeg veld telt in de flex-flow nog steeds mee.
  "OVERSLAAN" is een gewone knop die de echte "Volgende" aanklikt. Bewust
  geen tweede verzendknop: GF leidt de doelpagina af uit zijn eigen knop-ID
  (form_display.php:4471), dus een kopie met een ander ID kan daarnaast
  grijpen. Zo is Overslaan gegarandeerd identiek aan Volgende.
  GEVERIFIEERD DOOR METEN, htmlv naast WordPress op 1280 (htmlv draait
  lokaal op http://localhost:8080/htmlv/offerte.html):
    kaartbreedte 788 = 788; velden 155/155/155 op x=79/254/429 en 343/343 op
    x=79/442 — identiek; labels 17px/600 met 12px eronder; invoervelden 50px
    hoog, padding 12px 14px, radius 5px, rand 1px solid rgb(211,206,208);
    paneel: kop 12px rgb(90,83,70), waarde 15px/600 op rgb(234,252,241) met
    rand rgb(29,214,101), radius 10px, padding 10px 16px;
    rijafstanden t.o.v. de postcoderij: paneel +101, bedrijf +188, e-mail
    +289, knoppen +398 — alle vier gelijk aan htmlv.
  BEWUSTE AFWIJKING: de knoppen staan hier in roc-grotesk, in htmlv rendert
  .cta-dark in ARIAL. Oorzaak: htmlv zet geen font-family op de knop en een
  <button> erft de sitefont niet (een <a> wel — vandaar dat .cta-light daar
  wél goed staat). Dat is een fout in de statische build, geen ontwerpkeuze;
  overnemen zou de knop uit de huisstijl trekken. Verschil: 8px breder.
  RESPONSIVE: de bandregels van .type-picker/.extra-picker en .quote-grid
  zijn nagemeten in htmlv en overgenomen voor de GF-tegenhangers —
  soktypes 5/4/3/2 kolommen vanaf 992/768/521/520, extra's 5 tot 768 en
  daaronder 2, en onder 768 staan de velden van stap 3 onder elkaar met een
  gestapelde knoppenbalk. Op 390: geen horizontale paginascroll.
  FOUT DIE ERNA BOVENKWAM — VELDEN SCHOVEN OP BREDE SCHERMEN OP (melding
  Kulwant met een screenshot: "Bedrijfsnaam" stond bovenaan náást de
  postcoderij, en daardoor stond elk volgend veld een plek verkeerd).
  OORZAAK: flex-wrap breekt een regel pas als hij vol is. De postcoderij is
  3 x 155px + 2 x 20px = 505px breed; "Bedrijfsnaam" is 50% - 10px. Zodra de
  veldkolom breder werd dan ongeveer 1030px paste dat er nog naast. Op 1280
  (veldkolom 706px) gebeurde dat niet, op 1920 (veldkolom 1099px) wel.
  LES: een indeling die op ÉÉN breedte klopt is niet geverifieerd. Bij
  flex-wrap altijd narekenen vanaf welke containerbreedte een volgend item
  er nog bij past, en op de breedste band controleren — niet alleen op de
  band waarin je toevallig werkt.
  FIX: twee lege velden van 100% breed ("Rijovergang", cssClass
  of-rij-break) na Toevoeging en na Provincie. Die dwingen de overgang af,
  ongeacht de schermbreedte.
  DAARBIJ MOEST DE RIJAFSTAND OM. Met row-gap kost zo'n lege regel altijd
  een volle rijafstand extra, en die is er niet af te halen: een flexregel
  kan niet kleiner dan 0, en een negatieve marge op het VOLGENDE veld zet
  dat veld scheef ten opzichte van zijn buurman (Bedrijfsnaam stond dan 22px
  hoger dan Contactpersoon). Daarom nu gap:0 20px (alleen kolomafstand) en
  22px marge onder elk veld; de lege regel heeft hoogte 0 en marge 0 en kost
  dus niets. De voetmarge ging van 30px naar 8px, want de laatste veldrij
  brengt zelf al 22px mee.
  HET ADRESVAK TOONT STANDAARD DE TEKST UIT HET ONTWERP
  ("Voorbeeldstraat 12, 1234 AB Plaatsnaam", htmlv regel 512) — op verzoek
  van Kulwant, die expliciet dezelfde inhoud als de HTML wilde. Die regel
  staat in de VELDINHOUD van het formulier en niet in het script, zodat hij
  er ook staat als het script niet draait. Zodra de opzoeking een adres
  vindt, vervangt het script hem door het echte adres. LET OP: tot die tijd
  ziet de bezoeker dus een voorbeeldadres.
  GEVERIFIEERD na de fix, op 1280 EN op 1920 EN op 390:
    1280: rijen postcode/huisnummer/toevoeging - paneel - bedrijf/contact -
          e-mail/telefoon, met offsets 101 / 188 / 289 / 398 t.o.v. de
          postcoderij — exact gelijk aan htmlv;
    1920: dezelfde vier rijen (veldkolom 1099px), niets schuift meer op;
    390 : alles onder elkaar, knoppenbalk gestapeld, geen horizontale
          paginascroll;
    handmatig invullen: straat/plaats naast elkaar, provincie eronder, en de
    tweede rijovergang houdt Bedrijfsnaam van de provincierij af;
    volledige inzending: alle 14 waarden in de inzending (inclusief
    straat/plaats/provincie), Nederlandse bevestiging, opslag daarna leeg.
  MEETVALKUIL (kostte een verkeerde conclusie): getComputedStyle op een
  element in een VERBORGEN stap geeft de OPGEGEVEN waarde terug
  ("repeat(5, 1fr)") en geen pixelkolommen. Kolommen tellen met split(' ')
  levert dan altijd 2 op. Meet dus in de zichtbare stap, of lees de
  opgegeven waarde bewust uit.
  NOG NIET GEDAAN, bewust: de Google Address API. De opzoeking loopt nu op
  PDOK (gratis, zonder sleutel, alleen Nederland) en vult hetzelfde paneel.
  Alleen sokkies_offerte_adres_provider() hoeft om.

  FOTO'S VAN OPTIES MET EEN & VIELEN OP LIVE WEG (2026-08-26, melding
  Kulwant: "op live missen afbeeldingen op stap 1 en 2").
  WAT ER MIS WAS: "Yoga & pilates sokken", "Kids & baby sokken" en
  "Inpak & verzending" kregen op live het grijze vlak met het doorstreepte
  rondje in plaats van hun foto. LOKAAL klopte het wel — alle 14 foto's.
  EERST UITGESLOTEN: het was GEEN deploy-probleem. De drie bestanden staan
  gewoon op de server (alle drie HTTP 200) en zitten in git. Ook geen
  404's in de pagina: er stond helemaal geen <img>, maar de terugval-SVG.
  OORZAAK: Gravity Forms bewaart de tekst van een keuze niet overal gelijk.
  Lokaal komt hij rauw binnen ("Yoga & pilates sokken"), op live
  HTML-gecodeerd ("Yoga &amp; pilates sokken"). De fotolijst wordt met een
  exacte array-sleutel opgezocht op de RAUWE tekst, dus precies de drie
  opties met een & misten hun sleutel en vielen terug op het icoon.
  Dat het lokaal werkte en op live niet, maakte het misleidend: dezelfde
  code, dezelfde bestanden, ander resultaat.
  FIX: sokkies_offerte_keuzetekst() decodeert eerst (html_entity_decode met
  ENT_QUOTES/UTF-8) en ELKE vergelijking van keuzetekst loopt daar nu
  langs. De gedecodeerde tekst wordt ook getoond, zodat esc_html() precies
  één keer codeert en er geen "&amp;amp;" op de kaart komt.
  DAARBIJ EEN STILLERE FOUT MEEGENOMEN: de serverzijdige uitsluiting van
  "Geen extra's" vergeleek op een apostrof die als &#039; opgeslagen kan
  zijn. Die controle werd op live dus niet afgedwongen — het vangnet onder
  de JS-logica was er in de praktijk niet. Loopt nu ook via de normalisatie.
  GEVERIFIEERD op live na de deploy: 14 foto's in het formulier, alle 14
  HTTP 200, nog exact 1 doorstreept rondje (dat van "Geen extra's"), de
  labels tonen 1x &amp; en er staat nergens "&amp;amp;".
  LES: vergelijk nooit op onbewerkte keuzetekst uit GF. Wat lokaal rauw
  binnenkomt, kan op een andere omgeving gecodeerd zijn — en dan faalt
  alleen de handvol opties met een &, ' of " erin, wat je makkelijk mist.

  CERTIFICATEN-TABS OP /duurzaamheid/ — TEKSTVELD NAAR WYSIWYG (2026-08-26,
  melding Kulwant met screenshot: "we need a ck editor in de cms").
  WAT ER MIS WAS: de tekst in de tabs stond als één lap zonder opmaak.
  Tussenkopjes ("Milieuaspect", "Sociaal verantwoorde productie",
  "Kwaliteit") liepen gewoon door in de alinea.
  OORZAAK: field_dzc_tab_tekst was een TEXTAREA en section-dz_certs.php zette
  de waarde met esc_html() in één enkele <p>. Alles wat de redacteur intypte
  werd dus platgeslagen — er was geen enkele manier om te structureren.
  FIX: wysiwyg met dezelfde opzet als de andere rijke-tekstvelden hier
  (toolbar 'sokkies_eenvoudig' = vet/cursief/link/opsommingen, tabs => 'all',
  media_upload => 0), uitvoer via sokkies_rijke_tekst(). De standaardteksten
  in de template zijn kale strings en krijgen hun alinea's van wpautop().
  LET OP: het is TinyMCE (de editor die WordPress zelf meelevert), niet
  CKEditor. Dat laatste zou een externe plugin vergen; TinyMCE is wat ACF
  gebruikt en wat op de andere velden in dit thema al staat.
  OPMAAK ERBIJ: opsommingen, vet en links op de corale kaart stonden nog niet
  in style.css. De tekstkleur staat nu op de CONTAINER .dz-pane-text, zodat
  losse inhoud zonder <p> niet terugvalt op de donkere basiskleur — dezelfde
  les als eerder bij .spec-a-inner.
  GEEN INHOUD KWIJT: de opgeslagen waarde is platte tekst en komt er via
  wpautop als alinea's uit. Op live pakte dat zelfs beter uit dan verwacht:
  de GOTS-tab ging van 1 naar 12 alinea's omdat de regelafbraken die er al in
  stonden nu wél gehonoreerd worden. Tekenaantal voor en na identiek (2091).
  GETEST door tijdelijk opgemaakte inhoud in de lokale database te zetten:
  vet, <br>, een <ul> en een link overleven sokkies_rijke_tekst() en worden
  correct getoond. Daarna teruggezet naar de oorspronkelijke tekst.
  OPGELOST 2026-08-28 — DE 'ONVERKLAARBARE' DATABASE-PARITEIT: de plugin
  WP MIGRATE DB staat lokaal actief. Iemand (Kulwant of de collega) pusht
  daarmee periodiek de LOKALE database naar dev.studioubique.com, met
  domein-herschrijving (de footerlink kwam op live netjes als
  dev.studioubique.com-url aan). Bewijs: /bedankt-contact/, /bedankt-sample/,
  het sampleformulier (gform_6) en het complete blogoverzicht — allemaal
  alleen lokaal aangemaakt — stonden zonder eigen actie op live, inclusief
  lokaal geüploade afbeeldingen, terwijl de CI-deploy uploads en database
  aantoonbaar NIET meeneemt (deploy.yml sluit uploads uit; geen .sql in de
  repo). De sync loopt met vertraging: live toonde de blogvolgorde van
  VÓÓR de datumcorrectie van diezelfde middag.
  GEVOLGEN: (1) lokaal is GEEN geïsoleerde sandbox — inhoud die hier wordt
  aangemaakt verschijnt op de dev-site; (2) testinzendingen en testcontent
  dus altijd meteen opruimen (gebeurde al); (3) de eerdere waarneming dat
  de GOTS-tekst uiteenliep was gewoon een momentopname tussen twee pushes.
  De multi-machine-regel onderaan ("NOOIT een lokale DB naar live pushen")
  beschrijft dus niet de werkelijke praktijk — navragen bij Kulwant wat de
  bedoeling is.

  'LEES MEER' OP DE CERTIFICATEN-TABS + CERTIFICAATLOGO (2026-08-26, twee
  meldingen Kulwant: "de tweede tab heeft veel content, zelfde Lees meer als
  op de homepage" en "optie in het CMS om het certificaatlogo te uploaden").
  HERGEBRUIK, GEEN TWEEDE IMPLEMENTATIE: de tabs gebruiken exact dezelfde
  .brand-collapse + [data-brand-toggle] als het merkverhaal op de homepage,
  en dus hetzelfde script in custom.js. Dat script zocht de knop alleen
  binnen .brand-intro-inner; die selector is nu
  '.brand-intro-inner, .dz-pane-text'.
  DE ECHTE VALKUIL — VERBORGEN TABS ZIJN NIET TE METEN. Een tab die dicht
  staat heeft hoogte 0. Het script concludeert dan dat de tekst kort is,
  verbergt de knop en zet het inklappen uit — voorgoed, want het draait maar
  één keer. Daarom koppelt een MutationObserver op de class van .dz-pane het
  blok pas zodra die tab voor het EERST geopend wordt. Tab 1 staat al open en
  wordt meteen gekoppeld.
  DREMPEL INSTELBAAR GEMAAKT. Eerst op live gezet met de standaardmarge van
  8px; toen bleek dat drie tabs (442, 390 en 390px) net over de ingeklapte
  334px gingen en dus een 'Lees meer' kregen die twee regels onthulde. Dat is
  een knop zonder nut. Nu leest het script data-brand-min-overflow; de tabs
  zetten hem op 120px, zonder attribuut blijft het 8px. Het merkverhaal op de
  homepage verandert daardoor NIET (nagemeten na de deploy: nog steeds
  333px van 5809px, knop werkt).
  BEWUST NIET INSTELBAAR PER TAB IN HET CMS. De zes tabs lopen sterk uiteen
  in lengte en het script verbergt de knop al vanzelf. Een vinkje per tab zou
  de redacteur werk geven zonder iets toe te voegen.
  CERTIFICAATLOGO: nieuw ACF-veld 'keurmerk' in de tabs-repeater, uitvoer als
  .dz-cert-logo onder de tekst. Staat BINNEN het inklapblok omdat het in het
  ontwerp de afsluiting van de tekst is; erbuiten zou het boven de knop
  hangen terwijl de tekst er afgeknipt boven staat. Gevolg: een korte tab kan
  door het logo alsnog over de drempel gaan en een knop krijgen — dat klopt,
  er is dan echt meer te zien. Max 260px breed.
  GEVERIFIEERD op live, alle zes tabs doorgeklikt:
    OEKO-TEX 828px -> 494px verborgen, knop; GOTS 2344px -> 2012px
    verborgen, knop; BSCI 442, Minder plastic 390, Bewust transport 312 en
    Bamboe 390 -> geen knop, volledig zichtbaar.
  MEETVALKUIL (opnieuw): in de browserpane van Claude lopen CSS-transities
  niet door en laden afbeeldingen niet. Uitklappen leek daardoor niets te
  doen (hoogte bleef 340). Met de transitie tijdelijk uitgezet klopte alles:
  max-height 2914px, hoogte 2914. Meet de eindtoestand, niet de animatie.

  LOGO IN HET RECHTERBEELDVLAK WERD UITVERGROOT EN AFGESNEDEN (2026-08-26,
  melding Kulwant met screenshot van de GOTS-tab).
  OORZAAK: .dz-pane-img img is 557x435 met object-fit:cover — gemaakt voor
  een foto. Het GOTS-logo is 300x300, werd dus bijna 2x uitvergroot (onscherp)
  en aan alle kanten bijgesneden.
  FIX: schakelaar per tab 'Beeld rechts is een logo' (veld foto_logo). Aan =
  class is-logo => width/height auto, max-height 435, object-fit:contain,
  geen border-radius: het logo staat compleet en op zijn eigen formaat.
  Uit (standaard) = alles precies zoals het was.
  BEWUST GEEN AUTOMATISCHE DETECTIE, en dat is de kern van deze fix: het
  ligt voor de hand om "kleine afbeelding = logo" te gokken, maar de foto op
  de Coca-Cola-tab is 300x225 en dus even klein als het logo. Elke regel op
  formaat zou drie tabs die er nu goed uitzien alsnog omgooien. Transparantie
  uitlezen (PNG-kleurtype) helpt evenmin: foto's worden ook als RGBA-PNG
  geexporteerd. Alleen de redacteur weet wat het is.
  GEVERIFIEERD met een HEADLESS CHROME-screenshot (de browserpane van Claude
  laadt geen afbeeldingen, dus daar is dit soort werk niet te beoordelen):
  logo compleet, scherp, gecentreerd naast de tekst; overige tabs onveranderd.
  Commando dat werkte:
    chrome.exe --headless=new --disable-gpu --no-sandbox --hide-scrollbars
      --window-size=1600,1300 --virtual-time-budget=10000
      --screenshot="<WINDOWS-PAD>\naam.png" "<url>"
  LET OP: --screenshot heeft een WINDOWS-pad nodig; een pad uit Git Bash
  geeft "Access is denied".
  NOG TE DOEN OP LIVE: de schakelaar staat standaard uit, en vanaf deze
  machine is de live database niet te bereiken. Kulwant moet hem dus zelf
  aanzetten op de GOTS-tab (Pagina Duurzaamheid > Certificaten-tabs > tab 2).

  ACHTERGRONDVORMEN OP DE HOMEPAGE LIEPEN NIET DOOR BOVEN 1920px
  (2026-08-26, melding Kulwant met screenshot op 2560px: "achtergrondkleur
  loopt over de volgende sectie heen").
  WAT HET ECHT WAS: geen overloop maar een GAT. Drie vormen stonden zonder
  background-size en werden dus op ware grootte vanaf linksboven getekend:
    .gift:before   bg-white-mask.png  1920x1645 -> 625px onbedekt op 2545px
    .cases:before  bg-blue-shape.png  1920x1074 -> 625px onbedekt
    .impact:before bg-element.png     1980x1015 -> herhaalde zich rechts
                                      (die regel heeft geen no-repeat)
  Bij .gift bleef in die strook het beige van .gift:after (height:90%)
  zichtbaar, en dat ziet er op een screenshot uit alsof de kleur over de
  kaarten heen loopt. Het beeld leidt hier dus naar de verkeerde oorzaak:
  niet iets dat te ver doorloopt, maar iets dat te vroeg ophoudt.
  FIX: background-size: max(100%, <eigen breedte>px) auto. Onder die breedte
  levert max() exact de afmeting van het bestand zelf op — aantoonbaar
  identiek aan het oude 'auto', want breedte/intrinsieke breedte = 1 dus ook
  de hoogte blijft gelijk. Daarboven groeit de vorm mee. 'auto' als hoogte
  houdt de schuine hoek intact (100% 100% zou hem platdrukken).
  BEWUST GEEN no-repeat bij .impact:before: in de smalle banden is die
  sectie hoger dan de afbeelding en wordt er verticaal wel degelijk
  herhaald. no-repeat zou daar de onderkant leeg laten.
  NIET AANGERAAKT: er staan nog ~27 andere regels met een media-achtergrond
  zonder background-size (o.a. .conf-bg, .ws-gets, .pt-otp, .timeline). Een
  deel daarvan zijn kleine doodles waar de ware grootte juist klopt, en een
  deel gebruikt de shorthand met /contain. Alleen de drie vormen op de
  gemelde pagina zijn nagekeken en gefixt; de rest is een aparte controle
  waard op 2560px voordat er iets aan verandert.
  GEVERIFIEERD met headless screenshots: 2560 lokaal en op live (strook weg,
  witte vorm loopt door tot de rechterrand, schuine hoek intact) en 1440
  (ongewijzigd).

  GOLF VAN DE COLLECTIESECTIE SCHAALDE MEE BOVEN 1920px (2026-08-27,
  melding Kulwant: "op 2560px ziet de achtergrondvorm er anders uit dan op
  1920px").
  EERST MISVERSTAAN: de eerste melding las ik als "WordPress wijkt af van
  htmlv". Dat klopte niet — nagemeten waren die twee op 1920, 2200 en 2560
  pixelidentiek (0px verschil per kolom). Pas de tweede melding maakte
  duidelijk wat er bedoeld werd: 2560 wijkt af van 1920, in BEIDE builds.
  Les: "matcht de html niet" kan ook betekenen "matcht de andere breedte
  niet". Vraag welke twee dingen vergeleken worden voordat je gaat zoeken.
  OORZAAK: .collection:before/:after tekenen bg-yellow-shape.png (1920x1356)
  met background-size:cover. 'cover' rekent met de BREEDTE van de sectie,
  dus boven 1920px groeit de vorm mee: op 2560px 1797px hoog in plaats van
  1356px. Het vlak eromheen blijft 701px hoog en toont dus een ANDER STUK
  van dezelfde afbeelding — steilere golf, dunnere gele band.
  FIX (responsive.css, nieuwe band @media (min-width:1920px)):
    background-size:100% 1356px  -> hoogte vast op wat 1920px toont, breedte
    rekt mee zodat er rechts niets onbedekt blijft.
  De correctie top:-100% uit de 2000px-band is VERWIJDERD: die compenseerde
  juist het meeschalen. Met een vaste hoogte klopt de basiswaarde -76% weer.
  BEWUST IN responsive.css EN NIET IN style.css: responsive.css wordt ná
  style.css ingeladen, dus een regel in style.css zou het top:-100% uit de
  2000px-band niet kunnen overrulen.
  ONDER 1920px VERANDERT ER NIETS: die banden hebben hun eigen regels en
  houden 'cover'.
  GEVERIFIEERD met headless screenshots, 10 kolommen langs de golf gemeten
  (kleurgrens geel/coral per kolom, genormaliseerd op de linkerrand):
    1920 vóór de fix : 0,9,22,35,54,67,80,99,108,77
    1920/2000/2560/3440 ná de fix: exact dezelfde reeks, 0px afwijking
    LIVE na deploy, 1920 vs 2560: 0px afwijking
  MEETVALKUIL: meet de kleurgrens pas ONDER de productkaarten. Hoger in de
  pagina staan corale kaartfoto's; een simpele "eerste corale pixel"-scan
  pikt die op en levert onzin (afwijkingen van honderden pixels die er niet
  zijn). Twee van de tien kolommen waren daardoor eerst vervuild.
  TESTOPZET zonder lokale server (Apache lag eruit): htmlv is statisch, dus
  home.html gekopieerd naar een tijdelijk bestand waarin de link naar
  responsive.css vervangen is door het THEMA-bestand, en dat via file://
  gescreenshot. Zo test je de echte gewijzigde CSS zonder WordPress. De
  tijdelijke bestanden zijn daarna verwijderd.

  BLAUWE VORM VAN 'WAT WE MAAKTEN' SCHAALDE MEE BOVEN 1920px (2026-08-27,
  melding Kulwant met screenshot op 2560px).
  DEELS MIJN EIGEN VORIGE FIX. bg-blue-shape.png (1920x1074) stond zonder
  background-size, dus boven 1920px bleef rechts een strook onbedekt. Dat is
  eerder diezelfde dag opgelost met 'max(100%,1920px) auto' — maar met AUTO
  als hoogte groeit de vorm mee met de breedte. Gevolg: de strook was weg,
  maar de blauwe band werd op 2560px 1200px hoog in plaats van 790px.
  De strook repareren en de proporties bewaren zijn twee verschillende
  dingen; 'auto' doet alleen het eerste.
  FIX: background-size: max(100%, 1920px) 1074px. De hoogte staat vast op
  wat 1920px toont, alleen de breedte rekt mee.
  GEMETEN bandhoogte (blauw, headless screenshots):
    1680 -> 810px, 1920 -> 810px, 2560 -> 816px, 3440 -> 828px
    (was op 2560: 1200px)
    LIVE na deploy: 1920 -> 804px, 2560 -> 810px (6px verschil, was 410px)
  LET OP — DEZE BASISREGEL GELDT ALLEEN VANAF 1680px. Alle smallere banden
  zetten in responsive.css een ANDER bestand: blue-shape-lg.png met cover
  (992-1679, 768-991, 521-767) of contain (<=520). Wie hier iets verandert,
  raakt dus alleen 1680+. Nagekeken op live: 390, 768 en 1280 gebruiken
  blue-shape-lg.png met cover, 1680 gebruikt de nieuwe regel, en op geen van
  die breedtes is er horizontale paginascroll.
  .cases heeft overflow:hidden en de inhoud (case-slider + gallerystrip)
  steekt daar met opzet buiten; op 390 is dat 1582px die netjes wordt
  afgeknipt. Dat is geen fout, dus niet "oplossen".
  BREDERE LES voor de andere ~27 vormen zonder background-size: kijk eerst
  of de sectie HOGER of LAGER is dan de afbeelding. Is de sectie lager (zoals
  .gift), dan is de breedte bepalend en volstaat een breedteregel. Is de
  sectie hoger (zoals .cases), dan bepaalt cover de hoogte en verandert een
  breedteregel het beeld ook onder 1920px. Meet dat per geval na.

  SLOT-CTA OP 2560px — GEMETEN EN BEWUST NIET AANGEPAST (2026-08-27, derde
  melding Kulwant in dezelfde reeks, nu over .cta-final-panel).
  DE TRUC DIE BIJ .collection EN .cases WERKTE, WERKT HIER NIET. Sterker:
  hij maakt het erger. Eerst toegepast, toen nagemeten, daarna teruggedraaid.
  MEETPUNT: op welk percentage van de breedte begint het corale vlak, op
  3/8/15/25% van de paneelhoogte (dat is de bocht linksboven).
    1920 cover (referentie)      13,8 / 11,3 / 7,5 / 2,5
    2560 cover (huidige staat)   14,1 / 12,2 / 9,7 / 5,9   -> max 3,4% afwijking
    2560 vaste hoogte 1133px     21,4 / 19,5 / 17,0 / 13,3 -> max 10,8% ERGER
    2560 paneel meegeschaald     13,9 / 11,7 / 8,6 / 4,4   -> max 1,9% beter
  WAAROM DE VASTE HOOGTE HIER FAALT: bij .collection is de zichtbare vorm een
  horizontale golfband — die uitrekken verschuift de rand nauwelijks. Bij
  .cta-final-panel is het een grote RONDING waarvan juist de horizontale maat
  telt; uitrekken duwt de bocht naar rechts en vergroot het beige vlak links.
  Dus: de vorm bepaalt welke oplossing past, niet het patroon.
  WAT WEL ZOU HELPEN, MAAR EEN ONTWERPKEUZE IS: het paneel even hard laten
  meeschalen als de vorm (min-height:23.2vw + inhoud verticaal centreren).
  Dan zie je op elke breedte hetzelfde deel van de vorm — afwijking terug
  naar 1,9% — maar het CTA-blok wordt op 2560px ongeveer 150px hoger. Niet
  doorgevoerd zonder akkoord; op 1920px verandert die variant niets (0,3%).
  GEEN GRATIS OPLOSSING: de vorm is getekend op 1920px breed. Op een breder
  scherm kan hij alleen (a) meeschalen (cover — ronding wordt groter t.o.v.
  het paneel) of (b) uitgerekt worden (ronding vervormt). Een derde weg
  bestaat alleen als het paneel zelf meegroeit.
  RESPONSIVE NAGEKEKEN op live: 390 (paneel 390x385, positie 18% top),
  768 (753x407), 1440 (1425x418) — allemaal cover, geen horizontale
  paginascroll. Alleen de band <=520px zet een eigen background-position;
  verder is er onder 1920px geen enkele override, dus daar is niets geraakt.

  CERTIFICATEN-TAB ZONDER FOTO KRIJGT DE VOLLE BREEDTE (2026-08-27, melding
  Kulwant met screenshot van de tab "Bamboe als materiaal").
  WAT ER MIS WAS: .dz-pane is een raster van twee kolommen (1fr + 557px op
  de basis, per band smaller). Zonder foto werd de rechterkolom nog steeds
  gereserveerd, dus stond er ruim 550px leeg naast de tekst. Het lege
  .dz-pane-img werd bovendien altijd gerenderd.
  FIX: het beeldvlak wordt niet meer uitgevoerd als er geen foto is, en het
  paneel krijgt dan de class dz-pane-solo met één kolom en gap 0.
  BEWUST MET TWEE CLASSES (.dz-pane.dz-pane-solo, specificiteit 0,2,0): elke
  band in responsive.css zet zijn eigen grid-template-columns op .dz-pane
  (0,1,0). Eén regel op specificiteit wint dus in ELKE band; het alternatief
  was de regel in zes media queries herhalen.
  GEMETEN tekstbreedte (met foto -> zonder foto):
    1920: 660 -> 1285   1440: 470 -> 970
    onder 768px stond de kolom al onder elkaar; daar verandert alleen de gap.
  GEVERIFIEERD op live, alle zes tabs doorgeklikt: OEKO-TEX, BSCI en Bewust
  transport houden twee kolommen (tekst 660px, beeld aanwezig); GOTS, Minder
  plastic en Bamboe hebben geen foto en gaan naar 1285px zonder beeldvlak.
  LET OP: 1285px is een lange regellengte om te lezen. Als dat storend wordt,
  is een max-width op .dz-pane-solo .dz-pane-text genoeg — maar Kulwant vroeg
  expliciet om de VOLLE breedte, dus die staat er nu niet op.
  TERZIJDE: de GOTS-tab heeft inmiddels helemaal geen foto meer. De eerder
  gebouwde schakelaar "Beeld rechts is een logo" is daar dus niet meer nodig;
  hij blijft beschikbaar voor tabs die wel een zegel als beeld krijgen.

  VOLLE-BREEDTE-TAB BOTSTE MET DE WITTE WIG ONDERIN (2026-08-27, direct
  vervolg op de wijziging hierboven — en veroorzaakt DOOR die wijziging).
  Onderaan .dz-certs ligt duurzaamheid-hero-bg.png (1920x531): een witte wig
  die rechtsonder steil omhoog loopt. Uit de PNG gemeten waar het wit begint,
  omgerekend naar px boven de onderkant van de sectie (vorm is 523px hoog,
  bottom:-40px):
    80% van de breedte -> 86px    90% -> 227px    98% -> 425px
  MET TWEE KOLOMMEN was er niets aan de hand: de tekst bleef links (tot ~63%)
  en rechts stond het BEELD — een foto over die wig is geen probleem. Op
  volle breedte loopt de tekst door tot ruim 95% en komt hij in het wit
  terecht: witte tekst op wit.
  FIX: 300px extra ruimte onder een volle-breedte-tab, bovenop de 130px van
  de sectie zelf. Alleen vanaf 768px — daaronder staat de afbeelding op ware
  grootte gecentreerd en is alleen het vlakke midden zichtbaar (wit begint
  daar pas ~55px boven de onderkant).
  WAAROM NIET DE TEKST SMALLER: dat was de andere optie, maar op 1280px is
  het hele tekstvlak al 95,6% breed; om daar vrij te blijven zou de kolom
  smaller moeten worden dan de oude twee-koloms-tekst. De ruimte eronder is
  bovendien gewoon coral boven een decoratieve diagonaal, dus dat leest niet
  als een gat.
  NAGEMETEN met de langste tekst, volledig uitgeklapt (reikt tot / wit begint
  / vrije ruimte / marge):
    1280: 95,6% / 407 / 430 / +23    1440: 95,0% / 391 / 430 / +39
    1920: 93,7% / 318 / 430 / +112   2560: 82,7% / 124 / 430 / +306
    LIVE na deploy, 1920, alle drie de tabs zonder foto: marge 103-140px.
  MEETVALKUIL: de browserpane voert CSS-transities niet uit, dus na een klik
  op 'Lees meer' blijft .brand-collapse op 340px staan terwijl max-height al
  op de volle hoogte staat. getClientRects() van tekstnodes geeft dan wél de
  posities van de AFGEKNIPTE tekst — je meet dus iets dat niemand ziet.
  Zet transition op none en max-height op none voordat je meet.
  EIGEN FOUT, TWEE KEER GEMAAKT: bij het uitbreiden van een bestaand
  CSS-commentaarblok plakte ik nieuwe zinnen ná de afsluitende */ en liet ik
  een tweede */ staan. De parser slikt dan de regels die erop volgen. Beide
  keren viel het op doordat een net toegevoegde regel "niet werkte".
  Controleer na zo'n bewerking altijd of het aantal /* gelijk is aan */.

  PDP: TWEE ACHTERGRONDVORMEN DEKTEN BOVEN 1920px DE BREEDTE NIET
  (2026-08-27, melding Kulwant op /collectie/reguliere-sokken bij 2560px).
  1. .design-bg-union — bg-cards-pdp-bg.png (1921x1392) stond op ware grootte
     GECENTREERD (no-repeat center bottom, geen background-size). Op 2560px
     bleef daardoor links én rechts ruim 300px wit staan; op de screenshot
     zijn dat de twee witte stroken.
     FIX: background-size:max(100%, 1921px) 1392px. De hoogte is precies de
     hoogte van het vlak én van de afbeelding, dus alleen de breedte rekt mee.
     Onder 1921px levert max() de eigen breedte op — belangrijk, want in de
     1680-ronde is 100% auto hier juist BEWUST weggehaald (zie de comment in
     de regel zelf); die keuze blijft nu intact.
  2. .cases-pdp.cases:before — bg_sock_yellow_2.png (1920x1505).
     DE VALKUIL: deze regel gebruikt de SHORTHAND `background:`, en die zet
     background-size én background-repeat terug op hun standaard (auto /
     repeat). De basisregel .cases:before — die eerder die dag juist een
     maat had gekregen — had hier dus geen enkele invloed op. Gevolg boven
     1920px: de vorm herhaalde zich (rechts een tweede linkerrand) en dekte
     de breedte niet.
     FIX: no-repeat terug in de shorthand, plus
     background-size:max(100%, 1920px) 1505px. Vlak is ~820px hoog en de
     afbeelding 1505px, dus de hoogte vastzetten houdt op elke breedte
     hetzelfde deel van de vorm zichtbaar.
  LES: een `background:`-shorthand in een override wist stilzwijgend de
  size/repeat van de basisregel. Wie een basisregel aanpast, moet dus ook
  zoeken naar overrides die de shorthand gebruiken — anders lijkt de fix te
  werken op de ene pagina en niet op de andere.
  GEVERIFIEERD met headless screenshots, links- en rechterrand van beide
  banden bemonsterd: lokaal 2560 gevuld/gevuld, en op live na de deploy
  zowel op 2560 als op 1920 gevuld/gevuld.

  SVG-ACHTERGRONDEN LATEN ZICH NIET UITREKKEN — DE VERKLARING VOOR TWEE
  MISLUKTE POGINGEN (2026-08-27, ontdekt op /collectie/).
  DE KERN: een SVG-achtergrond houdt zich aan zijn eigen preserveAspectRatio
  (standaard xMidYMid meet). 'background-size: <breedte> <hoogte>' rekt zo'n
  vorm dus NIET uit: hij wordt PASSEND in dat vak gezet en de rest blijft
  leeg. Bij een PNG gebeurt precies wat je vraagt — die wordt wél uitgerekt.
  DAAROM WERKTE DE HOOGTE-VASTZETTEN-TRUC WEL BIJ:
    .collection:before/:after  bg-yellow-shape.png
    .cases:before              bg-blue-shape.png
    .gift:before               bg-white-mask.png
    .impact:before             bg-element.png
    .design-bg-union           bg-cards-pdp-bg.png
    .cases-pdp.cases:before    bg_sock_yellow_2.png
  EN NIET BIJ (allebei geprobeerd, nagemeten, teruggedraaid):
    .cta-final-panel                        cta-bg-shape.svg
    .case-inner-page .case-section-outer    bg-case-inner.svg
  Bij .case-section-outer werd de afwijking van de diagonaal zelfs groter:
  10% van de bandhoogte met cover, 27% met een vaste hoogte. Dat is precies
  het letterboxen: de vorm werd kleiner in plaats van breder.
  VUISTREGEL VOOR DE RESTERENDE VORMEN:
    PNG  -> hoogte vastzetten + breedte max(100%, <eigen breedte>px) werkt.
    SVG  -> alleen cover (of preserveAspectRatio="none" in het BESTAND zetten,
            maar dat raakt elke plek waar die SVG gebruikt wordt).
  TOEGEPAST OP .compare-inner-main (bg_right-red.svg, 1920x1567): stond op
  ware grootte gecentreerd, dus op 2560px 320px wit aan weerszijden. Nu
  cover, alleen vanaf 1920px — de smallere banden zetten background-position
  op 'right top' om een bepaald deel te tonen en cover zou dat omgooien.
  GEVERIFIEERD op live, coral gemeten op drie hoogtes in het vlak:
    1920: 0..1919 (vol)   2560: 0..2559 (vol, was 320..2239)
  MEETVALKUIL: meet de kleurgrens op de y-positie van het ELEMENT, niet op
  een vaste y. Op deze pagina staat .compare-inner-main toevallig op dezelfde
  y bij 1920 en 2560, maar dat is uitzondering; elders schuift alles op en
  vergelijk je per ongeluk twee verschillende secties.

  SAMPLEFORMULIER (/sample-request/) AFGEROND (2026-08-27, opdracht Kulwant:
  "alleen lokaal werken, niets committen tot het formulier af en getest is").
  Gravity Form "Sample — website" (lokaal ID 6). Hergebruikt zoveel mogelijk
  het offerteformulier: inc/offerte-formulier.php bevat nu de GEDEELDE haken
  (sokkies_form_eigen_opmaak() bepaalt of een form-ID van ons is), en
  assets/js/offerte.js bedient beide formulieren. inc/sample-formulier.php
  heeft alleen wat écht sample-specifiek is (titel, ID-lookup, de voetbalk).
  DE STROOM ZOALS KULWANT HEM DEFINIEERDE (wijkt bewust af van htmlv, waar
  het adresblok gewoon boven de contactvelden staat): soktype -> contact ->
  twee knoppen. "Vraag gratis sample aan" verstuurt meteen; "Ik wil toch een
  proefontwerp" opent het proefblok en PAS DAARNA verschijnt het adresblok.
  Technisch hangt dat aan een verborgen radioveld (of-proef) met GF's eigen
  voorwaardelijke logica — de knop vinkt alleen die radio aan. Zo weet ook de
  SERVER dat aantal/postcode/huisnummer dan verplicht zijn; met alleen CSS
  verbergen zou dat niet kloppen.
  LET OP — GEVOLG VAN DIE OPZET: GF schakelt de invoervelden van verborgen
  velden UIT, en uitgeschakelde velden worden niet bewaard. Aantal,
  opmerkingen en adres overleven daarom GEEN pagina-verversing; de rest wel.
  Dat is bewust: het alternatief was het proefblok na een verversing weer
  openklappen, en Kulwant wilde expliciet dat het dicht blijft.
  LAATSTE RONDE VANDAAG, allemaal tegen htmlv/sample-request.html gemeten:
    - textarea stond op min-height 165px ("ongeveer", nooit nagemeten). In
      htmlv is het rows="5" + height:auto = NAGEMETEN 126px, op offerte.html
      én sample-request.html. Nu 126px vast voor .quote-card (GF forceert
      altijd rows="10", dus de hoogte moet uit CSS komen). Geldt dus ook
      voor "Jouw wensen" op /offerte/ — op verzoek van Kulwant.
    - "Opmerkingen" kreeg "(optioneel)" achter het label, via de bestaande
      sokkies_offerte_optioneel_labels().
    - hint onder "Wat wil je laten bedrukken?" was "Kies een of twee soorten
      sokken.", htmlv zegt "Max. 2 selecteerbaar" -> overgenomen.
    - "Minimaal 50 paar." stond BOVEN het invoerveld (formulierbreed staat
      descriptionPlacement op 'above'). Daardoor begon het nummerveld 23px
      lager dan de textarea ernaast en liep de rij scheef. Nu per veld op
      'below'. In htmlv staat er helemaal geen hint, maar 50 is een harde
      grens dus hij blijft staan.
    - .sample-proof-grid gaat in htmlv onder 768px naar één kolom; of-aantal
      bleef hier op 200px staan. Toegevoegd aan de twee mobiele blokken in
      responsive.css.
  GETEST EN BEWEZEN (lokaal, 1440/600/375, testinzendingen daarna gewist):
    - directe route: soktype + contact -> verzendt, zonder adres, bevestiging
      verschijnt. Opgeslagen keuze "Nee, alleen een sample".
    - proefroute: aantal 75 + opmerkingen + postcode 5211AB/12 -> opgeslagen
      inclusief automatisch gevulde straat/plaats/provincie (Maijweg,
      's-Hertogenbosch, Noord-Brabant).
    - minimum 50: aantal 30 wordt geweigerd met "Vul een aantal in van
      minimaal 50." en de opmaak blijft heel (velden voor/na exact even
      breed, proefblok blijft open, knop blijft weg).
    - maximaal twee soorten: derde vakje wordt disabled; met de JS omzeild
      weigert de SERVER het ("Kies maximaal twee soorten sokken.").
    - velden zijn leeg na een geslaagde verzending.
    - straat/plaats/provincie blijven verborgen tot "Handmatig invullen".
  BEWUST ZO GELATEN: de directe route vraagt GEEN adres. Dat is letterlijk
  wat Kulwant beschreef, maar het is wel een gratis sample die ergens heen
  moet — voorleggen vóór livegang.
  NA DE PUSH (2026-08-27, commit 51849b4): de code staat op live en is daar
  geverifieerd (textarea op /offerte/ meet 126px). HET FORMULIER ZELF STAAT
  ER NOG NIET — de database deployt niet mee, dus /sample-request/ toont nu
  de terugvalzin "Het sampleformulier is tijdelijk niet beschikbaar." Dat is
  de nette val uit de sectietemplate, geen fout. Nodig: het formulier op live
  importeren via Formulieren > Importeren/Exporteren. Er is een exportbestand
  gemaakt uit de lokale database (GF 3.0.3.1, 40 velden) en aan Kulwant
  gegeven; het staat BEWUST niet in de repo, want dan zou het na een deploy
  publiek te downloaden zijn. GF deelt bij import een nieuw ID uit — dat
  geeft niets, alles zoekt op titel ("Sample — website").
  TER INFO: het offerteformulier staat op live als ID 5, hetzelfde als
  lokaal. De oude open vraag hierboven (lopen de databases uiteen?) is
  daarmee nog steeds niet opgehelderd.

  DRIE BEDANKPAGINA'S, ELK FORMULIER ZIJN EIGEN (2026-08-28, opdracht
  Kulwant: "alleen lokaal, niets naar live"). Er was één /bedankt/ en drie
  formulieren; nu heeft elk formulier zijn eigen bedankpagina en verwijst het
  daar na verzending naartoe.
    contact (form 4) -> /bedankt-contact/  (#1248, nieuw)
    offerte (form 5) -> /bedankt/          (#164, ONGEWIJZIGD op verzoek)
    sample  (form 6) -> /bedankt-sample/   (#1249, nieuw)
  AANPAK: géén drie sectietemplates. De layout 'bedankt_inhoud' was volledig
  hardgecodeerd (alleen een message-veld in ACF); die is nu veldgestuurd
  (field_bd_*: titel, intro, ref_tonen, stappen_titel, stappen-repeater,
  wacht_titel, kaarten-repeater, volg_titel, volg_tekst). De standaardwaarden
  in de template zijn LETTERLIJK de oude hardcoded tekst, dus een pagina
  zonder ingevulde velden rendert precies zoals voorheen — daarom kon
  /bedankt/ leeg blijven en toch onveranderd blijven. Nagemeten: h1-HTML,
  intro, drie koppen, drie stappen, drie kaarten en de follow-sectie identiek
  aan de meting vóór de wijziging.
  BEVESTIGING op type 'page' (niet 'redirect'): GF bewaart dan het PAGINA-ID
  en bouwt de URL zelf, dus een latere slug- of submapwijziging blijft goed.
  queryString 'ref={entry_id}'.
  LET OP — VALKUIL DIE TOESLOEG: update_form() zette validationPlacement van
  het offerteformulier terug op 'above'. Na ELKE update_form opnieuw op
  'below' zetten; stond al in dit document en gebeurde alsnog.
  ECHT REFERENTIENUMMER I.P.V. NEPDATA: er stond een vast
  "Referentie #SK-2026-0518-4729" en "Bevestigd op 18 mei 2026, 14:32" in de
  markup. Nu de pagina echt na een verzending wordt getoond, is dat niet meer
  houdbaar. De referentie en de datum komen uit de inzending (?ref=); zonder
  ref valt de referentieregel weg en blijft de stapregel leeg. Uit de
  inzending wordt BEWUST alleen de datum gebruikt — de URL is te raden, dus
  er komen geen ingevulde gegevens op deze pagina.
  NIEUW: sokkies_datum_nl() in functions.php. De site draait op locale en_US
  zonder Nederlands taalbestand, dus wp_date() gaf "28 August 2026". De
  sitetaal omzetten zou de hele beheeromgeving meenemen — te grof voor één
  zin, vandaar een eigen maandtabel.
  BUG DIE HIERUIT VOLGDE EN IS OPGELOST: offerte.js wist de opgeslagen
  formuliervelden op gform_confirmation_loaded (offerte.js:516), en dat event
  vuurt NIET bij een doorverwijzing. Nagemeten: na verzending stond
  'sokkies-formulier-4' er nog. Gevolg zou zijn dat de bezoeker zijn oude
  antwoorden terugkrijgt bij een volgend bezoek aan het formulier — precies
  wat eerder was gevraagd te voorkomen. Opgelost met een klein script onderin
  de bedankt-sectie dat alle sokkies-formulier-* sleutels wist. Wie daar komt
  is immers klaar met invullen. Nagemeten voor alle drie de formulieren: na
  de doorverwijzing is de opslag leeg.
  GETEST (lokaal, 1440 en 375, testinzendingen daarna gewist): alle drie de
  formulieren verzenden en landen op hun eigen pagina met het juiste
  referentienummer en de Nederlandse datum; de drie pagina's meten vrijwel
  gelijk (statushoogte 1043/1065/1047, follow-overlap identiek), stappen en
  kaarten stapelen op mobiel, geen horizontale scroll.
  BEWUST NIET GEDAAN: de stappen op /bedankt/ gaan over het VOELEN van een
  sample ("Voel de kwaliteit", "Klaar voor je eigen ontwerp?") terwijl de kop
  offerte-taal is. Die tekst hoort eerder bij het sampleformulier. Kulwant
  vroeg expliciet de bestaande inhoud te laten staan, dus ongemoeid gelaten —
  wel voorleggen.
  NOG OPEN op deze pagina's (bestaand, niet door deze wijziging ontstaan): de
  vier social links staan op href="#", het nieuwsbriefformulier is een stub
  zonder verzending, en 'brochure 2026' veroudert jaarlijks.

  BLOG: CPT + OVERZICHT + DETAIL (2026-08-28, opdracht Kulwant met twee
  ontwerpscreenshots; "alleen lokaal, niets committen"). Er was nog niets
  blog-achtigs: geen CPT, geen htmlv-pagina. De screenshots zijn de enige
  bron.
  MAXIMAAL HERGEBRUIK, want het ontwerp is bijna letterlijk het
  cases-overzicht: dezelfde .simple-hero (beige kop), .case-filter/.chip,
  .case-card met het pijltje en "Bekijk", .case-more met "Meer laden" en
  dezelfde slot-CTA. Nieuw is alleen: drie kolommen i.p.v. vier, de chips op
  het beige vlak, en op het detail de smalle tekstkolom met de foto die over
  de grens beige/wit valt.
  WAT IS ER BIJGEKOMEN:
    inc/cpt.php            sokkies_blog + taxonomie sokkies_blog_cat
    inc/acf-fields.php     group_sokkies_blog + layout blog_overzicht
    section-blog_overzicht.php
    single-sokkies_blog.php
    style.css / responsive.css  de .blog-*-regels
  REWRITE-SLUG: het posttype staat op 'blog' (enkelvoud) en de
  overzichtspagina op 'blogs'. Zelfde truc als bij de cases ('cases' vs
  'reviews-en-cases'): een posttype-slug die gelijk is aan een paginaslug
  vecht om dezelfde URL.
  MENU_POSITION: eerst 28 gepakt, maar dat botste met sokkies_logo. Nu 31
  (26 t/m 30 waren bezet).
  GEDEELDE FILTER-JS AANGEPAST (custom.js): stond vast op #caseGrid/#caseMore
  en draait nu per sectie via [data-filtergrid]. Twee dingen erbij, allebei
  nodig voor de blog:
    - kaarten mogen MEERDERE waarden per filter hebben (een blog staat vaak
      in twee categorieën). Vergelijking ging van === naar losse woorden;
      bij één waarde verandert er niets voor de cases.
    - aantal per klik uit data-step (cases 8, blog 9).
  Het cases-overzicht is daarna nagemeten: 24 kaarten, 8 zichtbaar, filteren
  werkt, "Meer laden" gaat naar 16 — identiek aan ervoor.
  SPECIFICITEIT — VALKUIL DIE TOESLOEG: .blog-hero/.blog-grid werden
  overschreven door .simple-hero/.case-grid uit responsive.css (zelfde
  gewicht, later bestand). De hero-padding kwam daardoor op 60px en de foto
  lag op mobiel volledig ín het beige. Opgelost door de selectors te
  verzwaren (.simple-hero.blog-detail-hero, .case-grid.blog-grid). GEVOLG:
  het kolomaantal moest daarna wél expliciet per band mee-afschalen, want de
  responsive .case-grid-regels raken de blog nu niet meer. Die staan
  onderaan responsive.css.
  FOTO-OVERLAP FLUÏDE: de uitgelichte foto ligt met de helft van zijn hoogte
  op het beige. Met een vast getal (-250px) klopte dat alleen op desktop.
  Nu calc(min(880px,100%) * -0.28125) — 0.28125 = (9/16)/2, de halve hoogte
  van een 16:9-foto. Nagemeten 50/50 op 1440 én 375.
  SOKKENFOTO VAN DE SLOT-CTA staat absoluut, 330px bóven die sectie. Met de
  standaard 70px onder het raster lag hij over de onderste kaartenrij; de
  blog-rastersectie heeft daarom 270px onderruimte.
  MENU'S ZITTEN IN DE DATABASE, NIET IN DE CODE-FALLBACK. De fallback in
  functions.php is aangepast voor de volledigheid, maar hoofdmenu en
  footermenu komen uit ACF-opties — daar zijn de footerlink "Blogs" (was #)
  en 'actief_bij' van Inspiratie bijgewerkt. Voor artikelen is er wél code
  bij gekomen: een sokkies_blog-single telt voor het menu als de
  blogoverzichtspagina, anders licht er op een artikel niets op.
  TERUGGEDRAAID EN ANDERS OPGELOST (2026-08-29, correctie Kulwant: "je hebt
  het verkeerd aangepast — eerst terugzetten"): de ombouw van het
  secties-veld naar flexible content VERVING de bestaande blokstructuur, en
  omdat de code wel deployt en de database niet, stonden alle artikelen op
  dev ZONDER tekst (repeater-data door een flexible-definitie gelezen =
  leeg; nagemeten: 0 blog-blokken op dev). LES: een VELDTYPE wijzigen is
  een schemawijziging die code en data tegelijk raakt — met gescheiden
  deploy (code via git, data via WP Migrate DB op andermans moment) breekt
  dat per definitie. Alleen VELDEN TOEVOEGEN is veilig.
  De opzet is nu: dezelfde tekstblokken-repeater als voorheen (zelfde
  veldsleutels, dus bestaande data leest direct weer), met per blok DRIE
  nieuwe optionele velden: fotos (galerij), review (post_object naar
  sokkies_review) en review_foto. Rendervolgorde per blok: kop, tekst,
  fotorij, review — zo blijft de sokkies.com-structuur haalbaar (beeld en
  testimonial tussen de tekstsecties). Lokale data via een JSON-snapshot
  teruggevouwen (foto- en reviewrijen in het voorgaande tekstblok);
  Argentinie rendert pixelidentiek aan de flexible-versie.
  DE OORSPRONKELIJKE OPZET HIERONDER IS DUS VERVANGEN — alleen ter
  geschiedenis: (2026-08-29, verzoek Kulwant
  naar het voorbeeld van sokkies.com/argentina/): het secties-veld van de
  blog is omgezet van repeater naar FLEXIBLE CONTENT met drie blokken —
  Tekst (kop+wysiwyg), Foto's (galerij: 1 = vol, 2-3 naast elkaar) en
  Review/testimonial (post_object naar sokkies_review + optionele
  foto/logo, gerenderd als kaart met quote, persoon en groene sterren).
  MIGRATIE WAS NODIG: een repeater bewaart het AANTAL rijen, flexible
  content een array layoutnamen — zonder migratie leest ACF de oude
  blokken niet. De oude waarden zijn RUW uit postmeta gelezen (niet via
  get_field, dat door de nieuwe definitie zou gaan) en teruggeschreven
  als tekst-layouts; alle 9 artikelen gecontroleerd.
  VALKUIL DIE TOESLOEG: de algemene .blog-body img-regel centreert met
  margin:auto — in de flexrij van de reviewkaart slokte dat de vrije
  ruimte op en schoof alles naar het midden; overschreven met margin:0.
  LET OP HEADLESS: de mobiele screenshot leek rechts afgekapte tekst te
  tonen; in de echte browser op 375px is scrollWidth exact 375 en klopt
  alles — het was een headless-artefact (alleen de topbar-marquee steekt
  bewust buiten zijn geknipte container).
  GETEST: Argentinie-artikel opgebouwd zoals live (tekst, fotorij van 3,
  tekst, fotorij van 2, review Harry P. Lynch met OneTreePlanted-logo,
  slottekst) — desktop en mobiel nagemeten.
  AFBEELDINGEN IN DE BLOGTEKST (2026-08-29, verzoek Kulwant: "ck editor
  met afbeeldingen"): media_upload staat aan op de intro- en
  tekstblok-velden (de knop "Media toevoegen" boven de editor). BEWUST een
  aparte renderfunctie sokkies_blog_tekst(): de gedeelde
  sokkies_rijke_tekst() blijft afbeeldingen strippen, want in
  FAQ-antwoorden en certificaten-tabs breken die de opmaak. Bijschriften
  ([caption]) renderen naar figure/figcaption via nieuwe html5-themasupport
  + do_shortcode. GETEST: afbeelding met bijschrift in een blok — figure,
  figcaption en afronding kloppen; de lege afbeelding op de headless
  screenshot was loading="lazy" (bestand serveert 200, 305KB).
  NUMMERING VAN DE TEKSTBLOKKEN (2026-08-29, verzoek Kulwant): NIET meer
  automatisch. De kop rendert letterlijk zoals in het CMS getypt; wie
  1. 2. 3. wil, typt dat zelf. De import is daarop nagelopen: de
  bronnummers die eerst werden weggestript staan weer in de opgeslagen
  koppen. Daarbij ook een importfout gevonden en hersteld: artikelen
  kunnen MEERDERE div#section-N.content-blokken hebben en alleen de
  eerste werd gelezen — Ethiopie ging van 2 naar 5 blokken, Kerstsokken
  van 0 naar 5, Argentinie van 0 naar 3 (koppen op h2-niveau telden
  eerst ook niet mee).
  DATUM komt uit de publicatiedatum van WordPress (geen apart ACF-veld, dat
  levert twee data die uiteen kunnen lopen) en gaat door sokkies_datum_nl().
  GETEST: 12 testblogs, 4 categorieën, overzicht op 1440/900/375 (3/2/1
  kolommen, geen horizontale scroll), filteren incl. blogs met twee
  categorieën, "Meer laden" 9 -> 12, detailpagina met alle velden, drie
  gerelateerde kaarten, en alle 16 bestaande pagina's nog 200 zonder
  PHP-fouten.
  NOG OPEN: de nav-link "Inspiratie" zelf blijft een #-stub (bestond al).
  REVIEW PER BLOK IS NU EIGEN INVOER (2026-09-01, verzoek Kulwant): de
  post_object-keuze uit de Reviews-CPT is vervangen door losse velden
  (review_quote/naam/functie/sterren + de bestaande foto). Redacteuren
  typen de review dus rechtstreeks in het artikel. De gekozen review van
  het Argentinie-artikel is naar de nieuwe velden gemigreerd (ruwe meta,
  idempotent); rendert identiek. Het VERWIJDEREN van het pickerveld is
  een uitzondering op de alleen-toevoegen-regel: veilig omdat alleen een
  SUBveld verdwijnt (achtergebleven meta is onschadelijk) en dev geen
  reviewkoppelingen had.

  ECHTE BLOGDATA GEÏMPORTEERD VAN SOKKIES.COM (2026-08-28, aanwijzing
  Kulwant: "neem de data van sokkies.com/nl/blogs/"). De 12 verzonnen
  testblogs zijn vervangen door de 9 echte artikelen, met hun categorieën,
  uitgelichte foto's (grootste variant uit de srcset, naar de lokale
  mediabibliotheek), datums en volledige tekst. Chipvolgorde en
  artikelvolgorde zijn nagemeten gelijk aan de live site.
  BELANGRIJKE VONDST — VIER ARTIKELEN ZIJN OP DE LIVE SITE KAPOT: hun
  NL-url stuurt met een 301 door naar een Engelse slug die 404 geeft
  ("Oeps, deze pagina is kwijt"):
    /nl/creatieve-manieren-om-sokken-te-bedrukken/
    /nl/sokken-bedrukken-in-kleine-oplage-al-vanaf-50-stuks/
    /nl/duurzaam-kerstcadeau-personeel/
    /nl/kerstcadeaus-bedrukte-sokken/
  Voor die vier bestaat alleen nog wat het overzicht toont: titel,
  categorie, foto en de afgekapte samenvatting ("...de perfecte…"). Die
  samenvatting staat er nu als intro; DE VOLLEDIGE TEKST MOET VAN KULWANT
  KOMEN (of uit een back-up van de oude site). Hun datums zijn geschat
  tussen de buren in, zodat de overzichtsvolgorde klopt met live.
  Live meldt ook geen auteur; alleen "Spoedlevering" heeft er een
  ("Rick Vissers", conform het ontwerpscreenshot).
  De vijf werkende artikelen zijn volledig: "Spoedlevering" met 6
  genummerde blokken plus het afsluitblok ("Deadline in zicht?" — in de
  bron het laatste tekstblok, hier verplaatst naar het aparte slotveld
  zodat er geen "7." voor komt te staan), "Sokkenmaten" is bewust één
  doorlopende intro met 6 lijsten (de bron heeft geen tussenkoppen).
  CATEGORIE-EIGENAARDIGHEID VAN DE BRON: er bestaat zowel "Style & trends"
  als "Stijl & trends" — dat is op sokkies.com zelf zo (vermoedelijk een
  dubbeling in hun CMS). Bewust allebei overgenomen; samenvoegen is een
  redactionele keuze aan Kulwant.
  LET OP: termnamen staan in de database als "Style &amp; trends" — dat is
  normaal WordPress-gedrag (wp_insert_term codeert de &). esc_html codeert
  niet dubbel, dus de voorkant toont gewoon "Style & trends"; nagemeten.

  JURIDISCHE PAGINA'S COMPLEET (2026-08-29, opdracht Kulwant): naast
  /juridisch/ (algemene voorwaarden) bestaan lokaal nu /privacy-policy/
  (16 artikelen, NL-bron sokkies.com/nl/contact/privacy-policy/),
  /impressum/ (10 artikelen, BEWUST DUITS - een Impressum is een Duitse
  wettelijke plicht, par. 5 DDG) en /cookieverklaring/. Alle drie op de
  juridisch-layout; volledigheid geverifieerd: alle 119 (privacy) en 63
  (impressum) bronzinnen komen letterlijk terug op de nieuwe pagina's.
  DE COOKIEVERKLARING HEEFT GEEN EIGEN TEKST: op de huidige site vult
  COOKIEBOT hem live in via een script. De juridisch-layout heeft daarom
  een nieuw optioneel veld 'Cookiebot-ID' (field_jr_cookiebot); de
  sectie rendert dan het cd.js-script van consent.cookiebot.com. Het ID
  van de huidige site (715f9cf6-...) staat erin; werkt het domein niet
  mee (Cookiebot controleert domeinen), dan blijft het vak leeg tot het
  dev-domein in Cookiebot is toegevoegd.
  LET OP: /privacy-policy/ HERGEBRUIKT WP-pagina #3 (de standaard
  privacy-conceptpagina van WordPress) - die is nu gepubliceerd met de
  echte inhoud. De footerlinks 'Algemene voorwaarden' en
  'Cookieverklaring' (footer.php + deel-mini-footer.php) waren #-stubs
  en wijzen nu naar /juridisch/ en /cookieverklaring/. De pagina's zelf
  zijn database en verschijnen op dev pas na de volgende sync.
  NB: de artikelen van /juridisch/ (AV) zijn ~200 tekens per stuk -
  vermoedelijk ingekorte demoteksten, veel korter dan de echte AV op
  sokkies.com/nl/algemene-voorwaarden/. Niet aangeraakt (viel buiten de
  opdracht) maar wel voorleggen.

  OPTIEOVERZICHT /opties/ (2026-09-21, opdracht Kulwant met een screenshot van
  sokkies.com/options/): nieuwe pagina "Opties" (#1730, slug opties) met de vier
  bestaande optiepagina's erop — Labels (#1700), Geschenkdoosjes (#1713),
  Kaartjes (#1719) en Inpakservice (#1723).
  NIEUWE LAYOUT 'optie_kaarten' ("Optiekaarten (raster met pagina's)",
  categorie Extra's): kop + kaarten-repeater met per rij een PAGINA
  (post_object), plus optionele eigen titel/tekst/foto en een eigen link.
  DE KAART VOLGT DE PAGINA: titel = paginatitel, tekst = de subtekst uit de
  paginakop, foto = de uitgelichte afbeelding en anders de eerste foto in de
  secties van die pagina. Dat scheelt dubbel onderhoud (op de oude site staat
  precies dezelfde zin op de kaart als boven aan de optiepagina) en het
  overzicht kan niet meer uit de pas lopen met de pagina's. Twee nieuwe
  helpers in functions.php doen dat werk: sokkies_pagina_intro() en
  sokkies_pagina_foto(); die lezen de secties RUW uit postmeta (get_field() op
  de hele flexible content ophalen om er één bijlage-ID uit te vissen is
  onnodig zwaar, en de sleutels liggen vast op secties_{index}_{veld}).
  KAART = .case-card, dezelfde als het cases- en blogoverzicht, dus er kwam
  geen nieuwe kaartopmaak bij. Alleen het kolomaantal is nieuw:
  .optie-grid = 3 kolommen (het ritme van het ontwerp), en bij PRECIES VIER
  kaarten zet de sectie .optie-grid-4 erbij = 4 kolommen. Anders zouden er
  drie bovenaan staan en eentje alleen daaronder. Omdat beide selectors
  specifieker zijn dan .case-grid moet het kolomaantal per band expliciet
  mee-afschalen (zelfde valkuil als bij .blog-grid): 992-1279 = 3, 768-991 = 2,
  521-767 = 2, <=520 = 1, in responsive.css.
  BEWUST GEEN STATISCHE TERUGVAL: deze sectie bestaat niet in htmlv, dus er is
  geen ontwerp om op terug te vallen. Zonder kaarten rendert hij niets — beter
  dan een lege witte band.
  VALKUIL DIE TOESLOEG: het subtekstveld van simple_hero LEEG laten geeft niet
  "geen subtekst" maar de standaardtekst van reviews-en-cases ("1.000.000+ paar
  sokken geproduceerd..."). Die stond dus even op de optiepagina. De pagina
  heeft nu een eigen regel; dat is MIJN COPY ("Van label tot geschenkdoosje:
  kies de extra's die jouw sokken afmaken.") — de oude site heeft daar geen
  subtekst, dus even langs de klant.
  H1 EN VOLGORDE 1:1 VAN LIVE: "Bekijk onze extra opties<br>voor jouw
  gepersonaliseerde sokken", kaarten in de volgorde Labels, Geschenkdoosjes,
  Kaartjes, Inpakservice. De slot-CTA is gelijk aan die van de vier
  optiepagina's zelf (voetjes uit) — daardoor is de extra onderruimte die het
  blogoverzicht nodig heeft hier niet nodig.
  URL'S ONGEMOEID GELATEN: de vier pagina's blijven /labels/, /kaartjes/ enz.
  Op de oude site zitten ze onder /option/{slug}/; ze onder /opties/ hangen
  (post_parent) kan, maar dat verandert hun URL en dat is een eigen besluit.
  NIET GEDAAN, bewust: "Opties" staat nog NIET in het hoofd- of footermenu
  (Website-instellingen > Hoofdmenu/Footermenu) — de pagina is voorlopig alleen
  via /opties/ bereikbaar.
  LET OP: de pagina en de sectie-inhoud zijn DATABASE. De code (layout,
  template, CSS, thumbnail) deployt mee, de pagina niet — op dev/live moet die
  nog aangemaakt worden of via de WP Migrate DB-sync meekomen.
  GEVERIFIEERD in de browser: 390 = 1 kolom, 600 en 768 = 2, 1100 = 3, 1300 en
  1920 = 4 kolommen, overal 0 horizontale scroll; alle vier de kaarten linken
  naar hun eigen pagina en tonen automatisch de juiste foto en tekst. De
  console-fout h4wp_ct_Cookies is niet van deze wijziging — die staat ook op
  /labels/ en de andere pagina's.
  MEETVALKUIL (opnieuw): de headless screenshot op 390 leek rechts afgekapt,
  maar in de browser is scrollWidth exact 390. Meet dat na, ga niet af op het
  beeld. En headless Chrome volgt de taalherkenning van TranslatePress: /nl/
  gaf een Engelse pagina tot ik --lang=nl meegaf.
  VERVOLG DEZELFDE DAG (2026-09-21, twee verzoeken Kulwant):
  (1) URL'S TOCH GENEST: de vier optiepagina's hangen nu ONDER /opties/
  (post_parent = #1730), dus /opties/labels/, /opties/kaartjes/ enz. — op de
  oude site stond er ook een prefix voor (/option/{slug}/). Vooraf gecheckt
  dat niets de prefix 'opties' claimt (de CPT's gebruiken collectie, cases en
  blog) en dat geen enkel menu-item of ACF-linkveld naar de oude URL's wees.
  De oude adressen zijn niet dood: WordPress stuurt /labels/ met een 301 door
  naar /opties/labels/. De kaarten op het overzicht volgen vanzelf, want die
  gebruiken get_permalink.
  LET OP: post_parent is DATABASE en deployt dus niet mee — op dev/live per
  pagina instellen via Pagina-attributen > Bovenliggende > Opties.
  DAARBIJ OP DEV GEVONDEN: Kaartjes, Geschenkdoosjes en Inpakservice stonden
  daar onder COLLECTIE en gaven daardoor een 404. Hun permalink werd
  /collectie/{slug}/, en die prefix is van de Soktype-CPT (rewrite slug
  'collectie'); de CPT-regel matcht eerst, vindt geen soktype met die naam en
  geeft op. Bewijs: /nl/collectie/bamboesokken/ = 200, /nl/collectie/labels/
  = 404. Ze onder Opties hangen lost dat meteen op. LES: een pagina onder een
  ouder hangen is geen onschuldige actie — check eerst of een CPT die prefix
  al claimt.
  (2) ÉÉN GEDEELDE SCOPE-CLASS: sokkies_main_class() zet nu 'optie-pagina' op
  /opties/ zelf én op alles wat eronder hangt, naast de bestaande slug-class
  (main class="labels optie-pagina"). Zo is opmaak voor de hele familie in
  één regel te schrijven; in de werkmap stond al een handgeschreven
  '.opties .cta-final, .kaartjes .cta-final{background:transparent}' die maar
  2 van de 5 pagina's raakte — dat wordt '.optie-pagina .cta-final'.
  Net als bij 'juridisch' volgt de scope de STRUCTUUR en niet een lijstje
  slugs, dus een nieuwe optiepagina hoeft alleen de juiste bovenliggende
  pagina te krijgen. Geverifieerd: alle vijf de pagina's dragen de class,
  alle andere pagina's houden exact hun oude class (home, collectie,
  faq-page, juridisch, over-ons, blogs, contact). De voetjes-check in
  section-cta_final.php gebruikt een \b-regex op de scope en is dus niet
  geraakt.
  NOG OPEN: de kruimelpaden op de optiepagina's tonen "Home • Labels" en niet
  "Home • Opties • Labels" — simple_hero rendert één label en kent de
  hiërarchie niet. Voorgelegd, niet gebouwd.

  ADRESOPZOEKING VIA POSTCODE.EU (2026-09-21/22, opdracht Kulwant met sleutel
  en secret). De offerte- en sampleformulieren vulden het adres eerst via PDOK
  (gratis, Nederland-only, en aantoonbaar ONBETROUWBAAR op het huisnummer: een
  vraag om nummer 12 leverde 21A — de controle keek alleen naar de postcode).
  Nu loopt alles via Postcode.eu.
  TWEE VERSCHILLENDE API'S ACHTER EEN DEUR. Nederland heeft een EXACTE
  opzoeking (/nl/v1/addresses/postcode/{pc}/{nr}) die in een aanroep het hele
  adres teruggeeft. De rest van Europa loopt via de internationale dienst, en
  dat is een TYPE-AHEAD in stappen: postcode -> gebied, gebied -> straten,
  straat -> huisnummers, en pas dan het adres. Elke stap vergt de header
  X-Autocomplete-Session (8-64 tekens; één id per bezoeker die één adres
  invult) en de 'context' van de vorige stap.
  DE REGEL DIE ALLES BEPAALT, en waar ik eerst op stukliep: bij het
  doordrillen moet de 'term' de 'value' van de vorige treffer zijn, LETTERLIJK
  en met spaties en komma's intact, plus de nieuwe invoer erachter. Stuur je
  alleen het huisnummer, dan negeert de dienst de context en zoekt hij het hele
  land af. Daardoor concludeerde ik ten onrechte dat Engeland een straatkeuze
  nodig had; met de juiste term lost SW1A2AA + 10 gewoon op naar Downing Street.
  WAT DAT PER LAND OPLEVERT: Nederland en Engeland komen met postcode +
  huisnummer rond. België, Duitsland, Frankrijk en Spanje niet — daar hoort een
  postcode bij een hele gemeente, dus daar geeft de server de STRATEN in die
  postcode terug ('straat_nodig' + suggesties, als datalist onder het
  straatveld) en pas met de gekozen straat erbij volgt het adres.
  HET LAND HOEFT DE BEZOEKER NIET TE KIEZEN: sokkies_land_uit_postcode() leidt
  het af uit de VORM van de postcode. Alleen NL (1234AB) en GB (SW1A 2AA) zijn
  eenduidig; BE/DE/FR zijn allemaal kale cijfers en dus niet uit elkaar te
  houden — kiest de bezoeker daar niets, dan vraagt het formulier om een land.
  Vulden wij het land zelf in na een eerdere opzoeking ('auto'), dan wint een
  afwijkende postcode; een ZELFGEKOZEN land wint altijd. Die herkomst zit
  daarom ook in de cachesleutel — zonder dat kreeg een bewust gekozen Nederland
  het bewaarde Engelse antwoord.
  DE PROVIDER STAAT GEÏSOLEERD in sokkies_offerte_adres_provider(); PDOK blijft
  als terugval bestaan. Sleutel EN secret zijn allebei nodig (Basic auth) en
  staan in wp-config.php — GEEN repo, GEEN deploy, dus per omgeving invullen.
  VALKUIL BIJ HET TESTEN: twee adressen gaven 200 met een onzinnige sleutel
  (gecachete antwoorden) en ik concludeerde bijna dat één sleutel volstond.
  Test met een adres dat nog niet eerder is opgevraagd.
  EIGEN LUS GEBOUWD EN WEER GESLOOPT (melding Kulwant met schermopname): vul()
  vuurt een change-event, de landkeuze luisterde daarop en startte een nieuwe
  opzoeking, die het land weer invulde — eindeloos, met flikkerende velden en
  herhaalde BETAALDE aanroepen. Nu markeert vul() zijn eigen invulling
  (zelfIngevuld) en slaat de handler die over. Tegelijk is de 'bezig'-rem
  eruit: die liet een NIEUWERE opzoeking vallen, zodat je het antwoord op je
  vorige postcode kreeg. Een volgnummer gooit nu het verouderde antwoord weg
  in plaats van het verse.
  TAAL EN CACHE BETEN ELKAAR (2026-09-22): de zin "Kies je straat..." werd MEE
  bewaard in het antwoord terwijl de taal niet in de cachesleutel zit — wie een
  postcode als eerste opzocht, bepaalde dus de taal voor iedereen daarna. Nu
  wordt het antwoord zonder die zin bewaard en komt de zin er na het lezen bij.
  Geverifieerd op één postcode in nl/en/de/fr.
  MISLUKTE OPZOEKINGEN WORDEN NIET BEWAARD (alleen treffers en de straatvraag),
  dus een storing bij de dienst blijft niet hangen. Wie deze code aanpast:
  daarna de transients wissen (optienaam LIKE '%transient%sokkies_adres_%'),
  anders test je op antwoorden van vóór je wijziging.
  LET OP HET ABONNEMENT: het account meldt limiet 50. Wat daar precies onder
  valt is onduidelijk (de teller bewoog niet na tientallen opzoekingen), maar
  50 is te weinig voor een publiek formulier — navragen bij Postcode.eu vóór
  livegang.

  "GEEN EXTRA'S" WERKTE ALLEEN OP DE NEDERLANDSE PAGINA (2026-09-22, melding
  Kulwant met een schermafbeelding van /en/offerte/ waarop alle vijf de
  optiekaarten tegelijk aangevinkt staan).
  OORZAAK: het script herkende de kaart aan de ZICHTBARE labeltekst
  (labelTekst(v) === "Geen extra's"). TranslatePress vertaalt die tekst wel
  ("No extras", "Keine Extras", "Pas d'extras") maar de WAARDE van het hokje
  niet — die blijft in elke taal Nederlands. Op de vertaalde pagina's vond het
  filter dus niets, viel de functie stil op `if (!geen) return;` en bestond de
  hele uitsluiting niet meer. In het Nederlands werkte het bij TOEVAL, omdat
  label en waarde daar gelijk zijn.
  FIX: herkennen op de waarde. Als tweede anker het ONTWERP — alleen "Geen
  extra's" heeft geen foto en krijgt het grijze doorstreepte vlak
  (.extra-img-none), dus een herformulering in Gravity Forms breekt het niet.
  DE DATA LIEP GEEN GEVAAR: de servercontrole vergelijkt de INGEZONDEN waarde
  en die is overal Nederlands, dus "Labels + Geen extra's" was altijd al
  geweigerd bij verzenden. Dit was puur een fout in de weergave.
  BREDERE LES: vergelijk in JS nooit op tekst die op het scherm staat zolang
  TranslatePress actief is. Waarden, classes en id's overleven de vertaling,
  zichtbare tekst niet.
  TWEE VERTAALFOUTEN GEZIEN (staan in de TranslatePress-woordenlijst, dus
  database — niet in code te repareren): "Kaartjes" wordt in het Duits
  "Tickets" en in het Frans "Billets" (allebei toegangsbewijzen/bankbiljetten);
  moet "Karten" resp. "Cartes" zijn.
  VERDER OPGEVALLEN: standaard staat "Labels" aangevinkt, terwijl het ontwerp
  "Geen extra's" als standaard heeft — dat is de isSelected-instelling op de
  keuze in Gravity Forms, dus database.

  LAND OP DE EERSTE RIJ EN ALTIJD IN BEELD (2026-09-22, drie verzoeken
  Kulwant met schermafbeeldingen van /offerte/ stap 3).
  ALLES IN CODE, NIETS IN DE DATABASE. De veldvolgorde, de zichtbaarheid en
  het bijschrift zijn alle drie instellingen van Gravity Forms en dus
  database — die deployt niet mee, dus dat had op dev en op live opnieuw
  gemoeten. Daarom staat de hele wijziging in het thema.
  (1) VOLGORDE via flex order: alles wat in de DOM NA Toevoeging komt krijgt
  order 2 en Land order 1, zodat de eerste rij Postcode / Huisnummer /
  Toevoeging / Land wordt terwijl het veld in de DOM gewoon onderaan het
  adresblok blijft staan.
  DE SELECTOR GAAT OVER DE PLEK IN DE DOM (.of-toevoeging ~ .gfield) EN
  NIET OVER EEN LIJSTJE KLASSEN, en dat is geen smaakkwestie: de eerste
  versie zette order 2 op of-bedrijf/-contact/-email/-telefoon, wat op het
  offerteformulier klopt (daar staan ze onder het adresblok) maar het
  SAMPLEformulier sloopte, want daar staan diezelfde vier velden juist
  BOVENAAN, meteen onder "Jouw gegevens". Ze verhuisden mee naar beneden
  en het gevonden-adresvak belandde eronder. Gemeld door Kulwant met een
  schermafbeelding naast de goede weergave. Met de siblingselector regelt
  elk formulier zichzelf: op het sample blijven die vier boven staan omdat
  ze voor Toevoeging in de DOM komen.
  LES: een adresblok dat twee formulieren delen staat niet in allebei op
  dezelfde plek in de pagina. Controleer een layoutregel die op of-classes
  mikt dus altijd op BEIDE formulieren.
  BREEDTE = de rest van de rij (flex 1 1 175px), geen vaste helft: een halve
  kolom is op 1440 408px en dat past niet naast drie vaste kolommen van
  155px, waardoor het veld naar een eigen regel sprong. Gemeten ruimte na
  die drie: 1920 -> 574, 1440 -> 311, 1280 -> 181, 992 -> 330, 768 -> 106
  (daar wikkelt het veld netjes naar de regel eronder).
  OPEN PUNT: op 1280 is het veld 181px en blijft er 127px tekstruimte over.
  Nederland/Duitsland/Frankrijk/Belgie passen, "Verenigd Koninkrijk" (144px)
  wordt in het dichte keuzemenu afgeknipt. 1280 is de krapste band omdat de
  zijkolom "Wat krijg je?" daar nog naast staat. Voorgelegd, niet opgelost;
  de opties zijn laten zoals het is, op 1280 naar een eigen regel laten
  zakken, of in die band de drie vaste kolommen van 155 naar ~135px.
  (2) ALTIJD ZICHTBAAR via :not(.of-land) op de verbergregel, en BEWUST GEEN
  eigen display-regel met !important. Op het SAMPLEformulier hangt het hele
  adresblok aan voorwaardelijke logica van Gravity Forms, en GF regelt dat
  met een INLINE display:none op het veld. Een !important in de stylesheet
  verslaat die inline stijl, en dan had Land daar in beeld gestaan terwijl
  het adresblok nog dicht was. Met :not() zegt de stylesheet niets over de
  zichtbaarheid van dit veld en houdt GF de regie. Getest in alle drie de
  toestanden: offerte (Land zichtbaar, straat/plaats/provincie achter
  "Handmatig invullen"), sample dicht (alles verborgen, ook Land), sample
  open (Land zichtbaar, de rest nog niet).
  WAAROM ALTIJD ZICHTBAAR: Land is niet louter een veld dat de opzoeking
  invult maar er soms ook voor NODIG is — een Belgische, Duitse of Franse
  postcode is enkel cijfers, dus daar kan de vorm het land niet verraden.
  Zat het veld achter "Handmatig invullen", dan stond die keuze verstopt
  achter precies de stap die de opzoeking overbodig maakt.
  (3) BIJSCHRIFT "Wordt automatisch ingevuld." weg onder Land, via
  gform_pre_render (description leegmaken) en NIET via display:none. GF
  hangt het bijschrift ook met aria-describedby aan het keuzemenu, dus
  wegstylen laat een schermlezer die belofte voorlezen bij precies het veld
  waar ze niet altijd opgaat. Leegmaken haalt het uit de markup én uit de
  toegankelijkheidsboom (gemeten: geen .gfield_description meer,
  aria-describedby null). Bijvangst: zonder dat bijschrift staan de vier
  invoervelden van de rij eindelijk op dezelfde hoogte.
  Het veld wordt gezocht op zijn cssClass of-land, niet op het label — dat
  laatste is redactionele tekst die kan veranderen.
  LET OP: straat, plaats en provincie dragen dezelfde regel en houden hem
  bewust; die verschijnen alleen achter "Handmatig invullen" en daar legt de
  zin nog wel uit waarom ze leeg zijn.
  NOG VOOR TE LEGGEN: (a) de veldbeschrijving in Gravity Forms zelf zegt nog
  "Wordt automatisch ingevuld" — die wordt nu nergens meer getoond, maar
  staat wel in het beheerscherm; (b) het keuzemenu opent op "Kies een land",
  Nederland als standaard (isSelected op de keuze) zou de meeste bezoekers
  een handeling schelen. Allebei database.

  ADRESOPZOEKING BUITEN NEDERLAND NAAR GOOGLE (2026-09-22, opdracht Kulwant:
  "use google instead of postcode.eu"). Na overleg NIET alles omgezet:
  Nederland blijft bij Postcode.eu, al het overige gaat naar Google Address
  Validation. Reden om Nederland te laten staan: dat bevraagt het officiële
  register en geeft een hard "bestaat niet" (5211AB/12 -> 404), en dat is
  precies de scherpte die we bij de grootste groep bezoekers willen houden.
  WELKE GOOGLE-DIENST, en waarom niet de voor de hand liggende: de Geocoding
  API is een GEOCODER, geen adrescontrole. Kent die een huisnummer niet, dan
  geeft hij een geïnterpoleerd punt terug in plaats van een fout — hetzelfde
  gedrag waardoor PDOK "Maijweg" opleverde voor een niet-bestaande combinatie.
  Address Validation zegt wél of een adres tot op het pand klopt. Places
  Autocomplete viel af omdat het de invulmanier zelf vervangt.
  WAT DIT KOST AAN FUNCTIONALITEIT — belangrijkste gevolg, vooraf gemeld:
  Address Validation KEURT een adres maar SOMT NIETS OP. Je kunt hem niet
  vragen welke straten er in postcode 55246 liggen; Postcode.eu kon dat wel en
  dáár kwam het keuzelijstje met straatnamen vandaan. Per land:
    Nederland  postcode + huisnummer (Postcode.eu, ongewijzigd)
    ALLE ANDERE LANDEN  de bezoeker TYPT de straat, zonder suggesties, en
                        daarna keurt Google het adres
  GECORRIGEERD NA DE EERSTE ECHTE TEST: ik ging ervan uit dat Google in het
  Verenigd Koninkrijk de straat wel zou afleiden uit de postcode, omdat een
  Britse postcode één straatdeel aanwijst. Dat doet hij NIET. SW1A2AA + 10
  geeft PREMISE_PROXIMITY zonder route-onderdeel; "Downing Street" staat er
  nergens in. Hetzelfde geldt voor een Nederlandse postcode (2012ES + 30
  geeft OTHER) — wat meteen bevestigt dat Nederland bij Postcode.eu houden
  de juiste keuze was. Kortom: buiten Nederland is de straat ALTIJD nodig.
  Wie dat lijstje terug wil heeft Places Autocomplete nodig: andere dienst,
  ander tarief, andere invulmanier.
  DE MELDING IS DAAROM HERSCHREVEN in alle vier de talen: "Kies je straat" ->
  "Vul ook de straatnaam in, dan vullen we de rest aan." Er valt niets meer te
  kiezen, en het lijstje wordt nu ook niet meer aan het veld gehangen als het
  leeg is (anders toont de browser wel een pijltje maar niets erachter).
  HOE WE BEPALEN OF HET ADRES KLOPT: validationGranularity PREMISE of
  SUB_PREMISE. Alles daaronder (ROUTE, BLOCK, OTHER) betekent dat het
  huisnummer niet thuis te brengen was. De documentatie raadt expliciet af om
  op de bevestiging van LOSSE onderdelen te sturen, dus dit is de aangewezen
  maat. hasInferredComponents wordt NIET afgekeurd: dat is juist de vlag die
  aangaat als Google de straat zelf afleidt uit een Britse of Nederlandse
  postcode, en dat is precies wat we willen.
  HET VANGNET ZAT ANDERS IN ELKAAR DAN GEDACHT, en dat bleek pas tegen de
  echte dienst. Ik nam aan dat Google een postcode zou CORRIGEREN als die
  niet bij het adres hoort, en vergeleek de teruggegeven waarde met wat de
  bezoeker typte. Hij ECHOOT je postcode echter gewoon terug en hangt er een
  OORDEEL aan. Die vergelijking slaagde dus altijd, en hier glipte doorheen:
    FR 13116 + Rue de Rivoli  -> Nîmes         (postcode SUSPICIOUS)
    BE 1000  + Grotestraat    -> Maasmechelen  (postcode PLAUSIBLE)
    GB SW1A2AA + Abbey Road   -> Londen, verkeerde wijk
  Alle drie een bestaande straat in een plaats die niets met de ingevulde
  postcode te maken heeft: precies de aannemelijke onzin waarvoor we van
  PDOK af wilden. De Belgische kwam zelfs terug als PREMISE met een
  BEVESTIGD huisnummer, dus ook de strengste variant hield hem niet tegen.
  WAT WEL WERKT: de confirmationLevel van het postal_code-onderdeel. Bij elk
  adres dat klopt staat die op CONFIRMED, bij alle vier de onzingevallen
  niet. Dat is nu de harde eis, naast een gevonden straatnaam.
  DE STRAAT HOEFT NIET OP PANDNIVEAU TE STAAN: we vullen straat, plaats en
  provincie in, het huisnummer staat al in zijn eigen veld en dat claimen we
  niet gecontroleerd te hebben. Daarom telt ook een CONFIRMED route zonder
  bevestigd huisnummer als treffer. Zonder die verruiming wees het formulier
  ECHTE adressen af: Chemin du Lavoir 4443 in 13116 bestaat (Postcode.eu
  vond hem), maar Google kent daar het huisnummer niet en geeft ROUTE met
  het nummer UNCONFIRMED_BUT_PLAUSIBLE.
  ADRESREGELVOLGORDE PER LAND: in het VK staat het huisnummer vóór de straat,
  op het vasteland erachter. Google is daar tolerant in, maar de gangbare
  volgorde levert vaker een treffer op pandniveau.
  OPGERUIMD: de hele internationale Postcode.eu-route is weg (de stappen-
  zoektocht, de contexten, het ophalen van het adres) en daarmee ook het
  SESSIE-ID — dat bestond alleen voor die dienst. Weg uit de provider, uit het
  REST-eindpunt en uit offerte.js. De landenlijst heet nu sokkies_adres_landen()
  en geeft ISO-2-codes (regionCode van Google) in plaats van ISO-3.
  BEWUST DEZELFDE 14 LANDEN als voorheen, ook al kan Google er meer aan: zo
  verandert er nergens iets aan wat de bezoeker ziet behalve waar het moest.
  Een land erbij is één regel in die functie.
  SLEUTEL: SOKKIES_GOOGLE_ADRES_KEY in wp-config.php, per omgeving, net als de
  Postcode.eu-gegevens. Google Cloud-project met Address Validation API aan en
  facturering actief. LET OP bij het beperken van de sleutel: de aanroep
  gebeurt SERVERZIJDIG, dus beperken op IP-adres en NIET op verwijzende
  website — een referrer-beperking laat een aanroep vanaf de server juist
  stuklopen. Leeg = buiten Nederland vult het formulier niets automatisch in
  en vraagt het de bezoeker de velden zelf te vullen (net als nu op dev).
  GETEST TEGEN DE ECHTE DIENST (2026-09-22, sleutel door Kulwant gezet; de
  Address Validation API stond eerst nog uit in het Google Cloud-project —
  403 SERVICE_DISABLED, wat als nette "vul zelf in" bij de bezoeker landde
  met de echte reden in debug.log). Vijf bestaande adressen lukken:
  Downing Street 10 (Londen), Hauptstr. 2 (Wiesbaden), Anneessensstraat 1
  (Brussel), Chemin du Lavoir 4443 (Vernègues) en Calle Bailen 1 (Madrid).
  Vier verzinsels worden geweigerd: Rue de Rivoli in 13116, Grotestraat in
  1000, Abbey Road in SW1A2AA en Zzzzqxstrasse in 55246. Nederland blijft
  ongewijzigd (2012ES/30 en 5473HE/45 goed, 5211AB/12 netjes niet gevonden).
  TWEE DINGEN DIE OPVALLEN IN DE ANTWOORDEN en die niemand als fout moet
  aanzien: de PROVINCIE komt bij Google vrijwel altijd leeg terug (Postcode.eu
  gaf hem wel; het veld is niet verplicht), en in tweetalig Brussel geeft hij
  de Franse straatnaam terug op een Nederlandse invoer (Anneessensstraat ->
  Rue Anneessens). Zelfde straat, andere taal.

  POSTCODE.EU ERUIT HALEN: GEPROBEERD EN TERUGGEDRAAID (2026-09-22). Op
  verzoek is Nederland even volledig naar Google Address Validation gegaan en
  is alle Postcode.eu-code verwijderd; datzelfde verzoek werd daarna
  teruggedraaid (commit 24a430e met git revert ongedaan gemaakt). De
  verdeling is dus weer: Nederland via Postcode.eu, al het overige via Google.
  WAAROM DIT NIET NOG EEN KEER BLIND GEPROBEERD MOET WORDEN — gemeten, niet
  aangenomen: Google leidt een straat NIET af uit een postcode. Vier
  schrijfwijzen getest (postcode in het eigen veld, mét spatie, alles op één
  regel, huisnummer vóór de postcode) en alle vier geven OTHER zonder
  route-onderdeel; pas mét straatnaam komt er PREMISE uit. Nederlandse
  bezoekers zouden dus ook hun straat moeten typen, terwijl Postcode.eu het
  hele adres uit postcode + huisnummer vult. Bovendien verdwijnt de harde
  "bestaat niet": 5211AB/12 geeft bij Google precies hetzelfde antwoord als
  een adres dat wél bestaat, waar Postcode.eu een 404 geeft.
  WAT ER UIT DIE RONDE IS BLIJVEN HANGEN, want het is een echt gedrag van
  Google: bij een NEDERLANDSE postcode die niet bij de straat hoort VERVANGT
  hij hem en zet er CONFIRMED bij (2012ES + Kalverstraat 30 -> 1012 PD
  Amsterdam). Buiten Nederland doet hij dat niet: daar echoot hij de postcode
  terug met UNCONFIRMED_BUT_PLAUSIBLE (nagemeten met een Berlijnse straat op
  een postcode uit Wiesbaden, Antwerpen op 1000, Parijs op 13116 en Manchester
  op SW1A2AA). Daarom is de controle op de bevestiging van de postcode genoeg
  zolang Nederland niet langs Google loopt — gaat dat ooit tóch gebeuren, dan
  moet de VERGELIJKING van de postcodewaarde er weer bij.

  POSTCODE.EU IS NU ECHT ALLEEN NEDERLAND (2026-09-22, besluit Kulwant met een
  schermafbeelding van een Franse postcode met straatsuggesties: "but it is
  working for postcode.eu"). De straatsuggesties die eerder die dag waren
  teruggebouwd zijn weer weg (commit 7677f52 met git revert ongedaan gemaakt),
  want daarvoor werd Postcode.eu ook op buitenlandse postcodes aangeroepen.
  De verdeling is nu zonder uitzonderingen:
    Nederland       Postcode.eu (PDOK alleen als er geen sleutel is)
    alle andere     Google Address Validation
  WAT DIT KOST, eerlijk vastgelegd:
  (1) GEEN KEUZELIJST MEER buiten Nederland. De bezoeker typt zijn straat in
  een gewoon veld. Google kan zo'n lijst niet leveren — Address Validation
  keurt alleen een compleet adres en Places Autocomplete heeft eerst getypte
  letters nodig. Zie de eerdere notitie voor de details.
  (2) HET VERENIGD KONINKRIJK MOET WEER TYPEN. Met de lijst erbij vulde de code
  de straat zelf in zodra een postcode er maar één opleverde; dat viel weg.
  (3) GOOGLE KENT NIET ALLE FRANSE STRATEN. Uit de schermafbeelding zelf:
  "Allée des Pervenches" in 38240 staat wél in de lijst van Postcode.eu, maar
  Google geeft er OTHER op met straat én postcode UNCONFIRMED_BUT_PLAUSIBLE —
  ook zonder accenten en met het huisnummer vooraan. Dat adres wordt dus
  geweigerd terwijl het bestaat. Reken erop dat dit vaker gebeurt in Frankrijk.
  DE CONTROLES BLIJVEN ONGEWIJZIGD: een straat die niet bij de postcode hoort
  wordt nog steeds geweigerd (Grotestraat in 1000, Rue de Rivoli in 13116), en
  Nederland doet 2012ES/30 goed en 5211AB/12 niet.

  SCROLLBAR VAN DE THUMBNAILKOLOM IN DE HUISSTIJL (2026-09-24, melding Kulwant
  met een schermafbeelding van kerstsokken waarop de grijze standaardbalk naast
  de miniaturen rood omcirkeld staat).
  WAT ER MIS WAS: de kolom stond op scrollbar-color rgb(40 18 27 / 35%) op een
  TRANSPARANTE baan — een vage grijze duim zonder baan, wat als een
  browserstandaard oogt in plaats van als onderdeel van het ontwerp.
  DE SITE HEEFT AL EEN SCROLLBAR-ONTWERP: .compare-scroll (vergelijkingstabel)
  gebruikt een zachte baan met een massieve duim, allebei met ronde hoeken. Dat
  patroon is nu overgenomen, omgekeerd voor een lichte achtergrond: duim
  var(--coral), baan rgb(40 18 27 / 10%).
  LET OP, DE VALKUIL DIE HIER AL EERDER SPEELDE (notitie 2026-08-24): zodra
  scrollbar-width gezet is, negeert Chrome de ::-webkit-scrollbar-regels
  volledig — die 4px deed dus niets. De webkit-regels blijven staan voor Safari,
  dat de standaardeigenschappen niet kent, en zijn nu GELIJKGETROKKEN met de
  standaardregel. Stonden ze uit elkaar: Chrome toonde grijs, Safari coral.
  DRIE BANDEN aangepast (>=992 in style.css, 768-991 en 521-767 in
  responsive.css). De band <=520 is bewust ongemoeid: daar is de kolom een
  HORIZONTALE rij met scrollbar-width:none, net als elke andere mobiele
  kaartenrij op de site (gift, collection, topbar, chips).
  VERVOLG (verzoek Kulwant): 2px lucht tussen de thumbs en de scrollbar, maar
  ALLEEN als de kolom echt scrolt. CSS kan niet zien of een element scrolt,
  dus een kleine IIFE in custom.js zet de klasse heeft-scrollbar op
  .prod-thumbs (verticaal gemeten, dus de horizontale mobiele rij krijgt hem
  vanzelf niet) en hermeet bij resize en na window.load.
  DE PADDING HOORT OP DE CONTAINER, niet op de thumb. Eerst stond hij op
  .prod-thumb, maar dat is een knop met overflow:hidden en een foto op 100%:
  dan wordt alleen de FOTO smaller en blijft de knop even breed, dus er komt
  geen lucht bij de scrollbar. Op .prod-thumbs werkt het wel.
  GEMETEN met scrollbar: container padding 2px, thumb 98px (was 100), foto
  94px, afstand van de thumbrand tot de kolomrand 12px (2px padding + 10px
  scrollbar). Zonder scrollbar: geen klasse, padding 0, thumb 110, foto 106.
  GEEN LAYOUTVERSCHUIVING: gemeten voor en na is de kolom 110px, de thumb 100px
  en de scrollbar 10px breed — de bekende 10px die scrollbar-width:thin kost
  blijft precies gelijk.

  CASEDETAIL: TWEE FOTO'S NAAST HET VERHAAL (2026-09-25, melding Kulwant met
  een schermafbeelding van /cases/easyflex/ waarop de fotorij en de lege
  ruimte ernaast allebei rood omkaderd staan).
  WAT ER MIS WAS: de lichte weergave zet de fotorij BOVEN het verhaal over de
  volle containerbreedte. Met drie foto's vult die rij zich netjes, maar de
  tekstkolom eronder is .impact-left en dus maar 40% breed — bij twee foto's
  bleef daardoor 790px van de 1320px naast de tekst leeg (gemeten op 1440).
  FIX: bij PRECIES TWEE foto's gaan ze gestapeld naast het verhaal staan.
  De sectie krijgt de class case-story-duo en de fotorij wordt dan BINNEN
  .case-story-inner uitgevoerd in plaats van erboven. Gemeten na de fix op
  1440: tekst 722px links, fotokolom 528px rechts, twee foto's van 528x396.
  EEN OF DRIE FOTO'S BLIJVEN ONGEMOEID: die vullen de rij boven het verhaal
  wel. De markup staat maar op EEN plek in het sjabloon — hij wordt met
  ob_start() een keer opgebouwd en daarna op de juiste plek uitgevoerd.
  ONDER 992px VERANDERT ER NIETS: daar is geen ruimte voor een kolom ernaast,
  dus de inner staat op flex-direction:column met de foto's op order -1 —
  weer boven de tekst. Nagemeten op 900 en 390: foto's boven, geen
  horizontale scroll, op 390 nog steeds 350x420 gestapeld zoals voorheen.
  GEVERIFIEERD met het ECHTE sjabloonblok tegen stubgegevens (licht 1/2/3 en
  standaard 2/3): alleen de tweefoto-situatie krijgt de duo-class en de rij
  naast de tekst; de standaardvariant houdt zijn twee schuivende kolommen.
  Van de 20 cases gebruikt alleen easyflex de lichte weergave; sanquin-23 is
  apart nagemeten omdat er markup is verplaatst (2 kolommen, 14 slides,
  742x540 — onveranderd).

  ADRESBLOK VAN HET OFFERTEFORMULIER AF (2026-09-28, opdracht Kulwant met
  een schermafbeelding van stap 3 waarop alles van Postcode tot en met de
  groene balk "Gevonden adres" omkaderd staat: "a quote request doesn't need
  a delivery address").
  WAT ER WEG IS op /offerte/ stap 3 "Jouw gegevens": postcode, huisnummer,
  toevoeging, land, het vak "Gevonden adres" met de link "Klopt niet?
  Handmatig invullen", de verborgen velden straat/plaats/provincie en de twee
  lege "Rijovergang"-velden. Wat blijft: de kop, Bedrijfsnaam, Contactpersoon,
  E-mail, Telefoon en daaronder Terug + "Vraag offerte aan".
  DE VELDEN ZIJN NIET UIT DE FORMULIERBOUWER GEHAALD, op verzoek: ze staan
  alle tien nog in de database (nagemeten: 41 velden voor en na) en het
  SAMPLEformulier gebruikt ze onveranderd. Ze worden alleen op de front-end
  uit het offerteformulier gefilterd.
  WAAROM IN CODE EN NIET IN GRAVITY FORMS: de veldenlijst is DATABASE en die
  deployt niet mee — schrappen in de bouwer had op dev en live opnieuw
  gemoeten. Zelfde afweging als eerder bij de veldvolgorde en het bijschrift
  onder Land.
  DRIE HAKEN, en dat is de kern: alleen gform_pre_render is NIET genoeg.
  Postcode, huisnummer en land staan in Gravity Forms op VERPLICHT, dus
  zonder gform_pre_validation zou de bezoeker blijven hangen op een controle
  van velden die hij niet ziet. gform_pre_submission_filter houdt ze ook uit
  de inzending. is_admin() sluit de beheeromgeving uit, zodat de bouwer en
  het inzendingenscherm de velden gewoon tonen.
  HERKENNING OP cssClass, niet op label (redactionele tekst). Het vak
  "Gevonden adres" bleek zijn class of-adres-paneel op het VELD te dragen en
  niet in de veldinhoud — de eerste versie liet het paneel daardoor staan.
  DE JS HOEFDE NIET OM: zoekAdres() valt stil op `if (!pc || !hn) return;` en
  toonAdres() op `if (!veld) return;`, dus zonder adresvelden doet offerte.js
  op deze pagina vanzelf niets.
  GEVERIFIEERD: stap 3 toont nog exact vijf blokken (kop + de vier
  contactvelden), geen restant van postcode/land/paneel/handmatig/straat/
  rijovergang; kop eindigt op 279 en de eerste veldrij begint op 301, dus
  geen lege band; twee rijen van twee met de voet op 511. Volledige
  inzending gedaan met uitgaande mail geblokkeerd (tijdelijke mu-plugin):
  0 validatiefouten, doorverwezen naar de bedankpagina, en de inzending
  bevatte geen enkele adreswaarde. Testinzending en mu-plugin daarna
  verwijderd (0 inzendingen over). Sampleformulier nagemeten: alle
  adresvelden nog aanwezig, 41 velden voor en na hetzelfde filter.
  Op 390 dezelfde vijf blokken, geen horizontale scroll; offerte in nl/en/de/
  fr plus sample, contact en home allemaal 200, geen PHP-fouten.

  SOKTYPEKAARTEN HALEN HUN FOTO UIT HET SOKTYPE (2026-09-28, melding Kulwant
  met een schermafbeelding van stap 1: tien lege kaarten met het doorstreepte
  rondje, "where does the client upload them?").
  WAT ER MIS WAS: de foto's kwamen uit een VASTE LIJST in het thema die
  keuzetekst aan een bestandsnaam koppelde ("Reguliere sokken" =>
  FLEUROPP_LARGE_2.png). Het formulier noemt de keuzes inmiddels "Regulier",
  "Sport", "Bamboe" enzovoort, dus geen enkele sleutel matchte nog en alle
  tien de kaarten vielen terug op het lege vak. De foto moest bovendien op
  twee plekken worden bijgehouden.
  FIX: de kaart leest nu de UITGELICHTE AFBEELDING van het bijbehorende
  soktype. Dat is dezelfde bron als de collectiepagina, de productpagina en
  het uitklapmenu al gebruiken, dus de klant beheert de foto op EEN plek.
  PAD VOOR DE KLANT: WordPress > Soktypes > [soktype] > rechterkolom
  "Uitgelichte afbeelding". Opslaan en de kaart op het offerte- EN het
  sampleformulier volgt meteen.
  KOPPELEN OP WOORDEN, niet op de hele tekst: de keuze heet "Regulier" en het
  soktype "Reguliere sokken". Een woord telt als treffer bij gelijkheid of als
  het ene woord met het andere begint (vanaf vier letters); "sokken" telt niet
  mee. Zo matchen alle tien. Passen er twee soktypes even goed, dan wint er
  GEEN en blijft het vak leeg — liever leeg dan de foto van een ander type.
  LET OP EEN NAAMVERSCHIL: de keuze heet "Kids & baby" maar het soktype heet
  "Baby sokken" (korte naam "Baby"). Op het gedeelde woord "baby" komen ze bij
  elkaar, maar netter is het om die twee in het CMS gelijk te trekken.
  HET VELD WORDT HERKEND OP cssClass (of-soktypes / of-extras) en niet meer op
  het LABEL. Precies dat label was hernoemd, en daar ging de oude lijst op
  stuk; een class is geen redactionele tekst.
  DE VIER AANVULLENDE OPTIES houden hun foto uit het thema: dat zijn geen
  soktypes en er is dus geen post om een afbeelding aan te hangen. "Geen
  extra's" heeft in het ontwerp bewust geen foto (nagemeten: 4 met, 1 zonder).
  GEVERIFIEERD lokaal: 10 kaarten, 10 foto's, 0 lege vakken op zowel het
  offerte- als het sampleformulier, en de bron is wp-content/uploads in plaats
  van het thema.
  LET OP BIJ LOKAAL TESTEN: de foto's geven op deze machine een 302 omdat de
  BESTANDEN hier ontbreken — de database komt via WP Migrate DB binnen maar
  uploads reizen niet mee. Dat is geen gevolg van deze wijziging: de
  collectiepagina, die deze uitgelichte afbeeldingen al gebruikte, geeft op
  dezelfde bestanden exact dezelfde 302. Beoordeel dit dus op dev.

  KEUZEKAARTEN VAN 14/15px NAAR 10px (2026-09-28, verzoek Kulwant: "14px is
  te rond voor vakjes van dit formaat", geldt voor beide formulieren en alle
  stappen).
  WAT DE KAART IS: niet .pick-card maar .type-pick-outer — die draagt de rand
  (1px) en de padding (9.1px). .pick-card is het label en ligt er precies
  overheen. Die twee stonden op 15 en 14px; allebei nu op 10px, want laat je
  er een op 14 staan, dan schemert die rondere hoek door de kaart heen.
  DE FOTO ERBINNEN GAAT CONCENTRISCH MEE. Een binnenvlak met dezelfde ronding
  als de kaart geeft in de hoek een sikkeltje: het ligt 1px rand + 9.1px
  padding naar binnen. De regel die Kulwant meegaf: binnenronding =
  kaartronding - de afstand ertussen, dus 10 - 9.1 = afgerond 1px. Dat geldt
  voor .pick-img (stond op 14) en .extra-img (stond op 10).
  GEVOLG DAT JE MOET WILLEN ZIEN: met 9.1px lucht rond de foto is de hoek
  daarbinnen vrijwel recht. Dat is geen slordigheid maar precies wat
  concentrisch betekent bij zoveel padding. Wil de foto zichtbaar rond
  blijven, dan moet de PADDING omlaag, niet de binnenronding omhoog.
  EEN REGEL DEKT ALLES: de soktypekaarten en de aanvullende opties delen deze
  classes, en het offerte- en het sampleformulier delen ze ook — beide
  formulieren renderen .type-pick-outer via dezelfde filter in
  inc/offerte-formulier.php. Er staan geen radius-overrides in responsive.css,
  dus alle banden volgen.
  GEMETEN na de wijziging op /offerte/ en /sample-request/: kaart 10px, label
  10px, foto 1px, ook bij de extra's en bij het lege vak van "Geen extra's".
  Op 390 is de padding nog steeds 9.1px, dus de rekensom klopt daar ook; geen
  horizontale scroll.

  GEKOZEN EN NIET-GEKOZEN KEUZEKAARTEN (2026-09-28, verzoek Kulwant: "op 10%
  zie je niet wat een optie is zonder hem aan en uit te klikken").
  NIEUWE STATEN, op beide formulieren en in alle stappen:
    niet gekozen : foto op 75%, lichtgrijze rand om het beeld, geen vinkje
    wel gekozen  : foto op 100%, rand zwart, vinkje groen
  GEEN NIEUWE KLEUREN: de rand is #dddddd, dezelfde lichtgrijze beeldrand als
  de kaartfoto's op de overzichten; het groen is var(--green) (#1DD665),
  hetzelfde groen als de afgeronde stappen in de stepper en de vinkjes in
  "Wat krijg je?" — dat vinkje was donker (var(--text)) en is nu groen.
  De overgang blijft 0.2s en geldt nu OOK voor de randkleur; zonder dat
  springt de rand hard van grijs naar zwart terwijl de foto opfadet.
  De rand kost geen ruimte: box-sizing staat globaal op border-box.
  DE AANVULLENDE OPTIES KREGEN DEZELFDE BEHANDELING (stap 2). "Geen extra's"
  blijft bewust op 100%: dat is geen foto maar het grijze vlak uit het
  ontwerp, dat hoeft niet te faden.
  MEETVALKUIL DIE HIER TWEE KEER TOESLOEG — en die elke volgende meting aan
  deze kaarten zal raken: opacity EN border-color staan nu allebei in de
  transition, en in het browserpaneel van Claude lopen CSS-transities NIET
  door. Een gekozen kaart meet daar dus eeuwig 0.75 en grijs: dat is de
  BEGINwaarde van een overgang die nooit start. Met een tijdelijke
  `*{transition:none}` erin kwamen de juiste waarden er meteen uit
  (1 / rgb(40,18,27) / rgb(29,214,101)). Meet de eindtoestand, niet de
  animatie.
  DROPBOX HEEFT EEN BEWERKING OVERSCHREVEN, hier vastgelegd omdat het
  ongemerkt gebeurde: na een geslaagde patch en een geslaagde browsercontrole
  was de regel `border-color:var(--text)` op .is-selected .pick-img even later
  van schijf VERDWENEN, terwijl de vijf andere bewerkingen in hetzelfde
  bestand er nog stonden. Geen conflictkopie in de map. Dit is precies het
  risico dat onder MULTI-MACHINE staat. Na het opnieuw toevoegen meteen
  gecommit. LES: bij werk in dit bestand na de controle nog één keer op
  schijf verifiëren en zo snel mogelijk committen — git is de enige
  betrouwbare kopie.

  FOTO'S VAN DE AANVULLENDE OPTIES NU OOK UIT HET CMS (2026-09-28, verzoek
  Kulwant met een schermafbeelding van stap 2 en van Website-instellingen:
  "can we make these images dynamic and add upload option from [hier]").
  De soktypekaarten halen hun foto sinds vandaag van het soktype zelf, maar de
  vier kaartjes op stap 2 zijn geen soktype en hebben dus geen post om een
  uitgelichte afbeelding aan te hangen. Ze staan nu op de opties-pagina.
  PAD VOOR DE KLANT: WordPress > Website-instellingen > tabblad "Aanvullende
  opties" > per rij een Optie (de naam zoals de keuze in het formulier heet)
  en een Foto uit de mediabibliotheek.
  KOPPELEN op dezelfde woordvergelijking als bij de soktypes, die daarvoor is
  losgetrokken naar sokkies_kaartfoto_kies(). Zo matcht "Inpak & verzending"
  ook als de rij "Inpak en verzending" heet, en wint bij twijfel niemand.
  LEEG LATEN MAG EN IS DE STANDAARD: zonder rij (of zonder foto) valt de kaart
  terug op het beeld uit het thema, precies zoals het stond. Het tabblad is
  dus een UITBREIDING, geen vervanging — op een omgeving waar niemand het
  invult verandert er niets. De VELDDEFINITIE reist mee met de code, de
  INGEVULDE waarden niet: die staan per omgeving in de database.
  VONDST ONDERWEG, en meteen de reden dat dit nodig was: het extras-veld heeft
  geen vijf maar ZES keuzes. Naast Labels, Geschenkdoosjes, Kaartjes, Inpak &
  verzending en "Geen extra's" staat er een zesde, "Borduren", die iemand in
  Gravity Forms heeft toegevoegd. Die had geen foto in de themalijst en toonde
  dus het grijze vlak — precies wat er niet meer kan gebeuren nu de klant er
  zelf een foto bij kan zetten.
  VERVOLG (melding Kulwant: "current options are of gravity form"). Terecht:
  de opties zelf worden in Gravity Forms beheerd, dus de naam laten INTYPEN op
  de opties-pagina zet dezelfde tekst op twee plekken. Hernoemt iemand daar een
  keuze, dan wijst de rij hier stil nergens meer naar en valt de foto weg —
  exact hoe de soktypekaarten eerder leeg kwamen te staan.
  HET VELD "Optie" IS NU EEN KEUZELIJST die rechtstreeks uit Gravity Forms
  wordt gevuld (acf/load_field op field_si_extra_naam). De redacteur kiest dus
  uit de keuzes die ECHT in het formulier staan en kan niet mistypen; komt er
  een optie bij, dan staat hij hier vanzelf tussen. Gemeten: zes keuzes in de
  lijst, gelijk aan het formulier.
  ZONDER GRAVITY FORMS blijft het een gewoon tekstveld — een lege keuzelijst
  zou het tabblad onbruikbaar maken. De lijst wordt per request één keer
  opgehaald (static cache), want load_field vuurt ook op de front-end.
  LET OP bij tellen in de HTML: `grep -c` telt REGELS, en de hele pagina staat
  op een paar regels. Daardoor las ik eerder "1 leeg vak" waar er twee waren.
  Tel met `grep -o ... | wc -l`.
  GETEST door twee rijen te zetten (Labels en Borduren, met een bestaande
  bijlage): Labels pakte de CMS-foto in plaats van gift1.png, Borduren kreeg
  voor het eerst een foto, de drie niet-ingevulde opties bleven op hun
  themabeeld en alleen "Geen extra's" bleef leeg. Daarna de rijen weer
  verwijderd en gecontroleerd dat de terugval terug is (4x gift1-4, 2 lege
  vakken) — er staat dus geen testinhoud in de database.


  EXTRA'S DIE MAAR BIJ BEPAALDE SOKTYPES HOREN (2026-09-28, R2-4.4: "Custom
  anti-slip" en "Frills" alleen bij Antislip en Yoga & pilates, met de
  aanwijzing dat de voorwaardelijke logica van Gravity Forms op het veld van
  stap 1 dat wel zou afdekken).
  DAT KAN GRAVITY FORMS NIET, en dat is de kern van deze wijziging: zijn
  voorwaardelijke logica werkt op VELDNIVEAU — een heel veld tonen of
  verbergen. Per losse KEUZE binnen een checkboxveld bestaat die instelling
  niet. Het hele extras-veld verbergen is niet wat gevraagd is (Labels en
  Geschenkdoosjes moeten blijven staan), dus dit zit in code.
  WELKE EXTRA BIJ WELK SOKTYPE HOORT, STAAT IN HET CMS: Website-instellingen >
  Aanvullende opties > per rij het nieuwe veld "Alleen bij deze soktypes"
  (meerkeuze). Leeg = altijd tonen, dus bestaande rijen veranderen niet. De
  lijst in dat veld komt rechtstreeks uit de soktype-keuzes van het formulier
  (zelfde truc als bij de Optie-kolom), zodat er niets te typen valt en de
  namen niet uiteen kunnen lopen. De matrix zit bewust NIET in code: welke
  combinatie geldt is een keuze van de klant, geen techniek.
  DRIE LAGEN: de kaart krijgt data-alleen-bij="Antislip|Yoga & pilates" mee
  (section-partial), offerte.js toont/verbergt hem bij elke wijziging van stap
  1, en gform_pre_submission gooit de waarde er alsnog uit als hij toch is
  meegestuurd — JS kan uitvallen of omzeild worden, en een offerte mag nooit
  een extra bevatten die niet bij het gekozen soktype hoort. Beide getest:
  soktype Sport verwijdert input_6_7, soktype Antislip laat hem staan.
  EEN VERBORGEN KAART WORDT OOK UITGEVINKT. Anders blijft een keuze staan die
  de bezoeker niet meer ziet en belandt die in de offerte. Blijft er daarna
  niets over, dan gaat "Geen extra's" weer aan.
  LES BIJ DAT LAATSTE: pasExtrasToe() leidt de terugval af uit het vakje dat je
  MEEGEEFT, niet uit de huidige stand — met null doet hij niets. Mijn eerste
  versie riep hem met null aan en beweerde in een comment dat "de bestaande
  uitsluiting" het zou regelen; gemeten bleef stap 2 daarna zonder enige keuze
  staan. Nu geven we een nog aangevinkte andere optie mee (die blijft dan
  staan) of anders "Geen extra's" zelf.
  BUG GEVONDEN EN GEFIKST DIE HIER LOS VAN STAAT: de
  herkenning van "Geen extra's" had naast de keuzetekst een tweede anker op het
  ONTWERP — "alleen die optie heeft geen foto en krijgt het grijze doorstreepte
  vlak". Dat anker is niet eenduidig: sinds iemand "Borduren" in Gravity Forms
  toevoegde zonder foto was DAT de eerste kaart zonder foto, en gold Borduren
  dus als "Geen extra's" — aanvinken wiste alle andere extra's. Gemeten en
  daarna opnieuw gemeten: Labels + Borduren + een derde optie blijven nu netjes
  naast elkaar staan. Het vormanker geldt alleen nog als er PRECIES ÉÉN kaart
  zonder foto is. Geldt ook voor het sampleformulier (gedeelde JS).
  STOND AL IN DE GEDEPLOYDE CODE, maar bijt pas zodra er een TWEEDE optie
  zonder foto is. Lokaal was dat zo (Borduren), op dev nog niet: daar staan
  5 extras en 1 grijs vlak. Het defect was daar dus sluimerend en zou
  verschijnen zodra de database wordt gesynchroniseerd — gemeten, niet
  aangenomen, want ik had het eerst als "zat al op live" opgeschreven.
  VERGELIJKEN OP DE WAARDE, NIET OP DE TEKST — gemeten, want ze zijn hier niet
  gelijk: Gravity Forms bewaart de keuzeTEKST HTML-gecodeerd ("Yoga &amp;
  pilates") en de WAARDE rauw ("Yoga & pilates"). De data-attributen en het CMS
  houden daarom de gedecodeerde vorm aan, en de JS vergelijkt tegen input.value.
  Dat is meteen de reden dat het op /en/ en /de/ ook werkt: TranslatePress
  vertaalt de zichtbare labels maar niet de waarden. Op de Engelse pagina
  geverifieerd.
  GETEST met twee tijdelijke keuzes in het formulier: verse pagina = beide
  kaarten verborgen; Antislip of Yoga aan = beide zichtbaar; soktype weer uit =
  verborgen én uitgevinkt terwijl een andere extra (Labels) blijft staan; als
  laatste keuze weg = "Geen extra's" terug; display none, 6 van de 8 kaarten in
  beeld.
  DE TWEE KEUZES ZIJN DAARNA WEER VERWIJDERD en de input-ids zijn teruggezet op
  6.1..6.6 (gecontroleerd), dus er staat geen testinhoud in de database. Reden:
  de definitieve NEDERLANDSE knoptekst is niet bekend — "Custom anti-slip" en
  "Frills" komen uit de Engelse feedback, en zelf verzonnen klantcopy in het
  formulier zetten is erger dan een functie die nog niets doet.
  WAT ER OP DEV/LIVE NOG MOET GEBEUREN (database, deployt niet mee): (1) de
  twee keuzes aanmaken in Gravity Forms > Offerte — website > het veld met
  cssClass of-extras; (2) op Website-instellingen > Aanvullende opties per
  keuze een rij met een foto en de soktypes Antislip + Yoga & pilates. Zonder
  stap 1 staat er niets in de keuzelijst van stap 2 — dat is geen fout.
  LET OP BIJ HET AANMAKEN VIA EEN SCRIPT: Gravity Forms koppelt een keuze aan
  een input op INDEX, niet op id. Een keuze ergens tussenvoegen terwijl de
  input achteraan wordt toegevoegd verschuift dus de betekenis van alle ids
  daarna, en een oude inzending leest daarna een andere optie dan er destijds
  is gekozen. Via de beheerschermen van Gravity Forms gebeurt dat niet.

  LABEL IN HET FORMULIER HERNOEMD - NIETS GEBROKEN, EN DE ECHTE HIAAT GEVONDEN
  (2026-10-06, melding Kulwant met een schermafbeelding van Website-instellingen
  > Aanvullende opties: "antislip label changed in form, make functionality work
  with this now"). De keuze heet in Gravity Forms nu "Antislip op maat".
  DE HERNOEMING HEEFT NIETS GEBROKEN, en dat is precies de opzet van 2026-09-28:
  de code vergelijkt nergens met een vastgelegd label. Het CMS-veld "Optie" is
  een keuzelijst die uit Gravity Forms wordt gevuld, de rij bewaart de WAARDE en
  het veld zelf wordt op cssClass (of-extras) gevonden. Hernoemt iemand een
  keuze, dan staat de nieuwe naam gewoon in de lijst; alleen de BESTAANDE rij
  wijst nog naar de oude waarde en moet een keer opnieuw gekozen worden - dat was
  hier al gedaan, dus rij 6 stond goed.
  WAT WEL MIS WAS: "Frills" had GEEN soktypes staan en was dus onvoorwaardelijk,
  terwijl R2-4.4 beide opties aan Antislip + Yoga & pilates bindt. Alleen
  "Antislip op maat" was ingevuld. Rij 7 nu ook op die twee soktypes gezet.
  GEMETEN met de echte servervalidatie op ingezonden waarden:
    soktype Sport           antislip=verwijderd  frills=verwijderd  labels=BLIJFT
    soktype Antislip        antislip=BLIJFT      frills=BLIJFT      labels=BLIJFT
    soktype Yoga & pilates  antislip=BLIJFT      frills=BLIJFT      labels=BLIJFT
    soktype Kerst           antislip=verwijderd  frills=verwijderd  labels=BLIJFT
  En in de browser op /nl/offerte/, stap voor stap: verse pagina beide kaarten
  verborgen, Antislip aanvinken maakt ze zichtbaar, Antislip weer uit verbergt ze
  EN vinkt ze uit (Labels blijft staan), Yoga & pilates maakt ze opnieuw
  zichtbaar. De HTML draagt nu 2 kaarten met data-alleen-bij en nog steeds exact
  1 grijs vlak (dat van "Geen extra's").
  LES BIJ HET TESTEN: zoek de kaart niet op de ZICHTBARE tekst. Op /en/ vertaalt
  TranslatePress het label, dus zoeken op "Antislip op maat" vindt daar niets;
  input.value blijft in elke taal Nederlands. Zelfde regel als bij de "Geen
  extra's"-fix van 2026-09-22.
  BIJNA EEN VALSE MELDING: bij het uitvinken leek "Geen extra's" niet terug te
  komen. In Gravity Forms staat "Labels" standaard aangevinkt, dus er WAS nog een
  extra geselecteerd en hoort de terugval niet te vuren. Eerst de echte
  aangevinkte stand lezen, dan pas concluderen.
  ADMINMELDINGEN GEDEMPT (zelfde ronde): ACF EXTENDED leest search_placeholder en
  allow_custom ZONDER isset() uit (field-select.php 196/201), dus elke keer dat
  Website-instellingen rendeerde logde het twee Undefined array key-meldingen per
  selectveld. Beide keys staan nu expliciet in field_si_extra_types
  (inc/acf-fields.php) en in de load_field-filter op field_si_extra_naam
  (inc/offerte-formulier.php). Het waren ALLEEN adminmeldingen: een front-endload
  van /nl/offerte/ logde er nul, voor en na.
  LET OP - DE SOKTYPES VAN FRILLS ZIJN DATABASE en deployen niet mee. De twee
  PHP-bestanden reizen met de push; de rij op Website-instellingen > Aanvullende
  opties moet op dev/live nog gevuld worden (of meekomen met de WP Migrate
  DB-sync). Zonder die stap is "Frills" daar nog onvoorwaardelijk zichtbaar.


  HINT "MAX. 2 SELECTEERBAAR" PAS BIJ EEN GEWEIGERDE DERDE KLIK (2026-09-28,
  R2-5 met een schermafbeelding van /nl/sample-request/: de regel staat er
  voordat iemand iets heeft aangeklikt).
  WAAROM: de zin vertelt de bezoeker vooral dat hij er twee MAG kiezen, en dan
  doen er ook meer dat. Hij hoort pas te verschijnen op het moment dat een
  derde kaart geweigerd wordt — dan is hij een antwoord op wat er net gebeurde
  in plaats van een uitnodiging vooraf. Na twee keuzes staat er dus nog niets.
  DE KLIK IS AL GEWEIGERD, dat hoefde niet gebouwd te worden: bij het maximum
  zet offerte.js de overige vakjes op disabled (.is-uitgeschakeld, opacity .4).
  Een uitgeschakeld vakje vuurt zelf geen muisgebeurtenis, maar het LABEL wel —
  de hele kaart is dat label. Daar wordt op geluisterd. Gemeten om het zeker te
  weten: een kaart die nog mag geeft twee klikgebeurtenissen (label plus het
  doorgegeven vakje), een geweigerde precies één. De check is dus niet "de
  hoeveelste klik" maar "is dit vakje uitgeschakeld".
  ALLEEN WAAR ER IETS TE WEIGEREN VALT: de klasse wordt in JS gezet en alleen
  bij een maximum van twee of meer. Het OFFERTEformulier staat op één soort en
  gedraagt zich daar als een radiogroep — een nieuwe kaart vervangt de vorige,
  er wordt nooit iets geweigerd. Zijn hint ("Kies één soort sok.") zou verborgen
  dus nooit meer tevoorschijn komen en blijft daarom staan. Nagemeten: op
  /offerte/ blijft de regel zichtbaar en wisselt de keuze nog steeds netjes.
  BEWUST GEEN display:none MAAR UIT BEELD (clip): de vakjes verwijzen met
  aria-describedby naar deze regel, en het is de enige plek waar de limiet
  staat. Met display:none hoort iemand met een schermlezer nergens meer dat er
  een maximum is. Nu is hij alleen niet te ZIEN; verschijnen betekent dan het
  weghalen van de klasse, waarna de oude opmaak (13px, opacity .7, 8px eronder)
  onveranderd terug is — nagemeten.
  ZONDER JS blijft de hint gewoon staan: dat is de oude weergave en dus een
  veilige terugval.
  DE HINT BLIJFT DAARNA STAAN als de bezoeker iets uitvinkt (in de opdracht
  expliciet vrijgelaten). Weghalen zou hem laten knipperen bij elke wijziging.
  LET OP: bij een nieuwe render van het formulier (een validatiefout, of de
  volgende stap) draait init() opnieuw en is de hint weer verborgen. Dat is
  bewust — dat is een verse weergave — en hij komt terug zodra er weer een
  derde kaart wordt aangeklikt.
  GEMETEN op de echte pagina (1440 en 390), vijf toestanden: verse pagina
  verborgen, 1 gekozen verborgen, 2 gekozen nog steeds verborgen, derde
  geweigerd -> zichtbaar (350px breed op 390, 2 regels) met nog steeds 2
  aangevinkt, en na het uitvinken blijft hij staan. Op 390 schuiven de kaarten
  52px omlaag als hij verschijnt; geen horizontale paginascroll.
  MEETVALKUIL, opnieuw en nu met een getal erbij: direct na het instellen van
  een mobiele viewport meldde de pagina 141px horizontale scroll. Dat is exact
  531 - 390, oftewel het verschil tussen de nog niet verwerkte en de nieuwe
  breedte: innerWidth gaf 531 terwijl clientWidth al 390 was. Na het afwachten
  gaf beide 390 en was de scroll 0. Controleer bij een gemelde overloop dus
  eerst of innerWidth en clientWidth gelijk zijn, en kijk daarna WELK element
  uitsteekt — hier waren dat alleen de items van de topbar-marquee, die bewust
  buiten hun geknipte container vallen.


  DIRECT DAARNA STUK GEMELD EN HERSTELD (2026-09-28, schermafbeelding Kulwant
  van /en/sample-request/: de tien soktypekaarten stonden als losse smalle
  kolommetjes buiten het formulier, deels onder de zijkolom "Wat krijg je?").
  DIT WAS MIJN EIGEN WIJZIGING VAN HIERBOVEN. Het raster .gfield_checkbox kwam
  op 0 breed uit zodra de hint uit de flow werd gehaald; gemeten: 1084px zonder
  de klasse, 0px ermee. Met een raster van 0 breed valt repeat(5, 1fr) terug op
  de min-content van elke kaart — vandaar die ongelijke kolommen van 87, 60, 67,
  54 en 49 pixels: dat zijn gewoon de langste woorden uit de labels.
  DE OORZAAK ZIT IN DE <fieldset>: het binnenvlak daarvan zakt terug naar de
  breedte van zijn inhoud zodra de enige gewone regel erboven verdwijnt. Niet
  één bepaalde eigenschap is de dader — position:absolute, height en zelfs
  white-space gaven los van elkaar hetzelfde resultaat, wat het als
  fieldset-eigenaardigheid aanwijst en niet als iets in de hint zelf.
  FIX: width:100% op .of-soktypes .gfield_checkbox en (voor dezelfde val in de
  toekomst) op .of-extras .gfield_checkbox. Een blokraster is normaal al zo
  breed als zijn ouder, dus de regel verandert niets aan de goede situatie; hij
  zorgt alleen dat de breedte niet meer afhangt van wat de buren doen.
  WAAROM MIJN EIGEN CONTROLE DIT MISTE, want dat is de echte les: ik heb de
  toestand wel GEMETEN (hint zichtbaar/verborgen, 350px breed, twee kolommen op
  390) maar nooit het RASTER nagemeten en er ook nooit naar gekeken. Twee
  kolommen op mobiel klopte toevallig, en op 1440 in het paneel viel het buiten
  mijn metingen. Meet bij een layoutwijziging dus ook het blok eromheen, en maak
  een screenshot: dat had dit in één oogopslag laten zien.
  GEMETEN NA DE FIX, telkens met een VERSE load: 1840 -> 1084px raster, 5 gelijke
  kolommen van 198; 1440 -> 836/5/159; 1280 -> 706/5/133; 992 -> 855/5/163;
  768 -> 631/4/150; 390 -> 350/2/168. Overal binnen de kaart en 0 horizontale
  paginascroll. Het offerteformulier op 390 ongewijzigd (350/2/168, hint gewoon
  zichtbaar). Screenshot op 1840 gemaakt om het ook echt te zien: 5 kaarten per
  rij, twee rijen, netjes binnen het formulier.
  Het gedrag van R2-5 daarna opnieuw nagelopen: vers verborgen, na twee keuzes
  nog steeds verborgen, derde kaart geweigerd -> zichtbaar, raster blijft 836.


  FOTOSTRIP OP DE PRODUCTPAGINA LAAT NU ZIEN DAT HIJ SCROLT (2026-09-28,
  R2-9: "met meer dan vijf foto's zijn de extra thumbs er wel, maar niets
  vertelt de bezoeker dat de strip scrolt").
  DE OORZAAK WAS EEN TE MOOIE REKENSOM: vijf thumbs plus vier gaps zijn samen
  precies zo hoog als de hoofdfoto (5 x 140 + 4 x 10 = 740). De zesde begon
  dus exact onder de rand — geen streepje, geen halve foto, niets. Door de
  scrollbar-fix van 2026-08-24 stond er wel een dunne corale balk, maar die
  leest als versiering en niet als "er is meer".
  WAT ER NU GEBEURT: vanaf zes foto's passen er 5,5 in dezelfde hoogte. De
  zesde staat half in beeld, en dat afgesneden plaatje is het signaal.
  Gemeten per band (thumbhoogte -> zichtbaar deel van de zesde / de helft):
    1920: 125 -> 63/62   1440 en 1280: 99 -> 50/50   992: 73 -> 36/36
    768: 86 -> 43/43     600: 65 -> 33/33
  EEN REKENSOM IN PLAATS VAN ZES GETALLEN: de hoogte is
  calc((100% - 5 * var(--thumb-gap)) / 5.5) — vijf en een halve thumb plus
  vijf gaps vullen samen de kolom. Daarvoor is de gap per band een variabele
  geworden (--thumb-gap), zodat een band die de gap wijzigt de rekensom
  meeneemt. De tabletbanden doen hetzelfde met grid-auto-rows.
  PIJLTJES ALLEEN OP DESKTOP, zoals gevraagd: een omhoog- en een omlaagknop
  in de bestaande nav-stijl (1,5px rand, wit, radius 7, beige hover met een
  sprongetje van 2px), gedraaid omdat deze strip verticaal loopt. Onder 992px
  staan ze op display:none — daar veegt de bezoeker en is de afgesneden thumb
  genoeg. Een klik schuift precies één thumb op; die stap wordt bij elke klik
  opnieuw gemeten, want thumbhoogte en gap verschillen per band.
  EEN PIJL DIE NIETS MEER KAN, VERDWIJNT (visibility:hidden) in plaats van
  uitgegrijsd te worden. De andere pijl-navs staan op een egale achtergrond,
  daar leest opacity:.4 prima; hier ligt de knop op een FOTO en bleef er een
  spookknop over de eerste thumb staan. Op een screenshot meteen zichtbaar,
  in een meting niet — vandaar dat dit pas bij het kijken opviel.
  GEEN LIMIET op het aantal foto's, conform de opdracht: de template telt
  alleen of het er meer dan vijf zijn en zet dan een klasse. Bij vijf of
  minder verandert er niets — nagemeten op reguliere sokken: 5 thumbs, nog
  steeds 140px, strip scrolt niet, geen pijlen in de markup.
  TELLEN IN DE TEMPLATE EN NIET IN CSS: het aantal foto's is gewoon bekend in
  PHP. Een :has()-selector zou ook kunnen, maar dan hangt het gedrag aan
  browserondersteuning terwijl de klasse altijd klopt.
  VALKUIL DIE TOESLOEG — EXPLICIET GEPLAATSTE RASTER-ITEMS GAAN VOOR: de
  pijlen staan in dezelfde rastercel als de strip (kolom 2, rij 1) en liggen
  er dus overheen, zonder absolute positionering en zonder dat .prod-gallery
  een position nodig heeft. Maar zodra zij die cel expliciet claimden, plaatste
  het raster de STRIP automatisch in een NIEUWE rij van 0px hoog: de strip
  klapte dicht (min-height:100% van 0) en de thumbs werden 4px. Oplossing:
  ook de strip expliciet in kolom 2, rij 1 zetten. Gemeten bewijs vooraf:
  grid-template-rows stond op "740px 0px".
  TESTVALKUIL, en die kost hier twee keer een verkeerde conclusie: in het
  browserpaneel van Claude werkt scrollBy met behavior:'smooth' NIET (de
  scrollpositie blijft 0) en worden er bij een programmatische scroll GEEN
  scroll-events afgeleverd. Met behavior:'auto' schuift hij wel, en met een
  handmatig verstuurd scroll-event klopt de aan/uit-stand van de pijlen exact:
  bovenaan de omhoogpijl weg, na één stap allebei aan, onderaan de
  omlaagpijl weg, nog een klik doet niets, en terug omhoog staat de bovenste
  weer weg. De stap meet 135px = 125 thumb + 10 gap.
  MOBIEL ONGEMOEID: daar is de strip een horizontale rij die tot buiten het
  scherm doorloopt (margin-right -20 met padding-right 20), dus de vierde
  thumb valt al half weg op 390 — precies het signaal dat de opdracht daar
  vraagt. Nagemeten: 90x90 thumbs, scrollbreedte 686 in een venster van 370,
  geen horizontale paginascroll.


  PIJLEN TOT 520px EN DE SCROLLBAR WEG (2026-09-28, vervolgverzoek Kulwant met
  een schermafbeelding op 768px: "add arrow till 520px and remove scrollbar").
  (1) DE PIJLEN STAAN NU IN ELKE BAND WAAR DE STRIP VERTICAAL LOOPT, dus vanaf
  521px. Onder die grens is het een horizontale rij die de bezoeker veegt; daar
  blijft de afgesneden thumb aan de rand het signaal. Grens nagemeten: op 520
  staan de knoppen op display:none en is de rij horizontaal, op 521 staan ze er
  en loopt de strip verticaal.
  DE PLAATSING VERSCHILT PER BAND, want de opbouw verschilt: vanaf 992px is
  .prod-gallery een raster en krijgen de pijlen dezelfde cel als de strip; in
  521-991 staat de strip absoluut rechts (110px breed) en staan de pijlen dus
  ook absoluut, met right:33px = (110 - 44) / 2 zodat ze midden boven de strip
  hangen. De opmaak (maat, rand, hover, verdwijnen als de pijl niets kan) staat
  één keer in een blok vanaf 521px; het 992-blok overschrijft alleen de
  PLAATSING. Zo staat het uiterlijk niet twee keer in het bestand.
  (2) DE SCROLLBAR IS WEG in alle banden. Hij was er sinds 2026-09-24 juist
  bewust in de huisstijl gezet, maar met pijlen erbij is een balk naast de
  thumbs dubbelop. Dat levert meteen breedte op: de thumbs zijn weer 140px in
  plaats van 130 (de dunne balk kostte 10px), en in de tabletband 110 in plaats
  van 100.
  BEIDE MANIEREN ZETTEN: scrollbar-width:none kent Safari niet, die heeft
  ::-webkit-scrollbar{display:none} nodig. Ik had bij het opruimen eerst álle
  webkit-regels van de strip weggehaald, inclusief die ene in de mobiele band
  die de balk daar juist VERBORG — dat zou Safari op mobiel een balk hebben
  gegeven. Nu staan beide regels in elke band die de balk verbergt.
  (3) OPGERUIMD: de klasse heeft-scrollbar en de meting die hem zette zijn weg.
  Die bestonden alleen om 2px lucht naast de scrollbar te maken; zonder balk is
  er niets om ruimte voor te houden. 0 verwijzingen over in het thema.
  BUGJE DAT DAARBIJ BOVENKWAM EN IS OPGELOST: de pijlen stonden op 768px allebei
  uit. De stand werd één keer berekend op het moment dat het script draaide, en
  dan staan de hoogtes er vaak nog niet (de foto's moeten nog laden), dus leek
  de strip niet te scrollen. Er hing wel een load- en resize-luisteraar aan,
  maar dat is te laat en te grof. Nu kijkt een ResizeObserver naar de strip
  zelf: die corrigeert zodra de hoogte klopt, en ook bij een bandwissel of een
  gedraaide telefoon. Met een terugval op load/resize voor browsers zonder
  ResizeObserver.
  MEETVALKUIL, NIEUW EN GOED OM TE ONTHOUDEN: het browserpaneel van Claude
  rapporteert `visibility` niet goed. Een uitgeschakelde pijl bleef daar
  "visible" melden, ook nadat ik de eigenschap er met een INLINE stijl op zette
  — wat in een echte browser onmogelijk is. Precies daardoor leek de
  verdwijn-regel kapot. In een headless screenshot op 768 en 600 is duidelijk te
  zien dat de bovenste pijl gewoon weg is. Bij twijfel over visibility dus niet
  meten in het paneel maar kijken naar een echte render. (Eerder stonden al op
  dit lijstje: CSS-transities, smooth scrollen, scroll-events en een viewport
  die nog niet is verwerkt.)
  GEMETEN na de wijziging: 1920 -> thumbs 140 breed, zesde 63 van 125 zichtbaar;
  768 -> thumbs 110 breed, zesde 43 van 86; 600 -> idem naar verhouding; 521 ->
  pijlen aanwezig, bovenste uit omdat de strip bovenaan staat; 520 en 390 ->
  geen pijlen, horizontale rij, vierde thumb valt half weg. Overal geen
  scrollbar en geen horizontale paginascroll.


  DOWNLOADS: KOPPEN, LIGGENDE BEELDEN EN BESTANDEN PER TAAL (2026-09-28,
  R2-11 via Rick).
  (1) KOPPEN BOVEN DE GROEPEN. De pagina gebruikte AL TWEE losse
  Download-kaarten-secties (3 downloads, 5 templates); er ontbrak alleen een
  titel. Daarom een kop per SECTIE en niet per kaart: dat sluit aan op hoe de
  pagina al in elkaar zit en is één veld in plaats van een veld op elke kaart.
  PAD VOOR RICK: Pagina Downloads > Secties > Download-kaarten > "Kop boven
  deze groep". Meer groepen = nog een blok Download-kaarten met een eigen kop.
  Leeg laten kan gewoon: dan rendert het blok precies als voorheen.
  Ik heb "Downloads" en "Templates" alvast ingevuld, zodat het meteen klopt;
  hernoemen mag natuurlijk.
  (2) LIGGEND BEELDVLAK, NIETS AFGESNEDEN. Het vak was 195 x 200 (bijna
  vierkant) met object-fit:cover, en de brochuremockups zijn 1672 x 941 — die
  werden dus tot een strookje bijgesneden. Nu 16:9 met object-fit:contain.
  GEMETEN AAN DE ECHTE BESTANDEN voordat ik een verhouding koos: beide
  brochures zijn 16:9 (1,78) en de vijf templatebeelden 500 x 417 (1,20).
  16:9 past de brochures dus exact; de templates krijgen beige randen links en
  rechts in plaats van dat er iets wegvalt. Dat is de afweging die in de
  opdracht stond: dezelfde verhouding op elke kaart en niets bijsnijden.
  Wil Lennart minder beige bij de templates, dan is 3:2 het compromis (dan
  krijgen de brochures juist smalle randen boven en onder) — één regel.
  DE BREEDTE SCHAALT MEE, met een bovengrens: flex:0 0 min(45%, 320px). Een
  vaste 288px liet op 992px maar 118px over voor de titel (de kaart is daar
  455 breed) en dan wikkelde "Labeltemplate - horizontaal" over drie regels.
  Gemeten na de fix: 1920 -> 320x180, 992 -> 192x108 met 143-214px tekst,
  768 -> 297x167 (gestapeld), 390 -> 154x87. Overal 16:9 en 0 h-scroll.
  (3) BESTAND PER TAAL. TranslatePress vertaalt tekst maar verwisselt geen
  PDF, dus een Engelse bezoeker kreeg de Nederlandse brochure. Elke kaart heeft
  nu Bestand (NL) / (EN) / (DE) / (FR) — alle vier de talen van de site. Leeg
  = de Nederlandse. (FR kwam er op 2026-09-28 bij op verzoek van Kulwant;
  daarvoor viel Frans op Nederlands terug.)
  PAD VOOR RICK: dezelfde kaart in Pagina Downloads > Secties >
  Download-kaarten > Kaarten > per kaart de velden Bestand (EN) en (DE).
  De keuze loopt via sokkies_download_bestand( $kaart, $taal ), met $taal als
  OPTIONEEL argument. Dat is met opzet: een mail wordt later verstuurd dan het
  verzoek waarin hij is aangevraagd, dus die moet de taal kunnen meegeven in
  plaats van te vertrouwen op de taal van het moment. De taal zelf komt uit
  $GLOBALS['TRP_LANGUAGE'] met get_locale() als terugval.
  GETEST met drie verschillende PDF's op één kaart: /nl/ gaf de NL, /en/ de
  EN, /de/ de DE en /fr/ weer de NL. Daarna de testbestanden weer losgekoppeld
  (gecontroleerd: beide velden leeg, NL-bestand nog intact).
  OOK DE AFBEELDING PER TAAL (2026-09-29, verzoek Kulwant "just like pdf there
  should be different fields for image also"): op de cover van een brochure
  staat tekst, dus bij een Engelse PDF hoort een Engelse cover. De kaart heeft
  nu Afbeelding (NL) / (EN) / (DE) / (FR) boven de bestandsvelden, met exact
  dezelfde regel: leeg = de Nederlandse. Veldnamen foto_en/_de/_fr naast de
  bestaande 'foto', dus bestaande afbeeldingen blijven staan.
  BEELD EN BESTAND STAAN LOS. Wie wel een Duitse PDF uploadt maar geen Duitse
  cover, krijgt de Nederlandse cover bij de Duitse PDF. Bewust: een lege kaart
  is erger, en zolang de cover taalneutraal is scheelt het de redacteur werk.
  EEN GEDEELDE TERUGVAL: beide lopen nu via sokkies_taalbijlage( $kaart,
  $basis, $taal ), waar $basis 'bestand' of 'foto' is. sokkies_download_bestand
  en sokkies_download_foto zijn nog maar wikkels daaromheen, zodat het beeld
  nooit anders kan gaan terugvallen dan de PDF eronder.
  DE KETEN IS ENGELS-EERST (2026-09-29, besluit klant na advies): gevraagde
  taal -> ENGELS -> Nederlands, voor de PDF's en de covers, op ALLE
  download-kaarten en niet alleen de brochures. Redenering: de terugval raakt
  per definitie alleen bezoekers die geen Nederlands lezen - een Nederlandse
  bezoeker krijgt gewoon het Nederlandse veld - en voor die groep is Engels
  begrijpelijker dan Nederlands. Nederlands blijft de laatste stap, want een
  Nederlandse PDF is nog altijd beter dan een dode knop; een kaart met alleen
  een Nederlands bestand eindigt dus gewoon in het Nederlands.
  DE VOLGORDE VOOR NEDERLANDS IS EEN VALKUIL, en hij sloeg hier ook toe: voor
  een Nederlandse bezoeker IS het kale veld de gevraagde taal, dus dat moet
  vooraan. De eerste versie zette Engels altijd vóór het kale veld, waardoor
  juist de Nederlandse site de Engelse PDF zou tonen zodra die bestaat - het
  enige wat niet mocht veranderen. Gevonden met een waarheidstabel over zes
  vulcombinaties x vier talen; zonder die tabel was het pas op live opgevallen,
  want met de huidige inhoud (alleen NL gevuld) geeft de foute volgorde exact
  hetzelfde resultaat. Nu: extra taal -> [taal, en, kaal], nl/onbekend ->
  [kaal, en].
  DE HELPTEKSTEN ZEGGEN WAT DE CODE DOET (verzoek klant): DE/FR-velden "Leeg =
  Engels, anders Nederlands", het EN-veld "Engelse versie, en de terugval voor
  alle andere talen. Leeg = Nederlands" (dáár is Engels-eerst zinloos) en de
  NL-velden "Laatste terugval: alleen als er voor de taal én in het Engels
  niets staat".
  LET OP BIJ HET UITROLLEN: de keten kan geen bestand verzinnen. Zolang er
  alleen Nederlandse PDF's staan, ziet een Duitse bezoeker nog steeds de
  Nederlandse - dat is de bedoeling en geen mislukte deploy. De winst komt pas
  als de Engelse versies geüpload zijn.
  GETEST met een waarheidstabel (alles gevuld / alleen NL / NL+EN / NL+DE /
  alleen EN / leeg, elk in nl-en-de-fr): 24 uitkomsten, allemaal zoals bedoeld,
  en het beeld gedraagt zich identiek aan het bestand. Daarna op de echte
  pagina met een Engels testbestand + testcover op de tweede kaart: /nl/ hield
  de Nederlandse PDF en cover, /en/ /de/ /fr/ pakten alle drie de Engelse.
  Eerder al getest door een afbeelding als Afbeelding (DE) te koppelen:
  /de/ toonde die, de rest de Nederlandse.
  Daarna de testmeta weer verwijderd (nagemeten: 8 kaarten, 7 met foto, 1
  placeholder — precies als ervoor, 0 PHP-fouten).
  VIER OP EEN RIJ IN HET BEHEER (2026-09-29, verzoek Kulwant "show them in
  single row"): de acht taalvelden staan op wrapper-width 25, dus de kaart
  leest als twee rijen — covers boven, PDF's eronder, elke taal onder zijn
  eigen cover. Titel, Tekst en Of een link blijven vol breed en breken de
  rijen netjes af. DE INSTRUCTIETEKSTEN ZIJN DAARVOOR INGEKORT: in een kolom
  van een kwart scherm werd de oude uitleg bij Afbeelding (NL) een blok van
  zes regels en dat maakt de hele rij even hoog. Zelfde informatie, minder
  regels. Gecontroleerd door de veldwikkels serverzijdig te renderen
  (acf_render_field_wrap): 8x data-width="25" en width:25%, de overige drie
  velden zonder breedte; front-end onveranderd, want wrapper-width geldt
  alleen in het bewerkscherm.
  VALKUIL BIJ HET METEN, opnieuw: de metasleutels beginnen met 'secties_',
  maar de tooloutput vertaalde dat naar 'sections_' en 'kaarten' naar 'maps'.
  Een script dat die vertaalde sleutel gebruikt schrijft stil naar een
  onbestaand veld. Lees zulke sleutels met bin2hex.
  (4) RUIMTE TUSSEN DE GROEPEN KLEINER (verzoek Kulwant met een rood kader om
  het gat). Twee groepen zijn twee secties, en die zetten samen 110 + 80 =
  190px tussen de laatste kaart en de volgende kop — dat leest als een gat in
  de pagina. Nu 70px op desktop en 40px op mobiel, via
  .dl-cards:has(+ .dl-cards) plus padding-top:0 op de volgende sectie. Ruim
  meer dan de 30px tussen de kaartenrijen onderling, dus de groepen blijven
  herkenbaar. Browsers zonder :has() houden de oude 110px — geen breuk.
  MEETVALKUIL: de kaarten hebben data-aos, en zolang ze niet in beeld zijn
  gescrold staat er nog een transform op. getBoundingClientRect() gaf daardoor
  een NEGATIEF gat (-30 en -60). Zet AOS eerst uit of meet de padding zelf.

  NIET GEDAAN, EN DAT IS EEN ECHTE BLOKKADE: "de mail stuurt het bestand van
  de taal waarop de bezoeker zat". Die mail bestaat in deze build niet. Het
  blok "Mis niets" op /downloads/ is nog de statische htmlv-stub
  (#dlMisNietsForm) zonder enige verzending, en er zijn maar drie Gravity
  Forms: Offerte, Sample en Contact. Er is dus geen formulier en geen
  notificatie om aan te passen. Zodra dat formulier er is, is het aanhaken één
  regel: sokkies_download_bestand( $kaart, $taal_van_de_inzending ).
  Wat daarvoor nodig is: waar moet dat formulier komen (nieuw Gravity Form op
  onze build, of bestaat het al op de huidige site?) en welke bestanden horen
  er standaard in de mail.

  ADRESBLOK TERUG OP HET SAMPLEFORMULIER, NU ALTIJD ZICHTBAAR (2026-09-30,
  ticket via Rick: "een sample wordt verstuurd, dus het sampleformulier heeft
  het adres nodig" -- het blok dat in R2-1 van het OFFERTEformulier is gehaald
  hoort hier juist wel).
  DE VELDEN STONDEN ER AL, alleen onbereikbaar. Postcode, huisnummer,
  toevoeging, land, het vak "Gevonden adres" met "Klopt niet? Handmatig
  invullen" en de verborgen straat/plaats/provincie zitten allemaal in
  formulier "Sample — website". Ze hingen aan dezelfde voorwaardelijke logica
  als het proefontwerpblok: het verborgen radioveld stuurde TWAALF velden
  tegelijk aan, dus zonder klik op "Ik wil toch een ontwerp" was er geen adres.
  Vandaar dat het ticket zegt "no address fields" terwijl ze in de bouwer
  gewoon bestaan.
  FIX: sokkies_sample_adres_altijd() maakt de voorwaardelijke logica van de
  ADRESvelden leeg, zodat GF ze als gewone velden behandelt. Het
  PROEFONTWERPblok (kop, Aantal paar, Opmerkingen, Upload) houdt zijn regels en
  blijft achter de knop zitten. Drie haken, om dezelfde reden als bij het
  offerteformulier: zonder gform_pre_validation beschouwt de SERVER de velden
  nog steeds als verborgen en slaat hij de controle over, waardoor een lege
  postcode er ongemerkt doorheen glipt; gform_pre_submission_filter zorgt dat
  de ingevulde waarden ook echt in de inzending belanden.
  IN CODE EN NIET IN DE FORMULIERBOUWER: die regels staan in de DATABASE en
  die deployt niet mee -- weghalen daar had op dev en live opnieuw gemoeten.
  DE VELDSET WORDT HERGEBRUIKT: sokkies_offerte_adresveld() herkende de hele
  set al (voor het WEGHALEN op de offerte). Dezelfde functie bepaalt hier wat
  ZICHTBAAR moet blijven, dus de twee formulieren kunnen niet uit elkaar gaan
  lopen. De offerte is nagemeten na de wijziging: daar staat nog steeds 0x
  postcode/huisnummer/land/paneel/straat/rij-break.
  DE KOP GAAT OP POSITIE, NIET OP TEKST: "Waar sturen we het heen?" is een
  html-veld met class of-kop -- net als "Jouw gegevens" en "Liever toch een
  proefontwerp?". Drie keer dezelfde class, dus die kop is alleen te vinden als
  "het of-kop-veld dat direct vóór het eerste adresveld staat". Op de zichtbare
  tekst matchen kan niet: dat is redactionele inhoud.
  VERPLICHT STOND AL GOED in Gravity Forms en is niet aangeraakt: postcode,
  huisnummer en land verplicht, toevoeging optioneel -- exact wat het ticket
  vraagt. Nagemeten met een lege inzending: 7 meldingen (soktypes, bedrijf,
  contact, e-mail, postcode, huisnummer, land), geen melding op toevoeging en
  geen op "Aantal paar" -- het proefblok blijft dus netjes buiten de controle.
  POSITIE 1:1 UIT HET TICKET, en dat WIJKT BEWUST AF VAN HTMLV: daar staat het
  adres BOVEN de contactgegevens (sample-request.html r362). Het ticket zet het
  eronder. Gemeten op 1440: Jouw gegevens 1016, bedrijf/contact 1066,
  e-mail/telefoon 1167, "Waar sturen we het heen?" 1268, dan postcode 155px /
  huisnummer 155 / toevoeging 155 / land 311 op EEN rij (y 1318), het adresvak
  vol breed op 1419, en daaronder de regel "Je sample is gratis..." met de twee
  knoppen. Klikt de bezoeker alsnog op de knop, dan schuift het proefblok
  ertussen (telefoon 1167 -> aantal 1363 -> postcode 1720 -> voet 1940).
  HET ADRESVAK TOONT TOT DE EERSTE OPZOEKING "Voorbeeldstraat 12, 1234 AB
  Plaatsnaam". Dat is geen restje: het staat zo in htmlv (r383) en is eerder op
  uitdrukkelijk verzoek ook op het offerteformulier zo gezet.
  GETEST met uitgaande mail geblokkeerd (tijdelijke mu-plugin):
    - NL-opzoeking: 2012ES/30 vult Julianastraat, Haarlem, Noord-Holland en
      zet het land op Nederland; straat/plaats blijven achter "Handmatig
      invullen".
    - BUITENLAND HANDMATIG, ZONDER FOUTEN (de regel uit punt 30 van ronde 1):
      land Duitsland + 65183/2 opent de velden zelf, Hauptstr./Wiesbaden met de
      hand erin, verzenden lukt -> door naar /bedankt-sample/ en in de
      inzending staan postcode 65183, huisnummer 2, Hauptstr., Wiesbaden en
      Germany. De keuze staat daarbij op "Nee, alleen een sample", dus het
      adres wordt nu ook vastgelegd bij een gewone sample-aanvraag -- precies
      waar het ticket om vraagt.
    - 390: alles gestapeld op 350px tussen telefoon en de voetregel, 0
      horizontale scroll. Routes nl/en 200, fr en de via hun eigen 301, offerte
      en contact 200, lege debug.log.
  Testinzending en mu-plugin daarna verwijderd (0 inzendingen over).
  MEETVALKUIL, nieuw: element.blur() vuurt in het browserpaneel GEEN
  blur-event, want het document heeft geen focus. De adresopzoeking hangt aan
  blur, dus die leek kapot terwijl er niets mis was. Dispatch het event zelf
  (new FocusEvent('blur')) -- de luisteraar staat op capture, dus dat werkt.
  TWEEDE VALKUIL: het formulier zet zijn velden in sessionStorage terug bij het
  laden. Vul je met een script in vlak na het laden, dan overschrijft dat
  terugzetten je invoer een tel later. Wis sokkies-formulier-* en wacht even
  voordat je begint.
  GAT BOVEN "AANTAL PAAR" WEG (2026-09-30, melding Kulwant met een rood kader
  om de lege plek). In het proefontwerpblok staan Aantal paar en Opmerkingen
  naast elkaar, maar ze begonnen niet op dezelfde hoogte: boven het label
  "Aantal paar" viel 25px leeg terwijl "Opmerkingen" er al stond.
  OORZAAK: twee losse regels in style.css (r3518, toegevoegd op 2026-09-02 in
  "losse opmaakwerk") geven .of-aantal margin-top 45px en .of-wensen 20px, en
  de rij lijnt boven uit (align-items:flex-start). Het verschil van 25px IS
  het gat. In de tabletband 768-1279 staat .of-aantal op 40px, dus daar was
  het 20px — hetzelfde euvel, kleiner.
  In htmlv bestaat dit niet: daar is .sample-proof-grid een grid van 200px +
  1fr met align-items:start, dus de labels staan per definitie gelijk.
  FIX: .sample-card .gform_fields > .of-aantal/.of-wensen krijgen margin-top 0.
  De ruimte onder de kop komt dan uit de 22px die elke kop op deze kaart al
  meebrengt, net als bij "Jouw gegevens" en "Waar sturen we het heen?".
  TWEE CLASSES DIEP, en dat is met opzet: de bandregels in responsive.css
  staan op de kale .of-aantal en zijn dus minder specifiek. Eén regel dekt
  daarmee alle breedtes; een kopie per band is niet nodig.
  HET OFFERTEFORMULIER HOUDT ZIJN MARGE. Daar staat Aantal paar alleen op een
  regel en dient die 45px als lucht onder de soktypekaarten — nagemeten voor
  en na: soktypes 762, aantal 1286, upload 1412, onveranderd.
  GEMETEN op de sample: 1440 en 1000 -> beide velden op dezelfde y (1318 resp.
  1276), 22px onder de kop, 0 horizontale scroll; 390 -> gestapeld, ongewijzigd.
  Ook echt bekeken op een screenshot, niet alleen gemeten.
  NOG NIET AANGERAAKT, wel gezien: onder het invoerveld staan TWEE regels die
  hetzelfde zeggen — "Vul een aantal in van minimaal 50." (die zet Gravity
  Forms er zelf bij op een getalveld met een minimum) en "Minimaal 50 paar."
  (de veldbeschrijving uit het formulier). Eén van de twee kan weg; de
  beschrijving is een databaseveld, de automatische regel is met een filter te
  onderdrukken. Voorleggen welke.
  ADRES BOVEN HET PROEFONTWERPBLOK (2026-09-30, vervolgmelding Kulwant met een
  pijl van het adresblok omhoog naar de contactrij). Met het proefblok DICHT
  sloot het adres netjes op Telefoon aan — zo is het ook gemeten en gemeld —
  maar zodra de bezoeker "Ik wil toch een ontwerp" aanklikte schoof het onder
  Aantal paar, Opmerkingen en het uploadvlak door. In de formulierbouwer staat
  het adres nu eenmaal ACHTER het proefblok.
  OPGELOST IN DEZELFDE FUNCTIE: sokkies_sample_adres_altijd() verplaatst het
  blok (kop + alle adresvelden) nu ook naar vóór de proefkop. Weer in code, om
  dezelfde reden als de voorwaardelijke logica: de veldvolgorde is database.
  DE VELDEN VERHUIZEN ALS GROEP op verzamelde indexen, niet als aaneengesloten
  stuk. Nu is het toevallig wel aaneengesloten (12, 13-17, 18-20, 41, 21), maar
  komt er ooit een veld tussen, dan blijft dat anders achter.
  HET PROEFBLOK BEGINT bij de kop boven "Aantal paar", weer op positie bepaald
  omdat alle drie de koppen of-kop heten.
  WAAROM DE CSS NIET MEE HOEFDE, en dat is het aardige: de rij Postcode /
  Huisnummer / Toevoeging / Land komt van ".of-toevoeging ~ .gfield{order:2}",
  een selector die naar de PLEK IN DE DOM kijkt. Door de verhuizing valt het
  proefblok daar nu ook onder en belandt het vanzelf achter het adres. Die
  regel en deze functie hebben elkaar dus nodig — wie een van de twee aanraakt,
  moet de ander nalopen.
  GEMETEN op 1440, beide standen: dicht = kop 1268 / adresrij 1318 (155/155/155/
  311 op een regel) / adresvak 1419; open = daarna pas "Liever toch een
  proefontwerp?" 1506, Aantal paar en Opmerkingen samen op 1556, uploadvlak
  1738. Ook op 1000 en 390 in de goede volgorde, overal 0 horizontale scroll.
  Verzending opnieuw getest met de mail geblokkeerd: 2012ES/30 vult
  Julianastraat/Haarlem/Noord-Holland, de inzending bevat alle adreswaarden
  inclusief land, en de keuze staat op "Nee, alleen een sample". Testinzending
  en mu-plugin daarna verwijderd, lege debug.log.


  SAMPLEFORMULIER: KEUZEKNOP WEG, FORMULIER ALTIJD VOLLEDIG -- TERUGGEDRAAID
  OP 2026-09-30 (verzoek Kulwant met een schermafbeelding waarop "Ik wil toch
  een ontwerp" rood omkaderd staat: "revert this point"). Commit 7a0a5f2 is
  met git revert ongedaan gemaakt, dus de knop is terug en het proefblok
  (aantal, opmerkingen en upload) staat weer dicht tot de bezoeker erop klikt.
  LET OP, DIRECT DAARNA AANGEPAST: het ADRESblok hing aan diezelfde knop en
  staat sinds de notitie hierboven altijd in beeld -- een sample moet immers
  ergens heen. De route "alleen een sample, zonder adres" bestaat dus NIET
  weer; alleen het proefontwerpblok zit nog achter de knop, en de oude
  beperking dat aantal en opmerkingen een verversing niet overleven geldt
  alleen voor die drie velden (GF schakelt de velden van een verborgen blok
  uit).
  De beschrijving hieronder blijft staan omdat de VALKUIL nog geldt: wie de
  knop ooit opnieuw weghaalt, moet het verborgen radioveld zelf vullen --
  anders blijft de halve pagina verborgen.

  WAT ER TOEN IS GEBOUWD (2026-09-28,
  verzoek Kulwant met een rood kader om "Ik wil toch een ontwerp").
  De knop vinkte alleen een verborgen radioveld aan; daarop hing de
  voorwaardelijke logica van TWAALF velden (aantal, opmerkingen, upload en het
  hele adresblok). Alleen de knop weghalen was dus niet genoeg: dan raakte dat
  veld nooit meer gevuld en bleef de halve pagina verborgen.
  IN CODE OPGELOST, NIET IN GRAVITY FORMS: het radioveld en die twaalf regels
  staan in de DATABASE en deployen niet mee. De keuze wordt nu standaard
  aangevinkt via gform_pre_render / _pre_validation / _pre_submission_filter,
  zodat de regels blijven staan en gewoon altijd op waar uitkomen. Zo weet ook
  de SERVER dat aantal, postcode en huisnummer verplicht zijn — gemeten: een
  lege inzending geeft vier meldingen (aantal, postcode, huisnummer, land).
  DE REGELS NIET WEGGOOIEN was een bewuste keuze: dan zou de keuze leeg in de
  inzending en in de mail belanden en is in het beheerscherm niet meer te zien
  wat er is aangevraagd. Nu staat "Ik wil toch een proefontwerp" er gewoon in.
  DE WAARDE WORDT OPGEHAALD, NIET OVERGETYPT: de code leest uit de
  voorwaardelijke regels zelf welke waarde erbij hoort en vinkt die keuze aan.
  Dat bleek nodig ook: in een eerdere meting las ik de waarde als "Ik wil toch
  en proefontwerp" (met een typefout), terwijl er in het formulier gewoon "een"
  staat — dat was de vertaallaag van de tooloutput die de hex verminkte. Met
  een hardgecodeerde string was dit stil kapot gegaan.
  OPGERUIMD: de klik-handler van de knop en pasProefknopToe() in offerte.js
  zijn weg (0 verwijzingen over). De uitzondering die de proefkeuze NIET
  terugzet bij een verversing blijft juist staan, maar om een andere reden dan
  voorheen: zou het terugzetten alle radiovakjes leegmaken, dan viel de nu
  vastgezette keuze weg en klapte het halve formulier alsnog dicht. Het
  commentaar daar legt dat nu zo uit.
  BIJVANGST: de oude beperking "aantal, opmerkingen en adres overleven geen
  verversing" (die kwam doordat GF de velden van een verborgen blok uitschakelt)
  is hiermee verdwenen — die velden staan nu altijd aan en worden dus bewaard.
  GEVOLG DAT KULWANT MOET WETEN: de route "alleen een sample, zonder adres"
  bestaat niet meer. Elke aanvraag vraagt nu om aantal, postcode, huisnummer en
  land. Dat is precies wat er gevraagd is, maar het is wel het omgekeerde van
  de eerdere opzet (waarin een gratis sample bewust zonder adres kon).
  NOG VOOR TE LEGGEN: de kop boven dat blok heet nog "Liever toch een
  proefontwerp?" en dat leest raar nu er niets meer te kiezen valt. Die tekst
  is een veld in Gravity Forms (database); zeg maar wat er moet staan, dan zet
  ik hem in code om zodat hij meedeployt.
  GETEST end-to-end met uitgaande mail geblokkeerd (tijdelijke mu-plugin):
  formulier toont alle velden bij het laden, knop 0x aanwezig, radio aangevinkt
  met de juiste waarde; lege inzending -> vier meldingen; volledige inzending ->
  door naar /bedankt-sample/ met alle waarden in de inzending, inclusief de
  proefkeuze. Testinzending en mu-plugin daarna verwijderd (0 inzendingen over).

  CASES OP /reviews-en-cases/{slug}/ (2026-09-30, verzoek Kulwant met een
  schermafbeelding waarin 'cases' in de adresbalk omcirkeld staat). De
  rewrite-slug van de CPT sokkies_case stond op 'cases', dus een case leefde op
  /cases/sanquin/ terwijl het overzicht op /reviews-en-cases/ staat. Nu delen ze
  dezelfde prefix.
  DAT MAG, en dat is hier de kern: bij een EXACTE match wint de pagina, dus
  /reviews-en-cases/ blijft het overzicht en /reviews-en-cases/{case}/ is de
  detailpagina. Precies dezelfde constructie als de soktypes op /collectie/,
  die daar al sinds 2026-08-18 zo draait. Nagemeten na de wijziging: het
  overzicht rendert nog steeds zijn eigen sectie (caseGrid, 16 kaarten, 11
  chips) en de detailpagina rendert de case (h1 "Sanquin Bloedbanken").
  WAT HET WEL KOST: een KINDpagina onder /reviews-en-cases/ kan niet meer. De
  CPT-regel matcht dan eerst, vindt geen case met die naam en geeft 404 - exact
  wat er op dev gebeurde toen Kaartjes en Geschenkdoosjes onder Collectie
  hingen. Vooraf gecontroleerd: pagina #157 had 0 kindpagina's, dus er brak
  niets. Wie er later toch een wil, kiest een andere ouder.
  OUDE URL'S KRIJGEN EEN 301 (feedbackpunt R3, zelfde dag): /cases/ en
  /cases/{slug}/ gaan via sokkies_cases_oude_url() op template_redirect naar de
  nieuwe basis. wp_old_slug_redirect vangt dit namelijk NIET op - die kent
  alleen een gewijzigde POSTslug, niet een gewijzigde rewrite-BASE, dus zonder
  deze functie geeft elke gedeelde of geindexeerde oude link een 404.
  DE VERVANGING GAAT OP SEGMENTNIVEAU en niet met str_replace: alleen een
  paddeel dat exact 'cases' is wordt vervangen. Zo blijft /reviews-en-cases/
  zelf met rust (daar zit 'cases' in een langer woord) en kan er geen lus
  ontstaan. Hij draait alleen op een 404, dus een echte toekomstige pagina op
  /cases/ zou gewoon voorgaan.
  TRANSLATEPRESS VERTAALT DE SLUG WEL - EN DAT HAD IK EERST FOUT. Ik
  concludeerde "geen slugvertaling" omdat /en/reviews-en-cases/sanquin/ 200 gaf,
  maar dat was de EINDcode van `curl -L`: de 301 ertussen bleef onzichtbaar.
  Met hex nagemeten (de tooloutput vertaalt deze strings zelf, dus platte
  uitvoer misleidt hier dubbel) is de basis per taal:
      nl  reviews-en-cases            de  rezensionen-und-fallbeispiele
      en  reviews-and-cases           fr  avis-et-temoignages
  Die lijst staat BEWUST NIET in de code: TP houdt hem bij en een kopie zou
  stil verouderen zodra iemand een vertaling bijwerkt. Gevolg is wel een
  langere ketting - nl 1 hop, en 2, de/fr 3 - en alle vier eindigen op 200.
  Ook de oude VERTAALDE bases lossen nog op (/de/falle/lotus/ en
  /fr/cas/jysk/ komen goed uit), maar dat doet TP zelf; reken er niet op zodra
  iemand de slugvertalingen opnieuw opslaat.
  has_archive stond al op false, dus daar hoefde niets aan te gebeuren.
  DE SLUG sanquin-23 IS EEN DEV-DATABASEKWESTIE, niet op te lossen in code.
  Lokaal heet de case gewoon 'sanquin' (ID 1031) en zijn alle 16 slugs schoon;
  op dev staat sanquin-23 (nagemeten: /nl/cases/sanquin-23/ gaf daar 200 en de
  kaartlinks op het dev-overzicht wijzen ernaar). Het achtervoegsel betekent dat
  de slug bij het aanmaken al bezet was. Oplossen: op dev de slug terugzetten
  naar 'sanquin' - WordPress zet dan zelf een 301 vanaf sanquin-23 - of de
  lokale database pushen, want die heeft de schone slug al.
  DE PRULLENBAK BLOKKEERT NIETS: de 20 weggegooide cases hebben allemaal het
  achtervoegsel __trashed, dus ze houden geen slug bezet (gecontroleerd op
  sanquin). Definitief legen blijft een inhoudelijke keuze voor de klant.
  NIEUW EN BELANGRIJKER DAN DE SLUG ZELF - EEN EENMALIGE FLUSH PER OMGEVING:
  WordPress bewaart de rewrite-regels in de OPTIE rewrite_rules, en de database
  deployt niet mee. Zonder ingreep draait dev/live na deze push dus nog op de
  oude regels en geeft elke case daar 404 tot iemand Instellingen > Permalinks
  opent - en dat is aan de code niet te zien. functions.php heeft daarom
  sokkies_rewrite_versie() met de constante SOKKIES_REWRITE_VERSIE: wijkt de
  opgeslagen waarde af, dan volgt één flush en wordt de nieuwe waarde bewaard.
  BIJ EEN VOLGENDE SLUGWIJZIGING DIE CONSTANTE OPHOGEN, anders blijft de flush
  uit. Bewust niet bij elke pageload: flush_rewrite_rules() herschrijft de hele
  optie en is traag.
  GEVERIFIEERD lokaal: /nl/reviews-en-cases/ 200, /nl/reviews-en-cases/sanquin/
  en /veloretti/ 200, /en/... en /de/... 200, oude /nl/cases/sanquin/ 404, de
  kaartlinks in het overzicht wijzen naar de nieuwe URL en er zijn 0 PHP-fouten.
  Geen mobiele controle gedaan en die is hier ook niet zinnig: dit raakt
  uitsluitend de routering, er verandert geen markup of CSS.

  STAP 4 IN HET GENUMMERDE BLOK LIJNDE NIET UIT (2026-09-30, melding Rick via
  Lennart over /nl/collectie/, zonder screenshot en zonder schermbreedte).
  GEREPRODUCEERD EN DE BREEDTES ERBIJ, want dat was de eerste vraag: fout op
  1440 en 1550 (chevron en titel van stap 4 stonden 27px naar rechts) en op
  600 (14px). Toevallig GOED op 1920, 1680, 1280, 992, 768 en 390 - dus wie
  op die breedtes kijkt ziet niets.
  OORZAAK: elke li is flex met justify-content:space-between en een tekstblok
  (.process-inner) op flex:0 1 auto. Dat blok is dus zo breed als zijn EIGEN
  inhoud en wordt naar rechts geduwd. Stap 4 heeft een kortere alinea (1 regel
  i.p.v. 2) en is daardoor 511px breed waar 1 t/m 3 op 538px uitkomen; het
  verschil van 27px is precies de misuitlijning. Het is dus geen bandkwestie
  maar een BREEDTEVENSTER: zodra de rij breder is dan 511 en smaller dan 538
  valt stap 4 uit de pas. Daarom zit de fix in de BASIS en niet in één band -
  met andere copy of een andere taal schuift dat venster gewoon mee.
  FIX: .process-split .process-inner{width:min(538px,100%)} in style.css. Bij
  genoeg ruimte is het blok 538px (exact wat stap 1 t/m 3 nu al meten op 1440
  t/m 1920), bij minder ruimte krimpt het mee zoals voorheen. Vanaf nu is die
  538 een ONTWERPbreedte en geen gevolg meer van hoe lang de tekst toevallig is.
  HETZELFDE PATROON ALS DE TWEE ANDERE VARIANTEN: .conf-works en
  .process-landing kregen eerder al een vaste breedte tegen exact deze klacht
  ("stap 03 stond ver naar links"); alleen de standaardvariant had hem nooit
  gekregen. Die twee blijven ongemoeid: hun eigen width-regels staan later in
  style.css (4863 en 11344) en in vier banden van responsive.css, dus ze
  winnen op volgorde resp. specificiteit. De ≤520-regel op .process-inner zet
  alleen padding en gap en botst niet.
  DE BUG ZIT OOK IN HTMLV (gemeten: stap 4 daar 12px naar rechts), dus het is
  geen CMS-gevolg maar een fout in de statische build. htmlv blijft zoals
  afgesproken onaangeroerd; alleen het thema is aangepast.
  GEVERIFIEERD op acht breedtes (1920/1680/1550/1440/1280/992/768/600/390) op
  /collectie/ EN /toepassingen/, die hetzelfde blok heeft en dezelfde fout had:
  alle vier de stappen nu gelijk, en op elke breedte die al goed stond zijn de
  waarden van stap 1 t/m 3 ONVERANDERD (1920 innerL 188, 1680 114, 1440 en
  1550 72, 1280/992/768/600 35, 390 56). Op 390 geen horizontale scroll.
  NIET VISUEEL GECONTROLEERD: de configurator. Pagina #14 staat op CONCEPT en
  geeft dus een 404 op de voorkant - losstaand van deze wijziging, maar wel
  iets om na te vragen. De cascade is daar eenduidig, zie hierboven.
  TESTVALKUIL: TranslatePress stuurt de browser op browsertaal naar /en/, dus
  het meten gebeurde eerst ongemerkt op de Engelse pagina. De cookie zelf
  zetten hielp niet (er stonden er twee, en die van TP won); wat wel werkt is
  de NL-link in de taalwisselaar aanklikken.

  LEEG VELD = NIETS OP DE OPTIEPAGINA'S (2026-09-30, feedback Rick: "een leeg
  veld toont op de voorkant nog steeds iets - kop en intro op
  /opties/geschenkdoosjes/, bodytekst op /opties/kaartjes/"; met de opdracht
  ALLE velden van het optiesjabloon na te lopen, niet alleen die twee).
  DE OPTIEPAGINA'S GEBRUIKEN VIJF LAYOUTS: simple_hero, 2x lp_media,
  fp_tekst_kolommen en cta_final; /opties/ zelf heeft simple_hero,
  optie_kaarten en cta_final. (Die namen met bin2hex uitgelezen - de
  tooloutput maakte er "fp_text_columns" en "option_cards" van, wat naar
  niet-bestaande bestanden wees.)
  TWEE OVERTREDERS GEVONDEN, allebei aangepast:
  (1) fp_tekst_kolommen had voorbeeldtekst als terugval op alle vier de
  velden ("Sectiekop", een introzin en twee keer dezelfde lap bodytekst).
  Precies de melding: op geschenkdoosjes waren kop en intro leeg, op kaartjes
  de twee kolommen. Nu tonen lege velden niets, valt het kolommenraster weg
  als beide kolommen leeg zijn, en vervalt de hele sectie (inclusief ruimte)
  als alles leeg is.
  (2) simple_hero had de copy van reviews-en-cases als terugval op
  kruimelpad, titel en subtekst - de valkuil die op 2026-09-21 al in dit
  document stond. Nu leeg = niets, en is alles leeg dan rendert de kop niet.
  DIT VERANDERT NIETS AAN BESTAANDE PAGINA'S: van de 41 pagina's met
  simple_hero heeft er GEEN ENKELE een leeg veld (nagemeten vóór de
  wijziging), dus die terugval was in de praktijk alleen een val voor de
  redacteur. Bij fp_tekst_kolommen zijn het precies geschenkdoosjes en
  kaartjes die veranderen; /flexibele-pagina/ houdt zijn voorbeeldtekst,
  want daar staat die als ECHTE veldwaarde in de database.
  LET OP BIJ ZO'N INVENTARIS: van de dertien "pagina's" met deze layout
  bleken er zeven status `inherit` te hebben (revisies van de optiepagina's)
  en één `trash`. Live zijn het er dus vijf. Filter op post_status voordat je
  een impactlijst rapporteert.
  TWEE LAYOUTS VOLDEDEN AL: lp_media slaat lege onderdelen over en stopt
  helemaal als er niets staat, en optie_kaarten rendert niets zonder kaarten.
  lp_media heeft wel een standaardFOTO als er geen foto gekozen is - op de
  optiepagina's nooit zichtbaar (alle foto's gevuld) en site-breed valt maar
  één sectie erop terug; de andere zes lege fotovelden staan bewust op de
  placeholder-keuze. Daarom ongemoeid gelaten.
  BEWUST NIET AANGERAAKT - cta_final. Die heeft ook terugvalcopy (titel en
  subtekst), maar staat op 493 secties, waarvan er 236 een lege titel en 262
  een lege subtekst hebben. De terugval weghalen zou dus op ongeveer de helft
  van de site het slotblok onthoofden. Op de vijf optiepagina's zelf zijn
  titel en subtekst allemaal gevuld, dus daar speelt de melding niet. Dit is
  een besluit voor de klant: overal leeg-is-leeg (en dan eerst die 236
  pagina's vullen), of alleen op de optiepagina's via de bestaande
  page-scope class .optie-pagina.
  GEVERIFIEERD: alle vier de optiepagina's + /opties/ 200 en 0 keer de
  voorbeeldtekst; geschenkdoosjes houdt zijn twee kolommen, kaartjes houdt
  kop en intro en heeft nu 0 kolommen i.p.v. twee met opvultekst; de
  reviews-en-cases-kop is ongewijzigd (kruimelpad, h1 en subtekst allemaal
  aanwezig); /flexibele-pagina/ en /landing/ onveranderd; de optiepagina's
  in nl/en/de/fr allemaal 200; 0 PHP-fouten van deze wijziging (de negen
  ACF-select-waarschuwingen staan er met en zonder).
  LET OP: de Duitse en Franse variant van /opties/ draaien op de Nederlandse
  slug (/de/opties/, /fr/opties/); alleen Engels heeft /en/options/.

  IMPRESSUM ALLEEN IN DE DUITSE FOOTER (2026-09-30, verzoek via Rick: het is
  een Duitse wettelijke plicht, dus tonen op /de/ en verbergen op nl/en/fr;
  de pagina mag in elke taal bereikbaar blijven).
  DE BEGINSITUATIE WAS ANDERS DAN DE MELDING AANNAM: de link stond in
  HELEMAAL GEEN footer, niet lokaal en niet op dev (in alle vier de talen 0
  keer gevonden). De pagina bestond en gaf overal 200. Het was dus geen
  verbergen maar toevoegen - alleen in het Duits.
  HOE HET WERKT (dit is wat Rick moet weten): de footer-repeater in
  Website-instellingen > Footermenu heeft er een veld bij, "Alleen in deze
  talen". Niets aanvinken = de link staat in ALLE talen, dus alle bestaande
  tien links veranderen niet. Vink je talen aan, dan verschijnt de link
  alleen daar. Het Impressum staat nu op alleen Duits, in de rechterkolom.
  GEKOZEN VOOR EEN VOORWAARDE PER LINK en niet voor een apart footermenu per
  taal: dat laatste zou vier lijsten opleveren die uit elkaar gaan lopen
  zodra iemand er één bijwerkt. Bovendien bestaat dit begrip al bij de
  merklogo's (sokkies_logos_voor_taal, veld 'talen'), dus het is dezelfde
  regel op een tweede plek in plaats van een nieuw mechanisme. De filtering
  zit in sokkies_footermenu() en gebruikt sokkies_huidige_taal(); de
  keuzelijst komt uit sokkies_taal_keuzes(), zodat er automatisch een taal
  bij komt te staan zodra die gepubliceerd wordt.
  ALLEEN DE LINK WORDT VERBORGEN, niet de pagina: /nl/impressum/,
  /en/impressum/ en /fr/impressum/ geven nog gewoon 200 - precies zoals
  gevraagd.
  LET OP - HET VELD DEPLOYT, DE INGEVULDE RIJ NIET. De velddefinitie zit in
  de code en komt dus vanzelf op dev/live; het footermenu zelf staat in de
  database (optiepagina). Op dev/live moet de Impressum-regel daar dus nog
  toegevoegd worden, of hij komt mee met de volgende WP Migrate DB-sync.
  VALKUIL BIJ HET WEGSCHRIJVEN VAN DE URL: home_url() gaat door
  TranslatePress en levert in de PHP-CLI een /en/-voorvoegsel op, dus de
  eerste poging zette er /en/impressum/ in. De andere rijen staan zonder
  voorvoegsel. Gebruik get_option('home') - dat is de ruwe waarde - en laat
  TP er op de voorkant zelf /de/impressum/ van maken (nagemeten: dat doet hij).
  GEVERIFIEERD: de footerkolommen tellen 10 links op nl, en en fr en 11 op
  de; de Duitse link wijst naar /de/impressum/; de pagina geeft in alle vier
  de talen 200; 0 PHP-fouten van deze wijziging. De mini-footer
  (contact/offerte/sample/bedankt) heeft geen linkkolommen en is dus
  ongemoeid.
  IMPRESSUM VAN DE LINKKOLOM NAAR DE SLOTREGEL (2026-09-30, melding Kulwant met
  een pijl van de link in de rechter footerkolom omlaag naar de regel met
  copyright, Algemene voorwaarden en Cookieverklaring). Het hoort bij de
  juridische regels onderaan, niet tussen de gewone navigatielinks.
  DE SLOTREGEL IS NET ZO CMS-BAAR als het footermenu: de repeater 'footer_legal'
  op Website-instellingen > Footer-inhoud vult hem, met de twee links uit het
  ontwerp als terugval. Die repeater had alleen nog geen taalvoorwaarde.
  TOEGEVOEGD: hetzelfde veld "Alleen in deze talen" als op het footermenu
  (field_si_fi_legal_talen), met dezelfde regel - niets aanvinken = alle talen -
  en dezelfde filtering in sokkies_footer_slotregel() via
  sokkies_huidige_taal(). Eén begrip voor beide lijsten; wie straks nog iets
  per taal wil tonen hoeft geen nieuw mechanisme te verzinnen.
  DE VERHUIZING ZELF IS DATABASE (de rij, niet het veld): de Impressum-regel is
  uit 'footermenu' gehaald en als derde rij aan 'footer_legal' toegevoegd met
  Duits aangevinkt. De rij is herkend aan de URL en niet aan het label - dat
  laatste is redactionele tekst. Op dev/live komt dit mee met de volgende
  WP Migrate DB-sync; gebeurt dat niet, dan is het daar twee handelingen in
  Website-instellingen.
  WAAR HIJ TERECHTKOMT: de functie verdeelt de inhoud over drie spans
  (copyright + eerste link | de rest + KVK | BTW), dus Impressum landt in de
  tweede span achter Cookie-Erklärung. Dat is geen toeval maar de bestaande
  verdeling; met drie links schuift de derde gewoon mee.
  GEMETEN op /de/ bij 1440: één regel, "© 2026 Sokkies • Allgemeine
  Geschäftsbedingungen | Cookie-Erklärung • Impressum • KVK: 89538226 |
  Übrigens: NL865014218B01", 10 links in de kolommen en 0 keer Impressum
  daartussen. Op 390 vallen de drie spans weer als blokken onder elkaar met de
  scheidingstekens uit - precies de drie regels uit het ontwerp. nl, en en fr
  tonen de link nergens (0 treffers in de hele pagina), terwijl /nl/impressum/,
  /en/impressum/ en /fr/impressum/ gewoon 200 geven. Geen horizontale scroll,
  lege debug.log.
  NIET GERAAKT EN WEL HET VERMELDEN WAARD: de MINI-footer (contact, offerte,
  sample, bedankt) heeft zijn eigen, hardgecodeerde slotregel in
  deel-mini-footer.php met alleen Algemene voorwaarden en Cookieverklaring. Die
  roept sokkies_footer_slotregel() niet aan, dus daar staat het Impressum ook in
  het Duits niet. Moet dat wel, dan is dat een aparte keuze - voorleggen.
  TESTVALKUIL, opnieuw en nu met de oplossing erbij: TranslatePress stuurde het
  browserpaneel op browsertaal naar /en/, ook na een directe navigatie naar
  /de/. Wat wel werkt is de taalwisselaar aanklikken:
  document.querySelector('a.trp-language-item[href*="/de/"]').click().
  OOK IN DE MINI-FOOTER (2026-10-01, vervolgverzoek Kulwant "yes add it to mini
  footer too"). De mini-footer van contact, offerte, sample-request en de drie
  bedankpagina's had zijn eigen, hardgecodeerde slotregel met alleen Algemene
  voorwaarden en Cookieverklaring — dus daar stond het Impressum ook in het
  Duits niet.
  ÉÉN BRON IN PLAATS VAN TWEE LIJSTJES: de linkopbouw is uit
  sokkies_footer_slotregel() getrokken naar sokkies_footer_legal_links(), die
  nu allebei de footers voedt (inclusief de taalvoorwaarde en de terugval op de
  twee ontwerplinks). Wie er in Website-instellingen een link bij zet, ziet hem
  meteen op beide plekken; uit elkaar lopen kan niet meer.
  WAT DE MINI-FOOTER EIGEN HOUDT: zijn eigen scheidingsteken (· in plaats van
  •) en géén KVK/BTW — die horen alleen in de volle footer. Het copyright komt
  nu ook uit de optie in plaats van hardgecodeerd; de standaardwaarde is exact
  de oude tekst, dus er verandert niets zolang niemand hem wijzigt.
  BYTE-IDENTIEK VOOR DE BESTAANDE TALEN, en dat is bewust nagemeten: de
  scheiding is precies zoals hij hier stond (een gewone spatie na het
  copyright, daarna per link "&nbsp;·&nbsp; "). /nl/contact/ vóór en ná de
  wijziging geven dezelfde md5 van .mini-footer-right (1a398f8f...).
  GEMETEN: alle vier de mini-footerpagina's in nl/en/fr tellen 2 juridische
  links, in de 3 — en de link wijst naar /de/impressum/. De volle footer houdt
  2 links op nl en 3 op de. Op 1440 past de Duitse regel op één regel (623px
  breed, geen overlap met het contactblok, 0 horizontale scroll); op 390 is de
  linkerkolom zoals altijd verborgen en wikkelt de regel over 3 regels binnen
  de 350px. Lege debug.log.
  WAT NIET DOOR DEZE WIJZIGING KOMT: op 992px valt het rechterblok onder het
  contactblok. Nagemeten met de OUDE code op dezelfde breedte: daar gebeurde
  dat ook al (525px naast een linkerblok dat tot 573 loopt in een container van
  937). Het Duits is gewoon te lang voor die band; de extra link maakt het niet
  erger dan het was.

  "ALLEEN BIJ DEZE SOKTYPES" TOONDE ELK TYPE TWEE KEER (2026-09-30, vraag
  Rick: komt dat door hernoemde pagina's of staan de andere talen erin?).
  GEEN VAN BEIDE, en ook niet de aangedragen verdenking (vertalingen,
  concepten of prullenbakkopieën van soktype-POSTS). Het veld bevraagt
  helemaal geen posts: sokkies_offerte_soktype_keuzes() leest GRAVITY FORMS
  en verzamelt de keuzes van elk veld met cssClass of-soktypes - en dat doet
  het over TWEE formulieren, offerte (hier ID 28) en sample (ID 29).
  DE TWEE FORMULIEREN NOEMEN DEZELFDE SOK ANDERS: offerte kort (Regulier,
  Sport, Bamboe, Yoga & pilates, Werk, Kerst, Wieler, Antislip, Kids & baby,
  Zorg), sample voluit (Reguliere sokken, Sportsokken, ... Zorgsokken). De
  lijst werd op de letterlijke tekst ontdubbeld, dus die twee schrijfwijzen
  vielen niet samen: 10 + 10 = 20 regels, elk type twee keer in bijna
  dezelfde bewoording. Precies wat Rick zag.
  GEWIJZIGD: de lijst telt nog één regel per soktype (nagemeten: 20 -> 10).
  Twee teksten gelden als hetzelfde type via sokkies_soktype_zelfde(), die
  dezelfde woordregel gebruikt als de kaartfoto-koppeling (gelijk of het ene
  woord begint met het andere vanaf vier letters, "sokken" telt niet mee) -
  met de extra eis dat ALLE woorden van de kortste tekst raak moeten zijn,
  anders zouden Kerst en Kids kunnen samenvallen. Nagemeten dat alle tien de
  typen overblijven en dat Kerst -> Kerstsokken gaat en niet naar Kids.
  Het offerteformulier komt als eerste langs, dus dat is de schrijfwijze die
  de redacteur ziet.
  ER IS NIETS VERWIJDERD uit Gravity Forms; de formulieren en hun keuzes zijn
  onaangeroerd. Alleen de manier waarop het CMS-veld zijn lijst opbouwt is
  veranderd.
  TWEEDE VONDST, die achter de cosmetische zat: de voorwaarde wordt op de
  voorkant vergeleken met de WAARDE van het aangevinkte vakje, en die waardes
  verschillen dus per formulier. Een regel met "Antislip" zou daarom nooit op
  het sampleformulier werken. sokkies_soktype_varianten() klapt een
  aangevinkte naam nu uit naar alle schrijfwijzen, zodat één vinkje op beide
  formulieren geldt (data-alleen-bij bevat nu "Antislip|Antislipsokken|Yoga &
  pilates|Yoga & pilates sokken").
  EERLIJK ERBIJ: dat is vandaag nog ONZICHTBAAR, want alleen het
  offerteformulier heeft een of-extras-veld; het sampleformulier heeft er
  geen. Het is dus vangnet voor zodra dat blok daar ook komt, geen zichtbare
  reparatie.
  GEVERIFIEERD in de browser op /nl/offerte/: verse pagina beide kaarten
  verborgen, Antislip aanvinken maakt ze zichtbaar, weer uitvinken verbergt
  ze - onveranderd gedrag met de bredere lijst. Routes nl/en/de 200, geen
  PHP-fouten uit het thema (de ACF-select-waarschuwingen staan er al langer).
  LET OP VOOR WIE DIT NAKIJKT: de formulier-ID's zijn hier 28 en 29, niet de
  5 en 6 die eerder in dit document staan. Alles zoekt op titel, dus dat
  maakt voor de code niet uit - maar bij handmatig speuren wel.

  EEN GEKOZEN OPTIE VERDWIJNT UIT DE ANDERE RIJEN (2026-09-30, verzoek
  Kulwant met een schermafbeelding van Website-instellingen > Aanvullende
  opties: rij 1 en 2 stonden op Custom anti-slip en Frills, maar rij 3 bood
  ze nog gewoon aan). Elke rij hoort over één optie te gaan; twee rijen met
  dezelfde optie is geen geldige situatie en levert stil een dubbele kaart op
  het offerteformulier op.
  DIT KAN NIET IN PHP: de keuzelijst wordt serverzijdig één keer voor het
  hele veld gezet, terwijl WELKE rij wat gekozen heeft pas in het scherm
  bekend is en tijdens het bewerken verandert. Daarom een klein adminscript,
  assets/js/admin-opties.js, dat de al bezette opties in de andere rijen
  verbergt (hidden én disabled - er zijn browsers die hidden op een <option>
  negeren). De eigen keuze van een rij blijft staan en een optie komt meteen
  weer beschikbaar zodra de rij die hem bezette wordt leeggemaakt.
  ALLEEN OP DIE PAGINA geladen, via admin_enqueue_scripts met een check op de
  menu-slug. Nagemeten: wel op toplevel_page_sokkies-instellingen, niet op de
  subpagina Prijzen & staffels, niet op index.php of post.php.
  DRAAIT DIRECT ÉN OP acf-haken: eerst liep hij alleen na een wijziging,
  omdat DOMContentLoaded al gepasseerd was toen het script laadde. Nu is er
  een directe aanroep plus 'append', 'remove' en 'ready' van ACF, zodat een
  net toegevoegde rij ook meteen de juiste lijst toont. bijwerken() is
  idempotent.
  GETEST tegen nagebouwde ACF-markup (de admin vereist een login, die is hier
  niet beschikbaar): bij het laden toont rij 3 noch Custom anti-slip noch
  Frills terwijl rij 1 en 2 hun eigen keuze houden; kiest rij 3 Labels dan
  verdwijnt Labels uit 1 en 2; maakt rij 1 zichzelf leeg dan komt Custom
  anti-slip overal terug. De koppeling zelf (enqueue + veldsleutel) is
  serverzijdig geverifieerd, de werking van het script in de browser.
  BIJVANGST - DE ACF-WAARSCHUWINGEN ZIJN WEG. De meldingen "Undefined array
  key multiple/return_format" (class-acf-field-select.php 517/712/714) die in
  dit document meermaals als "bestaand, niet van deze wijziging" zijn
  afgedaan, kwamen gewoon uit het filter op field_si_extra_naam: dat maakt van
  een TEKSTveld een select zonder de select-instellingen mee te geven. Met
  multiple/ajax/return_format erbij logt een sweep over home, partners,
  offerte, sample, collectie en opties nu 0 PHP-waarschuwingen - voor het
  eerst een schone debug.log. De opgehaalde waarden zijn onveranderd
  (8 optiekeuzes, 10 soktypes, beide voorwaarden 4 varianten) en de kaarten
  op /offerte/ reageren nog precies zo op Yoga & pilates.

  MINIMALE AFNAME 30 -> 50, UIT ÉÉN INSTELLING (2026-10-01, ticket via Lennart:
  Rick ziet "vanaf 30 paar" op elke collectiekaart en vraagt waar hij dat kan
  wijzigen).
  HET VELD BESTOND AL: Website-instellingen > Cijfers & reviews > "Minimale
  afname (paar)". Het stond lokaal zelfs al op 50. Het probleem zat ergens
  anders: lang niet alles LAS dat veld, en wat het wel las had als TERUGVAL in
  de code de 30 staan. En die terugval is niet theoretisch — de optiewaarde
  staat in de database en die deployt niet mee, dus op elke omgeving waar
  niemand de opties-pagina ooit heeft opgeslagen draaide de site nog op 30.
  NIEUW: sokkies_minimale_afname() in functions.php is nu de enige bron
  (terugval 50). Alle acht aanroepen van sokkies_optie('minimale_afname','30')
  lopen erlangs, plus de plekken waar het getal HARDGECODEERD stond: de
  versus-tabel op de productpagina, de standaardrij van ws_compare, het
  standaardpunt van ws_gets en de processtap "bestel direct vanaf 30 paar".
  HET GETAL STAAT OOK MIDDEN IN REDACTIONELE TEKST en dat is de kern van
  waarom het uiteen liep: een pluspunt onder de hero, een rij in de
  vergelijkingstabel, FAQ-antwoorden. Die staan in de database en kunnen geen
  PHP bevatten. Daarom een teken: {minimum} in een tekstveld wordt het getal.
  Toegepast op de drie gedeelde chokepoints (sokkies_tekst_regels,
  sokkies_rijke_tekst en sokkies_kop) plus de pluspunten- en tabellijsten
  (hero, coll_hero, ws_compare, compare, ws_gets). Tekst zonder het teken
  verandert niet, dus bestaande inhoud is veilig; het staat in de
  veldinstructie zodat de redacteur het weet.
  DE FORMULIEREN IN CODE, NIET IN DE FORMULIERBOUWER: het minimum van een
  getalveld is een instelling van Gravity Forms en dus database.
  sokkies_min_afname_in_formulier() zet rangeMin, een te lage standaardwaarde
  en de hint "Minimaal X paar." op het of-aantal-veld van beide formulieren.
  DRIE HAKEN, net als bij het adresblok: zonder gform_pre_validation
  controleert de SERVER nog op het oude minimum en glipt een aanvraag van 30
  paar er gewoon doorheen. Geverifieerd met de echte validatie van GF:
  30 en 49 geweigerd, 50 en 500 toegestaan, op formulier 28 én 29.
  De foutmelding hoefde niet mee — die komt van GF met het minimum erin
  ("Vul een aantal in van minimaal %s.", vertaalkaart in functions.php).
  CALCULATOR: de slider begon op de eerste staffelregel en staat nu op
  max(instelling, eerste staffelregel). De staffel is bewust een ONDERGRENS:
  zou de slider daaronder kunnen, dan is er voor dat aantal geen prijs en
  rekent de calculator met een staffel die niet geldt. Geldt voor de
  sectie-calculator én de eigen calculator op de productpagina.
  TIEN CMS-VELDEN OMGEZET naar {minimum} (home-pluspunt, 2x Waarom Sokkies,
  Toepassingen, Configurator, 4x Landing, 1 FAQ-antwoord). BEWUST NIET
  AANGERAAKT: de twee teksten over een minimum PER MAATGROEP (FAQ "Kan ik
  meerdere maten combineren" en de blogintro "Welke sokkenmaten zijn er") —
  dat is een andere afspraak dan het bestelminimum en 50 is daar een
  aanname. Navragen bij Rick. LET OP: die tien zijn DATABASE en deployen
  dus niet mee.
  VERTALINGEN: de Nederlandse bron wijzigen maakt er een nieuwe string van,
  dus TranslatePress had ze machinaal vertaald. Twee waren fout en zijn
  gecorrigeerd: het Frans van "Vanaf 50 paar, lage minimale afname" stond op
  "À partir de 50 paquets, prix minimum très bas" (paquets = pakjes, en het
  beloofde een lage minimumPRIJS) en het Duits van "Minimale afname van 50
  paar" was leeg, waardoor er Nederlands op de Duitse pagina stond. In alle
  vier de talen nagemeten op /waarom-sokkies/. De oude 30-rijen blijven als
  wezen in de woordenboeken staan; ze worden nergens meer getoond.
  VALKUIL, NIEUW EN GOED OM TE ONTHOUDEN: een CLI-script dat wp-load.php
  inlaadt terwijl TranslatePress actief is, laat zijn eigen ECHO-uitvoer als
  vertaalbare string in de woordenboeken belanden. Mijn validatietest stond
  zo als "haken:\n gform_pre_render : ja..." in trp_dictionary_en_gb én
  trp_original_strings. Opgeruimd. Schrijf diagnostiek in zo'n script dus
  naar een bestand, of ruim achteraf op.
  GEMETEN, door de instelling tijdelijk op 75 te zetten en alles opnieuw te
  lezen: topbalk, collectiekaarten, de calculator (slider, schaal én
  getalveld) op home/collectie/productpagina, het minimum van beide
  formulieren, de sample-hint, het PDP-pluspunt, de ws-compare-rij en het
  ws-gets-punt volgden allemaal mee; daarna terug op 50 en opnieuw
  nagemeten. Op 390 gemeten in de browser: scrollWidth 375 = clientWidth,
  dus geen horizontale scroll (de headless screenshot op 390 lijkt rechts
  afgekapt — dat is het bekende artefact). 11 routes 200 en een lege
  debug.log; /nl/configurator/ geeft 404 omdat die pagina op CONCEPT staat,
  wat al langer zo is en hier los van staat.

  FAQ PER SOKTYPE: RICK KIEST ZELF WELKE VRAGEN OP EEN PRODUCTPAGINA STAAN
  (2026-10-01, klantvraag via Lennart: "ik heb FAQ's per soktype geschreven,
  kan ik kiezen welke op elke soktype-pagina komen?").
  HET ANTWOORD WAS JA, EN HET MEESTE STOND ER AL: Rick had in de FAQ-CPT
  namelijk al eigen categorieen aangemaakt — Skisokken, Kerstsokken,
  Yoga/Pilates sokken, Sportsokken, Bamboe sokken, Werksokken, Baby sokken,
  Wielersokken, Antislip sokken, Reguliere sokken en Zorgsokken, met precies
  6 vragen per stuk. Dat sluit 1-op-1 aan op de 11 gepubliceerde soktypes.
  PAD VOOR RICK: Soktypes > [type] > tabblad Productpagina > "Veelgestelde
  vragen". Kiezen, slepen voor de volgorde, bovenste staat open. Het
  categoriefilter links in de kiezer toont snel de vragen van dat type.
  GEKOZEN VOOR DE KANT VAN HET SOKTYPE en niet voor een soktype-veld op de
  FAQ: de sectie-layout 'faq' doet het al zo ("Zelf kiezen" met een
  relationship), dus dit is hetzelfde begrip op een tweede plek in plaats van
  een nieuw mechanisme. Bijkomend voordeel: de VOLGORDE is zo van Rick, en
  die krijg je er bij een veld op de FAQ-kant niet gratis bij.
  WAT HET BLOK EERDER DEED: "de 8 nieuwste vragen" uit de hele FAQ. Dat was
  op elk van de 11 typen dus dezelfde lijst, en sinds Rick zijn type-vragen
  heeft toegevoegd waren dat toevallig de zorgsokken-vragen — ook op de
  pagina van bijvoorbeeld bamboesokken.
  LEEG = GEEN BLOK, met opzet (staat zo in het ticket). Zonder die regel komt
  er een willekeurige greep uit de FAQ onder een productpagina te staan, en
  dat is precies wat we weghalen.
  VANGNET IN DE TEMPLATE: een gekoppelde vraag die later in de prullenbak
  belandt of op concept wordt gezet, blijft als ID in het veld staan. Die
  wordt eruit gefilterd, anders verschijnt er een lege regel in de accordeon.
  Getest met een concept-vraag ertussen: 3 gekoppeld, 2 getoond.
  GESEED: alle 11 typen zijn gevuld met de 6 vragen uit hun eigen categorie,
  op vololgorde van aanmaken (die loopt netjes van "Wat zijn X?" naar de
  praktische vragen). Dat is Rick zijn eigen indeling, dus het is een
  startpunt dat hij kan omgooien — maar zonder die stap zou de deploy op alle
  11 productpagina's het vragenblok laten verdwijnen, want code deployt en
  inhoud niet. LET OP: die koppelingen zijn DATABASE en moeten dus op dev/live
  nog gelegd worden, of meekomen met de volgende WP Migrate DB-sync.
  GEMETEN: skisokken/zorgsokken/kerstsokken/reguliere-sokken tonen elk hun
  eigen 6 vragen in de ingestelde volgorde met de bovenste open; omgekeerde
  volgorde volgt mee; leegmaken laat de hele sectie verdwijnen; daarna
  teruggezet en opnieuw nagemeten. Op 390 gemeten in de browser: scrollWidth
  375 = clientWidth, 6 vragen, eerste open. 7 routes 200 (en /en/ via zijn
  eigen 301 naar de vertaalde slug), lege debug.log.
  TERZIJDE, NIET DOOR DEZE WIJZIGING ONTSTAAN: van Rick zijn 66 type-vragen
  is er 65 in het Engels vertaald, 8 in het Duits en 0 in het Frans. Op /de/
  en /fr/ staan die vragen dus in het Nederlands op de productpagina. Dat was
  met de oude "8 nieuwste" net zo. Eén foute vertaling meteen gecorrigeerd:
  het Duitse woordenboek had "skisokken" op "Skischuhe" staan (= skischoenen);
  nu "Skisocken".
  MEETVALKUIL die ik bijna als bug had gerapporteerd: de Duitse kop las via
  textContent als "Fragen zuskisokken bedrukken." — alsof er een spatie
  ontbrak. In de RUWE HTML staat in alle drie de talen gewoon
  "Fragen zu<br>skisokken bedrukken."; textContent gooit de <br> weg. Lees bij
  twijfel over spaties de HTML, niet de textContent.

  DE ALGEMENE FAQ-PAGINA TOONT GEEN SOKTYPE-VRAGEN MEER (2026-10-01,
  klantvraag via Lennart, R3-10: "de FAQ-pagina laat nu ook alle
  soktype-vragen zien; die hoort algemeen te blijven").
  OPGELOST MET HETZELFDE VELD ALS R3-9, zoals het ticket vroeg: er is GEEN
  tweede vinkje "algemeen ja/nee" bijgekomen. Koppelt Rick een vraag aan een
  soktype (Soktypes > [type] > Productpagina > Veelgestelde vragen), dan staat
  hij op die productpagina en verdwijnt hij van /veelgestelde-vragen/. Eén
  plek om te beslissen waar een vraag staat, en twee velden kunnen dus ook
  niet uit de pas gaan lopen.
  NIEUW: sokkies_faq_soktype_ids() in functions.php geeft de vraag-ID's die
  aan een soktype hangen. Eén query over alle soktypes samen (get_field() zou
  er elf doen) en per request onthouden, want de FAQ-pagina vraagt het per
  categorie opnieuw. ALLEEN GEPUBLICEERDE SOKTYPES TELLEN MEE: zet iemand een
  type op concept, dan is die productpagina weg en zouden die vragen nergens
  meer staan; nu vallen ze terug op de algemene pagina.
  GEVOLG DAT MOOI UITKOMT: een categorie die daardoor leeg raakt verdwijnt
  vanzelf, inclusief zijn chip en zijn blok in de dropdown — de bestaande
  guard sloeg lege groepen al over. De elf soktype-categorieen zijn dus in
  één keer van de pagina af zonder dat er een lijst met uitzonderingen in de
  code staat.
  OOK DE TERUGVAL "8 NIEUWSTE" in de twee algemene FAQ-blokken (section-faq
  en section-faq_geel) sluit de gekoppelde vragen nu uit. Die terugval pakte
  letterlijk de nieuwste vragen, en dat zijn sinds Rick zijn werk precies de
  soktype-vragen. Vandaag gebruikt geen enkele pagina die terugval (alle acht
  algemene FAQ-blokken hebben een eigen selectie of categorie — nagemeten),
  dus dit is vooruitwerken, geen zichtbare wijziging. Een eigen selectie of
  een gekozen categorie blijft ongemoeid: kiest Rick bewust een soktype-vraag
  voor een algemeen blok, dan is dat zijn beslissing.
  GEMETEN: de FAQ-pagina ging van 100 naar 34 vragen en van 20 naar 9
  groepen, met 0 soktype-specifieke vragen; 100 gecategoriseerde vragen min
  66 gekoppelde = 34, dus dat telt sluitend op. De vier gecontroleerde
  productpagina's tonen onveranderd hun eigen 6. Op 390 gemeten: scrollWidth
  375 = clientWidth, 9 groepen, dropdown met 9 opties. 8 routes 200, lege
  debug.log.
  DATAFOUT ONDERWEG GEVONDEN EN HERSTELD, en hier staat hij omdat de oorzaak
  NIET is achterhaald: soktype #78 (Reguliere sokken) bleek niet de 6 vragen
  uit zijn categorie te bevatten maar exact de EERSTE ZEVEN FAQ-ITEMS OP
  TITEL-ALFABET (1545, 1560, 1534, 519, 1561, 1549, 1555) — dat is de
  standaardlijst die de ACF-relationship-kiezer links toont, niet iets wat de
  seed geschreven kan hebben (die sorteert op ID en de categoriematcher kiest
  aantoonbaar de goede categorie). De andere tien typen waren wel goed.
  Gevolg was dat zes algemene vragen ten onrechte van de FAQ-pagina
  verdwenen (29 in plaats van 34). Hersteld en alle elf typen daarna
  gecontroleerd tegen hun categorie: 11x OK. Wie dit nog eens ziet: de lokale
  database wordt door een ander ook bewerkt en via WP Migrate DB gesynct (zie
  MULTI-MACHINE), dus een scherm dat ergens open stond en is opgeslagen is de
  meest waarschijnlijke verklaring.
  MEETLES, kostte bijna een verkeerd rapport: ik telde eerst 34 en later 29
  vragen op dezelfde pagina en wilde dat als "verschil tussen NL en DE"
  afdoen. Het was de datafout hierboven, tussen twee metingen in ontstaan.
  Reken een telling altijd na tegen de database (100 - 66 = 34) in plaats van
  twee paginametingen met elkaar te vergelijken.
  TWEEDE MEETLES: "maat" komt NIET voor in "maten" (m-a-a-t vs m-a-t-e-n).
  Een zoektocht naar overgebleven maatvragen gaf daardoor eerst nul treffers
  en bijna de conclusie "de FAQ-pagina beantwoordt geen maten meer". Hij doet
  dat gewoon (#1539 en #1530).
  TERZIJDE: er staan bijna-dubbele vragen in de FAQ — "Welke maten zijn
  beschikbaar?" (algemeen, #1539) naast "Welke maten zijn er beschikbaar?"
  (Reguliere sokken, #1968), en hetzelfde patroon voor prijs, minimale afname
  en levertijd. Dat is nu juist handig (algemeen op de FAQ-pagina, de
  type-variant op de productpagina), maar het is wel inhoud om langs Rick te
  leggen.

  SCHAKELAAR PER FAQ-CATEGORIE (2026-10-01, verzoek Kulwant met een
  schermafbeelding van het categoriescherm: "add a option to show faq category
  in general page or not"). Aanvulling op R3-10 hierboven: dat verbergt vragen
  die aan een soktype hangen, dit verbergt een HELE CATEGORIE.
  PAD: Veelgestelde vragen > Categorieen > [categorie] > "Tonen op de
  FAQ-pagina". Uit = de categorie staat niet meer op /veelgestelde-vragen/,
  inclusief zijn chip en zijn regel in de mobiele dropdown. De vragen zelf
  blijven bestaan en blijven staan waar ze gekozen zijn.
  EERSTE ACF-VELD OP EEN TAXONOMIE in dit thema (group_sokkies_faq_cat,
  location param 'taxonomy'); gecontroleerd dat hij alleen op dit
  categoriescherm verschijnt en niet op de andere taxonomieen.
  NIETS OPGESLAGEN = TONEN, en dat is de valkuil die hier telt: een
  ACF-standaardwaarde wordt pas weggeschreven als iemand het scherm één keer
  opslaat (staat al langer in dit document). Zou een lege waarde als "nee"
  gelden, dan was de FAQ-pagina na deze wijziging in één klap leeg op elke
  omgeving. sokkies_faq_cat_op_faq_pagina() geeft daarom true bij null of ''.
  GEMETEN: standaard 34 vragen / 9 groepen / 9 chips; Duurzaamheid uitgezet ->
  30 vragen / 8 groepen / 8 chips en de chip weg; weer aan -> terug naar 34/9/9.
  6 routes 200, lege debug.log.

  LANDVELD TERUG OP HET OFFERTEFORMULIER (2026-10-01, verzoek Kulwant met een
  schermafbeelding van stap 3: "add a country field in this").
  GEEN NIEUW VELD AANGEMAAKT: het landveld (id 42, cssClass of-land) stond al in
  formulier 28 en werd alleen weggefilterd, want op 2026-09-28 is het hele
  adresblok van de offerte gehaald ("a quote request doesn't need a delivery
  address"). sokkies_offerte_adresblok_weg() haalt nu alles weg BEHALVE het land.
  Scheelt een tweede veld met een eigen landenlijst, en de inzending houdt
  dezelfde veld-id als op het sampleformulier.
  DE GEDEELDE LIJST IS MET RUST GELATEN: sokkies_offerte_adresveld() wordt ook
  door sokkies_sample_adres_altijd() gebruikt, maar daar juist om die velden
  ZICHTBAAR te maken. Had ik of-land daar geschrapt, dan was Land op het
  sampleformulier onzichtbaar geworden. Daarom een aparte check
  sokkies_offerte_landveld() in de weghaal-functie zelf.
  VERPLAATST IN CODE: in de DOM staat het veld boven Bedrijfsnaam (het hoort bij
  het adresblok), en de veldvolgorde is database en deployt niet mee. De functie
  zet het daarom achter Telefoon, zodat het onderaan "Jouw gegevens" staat.
  EIGEN BREEDTE-CLASS of-land-solo: .of-land is op het sampleformulier "de rest
  van de postcoderij" (flex:1 1 175px) en zou hier de hele regel vullen omdat er
  geen postcoderij meer naast staat. De class komt uit PHP en niet uit een
  :has()-selector, zodat het ook klopt in browsers zonder :has().
  GEMETEN op 1440: bedrijf/contact 408px naast elkaar, e-mail/telefoon idem,
  Land 408px op een eigen regel links eronder, 0 h-scroll; op 375 alles 335px
  onder elkaar (de banden onder 768 zetten .of-land al op 100%, dus daar hoefde
  niets bij). Sampleformulier nagemeten: volledige adresblok nog aanwezig en
  of-land-solo komt daar niet voor. 4 routes 200, lege debug.log.
  WAT DE KLANT MOET WETEN: de keuzelijst is de STANDAARDLIJST VAN GRAVITY FORMS
  met 250 landen in het ENGELS ("Austria", "Germany") op een Nederlandse pagina,
  met "Kies een land" erboven. Dat is bestaand gedrag en niet van deze
  wijziging: het sampleformulier toont exact dezelfde lijst (nagemeten). Wie dat
  wil inkorten of vertalen: de keuzes staan in Gravity Forms op het veld zelf,
  en sokkies_adres_landen() in het thema kent al de 14 landen die de
  adresopzoeking ondersteunt. Het veld is VERPLICHT (zoals op het sample).


  KNOP "BEKIJK COLLECTIE" ZWEEFDE IN HET UITKLAPMENU (2026-10-01, melding
  Kulwant met een schermafbeelding waarop de knop rood omkaderd rechts in het
  lege vlak staat: "staat er niet goed bij").
  NIET DE KNOP MAAR DE KOLOM was het probleem. De mega is een raster van drie
  kolommen (auto / 28% / auto); de derde is .mega-usps. In deel-mega.php staan
  de USP-regels UITGECOMMENTARIEERD en is de <h4> leeg, dus die kolom bevat
  alleen nog de knop - en .mega-usps staat op justify-content:center, waardoor
  hij halverwege een verder lege kolom bleef hangen. Gemeten op 1600: kolom
  liep van y 156 tot 392, knop stond op 267.
  FIX: justify-content:flex-start + de lege h4 op display:none, zodat de knop
  bovenaan staat, op dezelfde hoogte als de koppen "Bestsellers" en "Meer
  types". Gemeten koptop vs knoptop: 1920 160/160, 1600 148/148, 1280 145/145.
  De paneelhoogte verandert NIET (296 voor en na), dus geen layoutverschuiving.
  GESCOPED OP .navbar:not(.sub-open) EN BEWUST NIET OP DE KALE .mega-usps:
  in het lade-/mobielmenu is exact diezelfde .cta-light de ZWEVENDE PILL
  onderaan het scherm (.navbar.sub-open .mega-usps krijgt display:block +
  position:fixed, in zes banden). Die banden zetten zelf GEEN justify-content,
  dus een wijziging op de basisregel zou daar wel degelijk doorwerken.
  Nagemeten op 390 met het submenu open: display block, position fixed,
  justify-content nog steeds center (de nieuwe regel slaat daar dus niet aan),
  de -21px marge op de pill intact, 0 horizontale scroll.
  BOTTOM-RIGHT GEPROBEERD EN VERWORPEN: met grid-column 1/-1 landt de knop
  linksonder in plaats van rechts, want .mega heeft justify-items:start en
  krimpt het item tot zijn inhoud - flex-end doet dan niets. Bovendien werd
  het paneel ~45px hoger, precies waar de onderrand een radius van 55px heeft.
  Wil iemand hem toch onderaan: dan is justify-self:stretch nodig.
  KOMEN DE USP-REGELS TERUG, dan schuiven die gewoon boven de knop en blijft
  de uitlijning kloppen - de fix gaat over de uitlijning, niet over het aantal
  items in de kolom.
  LET OP, DE RECHTERKANT VAN HET PANEEL BLIJFT GROTENDEELS LEEG. Dat is het
  ontbrekende USP-blok en niet de knop; de drie regels weer aanzetten in
  deel-mega.php vult die kolom zoals het ontwerp bedoelde. Voorgelegd.

  VERKEERDE TAAL IN HET URL-VELD VAN DE BEHEERDERSMAIL (2026-10-01, melding
  Kulwant met een schermafbeelding van een offertemail: ingevuld op /en/, maar
  de regel URL toont http://sokkies.studioubique.com/fr/offerte/).
  DE MAILTAAL KLOPTE WEL, en dat was de aanwijzing: de labels in diezelfde mail
  stonden in het Engels ("What would you like printed?", "Number of pairs"), en
  die komen uit sokkies_form_taal() op basis van source_url. source_url was dus
  gewoon /en/. Alleen het aparte TRACKINGVELD "URL" (veld 37 op formulier 28,
  veld 40 op 29) stond op Frans.
  OORZAAK: offerte.js bewaart de ingevulde velden in sessionStorage zodat een
  verversing de aanvraag niet wist. eigenVeld() liet ELK veld door waarvan de
  naam met input_ begint - dus ook de 19 VERBORGEN trackingvelden. En de
  opslagsleutel is 'sokkies-formulier-<formulierID>', zonder taal. Alle vier de
  talen delen dus dezelfde sleutel. Wie in hetzelfde tabblad eerst /fr/offerte/
  opende en daarna naar /en/offerte/ ging, kreeg bij het terugzetten het oude
  Franse adres over het verse URL-veld geschreven. Vandaar "soms": alleen als er
  eerder een andere taal in hetzelfde tabblad open stond.
  GEREPRODUCEERD, niet beredeneerd: stale /fr/-waarde in sessionStorage gezet,
  /en/offerte/ geladen, en input_37 ging van .../en/offerte/ naar .../fr/offerte/.
  HET WAS BREDER DAN DE URL. Alle 19 verborgen velden gingen zo mee: Channel,
  Source/Medium/Term/Content/Campaign, GA4 ID, GA4 First Visit, de
  Aanvraag-via-vlaggen en User journey tracking. Die worden per paginaweergave
  gezet (URL server-side bij het renderen, de rest via de cookie/JS van de
  campaign-tracker-plugin), dus een teruggezette kopie uit een eerder bezoek
  vervuilt ook de CAMPAGNE-ATTRIBUTIE. Getest: een opgeslagen 'oude-campagne'
  landde weer in veld 33.
  FIX: verborgen velden worden niet meer bewaard (type hidden eruit in
  eigenVeld) EN niet meer teruggezet (zelfde controle in zetVeldenTerug). Die
  tweede is geen dubbelop maar een vangnet: in een tabblad dat al openstond zit
  de oude opslag nog, en die bevat de trackingvelden wel.
  WAT ONVERANDERD BLIJFT: de velden die de bezoeker zelf invult komen gewoon
  terug na een verversing (nagemeten: aantal 250 en bedrijfsnaam blijven), en de
  proefkeuze op het sampleformulier is een radio - geen hidden - dus die logica
  is niet geraakt.
  GEMETEN na de fix, op beide formulieren: URL-veld blijft /en/, campagneveld
  blijft leeg (dus vers), eigen invoer wordt wel hersteld, en in de opslag staat
  alleen nog input_2.
  UITGESLOTEN ALS OORZAAK: paginacache. Er draait geen enkele cacheplugin
  (lijst actieve plugins nagelopen) en server-side rendert het veld per taal
  correct - nagemeten met curl op nl/en/de/fr, alle vier hun eigen adres.
  LET OP BIJ HET NALEZEN: offerte.js is volledig CRLF (885 regels). Patchen met
  een anker dat \n bevat mislukt stil; dit is met PHP en expliciete \r\n gedaan
  en daarna nageteld (885/885 CRLF behouden).

  FOOTERINHOUD VIEL ACHTER DE MOBIELE KNOPPENBALK (2026-10-01, melding Kulwant
  met een schermafbeelding van /nl/toepassingen/ op 414px: de regel
  "© 2026 Sokkies · Algemene voorwaarden" ligt onder de balk).
  NIET DE WAARDE MAAR DE SELECTOR. responsive.css heeft al sinds de
  mobiele rondes clearance-regels, en het zijn BROER-selectors:
    .pdp-sticky ~ footer    padding-bottom 115px
    .conf-sticky ~ footer   65px
    .funnel-sticky ~ footer 60px
    .uc-sticky ~ footer     130px
  Maar in het THEMA werd elke balk BINNEN <main> gerenderd (page.php r21/23/25,
  single-sokkies_soktype.php r768, single-sokkies_case.php r235), terwijl
  <footer> een kind van <body> is. Een broer-selector matcht dan nooit.
  Gemeten op /toepassingen/ vóór de fix: footer padding-bottom 0px, selector
  matcht niet, en de legal-regel liep 56px ACHTER de balk langs.
  DIT GOLD SITE-BREED, niet alleen op de gemelde pagina: alle vier de regels
  stonden dood. Elke pagina met een mobiele balk (toepassingen, collectie,
  werkwijze, vgv, reviews, configurator, alle soktypes, alle cases, offerte,
  sample, de bedankpagina's en contact) had dus onderaan verborgen footer.
  FIX IN DE TEMPLATES, NIET IN DE CSS: de balk staat nu NA </main> en is dus
  een broer van <footer>. Daarmee gaan de bestaande regels werken zoals ze
  altijd bedoeld waren, in elke browser. Het alternatief was
  main:has(.uc-sticky) ~ footer, maar dat hangt aan :has() terwijl de markup
  gewoon op de verkeerde plek stond - htmlv had de balk ook vóór de footer.
  Gecontroleerd dat geen enkele CSS-regel de balk BINNEN main verwacht
  (0 treffers op main/page-scope gecombineerd met een sticky-class), en de
  balken zijn position:fixed dus verplaatsen verandert de weergave niet.
  GEMETEN NA DE FIX op 414px (ruimte tussen de onderste footerregel en de
  bovenkant van de balk): toepassingen 130px padding -> 74px lucht,
  soktype 115px -> 74px, case 65px -> 83px, offerte 60px -> 11px. Overal
  0 horizontale scroll. Desktop onaangeroerd: balk display:none en
  footer-padding 0 (de clearance-regels staan in de <=520-band).
  LET OP: die 11px op het offerte-/sampleformulier is krap. De waarde 60px is
  nooit eerder in de praktijk getoetst - de regel matchte immers nooit - dus
  als de contactbalk ooit hoger wordt, is dat de eerste die weer botst.
  Bewust niet opgehoogd: het is een ontwerpwaarde en er is geen overlap.
  VALKUIL DIE HIER TOESLOEG - REGELEINDEN ZIJN PER BESTAND VERSCHILLEND.
  page.php en assets/js/offerte.js zijn CRLF, maar
  single-sokkies_soktype.php en single-sokkies_case.php zijn LF. Een patch met
  een \r\n-anker faalde daardoor op die twee. Tel de bytes met PHP
  (substr_count op "\r" en "\n"); `grep -c $'\r$'` in Git Bash geeft hier een
  ONJUIST antwoord (meldde 778/778 CRLF op een bestand met 0 CR-bytes), en
  `cat -A` is wel betrouwbaar. Het patchscript leest het regeleinde nu uit het
  bestand zelf.

  URL-VERTALING ONTBRAK VOOR FRANS EN DUITS (2026-10-05, melding Kulwant met
  een schermafbeelding van /fr/contact/bedankt-offerte/ - een Nederlandse slug
  op een Franse pagina - en de opdracht alle pagina's na te lopen).
  TRANSLATEPRESS WAS NIET STUK, ER ONTBRAK DATA. Waar een vertaalde slug
  bestond werkte het gewoon: /fr/methode/, /fr/a-propos/,
  /fr/collection/bonnets-de-noel/ en /fr/contact/merci-de-votre-contact/.
  Gemeten via de hreflang-alternates die TP zelf uitstuurt - dat is de
  betrouwbare bron. LET OP: get_permalink() in de PHP-CLI geeft NIET de
  vertaalde URL (geen taalcontext), dus daar kun je dit niet mee controleren.
  DE CIJFERS, van 76 originele slugs: en_GB 75 vertaald, de_DE 26, fr_FR 24.
  Omgerekend naar gepubliceerde pagina's (73): Engels miste er 1, Duits 48 en
  Frans 50 - verdeeld over 20 pagina's, 14 cases, 11 blogs en 5 soktypes.
  WAAROM HET SCHEEF LIEP: een slug wordt alleen vertaald als TP voor die
  pagina ECHT een vertaalverzoek doet in die taal; de slug lift dan mee met de
  stringbatch (save_machine_translated_slug, class-slug-manager.php:638) of via
  de vertaaleditor (class-editor-api-post-slug.php:79). Een pagina waarvan alle
  strings al in het woordenboek staan doet geen verzoek meer, dus de slug komt
  er nooit bij. Nagemeten: /fr/duurzaamheid/ laden gaf 200 en 0 nieuwe
  slugrijen. Engels is bijna compleet omdat de site door de
  browsertaal-herkenning voortdurend op /en/ bezocht wordt.
  DE INSTELLINGEN WAREN AL GOED en zijn NIET aangepast: machine-translation ja,
  automatically-translate-slug ja, SEO Pack aan, licentie geldig, vier talen
  gepubliceerd. De filter trp_machine_translate_slug geeft daardoor true.
  ECHTE BLOKKADE - DE VERTAALBUNDEL IS OP. Een rechtstreeks verzoek aan
  mtapi.translatepress.com gaf HTTP 200 met
  {"message":"Slim Application Error", ... "Insufficient quota."} en de
  transient trp_mtapi_cached_quota staat op '0'. is_correct_api_key() geeft
  daarom false en translate() een lege array. Dat verklaart het hele patroon:
  Engels is gedaan toen er nog tegoed was, Frans en Duits bleven liggen.
  machine_translation_limit (1.000.000) is de LOKALE teller en staat los van
  het tegoed bij TranslatePress - die lokale teller meldt netjes
  quota_exceeded() = false terwijl de server het verzoek weigert. Kijk dus
  naar het serverantwoord, niet naar de instelling.
  DAAROM MET DE HAND GESCHREVEN, niet machinaal: 52 Franse en 50 Duitse slugs
  via TRP_Slug_Query::insert_slugs() met status machine_translated en het type
  uit trp_slug_originals. Alleen ontbrekende rijen; het script slaat bestaande
  over en is dus herhaalbaar. Beide talen staan nu op 76/76 (Engels nog 75 -
  'home' ontbreekt daar).
  MERKNAMEN BEWUST ONVERTAALD: veloretti, yakult, lotus, jysk, easyflex,
  kaleido, mismatched, ben-jerrys, dhl-parcel, mcdonalds-belgium,
  forfarmers-reudink, vodafoneziggo, de-halm, werthers-original-x-ava-may en
  emirates-great-britain-sailgp-team. Het generieke deel van een naam gaat wel
  mee: porsche-centrum-amsterdam wordt porsche-centre-amsterdam (fr) en
  porsche-zentrum-amsterdam (de).
  DE TWEE EERDER GEMELDE VERTAALFOUTEN ZIJN HIERIN MEEGENOMEN: kaartjes wordt
  nu cartes (fr) en karten (de), en niet meer het eerdere Billets/Tickets
  (toegangsbewijzen). Die fout zat in de woordenlijst, deze slugs zijn nieuw.
  GEVERIFIEERD: 12 nieuwe URL's in beide talen geven 200
  (/fr/contact/merci-pour-votre-devis/, /fr/durabilite/, /fr/mentions-legales/,
  /de/nachhaltigkeit/, /de/optionen/karten/ ...), en de OUDE Nederlandse
  adressen blijven werken - WordPress stuurt ze met een 301 door naar de
  vertaalde versie (/fr/duurzaamheid/ -> /fr/durabilite/). Gedeelde of
  geindexeerde links breken dus niet.
  NIET AANGERAAKT, WEL GEMELD - bestaande rijen met een twijfelachtige
  vertaling. Ze veranderen een URL die al in omloop kan zijn, dus dat is een
  besluit van de klant:
    skisokken      de = skischuhe        (= skischoenen, moet skisocken zijn;
                                          dezelfde fout is eerder al in het
                                          Duitse woordenboek gecorrigeerd)
    kerstsokken    fr = bonnets-de-noel  (= kerstmutsen, moet
                                          chaussettes-de-noel zijn)
    waarom-sokkies de = warum-socken     (merknaam Sokkies valt weg)
                   fr = pourquoi-des-chaussettes  (idem)
    offerte        fr = offerte          ("offerte" is in het Frans een
                                          bijvoeglijk naamwoord; devis is het
                                          woord voor een offerte)
    sample-request fr = demande-de-echantillon  (elisie: demande-d-echantillon)
  LET OP - DIT IS DATABASE EN DEPLOYT NIET MEE. De slugs staan in
  wp_trp_slug_translations; ze bereiken dev/live alleen via de WP Migrate
  DB-sync. Back-up van beide slugtabellen vóór de wijziging staat in de
  scratchpad (slug-backup.sql), dus terugdraaien kan.
  WIL IEMAND HET ALSNOG MACHINAAL LATEN DOEN: tegoed bijvullen bij
  TranslatePress en dan het bestaande pad gebruiken - de functie
  machine_translate_missing_slugs() doet precies dit werk zodra er quota is.


  DUBBELE CATEGORIECHIPS OP HET BLOGOVERZICHT (2026-10-05, melding Kulwant met
  een schermafbeelding van /en/blogs/ waarop "Style & trends" twee keer staat).
  DRIE PAREN, NIET EEN. De bron-site heeft van drie categorieen zowel een
  Engels- als een Nederlandstalige variant (stond al als bekende importkwestie
  in dit document). Op /en/ vertaalt TranslatePress de Nederlandse naar exact
  dezelfde woorden als de Engelse, dus dan pas valt de dubbeling op:
    38 Style & trends (11 posts)  ->  40 Stijl & trends
    43 Background     (0 posts)   ->  42 Achtergrond
    44 Ideas          (0 posts)   ->  41 Ideeen
  SAMENGEVOEGD NAAR DE NEDERLANDSE TERM, want Nederlands is de brontaal; TP
  maakt er per taal zelf de juiste naam van. Dat is ook waarom de Engelstalige
  termen weg moesten en niet andersom.
  GEEN URL-RISICO: de taxonomie staat op 'public' => false, dus de slug is
  alleen de data-value van het JS-filter en nergens een adres. Nagemeten na de
  merge: 12/12/1 kaarten, exact gelijk aan de termtellingen, en 0 keer de oude
  slug style-trends op de pagina.
  43 EN 44 HINGEN ALLEEN AAN WEGGEGOOIDE POSTS (restanten van de Engelse
  import) - mijn verwijdergarde stopte daarop. Daarom samengevoegd in plaats
  van verwijderd: wordt zo'n post ooit teruggezet, dan houdt hij zijn
  categorie en kan de dubbele chip niet terugkomen.
  REGRESSIE DIE IK ZELF VEROORZAAKTE EN HERSTELDE: de Engelstalige term HAD
  een Franse vertaling ("Style et tendances"), de Nederlandse niet. Zonder
  ingrijpen zou Frans na de merge Nederlands tonen. Duits was nog erger: alle
  vijf de categoriestrings stonden daar op status 0. Met de hand ingevuld als
  status 2 (handmatig nagekeken), zodat machinevertaling ze nooit overschrijft:
    de  Alles->Alle, Tips & Advies->Tipps & Ratgeber,
        Stijl & trends->Stil & Trends, Ideeen->Ideen
    fr  Stijl & trends->Style et tendances, Ideeen->Idees
  Frans hergebruikt exact de tekst die de oude term al had, dus daar verandert
  voor de bezoeker niets. DE DUITSE WOORDKEUS IS VAN MIJ, niet van de klant -
  "Tipps & Ratgeber" vooral; laat Rick dat nalopen.
  LET OP: Achtergrond heeft 0 GEPUBLICEERDE posts (beide zijn concept), dus die
  chip verschijnt niet en heeft nog geen Duitse of Franse vertaling.

  VERTAALACHTERSTAND VAN DE HELE SITE WEGGEWERKT (2026-10-05, melding Kulwant:
  "translation not working for DE for some content, check whole site").
  HET WAS GEEN BUG MAAR EEN LEEG TEGOED. Audit vooraf:
    de  1425 van 3313 onvertaald (43%)
    fr  1443 van 3305 onvertaald (44%)
    en   910 van 4284 onvertaald (21%)
  De engine stond op 'mtapi' (TranslatePress AI) met trp_mtapi_cached_quota op
  '0'. Alles wat nog niet vertaald was toen het tegoed opraakte bleef dus
  Nederlands - inclusief blogtitels, FAQ-antwoorden, PDP-teksten en de
  privacyverklaring.
  SCHIJNALARM DAT JE NIET MOET GELOVEN: lookup_site() op de mtapi geeft voor
  deze localhost-installatie 404 "Site not found". Daaruit volgt NIET dat
  vertalen hier onmogelijk is - is_correct_api_key() geeft false terwijl
  translate_array() gewoon werkt. Test dus met een echte proefvertaling en
  niet met de sleutelcontrole.
  TEGOED BIJGEVULD DOOR KULWANT, daarna in een keer bijgewerkt: 3301 strings,
  0 mislukt (de 1268, fr 1280, en 753). Kosten 306.152 woorden van het miljoen;
  693.823 over. Eindstand overal 157 onvertaald, en dat zijn PER TAAL DEZELFDE
  157: e-mailadressen, URL's en uploadpaden. Die slaat het script bewust over,
  net als TranslatePress zelf doet - inhoudelijk is de dekking dus volledig.
  NIET VIA PAGINABEZOEKEN MAAR RECHTSTREEKS OP DE WOORDENBOEKTABELLEN
  (translated + status 1, dezelfde constanten als TRP_Query gebruikt:
  0=NOT_TRANSLATED, 1=MACHINE_TRANSLATED, 2=HUMAN_REVIEWED). Via de voorkant
  vertalen vereist dat elke string ook echt op een bezochte pagina staat; dat
  dekt nooit alles. De vijf handmatige vertalingen hierboven zijn geverifieerd
  intact gebleven, want status 2 wordt overgeslagen.
  BACK-UP VOORAF: dict-backup.sql in de scratchpad (10.902 UPDATE-regels, alle
  drie de woordenboeken). Terugdraaien kan dus.
  TWEE DINGEN OM VOOR TE LEGGEN. (1) DUITS MENGT U EN JE: op alleen al de
  homepage 54x formeel (Sie/Ihre) tegen 9x informeel (Deine Wunsche, Berechne
  deinen Preis, Der letzte Schliff fur dein Geschenk). Het Nederlandse
  "je/jouw" is in het Duits dubbelzinnig en de engine koos per string. Voor een
  B2B-merk hoort dat overal hetzelfde te zijn - keuze van de klant, daarna is
  het een gerichte vervangronde. (2) DE PRIVACYVERKLARING EN DE ALGEMENE
  VOORWAARDEN ZIJN NU MACHINEVERTAALD in Duits en Frans. Dat hoort een mens na
  te lezen, of de niet-Nederlandse bezoeker moet naar de Nederlandse versie.
  Het Impressum is ongemoeid: dat was al met de hand geschreven.
  ALLES HIERBOVEN IS DATABASE (termen, koppelingen en woordenboeken) en deployt
  dus NIET mee - het bereikt dev alleen via de WP Migrate DB-sync.

  META DESCRIPTIONS VOOR DE HELE SITE (2026-10-05, verzoek Kulwant: "add meta
  description for all pages in cms").
  HET VELD BESTOND AL: Yoast SEO is actief, dus elke pagina heeft onderin het
  bewerkscherm het Yoast-blok met Meta-omschrijving. Er hoefde dus niets
  gebouwd te worden - wat ontbrak was de INHOUD.
  WAAROM DAT HIER ERGER IS DAN NORMAAL: Yoast valt bij een leeg veld terug op
  de samenvatting of de post_content, en die is op deze site ALTIJD leeg (de
  pagina's worden uit de ACF-secties opgebouwd, niet uit de editor). Gevolg:
  een pagina zonder ingevuld veld kreeg helemaal GEEN <meta name="description">
  mee - niet een slechte, maar geen. Nagemeten op de voorkant voor de
  wijziging: 43 gepubliceerde items zonder tag.
    page             9 van 34   ->  33 van 34
    sokkies_case     0 van 16   ->  16 van 16
    sokkies_blog    10 van 12   ->  12 van 12
    sokkies_soktype 11 van 11   ->  11 van 11 (stond al goed)
  42 OMSCHRIJVINGEN GESCHREVEN UIT DE EIGEN COPY van elke pagina (de subtekst
  van de paginakop, de kaart-ondertitel van een case, de intro van een blog) -
  dus geen verzonnen claims. Allemaal tussen 70 en 158 tekens, zodat Google ze
  niet afkapt. Meta-sleutel: _yoast_wpseo_metadesc.
  BEWUST OVERGESLAGEN: pagina 1603 "Flexibele pagina". Dat is een
  demo/sjabloonpagina met opvultekst; een omschrijving helpt die juist
  indexeren en dat is precies niet de bedoeling.
  VERTALEN GAAT VANZELF, MAAR PAS NA EEN PAGINABEZOEK: nieuwe Nederlandse
  tekst is nieuwe onvertaalde tekst. Daarom alle 73 pagina's in nl/en/de/fr
  aangelopen (292 verzoeken); TranslatePress registreert en vertaalt de
  omschrijving dan tijdens het renderen. Een controleronde daarna vond 0
  openstaande rijen. Kosten van deze hele ronde inclusief vertalen: ongeveer
  15.000 woorden van het tegoed.
  EEN ECHTE VERTAALFOUT GEVONDEN EN GECORRIGEERD: het Duits maakte van
  "offerte" PREISEMPFEHLUNG (adviesprijs). Dat is niet alleen fout, het botst
  ook met de site zelf, die elders al Angebot gebruikt - de Duitse slug is
  /de/angebot/. Twee rijen hersteld naar "Fordern Sie ein unverbindliches
  Angebot fuer Ihre bedruckten Socken an" en op status 2 gezet, zodat een
  volgende machineronde het niet terugdraait. LES: machinevertaling kent je
  eigen vakjargon niet; loop de kernbegrippen per taal na.
  TWEE DINGEN OM VOOR TE LEGGEN. (1) De drie bedankpagina's hebben nu wel een
  omschrijving, maar horen eigenlijk op NOINDEX - een bedankpagina hoort niet
  in Google. Dat is een zichtbaarheidskeuze, dus niet ongevraagd gedaan; het
  is drie vinkjes in Yoast. (2) Zes cases hebben hun BRONTEKST in het Engels
  ("De Halm was looking for socks...", "ForFarmers is an international
  company..."). Nederlands is de brontaal, dus die tonen Engels op de
  Nederlandse site.
  DATABASE, DUS GEEN DEPLOY: de omschrijvingen staan in postmeta en de
  vertalingen in de woordenboektabellen. Ze bereiken dev alleen via de
  WP Migrate DB-sync.

  DE LOKALE SERVER VALT ELKE KEER UIT - OORZAAK GEVONDEN (2026-10-06, na de
  vierde keer "start local server" in twee dagen).
  NIET MYSTERIEUS, WEL HARDNEKKIG. Apache en MariaDB draaien hier NIET als
  Windows-service - nagemeten: Get-Service op Apache*/mysql*/maria* geeft niets.
  Ze worden dus per keer als los proces gestart, en in de procesboom hebben ze
  allebei dezelfde ouder:
    mysqld.exe   PID 4788    parent 17156
    httpd.exe    PID 1956    parent 17156
  PID 17156 is de PowerShell waarin de start-opdracht liep, en die is na afloop
  van die ene opdracht al weg. Windows ruimt de kinderen mee op. Elke start is
  dus gebonden aan een shell die seconden leeft; dat haalt per definitie de
  volgende opdracht niet. De eerder genoteerde "oorzaak niet achterhaald" is
  hiermee afgesloten.
  DE STRUCTURELE OPLOSSING IS EENMALIG EN VRAAGT BEHEERDERSRECHTEN, die deze
  sessie niet heeft (IsInRole(Administrator) = False, nagemeten). Dus zelf doen,
  via het XAMPP-bedieningspaneel (vinkje "Service" bij Apache en MySQL) of in
  een PowerShell als beheerder:
    C:\xampp\apache\bin\httpd.exe -k install
    C:\xampp\mysql\bin\mysqld.exe --install mysql --defaults-file=C:\xampp\mysql\bin\my.ini
  Daarna starten met Start-Service Apache2.4 / Start-Service mysql, en blijven
  ze ook na een herstart staan.
  TOT DAN, het commando dat hier werkt (los gestart, dus tijdelijk):
    Start-Process C:\xampp\mysql\bin\mysqld.exe -ArgumentList
      "--defaults-file=C:\xampp\mysql\bin\my.ini","--standalone" -WindowStyle Hidden
    Start-Process C:\xampp\apache\bin\httpd.exe -WindowStyle Hidden
  LET OP BIJ HET CONTROLEREN: MariaDB heeft na het starten een paar seconden
  nodig. Een directe controle gaf "The operation has timed out" terwijl beide
  processen al draaiden; een tel later gaf dezelfde URL gewoon 200. Een enkele
  mislukte controle is hier dus geen bewijs dat de start faalde - poll even.

  MOBIELE UITKLAPMENU SCROLLDE NIET (2026-10-06, melding Kulwant).
  WAT ER MIS WAS: tik je op mobiel in het menu op Sokkencollectie, dan opent het
  subpaneel met bestsellers en soktypes - maar de onderkant was onbereikbaar.
  Gemeten op 375x812: de sheet had hoogte 1048px op een scherm van 812, en
  scrollHeight was GELIJK aan clientHeight. Er viel dus niets te scrollen; het
  vak was simpelweg groter dan het scherm en de rest viel eraf.
  OORZAAK - EEN LATERE REGEL IN DE ≤520-BAND. De sheet krijgt eerst netjes
  height:calc(100vh - 30px), maar verderop in dezelfde band staat:
    .navbar.menu-open .menu{ top:0; height: auto; border-radius:0 0 20px 20px; }
  Die height:auto laat het vak met de inhoud meegroeien. Voor het GEWONE menu is
  dat precies goed (een korte lijst hoort geen volle witte pagina te zijn), maar
  in het subpaneel is de inhoud veel hoger dan het scherm. De overflow-y:auto uit
  de basisregel stond er al en deed niets: overflow kan pas scrollen als er een
  grens is, en met height:auto is die er niet.
  FIX: max-height:100vh erbij (met max-height:100dvh eronder voor de adresbalk
  van mobiele browsers; vh blijft de terugval). height:auto blijft staan, dus het
  korte menu gedraagt zich precies zoals voorheen - nagemeten 581px, geen
  scrollbalk - en alleen het subpaneel wordt begrensd en gaat scrollen.
  GEMETEN, voor -> na op 375x812: hoogte 1048 -> 812, scrollHeight 1048,
  scrollbaar nee -> ja, en scrollTop bereikt echt 236 (dus niet alleen de maten
  kloppen, er wordt ook werkelijk gescrold). Op 375x667 idem met 381px scroll.
  ALLEEN DE ≤520-BAND WAS STUK. De band 521-767 heeft op dezelfde plek
  height:100vh staan en was dus altijd al begrensd - nagemeten op 640x760:
  760 zichtbaar, 996 inhoud, scrollt. Desktop is per constructie niet geraakt
  (de regel staat in @media max-width:520px); op 1024 meet de drawer nog steeds
  max-height 628 = calc(100vh - 140px), onveranderd.
  GECONTROLEERD OP OVERLAP: bij volledig doorscrollen staat de knop "Bekijk
  collectie" 61px onder het laatste soktype, dus er valt niets achter weg. LET
  OP bij het nakijken: op een screenshot MIDDEN in de scroll lijkt de knop over
  een productnaam te vallen - dat is inhoud die erlangs schuift, niet een
  overlap. Meet bij volledige scroll, niet halverwege.


  EERSTE KEUZE VAN EEN KEUZEVELD BLEEF OVERAL NEDERLANDS (2026-10-06, melding
  Kulwant met een schermafbeelding van /offerte/ stap 1 waarop "Regulier" rood
  omcirkeld staat: "translation not working on this").
  HET LAG AAN ONZE EIGEN CODE, niet aan TranslatePress. inc/formulier-talen.php
  vertaalt de VELDLABELS uit onze eigen kaart (sokkies_form_labels) en zet er
  daarna data-no-translation op, zodat TP die vertaalde tekst niet nog een keer
  als bronstring oppakt - de reden staat al in het blok erboven ("Province"
  werd anders "County"). Maar bij een KEUZEVELD staat het veldlabel in een
  <legend> en niet in een <label>. Het eerste <label>-blok dat de regex vindt
  is dus de EERSTE KEUZE. Daar valt niets te vervangen, en toch kreeg dat label
  de markering - waarmee we TP opdroegen juist die ene kaart met rust te laten.
  Vandaar "Regulier" naast "Sports", "Bamboo", "Christmas".
  HET WAS NOOIT HET WOORD: het is altijd de eerste keuze van zo'n veld,
  ongeacht welke dat is. Het woordenboek had de vertaling gewoon staan -
  nagemeten via de query-component van TP zelf: Regular / Regulaer / Normal.
  FIX: alleen markeren als er ook echt iets vertaald is. Een vlag erbij, de
  rest van het filter ongemoeid.
  GEVERIFIEERD dat de dubbelvertaling NIET terugkomt (daar is het attribuut
  immers voor): de veldlabels komen nog steeds uit onze kaart en precies een
  keer - Firmenname / Postleitzahl / Hausnummer, en Province / Provinz /
  Province zonder "County". Offerte en sample in nl/en/de/fr 200, 0 PHP-fouten.
  VIER FOUTE WOORDEN DIE DAARBIJ BOVENKWAMEN (woordenboek, dus database):
    de 'Werk'             stond op 'Werk'                 -> 'Arbeit'
    de 'Zorg'             stond op 'Sorge' (bezorgdheid)  -> 'Pflege'
    fr 'Zorg'             stond op 'Zorg'                 -> 'Soin'
    de 'Reguliere sokken' stond op 'Regulierende Socken'  -> 'Regulaere Socken'
    fr 'Zorgsokken'       stond op 'Chaussettes de zorg'  -> 'Chaussettes de soin'
  De bewoording is niet verzonnen: het sampleformulier gebruikte al
  Arbeitssocken en Pflegesocken, dus dat is aangehouden.
  LET OP: 'Werk' en 'Zorg' zijn LOSSE woorden in het woordenboek. Hun vertaling
  geldt overal waar die string op zichzelf staat, niet alleen op deze kaartjes.

  MERKNAAM WERD VERTAALD (2026-10-06, feedbacklijst via Rick/Lennart, 109
  rijen). De lijst noemde 20 meta titles waarin "Sokkies" als gewoon woord was
  vertaald ("Contact - Socken", "Sample requests - Socks"). GEMETEN voordat er
  iets gebeurde: het waren er 251 - 103 en_GB, 67 de_DE, 81 fr_FR - van
  paginatitels tot lopende tekst ("Team Socks") en zelfs "Sokki-Handschuhe"
  (= handschoenen).
  TWEE SPOREN, en dat onderscheid is het belangrijkste van deze ronde:
  (1) DE OORZAAK, IN CODE EN DUS MEEDEPLOYEND: functions.php haakt nu op
      trp_exclude_words_from_automatic_translation en zet 'Sokkies' op die
      lijst. TranslatePress vervangt zulke woorden door een plaatshouder
      voordat de zin naar de vertaalmachine gaat en zet ze daarna onvertaald
      terug (class-machine-translator.php r580 en r616). Zo kan de merknaam
      bij een volgende ronde niet meer sneuvelen. BEWUST NIET via het
      TP-instellingenscherm: dat schrijft naar de database en die deployt hier
      niet mee.
  (2) DE BESTAANDE SCHADE, IN DE DATABASE: 220 titels hersteld met een
      deterministische regel - eindigt het NEDERLANDSE origineel op een
      scheidingsteken plus Sokkies, dan wordt in de vertaling alles na het
      laatste scheidingsteken 'Sokkies'. Plus de kale merkstring zelf, die de
      sitenaam overal voedt (stond op Socks/Socken/Chaussettes). Alles op
      status 2, zodat een vertaalronde het niet terugdraait.
  BEWUST NIET AUTOMATISCH: 27 strings waar het merk MIDDEN in de zin staat.
  Daar is "socks"/"Socken"/"chaussettes" vaak ook gewoon het product
  ("Sokkies socks are made from...", "nike sportsokken vs sokkies sportsokken"),
  dus een vervangregel zou echte woorden slopen. Die moeten per string.
  LES: meet de omvang voordat je een lijst afwerkt. Rijen 1-98 van de
  feedbacklijst waren na deze ene pass al klaar; alleen 99-109 was nog werk.

  WRONG-WORD-VONDSTEN NAAST HET MERK (2026-10-06, zelfde ronde). Bij het
  controleren bleken er vertalingen te staan die het verkeerde PRODUCT noemen.
  Dat is schadelijker dan een merknaam die raar oogt:
    de  'Skischuhe bedrucken...'      = skischoenen, op de skisokken-pagina
    de  'Sokki-Handschuhe | Handschuhe bedrucken...' = handschoenen, home-titel
    de  'Partys: Socken und der Kunde' = feestjes, in de algemene voorwaarden
    fr  'Un chausson de sport'         = pantoffel, in de JYSK-case
    fr  'chaussettes a motifs'         = gedessineerd, in de Frills-titel
  De meta descriptions uit rij 99-109 zijn wel hersteld (Frills in vier talen,
  Antirutsch-Socken, Unterschiedliche Socken, dépareillées, 'at Sokkies',
  'care design', 'Sanquin Blood Banks') plus drie taalfouten in diezelfde
  zinnen (Auffaelliger, une meme histoire, Fordern Sie ... an). De vijf
  hierboven staan nog open: ze stonden niet op de lijst en vragen een besluit.

  EEN SLUG ZIT OP DRIE PLEKKEN - DE VALKUIL VAN DEZE DAG (2026-10-06, drie
  rondes slugcorrecties van Kulwant).
  WIE EEN SLUG WIJZIGT MOET ALLE DRIE BIJWERKEN, anders lijkt het te werken en
  breekt het ergens anders:
    1. post_name van de post zelf
    2. {prefix}trp_slug_originals.original - TP matcht de URL-SEGMENTEN hierop
       op STRING; in die tabel staat geen post-id
    3. {prefix}trp_slug_translations.translated, per taal
  Op /opties/antislip-op-maat/ kostte dat drie pogingen: eerst de vertaalrij
  (de URL ging daarna 301 naar het fotobestand), toen de post_name (404 op een
  nieuwe slug), en pas het bijwerken van het ORIGINEEL loste het op.
  WAT DE NAAM BEZET HIELD was telkens iets onverwachts:
    - antislip-op-maat : een AFBEELDING op diezelfde pagina
      (custom-anti-slip.png, bijlage #1920) hield 'custom-anti-slip' bezet.
      Hernoemd naar custom-anti-slip-image; het bestandspad
      (_wp_attached_file) verandert daar niet van, alleen de bijlagepagina.
    - sample-request en privacy : een WEES in trp_slug_originals - de vorige
      Nederlandse slug van diezelfde pagina, die TP zelf als "(inactive)"
      toont. Bij sample-request stond de ENGELSE vertaling daarvan bovendien
      op de Nederlandse tekst ('aanvraag-voor-een-monster'), precies de naam
      die de pagina wilde. Wees plus vertalingen verwijderd.
  OUDE URL'S KRIJGEN GEEN 301: wp_old_slug_redirect vuurt niet onder de
  routering van TranslatePress - geprobeerd en gemeten op
  /nl/aanvraag-voor-een-monster-2/, daarna de meta weer weggehaald omdat hij
  niets deed. Reken er dus op dat een gewijzigde slug de oude URL dood maakt.
  BEWUST GEEN oude-slug-redirect op een naam die nu in een ANDERE taal in
  gebruik is (sample-request is nu de Engelse slug) - dan kaapt die redirect
  juist de pagina die je net goed hebt gezet. Precies zo brak
  /en/options/custom-anti-slip/ eerder op de dag.
  OOK GEDAAN in dezelfde rondes (allemaal database): case Trouwsokken, case
  De Halm (en: the-straw -> de-halm), optie Mismatched (en/de/fr), optie
  Frills (nl: frills -> ruches), privacy (en/fr zonder -2).
  LET OP, EEN OPEN TEGENSTRIJDIGHEID: de lijst vroeg de Nederlandse slug
  'frills' te vervangen door 'ruches' (Engels woord in een NL-url), maar vroeg
  twee rijen later de omschrijving "Ruchesokken" te vervangen door "Frills
  sokken". De pagina heet nu dus /nl/opties/ruches/ en noemt het product
  "Frills". Voorgelegd, niet zelf beslist.

  WAT HIERVAN MEEDEPLOYT: alleen functions.php (merknaam-uitsluiting) en
  inc/formulier-talen.php (de eerste-keuze-fix). De slugs, de 223 herstelde
  vertalingen, de meta descriptions en de soktype-woorden zitten in de
  DATABASE en bereiken dev alleen via de WP Migrate DB-sync. Terugdraai-SQL
  per onderdeel staat in de scratchpad (slug-*, mon-*, pr-*, lijst-*, merk-*,
  desc-*, d2-*, d3-*, woord-backup.sql).

  GEUPLOAD BESTAND KWAM KAPOT UIT DE MAIL (2026-10-06, melding Kulwant met de
  beheerdersmail van een offerte en de browser erbij: "The image ... cannot be
  displayed because it contains errors").
  Gravity Forms serveert een bijlage via index.php:
  ?gf-download=...&form-id=..&field-id=..&entry-id=..&hash=..  Dat verzoek gaat
  dus door de hele WordPress-bootstrap heen, inclusief de UITVOERBUFFER van
  TranslatePress. Die parseert de respons als HTML en schrijft hem opnieuw weg.
  Op een PNG is dat fataal.
  GEMETEN, lokaal op een echte upload (3.png):
    bytes        372.875  ->  4.955
    signatuur    89504e470d0a1a0a  ->  89504e470d0a0a0d
    en 12x &amp; midden in de binaire data
  Die kapotte signatuur is exact wat de dev-server teruggaf, dus het is
  dezelfde oorzaak en geen toeval.
  WAAROM EEN PLAATJE VOOR HTML WORDT AANGEZIEN: een PNG met XMP-metadata bevat
  <x:xmpmeta> en <rdf:...>-tags. TP kijkt alleen of er tags in de respons
  staan (is_html in class-translation-render.php), niet naar de Content-Type.
  FIX in functions.php: sokkies_download_niet_vertalen() op de haak
  trp_stop_translating_page, die TranslatePress daar zelf voor heeft (eerste
  regel van translate_page). Bij een gf-download-verzoek blijft de uitvoer
  onaangeraakt.
  GEVERIFIEERD door translate_page() rechtstreeks aan te roepen: zonder de
  parameter wordt de PNG nog steeds verminkt (4.955 bytes), met de parameter
  komt hij er byte-identiek uit (372.875, signatuur goed, 0x &amp;). Pagina's
  vertalen gewoon door - nl/en/de/fr titels ongewijzigd, 0 PHP-fouten.
  LET OP: dit dekt alleen de downloadlink van Gravity Forms. Elke andere route
  die binaire data via index.php uitstuurt loopt hetzelfde risico. Een
  algemene regel op Content-Type is bewust NIET genomen: dan zou TP ook geen
  feeds of andere niet-HTML-uitvoer meer vertalen, en dat is een grotere
  ingreep dan deze melding rechtvaardigt.

  URL IN DE BEHEERDERSMAIL HAD HET TAALVOORVOEGSEL MET DE NEDERLANDSE SLUG
  (2026-10-06, melding Kulwant met een schermafbeelding van de mail: de regel
  URL wees naar /en/aanvraag-voor-een-monster/).
  HET TRACKINGVELD DEED NIETS FOUT: het staat in Gravity Forms op {embed_url},
  en die merge tag bouwt de URL uit $_SERVER['REQUEST_URI']
  (forms_model.php, get_current_page_url). TranslatePress heeft die op dat
  moment al herschreven naar het NEDERLANDSE pad, anders vindt WordPress de
  pagina niet. Het veld legde dus keurig vast wat er in REQUEST_URI stond.
  GEMETEN, op dev en lokaal, op allebei de formulieren en in alle talen:
    bezoeker op /en/sample-request/           -> /en/aanvraag-voor-een-monster/
    bezoeker op /de/anforderung-fur-ein-...   -> /de/aanvraag-voor-een-monster/
    bezoeker op /fr/demande-pour-un-...       -> /fr/aanvraag-voor-een-monster/
    bezoeker op /en/quote/                    -> /en/offerte/
  Alleen de Nederlandse pagina's klopten, want daar is de slug het origineel.
  FIX in inc/offerte-formulier.php: sokkies_form_url_veld() op gform_pre_render
  zet de defaultValue van het veld op de echte URL. Die komt uit
  cur_page_url( true ) van TranslatePress (dezelfde URL MET vertaalde slugs),
  met get_permalink() op het opgevraagde object als terugval en REQUEST_URI als
  laatste redmiddel.
  HET VELD WORDT HERKEND AAN defaultValue === '{embed_url}' en niet aan het
  label: een label is redactionele tekst, de merge tag is de afspraak. Zo
  werken beide formulieren zonder veld-id's in de code.
  GEVERIFIEERD met een echte inzending (uitgaande mail geblokkeerd met een
  tijdelijke mu-plugin, inzending en mu-plugin daarna verwijderd): alle 8
  combinaties van formulier x taal renderen nu hun eigen canonieke URL, de
  opgeslagen inzending bevat /en/sample-request/ en de beheerdersmail toont
  diezelfde URL.
  LET OP, NOG NIET GELIJKGETROKKEN: de EIGEN kolom source_url van Gravity Forms
  bevat nog wel het oude patroon (/en/aanvraag-voor-een-monster/). Die wordt
  door GF zelf bij het opslaan gevuld, uit dezelfde REQUEST_URI. Hij is alleen
  intern zichtbaar (inzendingenscherm) en sokkies_form_taal() leest hem om de
  mailtaal te bepalen - dat blijft goed werken, want het taalvoorvoegsel staat
  er gewoon in. BEWUST NIET AANGEPAST: source_url bijstellen raakt precies die
  taaldetectie, en dat risico weegt niet op tegen een regel die de klant niet
  ziet. Wie het alsnog wil: overnemen uit het URL-veld bij gform_entry_pre_save.

VIJF TWEAKS OP HET OFFERTEFORMULIER (2026-11-18, lijstje via Rick).
  WAT ER IS GEVRAAGD EN WAT HET IS GEWORDEN:
    1. "Upload je ontwerp" -> "Upload jouw huisstijl of ontwerp"   CODE
    2. "Jouw input" van stap 2 naar stap 1, onder het uploadveld   CODE
    3. Frills mag ook bij Sportsokken                              CMS
    4. Placeholder bij Bedrijfsnaam: "Janssen BV"                  CODE
    5. Een i-tje bij Borduren met uitleg over weven vs. borduren   CODE + CMS
  CODE WAAR HET KAN, want label, placeholder, veldvolgorde en paginanummer zijn
  alle vier INSTELLINGEN VAN GRAVITY FORMS en dus database - die deployt niet
  mee. In de formulierbouwer wijzigen betekent het op dev en op live nog een
  keer doen, met de kans dat een omgeving achterblijft. Zelfde afweging als bij
  het adresblok en de minimale afname.
  DE KLANT HOUDT HET LAATSTE WOORD: sokkies_offerte_veldteksten() hernoemt
  alleen zolang er nog exact de oude tekst staat en vult de placeholder alleen
  als het veld er nog geen heeft. Typt iemand in Gravity Forms iets eigens, dan
  blijft dat staan.
  DE VERHUIZING NAAR STAP 1 HEEFT DRIE HAKEN NODIG, en dat is hier geen
  formaliteit: Gravity Forms bewaart de ingevulde waarden PER PAGINA. Alleen het
  scherm aanpassen zou betekenen dat het veld op stap 1 staat terwijl de server
  het nog op stap 2 verwacht - en dan verdwijnt de ingevulde tekst zodra de
  bezoeker doorklikt. Ook de PLEK IN DE ARRAY moet kloppen, niet alleen het
  paginanummer: GF leest de velden op volgorde en knipt bij elk veld van het
  type 'page' een nieuwe stap af, dus een veld met pageNumber 1 dat achter die
  afbreker staat belandt alsnog op stap 2.
  HET I-TJE heeft twee bronnen: Website-instellingen > Aanvullende opties >
  "Uitleg (i-tje)" (nieuw ACF-subveld, zodat de klant de tekst zelf kan
  bijwerken en er ook bij andere opties een kan zetten) en als terugval een
  vaste tekst in sokkies_offerte_extra_uitleg_vast(). Die terugval reist WEL mee
  met een deploy, zodat het i-tje er op dev en live meteen staat; het CMS-veld
  komt daar pas met de volgende databasesync of met de hand.
  ZWAK PUNT, bewust: de koppeling gaat op de KEUZETEKST. Hernoemt iemand
  "Borduren" in Gravity Forms, dan verdwijnt het i-tje gewoon - geen foutmelding
  en geen verkeerde tekst bij een andere optie. Terugzetten gaat dan via het
  CMS-veld. Een cssClass zou steviger zijn, maar GF kent die alleen per VELD en
  niet per losse keuze.
  EEN <button> BINNEN EEN <label> IS VEILIG: de HTML-standaard zegt dat een klik
  op interactieve inhoud in een label het bijbehorende vakje niet aanvinkt.
  Gemeten en het klopt (vakje bleef uit voor en na de klik), maar de JS doet
  alsnog preventDefault - blind vertrouwen op een spec-detail is hier niet nodig.
  ZICHTBAAR OP HOVER EN FOCUS VIA CSS, zodat het ook werkt zonder JavaScript; de
  klik zet .is-open en is er voor aanraakschermen, waar hover niet bestaat.
  OP <=520px IS DE BALLON EEN BLOK ONDER DE KAART en geen zwevend vak: de
  kaarten staan daar twee per rij (167,5px op 390), en een bubbel van 260px zou
  bij de linkerkaart tot buiten het scherm steken. Dat gaat met display in
  plaats van opacity - de hover-regel uit style.css zet alleen opacity en
  visibility, dus een display:none eroverheen houdt hem dicht zonder die regel
  apart terug te draaien.
  GEVERIFIEERD, server-side en in de browser: of-input staat op stap 1 direct na
  of-upload (stap 2 houdt alleen de extra's over), label en placeholder kloppen,
  "(optioneel)" staat nog achter het nieuwe label, en een volledige inzending
  (mail geblokkeerd met een tijdelijke mu-plugin) bevat de waarde van Jouw input
  - ook na heen en weer bladeren door alle drie de stappen. Frills verschijnt nu
  bij Sport terwijl "Antislip op maat" daar verborgen blijft. Het i-tje: open,
  dicht, buiten klikken, Escape, en een klik op de kaartfoto vinkt nog gewoon
  aan. 1440 -> ballon 260x95, 9px boven de kaart, 0 h-scroll; 390 -> blok van
  147px onder de foto, rij groeit 748 -> 876, 0 h-scroll. Testinzending en
  mu-plugin daarna verwijderd (1468 echte inzendingen onaangeroerd).
  HET SAMPLEFORMULIER IS NAGEMETEN EN ONGEMOEID: 10 soktypekaarten, 0 i-knopjes,
  geen nieuw label, geen placeholder. De twee nieuwe functies zitten achter
  sokkies_is_offerte(); het i-tje alleen achter de of-extras-kaarten, en die
  heeft het sampleformulier niet.
  DE MAIL VERANDERT NIET MEE, en dat is geen vergissing: de beheerdersmelding
  gebruikt geen {all_fields} maar vaste tekst met een merge tag erachter
  ({Upload je ontwerp:3}), en die tag zoekt op het veld-ID. De mail noemt het
  veld sowieso anders dan het formulier (daar staat "Input:" tegenover "Jouw
  input"), dus dat lijkt een eigen keuze. Wil de klant het gelijk hebben, dan is
  dat de notificatietekst in Gravity Forms - database, dus per omgeving.
  TWEE MACHINEVERTALINGEN GECORRIGEERD (database, status 2 zodat een volgende
  ronde ze niet terugdraait). TranslatePress vertaalde de uitlegtekst vanzelf,
  maar met twee verkeerde woorden:
    de  "Bei der Weberei" (= de weverij als bedrijf) en "bei der Bordüre"
        (= een sierrand) -> "Beim Weben" en "beim Besticken"; ook "dein" naar
        "Ihr", want de Duitse labels van dit formulier staan op "Ihre".
    fr  "la doublure" (= de voering van een kledingstuk), twee keer, waar het
        gewoon "la chaussette" moet zijn.
  Engels was goed. Precies dezelfde klasse fout als skisokken -> Skischuhe en
  kaartjes -> Billets: machinevertaling kent het vakjargon niet, dus loop de
  kernbegrippen na zodra er nieuwe Nederlandse tekst bij komt.
  GEEN aria-label op het i-tje maar een .sokkies-sr-only-span: TranslatePress
  vertaalt zichtbare tekst wel en een attribuut niet. Gemeten: "More
  information" / "Weitere Informationen" / "Plus d'informations".
  WAT ER OP DEV EN LIVE NOG MOET (database, deployt niet mee): (1) Frills de
  soktypes Antislip, Yoga & pilates EN Sport geven op Website-instellingen >
  Aanvullende opties; (2) daar eventueel de uitleg bij Borduren invullen - zonder
  die stap toont de code zijn eigen tekst, dus het i-tje staat er sowieso.
  LOSSE VONDST: de eerste rij op Website-instellingen > Aanvullende opties heeft
  een LEGE naam met wel een foto (bijlage 256). Dat is een wees van de optie
  "Labels", die niet meer in het formulier staat; het veld is een keuzelijst uit
  Gravity Forms, dus een waarde die er niet meer is komt leeg terug. Hij doet
  niets (een rij zonder naam wordt overgeslagen) maar mag opgeruimd worden.
  LET OP BIJ HET NALEZEN: het offerteformulier heeft hier ID 31 en het sample 32
  - niet de 5/6 en 28/29 die eerder in dit document staan. Alles zoekt op titel,
  dus voor de code maakt het niet uit, maar bij handmatig speuren wel.
  MEETVALKUIL, bekend maar nu met een extra variant: een veld in een VERBORGEN
  stap meet 0 bij 0. Een eerste mobiele meting gaf keurig "position: static,
  display: block" maar breedte 0 en rijhoogte 0, omdat stap 2 nog dicht stond.
  Meet in de zichtbare stap, en zet daarbij transition:none - in het
  browserpaneel lopen transities niet door, dus een ballon die op opacity werkt
  lijkt anders eeuwig dicht.
CONFIGURATOR VERTAALBAAR - EN EEN KAPOTTE DUITSE PAGINA ONDERWEG GEVONDEN
  (2026-11-18, opdracht Kulwant na klantfeedback "de configurator is in het
  Engels, de buttons in het Nederlands").
  DRIE DINGEN GEDAAN: (1) alle tekst die ONS script zelf in de configurator
  zet komt nu uit WordPress, (2) de kleurgroepen worden herkend op SLEUTEL en
  SLUG in plaats van op de Engelse naam, (3) data-no-translation is ingeperkt
  zodat de laadtekst gewoon door TranslatePress gaat.
  WAT ER AL WERKTE EN NIET IS AANGERAAKT: de site stuurt Expivi de juiste taal
  mee (sokkies_configurator_locale geeft nl-NL/en-GB/de-DE/fr-FR, nagemeten in
  de uitgestuurde config). Dat de UI toch Engels was, komt doordat de
  vertalingen in de Expivi-catalogus niet waren ingevuld. Inmiddels doet de
  klant dat - en dat bracht het volgende aan het licht.
  DE DUITSE KLEURENSECTIE WAS VOLLEDIG WEG, en dat was geen regressie maar de
  voorspelde breuk die nu echt optrad. patternLeaf() zocht het patroonvak op
  /pattern/i in de DOM-naam; op /de/ heet dat vak sinds de vertaalronde
  "Wählen Sie das Muster". Geen treffer betekent null, en daarmee stopt de
  hele opbouw in één keer: geen markPattern, geen getRoot, geen buildGroups.
  Gemeten op /de/: 0 kleurgroepen, 0 triggers, .sk-pattern-grid afwezig,
  terwijl de 11 kleurvakken gewoon in de DOM stonden. De sub-tabs heten daar
  nu "Muster" / "Farbe des Manschettes" / "Heel Farbe" / "Toefarbe" - dus ook
  /cuff/i vond niets meer.
  HERKENNING IN DRIE STAPPEN (expivi-thema.js, tabel VAKKEN):
    1. SLEUTEL (data-xpv-key / a.key) - taalonafhankelijk, de bedoelde weg
    2. SLUG (a.slug)                  - taalonafhankelijk, bestaat al
    3. de Engelse naam                - alleen nog als laatste terugval
  Stap 2 is de reden dat het VANDAAG werkt: op de kleurattributen staan nog
  geen sleutels. Gemeten na de wijziging: /de/ toont weer "Bund, Ferse,
  Spitze" / "Anti-Rutsch" / "Musterfarben", /nl/ "Boord, Hiel, Teen" /
  "Antislip" / "Patroonkleuren", /en/ onveranderd "Cuff, Heel, Toe".
  DE SLUGS ZIJN HISTORISCH SLORDIG en staan daarom letterlijk in de tabel:
  Color 01 heeft slug 'test' en Color 04 'color-4'. Het nummer wordt dus niet
  uit de slug gerekend. Calf 1 heeft slug 'sport-socks-calf-2' - een slug zegt
  niets over wat het is, alleen DAT het hetzelfde blijft.
  WAT DE KLANT NOG MOET DOEN IN EXPIVI (Producten > Configure > Attributes,
  veld "Key"): sk-cuff-color, sk-heel-color, sk-toe-color, sk-antislip-color,
  sk-pattern, sk-color-01 t/m sk-color-06. Zolang die leeg zijn draait alles
  op de slug; dat werkt, maar een slug kan iemand nog wijzigen en een sleutel
  is er expliciet voor bedoeld. De vier logo-zones hadden al een sleutel
  (sk-logo-calf-1/2, sk-logo-footbed-1/2) - die worden nu ook gebruikt om de
  tweede uploadkaart per zone te verbergen, wat eerst op "calf 2"/"footbed 2"
  in de tekst ging.
  DE SUB-TAB WORDT ONTHOUDEN i.p.v. op de knoptekst gezocht. Als een kleurvak
  zichtbaar is, is de actieve tab per definitie de zijne; die index leggen we
  vast en gebruiken we om een ingeklapt paneel open te klikken. De oude
  tekstzoektocht blijft als terugval voor de allereerste keer.
  VUE VERVANGT ZIJN MOUNTPUNT - DE VALKUIL DIE ME EEN RONDE KOSTTE. Eerst zette
  ik data-no-translation op #expivi-viewer / #expivi-price / #expivi-options,
  zodat de twee knoppen eromheen wél vertaald zouden worden. Dat leek te
  werken, maar op /en/ stond er even later weer "Cuff, Very, Yes" in de
  kleurkop. Oorzaak: de optie-app mount op #expivi-options en VERVANGT dat
  element - gemeten na het laden bestaat #expivi-options niet meer, en dus ook
  het attribuut niet. De Expivi-DOM lag daarmee weer open voor de
  DOM-detectie van TranslatePress. Het attribuut hoort op de KLASSEWIKKELS
  .expivi-viewer en .expivi-options; die blijven staan. #expivi-viewer bleef
  overigens wél bestaan - de viewer mount anders dan de optie-app, dus aan één
  van de twee testen heb je niets.
  GEVOLG DAARVAN: de twee knoppen staan ín die wikkel en vallen dus ook buiten
  TranslatePress. Ze halen hun tekst nu uit dezelfde tabel als de rest
  (knopPdf / knopOfferte). Eén bron voor de hele configurator, en geen
  machinevertaling die bij de Expivi-DOM kan komen. Alleen de LAADTEKST staat
  buiten de wikkels en loopt wel gewoon via TranslatePress - nagemeten:
  "Configurator laden" / "Loading configurator" / "Konfigurator laden" /
  "Chargement du configurateur".
  DE TEKSTEN STAAN IN PHP (sokkies_configurator_teksten, 27 sleutels x 4
  talen), zelfde opzet als inc/formulier-talen.php. Het Engels is 1-op-1 wat
  er stond, inclusief de hoofdletters van "Cuff, Heel, Toe" en "Pattern
  Colors", zodat de Engelse pagina niet verandert. LET OP: de Nederlandse,
  Duitse en Franse woorden zijn door mij gekozen, niet door de klant
  aangeleverd - boord/hiel/teen, Bund/Ferse/Spitze, bord/talon/pointe.
  EEN TEKST DIE IN CSS ZAT ("Recommended files: PNG, JPG") loopt nu via een
  eigen eigenschap: content: var(--sk-rec-files, "...") en expivi-thema.js zet
  die met JSON.stringify (CSS wil de aanhalingstekens in de waarde). De
  Engelse zin blijft als terugval in de CSS staan.
  TWEE EIGEN BUGS ONDERWEG, allebei gevonden door te meten en niet door te
  kijken:
    - het inline-blok bij prf.js deed window.SOKKIES_CONFIGURATOR = {...} en
      WISTE daarmee de teksten die het blok vlak daarvoor had gezet (de thema-
      enqueue staat eerder in de rij). Nu per eigenschap.
    - de titel van een kleurtrigger werd alleen bij het AANMAKEN gezet, en op
      dat moment is de attribuutkaart (id -> key/slug) vaak nog niet binnen.
      Gemeten op /nl/: "Color 01" in plaats van "Kleur 01". De titel wordt nu
      elke tick bijgewerkt en de klikhandler leest hem op klikmoment i.p.v.
      uit de closure.
  TWEE MACHINEVERTALINGEN GECORRIGEERD (database, status 2): het Frans maakte
  van "Bekijk je ontwerp (PDF)" -> "Consultez votre projet (PDF)" (projet = een
  project, niet een sok-ontwerp) en het Duits "Sehen Sie sich Ihr Design an
  (PDF)" - correct maar lang voor een knop. Nu "Voir votre design (PDF)" en
  "Ihr Design ansehen (PDF)".
  DE DUITSE VERTALINGEN IN EXPIVI ZELF ZIJN ZWAK en dat is klantwerk, geen
  code: "Farbe des Manschettes" (moet Bundfarbe of Farbe der Manschette zijn),
  "Heel Farbe" (half Engels) en "Toefarbe". Voorleggen.
  DIT BESTAND IS NIET LANGER EEN LETTERLIJKE KOPIE. De kop van
  expivi-thema.js zei "niet met de hand bewerken"; daar staat nu in wat er is
  veranderd en hoe je het terugvindt: grep SOKKIES-AANPASSING. Haalt iemand
  een nieuwe versie van het Expivi-thema op, dan moeten die aanpassingen
  opnieuw.
  NIET GEVERIFIEERD, EERLIJK VASTGELEGD: de weergave op 390px. Het
  browserpaneel paste de mobiele breedte niet toe op de layout (innerWidth
  bleef 1500 terwijl clientWidth 375 was, ook na herladen), en headless Chrome
  rendert de pagina hier ONGESTYLED omdat de gecombineerde CSS van LiteSpeed
  opnieuw kapot is - gemeten: 604250 bytes met 427 NUL-bytes en 6800 { tegen
  6844 }. Dat is exact hetzelfde euvel als eerder vandaag beschreven; de
  combine-instellingen staan lokaal weer op 1 (optm-css_comb, optm-js_comb,
  optm-*_comb_ext_inl). Bewust niet opnieuw uitgezet: het is een
  database-instelling die via WP Migrate DB naar dev kan reizen. De wijziging
  zelf raakt geen enkele layoutregel - alleen teksten en één content:-waarde -
  dus het risico is beperkt tot langere vertalingen die anders afbreken. De
  langste zijn "Zum Hochladen klicken oder hierher ziehen" en "Cliquez pour
  téléverser ou glissez-déposez"; op desktop eindigt de breedste knoppenrij op
  x=224 binnen de optiekolom.
  GEVERIFIEERD WEL: nl/en/de/fr alle vier de knoppen en de laadtekst,
  nl/en/de de volledige kleurensectie met groepen en triggers, de
  plaatsingsrij en het sleepvlak in nl en de, 0 console-errors, en
  node --check op beide JS-bestanden.

HET ONTWERP UIT DE CONFIGURATOR: ZICHTBAAR, TERUG TE HALEN EN MET ZICHTBARE
  WACHTTIJD (2026-11-18, drie klantmeldingen over dezelfde overgang van de
  configurator naar het offerteformulier).
  WAT ER GEMELD WERD: (1) "als je doorklikt naar vraag dit ontwerp aan is niet
  duidelijk dat het document er meteen in zit", (2) "klik je hem per ongeluk
  weg, ben je hem dan kwijt?" en (3) "het opmaken van de PDF duurt erg lang,
  daardoor denk je dat het niet werkt en klik je misschien weg".
  (1) ER WAS ALLEEN EEN FOUTMELDING. offerte-bijlage.js zette het bestand stil
  in het uploadveld; er bestond wel een regel voor het geval het MISLUKTE, maar
  niets voor het geval het lukte. Het veld heet bovendien "(optioneel)", dus
  een bestand dat de bezoeker niet zelf koos leest als iets wat er toevallig
  staat. Nu een regel boven het sleepvlak met een groen vinkje: "Je ontwerp uit
  de configurator is toegevoegd." Zelfde plek, zelfde opbouw en zelfde
  role="status" als de foutmelding - die twee sluiten elkaar uit.
  DE BESTANDSNAAM DOET MEE: van sokkies-ontwerp.pdf naar
  ontwerp-uit-configurator.pdf. In de bestandenlijst van het formulier is dat
  het enige wat de bezoeker leest, dus de naam mag het zelf uitleggen. Bewust
  niet vertaald - een bestandsnaam is geen zin.
  (2) HET ANTWOORD WAS JA, EN DAT IS NU NEE. De PDF werd uit sessionStorage
  gewist zodra hij geplaatst was, zodat een volgende pagina hem niet nog eens
  zou toevoegen. Hij blijft nu staan zolang het tabblad leeft. Dubbel
  toevoegen is op een andere manier afgedekt: er wordt alleen geplaatst als het
  veld LEEG is.
  DE BRON VOOR "IS HET VELD LEEG" IS HET VERBORGEN VELD VAN GRAVITY FORMS
  (#gform_uploaded_files_<formulier>), niet de zichtbare lijst. GF werkt dat
  veld ook bij als de bezoeker iets weghaalt (gravityforms.js,
  gformDeleteUploadedFile r709-734) - de lijst eromheen is opmaak. Een lichte
  lus van een seconde kijkt of de telling van 1 naar 0 gaat en zet dan de knop
  "Ontwerp opnieuw toevoegen" onder het label; die lus stopt zodra er geen
  ontwerp meer in de opslag staat. GEEN EVENT: Gravity Forms kondigt een
  verwijdering nergens aan, het herschrijft alleen dat veld.
  OPRUIMEN GEBEURT OP DE BEDANKPAGINA. Daar stond al een scriptje dat de
  sokkies-formulier-*-sleutels wist (gform_confirmation_loaded vuurt niet bij
  een doorverwijzing); sokkies-ontwerp-* gaat nu mee. Wie daar komt is klaar.
  (3) DE WACHTTIJD IS NIET KORTER GEWORDEN, WEL ZICHTBAAR. Waar hij zit, staat
  vast: vijf stappen, waarvan stap 4 elke 1,5 seconde bij Expivi vraagt of de
  render klaar is (prf.js:99). Dat rendert op HUN servers; daar kunnen wij
  niets aan doen.
  WAT ER WEL AAN TE DOEN WAS: de PDF-knop opende meteen een NIEUW TABBLAD en
  liet dat vijftien tot twintig seconden leeg - en een leeg tabblad leest als
  "stuk". Dat tabblad moet wel meteen open (een window.open na een await vangt
  de popupblokkering weg), dus er wordt nu een echte wachtpagina in geschreven:
  titel, dezelfde stapteller als op de knop, en "Dit duurt ongeveer vijftien
  seconden." Mislukt het, dan wordt het tabblad NIET meer gesloten maar krijgt
  het een zin - een tabblad dat vanzelf verdwijnt is verwarrender.
  De offerteknop houdt de bezoeker op de pagina en krijgt een overlay met
  dezelfde drie regels plus "Daarna ga je automatisch door naar het
  offerteformulier". Geen dialog en geen focusval: er valt niets te kiezen,
  het is een melding (role="status", aria-live).
  ZES NIEUWE TEKSTSLEUTELS in sokkies_configurator_teksten (ontwerpGelukt,
  ontwerpHerstel, bezigTitel, bezigDuur, bezigDoor, bezigMislukt). De hele
  tabel gaat nu OOK naar de offertepagina - dat is een regel en voorkomt dat
  er per zin een eigen eigenschap bij moet, zoals bij ontwerpMelding.
  LET OP: de Nederlandse, Duitse en Franse formuleringen zijn door mij
  gekozen, niet door de klant aangeleverd.
  WAT ER NIET IS GEDAAN, en bewust: de wachttijd UIT het pad van de bezoeker
  halen. Dat kan - stap 1 (saveConfiguration) is het enige dat de viewer nodig
  heeft, de rest zijn gewone API-aanroepen met het viewertoken, en dat token
  staat gewoon op window.expivi (nagemeten: 984 tekens). Je kunt dus meteen
  doorgaan naar het formulier en de PDF op de achtergrond afmaken terwijl de
  bezoeker invult. Twee dingen moeten daarvoor eerst gemeten worden: hoe groot
  de configuratie is (met een geupload logo erin kan sessionStorage te klein
  zijn) en wat er moet gebeuren als iemand sneller klaar is dan de PDF.
  GEVERIFIEERD MET EEN ECHTE RUN op /nl/offerte/ en /nl/configurator/:
    - klik op "Vraag dit ontwerp aan" -> overlay verschijnt, teller loopt
      (3/5 na 2,5 s), na afloop staat de bezoeker op /nl/offerte/ met het
      ECHTE ontwerp in het veld (uploaded_filename ontwerp-uit-configurator.pdf)
      en de bevestigingsregel erboven; overlay weg, 0 console-errors.
    - bestand weghalen met de eigen verwijderknop van GF -> verborgen veld
      {"input_3":[]}, bevestiging weg, "Ontwerp opnieuw toevoegen" verschijnt.
    - op die knop klikken -> bestand staat er weer in (nieuw temp-bestand),
      bevestiging terug, knop weg.
    - de wachtpagina in het tabblad los getest via een iframe: titel, stap,
      duur en ring staan er, en skTabFout() vervangt de stap door de zin en
      verbergt de ring.
  DRIE MEETVALKUILEN, waarvan twee nieuw:
    - HET BROWSERPANEEL WAS VERBORGEN: innerWidth en clientWidth gaven allebei
      0, en dus klopte geen enkele maat (een kaart "mat" 56x528). Staat al
      langer in dit document, maar nu met het signaal erbij: meet eerst
      innerWidth en stop als die 0 is.
    - HEADLESS CHROME HONOREERT --window-size=390 HIER NIET. De pagina lijkt
      dan rechts afgekapt en de layout is gewoon breder; ik had daardoor bijna
      een overloop "gefixt" die er niet was. Wat wel werkt: een wrapperpagina
      met <iframe width="390">, want media queries binnen een iframe volgen de
      iframebreedte. Op die manier gemeten past de overlay netjes met 20px
      lucht aan weerszijden.
    - DE GECOMBINEERDE CSS VAN LITESPEED IS LOKAAL WEER KAPOT, derde keer met
      cijfers: 605.790 bytes, 430 NUL-bytes, 6826 { tegen 6867 }. De browser
      stopt met parsen en houdt 326 regels over voor de HELE site, dus niets
      is zo opgemaakt als het hoort. De combine-instellingen stonden weer op
      1. Bewust niet opnieuw uitgezet (database, kan via WP Migrate DB naar
      dev reizen); in plaats daarvan is de opmaak los geverifieerd met een
      testpagina die de echte CSS-bestanden inlaadt. Wie hier tegenaan loopt:
      kijk eerst of document.styleSheets[0].cssRules.length klopt.
  CORRECTIE NOG DEZELFDE DAG - DE BEVESTIGING KWAM TE VROEG (melding Kulwant
  met een schermafbeelding: de regel "Je ontwerp uit de configurator is
  toegevoegd" stond er, maar het vak eronder was leeg).
  OORZAAK: addFile() is GEEN upload. Het zet het bestand in de wachtrij van
  plupload; Gravity Forms uploadt het daarna en vult pas dan het verborgen
  veld. Ik meldde meteen na addFile(), dus de bevestiging liep vooruit op de
  werkelijkheid. Nagemeten met een lus van 300 ms: op 300 ms stond de melding
  er al terwijl de telling nog 0 was; het bestand landde pas op ~1800 ms. Bij
  een groter ontwerp of een tragere verbinding is dat gat navenant langer, en
  dan staat er een bevestiging boven een leeg vak - erger dan helemaal geen
  bevestiging, want het is niet waar.
  OPGELOST: wachtOpBestand() kijkt elke 300 ms tot ONS bestand echt in het
  verborgen veld staat en meldt dan pas. Gemeten na de wijziging: melding en
  bestand verschijnen samen op 2100 ms. Blijft het achttien seconden uit, dan
  volgt de bestaande foutregel plus de herstelknop - stil mislukken mag niet.
  OP DE NAAM EN NIET OP DE TELLING: haalt de bezoeker ons ontwerp weg en zet
  hij er zijn eigen bestand voor in de plaats, dan is de telling weer 1 maar
  klopt "je ontwerp uit de configurator is toegevoegd" niet. onsBestandAanwezig()
  vergelijkt daarom uploaded_filename met de naam uit de opslag.
  BIJVANGST uit diezelfde omzetting: de bevestiging komt nu ook TERUG na een
  stapwissel. Gravity Forms rendert stap 1 opnieuw als je van stap 2 terugkomt,
  waardoor onze regel verdween terwijl het bestand er gewoon stond. De
  bewaaklus zet hem terug. Nagemeten: stap 1 -> 2 -> 1 houdt het bestand (1) en
  de regel staat er weer.
  LES: een bevestiging hoort aan de UITKOMST te hangen, niet aan het feit dat
  je de opdracht hebt gegeven. Hier was dat een verschil van anderhalve
  seconde, en precies daarin keek de klant.
  LOSSE VONDST, NIET GEFIXT EN NIET VAN DEZE WIJZIGING: het gekozen SOKMODEL
  komt niet meer mee naar het formulier. sokkies_configurator_soktype_kaart()
  is gesleuteld op de waardenamen van Expivi (RegularSocks, SportSocks,
  AntiSlipSocks...), en de klant heeft precies die namen inmiddels vertaald:
  de eerste drie heten daar nu "Reguliere", "Sport" en "Antislip". Die matchen
  dus niet meer; CyclingSocks en WorkSocks nog wel, want die zijn onvertaald.
  Gemeten: na een echte run stond er 0 soktype aangevinkt op /offerte/.
  Dezelfde klasse fout als de kleurgroepen van vanochtend, en dezelfde
  oplossing: de waarden hebben GEEN key (nagemeten, alle zes null), dus of de
  klant vult die in, of we matchen met de woordvergelijking die het thema al
  heeft (sokkies_soktype_zelfde / sokkies_kaartfoto_kies). Apart oppakken.

## MULTI-MACHINE (2026-08-21): twee ontwikkelmachines delen deze map
## via DROPBOX (Kulwant + collega met Claude Cowork). Afspraken:
## (1) wp-config.php kiest het DB-wachtwoord per hostnaam
## (Kulwants-MacBook-Pro.local = root/root, anders root zonder
## wachtwoord) — NIET terugzetten naar een vaste waarde.
## (2) Content leeft in de LIVE database (dev.studioubique.com);
## lokale databases zijn wegwerp-sandboxen per machine. NOOIT een
## lokale DB naar live pushen.
## (3) Dropbox + git = risico: lege .git/rebase-merge-husks (leeg =
## weggooien vóór pull) en conflict-copies bij gelijktijdige edits —
## coördineer wie wanneer themabestanden bewerkt; aanbevolen eindstand:
## collega werkt vanuit een eigen git-clone buiten Dropbox (SETUP.md).
## (4) Fixes: reproduceren → fixen → band+mobiel (390) verifiëren →
## commit/push (CI deployt automatisch) → live verifiëren.

Static marketing site for Sokkies (sokkies.nl), a Dutch B2B custom-printed-socks company.
All content is Dutch. No build system, no framework, no backend — plain HTML/CSS/JS.
This front-end will later be converted into a WordPress theme (CMS integration is a future
phase); keep markup section-based and self-contained so sections map cleanly to template parts.

## Stack & workflow

- Plain HTML pages in the project root; assets under `assets/`.
- Swiper 11 loaded from jsDelivr CDN on every page (except `sitemap.html`).
- Fonts: Roc Grotesk via Adobe Typekit (`use.typekit.net/eru5btu.css`); the self-hosted
  versions in `assets/fonts/` are currently unused (their `@font-face` rules are commented
  out in style.css). Juniper Bay (decorative) is the only active self-hosted font.
- Dev preview: VS Code Live Preview extension (default page is `Collectie.html`,
  set in `.vscode/settings.json`). No server or install step needed — just open a page.
- `offerte.zip` is a delivery snapshot of the site; don't edit it, regenerate it when
  a new handoff package is needed.

## File layout

- Pages (root): `home.html`, `collectie.html` (HERNOEMD 2026-08-13, was
  Collectie.html met hoofdletter — alle 61 links in 22 bestanden incl.
  .vscode/settings.json zijn mee; let op op case-sensitive hosting),
  `product-detail.html`, `configurator.html`, `werkwijze.html`, `offerte.html`,
  `sample-request.html`, `bedankt.html`, `reviews-en-cases.html`,
  `reviews-en-cases-detail.html`, `sitemap.html`.
- New pages (post-handover; hun CSS staat in de "NIEUWE PAGINA'S"-sectie
  achterin style.css — voorheen stylen.css, samengevoegd 2026-08-12):
  `toepassingen.html` (Use cases),
  `veelgestelde-vragen.html` (FAQ, page-scope class `.faq-page`),
  `over-ons.html` (About us, page-scope class `.over-ons`),
  `duurzaamheid.html` (Sustainability, page-scope class `.duurzaamheid`),
  `partners.html` (Partners, page-scope class `.partners`),
  `downloads.html` (Downloads, page-scope class `.downloads`),
  `contact.html` (Contact, page-scope class `.contact` — mini-footer i.p.v. volledige footer),
  `juridisch.html` (Juridisch-TEMPLATE voor voorwaarden/privacy/cookies e.d.,
  page-scope class `.juridisch`),
  `404.html` (Pagina niet gevonden, page-scope class `.error-404`),
  `waarom-sokkies.html` (Why Sokkies, page-scope class `.waarom-sokkies`).
- `sitemap.html` is the master page inventory — add new pages to it.
- `assets/css/style.css` — ALL base styles (~8,400 lines). No media queries in here.
  Achterin staat de sectie "NIEUWE PAGINA'S" (banner-comment): de VOLLEDIGE
  voormalige stylen.css, samengevoegd op 2026-08-12 (verzoek Kulwant; hij nam
  zelf vooraf een backup, stylen.css is daarna verwijderd en de `<link>` is van
  alle 11 nieuwe pagina's af). ALLE pagina's laden nu style.css → responsive.css.
  Cascade-volgorde is identiek aan vóór de merge (de sectie stond altijd al ná
  de basis en vóór responsive.css); geverifieerd met golden-master
  computed-style-diff: 22 pagina's × 1920/390 = 0 verschillen, en een
  selector-scan (alle 364 ex-stylen-selectors matchen NIETS op de 11 oude
  pagina's — geen leak). Nieuwe regels voor nieuwe pagina's schrijf je nu in
  die sectie (zelfde per-pagina-commentaarblokken; bovenin de sectie staat het
  gedeelde blok "Nieuwe pagina's — gedeelde regels" met breadcrumb-clearance,
  haak-pijl-links, placeholder-chips en input-basis).
- `assets/css/responsive.css` — ALL media queries, grouped by breakpoint.
  Because responsive.css loads last, when a new page reuses an EXISTING class,
  override it in the "NIEUWE PAGINA'S"-sectie with a page-scoped selector
  (e.g. `.newpage .promises`) so responsive.css can't win the tie on equal
  specificity — die regel geldt onveranderd na de merge.
- `assets/js/custom.js` — ALL JavaScript for every page, one file.
- `assets/media/` — images/SVGs. `assets/fonts/` — self-hosted fonts (mostly inactive).

## Conventions (follow these — the whole codebase is consistent with them)

### Shared chrome is copy-pasted, not included
The topbar, header/navbar, mega-menu, and footer are duplicated in every page file.
Any change to them must be replicated across ALL pages (offerte/sample-request/bedankt
use a shorter "mini-footer" variant; sitemap.html has no chrome at all).
Active menu-item (2026-07-24): de `li.menu-link` van de huidige pagina krijgt de class
`active` (coral via `.menu .menu-link.active > a` in style.css). Gezet op Collectie +
product-detail (Sokkencollectie), configurator, werkwijze en over-ons; overige pagina's
hebben (nog) geen eenduidig menu-item.

### CSS
- GEEN classes op content-elementen (sinds 2026-07-27, CMS/ACF-regel): `h1`–`h6`,
  `p`, `ul`, `ol` en `li` krijgen NOOIT een class — de WYSIWYG-output van de klant
  heeft die ook niet. Style ze via de parent: `.sectie h2{...}`, `.kaart p{...}`.
  Bij twee gelijke tags met verschillende stijl onder één parent: gebruik een
  extra wrapper-div met class, een child-combinator (`.panel > .container > p`)
  of structurele selectors (`:first-of-type`, `:nth-of-type(2)` — alleen in
  template-gecodeerde widgets zoals de staffel/formulieren, nooit in vrije
  contentgebieden). UITZONDERINGEN (bewust behouden, chrome/JS-gekoppeld):
  nav/mega/lang/dropdown (`.menu`, `.menu-link`, `.has-mega`, `.lang-list`,
  `.lang-option`, `.dropdown-list`, `.dropdown-option`, `.nav-burger`,
  `.mega-back`, `.mega-mob-title`, `.menu-home`, `.menu-prijzen`), stepper
  (`.stepper`, `.stepper-item`), state-classes (`.active`, `.is-active`,
  `.is-open`, `.is-done`) en het JS-hook `.dz-certs-menu`.
- Design tokens live in `:root` at the top of style.css — always use the variables:
  `--coral` #FA4B46, `--yellow` #FAE16E, `--light-beige` #F0E6DC, `--light-cyan` #AEDEE6,
  `--dark`, `--text`, `--blue`, `--green`, `--pink`; fonts `--roc-grotesk`,
  `--roc-grotesk-condensed` (headings/uppercase), `--juniper-bay` (accents).
- style.css is organized as commented section blocks, with a large block per page near
  the end. New page or section styles go in a new commented block at the end of style.css.
- Responsive overrides go in responsive.css under the matching breakpoint block.
  Breakpoints used: 2000 / 1680 / 1550 / 1300 / 1024 (tablet range 769–1024) / 768 / 520.
- Class naming: bespoke semantic prefixes per section (`.quote-*`, `.conf-*`, `.case-*`,
  `.prod-*`, `.thanks-*`, `.calc-*`, `.staffel-*` …). No utility classes, no Tailwind/Bootstrap.
- Containers: `.container` (1720px) and `.container-md` (1430px).

### JavaScript
- custom.js is a series of IIFEs, one per feature, each starting with an element-existence
  guard so the single file safely serves every page. Add new features as new guarded
  IIFEs — never assume a page. SINDS de code-audit van 2026-07-27 zijn alle inits
  MULTI-INSTANCE en sectie-gescoped (ACF-klaar): patroon is
  `document.querySelectorAll('.x-swiper').forEach((el) => { const section =
  el.closest('.x-section') || document; ... })` met nav-knoppen/tabs/filters via
  `section.querySelector(...)` — een sectie kan dus vaker op één pagina staan.
  Volg dit patroon voor nieuwe features (nooit een kaal `document.querySelector`
  + single `new Swiper` meer).
- Vanilla JS only — no jQuery. Sliders are Swiper 11; reuse the existing patterns
  (`verticalMarquee()` helper for vertical marquees, fade + crossFade for case sliders).
- All form submits are intentionally stubbed (`preventDefault()` + `alert()`); real
  endpoints arrive with the WordPress phase. Keep the stubs until then.
- The price calculator's pricing matrix lives in the `TIERS` object in custom.js
  (10 sock types × 7 quantity tiers) — this is the single source of truth for prices
  shown on home/Collectie/werkwijze calculators.

## Status new pages (updated 2026-07-24)

- `toepassingen.html` — DONE. All sections built from XD; Kulwant added own bg-shape
  images (`uc-*.png` in media) and tuned spacing in stylen.css. Floating promo-card
  (`.promo-float`, reusable) bottom-left with `fleurop_mollie_kerst.png`.
  LET OP (2026-07-27, homepage-test): de promo-float staat nu OOK op home.html
  (XD toont hem daar) en de component-CSS is daarom VERHUISD van stylen.css naar
  style.css (laadt op alle pagina's; stylen heeft een pointer-comment). Nieuwe
  pagina's met de kaart: gewoon de markup kopiëren — CSS/JS zijn overal geladen.
- `veelgestelde-vragen.html` — DONE. Hero + live zoekfilter, 6 categoriegroepen met
  chips (scroll-to), accordion (open item heeft lijn onder de vraag), standaard slot-CTA
  met contactregel (`.cta-final-row`). LET OP: 13 van de 14 FAQ-antwoorden zijn door
  Claude geschreven concepten — nog reviewen/vervangen door echte antwoorden.
- `over-ons.html` — ALLE SECTIES GEBOUWD (2026-07-24); rest is content: foto-exports
  (slider*-placeholders), conceptteksten reviewen, en de "[Korte tekst overnemen.]"
  in de duurzaamheid-sectie. Slot-CTA = standaard `.cta-final` met eigen titel
  ("Benieuwd wat we voor je kunnen maken?"), twee knoppen (`.cta` naar offerte.html +
  `.cta-light` naar Collectie.html, rij via nieuwe `.cta-final-actions` in stylen.css)
  en met `cta-final-feet` RECHTS (eigen export `cta-foot.png`, 2026-07-24: img ná het
  panel in de DOM zodat de benen over de coral vallen; `.over-ons .cta-final-feet`
  positioneert rechts i.p.v. standaard links — de sok-doodles in de duurzaamheid-sectie
  heeft Kulwant handmatig herplaatst).
  Secties: hero (coral, gallery-slider landscape 560x420,
  stagger -25/0/-100, gradient 41%), "Hoe het begon" (checkerboard collage + tekst),
  "Door de jaren heen" tijdlijn-slider (full-bleed, eerste slide op container-rand via
  dynamische slidesOffsetBefore, 4 slides + 15% zichtbaar, 8 slides), impact/stats-sectie
  (2026-07-24: hergebruik van home's `.impact` incl. v-swiper-marquee — zelfde classes,
  custom.js pakt ze vanzelf op; zonder `.impact-features`; 2026-07-24: op verzoek
  EGAAL geel vlak (padding 100px 0, `:before` display:none — sokkenpatroon uit
  style.css uit), Kulwant voegt de shape zelf handmatig toe), en
  "Waar we voor staan" (2026-07-24: `.overons-values` + `.values-*` in stylen.css;
  op verzoek EGAAL coral vlak (padding 100px 0), shape voegt Kulwant handmatig toe
  (de tijdelijke `overons-values-shape.svg` is verwijderd);
  de `.values-img` dashed boxes zijn bewuste placeholders
  tot de icoon/foto-exports er zijn — `.values-img img`-styling staat klaar), en
  "Wat klanten zeggen" (2026-07-24: `.overons-reviews` reviews-slider op beige;
  zelfde full-bleed patroon als de tijdlijn (fractionele slidesPerView + dynamische
  slidesOffsetBefore, eigen IIFE in custom.js), sterren-SVG hergebruikt uit de topbar,
  nav-knoppen als timeline-nav; "Uit 450+ reviews" linkt naar reviews-en-cases.html;
  3 unieke quotes uit XD, 2x herhaald — checken of dit echte reviews worden), en
  "Met oog voor duurzaamheid" (2026-07-24: `.overons-duurz` — collage groot+2 klein
  (slider*-placeholders), tekstkolom met h3 + `.duurz-link` (zelfde haak-pijl als
  `.faq-more`), blauwe sok-doodles = hergebruik `sock-duddle-l.png`; de bodytekst
  eindigt in XD letterlijk op "[Korte tekst overnemen.]" — placeholder-copy; de
  link "Lees over onze duurzaamheid" wijst sinds 2026-07-24 naar duurzaamheid.html).
  Tijdlijn heeft sinds 2026-07-24 de ECHTE teksten uit XD (jaren 2025/2024/2023/2022/
  2021/2020/2019/2016 — 2019 verving concept-2018) en echte foto's
  (`timeline-img1..8.png`, in kaartvolgorde). Hero-gallery (`about-hero-img1..7.png`)
  en story-collage (`howit-img1..4.png`) hebben ook echte exports; duurzaamheid-collage
  ook (`sustain-img1..3.png`, 2026-07-24) — geen placeholder-foto's meer op de pagina
  (impact-marquee gebruikt bewust dezelfde slider*-set als home).
  Copy-check klant: 2020-kaart begint met "In 2020 zijn écht gaan knallen" —
  letterlijk uit XD overgenomen, mogelijk mist er "we" (typefout in design?).
- `duurzaamheid.html` — hero GEBOUWD (2026-07-24): breadcrumb (wit, 115px clearance),
  h1 "Hoe duurzaam (geel) zijn we nu écht?", `.dz-hero-sub` (880px, 2 regels) —
  sectieprefix voor deze pagina is `dz-*` (`duurz-*` is al van de over-ons-sectie);
  promo-float (kerst) overgenomen van toepassingen. Topbar is standaard al donker
  (geen override nodig). Certificaten-tabs GEBOUWD (2026-07-24): `.dz-certs` met
  6-taps menu links (actieve tab krijgt witte »-chevron, eigen IIFE in custom.js),
  panes met tekst + foto. LET OP: alleen tab 1 (OEKO-TEX) heeft de echte XD-tekst;
  tabs 2-6 zijn door Claude geschreven conceptteksten — reviewen/vervangen. Foto's
  in alle panes zijn slider*-placeholders (wachten op export). De witte golf-shape
  onder de sectie uit het XD voegt Kulwant handmatig toe (sectie is nu egaal coral,
  padding 0 0 130px). Daarna (2026-07-24, beide op wit): "Certificaten en keurmerken"
  (`.dz-keur`, 3 beige kaarten op `.container-md`, logo's `OEKO-TEX.png`/`GOTS.png`/
  `BSCI.png` uit media, teksten 1:1 uit XD) en "Hoe duurzaam is Sokkies nu echt?"
  (`.dz-points`: hergebruik `.story-collage` links (foto's nog slider*-placeholders),
  rechts titel + 3 genummerde punten (donkere cirkelbadges) + "Neem contact op" als
  `.cta-light` met href="#" — contactpagina bestaat nog niet).
  Slot-CTA is een eigen variant (2026-07-24): titel "Sokken met een verhaal?",
  sub "Vraag een offerte aan…", knoppen `.cta` → offerte.html + `.cta-light`
  "Neem contact op" (href="#", contactpagina bestaat nog niet); witte sectie-basis
  (`.duurzaamheid .cta-final`) en `cta-foot.png` VÓÓR het panel in de DOM zodat de
  benen achter de coral shape verdwijnen (over-ons heeft ze juist erover heen;
  de feet-CSS in stylen.css is gegroepeerd naar `.over-ons, .duurzaamheid`). `<main class="duurzaamheid">` is
  verder leeg; secties volgen uit XD. Geen actief menu-item (bestaat niet in het menu).
  Staat in sitemap.html; over-ons' "Lees over onze duurzaamheid" linkt ernaartoe.
- `partners.html` — AANGEMAAKT 2026-07-24: chrome (1:1 uit duurzaamheid.html) +
  volledige footer + hero (2026-07-24, 1:1 werkwijze-patroon: `.coll-hero` met
  donkere breadcrumb "Partner", titel "Partners en samenwerkingen" (wrapt vanzelf
  op 2 regels), partnertekst, en `ch-swiper-1/2` verticale marquees rechts —
  custom.js pakt ze vanzelf op; marquee-foto's sinds 2026-07-25 gematcht op het XD
  vanuit bestaande media: Sokkies_FleurBoerdonk_1/2/3 (1 en 3 zijn EXACT de
  XD-foto's), Voeten-in-de-lucht, sock-img-right (zelfde VELORETTI-sok als in XD,
  andere compositie), Fleuropp_Sokkies_CocaCola, FLEUROPP_LARGE_2, slider-grid1.
  NOG EXPORTEREN uit XD: (1) VELORETTI-sok op rood racket (compositie bestaat niet
  in media), (2) antislip-zolen-foto — `anti-slip-sokken-bedrukken-2.png` bestaat
  alleen als 65x65-thumbnail, (3) teal-sokken-benen helemaal bovenin het XD.
  OTP-foto's zijn sinds 2026-07-25 echt: `op-img1/op-img2.png` (boom + boompje).
  Promo-float (kerst) staat ook op deze pagina (2026-07-24).
  "Voordelen voor partners" GEBOUWD (2026-07-24): `.pt-perks` op wit — linkse
  condensed titel + 4 beige kaarten (repeat(4,1fr), `align-items:start` zodat
  kaarten op inhoudshoogte blijven zoals in XD; teksten 1:1 uit XD);
  ≤1300 2 kolommen, ≤768 gestapeld.
  "Onze partners" GEBOUWD (2026-07-24): `.pt-partners` logo-grid (6 kolommen,
  kaarten 267x150 met lichte rand, 26 kaarten = de 10 standaard brand-logo's
  uit `media/logos/` in XD-volgorde herhaald) + filterchips (Alle/Wederverkoper/
  Evenementenbureau/Merchandisepartner/Kerstpakkettensamensteller, eigen IIFE in
  custom.js). LET OP: de categorie-toewijzing per kaart is round-robin DEMO-data —
  echte partner→categorie-mapping moet van de klant komen. De coral wig linksonder
  en gele sok rechtsonder uit het XD zijn decor voor Kulwant/volgende sectie.
  "One Tree Planted" GEBOUWD (2026-07-24): `.pt-otp` — op verzoek EGAAL coral
  (padding 100px 0; gele wig, benen-foto en sok-doodle uit XD bewust weggelaten,
  shapes voegt Kulwant toe); 2 foto's links (332/457x352 — nog slider*-placeholders,
  boom-foto's moeten nog geëxporteerd) + witte titel/tekst rechts (1:1 uit XD).
  OTP-sectie 2026-07-25: Kulwant verbouwde `.pt-otp` handmatig (padding 500px boven,
  `:before` met `official-partner-top-bg.png` = witte golf + doodles, 425px hoog);
  benen-export `off-partner-socks.png` staat er nu in als `.pt-otp-legs`
  (absoluut, right:0, natuurlijke 632px breed, ná de :before zodat de benen óver
  de witte shape vallen; pointer-events:none — top door Kulwant op -120px gezet)
  en de gele outline-doodles `off-partner-socks-2.png` als `.pt-otp-doodle`
  (top:-5px, left:40%, 340px, 2026-07-25). LET OP: de ≤1550-regel
  `.pt-otp{padding:80px 0}` stamt van vóór de shape-verbouwing en botst met de
  500px-opzet — Kulwant checkt de tablet-weergave van zijn shape zelf.
  "Veelgestelde vragen voor partners" GEBOUWD (2026-07-25): `.pt-faq` — op verzoek
  EGAAL geel (padding 100px 0; rode hoek-shape uit XD voegt Kulwant toe); 1000px
  gecentreerde kolom, hergebruik van het bestaande `.faq-item`-accordion (JS uit
  custom.js pakt het vanzelf op; eerste item staat open via `.pt-faq
  .faq-item.is-open .faq-a{max-height:none}`). LET OP: alleen vraag 1 heeft het
  echte XD-antwoord; antwoorden 2-8 zijn door Claude geschreven conceptteksten —
  reviewen/vervangen.
  "Brochure en inspiratiegids" + slot-CTA GEBOUWD (2026-07-25) — PAGINA COMPLEET.
  Downloads: `.pt-dl` op beige, `.container-md`, 2 brochure-kaarten (met bewuste
  "Image placeholder"-chips — óók zo in het XD; Download-links zijn href="#",
  er zijn nog geen PDF's) + formulier-kaart (`#partnerDownloadsForm`, stub-IIFE
  in custom.js zoals alle formulieren; coral sticker "We mailen ze meteen toe!"
  geroteerd rechtsonder). Slot-CTA = de standaard oude-pagina-variant ("Klaar om
  jouw eigen sokken te ontwerpen?", 1 gele knop naar offerte.html, beige basis,
  zonder feet — conform XD). Geen menu-item, geen actieve nav-state.
  Staat in sitemap.html. Sectieprefix t.z.t. bepalen (bijv. `pt-*`).
  LET OP: het partner-XD toont een menu ZONDER "Sokkencollectie" — waarschijnlijk
  een versimpeld artboard; wij houden de standaard chrome (checken bij twijfel).
- `downloads.html` — AANGEMAAKT 2026-07-25: chrome (1:1 uit partners.html) +
  volledige footer + hero (beige met DONKERE tekst — `.downloads`-overrides op
  `.hero-section`/`.banner-section h1`; donkere breadcrumb "Downloads" met 115px
  clearance; `.dl-hero-sub` 2 regels met bewuste <br>).
  "Download-kaarten" GEBOUWD (2026-07-25): `.dl-cards` op wit — 2x2 horizontale
  kaarten (rand var(--text), beige image-box 195px met "Image placeholder"-chip
  — óók placeholders in het XD) voor Productbrochure 2026 (Aanvragen),
  Ontwerpsjablonen (Download), Prijslijst en staffels (Bekijk meer) en Garenboek
  (Download). LET OP: alle 4 links zijn href="#" — er zijn nog geen PDF's/
  bestanden. ≤1300 1 kolom.
  Slot-CTA "Mis niets" GEBOUWD (2026-07-25) — PAGINA COMPLEET: standaard
  `.cta-final`(-panel/shape) op witte basis, titel "Mis niets" (niets geel),
  witte formulier-kaart `#dlMisNietsForm` (Naam + E-mail naast elkaar, donkere
  "Aanvragen"-knop die 24px onder de kaart uitsteekt via absolute positionering;
  stub-IIFE in custom.js). De "Aanvragen"-link van de Productbrochure-kaart
  scrollt naar `#mis-niets`; Ontwerpsjablonen/Garenboek-downloads en
  "Bekijk meer" (prijslijst) blijven `#`-stubs tot er bestanden/prijzenpagina zijn.
  NB: het XD toont "Inspiratie" onderstreept in het menu — waarschijnlijk
  hover-state in de mockup, geen active-state gezet. Staat in sitemap.html. De footer-link "Downloads & templates"
  wijst sinds 2026-07-25 op ALLE pagina's naar downloads.html (was `#`-stub).
  Sectieprefix t.z.t. bepalen (bijv. `dl-*` — let op: `.pt-dl-*` bestaat al voor
  de partners-downloadsectie).
- `contact.html` — AANGEMAAKT 2026-07-25: chrome/header + sinds 2026-07-25 de
  standaard MINI-FOOTER (1:1 uit offerte.html — zelfde variant als
  offerte/sample-request/bedankt; WhatsApp-knop daarin is een `#`-stub zoals
  op die pagina's). Hero GEBOUWD (2026-07-25): coral, witte
  breadcrumb "Contact" (115px clearance), h1 "Neem contact (geel) op",
  `.ct-hero-sub` 1 regel — sectieprefix voor deze pagina is `ct-*`.
  2026-07-25: de HELE pagina heeft één achtergrond-image (`contact-page-bg.png`,
  1920x665, coral + witte diagonaal) op `main.contact` (witte basis, center top,
  100% auto); hero-section en `.ct-contact` zijn transparant — geen losse
  sectiekleuren meer. De eerdere -90px kaart-overlap is verwijderd (verstopte de
  hero-sub); gat sub→kaart is nu 80px zoals in XD.
  Formulier-sectie GEBOUWD (2026-07-25): `.ct-contact` — witte
  formulier-kaart (1195px, rand var(--text)) met radio's (native, accent-color),
  6 velden (2 kolommen, bericht-textarea full-width), legal-regel + outline-knop
  "Liever een aanvraag?" → offerte.html + donkere submit "Stuur mijn bericht"
  (`#contactForm`, stub-IIFE in custom.js); rechts gele `.ct-direct`-kaart
  (485px) met echte tel:/wa.me/mailto-links (zelfde gegevens als de footer).
  LET OP: "voorwaarden"/"privacybeleid" in de legal-regel zijn href="#" —
  net als de footer-legal (pagina's bestaan nog niet). Witte diagonaal rechts
  uit het XD is decor/shape voor Kulwant. "Contact" heeft de `active`-state in het menu. Sinds 2026-07-25 wijzen
  ALLE Contact-links naar contact.html: nav + footer op alle pagina's én de twee
  "Neem contact op"-knoppen op duurzaamheid.html (waren `#`-stubs). Staat in
  sitemap.html. Laatste `#`-stub in het hoofdmenu is nu alleen nog "Inspiratie"
  (en "Prijzen").
- `juridisch.html` — AANGEMAAKT 2026-07-25: gedeeld TEMPLATE voor juridische
  pagina's (algemene voorwaarden, privacybeleid, cookieverklaring, …). Alleen
  chrome (1:1 uit downloads.html) + volledige footer. Hero GEBOUWD (2026-07-25,
  zelfde beige/donker-patroon als downloads): breadcrumb + h1 + `.jr-hero-date`
  ("Laatst bijgewerkt: …") — breadcrumb-label, titel en datum zijn de
  template-variabelen (nu demo: "Algemene voorwaarden" / 25 juni 2026, conform XD).
  Content-sectie GEBOUWD (2026-07-25) — TEMPLATE COMPLEET: `.jr-content` op wit,
  `.container-md` met grid 390px index-kaart (rand var(--text), "Op deze pagina:"
  ol met ankerlinks #jr-1..#jr-15, werkend) + `.jr-body` 845px (intro +
  `.jr-article`-blokken: h6 "N. Titel" + p). Inhoud = de volledige
  voorwaarden-tekst 1:1 uit XD (15 artikelen). Bij dupliceren per juridische
  pagina: index-items + artikelen vervangen. ≤1300 index boven de tekst.
  COPY-CHECK KLANT: artikel 1 noemt adres "Bijlshoek 6B, 5473 HK
  Heeswijk-Dinther" maar footer/contactpagina zeggen "De Morgenstond 45, 5473 HE"
  — welk adres klopt? Artikel 3 zegt "minimale afname van 30 paar" (relevant voor
  de bekende 30-vs-50 vraag; voorwaarden ondersteunen 30). Werkwijze t.z.t.: per
  juridische pagina dit bestand dupliceren (titel/breadcrumb/inhoud aanpassen) en
  dan de footer-legal-links ("Algemene voorwaarden"/"Cookieverklaring", nu `#`) en
  de contact-legal-regel naar de echte bestanden laten wijzen. Staat in
  sitemap.html als "Legal template".
- `404.html` — COMPLEET (2026-07-25): chrome + volledige footer + inhoud.
  `error-page-bg.png` (1920x916, wasmachine + sokken + witte curve) staat op
  `main.error-404` (witte basis, 100% auto, zelfde patroon als contact);
  `.er-hero` (transparant): coral "404" (240px), boldregel, 2 subregels,
  knoppen `.cta` → home.html + `.cta-light` → Collectie.html; `.er-links`:
  "Of ga direct naar:" met 4 outline-chips (Collectie/werkwijze/offerte/contact —
  allemaal echte links). Posities op ±10px t.o.v. XD gemeten. Geen actief
  menu-item. Staat in sitemap.html.
  NB: serverconfig (404-route) is voor de WordPress-fase.
- `waarom-sokkies.html` — AANGEMAAKT 2026-07-27: chrome (1:1 uit 404.html) +
  volledige footer + promo-float (kerst). GEEN aparte hero: de pagina opent met
  `.ws-intro` (GEBOUWD 2026-07-27) — breadcrumb + rechts-uitgelijnde h1+sub in de
  linkerhelft, 6 witte foto-kaarten in masonry (grid 1fr/1fr gap 100; rijen met
  327fr/461fr-verhoudingen, `.ws-card-offset` 130px, `.ws-row-gap` 110px —
  gemeten: titel-rechterrand = kaart-B-rand, kaart-C-top = titel-top, exact XD).
  Foto's (ALLEMAAL ECHT sinds 2026-07-27 — Kulwants exports `ws-hero-img2/3/4`):
  fabriek=timeline-img2, meisje-in-doos=ws-hero-img2 (Proefontwerp),
  teal medische sokken=ws-hero-img3 (Persoonlijk contact), boompje=op-img2,
  waslijn=ws-hero-img4 (Staffelprijzen — verving timeline-img8-hergebruik),
  teamfoto=about-hero-img4. De CYAAN onderkant + blauwe sok-doodle uit het XD zijn shape/decor
  voor Kulwant — sectie is nu egaal beige. ≤1300 1 kolom (head links uitgelijnd),
  ≤768 kaarten gestapeld.
  "Hoe verhoudt Sokkies zich?" GEBOUWD (2026-07-27): `.ws-compare` — op verzoek
  EGAAL cyaan (2026-07-27 gecorrigeerd naar #7CE7F1 = home's .designed/.design-now
  felle cyaan, NIET --light-cyan — door Kulwant daarna op #87e1f0 gezet).
  SHAPES ZIJN ER (2026-07-27, door Kulwant zelf gewired): `ws-hero-bottom-bg.png`
  (cyaan golf onder de intro, `.ws-intro::before`), `ws-compare-bottom-bg.png`
  (witte wiggen, via `.ws-gets::before` top:-220px over de compare-onderkant) en
  `ws-get-bg.png` (herhalende sokkenpatroon-tegel op `.ws-gets` — verving
  bg-element.png). Compare-padding staat op 0 (golf boven + wiggen onder geven
  de ruimte); gets-padding 310px boven. Gecheckt: tabelrijen blijven boven de
  wig-overlap klikbaar. Echte `<table>` (1140px, kolommen 562/289/289) met
  blauwe titel/koppen, coral SOKKIES-logo-svg boven de uitgelichte middenkolom
  (doorlopend wit paneel met rand), om-en-om lichte rij-pillen, groene checks
  (svg hergebruikt uit Collectie-compare) + rode X-variant; "De rest"-kolom:
  X/X/X/Soms/Vaak/Soms/X/Soms/Soms/X — 1:1 uit XD. Mobiel scrollt de tabel
  horizontaal via `.ws-compare-scroll` (zelfde patroon als .compare-scroll).
  "Wat je bij ons krijgt" + slot-CTA GEBOUWD (2026-07-27) — PAGINA COMPLEET.
  `.ws-gets`: wit met `bg-element.png`-sokkenpatroon (bestaand asset, zelfde als
  home's impact), links genummerde lijst 01-06 (coral »-chevrons, scheidingslijnen,
  rijritme ~100px), rechts 2x2 collage (410px-kolommen, rechterkolom 58px offset).
  De medische-sokken-voeten op de sectiegrens komen NIET van een eigen element maar
  van de standaard `cta-final-feet` van de slot-CTA (2026-07-27: structuur 1:1 uit
  configurator.html overgenomen op verzoek; een eerdere eigen `.ws-gets-feet` is
  verwijderd). Collage-foto's ECHT sinds 2026-07-27 (Kulwants exports, alle
  stand-ins vervangen; nummering = visuele volgorde LB/RB/LO/RO):
  ws-get-img1 = koe-Wolvega kerstcadeau (linksboven), ws-get-img2 = pastel-trio
  op paars (rechtsboven), ws-get-img3 = gestipte sokken op blauw (linksonder),
  ws-get-img4 = oranje Hornbach-sok (rechtsonder) — er zijn GEEN openstaande
  foto-exports meer voor deze pagina. Slot-CTA = 1:1 de
  configurator-structuur (incl. `cta-final-feet` vóór het panel) met eigen
  content: titel "Benieuwd wat het voor jou kost?" + 1 gele knop naar
  offerte.html; witte sectie-basis via `.waarom-sokkies .cta-final`
  (pagina is wit i.p.v. beige — zelfde page-scope-patroon als duurzaamheid). Geen menu-item, geen actieve nav-state. Staat in sitemap.html.
  Sectieprefix t.z.t. `ws-*` (vrij; de "ws-"-hits in stylen zijn substrings van
  `.reviews-*`).
- Nieuwsbrief-POPUP (2026-07-27) — herbruikbare component: markup staat als demo op
  `popup.html` (kopie van 404.html, in sitemap als "Nieuwsbrief-popup demo");
  CSS = `.nl-popup*`-blok in de "NIEUWE PAGINA'S"-sectie van style.css (sinds
  de merge van 2026-08-12; daarvóór stylen.css), gedrag = guarded IIFE in custom.js. Gedrag: opent vanzelf ~1s na
  laden op elke pagina die de markup bevat; sluiten via X, overlay-klik en Escape;
  submit is een stub (alert) zoals alle formulieren. Extra triggers kunnen met
  `data-nl-popup-open` op een link/knop. Popup op meer pagina's = alleen de
  `.nl-popup`-markup kopiëren.
- Copy-inconsistenties uit XD om met klant te checken: fabriek "in China" (tijdlijn 2024)
  vs "Portugal en Italië" (brand-intro/FAQ); "Sinds 2016" (over-ons hero) vs "sinds 2014"
  (home). FAQ- en "Over ons"-links wijzen sinds 2026-07-24 overal naar de echte pagina's.
- Nieuwe exports van Kulwant komen als PNG in `assets/media/` (soms 1-2 MB — voor
  oplevering nog comprimeren; zie ook usecase-foto's ~9,6 MB totaal).
- Dev-preview voor Claude: `.claude/launch.json` start `python3 -m http.server 8765`.

## Responsive-testronde (gestart 2026-07-28 — fase 1: tussenbreakpoints ZONDER
## XD, alleen breuk zoeken; 1440-designs volgen later. 1920 dekt ≥2000.)

- **1301-1550-BAND = FINAL (2026-07-30, door Kulwant zelf getest incl.
  eigen handmatige tweaks in responsive.css).** Bandinhoud: chrome
  (navbar 10px, navbar-inner calc(100%-140px) space-between), home-hero
  176/60, brands pt 60, collection-card-foot auto (knop stak uit),
  brand-doodles 140px met eigen posities, footer-pay 40/40 — plus
  Kulwants handmatige aanpassingen. LET OP bij scripts: anchors kunnen
  door zijn edits afwijken — altijd eerst vers greppen.

- **SCROLL-RIJ-PIJLEN (2026-07-31, tabletronde): nieuw component —
  `.gift-nav` (home) en `.collection-nav` (home/configurator/
  toepassingen) met dezelfde pijl-svg's/styling als de gallery-nav;
  één generieke guarded IIFE in custom.js scrollt de rij per kaart
  (scrollBy smooth, kaartbreedte+16). Basis-CSS in style.css =
  display:none; per band aanzetten met display:flex (nu aan in
  768-991). Gift- en collectierij zijn daar scroll-rijen: 2 kaarten
  + 25%-peek, scrollbar verborgen.**

- **992-1279-BAND = GETEST/FINAL (2026-07-30, Kulwant): incl. drawer-menu
  met subpaneel-layout (bestsellers 50% / types 50% met 2 per rij /
  usps-16px onder types + pijl bij Sokkencollectie), cases-gallery
  gestapeld met 45/55-kolommen, hero-usps gap 20, stats 46px, brands
  full-width. Full-width brands daarna UNIVERSEEL gemaakt (alle banden
  t/m 1680; alleen basis 1681+ blijft container-gebonden).
  Ronde 769-991 gestart: topbar li 15px.**

- **UPDATE: hamburger-zone daarna verbreed naar ≤1279 (besluit Kulwant —
  onder de 1280 nooit genoeg ruimte voor het volle menu); drawer-band is
  nu 769-1279 en de custom.js-mega-drempel staat op 1280. Desktopmenu
  bestaat alleen nog op 1280+. Geverifieerd: 1215 drawer / 1300 desktop.**

- **HAMBURGER-ZONE VERBREED NAAR ≤1040 (2026-07-30, besluit Kulwant) +
  992-VLOER.** De 992-1279-band (gevloerd op 992 i.p.v. 1025, tablet nu
  769-991) kreeg de 1280-styling gekopieerd + eigen tuning (menu 12/nowrap,
  navbar-inner −120, padding-left 20, mega-breedte gecapt, calculator
  1fr+360 met gestapelde mid — calc paste onder ~1140 nooit, latente bug).
  Omdat de navbar-mincontent ~1040px is: NIEUW drawer-band 769-1040 met
  het complete menuchrome uit de 521-768-band (burger + drawer + mega-
  subpaneel; horizontale menu weg) — custom.js-drempel voor de mega staat
  nu op 1041 (was 769). Het eerdere 992-1040 nav-compact-subblok is
  daarmee vervallen. Tablet-band (769-991): footer-grid gestapeld
  (3-koloms grid overliep op ~900; zone was alleen op 1024 getest).
  Geverifieerd: 900/1000 burger+drawer zonder h-scroll, 1100/1270
  desktopmenu één regel zonder h-scroll.**

- **RESPONSIVE.CSS v2 — FLOOR-ANCHORED BANDEN (2026-07-30, schema
  Kulwant): elk design staat aan de ONDERKANT van zijn band en schaalt
  omhoog. Banden: basis style.css = 1920-design (1681+ via de
  60px-gutter-guard; 1681-1919 heeft een leeg scaffold-blok voor latere
  tuning) / 1440-1680 = 1440-design (Kulwant-final) / 1280-1439 én
  1025-1279 = de 1280-opmaak (twee identieke banden, apart tunebaar;
  ondergrens 1025 i.p.v. 992 zodat 992-1024 tablet blijft — compacte
  navbar) / 769-1024 tablet / 521-768 hamburger (768-XD) / ≤520 mobiel
  (final). De oude 1551-1680-inhoud en de 1301-1400-menupatch zijn
  bewust VERVALLEN: 1551-1680 draait nu het 1440-design en 1301-1439 de
  1280-opmaak (floor-model lost de menu-breuk structureel op —
  gecheckt op 1350: menu één regel, geen h-scroll; en 1600: container
  1320, alles netjes). Golden-master 0-diff op media-breedtes
  1920/1500/1290/1100/1000/700/390. LET OP: media queries meten INCL.
  scrollbar (innerWidth), clientWidth is ±15px smaller — bandgrenzen
  dus checken op innerWidth (de console-logger toont die als eerste).
  Backup v1: `_BACKUP-responsive-banden-v1-2026-07-30.css`.**

- **RESPONSIVE.CSS GEHERSTRUCTUREERD (2026-07-30, stijl Kulwant): alle
  breakpoints zijn nu RANGE-FENCED (min én max) — banden zijn volledig
  geïsoleerd, een wijziging in de ene band raakt nooit een andere
  resolutie. Banden: min-2000 / 1551-1680 / 1301-1550 / 1025-1300 /
  769-1024 / 521-768 / ≤520; basis style.css = 1681-1999 (1920-design).
  Regels die meerdere banden nodig hebben staan bewust GEDUPLICEERD per
  band (mechanisch gekopieerd uit de oude cascade, herkomst-kopjes
  "uit oud ≤X" per deel). NIEUWE REGELS: schrijf ALTIJD in de band van
  de resolutie die je aanpast; een regel die overal moet gelden moet in
  ELKE band (of in style.css-basis als hij ook desktop geldt).
  Oude cascade-versie: `_ARCHIEF`-stijl backup
  `assets/css/_BACKUP-responsive-cascade-2026-07-30.css` (nergens
  gelinkt). GEVERIFIEERD met golden-master computed-style-diff op 7
  breedtes (1920/1600/1440/1200/900/715/390 — één per band): 0
  verschillen op 853 elementen per breedte.**

- **1680px — home.html AFGEVINKT.** Volledige sweep: geen h-overflow, geen
  elementen buiten beeld, container 1440 ✓, alle secties proportioneel intact.
  TWEE CHROME-FIXES in het 1680-blok van responsive.css (gelden site-breed):
  (1) `.footer-pay{gap:20px 20px}` — de betaal/verzend-strip paste nét niet
  meer op één regel (852+1+533 + 2×30 gap = 1446 > 1440-container) en
  wikkelde lelijk; (2) `footer a[href^="tel:"]{white-space:nowrap}` — het
  telefoonnummer brak midden in het nummer af in de smallere contactkolom.
  NB voor de 1550-pass: onder ±1470 (container 1320) past de strip alsnog
  niet op één regel — daar nette wrap/centrering regelen.

- **1440px (≤1550-blok) — GLOBALE KALIBRATIE gedaan o.b.v. de 1440-XD van
  home (2026-07-28).** De globale schaal op 1440 is: container 1320 (header
  95,9%), tokens h1 58 / h2 38 / h3 26 / h4 28 / h5 17 / h6 20 / body 15 /
  body-lg 17 / body-sm 12, knoppen 15px met 12×25-padding; CTA-titel heeft een
  eigen stap (60→48). ÉÉN token-escape gevonden en GLOBAAL gefixt in
  style.css: `.banner-section h1` had `clamp(40px,6vw,70px)` (bleef dus 70 op
  1440 waar de XD ±58 toont) → nu `clamp(40px, 6vw, var(--h1-font-size))` —
  identiek op 1920 (70), volgt het token op ≤1550 (58) en blijft onder ±967px
  vloeiend; geldt voor ALLE banner-section-hero's site-breed. Heading-audit
  op 1440 verder schoon (alle koppen volgen tokens of bewuste eigen stappen).
  Sectie-ritme/compositie visueel consistent met de 1440-XD (export te klein
  voor px-precieze padding-metingen — bij hi-res design evt. verfijnen).

- **1280px — home.html AFGEVINKT (zonder design, op projectinzicht).** Sweep:
  geen h-overflow, containers houden gutters (container 1190 in het
  ≤1300-blok), alle secties (hero/chips/kaarten/calculator/gift/cases/FAQ)
  netjes. TWEE chrome-fixes: (1) ≤1550-blok: `.footer-pay` krijgt
  `justify-content:center` + `row-gap:16px` en `.border-v` gaat uit — onder
  de 1320-container past de betaal/verzend-strip nooit op één regel, dus
  vanaf 1550 een nette gecentreerde wrap (1551-1680 blijft één regel
  space-between); (2) ≤1300-blok: `.footer-contact-row` stapelt
  (flex-direction:column) — het adresblok naast de contactlijst werd een
  smalle kolom van 6 regels, nu 2 nette regels onder de lijst.
  OPGELOST 2026-07-30: `.container-md` raakt de rand niet meer — zie de
  min()-gutterfix hieronder.

- **1024px — home.html AFGEVINKT (zonder design).** De pagina had ECHTE breuk:
  h-overflow tot 1141px (navbar/mega/lang buiten beeld, logo over het menu,
  "Over ons" wikkelde, CTA afgekapt; impact-gallery met vaste 890px duwde de
  sectie uit beeld; calc-kolommen 560/440 pasten niet; container zonder
  gutters). GEFIXT in het tabletblok (769-1024) van responsive.css —
  chrome-fixes gelden site-breed: container 94% (header 98%); navbar compact
  (logo 80+8, menu gap 7 / links 14px nowrap, cta 13px, icon-btns 34,
  navbar-padding-inline 14, nav-wrap gap 8, globe 52) — alles past op één
  regel binnen beeld; `.mega{width:calc(100vw - 48px)}` (stak óók verborgen
  buiten de viewport → h-scroll); impact: gallery 575px + 3e marqueekolom uit
  + inner-gap 30/height auto; USP-chips: `display:grid` toegevoegd — het
  bestaande repeat(3,1fr) deed niets omdat de basis flex is → nu nette 3×2;
  calculator gestapeld (calc-grid 1fr, calc-mid 1fr 1fr); faq-grid 300px+50
  gap. Geverifieerd: geen h-scroll meer, nav/impact/chips/calc/faq/footer
  allemaal netjes. NB: mega-menu OPEN-state op tablet is nu begrensd maar de
  binnenkant is nog niet ontworpen/getest; hamburger-vraag hoort bij de
  ≤768-pass (daar ligt ook de bekende topbar-wrap-bug).

- **768px — home.html AFGEVINKT (MET 768-XD van Kulwant, 2026-07-28).**
  GROOTSTE STUK: het HAMBURGER-MENU + MOBIEL MEGA-SUBPANEEL, site-breed
  (het ≤768-blok verborg de menu-items voorheen gewoon; Kulwant leverde na de
  eerste versie ook het menu-XD — implementatie daarop bijgesteld).
  (1) Markup op ALLE 21 navbar-pagina's: `button.nav-burger` (3 spans) vlak
  vóór `<div class="navbar-inner">` én bovenin de `.mega` een mobiele kop
  `button.mega-back` ("Terug", inline pijl-svg) + `div.mega-mob-title`
  ("Sokkencollectie") — beide desktop verborgen via style.css;
  (2) style.css: `.nav-burger`-basis = DONKERE cirkel 62px (bg var(--text),
  witte streepjes, X-animatie via `.navbar.menu-open`), conform menu-XD;
  (3) custom.js: burger-toggle-IIFE (reset óók `sub-open`), en de
  mega-trigger doet nu ALTIJD preventDefault — desktop toggelt `.open`
  (hover blijft de echte opener, ongewijzigd), mobiel zet `sub-open` op de
  navbar; `.mega-back` haalt hem weg (terug naar de hoofdlijst);
  (4) ≤768-blok: iconen/globe BLIJVEN zichtbaar (menu-XD toont ze: pill =
  logo+zoek+account+CTA, globe 56 los, burger als losse donkere cirkel
  RECHTS BUITEN de pill — `.navbar{position:static}` + `.nav-wrap
  {position:relative;padding-right:72px}` + burger absoluut rechts, zodat
  burger én drawer op nav-wrap ankeren); drawer = bestaande `.menu` als wit
  afgerond paneel (absolute onder nav-wrap, z-80, max-height + scroll);
  SUBPANEEL: `.navbar.sub-open` verbergt de hoofdlijst-links en toont de
  `.mega` als grid ín de drawer (Terug + titel + bestsellers 2×2 (img 150px)
  + types 1-kolom (thumb 50) + USP's + Bekijk collectie — 1:1 het menu-XD).
  TEGELIJK SITE-BREED: "Meer types" HERSORTEERD naar de XD-volgorde
  (Yoga/Wieler/Kids/Werk/Antislip/Zorg — was Yoga/Werk/Wieler/Antislip/
  Kids/Zorg) op alle 21 pagina's; desktop-mega-layout geverifieerd intact
  op 1920 (types-grid leest rijgewijs in XD-volgorde, kop-elementen
  onzichtbaar). De topbar-wrap-bug uit Known issues bleek al opgelost
  (4 items op één regel; XD toont rechts een afgeknipte 5e ✓ — mogelijk
  scrollt/loopt de strip door in het mobiele ontwerp, checken bij de
  mobiele pass).
  SECTIE-FIXES in het ≤768-blok: GLOBALE GUTTERS `.container,.container-md
  {max-width:94%}` — er was hier GEEN container-regel, alles raakte de
  viewportrand (geldt site-breed, scheelt straks per pagina werk); USP-chips
  `display:grid` + repeat(3,1fr) (zelfde latente flex-bug als op tablet);
  `.collection-grid` en `.gift-grid` zijn nu horizontale scroll-rijen
  (flex + overflow-x, kaarten `flex:0 0 46%`) conform de slider-look in de
  XD; cases GESTAPELD (`.case-inner` column, hoofdfoto 58%/280px, kolommetje
  127px) — de desktoplayout knipte de tekst buiten beeld af; de blauwe
  bg-shape (PNG 1920×1074, no-repeat) groeide niet mee met de hogere slide →
  `background-size:100% 100%` + `.cases` padding-top 160 (h2 uit de witte
  diagonaal) + `.cases-nav{top:0;margin-top:22px}` (knoppen staken door
  overflow:hidden half uit beeld); `.cases-feet` uit; `.faq-right
  {padding-top:0}` (desktop-uitlijnoffset van 100px werd dode ruimte boven
  het accordion); `.cta-final-feet` uit (benen lagen óver de laatste twee
  FAQ-vragen heen); `.process` top-padding 90→130 (h2 kroop in de gele golf).
  Geverifieerd: geen h-scroll, burger open/dicht, hero/brands/impact/
  collectie/process/calculator/gift/cases/gallery/brand-intro/FAQ/CTA/footer
  allemaal netjes. NB: promo-float en nl-popup dekken op 768 veel beeld af —
  bij de mobiele pass (520/375, mobiel-XD) beoordelen.

- **MOBIEL (≤520-blok, getest op 390×844) — home.html AFGEVINKT (MET
  mobiel-XD's van Kulwant: volledige homepage-thumb + 2 menu-artboards,
  2026-07-28).** MENU (het grote stuk, alles in het ≤520-blok + kleine
  markup-/JS-aanvullingen site-breed):
  (1) Topbar = swipebare éénregel-strip (nowrap, overflow-x:auto, scrollbar
  verborgen — het XD toont rechts afgeknipte items).
  (2) Navbar: CTA "Gratis proefdesign" VERVALT op mobiel (XD), logo 100 +
  zoek/account (40) + globe (42) + burger (52, donker) — de globe-svg bleek
  hier tot 2px te krimpen (flex-shrink ergens in de keten): GEFIXT met
  expliciete `.globe svg{21.5px; flex-shrink:0}` in style.css (gold ook al
  op 768, daar leek de globe leeg).
  (3) Open menu = witte sheet over de VOLLE breedte (position:fixed onder de
  topbar, z-index:-1 binnen de nav-wrap-context zodat de logo/icon-rij erop
  zweeft; pill-look uit via `.navbar.menu-open{background:transparent}`);
  lijst gecentreerd condensed uppercase 24px met scheidingslijnen; actieve
  item GEEL (`.menu .menu-link.active > a{color:var(--yellow)}` — desktop
  blijft coral); Sokkencollectie krijgt een →-pijl (data-uri ::after).
  (4) NIEUW "Home"-menu-item als eerste li op ALLE 21 pagina's
  (`li.menu-link.menu-home`, op home.html mét `active` — het mobiel-XD toont
  HOME geel bovenaan); base `display:none` in style.css, alleen ≤520
  zichtbaar. "Prijzen" VERBORGEN op mobiel (`li.menu-link.menu-prijzen`,
  class toegevoegd op alle pagina's) — het mobiel-XD toont geen Prijzen;
  NB klantvraag: bewust weggelaten of vergeten in het design?
  (5) Subpaneel = volledig scherm (XD 2): logo/iconen/globe verdwijnen
  (alleen Terug + X bovenin), hoofdlijst-li's helemaal display:none (anders
  bleven de scheidingslijnen staan), mega 1-kolom: titel, bestsellers 2×2
  (img 170), types 2-KOLOMS met `grid-auto-flow:column` + rows repeat(3)
  (kolomsgewijs = XD-volgorde Yoga/Wieler/Kids links, Werk/Antislip/Zorg
  rechts), USP-spans verborgen (staan niet in het mobiel-XD), "Bekijk
  collectie" als ZWEVENDE pill (`position:fixed; bottom:24px`, gecentreerd —
  de sticky-variant kon niet: sticky ontsnapt niet aan z'n parent).
  SECTIE-FIXES ≤520 (homepage-thumb als referentie): USP-chips
  `repeat(3,minmax(0,1fr))` + feat-label 11px/wrap (230px-chips pasten niet
  in 122px-cellen); `.collection-card-foot{height:auto}` in het ≤768-blok —
  de BASIS-foot is hard 70px (desktop één rij) en knipte naam/prijs/knop af
  in de gestapelde mobiele kaarten; cases-shape op `cover` + `left top`
  (de 100%/100%-stretch uit de 768-pass vervormde op 390 extreem — witte hap
  rechts); betaal/verzendstrip: `.footer-pay-group` kolom + inners
  `flex-wrap:wrap` én `height:auto` (basis-inner is hard 29px — zelfde soort
  bug als de card-foot: gewrapte rij werd afgeknipt/overlapte het
  verzendpartners-label). GEVERIFIEERD op 390: 0 h-overflow buiten de
  bewuste scroll-rijen, menuflow (open → subpaneel → Terug → X), hero,
  chips, collectie-scrollrij, staffel/calculator, gift, cases, FAQ, CTA,
  footer + legal allemaal netjes. LET OP testomgeving: de file://-pane
  weigerde elke navigatie (nieuwe test-kopieën laadden niet meer) — de
  verificatie is gedaan door home.html in een bestaande tab via JS te
  patchen (zelfde markup-wijzigingen + CSS-cachebust); de echte bestanden
  op schijf zijn de bron en staan allemaal juist.

- **DEV-HULP in custom.js (2026-07-30, verzoek Kulwant): console.log van de
  viewportbreedte bij laden + resizen (voor de resolutie-testronde) —
  staat onderin custom.js met "DEV-HULP (verwijderen vóór oplevering)".**

- **GUTTER-GARANTIE SITE-BREED (2026-07-30, melding Kulwant op 1730px:
  secties raakten de viewportrand).** Alle vaste containerbreedtes hebben
  nu een minimum-gutter via `min()`: style.css-basis
  `.container{max-width:min(1720px, 100% - 120px)}` (= 60px per kant
  tussen 1680-1920, spec Kulwant; overige blokken 20px per kant) en `.container-md
  {min(1430px, ...)}` (lost ook het bekende container-md-issue op), plus de
  breakpoint-waardes 1440 (≤1680), 1320 (≤1550) en 1190 (≤1300) in
  responsive.css. De dode zones waren: 1681-1760 (basis 1720), 1301-1360
  (1320-container — onder de 1320 was de gutter zelfs 0px) en 1191-1230
  (1190). Tablet (94%) en mobiel (20px-padding) waren al veilig.
  GEVERIFIEERD op vw 1715/1310/1200 (20/20 gutters) én 1920 (container
  1720, gutters 100/100 — ongewijzigd). Geldt automatisch voor alle
  pagina's (gedeelde CSS).**

- **MOBIEL HOME = AFGEROND (2026-07-30, sectie-voor-sectie op Kulwants
  exacte specs — topbar t/m footer-legal; Kulwant checkt zelf nog het
  menu tegen de PSD, daarna volgt pixel-to-pixel voor de andere
  resoluties).**

- **MOBIELE KALIBRATIE (2026-07-28, na Kulwants XD-vs-live vergelijking —
  "100en verschillen in font-sizes/margins/paddings").** Oorzaak: het
  ≤520-blok had GEEN eigen typografie/ritme — mobiel erfde de 1440-tokens
  (h1-clamp-floor 40px, body 15, sectiepaddings 90-160px), het mobiel-XD is
  veel compacter. GLOBAAL gefixt bovenin het ≤520-blok ("MOBIELE
  KALIBRATIE"): :root-tokens h1 34 / h2 26 / h3 20 / h4 18 / h5 15 / h6 16 /
  body 14 / body-lg 15 / body-sm 11 (geankerd op de leesbare menu-artboards:
  menu-items 24 condensed, mega-h4 18, prod-naam 17, type-label 15, topbar
  12 — die maten zijn in de sub-open-regels expliciet GEPIND zodat de
  tokenverkleining het menu niet raakt); knoppen 14px/10×20; hero (EXACTE
  specs van Kulwant 2026-07-28): h1 44px/lh 38px op TWEE regels (de
  desktop-`<br>` staat op display:none en de banner-zijpadding is 0 —
  anders wrapte hij naar 3 regels; de oude clamp-floor was 40), usps
  17px/lh 23px als kolom gap 10 (de 40px-flexgap werd verticale ruimte),
  hero-knoppen ELK 100% breed gestapeld (geel boven wit, globale
  14px/10×20), banner 150/0/50, rating/link
  compact; HERO-SLIDER (mobiel-XD, 2026-07-28): actieve PAAR gecentreerd
  met 5%-slivers links/rechts — swiper-container `calc(90% - 28px)` +
  `overflow:visible` (sectie knipt op de rand; loste ook de vlak
  afgeknipte topjes van de gestaggerde slides op), slides `calc(50% - 7px)`
  ×260, 30px marge tot de knoppen (padding-bottom 54 = 30 + 24 stagger,
  gallery-nav margin-top 0); stagger op RUNTIME-klassen (prev/next +24,
  active en next+sibling −24, transition .6s) omdat de loop de DOM husselt
  en nth-child-offsets na een wrap omdraaiden — de drie desktop-nth-regels
  (3n+1/3n+2/3n) staan ≤520 op transform:none; custom.js doet ≤520 een
  instant `slidePrev(0)+slideNext(0)`-wrap na init omdat Swiper anders
  bij start géén buurslide links rendert (startfoto blijft gelijk;
  desktop bewust ongemoeid). Stabiliteit geverifieerd over 6 wraps.
  BRANDS-strip (specs Kulwant, 2026-07-28): 60px vanaf de slider
  (gallery pb 0 + brands pt 60), kop 17px, 25px kop→logo's; de marquee
  bestond al (Swiper autoplay/linear) — logo-gap ≤520 naar 40 via een
  0-breakpoint in custom.js (521+ blijft 70, tablet/desktop ongewijzigd).
  STATS-sectie (specs Kulwant, 2026-07-28): beide stats op ÉÉN regel
  (ul flex-direction:row — basis is column voor desktop; li's flex:0 1
  auto, stat-num 26, stat-label 13/nowrap zodat "1.000.000+ paar
  geproduceerd" past zonder clippen), alles links uitgelijnd (impact-left
  text-align:left, li's flex-start), 20px stats→beschrijving (ul mb 20 +
  `.impact .impact-left p{margin:0}` — de basis-p had margin-top:32 op
  0-3-0 specificiteit), sectie margin-top 40 t.o.v. brands
  (brands margin-bottom 0) en padding-top 60, padding-bottom 40
  (2e ronde). Pijl-chevrons verkleind naar 15px svg en met margin-top 2
  uitgelijnd op de cijferregel (XD-crop); sokkenpatroon-achtergrond
  `.impact:before` op background-size 950px (de 1980px-tegel rendert op
  auto enorme sokken op 390; via 450→700→950 op Kulwants feedback).
  Body-token ≤520 naar 15px (correctie Kulwant, was 14). Beschrijving
  uitgelijnd op de cijfers: basis-p heeft padding-left:36 (desktop-pijl),
  mobiel 29 (pijl 15 + gap 14) — tekst start exact op de nummer-x.
  IMPACT-GALLERY (specs Kulwant): rotatie eruit (basis −4°), breedte
  120vw gecentreerd — geen margin-hack: .impact-inner centreert al
  (align-items:center), wel de basis padding-right:20 op de gallery
  genuld (trok de foto's uit het midden); overhang 39/39px symmetrisch
  gemeten, sectie-overflow knipt af (geen h-scroll); .impact-inner kreeg
  ≤520 óók overflow:visible (verzoek Kulwant — basis-hidden zou de bleed
  in echte browsers op de container knippen) én height:auto (1550-blok
  fixeert 465px terwijl de mobiele content 478px is — de ul-marge meette
  daardoor 47 i.p.v. 60). USP-CHIPS (specs Kulwant): 2 kolommen × 3 rijen
  (was 3×2), 60px boven, gap 20, boxen 104px hoog met justify-center,
  iconen 40×40, labels 17px, gap na 2x bijstellen op 10. COLLECTIE
  (specs): kop links 32px, 20px kop→kaarten, kaart 75%/gap 10 (2e kaart
  ~25% zichtbaar), sectie padding-top 60 + `.collection:before{top:-24%}`,
  "Bekijk collectie"-knop 100% breed. KNOPPEN globaal ≤520 (specs): ALLE
  .cta/.cta-light/.cta-dark = 100% breed, 44px hoog, 15px, inline-flex
  gecentreerd (uitzondering: de zwevende menu-pill houdt width:auto).
  PROCESS (specs): kop 32 gecentreerd, stappen 2 per rij (rijgap 40,
  kolomgap 10), icoonvak 80px (eerst 213, gecorrigeerd), h3 17, p 15/22,
  nummers 15 + process pb 90, iconen links uitgelijnd, .process-cta mt 35.
  CALCULATOR (specs): kop 32/center/mb 25, sectie 40/20, sectie-container
  10px gutters, calc-box zonder zijpadding, panel-h3 22, labels 17,
  range+aantal op één regel ("paar" onder het veld, input 90px),
  hint padding 10 + pijl boven, calc-result pt 20. FAQ: vragen 17px.
  CTA-FINAL (specs): titel 44/38 (br op mobiel uit, wrapt naar 3 regels),
  sub 17, knop 15/44, panel 100/60. FOOTER (specs, 3 delen): logo 102 +
  20px naar intro; certs op één regel (badges 48px); 50/lijn/50 naar de
  links; links-cols 40%/60%, koppen (class-vrije h5's → :is-selector) 17
  + mb 20, links 15/22, GEEN verticale borders (border-v weg + de 1px
  zijranden op .footer-col zelf); 40/lijn/40 rond contact-kol;
  contact-row = 2 kolommen (info|adres), 30px naar socials, 50px naar
  footer-news, 40/lijn/40 naar partners; partners gecentreerd, label
  mb 20+10gap=30, beide logo's op één regel (flex-basis én max-width
  calc(50% - 5px) — natuurlijke svg-breedte deed de rij anders wrappen);
  footer-bottom 40/40, betaalgroepen LINKS uitgelijnd (kolom, label→
  logo's 20), 30/lijn/30 tussen pay/ship/reviews (basis-border op
  .footer-pay uit), reviews 2 rijen gap 20 — "uit 300+ reviews" wrapte
  BINNEN de span (nowrap moest op de span, niet de a) + review-logo's
  22px. FOOTER-LEGAL: MARKUP-wijziging op alle 17 volledige-footer-
  pagina's — de regel is opgeknipt in 3 spans + 2 `span.fl-sep`-
  separators (desktop rendert teken-identiek op één regel; ≤520 worden
  de spans block met mt 12 en gaan de seps uit → de 3 XD-regels).
  CONTAINERS ≤520 (specs Kulwant): .container/.container-md
  = 100% breed met VASTE 20px padding links/rechts (i.p.v. 94%-max-width
  die per breedte andere gutters gaf); geneste containers padden niet
  dubbel (`.container .container{padding-inline:0}` — hero heeft
  container-in-container, h1 zakte anders naar 3 regels); header-container
  houdt padding 0 (balk blijft full-bleed); hero-slider-breedte omgezet
  naar 90vw−28 (was 90%−28, container-onafhankelijk zelfde 5%-slivers);
  stats-ul-gap 16→12 (row paste anders niet meer). Alles nagemeten op 390.
  LET OP pane: CSS-transities zijn er óók bevroren — eindstanden getest
  met transition tijdelijk uit; de brands-marquee raakt daardoor in de
  pane visueel desynced (lege strip) — met setTranslate(0) geverifieerd
  dat de rij gezond is; op echte browsers loopt hij gewoon
  (was 314×440), stagger ±24; sectieritme: brands 28/32, impact 8/60,
  process 120/50 (wave 50, stap-iconen 64 + strakkere marges), calculator
  70/50, gift 60/50 + gift-img 180 (was 295 → extreme portretcrop), cases
  110/44 (main-img 240, kolom-imgs 110, h3 22), designed margin 56 +
  slides 200×200, brand-intro 48/60 + inner max-width 100% (60%-kolom),
  faq 70/60, cta-panel 64/50 + h2 26, footer-grid 30 + footer-col 28px 0
  (50px zijpadding at de kolom op); impact v-swiper-slides 100%×150 (276px-
  slides in ~115px-kolommen gaven zoom-crops); USP-chips minmax(0,1fr) +
  feat-label 11/wrap. RESULTAAT: paginahoogte 12.586 → ~10.500px, 0
  h-overflow, alle secties geverifieerd op 390×844. LET OP: de aangeleverde
  vergelijking is een lage-resolutie composiet — de kalibratie is
  proportioneel + menu-artboard-geankerd; voor de laatste px-check per
  sectie zijn leesbare 390-exports per sectie/pagina nodig (zoals de
  menu-artboards). De zwevende promo-float (kerstkaart) staat op mobiel
  UIT (`.promo-float{display:none}` in het ≤520-blok, besluit Kulwant
  2026-07-28; site-breed — de kaart zit in de markup van vrijwel alle
  pagina's maar verschijnt ≤520 nergens meer). De nl-popup staat op
  mobiel nog gewoon aan. TOPBAR = MARQUEE op mobiel (verzoek Kulwant):
  guarded IIFE onderin custom.js dupliceert de li's (alleen bij load ≤520)
  en zet `.topbar-marquee`; CSS in het ≤520-blok animeert de ul naar
  translateX(-50%) in 18s (li-gap via margin-right 34 i.p.v. flex-gap
  zodat de -50%-loop naadloos is) met een 56px donkere fade rechts
  (`.topbar:after`). Zonder JS valt hij terug op de swipebare strip.
  NB testomgeving: de browser-pane bevriest
  CSS-animatieklokken (currentTime blijft 0) — de marquee is geverifieerd
  via het Web Animations API (playState running) én een negatieve
  animation-delay (frame op -6s = exact -277,9px = 6/18 × halve breedte);
  in echte browsers loopt hij gewoon. HEADER ≤520 (mobiel-XD, 2026-07-28):
  geen zwevende pill meer maar een VOLLE-BREEDTE witte balk direct onder
  de topbar — `header .container{max-width:100%}`, `header .nav-wrap
  {top:0}`, wit/schaduw/onderhoeken-16px op `.nav-wrap` (navbar zelf
  transparant, padding 0); iconen als outline-cirkels 38px (globe verliest
  z'n schaduw en krijgt de icon-btn-rand), burger 44px op right:14 binnen
  de gereserveerde 66px padding-right. Open menu sluit naadloos aan
  (sheet + balk zijn beide wit); 768 houdt de pill-look.

## XD-test per pagina (gestart 2026-07-27, 1920px, volgorde home → Collectie → …)

- **home.html — AFGEVINKT.** Alles 1:1 met XD; gefixt: promo-float toegevoegd
  (XD toont hem; component-CSS daarom van stylen.css naar style.css verhuisd),
  dode `img.faq-feet` verwijderd, FAQ-intro contact-link `#` → contact.html.
- **Collectie.html — AFGEVINKT (op 3 foto-exports na).** Gefixt: promo-float
  toegevoegd; dode `img.faq-feet` weg; contact-link → contact.html; badges
  toegevoegd (Bestseller-chip op Reguliere + coral NIEUW-chip op Zorgsokken —
  nieuwe variant `.collection-badge.nieuw` in style.css, `.type-card-img` kreeg
  `position:relative`); "→ Bekijk alle vragen"-link onder het FAQ-accordion
  (hergebruik `.faq-more` — de haak-pijl-linkgroep is daarom OOK van stylen.css
  naar style.css verhuisd, marges bleven per component); proces-collage vervangen
  door de echte XD-set `uc-process-1..4` (zelfde als toepassingen — was
  slider7/3/5/1); type-kaartfoto's: Wieler = slider6 (was 65px-thumb Eindhoven),
  Antislip = Sokkies_FleurBoerdonk_5 (gripzolen, was 65px-thumb),
  Zorg = ws-hero-img3 + NIEUW (was slider6-fietsfoto). NOG 65×65-THUMBS
  (geen groter bestand in media, export nodig): yoga-pilates-sokken-bedrukken-1
  (Yoga & pilates), Werk.png (Werksokken), sd.png (Kids & baby). XD toont
  mogelijk ~6 FAQ-items i.p.v. onze 8 — onleesbaar op de aangeleverde PNG,
  check bij gelegenheid in XD.

- **product-detail.html — AFGEVINKT (op exports na).** Gefixt: dode `img.faq-feet`
  weg; contact-link → contact.html; "→ Bekijk alle vragen"-link onder het
  accordion; use-case-grid had 6× de titel "Promotionele giveaways" en tegels
  5/6 waren foto-duplicaten → nu 6 unieke titels (Relatiegeschenken/Corporate
  gifts/Promotionele giveaways/Personeelsgeschenken/Sportclubs & teams/
  Evenementen, gekoppeld op foto-inhoud — CHECK de titel-per-foto-koppeling
  t.z.t. tegen het leesbare XD) met sportclubs-teams.png + evenementen.png op
  tegel 5/6; beschrijvingen blijven placeholder (klant-copy). Geen promo-float
  (XD toont er ook geen). Weave-kaarten sinds Kulwants exports van 2026-07-27
  ECHT: `pdp-compare-1.png` (geweven, handen rekken teal sok) +
  `pdp-compare-2.png` (sublimatie, luipaardprint) — 1:1 XD. Yoga-foto ook echt:
  `yoga-pilates-sokken-bedrukken-1.png` is OVERSCHREVEN met de full-res export
  (zelfde bestandsnaam → Collectie én product-detail meteen goed; het door
  macOS aangemaakte " 2"-duplicaat is verwijderd). LAATSTE 65×65-thumbs die
  nog een export nodig hebben: `Werk.png` (Werksokken, Collectie + PDP-suggesties)
  en `sd.png` (Kids & baby, Collectie).

- **404.html — AFGEVINKT (2026-07-28), nul fixes nodig.** Alles 1:1 met het
  hi-res XD: bg, 240px coral 404, exacte copy, knoppen (home/Collectie), alle
  4 chips met echte links, footer. NB: het XD toont in de footer-partnerstrip
  4 GESTIPPELDE lege blokjes naast One Tree Planted — dat zijn designer-
  placeholders voor toekomstige partnerlogo's; live staat de echte set
  (OTP + Voedselbanken), bewust niet nagebouwd.

- **bedankt.html — GETEST 2026-07-28.** Klopt met XD: confetti-hero + gele
  "Bedankt", ref-chip en stappen-copy zijn 1:1 de XD-demowaarden (dynamisch
  maken = WordPress-fase), volg/nieuwsbrief-sectie, mini-footer, en de
  sok-masker-foto (`.follow-outer-main`) rendert CORRECT in Chrome/macOS
  (bekende mask-risk niet opgetreden). GEFIXT: wait-kaarten gelinkt
  (Brochure → downloads.html, Case → reviews-en-cases-detail.html,
  Inspiratie → reviews-en-cases.html — waren `#`) en de Inspiratie-kaartfoto
  is nu timeline-img6 (XD's flatlay; was slider-grid1/hooray-dozen).
  OPEN (Kulwant besliste 2026-07-28: "voorlopig zo laten"): (1) het XD toont
  op bedankt (en vermoedelijk offerte/sample-request) een MINIMALE
  funnel-header (logo + "↩ Naar de collectie" + globe, géén menu) — live
  hebben alle drie de volledige navbar; bewust uitgesteld. (2) Foto-exports:
  Sokkies-dozentoren (Case-kaart, nu FleurBoerdonk_2-stand-in) en
  gripzolen-benen-op-blauw (Brochure-kaart, nu Voeten-in-de-lucht).
  Social-knoppen + nieuwsbrief blijven stubs (site-breed, klant-content).

- **configurator.html — AFGEVINKT 2026-07-28.** Klopt met XD (hero, demo-card,
  ZO WERKT HET-stappen + groene contactbox, collage = exact de XD-set
  FLEUROPP_LARGE_2/13/8/3, type-cards mét Bestseller-badge, gallery/cases/
  reviews/brand-intro/FAQ/CTA). GEFIXT: promo-float toegevoegd (XD toont hem);
  dode `img.faq-feet` weg; contact-link → contact.html; "→ Bekijk alle vragen"
  onder het accordion; USP-2-titel "Save in DGL" (brabbel) → "Save en deel"
  (consistent met PDP-configurator-bullet — CHECK copy bij leesbaar XD);
  "Bekijk voorbeelden" (hero) + "Bekijk volledige gallery" → reviews-en-cases.html
  (waren `#`); conf-check WhatsApp-chip → wa.me. SITE-BREED tegelijk: ALLE
  footer/mini-footer-WhatsApp-links (16 volledige footers + 4 funnel-strips +
  offerte/sample-tekstregel) wijzen nu naar https://wa.me/31413410411 (waren
  `#`-stubs). Blijven bewust `#`: "Open de configurator" (app = latere fase)
  en de Chat-chip (geen chattool).

- **contact.html — AFGEVINKT 2026-07-28, nul fixes nodig.** Alles 1:1 met het
  hi-res XD: hero + bg-diagonaal, formulierkaart (titel "Wat wil je laten
  bedrukken?" — ietwat vreemde copy voor een contactpagina maar letterlijk zo
  in het XD; radio 1 default-checked; alle 6 velden + placeholders exact),
  legal-regel, beide knoppen, gele Direct contact-kaart (echte tel/wa.me/mailto;
  adres zonder postcode = conform XD), actieve Contact-nav, mini-footer.
  Enige open punt = bekend: voorwaarden/privacybeleid-links zijn `#` tot de
  juridisch-template per pagina gedupliceerd wordt.

- **downloads.html — AFGEVINKT 2026-07-28, één fix.** Alles 1:1 met het hi-res
  XD: hero-titel/sub, 4 dl-kaarten (titels/teksten/linklabels exact; placeholder-
  chips óók in XD), "Mis niets"-CTA (niets geel, formulier + overhangende knop),
  footer. GEFIXT: "Inspiratie" heeft nu de `active`-state in het menu — het
  hi-res XD toont hem onmiskenbaar actief (zelfde stijl als Contact-actief op
  de contact-XD), dus de eerdere aanname "waarschijnlijk hover-state" is
  geschrapt; Downloads valt kennelijk onder Inspiratie. NB: het Inspiratie-item
  zelf is nog een `#`-stub (bestemming onduidelijk: toepassingen of
  reviews-en-cases — klantvraag). Download-links blijven `#` tot er
  PDF's/prijzenpagina zijn (bekend).

- **duurzaamheid.html — AFGEVINKT 2026-07-28, nul fixes nodig.** Alles 1:1 met
  het hi-res XD: hero ("Hoe duurzaam" geel), 6 tablabels exact, pane-1-tekst +
  certificaatregel letterlijk XD, pane-1-foto = duur-img1 (jungle) ✓,
  keur-kaarten, dz-points met duur-img2/3-collage (exact de XD-foto's, door
  Kulwant al gewired), 3 punten + contactregel + contact.html-knop, CTA
  "Sokken met een verhaal?" met beide knoppen en cta-foot.png = de
  groente/tomaat-sokken uit het XD; witte golf-shape van Kulwant aanwezig.
  Blijft bekend: pane-foto's tab 2-6 = slider*-placeholders (tab-states staan
  niet in dit XD) en de concept-teksten van tab 2-6 wachten op review.

- **veelgestelde-vragen.html — AFGEVINKT 2026-07-28, twee linkfixes.** Alles
  1:1 met het hi-res XD: hero + zoekveld ("Zoek in vragen..."), 6 categoriechips
  (eerste actief), 6 groepen, ALLE 14 vraagteksten woordelijk gelijk, eerste
  antwoord open ("Het minimum is 30 paar…" — deze pagina zegt dus 30, conform
  haar XD; het 30-vs-50-conflict zit in de FAQ-blokken van home/Collectie/PDP +
  calculator-floor 50, blijft klantvraag). Zoekfilter regressie-getest
  ("account" → 1 item, wissen → 14). GEFIXT: CTA-knop "Stuur ons een bericht"
  → contact.html (was `#`) en het WhatsApp-nummer in de contactregel →
  wa.me/31413410411 (was `#`). Bekend blijft: 13/14 antwoorden zijn
  Claude-concepten, reviewen/vervangen door de klant.

- **juridisch.html — AFGEVINKT 2026-07-28, één toevoeging.** Alles 1:1 met het
  hi-res XD: hero + datum, 15 index-items (ankers werken), intro + alle 15
  artikelteksten woordelijk (incl. het bekende "Bijlshoek 6B" in art. 1 — staat
  óók zo in het XD; adresvraag blijft bij de klant; art. 3 zegt 30 paar ✓).
  TOEGEVOEGD: de ronde PRINT-KNOP rechtsboven de content die het XD toont —
  `.jr-print` (44px cirkel, absoluut in `.jr-inner`), CSS in het
  juridisch-blok van stylen.css, `window.print()` via nieuwe guarded
  multi-instance IIFE in custom.js. Gewired + geverifieerd (klik → print,
  0 console errors). Template-dupliceer-werkwijze ongewijzigd.

- **offerte.html — AFGEVINKT 2026-07-28 (alle 3 wizard-stappen).** Wizard 1:1
  met de drie XD's en interactief doorlopen: stepper-labels, 10 soktype-tegels,
  aantal-default 250, upload-dropzone-copy, wensen-placeholder, aside "Wat
  krijg je?" (4 checks + directe contactgegevens), stap 2 (5 optie-tegels incl.
  "Geen extra's", Jouw input, Terug/Overslaan/Volgende), stap 3 (postcode-
  velden + "Gevonden adres"-chip "Voorbeeldstraat 12..." + Handmatig invullen +
  alle labels/placeholders + "Vraag offerte aan"), stepper-states kloppen per
  stap. Roze "Wat gebeurt er na je aanvraag?" + reviews + logostrip + FAQ-
  vragen exact. Live FAQ-antwoord 1 is écht (XD bevat daar designer-
  placeholdertekst — live is vóór op het XD). GEFIXT: hero had per abuis
  home's h1+USP's → nu XD-copy "Vraag een vrijblijvende offerte aan" (geel
  over de regelval) + Antwoord binnen 24 uur / Gratis digitaal ontwerp / Geen
  verplichtingen; "→ Bekijk alle vragen" toegevoegd; FAQ-contact-link →
  contact.html. Funnel-header blijft volledige navbar (Kulwants "voorlopig zo
  laten" van bedankt geldt ook hier — de offerte-XD's tonen wél de minimale
  variant).

- **over-ons.html — AFGEVINKT 2026-07-28, nul fixes nodig.** Alles 1:1 met XD:
  hero ("De mensen" geel + gallery-slider met echte foto's), "Hoe het begon",
  tijdlijn (8 kaarten, echte titels/volgorde), impact, "Waar we voor staan"
  (4 waarden), reviews, "Met oog voor duurzaamheid" (echte bodytekst — de
  "[Korte tekst overnemen.]"-placeholder is weg; link → duurzaamheid.html),
  CTA met beide knoppen ("Bekijk de collectie" ✓) en veggie-feet rechts;
  actieve Over ons-nav; alle 6 sliders draaien; 0 kapotte afbeeldingen.
  Klant-items ongewijzigd: "Sinds 2016" (XD zegt het hier zelf; home zegt
  2014), values-icoontjes (dashed placeholders tot exports), 3 review-quotes
  ×2 herhaald, 2020-tijdlijnkaart-copy ("zijn écht gaan knallen").

- **partners.html — AFGEVINKT 2026-07-28, nul fixes nodig.** Alles 1:1 met XD:
  hero (titel/tekst/2 marquees), 4 perks-kaarten exact, "Onze partners" + 5
  filterchips + 26 logokaarten, OTP-sectie (op-img1/2 + off-partner-socks +
  doodles + Kulwants golf), partner-FAQ (8 items, antwoord 1 = echte XD-tekst),
  Brochure en inspiratiegids (kaarten + placeholder-chips conform XD, formulier
  + sticker), standaard CTA, promo-float. 0 kapotte afbeeldingen.
  MICRO-COPY-CHECK: live herotekst "...hoe hoger je marge, en wij regelen..." —
  het XD lijkt "...hoe hoger je marge. Wij regelen..." te tonen (punt i.p.v.
  komma+en); op deze exportresolutie niet zeker leesbaar → check bij leesbaar
  XD. Bekende opens ongewijzigd: 3 marquee-foto-exports (VELORETTI-racket,
  antislip-zolen, teal-benen), partner-categorieën = round-robin-demo,
  FAQ 2-8 concepten, Download-links wachten op PDF's, XD-menu zonder
  Sokkencollectie = versimpeld artboard (standaard chrome gehandhaafd).

- **reviews-en-cases-detail.html — AFGEVINKT 2026-07-28, drie fixes.** Klopt
  met XD: hero (titel/sub/breadcrumb → reviews-en-cases), "Hoe het ging"
  (Aanleiding/Resultaat), specs-strip (Bamboesokken/25.000/Wit/2,5 week),
  "Het resultaat in beeld" = sanquin-1/2/3 ✓, quote-sectie (Claudia van der
  Pijl), "Bekijk de samenwerking"-video, "Andere samenwerkingen" (4 kaarten —
  "Klantnaam / [X] paar" staat OOK zo in het XD = designer-placeholder,
  klant-content). GEFIXT: (1) story-gallery-marquees draaien nu de
  Sanquin-fotoset (3 per kolom, per kolom geroteerd — waren generieke
  slider1-9), (2) "Inspiratie" actief in het menu (XD toont het, net als op
  downloads — cases vallen onder Inspiratie), (3) promo-float toegevoegd
  (XD toont hem). 0 kapotte afbeeldingen.

- **reviews-en-cases.html — AFGEVINKT 2026-07-28, zes fixes.** Klopt met XD:
  hero ("Zo pakte het uit voor anderen", sub met 250+ reviews — conform dit
  XD), Cases met TWEE filtergroepen (Type sok + Branche incl. "Bouw"), 8
  kaarten (XD-designer-placeholders "Klantnaam / [X] paar" = klant-content),
  Meer laden, blauwe case-sectie, gallery, logostrip, CTA. GEFIXT: (1) de FAQ
  had de standaard-vragenset → nu de 8 REVIEWS-specifieke XD-vragen; antwoord 1
  = letterlijk XD, antwoorden 2-8 = Claude-concepten (REVIEWEN — zelfde
  conventie als FAQ/partners; vraag 6 als "terug voor een herhaalorder"
  gelezen, XD-scan was onscherp); (2) dode `img.faq-feet` weg; (3) FAQ-contact
  → contact.html; (4) "→ Bekijk alle vragen" toegevoegd; (5) "Inspiratie"
  actief (XD, consistent met downloads/case-detail); (6) promo-float
  toegevoegd + "Bekijk volledige gallery" → `#cases`-anker (was `#`; de grid
  op deze pagina ís de gallery). Filters regressie-getest (2↔8 kaarten).

- **sample-request.html — AFGEVINKT 2026-07-28, één fix.** Klopt met het hi-res
  XD: h1 "Vraag een gratis sample aan" (gratis sample geel), formulier ("Wat wil
  je laten bedrukken?" + Max. 2 selecteerbaar — max-2 werkt, regressie-getest),
  10 tegels, "Waar sturen we het heen?" (postcode-velden + Gevonden adres-chip),
  legal-regel, outline #wantProof "Ik wil toch een proefontwerp" (toont de
  verborgen sample-proof-sectie — rijker dan de statische XD-state) + submit,
  aside "Wat krijg je?" (3 checks BeNeLux), roze "Wat er daarna gebeurt?"
  (incl. "[X] werkdagen / Placeholder tot Rick" — staat óók zo in het XD;
  NB de hero-USP zegt "Binnen 2 werkdagen in huis" — mogelijk is Ricks
  antwoord dus 2), reviews, logostrip, mini-footer. GEFIXT: hero-USP's waren
  home's set → nu de vier XD-USP's (Voel de kwaliteit voor je beslist /
  Gratis opgestuurd / Binnen 2 werkdagen in huis / Géén verplichtingen).
  Funnel-header blijft volledige navbar (bewust uitgesteld).
  STATE 2 ("proefontwerp", eigen XD) OOK AFGEVINKT: #wantProof toont de
  sample-proof-sectie 1:1 (Aantal paar "Bijv. 100" min 30, Opmerkingen
  "Vertel kort wat je wilt.", upload-dropzone, "Vraag offerte aan") en de
  originele submit-rij verdwijnt — exact de XD-state. EXTRA FIX (beide
  funnel-pagina's): de submit/Volgende-knoppen waren deels geel (.cta) waar
  ALLE XD-states donker tonen → offerte "Volgende" (stap 2) + "Vraag offerte
  aan" en sample "Vraag gratis sample aan" + "Vraag offerte aan" nu `.cta-dark`
  (stap-1-Volgende had die al). In browser geverifieerd (donker/wit).

- **toepassingen.html — AFGEVINKT 2026-07-28, twee fixes.** De "use case
  pillars"-XD bleek deze bestaande pagina te zijn (een eerder per abuis
  aangemaakte `toepassing-detail.html` + bijbehorende stylen-CSS/sitemap-entry
  is volledig verwijderd/teruggedraaid). Alles al 1:1 met het XD: h1 "Sokken
  als relatiegeschenk dat blijft hangen", hero-sub, hero-marquees met eigen
  `use-case-hero1..4`-exports, exact de XD-sectievolgorde (usecase-why →
  usecases-flat 6 kaarten → collection → cases → calculator → process-split →
  brand-intro → faq → cta), alle h2's woordelijk (incl. "Voor welke bedrijven
  werken reguliere sokken?"), 8 pillar-FAQ-vragen ("Werkt dit ook voor een
  klein team?" …), promo-float; sliders + calculator draaien; 0 kapot.
  GEFIXT: FAQ-contact-link → contact.html (was `#`) en "Inspiratie" actief in
  het menu (consistent met downloads/reviews-cluster).

- **waarom-sokkies.html — AFGEVINKT 2026-07-28, nul fixes nodig.** Alles 1:1
  met XD: intro-masonry (6 kaarten, titels + exact de geplaatste fotoset incl.
  ws-hero-img2/3/4), kaartteksten woordelijk, compare-tabel (10 rijen, De
  rest-kolom X/X/X/Soms/Vaak/Soms/X/Soms/Soms/X exact), "Wat je bij ons
  krijgt" (6 punten + ws-get-img1..4-collage in XD-volgorde), CTA "Benieuwd
  wat het voor jou kost?", Kulwants shapes (cyaan golf + witte wiggen +
  sokkenpatroon-tegel) renderen correct, promo-float aan, geen actief
  menu-item (conform XD), 0 kapotte afbeeldingen.

- **werkwijze.html — AFGEVINKT 2026-07-28, vijf fixes (LAATSTE pagina van de
  XD-testronde — alle 22 pagina's zijn nu getest).** Klopt met XD: hero
  ("Geen gedoe, geen verrassingen." + sub + ch-marquees), "Zo werkt het, stap
  voor stap" (stap-kaarten met Image placeholder-chips = óók zo in het XD,
  bekend), USP-chips, cases, gallery, ROZE calculator, "Zo laat je sokken
  bedrukken bij Sokkies"-tekstblok, CTA; actieve Werkwijze-nav; alle 5 sliders
  + 7 staffelrijen. GEFIXT: (1) FAQ had de standaardset → nu de 8
  werkwijze-vragen uit het XD ("Hoe lang duurt het hele traject…" antwoord 1 =
  letterlijk XD; 2-8 Claude-concepten — REVIEWEN); (2) dode `img.faq-feet`
  weg; (3) FAQ-contact → contact.html; (4) "→ Bekijk alle vragen" toegevoegd;
  (5) promo-float toegevoegd (XD toont hem). 0 kapotte afbeeldingen.

## Code-audit fixes (2026-07-27, front-end ongewijzigd — in browser geverifieerd)

Alle punten uitgevoerd met de eis "nothing should be disturbed in front-end";
computed styles en gedrag per pagina gecontroleerd in de preview (0 console errors).

- **custom.js multi-instance refactor**: alle Swiper-inits en componenten
  (dz-certs-tabs, pt-partners-filter, faq-accordion, promo-float-close, nl-popup)
  element-gebaseerd (`querySelectorAll().forEach`) met sectie-gescoped nav via
  `el.closest(...)`. `verticalMarquee(el, reverse)` neemt nu een element.
  Geverifieerd: home (7 sliders), over-ons (gallery/timeline/reviews/2 marquees +
  nav), partners (2 hero-marquees, filter 26→7→26, accordion), duurzaamheid (tabs),
  popup (auto-open + sessionStorage-cap `nlPopupShown` + close).
- **stylen.css geconsolideerd**: nieuw blok "Nieuwe pagina's — gedeelde regels"
  bovenin (na nl-popup) met (1) breadcrumb-clearance `padding:115px 0 0` voor
  over-ons/duurzaamheid/downloads/contact/juridisch/waarom-sokkies, (2) haak-pijl-
  linkbasis `.faq-more/.duurz-link/.dl-link/.pt-dl-link` (+ gezamenlijke hover),
  (3) placeholder-chip `.pt-dl-ph/.dl-ph`, (4) input-basis `.pt-dl-input/
  .dl-niets-field input/.ct-field input+textarea`. Per-page rules houden alleen
  hun unieke declaraties (marges; `.ct-field` houdt `font-family:inherit`);
  volledig gedekte rules (.dl-link, .dl-ph, .dl-niets-field input, .pt-dl-ph)
  zijn verwijderd.
- **Nieuwe tokens in style.css :root**: `--cyan-bright:#7CE7F1` (gebruikt door
  home's `.designed:before` + `.brand-intro` — identieke waarde, computed
  rgb(124,231,241) geverifieerd) en `--input-border:#c9c2ba` (alle drie de
  `#c9c2ba`-literals in stylen vervangen via de gedeelde input-rule).
  Kulwants `#87e1f0` op `.ws-compare` bewust NIET vertokenized.
- **Heading-hiërarchie nieuwe pagina's**: alle `h5`/`h6` binnen `<main>` van
  over-ons, duurzaamheid, partners, downloads, contact, juridisch, 404, popup en
  waarom-sokkies zijn nu `h3` (semantisch juist onder de h2-sectietitels; ACF/SEO).
  stylen-selectors in lockstep hernoemd; `.timeline-swiper h3` kreeg expliciet
  `font-size:var(--h5-font-size)` (had geen eigen size — de var wordt óók door
  responsive.css per breakpoint geschaald, dus identiek op elke breedte).
  UITZONDERINGEN (blijven h5, gedeelde componenten identiek op elke pagina):
  `.footer-heading` (buiten main), `.promo-float-title`, `.nl-popup-title`.
  NB pre-existing (niet aangeraakt): `.pt-dl-form-title{font-size:26px}` verliest
  van `.pt-dl-card h3{22px}` (hogere specificiteit; was met h5 al zo) — de
  form-titel rendert 22px, net als vóór de audit.
- Zie ook de OPGELOST-regels bij Known issues: `lang="nl"`, favicon,
  configurator-demo-rename.
- **Class-vrije content-elementen (2026-07-27, tweede refactor-ronde)**: alle
  ±120 classes op `h1`–`h6`/`p`/`ul`/`ol`/`li` (400 HTML-tokens, 228
  CSS-selectors over style/stylen/responsive/sitemap-inline) omgezet naar
  parent-gebaseerde selectors — zie de nieuwe CSS-conventie hierboven.
  Aanpak per conflict: child-combinators (o.a. `.cta-final-panel > .container >
  p` voor de CTA-sub vs `.cta-final-row p` voor de contactregel), structurele
  selectors (`.staffel-head h5:first/last-of-type`, `.sample-card >
  h3:nth-of-type(2)`, `.ct-direct p:nth-of-type(4/5)`, `.dz-points-text >
  p:first/last-of-type`, `.quote-aside ul:first/last-of-type`) en `:is()`-groepen
  (`:is(.footer-col,.footer-news) :is(h4,h5)`, `:is(.gift-body,.weave-body) ul`,
  `:is(.impact,.promises,.steps-section) > :is(.container,.container-md) > ul`).
  Home's process-h2 is `.process:not(.conf-works)`-gescoped (configurator-versie
  heet `.conf-works`). Dode regels die vóór de refactor al door
  `.banner-section h1` werden overschreven zijn verwijderd (alleen
  `.thanks-hero h1{margin-bottom:6px}` bleef effectief); de 26px van de oude
  `.pt-dl-form-title` was al dood → nieuw `.pt-dl-form-card h3` zet alleen
  `line-height:1.2`. GEVERIFIEERD met een golden-master diff: computed styles +
  posities van ALLE h/p/ul/ol/li-elementen op alle 22 pagina's, vóór vs ná, op
  1920px — 0 verschillen; sliders/tabs/filters/accordions/calculator/popup
  functioneel herbeproefd (0 console errors). Valkuil voor later: bij een
  compound-selector waar beide classes op HETZELFDE element staan (bijv.
  `.brands.brands-inner`, `.quote-card.sample-card`) wordt `.a .b tag` een
  dode self-descendant — plat schrijven naar `.a tag`.
- **Bewust uitgesteld naar de WordPress-fase** (niet vergeten): (1) de ±669
  gedupliceerde inline-SVG's → sprite/partials (externe `<use>` breekt over
  file:// en zou Kulwants lokale testen breken), (2) form-stubs consolideren
  (WordPress vervangt ze toch; alerts verschillen per formulier), (3) h5/h6 op de
  OUDE pagina's (delen componenten/chrome met elkaar — bij de theme-port doen),
  (4) beeldcompressie (~35 MB media, 41 bestanden >300 KB; geen pngquant/optipng
  op deze machine — vóór oplevering comprimeren).

## Responsive per pagina — status (2026-08-04)

- **Collectie.html — KLAAR in alle banden** (1440-1679 → 1280-1439 → 992-1279 →
  768-991 → 521-767 → ≤520; specs Kulwant per band, floor-anchored kopieerflow
  met dedup per band + home-gedeelde selectors beschermd (calc-panel h3,
  case-text h3 op mobiel). Testimonial-slider per band in custom.js:
  basis 1.23/gap 12 (mobiel), 521: 1.33, 768: 2.1, 992: 3.5, 1680: 4 (gap 20).
  Compare-tabel: vaste breedte + horizontale scroll met eigen scrollbar-design
  vanaf tablet (1320px) en mobiel (860px, labelkolom 180px, td's 13px).
  Mobiel-bijzonderheden: hero gecentreerd met 100%-CTA's (knoppen-onder-gallery
  uit het XD is TERUGGEDRAAID — Kulwant bespreekt met designer; bij akkoord
  waarschijnlijk markup-wijziging nodig), case-:after = 400px blauw kleurvlak
  (sok-doodle vervalt alleen mobiel), 13px-microtekst = calc(body−2)
  (buiten PDF-inventaris, bewust; overweeg 13 als mobiele body-sm).
- **product-detail.html — KLAAR in alle banden (2026-08-05).** Zelfde flow als
  Collectie (kopieerblokken + specs Kulwant per band). Mobiel-bijzonderheden:
  NIEUWE component `.pdp-sticky` (fixed CTA-balk onderin, markup vóór de footer,
  base verbergt hem — alleen ≤520; footer krijgt 115px padding via
  `.pdp-sticky ~ footer`); hero volledig gecentreerd met prodMain full-width en
  thumbs als horizontale scroll-rij (90×90, gap 6, rechts uitlopend);
  prod-actions + prod-cost verborgen (sticky balk vervangt ze); staffel-mb was
  al 35 (gedeeld met tablet-restack); versus-tabel past nu IN de viewport
  (container zonder zijpadding, thead 45/26/29 — let op: tbody-th-breedtes
  doen niks door table-layout:fixed, altijd via thead sturen), rij-pillen
  zonder buitenranden, ticks 24px, SOKKIES-logo-svg 60px; weave full-bleed
  scroll-rij + shape op 350%; suggestion-slider base 1.325 (= 1 kaart + 35%
  zichtbaar t.o.v. de VIEWPORT — swiper heeft overflow:visible!) met knop
  onder de slider (display:contents + order, swiper kreeg width:100%/
  min-width:0 tegen flex-blowout); usecases = uniforme 2-koloms grid
  (wrappers via display:contents, head grid-column 1/-1, expliciete orders
  1-6 in mock-leesvolgorde, imgs 145px, bodytekst verborgen — regels
  masonry-gescoped zodat toepassingen's .usecase-* niet meeverandert);
  cases-pdp: gele :after-strip 350px onderin (Collectie-patroon).
  CONTENT-FIX site-breed (leesbare mobiel-XD, lost het open item van
  2026-07-28 op): usecase-titels hergekoppeld — Van Stapele=Promotionele
  giveaways, Chunky=Sportclubs & teams, McDonald's=Corporate gifts,
  Oral-B=Personeelsgeschenken (was al goed). NOG 2 EXPORTS NODIG: het XD
  toont bij Evenementen een Garden Gourmet-plankfoto en bij
  Relatiegeschenken een Lotus-koekjesfoto — media heeft ze niet;
  sportclubs-teams.png (XXX-voetbal) en evenementen.png (SLAM-runner) staan
  er als stand-ins met de juiste titels. NB: `.prod-info h1` volgt bewust
  var(--h2-font-size) (base-regel, origineel design).
- Code-audit 3 pagina's (2026-08-05): braces/fences/tags/parens 0 fouten,
  9 banden intact, geen h-scroll op 390/640/900/1100/1350/1600/1920 (PDP)
  en 390/1920 (home+Collectie), goedgekeurde waardes home/Collectie
  ongewijzigd, 0 console errors. Pane-artefact: swiper herberekent
  breakpoints niet bij pane-resize (verse load is correct).
- **configurator.html — KLAAR in alle banden (2026-08-06).** Zelfde flow
  (kopieerblokken + specs Kulwant per band; 521-767 goedgekeurd zonder eigen
  specs = 768-state). Bijzonderheden: `.conf-bg` is een WRAPPER-DIV geworden
  (was <img>, zelfde patroon als design-bg-union) met de svg op NATUURLIJKE
  schaal in base (height 1355px, top center, snijdt zijkanten af op smaller);
  banden overriden met cover + eigen height/top/position. NIEUWE mobiele
  component `.conf-sticky` (fixed "Gratis proefdesign"-knop, gecentreerd
  niet-full-width, witte strook = HALVE knophoogte via ::before 30px;
  base verbergt, footer-pb 65). Scoping-conventie toegepast: conf-works voor
  process-regels (o.a. override van Collectie's tablet `.process-left{66%}`),
  `.testimonial.testimonial-light`, `.cases.cases-solid`,
  `.configurator-section .conf-preview-card{350px}` (PDP houdt 600);
  `.conf-preview-card img{border-radius:25px}` is bewust COMPONENT-niveau
  (geldt ook op PDP, 768↓). Mobiele pijlen in de USP-lijst: content:url kan
  niet schalen → als background 9×11 met top 5. Token-afwijkingen (gemeld):
  conf-check h5+8/body+2/body+4, ul-li-h5 +2. FIX onderweg: hero-h1 had
  "sokken"+"in" aan elkaar op mobiel (br display:none) → spatie vóór de <br>
  in de markup (desktop-neutraal).
- **CASE-VARIANT REFACTOR — OPTIE A (2026-08-06, besluit Kulwant):**
  `.cases:before` en variant-:before's hadden gelijke specificiteit (volgorde
  besliste — botste in de banden). ALLE case-variantselectors zijn nu
  COMPOUND: `.cases.conf-designed`, `.cases.cases-solid`, `.cases.cases-pdp`,
  `.cases.cases-bg-pink` (style.css 16 selectors; testimonial-delen in
  gegroepeerde selectors bewust NIET aangeraakt). LOCKSTEP in responsive.css:
  de 6 PDP-band `.dubble-left`-regels + mobiele h2-regel óók compound (waren
  anders door base overruled). Geverifieerd: conf-designed toont weer z'n
  eigen shape, PDP-bandwaardes intact, werkwijze/home/reviews ongewijzigd.
  CONVENTIE VOORTAAN: case-variantregels ALTIJD compound schrijven.
  OPEN: de testimonial-familie (.testimonial-light/-yellow/-offer vs base)
  heeft dezelfde tie-ziekte — zelfde behandeling t.z.t. op verzoek.
- Sweep configurator (2026-08-06): 390/640/900/1100/1350/1600/1920 — 0
  h-scroll, bandwaardes correct, 0 console errors; guards Collectie
  (process-split-inner 42.2%/145, testimonial), PDP (card 600, doodles),
  werkwijze (cases-bg-pink) gecheckt.
- **werkwijze.html — KLAAR in alle banden (2026-08-06).** 1440- en
  1280-band: GEEN eigen regels nodig (pagina draait volledig op gedeelde
  patronen: coll-hero, home-calculator, chips, PDP's brand-light-waardes —
  door Kulwant goedgekeurd). 992: eerste blok (steps-section 90/0/70,
  step-card-img 380/r25, body 50/0-30, pink-shape 85%/-50). 768: body
  40/0-20, pink-sectie 90/0, calculator-pink pt 80 (compound-conventie).
  521: pink-shape 95%/-150 + BANDBREDE `.cta-final-feet`-override
  (-65%/20px/41% — vierde globale feet-regel in die band, zelfde rolling
  patroon als eerdere rondes; bij klachten per pagina scopen). MOBIEL:
  sticky-knop = gedeelde `.conf-sticky` (alleen markup gekopieerd; base-
  comment zegt nu "gedeelde component"); feet-override bewust NIET
  meegekopieerd (mobiel heeft goedgekeurde home/Collectie-feetregels);
  steps-h2 210px gecentreerd (token 32); designed-regels
  `.cases-bg-pink`-gescoped (home's designed-sectie beschermd); NIEUWE
  marker-class **`ww-brand`** op de brand-intro-sectie (regel 661) omdat
  `.brand-intro.brand-light` gedeeld is met PDP — PDP houdt mobiel
  110/150 + doodle bottom 10% (guard-gecheckt), werkwijze 100/130 + 5%.
- **reviews-en-cases.html — KLAAR in alle banden (2026-08-06).** 1680+
  zonder regels; 1440: case-card-img 320 (kaartcomponent gedeeld met de
  detail-pagina — bewust mee); 1280: grid 3-up + sectie 70/0/50; 992:
  img 280 + beige-strip pb 0; 768: hero-p 60%, chips 8/14, grid 2-up;
  521: hero-p 90% + NIEUWE variant-class **`review-cases`** op de blauwe
  cases-sectie (regel 416, compound-conventie) met shape-tuning; MOBIEL:
  hero-br verborgen (mét spatie-fix in markup), filterrijen = label+chips
  op één regel met INTERNE h-scroll (let op: de oude stackregel
  `align-items:flex-start` liet de groep naar content-breedte groeien —
  width:100% pint hem, anders pagina-overflow), kaarten 160/r15,
  shape -60px/80% top + pt 160, sticky-knop-markup (gedeelde component,
  nu op 3 pagina's). OPGERUIMD in deze ronde: dubbele `.cases`-regels in
  de 1280- én 992-band (Kulwants keuze: `padding:95px 0 50px` wint —
  geldt bandbreed, dus óók home; 76/40-oneliners verwijderd) en de oude
  cascade `.case-grid`-regels in 768/521.
- **SITE-BREED (2026-08-06): brands-marquee.** (1) Full-width in BASE:
  `.brands .brands-swiper{100vw + calc-marge}` — de `.brands`-prefix is
  VERPLICHT want swiper-bundle.min.css laadt NA style.css en zijn
  `.swiper{margin-left:auto}` wint anders de tie. (2) custom.js kloont de
  logo-set tot de strip ≥4× viewport (cap 80 slides; schatting met gap
  40) — Swiper 11's "Loop Warning" (te weinig slides, naad
  haperde/stond stil) is daarmee overal weg.
- **reviews-en-cases-detail.html — KLAAR in alle banden (2026-08-07).**
  1440: sock-duddle 180/18%, story-gallery 720 (compound
  `.impact-inner.case-story-inner` — home-impact beschermd), video
  180/0/130, `case-bg-union` = WRAPPER-DIV (was <img>; Union-bg-g.png
  1921×1392 op natuurlijke schaal + vaste hoogte, zelfde patroon als
  conf-bg) met band-overrides, result-imgs 490 (NB: base
  `rotate(-3.5deg)` op de grid — offsetHeight is de maat, recten lezen
  groter). 1280: video-inner 480, union -34%/1150; de eerdere
  case-grid-3-up-regel is hier VERWIJDERD (keuze Kulwant — geldt óók
  voor de grid-pagina, terug naar 4-up; 992 hield 3-up). 992: gallery
  580, specs-strip 0/0/40 + case-spec r15, imgs 410, duddle 140/30%,
  video-doodle-r, union 1103. 768: spec-cards 15/20/h80/gap6 (grid 10),
  imgs 340 + gap 12, duddle uit, quote 100%, result-bg 75%, union
  1019/46%-left/184%. 521: result-grid = full-bleed scroll-rij (geen
  rotatie), marker-class **`case-result-detail`** (regel 314; bg none +
  rotatie-clip), duddle terug 110/36%/45°, video bg none + rel/z-1,
  union -45%/1060/245%. MOBIEL: scroll-rij mét rotatie terug +
  snap-center 1 vol + 15%/15% (LET OP: `min-width:0` op de img was
  nodig — de automatische replaced-minimum (ratio × 340px) won anders
  van flex-basis), quote h5+2/body+2 (gemeld), video-inner 190, union
  -50%/1010/20%-left/243%, others-container 10px zijpadding, duddle
  90/46%/45°/left 38%, `.case-story{overflow:hidden}` (gallery-bleed,
  zelfde patroon als home-impact), sticky-knop-markup (4e pagina).
- **BUGFIX site-breed (2026-08-06): topbar-marquee-guard** stond in
  custom.js op 991 waar besluit/comment ≤520 zegt — elke load op
  521-991 kreeg gedupliceerde topbar-items zónder marquee-CSS =
  h-scroll op alle pagina's. Nu ≤520 mét teardown/re-init via
  mql-change (draai/resize-proof; klonen netjes verwijderd bij >520).
- **offerte.html — KLAAR in alle banden (2026-08-07).** quote-*/
  application-*/stepper-regels bewust ONGESCOPED (gedeeld met
  sample-request als baseline). 1440: quote-wrap 1fr/382 gap 20,
  aside/card-paddings, type-picker 10/10, `application-bg-shape` =
  WRAPPER-DIV (was <img> op BEIDE funnelpagina's; bg-pink-shape.svg
  1920×776 natuurlijke schaal + vaste hoogte; LET OP: `left:0` was
  nodig — zonder pin schoof de statische positie mee met
  sectie-padding), sok-doodle `:after` = BACKGROUND i.p.v. content:url
  (schaalt nu wél via width; base 347.5px + aspect-ratio). 1280:
  doodle 192/-27%, shape 560/bottom-left. 992: quote-wrap gestapeld,
  aside 2-KOLOMS met verticale divider (structurele selectors,
  divider hergebruikt), picker 20/10, steps 82%. 768: card/aside 20,
  picker 4-up, MARKER-CLASS **`offerte-banner`** op de banner (regel
  223, patroon configurator-banner) voor usps-één-regel +
  paddings; faq-light-override (bandgeneriek .faq had pb 220).
  521: stepper-labels verborgen + dots één regel strak (15px gap,
  flex-basis-reset), picker 3-up, aside terug gestapeld, steps
  num-links (auto/1fr-grid), mini-footer-left uit. MOBIEL: usps
  kolom, picker 2-up + pick-img 150, quote-card kaal (padding 0,
  geen rand), aside verborgen, dropzone = PILL-KNOP "Upload je
  bestand" (span-paar `.dz-desktop`/`.dz-mobile` in markup regel 388;
  rand = .cta-light-hairline; label display:block tegen
  shrink-wrap), application: pt 110 + roze ::before-strip 450px
  (svg-fill #ff8ce6 = --pink) + shape top center/150%, steps
  1-koloms met num-links, NIEUWE component **`.funnel-sticky`**
  (contactbalk Bel ons/WhatsApp/E-mail, eigen outline-icons,
  markup vóór de mini-footer; base verbergt).
  BUGFIX: wizard-`render()` gooide élke load een uncaught TypeError
  (`form.closest('.quote')` bestaat niet — sectie heet
  .quote-section) waardoor ALLE IIFEs erna stierven op deze pagina
  (FAQ-accordion, filters, topbar-marquee…) — nu guarded fallback in
  custom.js (±regel 327). LET OP kopieerfout-les: bij het mobiele
  samenvoegen is éénmalig een bandoverschrijdend segment geplakt
  (nested @media, +2890 regels) — gedetecteerd via de fence-telling
  (9→10) en volledig hersteld; segment-grenzen ALTIJD checken.
- **sample-request.html — KLAAR in alle banden (2026-08-07).**
  Offerte-tweeling: alle gedeelde quote-*/application-*/stepper-regels
  golden al (bewust ongescoped als funnel-baseline); alleen de
  markup-delen gespiegeld: `application-bg-shape`-wrapper (r482),
  `offerte-banner`-marker (r223 — zelfde naam op beide funnelpagina's),
  dz-desktop/dz-mobile-spans (r432) en funnel-sticky vóór de
  mini-footer (r554).
- **bedankt.html — KLAAR in alle banden (2026-08-10).** Vooraf: de
  onzichtbare follow-sectie op 1920 was de laatste CSS-mask — fix staat
  bij Known issues. Banden: 1440 follow-outer-main 860; 1280 +
  thanks-status 80/0/0, thanks-steps mb 80, follow-inner nowrap/gap 40,
  newsletter-card 35; 992 + steps gap 40, wait-img 280; 768
  follow-inner wrap, status 60/0/0, steps mb 60; 521 status:before uit,
  steps gecentreerd als blok met dot+info INLINE (step = grid auto/auto,
  justify start na bijstelling, text-left; dot grid-row 1/3
  align-center, mb 0), follow padding 0. LET OP: 521 én ≤520 hebben nog
  het oude cascade-"Bedankt page"-blok — het nieuwe blok wint elke
  overlap (bewust gemerged; niet-botsende oude regels doen mee: steps
  1-kol, wait-grid 1-kol, follow-inner column, newsletter-row column,
  hero pt 50). MOBIEL: follow mt -190 + hele sectie gecentreerd
  (inner align/text-center, socials justify-center); funnel-sticky-
  markup toegevoegd (component nu op offerte + sample-request +
  bedankt; CSS was al gedeeld).
- **Code-audit 10 responsive-pagina's (2026-08-10, alles schoon):**
  braces/fences/tags/assets/form-stubs 0 fouten; de 402 geschaduwde
  declaraties uit de property-scan zijn de BEWUSTE copy-down-lagen
  (later-wint = de goedgekeurde bandstaat; laten staan tot de WP-port).
  Enige echte vondst: de mirror-TESTSERVER serveerde die ochtend een
  stale pre-wizardfix custom.js (uncaught scrollIntoView r428) — de
  Dropbox-bron was altijd correct, eerste rsync verving hem; sindsdien
  0 errors. Sweep 10 pagina's × 1920+390 + bedankt-middenbreedtes:
  0 h-scroll, stickies/varianten/filters allemaal correct.
- **toepassingen.html — KLAAR in alle banden (2026-08-10; eerste
  stylen-pagina in de rondes).** Gedeelde secties draaien op bestaande
  bandregels (coll-hero, collection, cases, calculator, process-split,
  brand-light, faq, cta). PDP-lek gedocumenteerd en bewust gehouden:
  kale `.usecases{padding-top:100px}` (1440/1280/992-banden) en
  `.usecase-body h5{h5−3px}` (992) bestonden al en gelden ook hier.
  `.toepassingen .cases:after` in stylen-BASE geconverteerd van
  content:url naar background+aspect-ratio (347.5px natuurlijk, zelfde
  patroon als offerte-doodle) zodat bandbreedtes het sok-icoon écht
  schalen. 1440: why pb 40, cases pt 230/after 220, calc-bg center
  bottom, uc-bg-yellow-shape 520, doodles 140 (page-scoped). 1280:
  kopie ongewijzigd goedgekeurd. 992: why pb 0, flat-img 320,
  collection-beige mt 20/:before -460, `.toepassingen
  .process-split-inner{50px/47.2%}` en `.toepassingen
  .brand-intro.brand-light{90/100}` (beide page-scoped — kaal zou
  Collectie resp. PDP/werkwijze raken; guards browser-gecheckt). 768:
  de process-split-override is VERWIJDERD → pagina volgt de generieke
  gestapelde tabletlayout (mobiele stijl, band-fonts; verzoek Kulwant
  "voor alle oude pagina's zelfde stijl" — Collectie/configurator
  stonden er al op), why-ul 2-kolom, flat-img 240/card-pad 8/grid-gap
  10, doodles 80 (left ook top -50), cases:before `left 80% top -120px`
  (4-value edge-syntax — "80% top -120px" alleen is invalide CSS),
  calc 33% bottom. 521: usecase-cards 2-up, after 130, cta-final-feet
  48% BANDBREED (rolling patroon van die band). MOBIEL: why pt 80 +
  alles links (intro-p had center + margin:auto), why-ul 1-kol/gap 20,
  cards 2-up via `repeat(2, minmax(0,1fr))` (kaart-mincontent maakte
  1fr-kolommen ongelijk — huisfix), img 124/radius 15, collection-beige
  -140px/140%, `.toepassingen .collection-img{200}` (page-scoped, home
  houdt 295), cases 150/mt 0, calc 28% bottom/top -600, li-h6 mb 0,
  flat mt 0/pt 60. NIEUWE component **`.uc-sticky`** (mock 2026-08-10):
  witte fixed strook onderin met de TWEE hero-CTA's gestapeld (cta →
  offerte, cta-light → Collectie), radius 15 boven, gap 10, footer-
  clearance 130; markup vóór de footer, base-hide in style.css naast
  funnel-sticky, regels alleen ≤520.
- **veelgestelde-vragen.html — KLAAR in alle banden (2026-08-10).**
  1440: faq-cat-group mb 70. 1280: mb 60, faq-cats-filter gap 5 en
  `.faq-page .chip{10px 18px}` (page-scoped — .chip is gedeeld met
  reviews-en-cases). 992: kopie ongewijzigd goedgekeurd. 768: cat-group
  40, faq-cats pt 40, open-item vraaglijn uit (`.faq-page
  .faq-item.is-open .faq-q{border-bottom:none}`). 521 + MOBIEL: chips →
  DROPDOWN — huis-dropdownpatroon (zelfde component als de calculator,
  opent altijd omlaag): markup `.dropdown.faq-cats-select` naast de
  chips, base-hide in stylen, wiring in de FAQ-IIFE (option →
  chip.click(), tweerichtingssync). Eerst native `<select>` geprobeerd —
  de OS-popup tekende over de hero (niet stuurbaar) → vervangen.
  LESSEN: (1) de `.case-filter`-scrollrij (reviews-regel) knipte het
  dropdown-paneel binnen de rij af → `.faq-cats-filter{overflow:visible}`
  in beide dropdown-banden; (2) dropdown/select als flex-item heeft
  `min-width:0` nodig (flex-minimum = breedste optie → rij liep uit
  beeld). Trigger-tune beide banden: padding 12/15/14, radius 8 (open
  8/8/0/0). Mobiel verder: cats-list mt 40, cat-group 60, en de
  conf-sticky ("Gratis ontwerp binnen 24 uur" → offerte.html).
- **over-ons.html — KLAAR in alle banden (2026-08-10; tweede
  stylen-pagina).** STRUCTUREEL VOORAF: de story-grid liep onder
  ±1876px viewport uit beeld (kolommen bottomden op de vaste
  collage-breedtes 811+100+805=1716) → BASE-fix in stylen:
  `minmax(0,1fr)`-kolommen + collage-imgs op flex-ratio 325:458 met
  aspect-ratio en min-width:0 (op 1920 render-identiek).
  `.timeline-year` (h2−6) en `.values-num` (body-sm+2) van harde px
  naar token-calc. Timeline-JS-breakpoints op de bandenkaart: 992→2.81
  ("2 vol + 60%", offset-gecompenseerd), 1280→3.5/20, 1440→3.5/40,
  1680→4.45 (basis); mobiel 0→1.72/20 (1 vol + 60%); reviews-slider
  0→1.35 (1 vol + 25%). SITE-JS-FIX: slider-gutter-offset = container-
  left + PADDING-left — banden met 100%-container leveren de gutter via
  padding en rect.left gaf daar 0 (timeline + reviews). Hero-gallery
  per band: 1440/1280/992 "2 vol + 2 half" (W=(100vw−60)/3, strip
  −(W/2+G), verbrede swiper-box, .gallery knipt); 768 idem + h 340 +
  pt 0 → STAGGER OMLAAG GEDRAAID (met pt 0 knipte de .gallery-box de
  −25-slides onvermijdelijk; zelfde compositie: 3n+1 op 0, rest +25);
  521 "2 vol + 2×5%-slivers" (gap 14; shift 0.95W ZONDER gap —
  fase-les); mobiel "1 vol + 40%" h 158, gutter via swiper
  padding-left 20. 521: story gestapeld à la PDP-usecases —
  minmax(0,1fr), want kale 1fr floort op de intrinsieke paarbreedte;
  duurz-collage 100%. MOBIEL: story = masonry-mock (tekst boven mb 30,
  rij 1 sm+lg, rij 2 lg+sm via row-reverse, desktop-offsets genuld,
  gap 10; replaced elements stretchen niet vanzelf in grid-cellen →
  width:100%); timeline-nav = ONDERBALK met voortgangsstreepjes
  (nieuwe `.timeline-dashes`-markup + Swiper-pagination; knoppen
  flex:0 0 auto, dashes flex 8-26px; `.timeline-head{position:static}`
  als nav-anker en dáárom `.timeline:before{z-index:-1}` — de shape
  bedekte anders de headings), timeline 160/-90 + :before 300/cover,
  values 130/0/80 + :before 320/cover + h3 = h6-token + num mb 10,
  duurz 0/220 + doodle 84/-34 met left-cap (h-scroll), impact-shape
  right 6% top + p-br-hide (page-scoped), feet 150/-243/10, banner
  50/0/50, conf-sticky (component nu op 6 pagina's: configurator,
  werkwijze, beide reviews, over-ons, veelgestelde-vragen).
- **duurzaamheid.html — KLAAR in alle banden (2026-08-10).** 1440:
  feet gegroepeerd met over-ons (`.over-ons, .duurzaamheid` 260/-330),
  certs:before cover + right 30% top, certs-inner 300px/gap 50, pane
  1fr/460 gap 40. dz-points volgt overons-duurz/cases in ALLE banden
  (verzoek): 992-seed 45%-kolom met groot beeld eerst (order:-1 +
  `flex:0 0 auto` — in kolomrichting kaapt de base-flexratio anders de
  hoogtes), 768 260/120, 521 gestapeld, mobiel = mock (tekst boven,
  sm+lg-paar naast elkaar op eigen ratio's, collage relative/z-1).
  1280: certs 260/gap 40, pane 390, points 620px/1fr, feet 210/-270;
  LES: de pane-fotokolom was vast 557px → overflow onder de
  1920-container (zelfde klasse als de story-grid-les). 992:
  CERTS-MENU ALS DROPDOWN (mock 2026-08-10) — intro centraal over de
  volle breedte, inner 1-kolom met 60px gereserveerde triggerruimte,
  menu ABSOLUUT (coral bg, wit kader r12, padding-left 30, draaiende
  chevron-:after): de open lijst OVERLAPT de panes dus geen
  pagina-sprong; dichte staat via `li:has(button.active)`; JS-toggle in
  de dz-certs-IIFE (klik op actieve rij opent, keuze sluit,
  buiten-klik sluit; ≤1279-gate, desktop ongemoeid); panes pt 50, keur
  pt 0, certs pt 0 + :before right 18% top, feet 160/-201. 768: pane
  300, keur-kaarten 1 per rij, points gap 40; LES kopieerfout: de
  dz-pane-regel ontbrak eerst in de kopie → base 557 lekte terug
  (altijd het VOLLEDIGE bovenblok meenemen). 521: panes in 2 rijen
  (pane 1fr, foto vol breed onder de tekst), certs pb 100, points pt 0.
  MOBIEL: certs pb 80 + intro-br-hide, points-mock, conf-sticky
  (8e sticky-pagina... 7 pagina's met conf-sticky).
- **waarom-sokkies.html — KLAAR in alle banden (2026-08-10).** Twee
  familie-kopieën op verzoek: (1) ws-intro-grid volgt de
  usecases-masonry van de PDP in ALLE banden — kleine kaart per
  rijvariant (`.ws-row-sm-lg` eerste / `.ws-row-lg-sm` laatste kind),
  beeldmaten 353/253 → 290/210 → 290/180 (47%) → 318/222 (1-kolom,
  head centraal) → idem 521 → mobiel de OPGELOSTE grid die daarna op
  verzoek 1-KOLOM werd (kaarten vol breed, gap 20, teksten weer aan,
  imgs 280, kaart+img r15); eigen offsets (ws-card-offset/ws-row-gap)
  per band geneutraliseerd; LES: de mobiele img-regel moest de
  base-selectorvorm (0,3,1) spiegelen — kale `.ws-card img` verloor de
  tie. (2) ws-gets volgt de VOLLEDIGE process-split-familie (eerst
  alleen de inner gekopieerd — correctie Kulwant: álle regels): sectie-
  paddings, h2-stappen (h2+8 op 1440), 66%/100%-linkerkolom, lijstritme
  20/0/25, collagebeelden 317/280/280/vierkant/vierkant/170.
  Wedge-clearance daarna per band terug: pt 280/280/260/260/220/190.
  `.ws-card-body h3` HERIJKT in stylen-base: h5−1 i.p.v. h3−12
  (identiek 22px op 1920, proportioneel in de banden — de vaste −12
  werd daar 14px); zelfde anti-patroon staat nog op dz-keur-card,
  pt-perks-card, pt-dl-card en dl-card-body (GEFLAGD, nog niet
  omgezet). 992: ws-gets-num flex 70 + bandbrede rolling feet
  -56%/69/28% (over-ons/duurzaamheid behouden hun scoped feet).
  768: intro-head mb 20 / h1 mb 16 / p 0 auto. MOBIEL verder:
  intro-golf right 20% top/250/bottom -40 (spec kwam binnen als
  ".ws-card-body p" — shape-trio herkend en zo toegepast),
  compare-tabel min-width 580 in de scroll-wrapper + logo-svg 77,
  koppen links, compare-h2 mb 30, gets-shape left 32% top/200/-80,
  nums 20, li 10/0/15 gap 20, pijl top-uitgelijnd (align-self).
  Conf-sticky alsnog toegevoegd (2026-08-10, zelfde als duurzaamheid;
  9e vermelding — component nu op 8 pagina's).
- **partners.html — KLAAR in alle banden (2026-08-10).** 1440:
  band-scoped tokenfixes `.pt-perks-card h3` (h5−1 — base's −12 blijft;
  per band herhaald, afspraak Kulwant) en `.pt-partners h2` (h5+1 ≈ de
  24px-ratio i.p.v. −22 die 16 werd), OTP-inner 672px/1fr gap 70
  center, legs 580, doodle 260/230. BASE-fix stylen: `.pt-otp-imgs
  .img-sm/.img-lg` van vaste px (332/457×352) naar flex-ratio +
  aspect-ratio + min-width:0 (1920 identiek; schaalt met de wrapper —
  zelfde patroon als de story-collage). 1280: legs 510, OTP pt 400 +
  :before 330/right top/cover. 992: `.pt-partners-grid` minmax-fix
  (kaart-mincontent duwde de 6-koloms grid uit beeld) daarna 5 kolommen
  gap 15/10, perks-grid 15 + kaarten 25/r15, perks 80/0, OTP-shape
  right 44%, inner 510/1fr gap 50, legs 440/-180, faq-shape right 30%.
  768: perks 2-up, chips = SCROLL-RIJ (nowrap + verborgen scrollbar +
  flex-start — gecentreerd maakte de eerste chips onbereikbaar in de
  scroll-container), logo's 3-up, OTP GESTAPELD (tekst boven via
  order:-1, beide vol breed), OTP-shape 300/right 56%, faq pt 230 +
  shape right 25%/top -100, dl-grid 2 boven (50/50) + formulier-kaart
  vol breed. 521: kopie ongewijzigd goedgekeurd. MOBIEL: perks 1-up
  gap 10 pb 50, partners-h2 links + chips 13px (= body−2,
  Collectie-microtekststap), logo's 2-up, OTP pt 200 + shape 100 +
  legs 245/-130 + doodle 102/48/20% (eerst gecapt met min() tegen
  h-scroll op left 40%), inner gap 30 + fotopaar gap 10, faq pt 200 +
  shape right 20%/400/top 0, dl 1 per rij r15 + formulier-kaart
  20/20/60 r15 + sticker 192, perks-h3 17 (h6-token) + dl-h3 19 (h3−1).
  `.pt-dl-card h3` BASE-herijkt naar h5−1 (alle banden in één keer,
  verzoek). SITE-BREDE JS-FIX: het FAQ-accordeon pinde een inline
  max-height (scrollHeight bij load) — na reflow (resize/fonts) clipte
  het open antwoord op de scheidingslijn; nu wordt de pin na het openen
  losgelaten ('none'; startitem direct, klik-opens na transitionend)
  en bij sluiten even teruggepind voor de animatie — geldt voor ALLE
  FAQ-pagina's. Conf-sticky toegevoegd (9e pagina). Nog open uit de
  oude flag: alleen `dl-card-body h3` (downloads) en `dz-keur-card h3`
  dragen nog het −12-patroon.
- **downloads.html — KLAAR in alle banden (2026-08-10).**
  `.dl-card-body h3` BASE-herijkt naar h5−1 (laatste −12 op de nieuwe
  pagina's op dz-keur na — die flag blijft staan). 1440: alleen die
  base-fix nodig. 1280: dl-cards-grid gap 25. 992: dl-card gap 20 +
  body-p lh 21. 768: grid-minmax-fix (kaart-mincontent → h-scroll),
  kaarten VERTICAAL (kolom, beeld vol breed boven, radius 15, padding
  15, gaps 20/15). 521: Mis niets-velden onder elkaar (niets-card 1
  kolom). MOBIEL: hero-br hide, dl-cards 60/0/80 (gelezen als
  60-boven/80-onder — zelfde correctiepatroon als de values-130/80),
  grid 15/10, kaart 7px/r10, h3 15(h5)/600/22, p 13(body−2)/20,
  placeholder-chips 9px(body-sm−2)/4×6, niets-card padding 20 en de
  Aanvragen-knop IN de kaart (position:static + justify-self:end —
  de absolute overhang -24px is mobiel uit; 20px rondom conform mock),
  cta-panel pb 90. Conf-sticky toegevoegd (10e pagina).
- **contact.html — KLAAR in alle banden (2026-08-10).** BASE-herijking
  `.ct-direct h3` én `.ct-form-card h3` naar h5−1 (zelfde −12-recept;
  rest van de familie: jr-index/jr-article h3−15 (juridisch), er-links
  (404), dz-keur-card en overons-values ul h3−10 blijven geflagd).
  1440: ct-form-grid gap 20/26. 1280: form-card r20/40-35-35,
  ct-contact-inner 1fr/450 gap 30. 992: inner 1fr/360. 768: inner
  GESTAPELD (minmax(0,1fr), beide vol breed). 521: banner 62/20/60.
  MOBIEL: banner 62/20/40, form-card r15/30-25-30, ALLE velden vol
  breed (grid 1fr), inputs 40, textarea 187 (eerst 310, bijgesteld),
  knoppen `.ct-alt-btn`/`.ct-submit` (LET OP: niet .cta-*) 46px hoog
  en vol breed, direct-kaart 30/r15 + h3 23 (h3+3), ct-contact pb 55.
  FUNNEL-STICKY toegevoegd (zelfde balk als bedankt — Bel ons/
  WhatsApp/E-mail; component nu op offerte + sample-request + bedankt
  + contact).
- **juridisch.html — KLAAR in alle banden (2026-08-12).**
  BASE-herijking `.jr-index h3` + `.jr-article h3` naar het
  body-lg-TOKEN (h3−15 werd 11px in de banden; 1920 identiek 19) —
  geldt voor de hele juridische template. 1440: alleen die base-fix.
  1280: jr-index padding 25, jr-inner 360px/1fr, en de PRINT-KNOP
  STICKY BINNEN DE SECTIE via de body-cel-overlap (knop expliciet in
  grid-kolom/rij van de body geplaatst + position:sticky top 130,
  justify-self:end — eerst position:fixed geprobeerd, teruggedraaid
  op verzoek: hij moet met de sectie meescrollen). 992: GESTAPELD
  (inner minmax(0,1fr), body vol breed rij 2) én de index als
  ZWEVENDE BALK onderin (mock): fixed bottom 20/links-rechts 20,
  dicht alleen "Op deze pagina:" + chevron-omhoog (:after, draait bij
  open), klik op de kop toggelt de lijst (max-height 50vh + scroll;
  keuze sluit) — nieuwe guarded IIFE in custom.js met ≤1279-gate;
  jr-content pt 40(eerst 80)/pb 70 + body-p lh 22. 768/521: kopieën
  goedgekeurd. MOBIEL: banner pb 40, inner gap 0. De sticky-print
  reist mee in alle gestapelde banden (grid-rij 2).
- **404.html — KLAAR in alle banden (2026-08-12).** Pagina is
  grotendeels VIEWPORT-PROPORTIONEEL gemaakt in de stylen-BASE (verzoek
  Kulwant): bg 120% auto, `min-height:100vh` (eerst height — spill van
  er-links gemeld en op verzoek naar min-height), er-hero 22vh/6vh
  (eerst 25/14), er-links 6vh/6vh (eerst 8/8). TOKENFIXES base:
  `.er-hero h1` h5+1 i.p.v. h1−46 (die werd 12px in de 1440-band en
  6px daaronder — ergste exemplaar van het minus-patroon) en
  `.er-links h3` h5−1 i.p.v. h3−12. `.er-num` per band −10%:
  240 (base) → 216 → 194 → 175 → 157 → 141 → 127. Vanaf de 1440-band
  in ALLE banden de cover-variant: `background left 20% top / cover +
  height:100vh` (base-120% geldt alleen nog 1680+). LAATSTE
  −12-restant site-breed: alleen `dz-keur-card h3` (bewust — pagina
  is door z'n rondes heen).
- **popup.html / nl-popup — KLAAR (2026-08-12).** De component bleek
  in de base al vloeiend (kaart 850 desktop / 350×490 binnen de
  viewport op 390); enige bandregel: `.nl-popup-check
  {align-items:flex-start}` in ≤520 (checkbox op de eerste tekstregel).
  NB testen: de popup opent 1x per browsersessie (sessionStorage
  `nlPopupShown`) — cap wissen of privévenster voor een hertest.
- **ALLE 22 PAGINA'S + POPUP RESPONSIVE (2026-08-12).** Testronde 2
  gestart: consistentie-pass (font-sizes, marges, paddings,
  line-heights) per pagina vanaf home; vooraf een volledige
  code-audit gedraaid.
- **QA-FEEDBACK STUDIO UBIQUE VERWERKT (2026-08-13, PDF d.d. 7 aug, 27
  punten):** 12 al opgelost door testronde 2 (o.a. stickies #20/#8/#23,
  stat-font #6, union #26a, staffelknop #21, FAQ-1024 #14, weave-clip #24);
  13 nieuw gefixt: Prijzen uit het menu (21 pagina's, CSS-lagen blijven als
  schaduw), "Bekijken"-knoplabel, bedankt-nieuwsbriefcopy, lang-dropdown op
  hover (hover:hover-gate), pijl-nav-hover (donker+witte pijl, 7 families),
  gift-link-underline, marquees langzamer (v-swiper 8000), hero-gallery +
  designed-swiper continue trage autoscroll (speed 8000 + linear in
  style.css), gift/collection-sliders met pijlen op 992-1279 (+gift pt 110),
  calc-result pt 20 + prijs 3px omlaag (992-band), process-mobiel pt 150,
  kaartfoot min-height (QA #26b), roze specs-doodles PDP (GEBOUWD en op
  verzoek Kulwant 2026-08-13 volledig TERUGGEDRAAID — #25 blijft open
  tot er een besluit/echte export is), coll-hero-usps kolomgap 40, stats-collage 768-991
  als edge-to-edge blok (marquee-breakpoint spaceBetween 6 + kolommen 306).
  NAGEKOMEN (2026-08-13): #7 footer-legal = body−2-token (15 op 1920,
  13 in banden; gepind op rij én a's), #14-vervolg eerste faq-vraagknop
  padding-top 0 (faq-right-scope), #15-vervolg alle kaart-scrollrijen op
  992 = 2 vol + 30% (gift/collection/beige/conf-types incl. nav/case-others),
  #18 GEPROBEERD als 768-kopie en op verzoek TERUGGEDRAAID — 992 blijft
  de 2-koloms testronde-2-layout (definitief). OPEN/klantvragen: #3
  hover-fotoswap (CMS/WP-fase), #7-badge-conflict (klant), #2-teksten +
  #4-checkbox (klantcopy). QA-paginarenders in scratchpad/qa-pages/.
- **TESTRONDE 2 AFGEROND (2026-08-13):** alle 22 pagina's per band
  doorlopen (1920 → 1680 → 1440 → 1280 → 992 → 768 → 521 → mobiel) met
  specs van Kulwant per band; sluitende sweep 22 pagina's × 7 breedtes
  (1700/1500/1350/1100/900/640/390) = 0 h-overflow. Openstaand daarna:
  QA-feedback Studio Ubique d.d. 7 aug (PDF in ../feedback/, 27 punten —
  deels al opgelost door testronde 2; per punt verifiëren bij oppakken).
- **521-767-BAND KRIJGT DE MOBIELE HEADER (2026-08-13, besluit Kulwant
  tijdens testronde 2: "better fit"):** de volle-breedte witte balk +
  sheet-menu + subpaneel van ≤520 geldt nu ook in de 521-767-band — alle
  85 chrome-regels 1:1 uit het ≤520-blok gekopieerd naar het EINDE van de
  521-band (wint van de oude pill/drawer-lagen, die als geschaduwde
  copy-down-lagen blijven staan). Topbar-marquee ging bewust NIET mee
  (JS-gate blijft ≤520; de band houdt de swipe-strip); de navbar-CTA is in
  de band nu verborgen zoals op mobiel. Sweep 21 chrome-pagina's × 640px:
  balk/sheet/subpaneel overal correct, 0 h-scroll.
- **STICKY CHROME SITE-BREED (2026-08-12, XD dev):** topbar + header
  blijven staan bij scrollen op alle pagina's. Basis (style.css):
  `.topbar{position:sticky; top:0; z-index:130}` en `header
  {position:sticky; top:30px; z-index:120}` (header is 0 hoog, de
  pill hangt er absoluut onder — geen layout-shift; z tussen
  promo-float 99 en nl-popup 200). LET OP: de marquee-banden
  (768-991 / 521-767 / ≤520) pinden `.topbar{position:relative}` als
  anker voor de :after-fade — die 4 regels staan nu op `position:
  sticky` (sticky ankert absolute children net zo goed; overflow:
  hidden op het sticky element zélf is onschadelijk, alleen
  overflow op ANCESTORS breekt sticky). Geverifieerd op
  390/640/900/1100/1350/1500 + 1920 (home/over-ons/offerte): topbar
  top 0, pill 40 (mobiel 30) bij scroll, sheet/drawer/mega werken.
- **CODE-AUDIT VÓÓR TESTRONDE 2 — SCHOON (2026-08-12).** Statisch: braces
  0-diff ×3 CSS, 9 fences, 22 pagina's tag-gebalanceerd, custom.js
  gebalanceerd, alle asset-refs bestaan. Conflictscan nieuwe blokken: 10
  dode declaraties opgeruimd (bedankt-oud-cascade 521+≤520 teruggebracht
  tot de bijdragende regels; over-ons dode `.timeline{padding-bottom:0}`
  weg). Browser-sweep 21 pagina's × 1920/390 (iframe-harnas): ÉÉN vondst —
  toepassingen 390 had +7px h-scroll door TEKSTOVERLOOP (element-rects
  tonen dat nooit): "Personeelsgeschenken" (172px nodig, 129px kolom) en
  "Relatiegeschenken" in de 2-up usecase-kaarten. FIX in het
  ≤520-toepassingen-blok: `.usecases-flat .usecase-body h5
  {overflow-wrap:break-word; hyphens:auto}` (lang="nl" staat overal, dus
  nette koppeltekens; .usecases-flat-scope — PDP-masonry deelt
  `.usecase-body h5` en blijft ongemoeid). Geverifieerd: overflow 0,
  titel op 2 regels met afbreekstreepje. LES voor sweeps: h-scroll
  zonder uitstekende rects = tekstoverloop (scrollWidth vs clientWidth
  op tekst-elementen checken) of pseudo-elementen.
- **STYLEN.CSS SAMENGEVOEGD IN STYLE.CSS (2026-08-12, verzoek Kulwant; hij
  nam vooraf zelf een backup).** De volledige stylen.css (2340 regels, 370
  rules) is als sectie "NIEUWE PAGINA'S" achterin style.css geplakt (na de
  basis, vóór responsive.css — cascade identiek), stylen.css verwijderd en
  de `<link>` van alle 11 nieuwe pagina's gehaald (popup.html had óók een
  markup-comment die naar stylen verwees — bijgewerkt). ALLE pagina's laden
  nu style.css → responsive.css. VERIFICATIE: (1) selector-scan — alle 364
  unieke ex-stylen-selectors matchen niets op de 11 oude pagina's (0 leaks);
  (2) golden-master computed-style-diff 22 pagina's × 1920/390 (~26.400
  element-metingen) = 0 verschillen. Meet-lessen daarbij: python-http.server
  stuurt geen Cache-Control → Chrome's heuristische cache serveerde de OUDE
  style.css in de eerste na-meting (altijd cache-busten op de mirror!);
  brands-marquee-kloonaantal is image-load-timing-afhankelijk (829 vs 789
  elementen tussen identieke runs op reviews-en-cases — hermeten tot de
  aantallen matchen); één koude-run beeldnoise op reviews-en-cases-detail
  (pre-staat gereconstrueerd uit de merged file → definitief 0 diffs).

## Typografie-tokensysteem — DEFINITIEF (PDF Kulwant 2026-08-03; VOLG DIT)

Alle content-typografie (h1-h6, p, li/span-tekst) is token-gedreven; per band
staat bovenin één ":root"-INVENTARIS-blok (gemarkeerd "DEFINITIEVE
TYPOGRAFIE-INVENTARIS") — maten wijzig je DAAR, nooit als harde px in
sectieregels. De definitieve waarden (bron: sokkies_font_sizes_breakpoints.pdf,
Desktop Kulwant):

| Token    | 1920 (1681-1999, 2000+) | 1440-1679 | 1280-1439 | 992-1279 | 768-991 | 521-767 | ≤520 |
|----------|--------------------------|-----------|-----------|----------|---------|---------|------|
| h1       | 70                       | 58        | 52        | 52       | 52      | 43      | 34   |
| h1 lh    | 1 (auto)                 | 1         | 48px      | 48px     | 48px    | 1       | 1*   |
| h2       | 46                       | 38        | 38        | 38       | 38      | 35      | 32   |
| h3       | 34                       | 26        | 26        | 26       | 26      | 23      | 20   |
| h4       | 28                       | 23        | 23        | 23       | 23      | 21      | 18   |
| h5       | 23                       | 19        | 19        | 19       | 19      | 17      | 15   |
| h6       | 20                       | 17        | 17        | 17       | 17      | 17      | 17   |
| body (p) | 17                       | 15        | 15        | 15       | 15      | 15      | 15   |
| body-lg  | 19                       | 17        | 17        | 17       | 17      | 17      | 16   |
| body-sm  | 13                       | 12        | 12        | 12       | 12      | 12      | 11   |

*) mobiel-hero pint 44/38 hard (goedgekeurde mobiele kalibratie).
h1-line-height is óók een token (--h1-line-height; basis 1, 48px in de drie
52px-banden); de content-h1-regels verwijzen ernaar.

STAANDE AFSPRAAK 2 (verzoek Kulwant 2026-08-03, n.a.v. calc-grid-incident):
bestaat er voor een sectie AL een CSS-regel (in de band of gedeeld via de
homepage-rondes), dan EERST flaggen vóór er een nieuwe/overschrijvende regel
wordt geschreven — gedeelde secties (calculator, process, faq, cta, …)
hergebruiken de bestaande regels; niet stilzwijgend per pagina overschrijven.
(Incident: de 992-ronde overschreef home's `.calc-grid{1fr 360px}` met 60%/40%
— teruggedraaid, homepage-regel is weer leidend.)

STAANDE AFSPRAAK (verzoek Kulwant): vraagt een toekomstige spec een font-size
die van deze inventaris afwijkt, dan DIRECT flaggen vóór het bouwen; afwijking
alleen bewust en als calc(var(--x-font-size) ± Npx). Bewuste afwijkingen die
blijven (renderen identiek aan vóór de herijking): 1440-band compare-/
process-h2 = h2+8 (46), coll-hero-li = body+4 (19); type-card-h3 volgt sinds
2026-08-03 in ALLE banden var(--h5-font-size) (rol = h5, besluit Kulwant);
sitebreed de gepinde chrome (menu/topbar/footer/promo/nl-popup), brands-kop
17, process-step-h3 17, en de goedgekeurde ≤520-sectiematen (o.a. hero-h1
44/38, case-h3 h3+2). Alle overige afwijkingen zijn te vinden met
`grep "calc(var(--h" responsive.css`. UITVOERING herijking: banden
1280/992/768 kregen h1 52/lh 48 + h2 38/h3 26 (was 46/30/21 resp. 58-diverse);
521-767 is volledig op standaard gesnapt (21 artefact-calcs uit de
kopieerlagen → var(); sectiekoppen renderen nu 35/23, hero-h1 43 — band had
nooit een designpass, PDF-middenwaarden zijn het ontwerp); ≤520 alleen h6
16→17 en body-lg 15→16; 1920 ongewijzigd. Zes bewuste px-constanten in
style.css-basis blijven (o.a. .qty-input span 12px — basisregels gelden op
alle breedtes). Browser-geverifieerd op 1920/1500/1350/880/640/390.
Backups: `_BACKUP-pre-tokenrefactor-2026-08-03-*.css`.

## Structuur-audit (2026-07-31, alles schoon)

Volledige structuurcontrole na de responsive-rondes: (1) CSS — brace-balans style/
stylen/responsive 0 fouten; de 4 depth-3-punten zijn de bewuste marquee-@keyframes
per band; bandenkaart compleet en sluitend (1920-1999 = bewust basis). (2) HTML —
alle 22 pagina's tag-gebalanceerd; dubbele id's zijn uitsluitend de bekende
inline-SVG-export-id's (sprite-consolidatie blijft WordPress-fase). (3) Chrome-
vergelijk (genormaliseerd op de active-class): topbar en header/mega byte-identiek
op alle 21 chrome-pagina's (één whitespace-byte in Collecties lang-dropdown
geharmoniseerd), volledige footer incl. legal-3-spans identiek op alle 17,
mini-footer structureel identiek op de 4 funnel-pagina's (alleen SVG-export-id-
attributen verschillen — onschadelijk), promo-float identiek op zijn 10 pagina's,
collection-nav aanwezig op alle 3 collection-grid-pagina's + gift-nav op home,
burger/mega-back/mega-mob-title/menu-home/menu-prijzen overal. (4) Head — CSS-
volgorde (style → [stylen] → responsive), Swiper vóór custom.js, lang="nl",
favicon en viewport correct op alle pagina's ("custom.js vóór swiper" op popup
bleek een comment-false-positive). (5) Assets — ALLE src/href naar assets/ in de
22 pagina's en alle url()'s in de 3 actieve CSS-bestanden bestaan op schijf.
custom.js haakjes-gebalanceerd, 0 console errors. Mega's "Bekijk collectie"-
button staat consistent op alle 21 pagina's en is mobiel verborgen via
`.navbar.sub-open .mega-usps{display:none}` (≤520) — conform verzoek.

## Known issues / open TODOs (verified 2026-07-21)

- Placeholder copy: Collectie type-card descriptions; product-detail use-case cards;
  all case cards in reviews-en-cases(.detail) say "Klantnaam / [X] paar"; werkwijze
  step cards show literal "Image placeholder"; sample-request has
  "Placeholder tot Rick het bevestigt" (delivery-days number pending confirmation from Rick).
- bedankt.html has a hardcoded reference number and timestamp (demo values), and its
  status-step copy looks pasted from the sample flow.
- Min-order inconsistency: topbar says "Vanaf 30 paar", FAQ/body say 50, calculator
  floor is 50, quote form allows min 30. Needs one canonical answer from the client.
- OPGELOST 2026-07-27: alle pagina's declareren nu `lang="nl"`.
- OPGELOST 2026-07-27: favicon-tags genormaliseerd naar
  `<link rel="icon" type="image/png" href="assets/media/favicon.png">` op alle 22
  pagina's; `assets/media/favicon.png` (64×64, coral tegel + witte sok, gele boord)
  is door Claude gegenereerd als tijdelijke placeholder — vervangen zodra er een
  echt favicon-export uit XD is.
- OPGELOST 2026-07-27 (homepage-test): de dode `img.faq-feet` (faq-feet.png
  bestond niet, rendere 0px hoog) is uit home.html verwijderd — de zichtbare
  tenen op de FAQ/CTA-grens komen van de standaard `cta-final-feet`, conform XD.
  Tegelijk gefixt: de "Neem contact op"-link in home's FAQ-intro was nog een
  `#`-stub → wijst nu naar contact.html.
- OPGELOST 2026-07-27: `configrator-demo.png` hernoemd naar `configurator-demo.png`
  (enige referentie in configurator.html mee-geüpdatet).
- Nav/footer links: sinds 2026-07-24 echt gelinkt op alle pagina's — logo → home.html,
  Sokkencollectie → Collectie.html (LET OP: klik op het nav-item toggelt de mega
  (preventDefault in custom.js); de href geldt voor SEO/middenklik), Configurator,
  Werkwijze, Over ons, Veelgestelde vragen (footer) en inline "FAQ-pagina"-links.
  NOG `#`-stubs: "Inspiratie" (onduidelijk: toepassingen.html of reviews-en-cases.html?),
  "Prijzen" en "Contact" (pagina's bestaan nog niet), plus footer-items
  Downloads & templates / Projecten / Blogs / Sokkies geeft terug en de mega-inhoud
  (o.a. "Bekijk collectie" is een <button> zonder link).
- The configurator app itself is not implemented — configurator.html is a promo page.
- No analytics, no cookie banner yet (will matter before launch).
- Topbar-wrap: op exact 768px passen de 4 topbaritems inmiddels op één regel
  (geverifieerd home, 768-pass 2026-07-28). Onder de 768 (520/375) kan de strip
  alsnog wikkelen over de hero — beoordelen bij de mobiele pass met het
  mobiel-XD (oorspronkelijk gemeld op werkwijze + toepassingen).
- OPGELOST 2026-07-24: "Prijzen" nav-item toegevoegd op alle pagina's (nog wel `#`-stub).
- Do NOT use CSS `mask` for solid-color shape sections — it renders unreliably in
  Chrome on macOS. All solid-fill SVG shape masks were converted (2026-07-21) to plain
  `background:url(...svg) / background-size:cover` (the SVGs carry their own fill):
  `.cta-final-panel`, `.compare-inner-main`, `.bg-yellow-shape`,
  `.case-inner-page .case-section-outer`, `.case-result-bg`, `.specs-section`.
  OPGELOST 2026-08-07: de LAATSTE mask (`.follow-outer-main`, bedankt.html) is
  geconverteerd — het mask-risico trad op (sectie onzichtbaar op 1920 in
  Chrome/macOS, melding Kulwant); `large-sock-element.svg` (1920×1093, bevat de
  foto) is nu het directe background zoals gepland. Er zijn geen CSS-masks meer
  op de site. Framing gecheckt door Kulwant na de fix.

DEPLOY-TOPOLOGIE GECORRIGEERD + PRESTATIERONDE (2026-10-29, n.a.v. een
  GTmetrix-rapport van Kulwant: grade E, LCP 4,4s, TBT 646ms).
  EERST DE BELANGRIJKSTE CORRECTIE OP DIT DOCUMENT ZELF. Hierboven staat bij
  "CI/CD DOOR TEAM" dat elke push "die sokkies-local/** raakt" deployt en dat
  de CI "alleen sokkies-local/**" synct. Allebei niet waar: deploy.yml heeft
  GEEN paths-filter (alleen branches: main) en local-dir staat op ./, dus de
  HELE repo gaat mee. En het deployt niet alleen naar dev: de wijzigingen van
  vandaag stonden binnen enkele minuten ook op SOKKIES.COM. Bewezen met
  markers die alleen uit deze commits kunnen komen (id='sokkies-typekit-css'
  met data-no-optimize, de twee typekit-preconnects, vier heroslides met
  loading="eager"). Live loopt wel ACHTER op dev - op het moment van schrijven
  een commit, met style.css van 27 okt tegen 29 okt op dev - via een
  mechanisme dat NIET in deze repo staat (er is maar een workflow-bestand).
  Uitgezocht hoe die tweede stap loopt is niet gelukt; navragen bij Kulwant.
  Hij heeft 2026-10-29 bevestigd dat pushen naar main naar productie mag.
  DE DEPLOY LAG 7 DAGEN STIL en niemand wist het. De sync-state op de server
  (.ftp-deploy-sync-state.json, generatedTime) stond op 22 okt 15:39. Commit
  881a4e7c zette 14 minuten later plugins (7097 bestanden, 214 MB),
  taalbestanden (26 MB) en htmlv (58 MB) in de repo; FTP-Deploy-Action uploadt
  bestand voor bestand en haalde de time-out van 60 minuten daarna nooit meer.
  Gevolg: 23 commits nooit geland, waaronder de nocache-fix voor de
  403-uploadfout. OPGELOST door plugins/languages/htmlv uit te sluiten in
  deploy.yml (ze blijven WEL in git, alleen het uploaden vervalt); een run
  duurt nu ~60 seconden. LES: een groene push zegt niets - controleer de
  sync-state of een marker op de server.
  LET OP: dat sync-state-bestand is PUBLIEK opvraagbaar (560 KB met elk pad in
  de repo). Hoort achter een deny.
  WAT ER AAN PRESTATIES IS GEDAAN (code; de rest is database/dashboard):
  (1) Typekit stond via LiteSpeed IN de gecombineerde CSS van 522 KB, met een
  eigen @import naar p.typekit.net erachter. Fonts waren daardoor pas op
  2225ms binnen terwijl ze op font-display:auto staan - tekst is dus tot dat
  moment ONZICHTBAAR. Nu data-no-optimize op het Typekit-bestand plus
  preconnect op beide hosts, zodat het parallel met de grote CSS laadt.
  (2) De LCP-opsplitsing wees 3730ms "resource load delay" aan op een
  heroslide, tegen 260ms echte laadtijd. Oorzaak: LiteSpeed zet alle
  afbeeldingen op JS-lazyload (146 van de 152). De eerste VIER slides gaan nu
  direct mee; vier en niet een, omdat Lighthouse de DERDE aanwees en dat per
  schermbreedte verschilt. fetchpriority blijft op alleen de eerste.
  (3) jQuery blokkeerde het renderen 1320ms omdat CAMPAIGN TRACKER hem zonder
  $in_footer enqueuet. Via wp_script_add_data(..,'group',1) naar de voet; dat
  is een VOORKEUR, WP_Scripts::set_group() zet hem terug als er in de kop
  alsnog iets van afhangt.
  (4) Labels voor de twee calculatorvelden en een aria-label op het logo.
  NIET OP TE LOSSEN IN CODE, staat nog open: de resized afbeeldingen ONTBREKEN
  op de server (de database kent ze, de bestanden geven een soft-404 met
  status 200) - daarom staat overal $foto['url'] en nergens srcset, en daarom
  worden foto's van 850x1120 in een vak van 266x350 gepropt. Thumbnails
  regenereren is de grootste resterende winst (Lighthouse: 3462 KiB). Verder:
  WebP staat uit, font-display:swap is een Adobe-dashboardinstelling, en
  Cookiebot laat 22 tags en 9 cookies vuren VOOR er toestemming is - dat is
  naast een nalevingskwestie ook het grootste deel van de 1357ms
  script-evaluatie (20 van de 22 scripts zijn third-party, waarvan 13 Klaviyo).
  DRIE MEETVALKUILEN DIE ME VANDAAG ELK EEN VERKEERDE CONCLUSIE KOSTTEN:
  - grep -c telt REGELS. Live-HTML is geminificeerd op een paar regels, dus
    vier eager afbeeldingen lazen als "1" en ik dacht even dat live achterliep
    terwijl alles er stond. Tel met grep -o ... | wc -l.
  - LiteSpeed noemt de gecombineerde CSS naar de SET bronbestanden, niet naar
    de inhoud. Wijzigt style.css, dan wordt dezelfde URL herschreven en
    serveert de browser zijn gecachte kopie: de regel stond wel in het bestand
    en niet in de CSSOM. Na een deploy dus ALTIJD de cache legen.
  - de h4wp_ct_Cookies-fout: ik heb er drie keer naast gezeten (eerst mijn
    jQuery-wijziging, toen js-cookie, toen de combine-instelling). De echte
    oorzaak is een DATABASE-instelling van campaign-tracker: staat
    populating_way niet op 'javascript', dan wordt ct-front.js - het ENIGE
    bestand met "var h4wp_ct_Cookies = Cookies.noConflict();" - niet
    geenqueued, terwijl ct-basic.js onvoorwaardelijk wordt afgedrukt. Lokaal
    staat die optie wel op javascript, op de servers niet. Zet hem daar gelijk.

VIER LAGEN STAAN VOOR ONZE CODE - WIE GEEFT WELKE FOUTPAGINA (2026-11-17,
  n.a.v. een 403 op sokkies.com/nl/ die bij Kulwant in beeld kwam terwijl de
  site gewoon draaide). Dit kostte op een dag drie keer tijd aan iets dat niet
  in deze repo staat, vandaar deze kaart.

  WAT ER TUSSEN EEN BEZOEKER EN ONZE CODE ZIT, van buiten naar binnen:

    1. CLOUDFLARE        Server: cloudflare, cf-cache-status: DYNAMIC (HTML
                         wordt dus niet door CF gecachet). Blokkeert CF zelf,
                         dan zie je de GEMERKTE CF-pagina ("Sorry, you have
                         been blocked"). Logboek: Cloudflare > Security >
                         Events, filteren op tijdstip.
    2. WAF VAN DE HOST   ModSecurity / Imunify360. Blokkeert per VERZOEK, niet
                         per IP. Logboek: hostpaneel.
    3. LITESPEED         x-turbo-charged-by: LiteSpeed, x-litespeed-cache: hit.
                         Zijn eigen 403 is de KALE pagina "403 Forbidden -
                         Access to this resource on the server is denied!".
    4. WORDFENCE         Eigen gemerkte blokpagina, en elk blok staat in
                         Firewall > Blocking en in Tools > Live Traffic.

  AAN DE FOUTPAGINA ZIE JE DUS WELKE LAAG HET WAS. De kale LiteSpeed-403 die
  hier langskwam betekent: de beslissing viel bij laag 2 of 3, voordat
  WordPress of onze code iets te zeggen had.

  WAT ER OP 2026-11-17 IS UITGESLOTEN, met meting:
    - niet de deploy: /nl/, /en/, de gewijzigde css en dev gaven alle vier 200
    - niet de user-agent of taal: met een volledige Chrome-UA plus
      Accept-Language nl-NL ook 200
    - niet Wordfence: Blocking meldde "No blocks are currently active", met de
      automatische blokken aangezet
    - geen IP-ban: Kulwant kon wp-admin op dezelfde site gewoon gebruiken
    - niets van ons: geen deny-regel in .htaccess en niets in de mu-plugins dat
      op die route 403 geeft
  De oorzaak is NIET achterhaald. De reden leeft alleen in de twee logboeken
  hierboven en die lopen af; noteer dus TIJDSTIP en URL op het moment zelf.

  DE PROMOTIESTAP NAAR LIVE IS NOG STEEDS ONBEKEND en dat is de duurste van
  allemaal. De CI (deploy.yml) zet de code op DEV; live wordt daarna door iets
  anders bijgewerkt dat niet in deze repo staat. Gemeten op 2026-11-17: de ene
  commit stond binnen drie minuten op live, de drie erna na drie kwartier nog
  niet, terwijl dev ze binnen een minuut had. Zolang dat onduidelijk is wordt
  er tegen LIVE getest, en dat is precies het verkeer dat een WAF-regel kan
  laten aanslaan.

  WAT DIT VOORKOMT (volgorde = effect):
    1. Eigen IP's op de allowlist, zowel bij Cloudflare (Security > WAF > IP
       Access Rules) als in de firewall van de host. Dekt de hele categorie
       "gedrag/rate" af. Beveiligingskeuze, dus van de klant.
    2. Uitzoeken wat de promotiestap is, en de DATABASE VAN DEV
       synchroniseren. Dev had op 2026-11-17 de code wel maar de database niet
       (/nl/configurator/ gaf er 404 omdat pagina 14 daar nog concept is),
       dus verifieren kon alleen op live.
    3. Besluiten wat Wordfence mag. Hij werkt zichzelf bij op een site waarvan
       de plugins NIET meedeployen (zie de uitsluitingen in deploy.yml), dus
       live loopt stil uit de pas met de repo en een nieuwe regelset kan
       bezoekers gaan blokkeren zonder dat hier iets verandert. Op 2026-11-17
       stonden er 156 gewijzigde Wordfence-bestanden ongecommit in de werkmap.

  NOG IN TE VULLEN (navragen bij Kulwant): wie beheert Cloudflare, welke WAF
  de host draait, en wat live bijwerkt. Zodra dat bekend is hoort het hier.

DE 403 IS OPGELOST EN HET WAS ONZE EIGEN CODE (2026-11-17, later die dag, na een
  analyse van de serverbeheerder). De notitie hierboven zegt dat de oorzaak NIET
  is achterhaald. Dat is achterhaald: hij is gevonden, en hij stond niet in
  Cloudflare, niet in Wordfence en niet bij de host, maar in deze repo.
  WAT ER GEBEURDE. LiteSpeed heeft een verzoeklimiet PER IP voor dynamische
  (PHP-)verzoeken. Zat een bezoeker daar meer dan 15 seconden boven, dan werd
  zijn IP vijf minuten geblokkeerd en kreeg hij op ELKE pagina een 403. Voor die
  bezoeker lag de site plat. Dat verklaart ook waarom het hier niet te
  reproduceren was: alles wat ik meette gaf 200, want mijn eigen IP zat niet over
  de limiet.
  WAT DE BEZOEKERS OVER DIE LIMIET DUWDE: onze CSP-rapportage.
  sokkies-beveiligingsheaders.php zet een report-only-CSP met report-uri naar
  /wp-json/sokkies/v1/csp-melding, en de BROWSER doet daar per overtreding een
  LOSSE POST naartoe. Elk zo'n verzoek is een volledige WordPress-bootstrap.
  De beheerder telde die dag ~62.500 meldingen op ~2.300 paginaweergaven (~27 per
  weergave); zelf gemeten in de browser op een productpagina ZONDER
  cookietoestemming: 30 POSTs voor een paginaweergave. Dat is dus de ONDERGRENS -
  met toestemming laadt de tagmanager pas echt third-party scripts.
  DE DENKFOUT, en die is het onthouden waard. In sokkies-csp-meldingen.php zit een
  rem: dezelfde combinatie richtlijn + bron gaat 6 uur lang maar een keer het log
  in. Die rem werkt ook gewoon - maar hij beschermt het LOGBESTAND, niet de
  server. Op het moment dat hij ontdubbelt is het verzoek al binnen en is
  WordPress al geladen. Ik had de kosten afgeschermd die ik KON ZIEN (een log dat
  volloopt) en niet de kosten die ik niet zag (de verzoeken zelf). Een rem achter
  de voordeur is geen rem.
  WAT ER NU IN DE CODE STAAT: sokkies_csp_rapporteren(), standaard FALSE. Staat
  het uit, dan gaat de Report-Only-header niet mee (zonder eindpunt is die inert)
  en wordt de REST-route niet geregistreerd - dat sluit meteen een openbaar
  POST-eindpunt dat niemand nodig heeft. Aanzetten kan met de constante
  SOKKIES_CSP_RAPPORTEREN of het filter van dezelfde naam. GEVERIFIEERD: met de
  schakelaar uit gaan de vier andere beveiligingsheaders nog mee, is
  Content-Security-Policy-Report-Only weg en geeft een POST op het eindpunt 404;
  met de schakelaar aan staat report-uri er weer in (769 vs 832 bytes policy).
  BINNEN WORDPRESS IS DIT NIET GOEDKOOP TE MAKEN - de kosten zitten in het
  verzoek, niet in wat de callback doet. Dus: aanzetten doe je bewust en kort,
  met iemand die meekijkt. Permanent monitoren hoort buiten PHP (statische
  collector of externe dienst; bij een externe dienst stuur je wel
  bezoekersgegevens naar een derde, dus dat is een keuze van de klant). De
  Reporting API (report-to) zou de meldingen bundelen tot een POST in plaats van
  dertig, maar Firefox kent hem niet - afweging staat open.
  TEGELIJK DE WITTE LIJST AANGEVULD, wat het aantal overtredingen aan de bron
  verlaagt: assets.expivi.net (script + style), expivi.net en *.expivi.net
  (connect), worker-src 'self' blob: voor de workers van de 3D-viewer, plus
  *.sokkies.com en www.gstatic.com op connect-src. Report-only, dus dit kan niets
  breken.
  LES BIJ HET AANVULLEN UIT HET LOG: in het LOKALE meldingenlog stonden ook
  bzr.openai.com en bzrcdn.openai.com. Dat is een browserextensie op de
  ontwikkelmachine die zich in de pagina mengt, geen afhankelijkheid van de site.
  analytics.tiktok.com en pagead2.googlesyndication.com stonden er ook in - dat
  zijn trackers en dus een keuze van de klant. Zet dus NOOIT zomaar op de witte
  lijst wat in het log staat; alleen wat je zelf hebt ingebouwd.
  WAT DE LAGENKAART HIERBOVEN WEL GOED DEED: de kale LiteSpeed-403 wees naar laag
  2 of 3, "voordat WordPress iets te zeggen had". Dat was juist. Wat ontbrak was
  het inzicht dat WordPress die laag zelf kon laten aanslaan.
  TWEE DINGEN DIE NOG OPEN STAAN:
    1. De beheerder heeft de verzoeklimiet per IP UITGEZET om de storing te
       stoppen. Dat is een vangnet dat nu voor de hele server weg is, weggehaald
       om een bug van ons heen. Nu de oorzaak eruit is: vragen of hij weer aan
       kan. Zolang hij uit staat is een open POST-eindpunt (van ons of van een
       plugin) niets dat de server zelf nog afremt.
    2. /wp-content/uploads/sokkies-csp/meldingen.log is wel netjes dicht (403,
       de .htaccess doet zijn werk) - maar .ftp-deploy-sync-state.json is dat
       nog niet, zie de notitie van 2026-10-29.
  TERZIJDE, GEMETEN: op live laadt NIETS van Expivi, ook niet op
  /en/configuration-tool/. De configurator staat dus nog nergens op live in een
  sectie aan (de ACF-vlag is database en deployt niet mee). De Expivi-bronnen in
  de witte lijst komen daarom uit het lokale log, niet van live.

KLEURKIEZER VAN DE CONFIGURATOR WAS ONGESTYLED (2026-11-18, melding Kulwant met
  twee schermafbeeldingen: bovenin de pagina een kale strook "Black White 485 C
  298 C ..." met een los kruisje, en een rood kader om de kleurenrijen).
  WAT DIE STROOK WAS: geen losse tekst maar DE POPUP ZELF, volledig zonder
  opmaak. De kleurnamen stonden er wel, de bolletjes niet - gemeten kwamen die
  uit op 0 x 15 px, dus onzichtbaar.
  OORZAAK, en het is een eenvoudige: expivi-thema.js hangt de popup aan
  document.body (regel 809), maar in expivi-thema.css was alles BINNEN de popup
  gescoped als `.expivi-configurator .sk-cp-...`. Dat vlak ligt buiten
  .expivi-configurator, dus geen van die elf regels matchte ooit. Alleen
  .sk-cp-popup zelf stond ongescoped - vandaar dat je wel het donkere waas kreeg
  en verder niets.
  GEFIXT door die elf selectors om te zetten naar `.sk-cp-popup .sk-cp-...`
  (panel, head, title, close, grid, card + :hover, circle, name, en de twee in
  de 659px-mediaquery). Specificiteit blijft (0,2,0), dus er verschuift niets
  anders. BEWUST NIET ONGESCOPED GELATEN: .sk-cp-card en .sk-cp-circle bestaan
  alleen in de popup, maar een scope houdt het leesbaar en voorkomt lekken.
  NIET AANGERAAKT: `.expivi-configurator .sk-cp-group:has(> .sk-cp-row:empty)`.
  Die hoort bij het optiepaneel en staat dus terecht op de oude scope - de
  sk-cp-namen worden door BEIDE delen gebruikt, dus kijk per regel waar het
  element echt hangt.
  GEMETEN na de fix, en de getallen komen exact overeen met wat de comments in
  de CSS als bedoeling opschrijven: paneel 636x900, raster 4 kolommen van
  130,25px, kaart 130x156, cirkel 50x50, 52 kleuren. Op 390: paneel 390x844,
  2 kolommen van 169px, naam 14px, 0 horizontale scroll.

  LOKALE VALKUIL DIE DE DIAGNOSE EERST VERTROEBELDE - DE GECOMBINEERDE CSS IS
  HIER STUK. Voor de fix leek de hele stylesheet te ontbreken. Dat klopte ook:
  LiteSpeed combineert op localhost alles tot een bestand en dat bestand is
  CORRUPT - gemeten 602.020 bytes met 427 NUL-BYTES erin en 44 accolades te veel
  dicht (6784 open, 6828 dicht). De browser stopt met parsen en houdt 112 regels
  over; alles daarna valt weg. grep ziet het bestand niet voor niets als binair.
  Dat is dezelfde waarneming als in de notitie van 2026-11-17 (112 regels) en nu
  met harde cijfers.
  OPGELOST VOOR LOKAAL door optm-css_comb, optm-css_comb_ext_inl en optm-js_comb
  leeg te zetten en wp-content/litespeed/ te legen (59 bestanden). Daarna 23
  losse stylesheets en expivi-thema.css doet het gewoon.
  DIT IS EEN DATABASE-INSTELLING, dus hij deployt niet mee - maar hij KAN via de
  WP Migrate DB-sync naar dev reizen. Dat is daar geen verlies: dev serveert nu
  al losse stylesheets (nagemeten, geen litespeed/css-link in de HTML), dus
  combine doet daar toch niets. Terugzetten is een UPDATE met waarde 1 op die
  drie opties.
  LES: zie je stijlen die er wel horen te zijn maar niet toegepast worden, kijk
  dan EERST of de geladen stylesheet uberhaupt volledig geparsed is
  (document.styleSheets[0].cssRules.length) voordat je de selector verdenkt. Hier
  waren het twee onafhankelijke oorzaken tegelijk.

  "CUFF, VERY, YES" - TRANSLATEPRESS OOGST DE CONFIGURATOR (zelfde melding).
  De tweede schermafbeelding toont de kop als "Cuff, Very, Yes". Dat is geen
  typfout van Expivi: TranslatePress leest de kop "Cuff, Heel, Toe" als
  NEDERLANDS (heel = very, toe = yes) en vertaalt hem.
  HOE HIJ ERBIJ KOMT, terwijl de configurator client-side wordt opgebouwd: TP
  heeft DOM-detectie aan (window.trp_allow_detect_dom_changes_to_run bestaat op
  de voorkant) en registreert die dynamische tekst als bronstring. BEWIJS in de
  lokale database: 'Upload Your Logo' (id 5387) en 'Customize Colors' (id 5396)
  staan in trp_original_strings met status 0. 'Cuff, Heel, Toe' stond hier NOG
  niet - daarom was het lokaal niet te reproduceren; op de machine van de melder
  had een vertaalronde dat wel al gedaan. Lokale databases zijn per machine (zie
  MULTI-MACHINE), dus "het doet het hier niet" zegt hier weinig.
  HET IS NIET ALLEEN COSMETISCH. pruneStaleTriggers() in expivi-thema.js bepaalt
  met /cuff|heel|toe|anti.?slip/ op het title-attribuut welke kleurknop bij een
  ander sokmodel weg moet. Staat daar "Very" of "Yes", dan matcht er niets, is
  de key leeg en wordt er stil NIETS meer opgeruimd. Precies de les die al in dit
  document staat: vergelijk in JS nooit op tekst die op het scherm staat zolang
  TranslatePress draait.
  GEFIXT met data-no-translation op het configuratorblok (configurator.php).
  Daarmee laat TP de hele widget met rust: geen onzinvertaling, de prune-logica
  blijft werken, en er belandt geen configuratortekst meer in de vertaalwachtrij
  (dat kost tegoed - zie de notitie van 2026-10-05, 306.152 woorden voor een
  volledige ronde).
  WAT DIT KOST: de configurator blijft in elke taal Engels. Dat is nu al zo - ook
  op /nl/ staat er Model / Upload Your Logo / Customize Colors - dus voor de
  bezoeker verandert er niets; het voorkomt alleen de onzin. Wil de klant hem wel
  vertaald, dan moeten de Expivi-strings met de hand in de TP-editor en moet dit
  attribuut eraf. Voorleggen.
  GEVERIFIEERD op /en/configuration-tool/: attribuut staat er, kop weer
  "Cuff, Heel, Toe", titels Cuff/Heel/Toe, popup compleet opgemaakt.

  TERZIJDE, NOG STEEDS WAAR: de configurator draait ALLEEN lokaal. Op dev geeft
  /nl/configurator/ geen enkele expivi-verwijzing en wordt expivi-thema.css niet
  eens ingeladen - de ACF-vlag secties_1_configurator_tonen staat daar niet aan
  (database, deployt niet mee). Lokaal staat pagina 14 inmiddels op publish.

  ONTWERP KWAM ER PAS IN NA EEN KLIK OP "OPNIEUW TOEVOEGEN" (2026-11-18,
  melding Kulwant met twee schermafbeeldingen van sokkies.com/nl/offerte/: eerst
  de herstelknop boven een leeg sleepvlak, daarna - na die klik - het bestand
  gewoon geupload). Zijn vermoeden was Wordfence.
  HET IS WORDFENCE NIET. Op de LIVE pagina twee keer een ontwerp in
  sessionStorage gezet en de pagina herladen: beide keren ging het bestand er
  zonder meer in, ook een van 60 kB (dus even groot als een echt ontwerp).
  Was de uploadroute geblokkeerd, dan was de tweede poging net zo goed
  geweigerd - een firewall die een POST weigert, weigert de volgende met
  dezelfde inhoud ook.
  WAT HET WEL IS - EEN RACE, EN EEN DIE PLUPLOAD STIL VERLIEST. Gravity Forms
  zet de uploader in gfMultiFileUploader.uploaders op de regel DIRECT NA
  new plupload.Uploader(), dus voordat init() is aangeroepen en voordat het zijn
  eigen handlers bindt (gravityforms.js, setup()). Onze lus zoekt daar elke
  250 ms naar een uploader met een addFile-functie en vindt dan dus een
  uploader die nog nergens klaar voor is.
  addFile() haalt als eerste de runtime-id op (plupload.js, getRUID) en zonder
  runtime stopt resolveFile met een "weird case": geen fout, geen bestand, geen
  FilesAdded. Het bestand is weg zonder dat iemand iets merkt. Daarna wacht
  wachtOpBestand() achttien seconden voor niets en verschijnt de herstelknop -
  en die DOET het wel, want dan is de uploader allang klaar. Precies het beeld
  uit de melding.
  GEMETEN op de live pagina, drie identieke uploaders naast elkaar:
    vóór init()        wachtrij 0, FilesAdded 0
    direct ná init()   wachtrij 0, FilesAdded 0   (init is asynchroon!)
    ná het Init-event  wachtrij 1, FilesAdded 1
  FIX: uploaderKlaar() in offerte-bijlage.js. Twee eisen - er moet een runtime
  zijn, en Gravity Forms moet zijn eigen FilesAdded-handler gebonden hebben
  (díé vult gform_unique_id en start de upload). Tot die tijd geeft plaatsPdf()
  false terug en probeert de bestaande lus het gewoon opnieuw.
  VALKUIL DIE IK ER BIJNA IN LIET LOPEN: moxie maakt van elke eventnaam kleine
  letters, dus hasEventListener('FilesAdded') geeft ALTIJD false - ook op een
  uploader die prima werkt. Nagemeten op de echte uploader: 'filesadded' true,
  'FilesAdded' false. Met de hoofdlettervorm was de guard permanent false
  geweest en had het ontwerp er NOOIT meer in gestaan.
  WAAROM HET LOKAAL NIET OPVIEL: ons script hangt zonder afhankelijkheden in de
  voet (wp_enqueue_script met deps array()), dus de volgorde ten opzichte van
  gravityforms.js en plupload ligt nergens vast. Lokaal wint de pagina, op live
  combineert en stelt LiteSpeed de JS uit en kan het andersom vallen. Een
  dependency toevoegen lost het NIET op - init() blijft asynchroon - en is
  bovendien riskant: ontbreekt zo'n handle ooit, dan laadt WordPress ons script
  helemaal niet meer. De runtimecontrole dekt beide gevallen af.
  TWEE DINGEN MEEGENOMEN IN DEZELFDE RONDE:
  (1) BIJ OPGEVEN WORDT HET ONTWERP NIET MEER WEGGEGOOID. Kwam de uploader
      binnen twintig seconden niet, dan wiste beginnen() de opslag - en dan is
      het ontwerp voorgoed weg en moet de bezoeker terug naar de configurator.
      Dat is precies de klacht van vanochtend ("ben ik hem dan kwijt?"). Nu
      blijft hij staan en verschijnt de herstelknop; die houdt zelf tien
      seconden vol tot de uploader er is (probeerOpnieuw), want stil niets doen
      bij een knop die de bezoeker zélf indrukt is het slechtste antwoord.
  (2) DE HERSTELKNOP FLITSTE. bewaken() tikt elke seconde en de upload duurt er
      ongeveer twee, dus tussen "toegevoegd" en "geupload" zag de bezoeker even
      "Ontwerp opnieuw toevoegen" staan. Een vlag (bezig) houdt die knop weg
      zolang onze eigen upload loopt.
  GEVERIFIEERD lokaal met een ontwerp van 60 kB: bestand in het veld na 1,4 s,
  bevestiging op hetzelfde moment, herstelknop 0 keer in beeld (elke 100 ms
  gemeten); daarna het bestand weggehaald met de eigen knop van Gravity Forms ->
  herstelknop verschijnt -> klikken -> bestand terug en bevestiging terug;
  0 console-fouten (alleen de bekende Cookiebot-waarschuwing over localhost).
  De guard los nagemeten: echte uploader true, verse uploader vóór Init false,
  ná Init true.
  NIET GEREPRODUCEERD, eerlijk vastgelegd: de storing zelf is op live niet
  nagespeeld - beide pogingen daar gingen juist goed. Wat vaststaat is dat de
  uploadroute niet geblokkeerd wordt, dat deze faalstand bestaat en meetbaar is,
  en dat hij exact dit beeld geeft. Komt het terug, dan is het iets anders en is
  de volgende stap de respons van de POST naar /?gf_page=upload lezen op het
  moment dat het misgaat.

  PDF-KNOP UIT DE CONFIGURATOR (2026-11-19, verzoek Kulwant met een
  schermafbeelding van /de/ waarop "Ihr Design ansehen (PDF)" rood omkaderd
  staat: "hide this button for now").
  ALLEEN DE MARKUP IS WEG in configurator.php; op die plek staat nu een
  comment die zegt wat er stond. De rest van de PDF-route blijft volledig
  intact: knop.js stopt vanzelf zonder dat element (de IIFE begint met
  `if (!knop || !window.SokkiesPrf) return;`), de vier vertalingen in
  sokkies_configurator_teksten en de opmaak in configurator.css zijn
  ongemoeid. Terugzetten is dus één regel markup.
  IN CODE EN NIET MET CSS: een display:none-knop staat nog in de paginabron
  en levert nog steeds de hele PDF-route aan elke bezoeker. Bovendien reist
  een codewijziging mee met de deploy, terwijl een CSS- of CMS-ingreep per
  omgeving opnieuw gedaan moet worden.
  GEVERIFIEERD lokaal: 0 keer data-sokkies-pdf in de gerenderde HTML op nl,
  de, en en fr (alle vier 200), de knoppenrij bevat alleen nog "Vraag dit
  ontwerp aan", php -l schoon.
  LET OP - DE PDF ZELF IS NIET WEG. "Vraag dit ontwerp aan" doorloopt nog
  steeds dezelfde vijf stappen bij Expivi, met de overlay en de wachttijd van
  ongeveer vijftien seconden, en hangt het ontwerp aan het offerteformulier.
  Deze wijziging haalt dus de VOORVERTONING weg, niet de PDF. Moet de hele
  PDF-stap eruit, dan is dat een andere wijziging.

  NEDERLANDSE SLUGS IN DE ANDERSTALIGE LINKS (2026-11-25, melding Rick met
  een lijst van zes links op de Duitse site, o.a. /de/collectie/ in plaats van
  /de/sammlung/). Zijn diagnose klopte precies: die links dragen /de/ al
  VOORDAT TranslatePress ze ziet, en bij de links die wel goed gaan staat er
  /collectie/ in de bron.
  OORZAAK: home_url() loopt door de filter 'home_url' van TranslatePress
  (class-translate-press.php r499) en krijgt daar het voorvoegsel van de
  HUIDIGE taal bij. home_url( '/collectie/' ) geeft op een Duitse pagina dus
  .../de/collectie/: voorvoegsel goed, SLUG niet. En omdat die link al een
  taalvoorvoegsel draagt, laat de vertaalronde over de pagina hem met rust.
  De adressen die WEL kloppen komen uit de ACF-linkvelden; daar staat de kale
  Nederlandse URL in de database en daar maakt TranslatePress zelf
  /de/sammlung/ van.
  HET WAREN ER GEEN ZES MAAR 69, in 27 bestanden - de zes uit de melding zijn
  de links die op de bezochte pagina's staan. Vooraf geteld met
  `grep -r "home_url( '/[a-z]"`; de andere 63 (404.php, zoekpagina,
  blog/case/soktype-templates, bijna elke sectie-partial als terugval voor een
  leeg ACF-linkveld) hebben exact hetzelfde euvel.
  HET SPEELT OOK OP /en/ EN /fr/, en niet op /nl/ en /be/ - daar IS de
  Nederlandse slug de goede, dus het valt er niet op. Gemeten voor de fix:
  /en/collectie/, /fr/collectie/, /de/collectie/ (allemaal 301 naar de juiste
  pagina, dus werkend maar via een omweg).
  FIX: sokkies_url( $pad ) in functions.php bouwt het adres op uit
  get_option( 'home' ) - dat is de kale waarde, want TranslatePress filtert
  alleen 'home_url' en niet 'option_home'. Het is dezelfde waarde die
  TranslatePress zelf intern gebruikt (get_abs_home(), class-url-converter.php
  r708); vandaar bewust GEEN set_url_scheme() eroverheen, want afwijken van die
  waarde is precies wat je hier niet wilt. Alle 69 plekken om; home_url()
  blijft staan waar het hoort: home_url( '/' ) (17x, daar valt geen slug te
  vertalen), de vergelijking met de huidige pagina in sokkies_hoofdmenu() en
  het pad-parsen in formulier-talen.php.
  DIT PATROON STOND AL TWEE KEER IN DE CODE, bij de Impressum-footerlink en in
  sokkies_site_basis() (inc/oude-urls.php) - daar was het per geval opgelost.
  Nu is het een helper met de uitleg erbij, zodat de volgende hardgecodeerde
  link het goed doet.
  GEVERIFIEERD in alle vijf de talen, de zes gemelde elementen:
    nl  /nl/collectie/   /nl/offerte/  /nl/reviews-en-cases/ ...
    en  /en/collection/  /en/quote/    /en/reviews-and-cases/
        /en/frequently-asked-questions/  /en/configuration-tool/  /en/contact/
    de  /de/sammlung/    /de/angebot/  /de/rezensionen-und-fallbeispiele/
        /de/haufig-gestellte-fragen/     /de/konfigurator/        /de/kontakt/
    fr  /fr/collection/  /fr/votre-devis/  /fr/avis-et-temoignages/
        /fr/foire-aux-questions/         /fr/configureur/         /fr/contact/
    be  ongewijzigd (Nederlandse slugs)
  Alle interne links op de Duitse homepage dragen nu een Duitse slug (0 over).
  22 routes nagelopen, debug.log zonder een enkele themaregel (wat erin staat
  is de bekende PHP 8.4-deprecation van litespeed-cache).
  LET OP BIJ HET NAMETEN: /nl/sample-request/ en /nl/bedankt/ geven 404, maar
  dat is geen regressie - die pagina's heten sinds de slugrondes
  /nl/aanvraag-voor-een-monster/ en /nl/contact/bedankt-offerte/ (de drie
  bedankpagina's zijn kinderen van Contact).

  "LEES MEER" BLEEF NEDERLANDS NA HET KLIKKEN (2026-11-25, tweede punt uit
  dezelfde melding, met een schermafbeelding van de Duitse pagina waarop
  "Lees minder" staat).
  De knoptekst stond in data-label-dicht en data-label-open. TranslatePress
  vertaalt tekst wel en een data-attribuut niet, dus bij het laden stond er
  keurig "Mehr lesen" (dat is een tekstnode) en schreef het script er na de
  klik "Lees minder" overheen. Zelfde klasse fout als eerder bij het i-tje op
  het offerteformulier, en dezelfde oplossing.
  FIX: BEIDE labels staan nu als TEKST in de knop, de uitgeklapte met het
  hidden-attribuut; de JS wisselt zichtbaarheid in plaats van textContent te
  schrijven. Geldt voor het merkverhaal (deel-brand-intro.php) en voor de
  certificaten-tabs op /duurzaamheid/ (section-dz_certs.php), die hetzelfde
  blok hergebruiken. De data-label-attributen zijn weg - ze zouden dood zijn
  en de volgende lezer op het verkeerde been zetten.
  CSS: .brand-intro-link [hidden]{display:none} expliciet erbij. De UA-regel
  heeft de laagste specificiteit en sneuvelt bij de eerste display-regel op
  een span; die staat er vandaag niet, maar dat is precies hoe de pdp-calc
  eerder omviel.
  WAT ER GEBEURT MET EEN GECACHETE OUDE custom.js (reëel risico: LiteSpeed
  noemt de gecombineerde JS naar de SET bronbestanden, niet naar de inhoud -
  zie de notitie van 2026-11-18): de oude JS vindt het open-label niet,
  verbergt het dus nooit, en de knop houdt "Mehr lesen" in beide standen. In
  de JUISTE TAAL dus, alleen de verkeerde stand - beter dan de bug die we
  wegnemen, en het heelt zichzelf bij de volgende load.
  VERTALINGEN WAREN ER AL: "Lees meer" en "Lees minder" staan allebei in de
  woordenboeken (en "Read more/less", de "Mehr lesen/Weniger lesen", fr
  "En savoir plus/Lire moins"). nl_BE staat bewust op leeg/status 0 - dan
  toont TranslatePress het Nederlandse origineel, wat daar het juiste is.
  GEMETEN in de browser, Duitse homepage: 1440 ingeklapt 303px -> uitgeklapt
  615px -> weer 303px, label "Mehr lesen" <-> "Weniger lesen", aria-expanded
  volgt, 0 h-scroll, 0 console-fouten; 390 idem (340 -> 1122 -> 340, innerWidth
  == clientWidth == 390). Certificaten-tabs op /de/nachhaltigkeit/: alle vijf
  de knoppen dragen de Duitse labels, en het uitklappen zelf getest op tab 5
  (87 -> 314 -> 87).
  TESTVALKUIL, NIEUW: de tabs worden pas gekoppeld zodra de tab voor het eerst
  opengaat, via een MutationObserver - en die callback is een MICROTASK. Open
  je de tab en klik je in HETZELFDE script op de knop, dan is er nog niets
  gebonden en lijkt de knop kapot. Splits dat over twee aanroepen.
  LOKAAL NIET TE BEOORDELEN: de certificaattabs bevatten hier maar 88 tot
  314px tekst, allemaal onder de drempel, dus geen enkele tab toont de knop
  uit zichzelf. Op live is de GOTS-tab 2344px. De test hierboven is daarom met
  een tijdelijk verlaagde inklaphoogte gedaan.

  "INPAK & VERZENDING" GESPLITST IN INPAKKEN EN INDIVIDUEEL VERZENDEN
  (2026-12-01, wens klant via Kulwant). Kiest de bezoeker Inpakken, dan gaat
  Geschenkdoosjes automatisch mee aan; kiest hij Individueel verzenden, dan
  Inpakken en Geschenkdoosjes. (De klant schreef ook "Individuele verzending";
  de productnaam in zijn eerste alinea, "Individueel verzenden", is aangehouden.)
  HET MECHANISME BESTOND AL: "Kan niet zonder" op Website-instellingen >
  Aanvullende opties (commit ad3e885f, 2026-10-28) - data-vereist op de kaart,
  pasVereistToe() in offerte.js, vangnet op gform_pre_submission prio 11. Die
  stond toen op "Inpak & verzending -> Geschenkdoosjes". Gedrag: aanzetten zet
  het vereiste mee aan; het vereiste UITzetten zet wat ervan afhangt ook uit
  (blijft er niets over, dan "Geen extra's"); de afhankelijke optie uitzetten
  laat de vereiste staan, want die is los te bestellen. In de browser
  nagelopen in acht scenario's.
  CODE (deployt mee):
  - sokkies_offerte_extra_vereist() REKENT DOOR: wat een vereiste optie zelf
    nodig heeft komt er ook bij. Een rij met alleen "Individueel verzenden ->
    Inpakken" levert dus ook Geschenkdoosjes op (getest met tijdelijk zo'n rij).
    JS en server lezen dezelfde lijst. Kringen lopen niet vast.
  - NIEUW FILTER: "Geen extra's" wordt altijd als LAATSTE kaart gerenderd
    (gform_field_choice_markup_pre_render prio 20; niet in editor/entry detail).
  - themafoto-terugval 'Inpakken' => gift4.png; mailvertalingen in
    formulier-talen.php voor beide namen in en/de/fr. De Duitse en Franse
    woorden volgen BEWUST wat TranslatePress op de kaart zette (Verpacken /
    Individuelle Lieferung, Emballage / Envoi individuel), zodat de mail
    hetzelfde zegt als de kaart; de oude naam blijft staan voor oude inzendingen.
  WAAROM DE NIEUWE KEUZE ACHTERAAN STAAT IN GRAVITY FORMS - de belangrijkste
  les van deze ronde: een gewoon checkboxveld nummert zijn invoervelden op
  POSITIE (GF_Field_Checkbox::get_checkbox_choices; alleen multi_choice en
  image_choice koppelen op een vaste 'key'). Eerst tussengevoegd na Inpakken
  met een nieuwe input 6.8 - de browser stuurde hem toen als input_6.4, het id
  van Borduren. Tussenvoegen en hernummeren zou Borduren/Antislip/Frills/Geen
  extra's elk een id laten opschuiven: fout in de kolommen van ~2.000 oude
  inzendingen en in de ACTIEVE ZAPIER-FEED (gravityformszapier, feed
  "website_offerte"), die per optie een eigen sleutel doorstuurt met de optie
  als naam. Achteraan = alle bestaande ids gelijk, nieuwe = 6.8; het filter
  hierboven zet "Geen extra's" voor de bezoeker weer achteraan.
  Nagemeten: positie i rendert als 6.i en dat is ook het opgeslagen input-id
  (8/8 OK); GF's eigen get_value_submission slaat 6.1/6.3/6.8 onder het juiste
  label op; zonder JS vult het vangnet 6.8 aan met 6.3 en 6.1. Geen echte
  testinzending gedaan: de Zapier-feed zou die naar de live Zap sturen.
  LET OP ZAPIER: de sleutel "Inpak & verzending" verdwijnt, "Inpakken" en
  "Individueel verzenden" komen erbij; de gecombineerde sleutel "Aanvullende
  opties" (kommalijst) blijft. Mapt de Zap de oude per-optie-sleutel, dan moet
  die worden bijgewerkt.
  DATABASE (lokaal gedaan, deployt NIET mee - op dev/live met de hand):
  1. Gravity Forms > Offerte - website > Aanvullende opties: "Inpak &
     verzending" hernoemen naar "Inpakken" (zelfde plek), en "Individueel
     verzenden" ONDERAAN toevoegen, na "Geen extra's". NIET omhoog slepen -
     zie hierboven.
  2. Website-instellingen > Aanvullende opties: rij "Inpak & verzending" ->
     Optie "Inpakken" (foto en "Kan niet zonder: Geschenkdoosjes" blijven);
     nieuwe rij "Individueel verzenden", foto = de tape-op-doos-foto
     (sokken-bedrukken-inpakservice.png, lokaal #1878), Kan niet zonder:
     Inpakken (Geschenkdoosjes volgt vanzelf, mag er ook bij).
  Back-ups van het formulier en de CMS-rijen van vóór de wijziging staan in de
  scratchpad van die sessie (backup-form31.json, backup-offerte-extras.json).

  DE CI-DEPLOY WAS SINDS 22-10 STUK - NU HERSTELD (2026-12-01, ontdekt bij het
  pushen van de Inpakken-wijziging). CORRECTIE op de notitie van 2026-10-29:
  daar staat dat de runs na het uitsluiten van plugins/languages/htmlv weer
  werkten ("een run duurt nu ~60 seconden"). Ze werden sneller, maar MISLUKTEN
  nog steeds: op GitHub Actions staan #361 t/m #385 allemaal op failed met
  "FTPError: 550 Can't change directory to //public_html/sokkies-website/
  sokkies-local/wp-content/themes/twentytwentyfive".
  OORZAAK: commit f7ef082f (22-10) haalde de standaardthema's uit de repo. Het
  syncbestand op de server (/public_html/sokkies-website/
  .ftp-deploy-sync-state.json, generatedTime 22-10 15:39) noemde daar nog 257
  bestanden van. Elke run wilde ze verwijderen, de map bestond op de server
  niet meer, de run stopte VÓÓR hij een nieuwe stand wegschreef - en dus liep
  de volgende run exact zo vast. Hoe dev/live sindsdien tóch wijzigingen
  kregen, is niet achterhaald (dev had in elk geval niet de commits van daarna
  via de CI; een git-pull op de server is niet aangetroffen).
  HERSTEL in deploy.yml:
  - state-name: .ftp-deploy-sync-state-v2.json - geen oude stand, dus één keer
    alles uploaden wat niet is uitgesloten, niets verwijderen. NIET terugzetten
    naar de standaardnaam.
  - NIEUWE EXCLUDES: de WordPress-kernbestanden in de root van sokkies-local
    (index.php, wp-*.php, xmlrpc.php, license.txt, readme.html) en
    sokkies-local/.htaccess. Dev draait WordPress 7.1.2 (bijgewerkt op de
    server, gezien aan ver=7.1.2 op de wp-includes-assets), de repo 7.0.4: een
    upload van wp-settings.php/wp-load.php zou die versies mengen, en die
    bestanden zaten bij de 63 die sinds 22-10 gewijzigd waren - ook een
    gewone, werkende deploy had dat dus gedaan. .htaccess is per omgeving
    (WordPress-regels, LiteSpeed-blok met cookiehash per site, Wordfence).
    Patronen getest tegen git ls-files: precies die 18 bestanden vallen af.
  - Commentaar in deploy.yml staat BOVEN "exclude: |": in een YAML-blok is een
    #-regel tekst en dus een patroon.
  NOG OPEN: (1) het oude syncbestand staat nog op de server en is, net als het
  nieuwe -v2-bestand, PUBLIEK op te vragen (alle paden in de repo); hoort
  achter een deny in /public_html/sokkies-website/ of weg via FTP. (2) De repo
  teqdeft/sokkies-website lijkt PUBLIEK: GitHub toont de Actions-runs aan een
  niet-ingelogde browser ("Sign in to view logs"), terwijl hierboven staat dat
  hij privé is - en hij bevat ACF Pro, Gravity Forms en deze notities.

  DUITSE REGISTERGEGEVENS IN DE FOOTER (2026-12-03, klantvraag: "op de
  Duitse website HRB-nummer en Duits BTW-nummer tonen in plaats van KVK en
  BTW van Nederland, als aparte invulvelden").
  WAAR HET STAAT: de slotregel van de volle footer
  (sokkies_footer_slotregel in functions.php). Website-instellingen >
  Footer-inhoud kreeg twee velden naast KVK/BTW (50/50, Nederlands links,
  Duits rechts): footer_hrb "Handelsregister (Duitse website)" en
  footer_ust_id "USt-IdNr. (Duitse website)". Alleen op /de/ (taal 'de')
  vervangen ze KVK resp. BTW; per veld: leeg = ook daar het Nederlandse
  nummer, dus tot de klant ze invult verandert er niets. Labels staan er al
  voor ("Handelsregister:" / "USt-IdNr.:"), de redacteur typt bijv.
  "HRB 123456" en "DE123456789".
  data-no-translation OP EEN GENESTE SPAN: de Duitse regels zijn al Duits;
  zonder attribuut ziet TranslatePress ze als Nederlandse brontekst en
  vertaalt/registreert hij ze (dezelfde machine die ooit van "BTW" "Übrigens"
  maakte). De span zit BINNEN de drie spans van de regel; de mobiele opmaak
  is `.footer-legal > span`, dus die ziet hem niet (gemeten: inline).
  NAGEMETEN met testwaarden (daarna weer verwijderd, opties weg): leeg =
  nl/de/en/fr/be exact als voorheen; beide gevuld = alleen /de/ wijzigt;
  alleen HRB = /de/ HRB + Nederlands BTW-nummer (via TP als "USt-IdNr.:
  NL..."); testwaarde DE123456789 kwam NIET in de TP-tabellen. 1440 = één
  regel, 390 = drie blokken (middelste twee regels), 0 h-scroll.
  TESTVALKUIL: de TP-rij "Handelsregister: HRB 16767" (id 13435) leek nieuw,
  maar is OUD - het Impressum heeft die tekst zelf als eigen <p>.
  VOOR DE KLANT: het Impressum (#1393, CMS-tekst) noemt al Sokkies GmbH,
  Winterberg-Züschen, HRB 16767, maar heeft GEEN regel met de
  Umsatzsteuer-ID (alleen de footer toont er een). Zodra het Duitse nummer
  er is, hoort het ook in die Impressumtekst (§ 5 DDG). Is 16767 het nummer
  dat ze binnenkort krijgen, of een oude waarde? Navragen.
  DATABASE: de velddefinitie deployt mee, de ingevulde waarden niet - per
  omgeving invullen in Website-instellingen > Footer-inhoud.
  VERVOLG ZELFDE DAG - BTW-LABEL PER TAAL IN CODE. Na de deploy bleek de
  Duitse footer op DEV "Übrigens: NL865014218B01" te tonen: TranslatePress las
  "BTW" als "bij de weg" (= by the way). Lokaal stond dat al jaren goed in het
  woordenboek (status 2), maar woordenboeken zijn database en verschillen per
  omgeving; op dev stond in het Engels zelfs nog "BTW:". Nu zet
  sokkies_footer_slotregel() het label zelf, met data-no-translation:
  en "VAT:", de "USt-IdNr.:", fr "N° TVA&nbsp;:" (Franse spatie voor de dubbele
  punt, vast). Nederlands/Vlaams en talen die niet in de lijst staan houden
  de oude tekst "BTW:" en dus de TP-vertaling - nl/be-markup is
  byte-ongewijzigd. Het KVK-label is ongemoeid (TP vertaalt dat goed).
  BEWEZEN door dev's situatie lokaal na te bootsen: de Duitse woordenboekregel
  tijdelijk op "Übrigens: ..." gezet -> /de/ toonde nog steeds "USt-IdNr.:".
  Daarna teruggezet (status 2). Ook: /de/ met ingevulde USt-IdNr. toont het
  DE-nummer; 390 op /fr/ = drie blokken, span inline, 0 h-scroll.

  "VRAAG DIT ONTWERP AAN" STUURDE NAAR HET ENGELSE FORMULIER (2026-12-07,
  melding klant per mail). De knop in de configurator (collectiepagina's en
  /configurator/, alle talen) linkte naar https://sokkies.com/offerte/ zonder
  taal, en TranslatePress stuurde dat door naar /en/quote/. Nederlandse,
  Belgische en Duitse bezoekers kwamen dus op het Engelse formulier.
  EIGEN FOUT, en zo ontstaan: commit 3a575835 (2026-11-25) zette alle
  hardgecodeerde links van home_url() om naar sokkies_url(), dat bewust GEEN
  taal meegeeft omdat TranslatePress de link bij het renderen omzet. Deze knop
  staat echter in het data-no-translation-blok van de configurator
  (.expivi-options), en daar zet TranslatePress niets om. Bij die ronde is wel
  gecontroleerd of de links goed uitkwamen, maar niet of er één binnen zo'n
  blok stond.
  FIX: nieuwe helper sokkies_url_taal( $pad ) in functions.php, direct onder
  sokkies_url(). Hij zet het adres serverzijdig om met de URL-converter van
  TranslatePress (get_url_for_language met de huidige $TRP_LANGUAGE), dus
  inclusief vertaalde slug. Derde argument '' zodat er geen #TRPLINKPROCESSED
  in de href belandt. Zonder TranslatePress of taalcontext valt hij terug op
  sokkies_url(). configurator.php gebruikt hem met een function_exists-guard,
  want het is een mu-plugin die vóór het thema laadt.
  REGEL VOOR DE VOLGENDE: binnen een data-no-translation-blok altijd
  sokkies_url_taal(), daarbuiten sokkies_url(). Nagelopen: de configuratorknop
  was de ENIGE sokkies_url()-link binnen zo'n blok (de overige blokken zijn
  tekstspans, taalvlaggen en de bedankreferentie).
  GEVERIFIEERD lokaal: de knop wijst nu naar /nl/offerte/, /be/offerte/,
  /en/quote/, /de/angebot/ en /fr/votre-devis/ (configurator in vijf talen en
  kerstsokken in nl/de/en), alle vijf de doelen geven direct 200 met het
  formulier. Volledige route in de browser op /de/konfigurator/: PDF gemaakt,
  geland op /de/angebot/, ontwerp in het uploadveld en de Duitse melding "Ihr
  Entwurf aus dem Konfigurator wurde hinzugefügt." De PDF-route via
  sessionStorage werkt dus ongewijzigd (zelfde origin, alleen het pad is
  anders). Alleen de href is veranderd, geen markup of CSS, dus geen
  layoutcontrole op 390 nodig.

  TRANSLATEPRESS: "TABEL BESTAAT NIET" EN AUTOMATISCHE VERTALING UIT
  (2026-12-07, zelfde mail). De Error Manager op live meldde drie keer een
  ontbrekende tabel: gettext_fr_fr (01-12 05:19), dictionary_nl_nl_en_gb
  (18-11 07:11, strings van de configurator via admin-ajax) en gettext_nl_nl
  (16-11 12:57, op het CSP-meldingeneindpunt). Bij zo'n fout zet
  TranslatePress de automatische vertaling ZELF uit
  (class-error-manager.php r60-73: machine-translation -> 'no' in
  trp_machine_translation_settings) en dat blijft zo tot iemand hem met de hand
  weer aanzet.
  ER IS GEEN VERTAALWERK VERLOREN: live vertaalt nl->en/fr/de gewoon
  (gemeten 2026-12-07 op de homepage en de offertepagina in alle drie de
  talen), dus de dictionary-tabellen bestaan daar en zijn gevuld. Lokaal
  bestaan alle drie de tabellen ook. Het ging om momentopnames.
  WAAROM ZE OP DIE MOMENTEN ONTBRAKEN IS NIET VASTGESTELD. Wat het zou
  verklaren: de database wordt op dat moment overgezet (WP Migrate DB vervangt
  tabellen tijdens een migratie), en een verzoek dat precies dan binnenkomt
  vindt de tabel niet. Navragen of er op die tijdstippen een sync liep.
  HERSTEL OP LIVE (wp-admin, niet vanaf deze machine te doen): eerst een
  databaseback-up, dan Instellingen > TranslatePress > Algemeen één keer
  opslaan - sanitize_settings() draait check_table() en
  check_gettext_table() voor elke taal (class-settings.php r367-374), dus een
  tabel die echt ontbreekt wordt aangemaakt en bestaande tabellen blijven
  ongemoeid - en daarna Automatische vertaling weer aanzetten. Dat laatste
  wist ook de melding in de Error Manager
  (clear_disable_machine_translation_notification_from_db).

  ALT-TEKSTEN UIT DE MEDIABIBLIOTHEEK, OVERAL (2026-12-07, melding Rick). De
  templates zetten zelf een alt (titel van het soktype, "Sok", of niets) en
  lazen nooit _wp_attachment_image_alt. Op de productpagina's kreeg #prodMain
  altijd de soktypetitel en hadden de miniaturen alt="".
  NIEUW in functions.php: sokkies_alt( $beeld, $terugval ) - ACF-array, ID of
  iets anders - en sokkies_uitgelicht_alt( $post_id, $terugval ) voor
  uitgelichte afbeeldingen (terugval = posttitel). REGEL: mediabibliotheek
  wint; leeg = soktypenaam bij soktypes, casetitel bij cases, kaarttitel bij
  kaarten met een eigen titel, en de oude waarde elders. Echte decoratie
  (doodles, iconen naast een label, de kaartjes in het offerteformulier, de
  video-miniatuur) houdt alt="". Galerijen die alleen URL's doorgaven
  (impact, designed, overons_story/duurz, ws_gets, case-story) houden nu een
  kaart $foto_alts / $story_alts op URL bij.
  PDP: miniaturen hebben aria-label "Foto N bekijken" (video: "Video
  bekijken") en aria-current op de actieve; custom.js zet bij het wisselen
  main.alt = img.alt van de miniatuur. Van de miniatuur en NIET uit een
  data-attribuut: TranslatePress vertaalt alt en aria-label (SEO Pack resp.
  de node-accessors) maar geen data-*.
  TESTVALKUIL: test-alts in de mediabibliotheek worden door TranslatePress als
  bronstring opgeslagen (trp_original_strings + dictionaries). Na het testen
  daar ook opruimen - gedaan voor TESTALT*. De strings "Foto N bekijken" zijn
  echt en blijven staan; op live staat de automatische vertaling uit (zie
  hierboven), dus die zijn daar Nederlands tot ze vertaald zijn.
  NIET LOKAAL GEZIEN: /partners/ (pagina staat lokaal op concept) - pt_partners,
  pt_otp en pt_dl alleen met php -l gecontroleerd. Huissokken bestaat lokaal
  niet; getest op kerstsokken (7 foto's).

  OFFERTE STAP 1 NAAR HET NIEUWE ONTWERP (2026-12-08, Figma "Sokkies - site
  updates", pagina "03 Prototype - nieuw", met de "Note for developers").
  Bevestigd in Slack (Lennart, akkoord Mike): Anti-slip / yoga & pilates is
  EEN kaartje, en de bestsellers in het menu zijn dezelfde vier als bovenaan
  het formulier (Sport, Regulier, Kerst, Yoga & pilates).
  WAT DE BEZOEKER ZIET: koud = vier kaartjes + "Toon alle soorten (11)";
  daarna "Meer soorten" eronder en "Toon minder". Na een keuze klapt het veld
  dicht tot een regel (foto 88, "Je gekozen soort sok", naam, "Wijzig soort").
  Wijzig toont alle soorten in een raster zonder knop. Komt de bezoeker via
  /offerte/?soort=kerstsokken binnen, dan staat de soort al gekozen in een
  BEIGE regel "Gekozen op de productpagina". Terug van stap 2/3 = dichtgeklapt.
  EEN LIJST IN WORDPRESS (note 1/2): Website-instellingen > Uitklapmenu.
  "Bestsellers" = ook de vier bovenaan het formulier, "Meer types" = de
  volgorde daaronder. Per soktype bepalen "Keuze in de formulieren" (koppeling
  naar de GF-keuze) en het NIEUWE veld "Tonen in het offerteformulier"
  (field_soktype_formulier_tonen, standaard aan) of een kaartje verschijnt.
  Een GF-keuze zonder gekoppeld soktype staat NIET in het offerteformulier;
  heeft op een omgeving nog geen enkel soktype een koppeling, dan valt alles
  terug op het oude gedrag (alle keuzes in GF-volgorde).
  NIETS HERSCHIKT IN GRAVITY FORMS: een checkboxveld nummert op positie, dus
  de volgorde verandert alleen in de HTML (gform_field_choice_markup_pre_render
  prio 30 houdt de kaartjes vast en zet ze bij de laatste keuze terug). De
  oude keuzes "Yoga & pilates" (1.4) en "Antislip" (1.8) bestaan nog en worden
  alleen niet getoond. NIEUW ACHTERAAN: "Anti-slip / yoga & pilates" (1.13) en
  "Zorg" (1.14). Dat zijn ook de WAARDEN die naar Zapier/Pipedrive gaan,
  samen met "Huissokken" (1.12) - note 10, voor Stefan (Replicable).
  ?soort= (note 3 en 7): sokkies_offerte_link( $soktype_id ) in
  inc/offerte-formulier.php. Op de productpagina dragen alle vijf de
  offerteknoppen het mee, plus de headerknop (sokkies_header_cta, alleen op
  een soktype-pagina). De calculator zet het pas na een KEUZE van de
  bezoeker (custom.js, a[data-soort-link]); zijn sleutel is de titel van het
  soktype, en sokkies_offerte_voorselectie() herkent zowel de slug als de
  titel. Bij een verse komst via een link wint ?soort= van wat er eerder in
  sessionStorage stond; bij verversen blijft de eigen keuze staan.
  TEKSTEN via sokkies_form_zin (inc/formulier-talen.php, nl/en/de/fr) met
  data-no-translation, zodat ze ook vertaald zijn nu de automatische
  vertaling op live uit staat. De soortnamen zelf blijven gewone tekst.
  ALLEEN HET OFFERTEFORMULIER. Het sampleformulier houdt zijn eigen keuzes,
  volgorde en weergave (nagemeten: 11 kaartjes, oude volgorde).
  DATABASE, DEPLOYT NIET MEE (lokaal gedaan, back-ups in de scratchpad van die
  sessie: backup-form-31.json, backup-soortlijst.json): (1) de twee nieuwe
  GF-keuzes ACHTERAAN; (2) koppelingen Yoga & pilates sokken + Antislipsokken
  -> "Anti-slip / yoga & pilates", Zorgsokken -> "Zorg", Huissokken ->
  "Huissokken"; (3) menuvolgorde bestsellers 80/78/84/90, meer types
  92/95/82/94/99/97/862/2237; (4) korte naam Antislipsokken.
  BEWUSTE AFWIJKINGEN VAN FIGMA: de volgorde onder "Meer soorten" volgt het
  menu (Werk, Bamboe, Wieler, Zorg, Baby, Ski, Huis) en niet de iets andere
  volgorde in het prototype - een lijst is de bedoeling van note 1. De
  terugknop op stap 2/3 blijft "Terug" (Figma toont daar per ongeluk
  "Gratis ontwerp aanvragen"). Frills blijft bij Sport staan, dat is een
  CMS-instelling van november.
  NIET GETEST: een echte inzending. De Zapier-feed staat actief en zou naar de
  live Zap sturen.

  SAMPLEFORMULIER KRIJGT DEZELFDE STAP 1 (2026-12-08, vraag klant: "dezelfde
  structuur meteen ook voor het sampleformulier?"). Vier bestsellers + "Toon
  alle soorten", dichtklappen na een keuze met Wijzig, en ?soort= vanaf de
  productpagina (beide sampleknoppen daar: "Vraag een sample aan" en de
  stickybalk "Sample aanvraag", via de nieuwe sokkies_sample_link()).
  CODE: sokkies_offerte_soortkaarten( $veld ) en sokkies_offerte_voorselectie(
  $veld ) werken nu PER VELD (cache op formId_veldId) en beide filters
  (gform_pre_render en de markupfilter op prio 30) draaien op
  sokkies_form_eigen_opmaak() in plaats van sokkies_is_offerte(). De JS en
  de CSS waren al generiek; alleen de afstand naar de kop "Jouw gegevens"
  (of-kop) kreeg dezelfde 50px als "Aantal paar" op de offerte.
  TERUGVAL OP NAAM, en dat is de kern: een koppeling ("Keuze in de
  formulieren") telt alleen als die keuze in DIT veld bestaat. Anders wordt
  het soktype op naam gezocht (sokkies_soktype_zelfde op titel en korte naam),
  alleen tussen keuzes waar geen ander soktype vast aan hangt, en alleen bij
  precies één treffer. Reden: de code deployt eerder dan de database. Zonder
  terugval waren Antislip en Yoga & pilates in die tussentijd van het
  sampleformulier verdwenen, want hun koppeling wijst naar de samengevoegde
  keuze die daar nog niet bestaat. Nagemeten met het sampleveld van VÓÓR de
  wijziging: Yoga & pilates en Antislip staan er dan als twee losse kaartjes,
  Zorg ontbreekt (die keuze bestaat daar niet).
  DATABASE (lokaal gedaan, back-up scratchpad backup-form-32.json): in
  "Sample — website" twee keuzes ACHTERAAN, zelfde waarden als de offerte:
  "Anti-slip / yoga & pilates" (1.13) en "Zorg" (1.14). Bestaande ids
  ongewijzigd, validationPlacement bleef 'below'. Het sampleformulier heeft
  ook een actieve Zapier-feed (feed 7), dus Stefan krijgt dezelfde twee
  nieuwe waarden ook uit dit formulier.
  GEVERIFIEERD lokaal: koud 4 kaartjes + "Toon alle soorten (11)", alles 11 +
  tussenkop, gekozen (Kerstsokken/Sportsokken/Zorgsokken met foto), Wijzig,
  dezelfde kaart nog eens aanklikken laat hem staan; vanaf kerstsokken de
  beige regel "Gekozen op de productpagina" (ook als er al een andere keuze
  in sessionStorage stond); proefblok "Ik wil toch een ontwerp" opent nog,
  adresrij ongewijzigd; 1440 50px naar "Jouw gegevens" in elke stand, 390
  kaart 350x92 met korte "Wijzig", geen h-scroll; en/de/fr eigen teksten;
  offerte ongewijzigd (11 kaartjes, 4 boven). Geen echte inzending (Zapier).

  VERDWENEN AANVRAGEN OP 8 DECEMBER + FORMULIERWIJZIGINGEN VOORTAAN VIA
  CODE (2026-12-09, melding Rick: "klanten zeggen dat ze een bestand hebben
  aangeleverd, maar in WordPress staat niets", en Inspyrium en AAG stonden er
  helemaal niet in).
  WAT ER GEBEURDE: op 8 december is een LOKALE database-export in LIVE
  geïmporteerd, om de nieuwe formulierkeuzes (1.13/1.14) en de soortlijst live
  te krijgen. Die export bevatte de inzendingen tot 01:11 die nacht. Alles wat
  daarna op live binnenkwam is uit WordPress verdwenen, tot 12:12 Nederlandse
  tijd, op alle drie de formulieren. Inspyrium (10:38) zat erin.
  BEWIJS, want het zag eruit als niets: (1) de entry-ID's lopen ZONDER gat van
  #2713 (8 dec 00:11 UTC) naar #2714 (11:12 UTC). Verwijderen in het beheer
  laat een gat achter; een teruggezette database begint juist opnieuw te tellen
  vanaf de kopie. (2) Elke andere werkdag beginnen de aanvragen tussen 07:00
  en 09:00; op 8 december is er tot 12:12 niets. (3) Live had daarna de keuzes
  die ALLEEN lokaal waren aangemaakt, op beide formulieren. (4) De lokale
  sample-wijziging was om 10:46 UTC; de eerste overgebleven aanvraag is van
  11:12 UTC.
  HERSTEL ligt bij de klant: de notificatiemails staan in info@sokkies.nl
  ("Nieuwe inzending van..." op 8 dec tussen 01:11 en 12:12), Zapier had ze al
  doorgestuurd naar Pipedrive, en de geüploade bestanden staan nog op de
  server (een database-import raakt uploads niet). Op 21 oktober zit overdag
  ook een opvallend gat (08:03 tot 15:38 NL-tijd); niet bewezen, wel
  voorgelegd.
  CORRECTIE OP EERDERE NOTITIES: de plugin is WP MIGRATE LITE 2.7.12. Die kan
  NIET pushen of pullen naar een andere site, alleen een SQL-bestand
  exporteren. Waar hierboven "pusht naar dev" staat, ging het dus om een
  export die elders is geïmporteerd. Er bestaat daardoor ook geen
  "push uitzetten"-schakelaar die live beschermt; de bescherming is de
  afspraak zelf.
  DE AFSPRAAK: live is de enige echte database en wordt NOOIT overschreven,
  ook niet met een "kleine" import. Lokaal mag een verse kopie VAN live
  krijgen (export op live, import lokaal), nooit andersom. Wijzigingen in de
  database gaan voortaan op een van twee manieren:
    1. Klein en redactioneel (label, mailtekst, instelling): met de hand in
       het live beheer. Keuzes ALTIJD onderaan toevoegen, nooit slepen, en
       waarden exact overnemen (Pipedrive mapt op de tekst).
    2. Alles waar de code of Zapier van afhangt (keuzes, velden, koppelingen):
       als STAP in inc/migraties.php.
  HOE DIE STAPPEN WERKEN: sokkies_migraties() is een genummerde lijst; op
  'init' (prio 99) draait sokkies_migraties_draaien() alle stappen boven de
  optie sokkies_migratie_versie en hoogt die per gelukte stap op. Een stap
  reist dus met de git-push mee en draait op dev en live één keer, bij de
  eerste paginaweergave na de deploy. Op een gewone paginaweergave kost het
  één autoloaded optie. Geeft een stap een fout (of een exceptie), dan blijft
  de versie staan, volgt een uur wachttijd (transient sokkies_migratie_wacht),
  ziet een beheerder een melding in het beheer, en wachten de stappen erna.
  Slot tegen gelijktijdige verzoeken via add_option (sokkies_migratie_slot,
  na 5 minuten overneembaar). Log: debug.log met [sokkies-migratie] en de
  laatste 30 regels in de optie sokkies_migratie_log.
  HELPERS: sokkies_migratie_keuzes( $form_id, $css, $keuzes ) zet keuzes
  ACHTERAAN in een checkbox-, radio- of selectveld als ze er nog niet staan
  (vergelijkt gedecodeerd, dus &amp; telt als &; input-id = laatste + 1 en een
  nummer op 0 overslaan, zelfde regel als de GF-editor; zet
  validationPlacement terug als update_form hem verandert).
  sokkies_migratie_soktype_keuzes( slug => keuze ) koppelt alleen waar nog
  niets gekoppeld is, zodat een bewuste keuze van de redacteur blijft staan.
  REGELS VOOR EEN NIEUWE STAP: nooit een stap wijzigen of hernummeren die al
  ergens gedraaid heeft (die site slaat hem over), altijd herhaalbaar maken
  (eerst kijken, dan pas schrijven), lokaal een pagina laden en het log
  lezen, dan pas committen.
  STAP 1 T/M 3 zijn de wijzigingen van 8 december (keuzes op offerte en
  sample, en de twaalf soktype-koppelingen). GETEST op de lokale kopie van
  live (9 dec 05:40): alle drie deden niets, formulier 31/32/33 bleven
  byte-identiek (md5 van display_meta voor en na), de koppelingen ook, en
  geen enkele entry geraakt. Live doet dus ook niets; dev wordt bijgewerkt.
  Daarnaast 19 gevallen in het geheugen (zelfde id's 1.13/1.14 terug, x.9 ->
  x.11, &amp;, radio, fouten, wachttijd, exceptie, slot) en het echte opslaan
  op een tijdelijk testformulier dat daarna is verwijderd.
  TESTVALKUIL: do_action('admin_notices') in een CLI-script geeft een fatal
  van WP Schema Pro (get_current_screen() bestaat daar niet). Roep in een test
  alleen de eigen callback aan.
  LATER OP TE RUIMEN: de terugval op naam in sokkies_offerte_soortkaarten()
  bestond alleen omdat code eerder live kwam dan de database. Met deze
  stappen komen ze samen; de terugval kan weg zodra dat een keer goed is
  gegaan.
  NOG OPEN UIT DEZELFDE MELDING (niet gebouwd): in tien bestaande aanvragen
  sinds 1 november schrijft de klant over een bijlage terwijl er geen bestand
  in zit. Twee oorzaken gevonden: (a) wie op stap 2 of 3 ververst, krijgt de
  ingevulde velden terug maar NIET het bestand, en niets zegt dat (lokaal
  nagespeeld); (b) een geweigerd bestand (SVG, WebP, Word, groter dan 20 MB)
  krijgt alleen een rode regel van 13px en je kunt gewoon door. Volgende
  tijdens het uploaden blokkeert Gravity Forms zelf al (alert), en de
  formulierpagina's staan niet in de cache (no-cache op alle acht).

  UPLOAD: BESTAND OVERLEEFT EEN VERVERSING + GEWEIGERD BESTAND VALT OP
  (2026-12-09, vervolg op de notitie hierboven, "NOG OPEN" is hiermee af).
  Allebei in assets/js/offerte.js, dus voor het offerte- EN het
  sampleformulier.
  (1) VERVERSEN. Deel 5 van offerte.js. Een file-veld kan de browser niet
  terugvullen, maar dat is ook niet nodig: Gravity Forms uploadt meteen en
  onthoudt een bestand daarna als regel in het verborgen veld
  gform_uploaded_files_{formulier} (temp_filename, uploaded_filename, hash).
  Die regel gaat nu mee in de opslag ('bestanden' + 'tijd' in
  sokkies-formulier-{id}) en wordt na een verversing teruggezet VOORDAT het
  script naar de bewaarde stap doorloopt, zodat hij met die stapwissel mee
  naar de server gaat. Op stap 1 bouwt het script de regel in de lijst zelf
  op (naam, 100%, prullenbak) met dezelfde markup als de server; ids
  beginnen met of-hersteld-.
  VEILIG: de hash is een HMAC met de auth-salt die de server controleert
  (GF_Field_FileUpload::get_tmp_file_hash), een aangepaste regel wordt
  geweigerd. GF ruimt tijdelijke uploads niet zelf op; uit voorzorg alleen
  terugzetten bij minder dan 24 uur sinds de laatste activiteit. Stuurt de
  server zelf al bestanden mee (na een validatiefout), dan wint de server.
  VALKUILEN: (a) bewaar() mag het veld 'bestanden' niet overschrijven vóór
  herstel() heeft gedraaid, anders wist een vroege bewaarronde precies wat
  terug moet; daar is de vlag bestandenKlaar voor. (b) GF werkt het
  verborgen veld bij zonder event, dus een lus van 1 seconde vergelijkt de
  waarde en bewaart alleen bij een wijziging. (c) De prullenbak van GF
  (gformDeleteUploadedFile) verwijdert op POSITIE; GF zet het nieuwste
  bestand vooraan in lijst én veld, en wij bouwen in de volgorde van het
  veld. (d) GF's eigen verwijderknop heeft geen type; de onze heeft
  type="button", anders verzendt hij het formulier.
  SAMENSPEL MET DE CONFIGURATOR: offerte-bijlage.js voegt het ontwerp alleen
  toe als het verborgen veld leeg is. Na een verversing staat het ontwerp er
  via deze terugzetronde al in, dus niet dubbel (nagemeten: één regel, en de
  groene "toegevoegd"-melding blijft).
  (2) GEWEIGERD BESTAND. Deel 6. GF's eigen meldingenlijst
  (ul#gform_multifile_messages_{form}_{veld}) krijgt de class of-afgewezen
  en wordt een kader (coral rand, radius 12, zelfde register als
  .gform_validation_errors) met een kop via ::before uit data-kop. Wie
  daarna op Volgende of de verzendknop klikt terwijl er geen bestand in DAT
  veld staat, wordt één keer tegengehouden (vangfase-klik op document,
  stopImmediatePropagation, dus GF krijgt de klik niet) met de stopzin via
  ::after uit data-stop en wp.a11y.speak. Tweede klik gaat door: het veld is
  optioneel. Een nieuwe afwijzing zet de rem weer aan (MutationObserver op
  de lijst). Geen GF-element verplaatst of vervangen. Terug blijft altijd
  werken, een verborgen veld (dicht proefblok) telt niet mee, en tijdens het
  terugzetten na een verversing doet de rem niets.
  TEKSTEN: drie zinnen via sokkies_form_zin() in nl/en/de/fr
  (inc/formulier-talen.php), meegegeven in sokkiesOfferte.meldingen.
  GETEST lokaal: upload + stap 2 + verversen -> terug op stap 2, bestand in
  het veld, geen veldmelding (de server accepteerde de hash), en terug op
  stap 1 staat het bestand in de lijst; verversen op stap 1 -> regel door
  het script opgebouwd, prullenbak werkt (lijst en veld leeg, opslag bij, geen
  verzending); SVG -> kader; Volgende zonder bestand -> tegengehouden, tweede
  klik -> stap 2; fout bestand + goed bestand -> meteen door; configurator-
  ontwerp + verversen -> precies één bestand; 390 op /en/quote/ -> kader
  20..370 binnen 390, geen horizontale scroll, Engelse teksten;
  sampleformulier -> eerste klik op verzenden tegengehouden, geen inzending.
  Geen echte inzendingen (Zapier), entries ongewijzigd (max 2743), de vier
  testbestanden uit uploads/gravity_forms/31-.../tmp weer verwijderd.
  NIET GEDAAN, BEWUST: SVG toestaan. Een SVG kan script bevatten en de
  uploads staan op hetzelfde domein; een beheerder die zo'n bestand opent
  draait dat script dan in de sessie van sokkies.com. WebP of HEIC
  toestaan kan wel, maar dat is een veldinstelling (database) en dus een
  migratiestap; nog niet gevraagd. Het CONTACTFORMULIER heeft geen
  terugzetlogica (geen offerte.js) en valt hier buiten.

  SVG, WEBP EN WORD IN DE UPLOADVELDEN + AI/EPS WERKTEN NOOIT (2026-12-09,
  vraag Rick). Dit vervangt het "NIET GEDAAN, BEWUST: SVG toestaan" hierboven.
  TWEE POORTEN: Gravity Forms laat een bestand alleen door als (1) de
  extensie in de veldinstelling staat EN (2) wp_check_filetype_and_ext het
  type kent en de inhoud bij de extensie past (GFCommon::check_type_and_ext,
  bij het uploaden EN nog eens bij het opslaan in move_temp_file).
  BESTAANDE FOUT GEVONDEN: poort 2 kende AI, EPS en SVG niet voor een
  bezoeker. Het offerteformulier noemde "AI, EPS" als toegestaan, maar elk
  AI- en EPS-bestand werd geweigerd. Op live nagemeten met een AI-bestand:
  foutcode 104, niets opgeslagen (een geweigerde upload laat geen bestand
  achter, dus dat testen op live is veilig). Een echte .doc valt ook vaak af:
  fileinfo maakt er application/x-ole-storage van, niet application/msword.
  WebP en docx kende WordPress al.
  POORT 1 (database) = migratiestap 4: svg, webp, doc, docx achteraan in
  "allowedExtensions" van het of-upload-veld op offerte en sample (sample had
  svg al). Nieuwe helpers sokkies_migratie_extensies() + _in_veld(); het
  zoeken van het veld en het opslaan (incl. validationPlacement terugzetten)
  zijn losgetrokken naar sokkies_migratie_veld() en
  sokkies_migratie_formulier_opslaan(), ook gebruikt door de keuzestappen.
  POORT 2 (code) = inc/upload-bestandstypes.php. Geldt alleen als
  sokkies_upload_extra_types_actief(): wie geen upload_files heeft (bezoeker
  of achtergrondtaak) of een GF-verzoek (upload-slug, gform_submit,
  gform_submit_form, gf-download). BEWUST NIET alleen op het verzoek: GF
  controleert het bestand nog een keer bij het opslaan, en viel dat ooit
  buiten een verzoek, dan verdween het bestand stil uit de inzending. De
  mediabibliotheek verandert niet. Per extensie staat welke fileinfo-
  uitkomsten passen (ai = application/pdf of postscript, enz.).
  SVG IN DRIE LAGEN: (a) een SVG met <script, een on...=-attribuut of
  javascript: wordt geweigerd. LET OP, eerste versie liet hem door: zodra
  svg via upload_mimes bekend is keurt WordPress hem zelf goed en liep mijn
  filter er niet meer langs; de scriptcontrole staat nu VOOR de vroege
  return. foreignObject wordt bewust NIET geweigerd, Illustrator zet daar
  zijn bewerkingsgegevens in. (b) gf-download van een svg: dl=1 (dus
  attachment) plus Content-Security-Policy sandbox en nosniff, gezet op
  init prioriteit 1 omdat GF de download op init 10 afhandelt. (c) dezelfde
  headers in uploads/gravity_forms/.htaccess via de filter
  gform_upload_root_htaccess_rules; GF schrijft dat bestand alleen bij
  installatie/update, daarom doet migratiestap 5 het een keer
  (GFCommon::add_htaccess_file) en controleert hij of de regels erin staan.
  GETEST lokaal: direct naar het upload-eindpunt (met gform_unique_id, anders
  400): ai/eps/svg/webp/docx/doc OK; script-svg, html-als-svg en html-als-doc
  geweigerd; een svg met onload= werd al door de lokale firewall (403)
  tegengehouden. move_temp_file als anonieme gebruiker buiten een GF-verzoek:
  alles door, script-svg geweigerd. Headers: svg direct en via gf-download
  beide attachment + sandbox, pdf ongewijzigd inline. De regel onder het
  sleepvlak komt uit allowedExtensions en liep vanzelf mee ("PDF, PNG, JPG,
  AI, EPS, SVG, WEBP, DOC, DOCX · max. 20 MB per bestand"; 1 regel op 1024,
  2 regels binnen het vlak op 390). Testbestanden in tmp weer verwijderd.
  NIET GEDAAN: de foutzin van GF bij een geweigerd bestand blijft Engels. Het
  upload-eindpunt (/?gf_page=...) draagt geen taal, dus sokkies_form_taal()
  geeft daar altijd nl; vertalen zou Engelse bezoekers een Nederlandse zin
  geven. Het kader en de kop eromheen zijn wel vertaald.
