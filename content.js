/*! Copyright © 2026 Zone Group. All rights reserved.
    No copying, modification or reuse without written permission. See LICENSE. */
/* =====================================================================
   ZONE IT & TELECOM — SKEDARI I PËRMBAJTJES
   =====================================================================
   Ky është skedari juaj. Gjithçka që shkruhet në faqe qëndron këtu:
   numri i telefonit, shërbimet, objektet, hapat e punës dhe format.

   Nuk keni nevojë të prekni index.html, style.css, script.js ose
   signal.js. Ndryshoni tekstet më poshtë, ngarkoni skedarin, dhe faqja
   përditësohet.
   ===================================================================== */

window.ZONE_IT = {

  /* -------------------------------------------------------------------
     1. KONTAKTI
     DISPLAY_PHONE  — numri ashtu si e sheh vizitori
     CALL_PHONE     — numri që thirret vërtet: kodi i shtetit + shifra,
                      pa hapësira dhe pa shenja
     WHATSAPP       — po ai numër, vetëm shifra (pa +)
     ------------------------------------------------------------------- */
  DISPLAY_PHONE: "+383 49 588 211",
  CALL_PHONE:    "+38349588211",
  WHATSAPP:      "38349588211",
  EMAIL:         "info@zonegroup-ks.com",
  ADDRESS:       "Prishtinë & Mitrovicë, Kosovë",
  HOURS:         "E hënë – e shtunë, 09:00 – 18:00",
  LEGAL:         "© 2026 Zone Group IT & Telecom. Të gjitha të drejtat e rezervuara.",

  /* Tri faktet nën hero. Mbajini të shkurtra — janë të vërteta që
     vizitori i lexon për një sekondë. */
  FACTS: {
    zone:     "Gjithë Kosova",
    scope:    "Biznese dhe ndërtesa",
    response: "Brenda 24 orëve"
  },

  /* -------------------------------------------------------------------
     2. TEKSTET E NDËRFAQES
     Fjalët që përsëriten nëpër faqe. Ndryshoni vetëm nëse doni formulim
     tjetër në tërë faqen njëherësh.
     ------------------------------------------------------------------- */
  TEXT: {
    filterAll:      "Të gjitha",
    cardOpen:       "Detajet",
    cardCall:       "Telefono",
    cardAria:       "Shiko detajet për",
    detailIncludes: "Çfarë përfshin",
    detailFor:      "Ku përdoret",
    detailCall:     "Telefono",
    detailQuote:    "Kërko ofertë për këtë shërbim",
    detailNote:     "Përmendni shërbimin me emër kur telefononi —",
    empty:          "Asnjë shërbim në këtë kategori. Telefononi",
    emptyEnd:       "dhe pyesni për kërkesën tuaj konkrete.",
    stepLabel:      "Hapi",
    pathLabel:      "Pika"
  },

  /* -------------------------------------------------------------------
     3. KATEGORITË E SHËRBIMEVE
     'id' përdoret nga kartelat më poshtë. Nëse shtoni kategori të re,
     shtoni të njëjtin 'id' te shërbimet përkatëse.
     ------------------------------------------------------------------- */
  GROUPS: [
    { id: "lidhje",       label: "Rrjeta dhe lidhje" },
    { id: "infra",        label: "Infrastrukturë fizike" },
    { id: "mirembajtje",  label: "Testim dhe mirëmbajtje" }
  ],

  /* -------------------------------------------------------------------
     4. SHËRBIMET
     icon: network | wifi | fiber | cabling | server | rack | telecom |
           devices | test | support
     ------------------------------------------------------------------- */
  SERVICES: [
    {
      id: "rrjete",
      icon: "network",
      group: "lidhje",
      title: "Rrjete kompjuterike",
      tagline: "Rrjete të projektuara për performancë dhe stabilitet.",
      summary: "LAN, VLAN, routing dhe switching të dimensionuara sipas objektit — jo sipas asaj që gjendet në raft.",
      details: "Para se të tërhiqet një kabllo, matim se çfarë duhet të mbajë rrjeti: madhësinë e objektit, numrin e përdoruesve dhe pajisjeve, kërkesat për bandwidth, ndarjen e trafikut dhe hapësirën për zgjerim. Pastaj projektohet struktura — sa switch-a, ku vendosen, si segmentohet trafiku dhe si menaxhohet. Rezultati është një rrjet që nuk ngadalësohet kur shtohen njerëz dhe që mund të zgjerohet pa u rindërtuar nga fillimi.",
      includes: [
        "Projektim i LAN-it sipas objektit",
        "Segmentim me VLAN dhe ndarje e trafikut",
        "Routing dhe switching",
        "Konfigurim i pajisjeve të menaxhueshme",
        "Optimizim i performancës",
        "Dokumentim i konfigurimit"
      ],
      good_for: ["Zyra", "Biznese", "Institucione", "Ndërtesa afariste"]
    },
    {
      id: "wifi",
      icon: "wifi",
      group: "lidhje",
      title: "Wi-Fi profesional",
      tagline: "Wi-Fi i qëndrueshëm, kudo ku ju nevojitet.",
      summary: "Mbulim i planifikuar me Access Point-a të menaxhuar — jo një router i vendosur në mes të katit.",
      details: "Wi-Fi-i profesional fillon me planifikim të mbulimit: ku janë muret e trasha, sa përdorues lidhen njëherësh, ku ka nevojë për sinjal të fortë dhe ku mjafton mbulim bazë. Access Point-at vendosen sipas atij plani, menaxhohen nga një pikë e vetme dhe konfigurohen me SSID të ndarë për stafin dhe mysafirët. Roaming-u ndërmjet AP-ve rregullohet që një thirrje ose një video mos të ndërpritet kur lëvizni nëpër objekt.",
      includes: [
        "Planifikim i mbulimit dhe pozicionimit të AP-ve",
        "Access Point-a profesionalë të menaxhuar",
        "Menaxhim i centralizuar",
        "Roaming ndërmjet AP-ve",
        "Guest Wi-Fi dhe SSID të shumëfishtë",
        "Integrim me VLAN",
        "Optimizim për hapësira me shumë përdorues"
      ],
      good_for: ["Hotele", "Restorante", "Zyra", "Shkolla", "Qendra tregtare", "Hapësira publike"]
    },
    {
      id: "fiber",
      icon: "fiber",
      group: "lidhje",
      title: "Fibra optike",
      tagline: "Shpejtësi dhe kapacitet për infrastrukturën moderne.",
      summary: "Backbone me fibër ndërmjet kateve dhe ndërtesave, me terminim, splicing dhe testim.",
      details: "Aty ku bakri nuk mjafton — distanca të mëdha, kapacitet i lartë, lidhje ndërmjet kateve ose ndërmjet objekteve — fibra është zgjidhja e vetme e qëndrueshme. Instalimi përfshin shtrirjen, terminimin, splicing-un, panelet optike dhe organizimin në rack. Çdo linjë testohet dhe etiketohet përpara dorëzimit, sepse një fibër e palidhur mirë duket në rregull derisa rrjeti të ngarkohet.",
      includes: [
        "Instalim i fibrës optike",
        "Terminim dhe splicing",
        "Patch panel optikë",
        "Lidhje ndërmjet kateve dhe ndërtesave",
        "Backbone për rrjetin kryesor",
        "Testim dhe matje e linjave"
      ],
      good_for: ["Ndërtesa me shumë kate", "Komplekse", "Objekte industriale", "Depo", "Kampuse"]
    },
    {
      id: "kabllim",
      icon: "cabling",
      group: "infra",
      title: "Kabllim strukturor",
      tagline: "Infrastruktura e mirë fillon nga kabllimi i duhur.",
      summary: "Cat6/Cat6A, patch panel, priza, organizim dhe etiketim — baza mbi të cilën qëndron gjithçka tjetër.",
      details: "Kabllimi strukturor është pjesa që fshihet nëpër mure dhe tavane, dhe pikërisht prandaj duhet bërë një herë si duhet. Shtrihet me rrugë të planifikuara, terminohet në patch panel, etiketohet në të dyja anët dhe testohet linjë për linjë. I njëjti sistem mbart internetin, telefoninë, Wi-Fi-in, kamerat, kontrollin e qasjes dhe pajisjet e tjera low-voltage — pa pasur nevojë për rrjeta të veçanta për secilën.",
      includes: [
        "Projektim i rrugëve dhe pikave",
        "Kabllim Cat6 / Cat6A",
        "Patch panel dhe terminim në rack",
        "Instalim i prizave të rrjetit",
        "Organizim dhe menaxhim i kabllove",
        "Etiketim në të dyja anët",
        "Testim dhe dokumentim i çdo linje"
      ],
      good_for: ["Ndërtime të reja", "Renovime", "Zyra", "Hotele", "Objekte industriale"]
    },
    {
      id: "server",
      icon: "server",
      group: "infra",
      title: "Serverë dhe infrastrukturë IT",
      tagline: "Baza që mban të dhënat dhe sistemet tuaja.",
      summary: "Serverë, storage, UPS dhe backup — të instaluar, të organizuar dhe të qasshëm për mirëmbajtje.",
      details: "Serverët zgjidhen sipas asaj që duhet të bëjnë, jo sipas specifikimeve më të larta në listë. Instalohen në rack me ushqim të ndarë, me UPS që mban sistemin gjatë ndërprerjeve dhe me hapësirë të mjaftueshme për ftohje dhe qasje. Infrastruktura e backup-it dhe ndarja e ushqimit planifikohen bashkë me pjesën tjetër, që një defekt i vogël të mos e ndalë tërë objektin.",
      includes: [
        "Serverë dhe storage",
        "Instalim dhe organizim në rack",
        "UPS dhe ndarje e ushqimit",
        "Infrastrukturë për backup",
        "Pajisje rrjeti për bërthamën e sistemit",
        "Dorëzim me dokumentacion"
      ],
      good_for: ["Biznese", "Institucione", "Kompani me të dhëna të brendshme"]
    },
    {
      id: "rack",
      icon: "rack",
      group: "infra",
      title: "Rack dhe dhoma teknike",
      tagline: "Infrastrukturë e organizuar. Mirëmbajtje më e lehtë.",
      summary: "Rack të rregulluar me patch panel, switch-a, panele optike dhe kabllim që kuptohet për një sekondë.",
      details: "Një rack i rregulluar mirë nuk është çështje estetike. Kur çdo kabllo është e etiketuar dhe çdo panel në vendin e vet, një ndërhyrje që përndryshe merr një orë, kryhet për pak minuta — dhe rreziku për të shkëputur gabimisht diçka tjetër bie ndjeshëm. Prandaj rack-un e planifikojmë që në fillim: ku vjen fibra, ku janë patch panelet, ku switch-at, ku UPS-i, si kalojnë kabllot dhe si hyn ajri.",
      includes: [
        "Rack cabinet dhe montim",
        "Patch panel dhe organizim vertikal e horizontal",
        "Switch-a, router-a dhe panele optike",
        "UPS dhe shpërndarje e ushqimit",
        "Etiketim i plotë",
        "Planifikim i ftohjes dhe qasjes për mirëmbajtje"
      ],
      good_for: ["Dhoma teknike", "Serverë-dhoma", "Ndërtesa afariste", "Hotele"]
    },
    {
      id: "telekom",
      icon: "telecom",
      group: "lidhje",
      title: "Telekomunikim",
      tagline: "Komunikim i brendshëm që funksionon si një sistem i vetëm.",
      summary: "Telefoni, VoIP dhe infrastrukturë komunikimi mbi të njëjtin kabllim strukturor.",
      details: "Telefonia sot rrjedh nëpër të njëjtin rrjet si gjithçka tjetër, prandaj planifikohet bashkë me të. Ndërtojmë infrastrukturën që duhet për telefoni dhe VoIP — kabllimin, portat, ndarjen e trafikut dhe pajisjet e rrjetit — dhe e konfigurojmë që zëri të ketë përparësi kur linja ngarkohet. Zgjidhja përcaktohet sipas objektit dhe operatorit me të cilin punoni.",
      includes: [
        "Infrastrukturë për telefoni dhe VoIP",
        "Kabllim strukturor për komunikim",
        "Ndarje e trafikut të zërit",
        "Lidhje me pajisjet e rrjetit",
        "Komunikim i brendshëm ndërmjet zyrave"
      ],
      good_for: ["Zyra", "Hotele", "Qendra tregtare", "Institucione"]
    },
    {
      id: "pajisje",
      icon: "devices",
      group: "infra",
      title: "Pajisje IT",
      tagline: "Pajisja e duhur për projektin, jo katalogu më i madh.",
      summary: "Furnizim dhe instalim i switch-ave, router-ave, AP-ve, serverëve, rack-ve dhe UPS-ve.",
      details: "Pajisjet i propozojmë pasi ta dimë çfarë duhet të mbajnë. Një switch me shumë porta nuk ndihmon nëse mungon ushqimi PoE për Access Point-at, dhe një UPS i nën-dimensionuar nuk mban asgjë gjatë ndërprerjes. Prandaj lista e pajisjeve del nga projekti — me arsyetimin pse është zgjedhur secila, sa mban dhe si zgjerohet më vonë.",
      includes: [
        "Switch-a dhe router-a",
        "Access Point-a",
        "Serverë dhe rack cabinet",
        "UPS dhe patch panel",
        "Aksesorë rrjeti dhe materiale instalimi",
        "Instalim dhe konfigurim i plotë"
      ],
      good_for: ["Projekte të reja", "Zgjerime", "Zëvendësim i pajisjeve të vjetruara"]
    },
    {
      id: "testim",
      icon: "test",
      group: "mirembajtje",
      title: "Testim dhe diagnostikim",
      tagline: "Problemi identifikohet para se të bëhet më i madh.",
      summary: "Matje të linjave, kontroll i performancës dhe vlerësim i infrastrukturës ekzistuese.",
      details: "Kur rrjeti ngadalësohet, bie herë pas here ose Wi-Fi-i nuk mbulon aty ku duhet, shkaku rrallë gjendet me hamendje. Testojmë linjat një nga një, matim performancën e Wi-Fi-it në pikat ku ankohen përdoruesit, kontrollojmë fibrën dhe pajisjet, dhe raportojmë çfarë gjetëm — bashkë me atë që duhet ndryshuar dhe sa kushton.",
      includes: [
        "Testim i linjave të kabllimit",
        "Matje e fibrës optike",
        "Kontroll i performancës së Wi-Fi-it",
        "Diagnostikim i problemeve të lidhjes",
        "Vlerësim i infrastrukturës ekzistuese",
        "Raport me gjetjet dhe rekomandimet"
      ],
      good_for: ["Infrastrukturë ekzistuese", "Objekte me probleme të përsëritura", "Para blerjes ose marrjes me qira"]
    },
    {
      id: "mirembajtje",
      icon: "support",
      group: "mirembajtje",
      title: "Mirëmbajtje dhe mbështetje",
      tagline: "Dikush që e njeh rrjetin tuaj, kur ju nevojitet.",
      summary: "Mirëmbajtje parandaluese, ndërhyrje në defekte, ndryshime konfigurimi dhe zgjerime.",
      details: "Pas dorëzimit, infrastruktura mbetet e dokumentuar te ne — çka do të thotë se kur telefononi, nuk fillojmë nga zeroja. Mbulojmë kontrollet e rregullta, ndërhyrjet kur diçka bie, zëvendësimin e pajisjeve, ndryshimet e konfigurimit kur ndryshon organizimi juaj, dhe zgjerimet kur shtohen zyra ose përdorues.",
      includes: [
        "Mirëmbajtje parandaluese",
        "Ndërhyrje në defekte të rrjetit",
        "Zëvendësim i pajisjeve",
        "Ndryshime në konfigurim",
        "Zgjerime të infrastrukturës",
        "Mbështetje teknike për stafin tuaj"
      ],
      good_for: ["Klientë me infrastrukturë të instaluar", "Biznese pa staf të brendshëm IT"]
    }
  ],

  /* -------------------------------------------------------------------
     5. RRUGA E SINJALIT
     Shtatë pikat nga interneti te përdoruesi.
     ------------------------------------------------------------------- */
  PATH: [
    { title: "Internet / ISP",        note: "Lidhja që vjen nga operatori juaj — pika ku fillon gjithçka." },
    { title: "Fibër optike",          note: "Bart kapacitetin brenda objektit, ndërmjet kateve dhe ndërtesave." },
    { title: "Router / Firewall",     note: "Ndan rrjetin nga interneti dhe kontrollon çfarë hyn e çfarë del." },
    { title: "Core Switch",           note: "Bërthama e rrjetit. Prej këtu shpërndahet trafiku në tërë objektin." },
    { title: "Serverë dhe rack",      note: "Të dhënat, sistemet dhe pajisjet qendrore, të organizuara në një vend." },
    { title: "Access Points dhe LAN", note: "Wi-Fi dhe prizat e rrjetit që mbulojnë hapësirën e punës." },
    { title: "Përdorues dhe pajisje", note: "Kompjuterë, telefona, printerë, kamera — gjithçka që lidhet në fund." }
  ],

  /* -------------------------------------------------------------------
     6. SEKSIONET E THELLUARA
     Katër blloqe me foto/ilustrim dhe listë të shkurtër.
     image: skedari brenda dosjes images/
     ------------------------------------------------------------------- */
  FOCUS: [
    {
      id: "wifi-focus",
      eyebrow: "Wi-Fi profesional",
      title: "Mbulimi planifikohet. Nuk hamendësohet.",
      body: "Një router i vetëm mbulon një banesë. Një objekt me disa kate, mure betoni dhe dhjetëra përdorues njëkohësisht kërkon plan mbulimi, Access Point-a të menaxhuar dhe kapacitet të llogaritur. Ndryshimi ndihet aty ku njerëzit lëvizin: në koridor, në sallë, në katin e dytë — pa u shkëputur.",
      image: "images/wifi-coverage.svg",
      alt: "Plan i mbulimit me Wi-Fi: Access Point-a të shpërndarë nëpër një kat me zona mbulimi që mbivendosen.",
      points: [
        "Mbulim i llogaritur për çdo hapësirë",
        "Kapacitet për shumë përdorues njëkohësisht",
        "Roaming pa ndërprerje ndërmjet AP-ve",
        "Rrjet i ndarë për mysafirë",
        "Menaxhim nga një pikë e vetme"
      ]
    },
    {
      id: "fiber-focus",
      eyebrow: "Fibra optike",
      title: "Kapaciteti që nuk mbaron pas dy vjetësh.",
      body: "Fibra shtrihet një herë dhe mban rritjen që vjen pas saj. E përdorim si backbone ndërmjet kateve dhe ndërtesave, aty ku distanca ose kapaciteti e kalojnë bakrin. Terminimi, splicing-u dhe panelet optike bëhen në rack, dhe çdo linjë matet përpara se të dorëzohet.",
      image: "images/fiber-splice.svg",
      alt: "Sirtar për fibër optike me kasetat e splicing-ut dhe fijet e organizuara në patch panel.",
      points: [
        "Backbone ndërmjet kateve dhe ndërtesave",
        "Terminim dhe splicing profesional",
        "Patch panel optikë të organizuar",
        "Matje dhe raport për çdo linjë",
        "Hapësirë e rezervuar për zgjerim"
      ]
    },
    {
      id: "rack-focus",
      eyebrow: "Serverë dhe rack",
      title: "Dhoma teknike që kuptohet me një shikim.",
      body: "Këtu takohen fibra, switch-at, serverët dhe UPS-i. Nëse janë të rregulluar mirë, çdo ndërhyrje e ardhshme është e shpejtë dhe e sigurt; nëse jo, çdo ndryshim i vogël kthehet në rrezik. Prandaj rack-u planifikohet para se të vijë pajisja e parë.",
      image: "images/rack-room.svg",
      alt: "Rack i organizuar me patch panel, switch-a, panel optik dhe UPS, me kabllim të rregulluar.",
      points: [
        "Vend i planifikuar për çdo pajisje",
        "Patch panel dhe organizim i kabllove",
        "UPS dhe shpërndarje e ushqimit",
        "Etiketim i plotë në të dyja anët",
        "Qasje e lirë për mirëmbajtje dhe ftohje"
      ]
    },
    {
      id: "kabllim-focus",
      eyebrow: "Kabllim strukturor",
      title: "Pjesa që nuk shihet, mban gjithçka që shihet.",
      body: "Wi-Fi-i, telefonia, kamerat dhe serverët mbështeten të gjitha te i njëjti kabllim. Kur ai shtrihet me rrugë të planifikuara, terminohet si duhet, etiketohet dhe testohet, problemet e ardhshme bëhen të gjetshme — dhe zgjerimi bëhet çështje e një patch kablloje, jo e një projekti të ri.",
      image: "images/patch-panel.svg",
      alt: "Patch panel me porta të numëruara dhe kabllo të organizuara sipas ngjyrës.",
      points: [
        "Projektim i pikave dhe rrugëve",
        "Cat6 / Cat6A sipas kërkesave",
        "Terminim në patch panel",
        "Etiketim dhe dokumentim",
        "Testim linjë për linjë"
      ]
    }
  ],

  /* -------------------------------------------------------------------
     7. OBJEKTET
     ------------------------------------------------------------------- */
  SECTORS: [
    { title: "Zyra",                  note: "Rrjet i qëndrueshëm dhe Wi-Fi për punë të përditshme." },
    { title: "Biznese",               note: "Infrastrukturë që rritet bashkë me kompaninë." },
    { title: "Hotele",                note: "Mbulim në çdo dhomë dhe rrjet i ndarë për mysafirë." },
    { title: "Restorante",            note: "Wi-Fi për mysafirë dhe lidhje e sigurt për arkat." },
    { title: "Qendra tregtare",       note: "Mbulim në hapësira të mëdha me shumë përdorues." },
    { title: "Ndërtesa banimi",       note: "Kabllim dhe fibër për tërë ndërtesën." },
    { title: "Komplekse rezidenciale", note: "Lidhje ndërmjet objekteve dhe infrastrukturë e përbashkët." },
    { title: "Depo",                  note: "Mbulim në hapësira të gjera dhe kushte industriale." },
    { title: "Objekte industriale",   note: "Rrjet i qëndrueshëm në ambiente pune të rënda." },
    { title: "Institucione",          note: "Segmentim, siguri dhe dokumentim i plotë." },
    { title: "Shkolla",               note: "Wi-Fi për klasa me shumë pajisje njëkohësisht." },
    { title: "Objekte publike",       note: "Qasje publike e ndarë nga rrjeti i brendshëm." },
    { title: "Ndërtime të reja",      note: "Kabllim i planifikuar para se të mbyllen muret." },
    { title: "Modernizim",            note: "Zëvendësim i infrastrukturës së vjetruar, hap pas hapi." }
  ],

  /* -------------------------------------------------------------------
     8. PSE NE
     ------------------------------------------------------------------- */
  REASONS: [
    { title: "Projektim para instalimit", note: "Çdo objekt matet dhe planifikohet përpara se të blihet pajisja e parë." },
    { title: "Instalime të organizuara",  note: "Rack-u, kabllot dhe etiketimi lihen në gjendje që kuptohet nga kushdo." },
    { title: "Infrastrukturë e zgjerueshme", note: "Lihet hapësirë për porta, pajisje dhe kate shtesë që vijnë më vonë." },
    { title: "Pajisje profesionale",      note: "Pajisje të menaxhueshme, të përshtatura për ngarkesën reale të objektit." },
    { title: "Performancë e qëndrueshme", note: "Rrjeti mbahet i shpejtë edhe kur numri i përdoruesve rritet." },
    { title: "Testim i dokumentuar",      note: "Çdo linjë testohet dhe rezultati dorëzohet me shkrim." },
    { title: "Zgjidhje sipas objektit",   note: "Një depo, një hotel dhe një zyrë marrin tri zgjidhje të ndryshme." },
    { title: "Mbështetje pas dorëzimit",  note: "Mbetemi kontakti juaj për defekte, ndryshime dhe zgjerime." }
  ],

  /* -------------------------------------------------------------------
     9. PROCESI
     ------------------------------------------------------------------- */
  STEPS: [
    { title: "Na kontaktoni",                    note: "Telefononi ose plotësoni formularin me atë që dini për objektin." },
    { title: "Analizojmë objektin dhe kërkesat", note: "Vizitojmë objektin, masim hapësirat dhe kuptojmë si punoni." },
    { title: "Projektojmë infrastrukturën",      note: "Përcaktojmë topologjinë, pikat, rrugët dhe kapacitetin e nevojshëm." },
    { title: "Përcaktojmë pajisjet dhe materialet", note: "Merrni listën e plotë me arsyetim pse është zgjedhur secila pajisje." },
    { title: "Realizojmë instalimin",            note: "Kabllim, rack, fibër dhe pajisje — me ndërprerje minimale të punës suaj." },
    { title: "Konfigurojmë dhe testojmë",        note: "Rrjeti ngrihet, konfigurohet dhe çdo linjë matet para dorëzimit." },
    { title: "Dorëzojmë dhe dokumentojmë",       note: "Merrni skemën, etiketimin dhe dokumentacionin e konfigurimit." },
    { title: "Ofrojmë mbështetje dhe mirëmbajtje", note: "Mbetemi në dispozicion për defekte, ndryshime dhe zgjerime." }
  ],

  /* -------------------------------------------------------------------
     10. FORMULARI
     ------------------------------------------------------------------- */
  FORM: {
    objects: [
      "Zyrë",
      "Biznes",
      "Hotel",
      "Restorant",
      "Qendër tregtare",
      "Ndërtesë banimi",
      "Kompleks rezidencial",
      "Depo",
      "Objekt industrial",
      "Institucion",
      "Shkollë",
      "Objekt publik",
      "Ndërtim i ri",
      "Tjetër"
    ],
    picks: [
      "Rrjet kompjuterik",
      "Wi-Fi",
      "Fibër optike",
      "Kabllim strukturor",
      "Serverë",
      "Rack",
      "Telekomunikim",
      "Pajisje IT",
      "Mirëmbajtje",
      "Konsultim teknik"
    ],
    errors: {
      name:    "Shkruani emrin tuaj që të dimë me kë flasim.",
      phone:   "Shkruani një numër telefoni ku mund t'ju kontaktojmë.",
      email:   "Ky email nuk duket i plotë. Kontrolloni shkrimin ose lëreni bosh.",
      picks:   "Zgjidhni së paku një shërbim që t'ju përgatisim ofertën e duhur.",
      noMail:  "Shkruani email-in tuaj ose përdorni butonin Kërko ofertë për ta dërguar përmes WhatsApp-it."
    },
    sent:     "Kërkesa u përgatit dhe WhatsApp-i u hap. Dërgoni mesazhin dhe ju kthehemi brenda 24 orëve.",
    sentMail: "Kërkesa u përgatit në programin tuaj të email-it. Dërgojeni dhe ju kthehemi brenda 24 orëve.",
    subject:  "Kërkesë për ofertë — Zone IT & Telecom"
  }
};
