/* Offerteformulier — gedrag dat Gravity Forms zelf niet levert.
 *
 * 1. het aantal soorten sokken begrenzen (offerte 1, sample 2)
 * 2. "Geen extra's" sluit de andere extra opties uit
 * 3. postcode + huisnummer vullen straat/plaats/provincie automatisch
 *
 * ALLES MET EVENT-DELEGATIE op document. Het formulier is meerstaps en GF
 * vervangt bij elke stap de hele wrapper; met directe listeners op de velden
 * zou het gedrag na stap 1 stil vallen. Zo hoeft er niets opnieuw gekoppeld
 * te worden.
 *
 * De server valideert dit alles nog een keer (zie inc/offerte-formulier.php).
 * Wat hier gebeurt is puur om de bezoeker meteen te helpen.
 */
(function () {
  'use strict';

  /* Het maximum verschilt per formulier: het offerteformulier staat één
     soort sok toe, het sampleformulier twee. Beide draaien op dit script,
     dus het getal komt per formulier-id mee uit PHP (wp_localize_script).
     Geen hardgecodeerde id's: Gravity Forms hernummert bij een import. */
  var STANDAARD_MAX = 2;
  /* De optie die de andere uitsluit. We herkennen hem aan de WAARDE van het
     hokje en niet aan het zichtbare label: TranslatePress vertaalt wel de
     tekst op de kaart ("No extras", "Keine Extras") maar niet de waarde
     die verzonden wordt. Vandaar dat de uitsluiting op de vertaalde
     pagina's niets deed en alle opties tegelijk aan konden staan. */
  var GEEN_EXTRAS = "Geen extra's";

  function vakjes(veldClass) {
    var veld = document.querySelector('.' + veldClass);
    if (!veld) { return []; }
    return Array.prototype.slice.call(veld.querySelectorAll('input[type="checkbox"]'));
  }

  function isGeenExtras(vakje) {
    return (vakje.value || '').trim() === GEEN_EXTRAS;
  }

  /* WELK vakje is "Geen extra's"? De keuzetekst is leidend. Is de keuze in
   * Gravity Forms anders geformuleerd, dan blijft de kaart herkenbaar aan
   * het ontwerp: die optie heeft geen foto en krijgt het grijze
   * doorstreepte vlak.
   *
   * MAAR ALLEEN ALS ER PRECIES ÉÉN zo'n kaart is. "Geen foto" betekent
   * namelijk niet per se "Geen extra's": een optie waarvoor nog geen foto
   * is ingesteld ziet er exact zo uit. Toen "Borduren" in het formulier
   * werd toegevoegd zonder foto, was dat de EERSTE kaart zonder foto en
   * gold hij dus als "Geen extra's" — aanvinken wiste alle andere extra's.
   * Vandaar dat de vorm alleen nog de doorslag geeft als hij eenduidig is. */
  function geenExtrasVakje(lijst) {
    var opTekst = lijst.filter(isGeenExtras)[0];
    if (opTekst) { return opTekst; }
    var zonderFoto = lijst.filter(function (v) {
      var kaart = v.closest('.gchoice');
      return !!(kaart && kaart.querySelector('.extra-img-none'));
    });
    return 1 === zonderFoto.length ? zonderFoto[0] : null;
  }

  /* ---------- 0. gekozen kaarten markeren ----------
   * htmlv markeert een gekozen kaart met .is-selected en hangt daar ALLE
   * opmaak aan: het vinkje, de volle dekking van de foto en de dikkere rand.
   * Gravity Forms kent alleen :checked. Door hier dezelfde class te zetten
   * werkt de bestaande CSS uit het ontwerp ongewijzigd — dat scheelt een
   * hoop overschrijfregels. */
  function markeerKeuze(vakje) {
    var label = vakje.closest('.gchoice') && vakje.closest('.gchoice').querySelector('label');
    if (label) { label.classList.toggle('is-selected', vakje.checked); }
  }

  function markeerAlles() {
    ['of-soktypes', 'of-extras'].forEach(function (k) {
      vakjes(k).forEach(markeerKeuze);
    });
  }

  /* ---------- 1. aantal soorten sokken ---------- */
  function maxSoktypes(el) {
    var form = el && el.closest ? el.closest('form[id^="gform_"]') : null;
    var id = form ? (String(form.id).match(/(\d+)/) || [])[1] : '';
    var kaart = (window.sokkiesOfferte && window.sokkiesOfferte.maxSoktypes) || {};
    var n = parseInt(kaart[id], 10);
    return n > 0 ? n : STANDAARD_MAX;
  }

  function pasSoktypesToe(gewijzigd) {
    var lijst = vakjes('of-soktypes');
    if (!lijst.length) { return; }
    var max = maxSoktypes(lijst[0]);

    /* Bij één toegestane keuze gedraagt de rij zich als een radiogroep: een
     * nieuwe kaart VERVANGT de vorige. Bewust niets uitschakelen — dan zou
     * de bezoeker na zijn eerste klik vastzitten en eerst moeten uitvinken.
     * Dezelfde val als eerder bij "Geen extra's".
     * Zonder klik (init, of na het terugzetten van bewaarde velden) wint de
     * eerste aangevinkte, zodat een oude keuze van twee netjes terugvalt. */
    if (1 === max) {
      var houden = (gewijzigd && gewijzigd.checked)
        ? gewijzigd
        : lijst.filter(function (v) { return v.checked; })[0] || null;
      lijst.forEach(function (v) {
        if (houden && v !== houden && v.checked) { v.checked = false; markeerKeuze(v); }
        v.disabled = false;
        var kaart = v.closest('.gchoice');
        if (kaart) { kaart.classList.remove('is-uitgeschakeld'); }
      });
      return;
    }

    var aantal = lijst.filter(function (v) { return v.checked; }).length;
    lijst.forEach(function (v) {
      // Niet uitschakelen wat al aangevinkt is, anders kan de bezoeker niets
      // meer weghalen zodra hij aan het maximum zit.
      v.disabled = !v.checked && aantal >= max;
      var kaart = v.closest('.gchoice');
      if (kaart) { kaart.classList.toggle('is-uitgeschakeld', v.disabled); }
    });
  }

  /* ---------- 1b. stap 1: vier soorten groot, de rest achter een knop ----------
   * Figma "Sokkies - site updates" (2026-12). De kaartjes, de tussenkop, de
   * knop en de dichtgeklapte regel zet PHP al klaar in de goede volgorde
   * (inc/offerte-formulier.php); hier wisselt alleen de STAND van het veld:
   *
   *   is-koud     niets gekozen: de vier bovenste, met "Toon alle soorten"
   *   is-alles    na die knop: ook "Meer soorten" eronder
   *   is-gekozen  na een keuze: één regel met foto, naam en "Wijzig soort"
   *   is-wijzig   na Wijzig: alle soorten in één raster, zonder knop
   *
   * Alleen op het offerteformulier, want alleen daar staat .of-soort-keuze.
   * ZONDER JS blijven alle kaartjes gewoon staan, met de tussenkop ertussen:
   * de standen bestaan pas als dit script de class of-soort-js zet. */
  var SOORTSTANDEN = ['is-koud', 'is-alles', 'is-gekozen', 'is-wijzig'];

  function soortVeld() {
    var veld = document.querySelector('.of-soktypes');
    return veld && veld.querySelector('.of-soort-keuze') ? veld : null;
  }

  function zetSoortStand(veld, stand) {
    SOORTSTANDEN.forEach(function (s) { veld.classList.toggle(s, s === stand); });
    var meer = veld.querySelector('.of-soort-meer');
    if (meer) { meer.setAttribute('aria-expanded', stand === 'is-alles' ? 'true' : 'false'); }
  }

  function gekozenSoort(veld) {
    return veld.querySelector('.gchoice input[type="checkbox"]:checked');
  }

  /* Naam en foto op de dichtgeklapte regel. Komt de keuze uit de link
     (?soort=kerstsokken), dan weet PHP het soktype preciezer dan het
     kaartje - Antislip en Yoga & pilates delen er één - en staan naam en
     foto van dat soktype al klaar. Anders: van het gekozen kaartje. */
  function vulSoortKeuze(veld, vakje) {
    var regel = veld.querySelector('.of-soort-keuze');
    var kaartje = vakje.closest('.gchoice');
    var voor = regel.getAttribute('data-voorselectie');
    var isVoor = voor !== null && voor === (vakje.value || '').trim();
    regel.classList.toggle('is-voorselectie', isVoor);

    var bron = isVoor ? regel.querySelector('.of-soort-pdp-naam')
      : (kaartje && (kaartje.querySelector('.of-soort-vol') || kaartje.querySelector('.pick-name')));
    var naam = regel.querySelector('.of-soort-naam');
    if (naam) { naam.textContent = bron ? bron.textContent.trim() : (vakje.value || '').trim(); }

    var foto = regel.querySelector('.of-soort-foto img');
    var tegelFoto = kaartje ? kaartje.querySelector('.pick-img img') : null;
    var src = (isVoor && regel.getAttribute('data-voorselectie-foto')) || (tegelFoto ? tegelFoto.getAttribute('src') : '');
    if (foto) {
      if (src) { foto.setAttribute('src', src); } else { foto.removeAttribute('src'); }
      foto.parentNode.classList.toggle('is-leeg', !src);
    }
  }

  /* Stand bepalen uit wat er aangevinkt staat. Na een stapwissel bouwt GF
     het veld opnieuw op en zijn de classes weg; terug van stap 2 of 3 komt
     de keuze daardoor vanzelf dichtgeklapt terug, zoals het ontwerp wil. */
  function initSoortkeuze() {
    var veld = soortVeld();
    if (!veld) { return; }
    veld.classList.add('of-soort-js');
    veld.classList.toggle('of-soort-klapbaar', !!veld.querySelector('.of-soort-meer'));
    var vakje = gekozenSoort(veld);
    if (vakje) {
      vulSoortKeuze(veld, vakje);
      zetSoortStand(veld, 'is-gekozen');
    } else if (!veld.classList.contains('is-alles') && !veld.classList.contains('is-wijzig')) {
      zetSoortStand(veld, 'is-koud');
    }
  }

  function inBeeld(el) {
    if (!el || !el.getBoundingClientRect) { return; }
    var r = el.getBoundingClientRect();
    if (r.top < 0 || r.bottom > (window.innerHeight || document.documentElement.clientHeight)) {
      el.scrollIntoView({ block: 'nearest' });
    }
  }

  /* Een kaartje aangeklikt. Aanvinken klapt de keuze dicht. Uitvinken kan
     alleen door hetzelfde kaartje nog eens aan te klikken: dat lezen we als
     "toch deze", dus het vinkje gaat terug en de regel klapt dicht. Zonder
     dat zou Wijzig + nogmaals dezelfde soort een leeg veld opleveren. */
  function pasSoortkeuze(vakje) {
    var veld = soortVeld();
    if (!veld || !veld.classList.contains('of-soort-js') || !veld.contains(vakje)) { return; }
    if (!vakje.checked) {
      if (gekozenSoort(veld)) { return; }
      vakje.checked = true;
      markeerKeuze(vakje);
    }
    vulSoortKeuze(veld, vakje);
    zetSoortStand(veld, 'is-gekozen');
    var regel = veld.querySelector('.of-soort-keuze');
    inBeeld(regel);
    /* De focus stond op het vakje, en dat is nu weg. Zonder dit belandt een
       toetsenbordgebruiker bovenaan de pagina. */
    var wijzig = regel ? regel.querySelector('.of-soort-wijzig') : null;
    if (wijzig) { wijzig.focus({ preventScroll: true }); }
  }

  document.addEventListener('click', function (e) {
    var t = e.target && e.target.closest ? e.target : null;
    if (!t) { return; }
    var meer = t.closest('.of-soort-meer');
    var wijzig = t.closest('.of-soort-wijzig');
    if (!meer && !wijzig) { return; }
    var veld = soortVeld();
    if (!veld) { return; }
    e.preventDefault();

    if (meer) {
      zetSoortStand(veld, veld.classList.contains('is-alles') ? 'is-koud' : 'is-alles');
      return;
    }

    /* Wijzig: meteen alle soorten, de huidige keuze aangevinkt. */
    zetSoortStand(veld, 'is-wijzig');
    inBeeld(veld);
    var huidig = gekozenSoort(veld);
    if (huidig) { huidig.focus({ preventScroll: true }); }
  });

  /* Het vakje dat bij de soort uit de link hoort (?soort=...), of null. */
  function voorselectieVakje() {
    var veld = soortVeld();
    var regel = veld ? veld.querySelector('.of-soort-keuze[data-voorselectie]') : null;
    if (!regel) { return null; }
    var waarde = regel.getAttribute('data-voorselectie');
    return vakjes('of-soktypes').filter(function (v) { return (v.value || '').trim() === waarde; })[0] || null;
  }

  /* Kwam de bezoeker via een link binnen, en niet via verversen of terug?
     Alleen dan wint de soort uit de link van wat er eerder in dit tabblad
     was bewaard. Bij verversen blijft zijn eigen keuze staan. */
  function verseKomst() {
    try {
      var nav = performance.getEntriesByType('navigation')[0];
      return !nav || nav.type === 'navigate';
    } catch (e) { return true; }
  }

  /* ---------- 2. "Geen extra's" sluit de rest uit ----------
   * Exact het gedrag uit htmlv/assets/js/custom.js:430-443:
   *
   *   - "Geen extra's" aanklikken zet alle andere opties uit;
   *   - een van de eerste vier aanklikken zet "Geen extra's" uit;
   *   - die eerste vier zijn wel vrij te combineren;
   *   - blijft er niets over, dan valt de keuze terug op "Geen extra's".
   *
   * Belangrijk: hier wordt NIETS uitgeschakeld. Een eerdere versie zette de
   * tegenoverliggende opties op disabled, en dan is precies het omschakelen
   * niet meer mogelijk — de bezoeker kwam vast te zitten in zijn eerste keuze. */
  function pasExtrasToe(gewijzigd) {
    var lijst = vakjes('of-extras');
    if (!lijst.length) { return; }
    var geen = geenExtrasVakje(lijst);
    if (!geen) { return; }
    var anderen = lijst.filter(function (v) { return v !== geen; });

    if (gewijzigd === geen) {
      // Exclusief, en niet uit te zetten: er blijft altijd een keuze staan.
      anderen.forEach(function (v) { v.checked = false; });
      geen.checked = true;
    } else if (gewijzigd) {
      geen.checked = false;
      if (!anderen.some(function (v) { return v.checked; })) {
        geen.checked = true;
      }
    }

    // Restanten van de oude aanpak opruimen: niets blijft uitgeschakeld.
    lijst.forEach(function (v) {
      v.disabled = false;
      var kaart = v.closest('.gchoice');
      if (kaart) { kaart.classList.remove('is-uitgeschakeld'); }
    });
    markeerAlles();
  }

  /* ---------- 2b. opties die niet zonder elkaar kunnen ----------
   * Gevraagd door de klant: individuele verzending gaat niet zonder
   * geschenkdoosjes, terwijl geschenkdoosjes wel los besteld mogen worden.
   * Eenrichtingsverkeer dus. Welke optie welke nodig heeft staat in het CMS
   * en komt als data-vereist op de kaart binnen (inc/offerte-formulier.php).
   *
   * Aanzetten  -> de vereiste optie gaat mee aan.
   * Uitzetten  -> alles wat DEZE optie nodig had, gaat uit.
   * De omgekeerde weg blijft vrij: de vereiste optie los aanvinken mag. */
  function vereistVan(vakje) {
    var kaart = vakje.closest('[data-vereist]');
    if (!kaart) { return []; }
    return (kaart.getAttribute('data-vereist') || '').split('|')
      .map(function (s) { return s.trim(); })
      .filter(function (s) { return s !== ''; });
  }

  function extraMetWaarde(lijst, waarde) {
    return lijst.filter(function (v) {
      return (v.value || '').trim() === waarde;
    })[0] || null;
  }

  /* Een kaart die door de soktype-voorwaarde verborgen is, mag niet stilletjes
     aangevinkt worden: de bezoeker ziet hem niet en de server haalt hem er
     toch weer uit. */
  function kaartZichtbaar(vakje) {
    var kaart = vakje.closest('.gchoice');
    return !(kaart && kaart.classList.contains('is-verborgen'));
  }

  function pasVereistToe(gewijzigd) {
    if (!gewijzigd) { return; }
    var lijst = vakjes('of-extras');
    if (!lijst.length) { return; }

    if (gewijzigd.checked) {
      vereistVan(gewijzigd).forEach(function (naam) {
        var nodig = extraMetWaarde(lijst, naam);
        if (nodig && !nodig.checked && kaartZichtbaar(nodig)) {
          nodig.checked = true;
          markeerKeuze(nodig);
        }
      });
      return;
    }

    var waarde = (gewijzigd.value || '').trim();
    lijst.forEach(function (v) {
      if (v === gewijzigd || !v.checked) { return; }
      if (vereistVan(v).indexOf(waarde) !== -1) {
        v.checked = false;
        markeerKeuze(v);
      }
    });
  }
  /* ---------- 3. adresopzoeking ---------- */
  var bezig = false;

  /* Volgnummer van de laatste opzoeking. Een antwoord dat hoort bij een
     OUDERE aanvraag negeren we: anders overschrijft een traag antwoord
     over een vorige postcode of een vorig land het verse resultaat. */
  var adresTeller = 0;

  /* Staat de straatvraag open? In Belgie, Duitsland en Frankrijk hoort
     een postcode bij een hele gemeente, dus daar is postcode + huisnummer
     te weinig. De server geeft dan de straten in die postcode terug en
     zet deze vlag; pas daarna sturen we de straat mee. Buiten die
     situatie sturen we hem NIET — bij een Britse of Nederlandse postcode
     zou een half getypte straat de opzoeking juist laten mislukken. */
  var straatNodig = false;

  /* Staat er op dit moment een veld door ONS te worden ingevuld? vul()
     zet hem aan tijdens het change-event dat het zelf afvuurt. De
     handlers hieronder gebruiken hem om hun eigen invulacties niet als
     een handeling van de bezoeker te lezen — anders start een geslaagde
     opzoeking meteen de volgende. */
  var zelfIngevuld = false;

  /* De suggesties in een <datalist> hangen, zodat de browser ze zelf
     onder het straatveld toont. Geen eigen keuzelijst: dit werkt met
     toetsenbord en schermlezer zonder dat wij iets hoeven te bouwen. */
  function toonStraten(namen) {
    var veld = invoer('of-straat');
    if (!veld) { return; }
    var lijst = document.getElementById('of-stratenlijst');
    if (!lijst) {
      lijst = document.createElement('datalist');
      lijst.id = 'of-stratenlijst';
      veld.parentNode.appendChild(lijst);
    }
    lijst.innerHTML = '';
    (namen || []).forEach(function (naam) {
      var o = document.createElement('option');
      o.value = naam;
      lijst.appendChild(o);
    });
    /* Zonder namen ook geen keuzelijst aanhangen: een leeg lijstje geeft in
       sommige browsers wel het pijltje maar niets om te kiezen. Google kan
       geen straten opsommen, dus buiten Nederland is dat de normale
       situatie geworden. */
    if (lijst.children.length) {
      veld.setAttribute('list', 'of-stratenlijst');
    } else {
      veld.removeAttribute('list');
    }
  }

  /* Heeft de BEZOEKER het land gekozen, of vulden WIJ het in na een
     geslaagde opzoeking? Dat verschil telt: een land dat wij zelf hebben
     ingevuld bij een vorige postcode mag de volgende opzoeking niet
     kapen. Deed het dat wel, dan werd een Britse postcode als
     Nederlandse opgezocht en kreeg de bezoeker "adres niet gevonden". */
  var landAutomatisch = false;

  function invoer(klasse) {
    var veld = document.querySelector('.' + klasse);
    // Ook een <select>: het landveld hoort bij dezelfde groep als straat,
    // plaats en provincie en wordt op dezelfde manier gevuld en gewist.
    return veld ? veld.querySelector('input, select') : null;
  }

  /* Meldingen die het script zelf toont, in de taal van de pagina. Komt
     PHP niet mee, dan blijft het Nederlands — nooit een lege regel. */
  function tekst(sleutel, terugval) {
    var m = (window.sokkiesOfferte && window.sokkiesOfferte.meldingen) || {};
    return m[sleutel] || terugval;
  }

  function meldFout(bericht) {
    var huis = document.querySelector('.of-huisnummer');
    if (!huis) { return; }
    var bestaand = huis.querySelector('.of-adres-fout');
    if (!bericht) { if (bestaand) { bestaand.remove(); } return; }
    if (!bestaand) {
      bestaand = document.createElement('div');
      bestaand.className = 'of-adres-fout';
      huis.appendChild(bestaand);
    }
    bestaand.textContent = bericht;
  }

  /* Zelfde plek als meldFout, andere toon: dit is informatie, geen fout.
     Eigen class zodat de opmaak neutraal blijft (zie style.css). */
  function meldInfo(bericht) {
    var huis = document.querySelector('.of-huisnummer');
    if (!huis) { return; }
    var bestaand = huis.querySelector('.of-adres-info');
    if (!bericht) { if (bestaand) { bestaand.remove(); } return; }
    if (!bestaand) {
      bestaand = document.createElement('div');
      bestaand.className = 'of-adres-info';
      huis.appendChild(bestaand);
    }
    bestaand.textContent = bericht;
  }

  function zoekAdres() {
    var pc = invoer('of-postcode');
    var hn = invoer('of-huisnummer');
    /* BEWUST NIET meer afbreken als er al een opzoeking loopt. Dat deed hij
       eerder wel, en dan ging een NIEUWERE invoer verloren: wie eerst het
       land koos (dat start een opzoeking) en meteen daarna zijn postcode
       typte, kreeg het antwoord op de oude postcode. Twee opzoekingen naast
       elkaar kan nu gewoon; het volgnummer hieronder zorgt dat alleen het
       antwoord op de LAATSTE aanvraag het scherm nog aanraakt. */
    if (!pc || !hn) { return; }
    var postcode = pc.value.trim();
    var huisnummer = hn.value.trim();
    if (!postcode || !huisnummer) { return; }

    bezig = true;
    var ditVerzoek = ++adresTeller;
    meldFout('');
    var wrap = document.querySelector('.of-postcode');
    if (wrap) { wrap.classList.add('is-zoekend'); }

    // Het endpoint komt uit PHP (wp_localize_script): op live staat de site
    // in een andere submap, dus een pad hardcoderen gaat daar mis.
    var basis = (window.sokkiesOfferte && window.sokkiesOfferte.adresUrl) || '';
    if (!basis) { bezig = false; return; }
    var url = basis + (basis.indexOf('?') === -1 ? '?' : '&') +
      'postcode=' + encodeURIComponent(postcode) +
      '&huisnummer=' + encodeURIComponent(huisnummer) +
      '&taal=' + encodeURIComponent((window.sokkiesOfferte && window.sokkiesOfferte.taal) || 'nl') +
      /* Het land bepaalt WELKE dienst de server aanroept: Nederland gaat
         exact op postcode + huisnummer, de rest via de internationale
         zoekopdracht. Zonder land gokt de server op Nederland zolang de
         postcode daarop lijkt. */
      '&land=' + encodeURIComponent(landKeuze()) +
      '&land_bron=' + (landAutomatisch ? 'auto' : 'keuze') +
      '&straat=' + encodeURIComponent(straatNodig ? waarde('of-straat') : '');

    fetch(url, { headers: { Accept: 'application/json' } })
      .then(function (r) { return r.json().then(function (d) { return { ok: r.ok, data: d }; }); })
      .then(function (res) {

        // Inmiddels een nieuwere opzoeking gestart? Dan is dit antwoord
        // achterhaald en laten we het scherm met rust.
        if (ditVerzoek !== adresTeller) { return; }

        /* Tussenstap: de postcode klopt, maar er lopen meer straten door.
           Dan tonen we de straten en wachten we op een keuze. */
        if (res.data.straat_nodig) {
          /* Vraagt de server voor het EERST om een straat, dan hoort het
             vorige adres van tafel: anders blijft er een straat en plaats
             van een andere postcode staan. Vraagt hij er nog een keer om
             (de getypte straat was niet eenduidig), dan laten we staan wat
             de bezoeker net typte. */
          if (!straatNodig) { vul('of-straat', '', true); }
          vul('of-plaats', '', true);
          vul('of-provincie', '', true);
          straatNodig = true;
          meldFout('');
          meldInfo(res.data.melding || '');
          if (res.data.land) { vul('of-land', landWaarde(res.data.land)); landAutomatisch = true; }
          toonStraten(res.data.suggesties);
          toonHandmatig(true);
          var straatveld = invoer('of-straat');
          if (straatveld) { straatveld.focus(); }
          return;
        }

        if (!res.ok || res.data.fout || res.data.melding) {
          // Ook de eerder gevonden gegevens wissen: anders blijft er een straat
          // uit een vórige postcode staan en lijkt het adres alsnog te kloppen.
          vul('of-straat', '', true);
          vul('of-plaats', '', true);
          vul('of-provincie', '', true);
          /* Het land alleen wissen als WIJ het hadden ingevuld. Koos de
             bezoeker het zelf, dan is het zijn invoer en blijft die staan —
             anders stond er na een mislukte opzoeking ineens weer "Kies een
             land" terwijl hij net Verenigd Koninkrijk had aangeklikt. */
          if (landAutomatisch) {
            vul('of-land', '', true);
            landAutomatisch = false;
          }
          /* En het groene "Gevonden adres" bijwerken: zonder dit bleef het
             adres van de VORIGE postcode staan onder een rode foutregel. */
          toonAdres();
          /* 'melding' = geen fout maar een mededeling (postcode buiten
             Nederland). Een Belgische 1000 is een geldige postcode; die rood
             aanstrepen suggereert dat de bezoeker zich vergist. */
          if (res.data.melding) {
            meldFout('');
            meldInfo(res.data.melding);
          } else {
            meldInfo('');
            meldFout(res.data.fout || tekst('nietGevonden', 'We konden dit adres niet vinden.'));
          }
          // De velden openzetten, anders kan de bezoeker het adres nergens
          // kwijt en loopt de aanvraag hier dood.
          toonHandmatig(true);
          return;
        }
        meldInfo('');
        straatNodig = false;
        vul('of-straat', res.data.straat);
        vul('of-plaats', res.data.plaats);
        vul('of-provincie', res.data.provincie);
        /* Het land komt uit het ANTWOORD en staat niet meer vast op
           Nederland: de opzoeking doet inmiddels ook het buitenland. Het
           hoort bij dezelfde groep als straat en plaats en wordt dus net
           zo automatisch ingevuld — anders zou de bezoeker een verplicht
           veld moeten kiezen dat hij niet ziet. */
        if (res.data.land) {
          vul('of-land', landWaarde(res.data.land));
          landAutomatisch = true;
        }
        toonHandmatig(false);
        toonAdres();
      })
      .catch(function () {
        meldFout(tekst('onbereikbaar', 'De adresservice is even niet bereikbaar. Vul de gegevens zelf in.'));
        toonHandmatig(true);
      })
      .finally(function () {
        if (ditVerzoek !== adresTeller) { return; }
        bezig = false;
        if (wrap) { wrap.classList.remove('is-zoekend'); }
      });
  }

  // forceer=true schrijft ook een lege waarde weg (om te wissen).
  function vul(klasse, waarde, forceer) {
    var el = invoer(klasse);
    if (el && (waarde || forceer)) {
      el.value = waarde || '';
      /* Synchroon: dispatchEvent keert pas terug als alle handlers klaar
         zijn, dus de vlag dekt precies dit ene event af. */
      zelfIngevuld = true;
      el.dispatchEvent(new Event('change', { bubbles: true }));
      zelfIngevuld = false;
    }
  }

  /* De landnaam ZOALS DIE OP HET SCHERM STAAT. De waarde van de optie is
     altijd Engels (die gaat zo de inzending in), maar het adrespaneel is
     voor de bezoeker — op de Franse pagina hoort daar "Pays-Bas" te staan
     en niet "Netherlands". Vandaar de tekst van de optie en niet de waarde. */
  /* De WAARDE van het gekozen land (Engels). Leeg = nog niets gekozen.
     Let op het verschil met landTekst() hieronder: die geeft de
     zichtbare — en dus vertaalde — tekst, waar de server niets mee kan. */
  function landKeuze() {
    var sel = invoer('of-land');
    return (sel && sel.value) ? sel.value : '';
  }

  function landTekst() {
    var sel = invoer('of-land');
    if (!sel || !sel.options || sel.selectedIndex < 0) { return ''; }
    // Lege waarde = de placeholder ("Kies een land"); die hoort er niet bij.
    if (!sel.value) { return ''; }
    return (sel.options[sel.selectedIndex].text || '').trim();
  }

  /* De landenlijst komt uit Gravity Forms en de teksten worden door
     TranslatePress vertaald; de WAARDE blijft Engels. Daarom zoeken we de
     optie op waarde en niet op zichtbare tekst. */
  function landWaarde(waardeNaam) {
    var sel = invoer('of-land');
    if (!sel || !sel.options) { return ''; }
    for (var i = 0; i < sel.options.length; i++) {
      if (sel.options[i].value === waardeNaam) { return sel.options[i].value; }
    }
    return '';
  }

  function waarde(klasse) {
    var el = invoer(klasse);
    return el ? el.value.trim() : '';
  }

  /* Het paneel "Gevonden adres" uit htmlv/offerte.html. Straat, plaats en
     provincie blijven gewone (verborgen) velden — die gaan mee de
     notificatie in — en het paneel is puur de weergave ervan. */
  function toonAdres() {
    var veld = document.querySelector('.of-adres-paneel');
    if (!veld) { return; }
    var vak = veld.querySelector('.quote-address-value');
    if (!vak) { return; }
    var straat = waarde('of-straat');
    var plaats = waarde('of-plaats');
    // Nog niets gevonden: de regel uit het ontwerp laten staan
    // ("Voorbeeldstraat 12, 1234 AB Plaatsnaam"). Die staat in de
    // veldinhoud van het formulier, niet hier, zodat hij ook zichtbaar is
    // als het script (nog) niet draait.
    if (!straat || !plaats) { return; }
    var regel = straat + ' ' + waarde('of-huisnummer') + waarde('of-toevoeging');
    regel = regel.trim() + ', ' + waarde('of-postcode') + ' ' + plaats;
    // Het gekozen land sluit de regel af, zoals op een adreslabel.
    var land = landTekst();
    if (land) { regel += ', ' + land; }
    vak.textContent = regel.replace(/\s+/g, ' ').trim();
  }

  /* "Handmatig invullen": de drie velden openzetten en het paneel opzij. */
  function toonHandmatig(aan) {
    Array.prototype.forEach.call(document.querySelectorAll('.of-auto'), function (v) {
      v.classList.toggle('is-zichtbaar', !!aan);
    });
    var veld = document.querySelector('.of-adres-paneel');
    if (veld) { veld.classList.toggle('is-verborgen', !!aan); }
  }

  function handmatigOpen() {
    return !!document.querySelector('.of-auto.is-zichtbaar');
  }

  /* Bij het laden en na elke stapwissel de adresweergave herstellen. Na een
     verversing staan straat/plaats/provincie er weer, maar het paneel is dan
     nog leeg — dat wordt hier opnieuw opgebouwd. */
  function initAdres() {
    if (handmatigOpen()) { return; }
    var straat = waarde('of-straat');
    var plaats = waarde('of-plaats');
    // Half ingevuld: dan valt er niets te tonen, dus de velden open laten
    // staan in plaats van de ingevoerde gegevens te verstoppen.
    if ((straat || plaats || waarde('of-provincie')) && !(straat && plaats)) {
      toonHandmatig(true);
      return;
    }
    toonAdres();
  }

  /* ---------- 4. stap en ingevulde gegevens onthouden ----------
   * Bij een refresh begon het formulier weer op stap 1 met lege velden.
   *
   * BEWUST sessionStorage en niet localStorage: hier staan naam, e-mail en
   * adres in. sessionStorage leeft zolang het tabblad open is — precies lang
   * genoeg om een refresh te overleven — en laat niets achter op een gedeelde
   * computer. Er wordt ook niets naar de server geschreven, dus er ontstaan
   * geen halve inzendingen met persoonsgegevens.
   *
   * Alle drie de stappen staan tegelijk in de DOM (GF toont er één), dus de
   * waarden zijn in één keer te verzamelen én terug te zetten. Voor de STAP
   * zelf is dat niet genoeg: van pagina wisselen loopt via de server, zodat de
   * validatie draait. Daarom wordt na het terugzetten net zo vaak op
   * "Volgende" geklikt tot de bewaarde stap bereikt is.
   *
   * BESTANDEN: een browser laat een file-veld niet terugvullen, maar dat
   * hoeft ook niet. Gravity Forms uploadt een bestand meteen en onthoudt het
   * daarna als regel in een verborgen veld; die regel komt via deel 5
   * hieronder terug. */
  /* De sleutel is PER FORMULIER. Dit script bedient zowel het offerte- als
     het sampleformulier, en die hebben andere veld-ID's: input_2 is op het
     ene "Aantal paar" en op het andere iets heel anders. Met één gedeelde
     sleutel zou een bezoeker die eerst de offerte invult en daarna het
     sampleformulier opent zijn oude waarden in de VERKEERDE velden
     terugkrijgen. */
  var sleutel = null;
  function opslagSleutel() {
    // Eenmaal gevonden onthouden: na een geslaagde inzending VERVANGT GF het
    // formulier door de bevestiging, en dan is er geen <form> meer om het
    // nummer uit te lezen. Zonder deze cache wist het opruimen daarna de
    // verkeerde sleutel en bleven de ingevulde gegevens staan.
    if (sleutel) { return sleutel; }
    var f = document.querySelector('form[id^="gform_"]');
    var nr = f && f.id ? f.id.replace(/[^0-9]/g, '') : '';
    if (nr) { sleutel = 'sokkies-formulier-' + nr; }
    return sleutel || 'sokkies-formulier-onbekend';
  }
  var doelStap = 0;
  var pogingen = 0;
  var herstellen = false;
  var wachtOpStap = false;

  function formulier() {
    return document.querySelector('form[id^="gform_"]');
  }

  function huidigeStap() {
    var el = document.querySelector('input[name^="gform_source_page_number_"]');
    return el ? (parseInt(el.value, 10) || 1) : 1;
  }

  function eigenVeld(el) {
    if (!el.name || el.disabled) { return false; }
    if (el.type === 'file' || el.type === 'submit' || el.type === 'button') { return false; }
    // VERBORGEN VELDEN NOOIT BEWAREN OF TERUGZETTEN (2026-10-01). De 19
    // trackingvelden (URL, Pagina URL, Channel, Source/Medium/Campaign,
    // GA4 ID, ...) worden per paginaweergave server-side gevuld of door het
    // trackingscript gezet. Ze stonden hier mee in de opslag, en omdat de
    // sleutel alleen het FORMULIERNUMMER bevat deelt elke taal dezelfde
    // sleutel: wie eerst /fr/offerte/ opende en daarna /en/offerte/ kreeg
    // het Franse adres teruggeschreven in het URL-veld, en dus in de
    // beheerdersmail. Hetzelfde gold voor de campagnegegevens.
    if (el.type === 'hidden') { return false; }
    // GF's eigen verborgen administratie niet meenemen.
    return el.name.indexOf('input_') === 0;
  }

  function bewaar() {
    // Tijdens het terugkeren niets bewaren. We lopen dan langs stap 1 en 2, en
    // zouden de bewaarde eindstap overschrijven met de stap waar we net langs
    // komen — waarna een tweede verversing weer op stap 1 zou uitkomen.
    if (herstellen) { return; }
    var f = formulier();
    if (!f) { return; }
    /* De geuploade bestanden (deel 5). Vóór herstel() staat het verborgen
       veld nog leeg; dan de bewaarde bestanden laten staan, anders wist een
       vroege bewaarronde precies wat we zo dadelijk terug willen zetten. */
    var vorige = bestandenKlaar ? null : gelezen();
    var data = {
      stap: huidigeStap(),
      velden: {},
      tijd: Date.now(),
      bestanden: bestandenKlaar ? leesBestanden() : ((vorige && vorige.bestanden) || null)
    };
    Array.prototype.forEach.call(f.querySelectorAll('input, select, textarea'), function (el) {
      if (!eigenVeld(el)) { return; }
      if (el.type === 'checkbox' || el.type === 'radio') {
        if (el.checked) {
          data.velden[el.name] = (data.velden[el.name] || []).concat([el.value]);
        }
      } else if (el.value !== '') {
        data.velden[el.name] = el.value;
      }
    });
    try { sessionStorage.setItem(opslagSleutel(), JSON.stringify(data)); } catch (e) { /* privémodus */ }
  }

  function gelezen() {
    try {
      var ruw = sessionStorage.getItem(opslagSleutel());
      return ruw ? JSON.parse(ruw) : null;
    } catch (e) { return null; }
  }

  function wis() {
    try { sessionStorage.removeItem(opslagSleutel()); } catch (e) {}
  }

  /* De proefontwerp-keuze op het sampleformulier wordt BEWUST niet
     teruggezet. Dat blok hoort alleen open te gaan als de bezoeker op "Ik wil
     toch een proefontwerp" klikt; na een verversing stond het anders alsnog
     open omdat de eerdere keuze werd hersteld.
     GEVOLG, en dat is een bewuste afweging: aantal, opmerkingen en adres uit
     dat blok komen na een verversing NIET terug. Gravity Forms schakelt de
     velden van een verborgen blok uit, en uitgeschakelde velden slaan we niet
     op. De contactgegevens en de gekozen soktypes blijven wel bewaard. */
  function isProefKeuze(el) {
    return !!(el && el.closest && el.closest('.of-proef'));
  }

  function zetVeldenTerug(data) {
    var f = formulier();
    if (!f || !data || !data.velden) { return; }
    // Eerst alles uitzetten. In de opslag staan alleen de AANGEVINKTE hokjes;
    // wat de server standaard aanvinkt (zoals "Geen extra's") zou anders
    // blijven staan naast de keuze die de bezoeker echt maakte.
    Array.prototype.forEach.call(f.querySelectorAll('input[type="checkbox"], input[type="radio"]'), function (el) {
      if (eigenVeld(el) && !isProefKeuze(el)) { el.checked = false; }
    });
    Object.keys(data.velden).forEach(function (naam) {
      var waarde = data.velden[naam];
      var els = f.querySelectorAll('[name="' + naam.replace(/(["\\])/g, '\\$1') + '"]');
      Array.prototype.forEach.call(els, function (el) {
        if (isProefKeuze(el)) { return; }
        // Vangnet voor opslag van vóór de fix hierboven: daar zitten de
        // trackingvelden nog in, en die mogen de verse waarde niet overschrijven.
        if (el.type === 'hidden') { return; }
        if (el.type === 'checkbox' || el.type === 'radio') {
          el.checked = Array.isArray(waarde) && waarde.indexOf(el.value) !== -1;
        } else {
          el.value = waarde;
        }
      });
    });
    markeerAlles();
    pasSoktypesToe();
    pasExtrasToe(null);
    initAdres();
    initSoortkeuze();
  }

  // Aangekomen, of gestrand op een melding: weer normaal bewaren en meteen
  // vastleggen waar we nu staan.
  function klaarMetHerstellen() {
    doelStap   = 0;
    herstellen = false;
    bewaar();
  }

  function loopNaarStap() {
    if (!doelStap) { return; }
    // Er loopt al een stapwissel. Zonder deze rem klikken DOMContentLoaded en
    // de eerste gform_post_render allebei op "Volgende", en meldt GF
    // "Another submission is already in progress for form #N".
    if (wachtOpStap) { return; }
    // Blijft er een veldmelding staan, dan komen we toch niet verder. Beter
    // hier stoppen en de bezoeker de melding laten zien dan blijven klikken.
    var melding = document.querySelector('.gfield_validation_message, .gform_validation_errors');
    if (huidigeStap() >= doelStap || pogingen > 4 || melding) {
      klaarMetHerstellen();
      return;
    }
    var next = document.querySelector('.gform_next_button');
    if (!next) { klaarMetHerstellen(); return; }
    pogingen++;
    wachtOpStap = true;
    next.click();
  }

  function herstel() {
    var data = gelezen();
    if (data) { zetBestandenTerug(data); }
    bestandenKlaar = true;
    if (!data) { return; }
    zetVeldenTerug(data);
    /* Binnengekomen via een link met een soort (productpagina, menu,
       campagne)? Dan wint die soort van een eerdere keuze in dit tabblad,
       en beginnen we op stap 1 - daar staat de keuze die hij net maakte.
       De rest van wat hij al had ingevuld blijft staan. */
    var voor = voorselectieVakje();
    if (voor && verseKomst()) {
      vakjes('of-soktypes').forEach(function (v) { v.checked = v === voor; markeerKeuze(v); });
      pasExtrasVoorwaarden();
      initSoortkeuze();
      bewaar();
      return;
    }
    if (data.stap > 1 && huidigeStap() < data.stap) {
      doelStap   = data.stap;
      pogingen   = 0;
      herstellen = true;
      // BEWUST hier NIET zelf klikken. Het doorlopen wordt volledig gestuurd
      // door gform_post_render, die ook bij het eerste laden vuurt. Klikten
      // we hier al, dan zou die eerste post_render de rem meteen weer
      // vrijgeven en er een tweede klik overheen sturen — waarop GF de
      // tweede inzending afbreekt ("already in progress").
    }
  }

  /* ---------- 5. geuploade bestanden overleven een verversing ----------
   * Melding klant (2026-12-09): "klanten zeggen dat ze een bestand hebben
   * aangeleverd, maar in WordPress staat niets". Een van de oorzaken: wie
   * op stap 2 of 3 ververst (of wiens telefoon het tabblad op de
   * achtergrond herlaadt), kreeg de ingevulde velden terug maar NIET het
   * bestand, en niets zei dat.
   *
   * Gravity Forms uploadt een bestand meteen naar de server en houdt het
   * daarna alleen nog bij als regel in het verborgen veld
   * gform_uploaded_files_{formulier}: tijdelijke naam, echte naam en een
   * hash. Die regel bewaren we mee en zetten we na een verversing terug.
   * Bij het doorlopen naar de bewaarde stap gaat hij dan mee naar de
   * server, precies zoals bij een gewone stapwissel.
   *
   * VEILIG: de hash is een HMAC die de server zelf controleert
   * (GF_Field_FileUpload::get_tmp_file_hash). Een aangepaste regel wordt
   * geweigerd, dus deze opslag geeft de bezoeker niets wat hij niet al in
   * handen had. Gravity Forms ruimt tijdelijke uploads niet zelf op; uit
   * voorzorg nemen we ze toch alleen terug na minder dan een dag.
   *
   * Op stap 1 bouwen we de regel in de bestandenlijst zelf op (naam, 100%
   * en de prullenbak), met dezelfde markup als de server rendert. In de
   * volgorde van het verborgen veld: de prullenbak van GF verwijdert op
   * POSITIE (gformDeleteUploadedFile), en GF zet het nieuwste bestand
   * vooraan in zowel de lijst als het veld. */
  var BESTANDEN_GELDIG = 24 * 60 * 60 * 1000;
  var bestandenKlaar = false;
  var laatsteBestanden = null;

  function formulierNummer() {
    var f = formulier();
    return f && f.id ? f.id.replace(/[^0-9]/g, '') : '';
  }

  function bestandenVeld() {
    var nr = formulierNummer();
    return nr ? document.getElementById('gform_uploaded_files_' + nr) : null;
  }

  function leesBestanden() {
    var veld = bestandenVeld();
    if (!veld || !veld.value) { return null; }
    try {
      var o = JSON.parse(veld.value);
      return o && typeof o === 'object' ? o : null;
    } catch (e) { return null; }
  }

  /* Aantal bestanden, in alles of alleen in één veld (input_3). */
  function aantalIn(o, sleutel) {
    if (!o || typeof o !== 'object') { return 0; }
    var n = 0;
    Object.keys(o).forEach(function (k) {
      if (sleutel && k !== sleutel) { return; }
      if (Array.isArray(o[k])) { n += o[k].length; }
    });
    return n;
  }

  function bestandRegel(nr, veldId, bestand, i) {
    var regel = document.createElement('div');
    regel.className = 'ginput_preview';
    regel.id = 'of-hersteld-' + nr + '-' + veldId + '-' + i;

    var naam = document.createElement('span');
    naam.className = 'gfield_fileupload_filename';
    naam.textContent = bestand.uploaded_filename || '';

    var voortgang = document.createElement('span');
    voortgang.className = 'gfield_fileupload_progress gfield_fileupload_progress_complete';
    voortgang.innerHTML = '<span class="gfield_fileupload_progressbar"><span class="gfield_fileupload_progressbar_progress" style="width:100%"></span></span><span class="gfield_fileupload_percent">100%</span>';

    // type="button": GF's eigen knop heeft geen type en zou in een
    // formulier als verzendknop gelden.
    var knop = document.createElement('button');
    knop.type = 'button';
    knop.className = 'gform_delete_file gform-theme-button gform-theme-button--simple';
    knop.innerHTML = '<span class="dashicons dashicons-trash" aria-hidden="true"></span>';
    var sr = document.createElement('span');
    sr.className = 'screen-reader-text';
    var s = (window.gform_gravityforms && window.gform_gravityforms.strings) || {};
    sr.textContent = (s.delete_file || 'Delete this file') + ': ' + (bestand.uploaded_filename || '');
    knop.appendChild(sr);
    knop.addEventListener('click', function (e) {
      e.preventDefault();
      if (typeof window.gformDeleteUploadedFile === 'function') {
        window.gformDeleteUploadedFile(parseInt(nr, 10), parseInt(veldId, 10), knop);
      }
    });

    regel.appendChild(naam);
    regel.appendChild(voortgang);
    regel.appendChild(knop);
    return regel;
  }

  function toonBestanden(o) {
    var nr = formulierNummer();
    if (!nr || !o) { return; }
    Object.keys(o).forEach(function (sleutel) {
      var lijst = o[sleutel];
      var veldId = sleutel.replace(/^input_/, '');
      if (!Array.isArray(lijst) || !lijst.length || !/^\d+$/.test(veldId)) { return; }
      var vak = document.getElementById('gform_preview_' + nr + '_' + veldId);
      if (!vak || vak.children.length) { return; }
      lijst.forEach(function (b, i) { vak.appendChild(bestandRegel(nr, veldId, b, i)); });

      // Maximum bereikt: net als GF de kiesknop uitschakelen.
      var houder = window.jQuery ? jQuery('#gform_multifile_upload_' + nr + '_' + veldId) : null;
      var inst = houder && houder.length ? houder.data('settings') : null;
      var max = inst && inst.gf_vars ? parseInt(inst.gf_vars.max_files, 10) : 0;
      if (max > 0 && lijst.length >= max && window.gfMultiFileUploader && gfMultiFileUploader.toggleDisabled) {
        gfMultiFileUploader.toggleDisabled(inst, true);
      }
    });
  }

  function zetBestandenTerug(data) {
    var veld = bestandenVeld();
    if (!veld || !data || !aantalIn(data.bestanden)) { return; }
    if (data.tijd && Date.now() - data.tijd > BESTANDEN_GELDIG) { return; }
    // Stuurde de server zelf al bestanden mee, dan zijn die actueler.
    if (aantalIn(leesBestanden())) { return; }
    veld.value = JSON.stringify(data.bestanden);
    toonBestanden(data.bestanden);
  }

  /* Gravity Forms werkt het verborgen veld bij zonder event (upload klaar,
     bestand weggehaald). Eén vergelijking per seconde van een kort stukje
     tekst, en alleen bewaren als er echt iets veranderde. */
  function bewaakBestanden() {
    setInterval(function () {
      if (!bestandenKlaar || herstellen) { return; }
      var veld = bestandenVeld();
      var nu = veld ? veld.value : null;
      if (nu === laatsteBestanden) { return; }
      laatsteBestanden = nu;
      bewaar();
    }, 1000);
  }

  /* ---------- 6. een geweigerd bestand valt op ----------
   * Gravity Forms weigert een bestand met het verkeerde type of boven de
   * maximale grootte al in de browser, maar meldde dat met één regel van
   * 13px onder het uploadvak. De bezoeker kon gewoon verder, en zijn
   * aanvraag kwam binnen zonder bestand terwijl hij in de tekst schreef dat
   * het "in de bijlage" zat (tien keer sinds 1 november).
   *
   * Nu wordt de lijst met meldingen een kader met een kop erboven, en wie
   * daarna op Volgende of Verzenden klikt terwijl er geen bestand in dat
   * veld staat, wordt één keer tegengehouden. Een tweede klik gaat wel door:
   * het veld is optioneel.
   *
   * GF's eigen regels blijven staan (die noemen per bestand de reden). De
   * kop en de stopzin staan in data-attributen en komen met ::before en
   * ::after in beeld, zodat we geen element van Gravity Forms verplaatsen
   * of vervangen. Schermlezers krijgen de stopzin via wp.a11y.speak, net als
   * GF's eigen meldingen. */
  function werkAfwijzingBij(lijst) {
    var n = lijst.querySelectorAll('li').length;
    if (!n) {
      lijst.classList.remove('of-afgewezen', 'of-afgewezen-stop');
      return;
    }
    lijst.classList.add('of-afgewezen');
    lijst.setAttribute('data-kop', n > 1
      ? tekst('afgewezenMeer', 'Deze bestanden zijn niet toegevoegd:')
      : tekst('afgewezenEen', 'Dit bestand is niet toegevoegd:'));
    lijst.setAttribute('data-stop', tekst('zonderBestand',
      'Je bestand is niet toegevoegd. Kies een ander bestand, of klik nog een keer om zonder bestand verder te gaan.'));
  }

  function bewaakAfwijzingen() {
    if (!window.MutationObserver || !document.body) { return; }
    new MutationObserver(function (wijzigingen) {
      wijzigingen.forEach(function (m) {
        var t = m.target;
        if (!t || !t.id || t.id.indexOf('gform_multifile_messages_') !== 0) { return; }
        // Een NIEUWE afwijzing: dan mag er weer één keer tegengehouden worden.
        if (m.addedNodes.length) {
          t.removeAttribute('data-doorgaan');
          t.classList.remove('of-afgewezen-stop');
        }
        werkAfwijzingBij(t);
      });
    }).observe(document.body, { childList: true, subtree: true });
  }

  /* In de vangfase, dus vóór de eigen klikafhandeling van Gravity Forms op
     de knop: stopPropagation hier betekent dat GF de klik niet krijgt. Terug
     (gform_previous_button) blijft altijd werken. */
  document.addEventListener('click', function (e) {
    if (herstellen) { return; }
    var knop = e.target && e.target.closest ? e.target.closest('.gform_next_button, .gform_button') : null;
    if (!knop) { return; }
    var form = knop.closest('form[id^="gform_"]');
    if (!form) { return; }
    var pagina = knop.closest('.gform_page') || form;
    var bestanden = leesBestanden();
    var lijsten = pagina.querySelectorAll('ul[id^="gform_multifile_messages_"]');
    for (var i = 0; i < lijsten.length; i++) {
      var l = lijsten[i];
      if (!l.classList.contains('of-afgewezen') || l.getAttribute('data-doorgaan')) { continue; }
      if (!l.offsetParent) { continue; } // veld verborgen, bv. het dichte proefblok
      var veldId = l.id.split('_').pop();
      if (aantalIn(bestanden, 'input_' + veldId)) { continue; } // er staat wel een bestand in
      e.preventDefault();
      e.stopImmediatePropagation();
      l.setAttribute('data-doorgaan', '1');
      l.classList.add('of-afgewezen-stop');
      (l.closest('.gfield') || l).scrollIntoView({ behavior: 'smooth', block: 'center' });
      if (window.wp && wp.a11y && typeof wp.a11y.speak === 'function') {
        wp.a11y.speak(l.getAttribute('data-stop') || '', 'assertive');
      }
      return;
    }
  }, true);

  /* ---------- koppelen ---------- */
  document.addEventListener('change', function (e) {
    var t = e.target;
    if (!t || !t.closest || !t.closest('form[id^="gform_"]')) { return; }
    /* Kiest de bezoeker zelf een ander land, dan moet het adrespaneel dat
       meteen laten zien — anders staat er een land in dat hij net
       wijzigde. En omdat het land bepaalt WELKE dienst de server
       aanroept, zoeken we het adres er meteen bij opnieuw op: wie eerst
       de postcode typt en daarna pas het land kiest, krijgt zo alsnog
       zijn straat te zien. */
    /* Een straat uit de suggestielijst kiezen geeft 'change'; blur komt
       pas als de bezoeker het veld verlaat. Daarom hier ook, anders lijkt
       de keuze niets te doen. */
    if (straatNodig && !zelfIngevuld && t.closest('.of-straat') && waarde('of-straat')) {
      zoekAdres();
    }
    if (t.closest('.of-land')) {
      toonAdres();
      /* Alleen een keuze van de BEZOEKER telt als keuze, en alleen die
         start een nieuwe opzoeking. Vulden wij het land zelf in na een
         gevonden adres, dan is er niets nieuws te zoeken. */
      if (!zelfIngevuld) {
        landAutomatisch = false;
        zoekAdres();
      }
    }
    if ('checkbox' === t.type) {
      markeerKeuze(t);
      if (t.closest('.of-soktypes')) { pasSoktypesToe(t); pasSoortkeuze(t); pasExtrasVoorwaarden(); }
      if (t.closest('.of-extras')) { pasVereistToe(t); pasExtrasToe(t); markeerAlles(); }
    }
    bewaar();
  });

  // Ook tijdens het typen bewaren, anders gaat de laatste invoer verloren.
  document.addEventListener('input', function (e) {
    var t = e.target;
    if (t && t.closest && t.closest('form[id^="gform_"]')) { bewaar(); }
  });

  // Vlak vóór het wisselen van stap vastleggen waar we heen gaan.
  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t || !t.closest) { return; }
    if (t.closest('.gform_next_button') || t.closest('.gform_previous_button')) {
      setTimeout(bewaar, 50);
    }
  }, true);

  document.addEventListener('blur', function (e) {
    var t = e.target;
    if (!t || !t.closest) { return; }
    if (t.closest('.of-postcode') || t.closest('.of-huisnummer')) { zoekAdres(); }
    /* Staat de straatvraag open, dan is de straat het laatste stukje:
       zodra die ingevuld is kan het adres alsnog rond komen. */
    if (straatNodig && !zelfIngevuld && t.closest('.of-straat') && waarde('of-straat')) { zoekAdres(); }
  }, true);

  // "Klopt niet? Handmatig invullen" onder het gevonden adres.
  document.addEventListener('click', function (e) {
    var link = e.target && e.target.closest ? e.target.closest('.of-handmatig') : null;
    if (!link) { return; }
    e.preventDefault();
    toonHandmatig(true);
    meldFout('');
    var eerste = document.querySelector('.of-straat input');
    if (eerste) { eerste.focus(); }
  });

  /* Sampleformulier: "Ik wil toch een proefontwerp".
     De knop kiest alleen; het verborgen radioveld doet het echte werk, zodat
     GF's voorwaardelijke logica het proefontwerp- en adresblok opent én de
     server weet dat die velden dan verplicht zijn. Na de keuze verdwijnt de
     knop, net als in het ontwerp waar de knoppenbalk wordt vervangen. */
  document.addEventListener('click', function (e) {
    var knop = e.target && e.target.closest ? e.target.closest('.of-proef-open') : null;
    if (!knop) { return; }
    e.preventDefault();
    var keuzes = document.querySelectorAll('.of-proef input[type="radio"]');
    if (keuzes.length < 2) { return; }
    keuzes[1].checked = true;
    // GF luistert op change om zijn regels opnieuw te draaien.
    keuzes[1].dispatchEvent(new Event('change', { bubbles: true }));
    if (window.jQuery) { jQuery(keuzes[1]).trigger('change'); }
    pasProefknopToe();
    var blok = document.querySelector('.of-aantal');
    if (blok) { blok.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }
  });

  /* De keuzeknop hoort weg te blijven zodra het proefontwerp gekozen is.
     Niet één keer verbergen bij de klik: na een mislukte verzending bouwt GF
     de voet opnieuw op en stond de knop er weer, terwijl de blokken al open
     waren. Daarom bij elke render opnieuw bepalen. */
  function pasProefknopToe() {
    var knop = document.querySelector('.of-proef-open');
    if (!knop) { return; }
    var gekozen = document.querySelector('.of-proef input[type="radio"]:checked');
    var isProef = gekozen && gekozen.value && gekozen.value.indexOf('Ik wil') === 0;
    knop.style.display = isProef ? 'none' : '';
  }

  /* "Overslaan" op stap 2 doet precies hetzelfde als "Volgende" — het is in
     het ontwerp puur het signaal dat die stap optioneel is. Daarom klikt hij
     de echte knop aan in plaats van zelf te versturen: dan kan hij ook niet
     uit de pas lopen met GF's eigen navigatie. */
  document.addEventListener('click', function (e) {
    var knop = e.target && e.target.closest ? e.target.closest('.of-overslaan') : null;
    if (!knop) { return; }
    e.preventDefault();
    var voet = knop.closest('.gform_page_footer');
    var next = voet ? voet.querySelector('.gform_next_button') : null;
    if (next) { next.click(); }
  });

  // Bij het laden en na elke stap opnieuw de staat toepassen.
  /* ---------- extra's die maar bij bepaalde soktypes horen ----------
   * Welke dat zijn staat in het CMS en komt als data-alleen-bij op de kaart
   * binnen (zie inc/offerte-formulier.php). Gravity Forms kan dit zelf niet:
   * zijn voorwaardelijke logica werkt per veld, niet per losse keuze.
   * Een kaart die niet mag, wordt ook UITGEVINKT — anders zou een keuze
   * blijven staan die de bezoeker niet meer ziet. */
  function pasExtrasVoorwaarden() {
    var kaarten = document.querySelectorAll('.of-extras [data-alleen-bij]');
    if (!kaarten.length) { return; }
    var gekozen = [];
    vakjes('of-soktypes').forEach(function (v) {
      if (v.checked) { gekozen.push((v.value || '').trim()); }
    });
    var iets = false;
    Array.prototype.forEach.call(kaarten, function (kaart) {
      var toegestaan = (kaart.getAttribute('data-alleen-bij') || '').split('|');
      var mag = gekozen.some(function (g) { return toegestaan.indexOf(g) !== -1; });
      kaart.classList.toggle('is-verborgen', !mag);
      if (!mag) {
        var vakje = kaart.querySelector('input[type="checkbox"]');
        if (vakje && vakje.checked) {
          vakje.checked = false;
          markeerKeuze(vakje);
          /* Verdwijnt een optie die een andere nodig had, dan kan die andere
             niet blijven staan. */
          pasVereistToe(vakje);
          iets = true;
        }
      }
    });
    if (!iets) { return; }
    /* Valt de laatste extra weg, dan hoort "Geen extra's" weer aan —
       anders staat stap 2 zonder enige keuze. pasExtrasToe() leidt dat af
       uit het vakje dat we MEEGEVEN, niet uit de huidige stand: met null
       doet hij niets. Is er nog een andere optie aangevinkt, dan geven we
       die mee (die blijft dan staan); anders "Geen extra's" zelf. */
    var alle = vakjes('of-extras');
    var geen = geenExtrasVakje(alle);
    var nogAan = alle.filter(function (v) { return v !== geen && v.checked; })[0];
    pasExtrasToe(nogAan || geen);
  }

  /* ---------- de hint "Max. 2 selecteerbaar" ----------
   * Die regel staat standaard NIET in beeld. Hij vertelt de bezoeker
   * vooral dat hij er twee MAG kiezen, en dat doen er dan ook meer; hij
   * hoort pas op het moment dat een derde kaart geweigerd wordt, als
   * antwoord op wat er net gebeurde.
   *
   * ALLEEN WAAR ER ECHT IETS TE WEIGEREN VALT, dus bij een maximum van
   * twee of meer. Staat het veld op één soort (het offerteformulier),
   * dan gedraagt de rij zich als een radiogroep: een nieuwe kaart
   * vervangt de vorige, er wordt nooit iets geweigerd, en een verborgen
   * hint zou daar dus nooit meer tevoorschijn komen.
   *
   * DE REGEL BLIJFT LEESBAAR VOOR EEN SCHERMLEZER: de vakjes verwijzen
   * er met aria-describedby naar, dus display:none zou de enige uitleg
   * van de limiet weghalen voor wie het scherm niet ziet. De CSS zet hem
   * daarom buiten beeld in plaats van weg.
   *
   * ZONDER JS blijft de hint gewoon staan — dat is de oude weergave en
   * dus een veilige terugval. */
  function maxHintVerbergen() {
    var lijst = vakjes('of-soktypes');
    if (!lijst.length) { return; }
    var veld = lijst[0].closest('.of-soktypes');
    if (veld && maxSoktypes(lijst[0]) > 1) { veld.classList.add('max-hint-verborgen'); }
  }

  /* Een GEWEIGERDE klik: de kaart is uitgeschakeld omdat het maximum al
     bereikt is. Het vakje zelf vuurt dan niets (een uitgeschakeld veld
     krijgt geen muisgebeurtenissen), maar het LABEL wel — daar luisteren
     we dus op. Een klik op een kaart die nog wél mag doet niets: na twee
     keuzes hoort er nog geen hint te staan.
     De hint blijft daarna staan; hem weer weghalen zou hem laten
     knipperen zodra de bezoeker iets uitvinkt. */
  function maxHintTonen(e) {
    var kaart = (e.target && e.target.closest) ? e.target.closest('.of-soktypes .gchoice') : null;
    if (!kaart) { return; }
    var vakje = kaart.querySelector('input[type="checkbox"]');
    if (!vakje || !vakje.disabled) { return; }
    var veld = kaart.closest('.of-soktypes');
    if (veld) { veld.classList.remove('max-hint-verborgen'); }
  }

  document.addEventListener('click', maxHintTonen, true);

  function init() { markeerAlles(); maxHintVerbergen(); pasSoktypesToe(); initSoortkeuze(); pasExtrasVoorwaarden(); pasExtrasToe(null); initAdres(); pasProefknopToe(); }

  document.addEventListener('DOMContentLoaded', function () {
    init();
    herstel();
    bewaakBestanden();
    bewaakAfwijzingen();
  });

  if (window.jQuery) {
    // Na elke stapwissel: opmaak opnieuw toepassen, de nieuwe stap bewaren en
    // — als we nog aan het terugkeren zijn — doorlopen naar de bewaarde stap.
    jQuery(document).on('gform_post_render', function () {
      wachtOpStap = false; // de vorige stapwissel is afgerond
      init();
      if (doelStap) { loopNaarStap(); } else { bewaar(); }
    });

    // Verstuurd: de bewaarde gegevens hoeven niet te blijven staan.
    jQuery(document).on('gform_confirmation_loaded', wis);
  }
})();

/* =============================================================
   De stapparameter van Gravity Forms uit de adresbalk houden.

   Sinds Gravity Forms 3.2.0 schrijft het formulier de huidige stap in de
   URL: gf_page_{formulier-id}={stap}, met history.replaceState/pushState
   (assets/js/dist/scripts-theme.min.js). Een stap wordt daarmee deelbaar,
   maar de klant wil de schone /nl/offerte/ terug - en langs die weg belandde
   de parameter ook in de vastgelegde URL van de aanvraag.

   We gebruiken de eigen API van Gravity Forms, window.gform.pagination
   .removePageQueryArg(), en geen eigen ingreep in history: die API bestaat
   precies hiervoor en blijft werken als GF zijn interne opbouw wijzigt.
   Bestaat hij niet (andere versie), dan halen we de parameter zelf weg -
   chirurgisch, zodat _gl, gclid en gbraid byte voor byte blijven staan.

   OPRUIMEN GEBEURT EEN TIK LATER (setTimeout 0). Gravity Forms schrijft de
   URL synchroon in zijn eigen afhandeling van dezelfde events; door een tik
   te wachten maakt het niet uit of onze luisteraar voor of na die van GF is
   geregistreerd.
   ============================================================= */

(function () {
    'use strict';

    function formulierIds() {
        var ids = [];
        Array.prototype.forEach.call(
            document.querySelectorAll('form[data-formid]'),
            function (formulier) {
                var id = parseInt(formulier.getAttribute('data-formid'), 10);
                if (id > 0 && ids.indexOf(id) === -1) {
                    ids.push(id);
                }
            }
        );
        return ids;
    }

    /* Terugval zonder de GF-API: alleen deze ene parameter eruit, de rest
       onaangeroerd - dezelfde aanpak als sokkies_url_zonder_gf_stap in PHP. */
    function zelfWeghalen(id) {
        var naam = 'gf_page_' + id;
        if (window.location.search.indexOf(naam + '=') === -1) {
            return;
        }

        var schoon = window.location.search
            .replace(new RegExp('([?&])' + naam + '=[^&#]*'), '$1')
            .replace(/\?&+/, '?')
            .replace(/&&+/g, '&')
            .replace(/[?&]+$/, '');

        window.history.replaceState(
            window.history.state,
            '',
            window.location.pathname + schoon + window.location.hash
        );
    }

    function opruimen() {
        var paginering = window.gform && window.gform.pagination;

        formulierIds().forEach(function (id) {
            if (paginering && typeof paginering.removePageQueryArg === 'function') {
                paginering.removePageQueryArg(id);
            } else {
                zelfWeghalen(id);
            }
        });
    }

    function straks() {
        window.setTimeout(opruimen, 0);
    }

    [
        'gform/post_render',
        'gform/ajax/post_page_change',
        'gform/frontend_pages/evaluated'
    ].forEach(function (naam) {
        document.addEventListener(naam, straks);
    });

    /* Bij terug en vooruit zet Gravity Forms de parameter opnieuw. */
    window.addEventListener('popstate', straks);

    straks();
})();

/* =============================================================
   I-TJE MET UITLEG OP EEN KEUZEKAART (2026-11-18)
   -------------------------------------------------------------
   Hover en toetsenbordfocus regelt de CSS al; dit is er voor
   AANRAAKSCHERMEN, waar hover niet bestaat. Een tik op het i-tje
   zet .is-open, een tik ergens anders of Escape haalt hem weg.

   EEN LUISTERAAR OP DOCUMENT, geen init per formulier: Gravity
   Forms bouwt het formulier bij elke stap opnieuw op, en een
   gedelegeerde luisteraar overleeft dat zonder dat er na elke
   stapwissel opnieuw gekoppeld hoeft te worden.

   preventDefault() is nodig omdat de kaart een <label> is. De
   HTML-standaard zegt dat een klik op interactieve inhoud binnen
   een label het bijbehorende vakje NIET aanvinkt, maar daar blind
   op vertrouwen zou betekenen dat een afwijkende browser de optie
   aanzet terwijl de bezoeker alleen uitleg wilde lezen.
   ============================================================= */

(function () {
    'use strict';

    var OPEN = 'is-open';

    function sluitAlles(behalve) {
        Array.prototype.forEach.call(
            document.querySelectorAll('.extra-info.' + OPEN),
            function (knop) {
                if (knop !== behalve) {
                    knop.classList.remove(OPEN);
                }
            }
        );
    }

    document.addEventListener('click', function (e) {
        var knop = e.target && e.target.closest ? e.target.closest('.extra-info') : null;

        if (!knop) {
            sluitAlles(null);
            return;
        }

        e.preventDefault();
        e.stopPropagation();

        var stondOpen = knop.classList.contains(OPEN);
        sluitAlles(knop);
        knop.classList.toggle(OPEN, !stondOpen);
    });

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' || e.key === 'Esc') {
            sluitAlles(null);
        }
    });
})();