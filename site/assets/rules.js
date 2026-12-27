// Rule packs for the thesis submission-package checker.
// Issue: every Hungarian university/faculty publishes different upload rules
// (filename, size, declaration placement, portal), and students only learn
// them from scattered PDFs. Many faculties do not use Neptun at all.
// Use case: a final-year student picks their faculty pack and checks the exact
// package they are about to upload, in the browser, before the deadline.
// Every enforced rule was read on an official university page on 2026-12-27
// (source URL per pack). Anything not verified stays null and is shown as
// "check your faculty" — unknown is never treated as pass/zero.
window.RULE_PACKS = [
  {
    "id": "pte-ttk",
    "name": {
      "hu": "PTE Természettudományi Kar (TTK)",
      "en": "University of Pécs, Faculty of Sciences (TTK)"
    },
    "source": "https://www.ttk.pte.hu/doc/2-2021-du-hu-20210513-mod20230922_(2101).pdf",
    "checked": "2026-12-27",
    "maxSizeMB": 25,
    "filenamePattern": null,
    "filenameExample": null,
    "filenameTemplate": null,
    "abstractMaxChars": null,
    "requiresAiDeclaration": null,
    "requiresOriginalityDeclaration": true,
    "requiresSearchable": null,
    "notes": {
      "hu": "Feltöltés a Tanulmányi Rendszer webes felületén, PDF, max 25 MB (dékáni utasítás 2/2021). Az eredetiségnyilatkozat a dolgozat része; MI-t szerzőként feltüntetni tilos, külön MI-nyilatkozat-űrlapot nem találtunk. Fájlnév-szabály nem szerepelt az utasításban — kérdezd a Tanulmányi Osztályt.",
      "en": "Upload via the Study System (TR) web interface, PDF, max 25 MB (Dean’s instruction 2/2021). Originality declaration is part of the thesis; presenting AI as author is prohibited, no separate AI declaration form found. No filename rule in the instruction — ask the faculty study office."
    }
  },
  {
    "id": "pte-ktk",
    "name": {
      "hu": "PTE Közgazdaságtudományi Kar (KTK)",
      "en": "University of Pécs, Faculty of Business and Economics (KTK)"
    },
    "source": "https://ktk.pte.hu/sites/ktk.pte.hu/files/uploads/to/szakdolgozat/szakdolgozat-feltoltesi-utmutato-hu.pdf",
    "checked": "2026-12-27",
    "maxSizeMB": 50,
    "filenamePattern": "^[A-Z0-9]{6}_SZD\\.(PDF|pdf)$",
    "filenameExample": "ABC123_SZD.PDF",
    "filenameTemplate": "{neptun}_SZD.{ext}",
    "abstractMaxChars": null,
    "requiresAiDeclaration": true,
    "requiresOriginalityDeclaration": true,
    "requiresSearchable": null,
    "notes": {
      "hu": "Csak elektronikusan, Neptunba: szakdolgozat és melléklete PDF-ben, max. 50 MB, fájlnév NEPTUNKÓD_SZD.PDF csupa nagybetűvel. Feltöltéskor nyilatkozol saját munkáról és titkosításról; MI-használat esetén a dokumentációt mellékletként töltöd fel.",
      "en": "Electronic only via Neptun: thesis and annex as PDF, max 50 MB, filename NEPTUNKOD_SZD.PDF in all caps. At upload you declare own work and confidentiality; if you used AI, upload its documentation as an annex."
    }
  },
  {
    "id": "pte-btk",
    "name": {
      "hu": "PTE Bölcsészet- és Társadalomtudományi Kar (BTK)",
      "en": "University of Pécs, Faculty of Humanities and Social Sciences (BTK)"
    },
    "source": "https://btk.pte.hu/hu/hallgatoinknak/tanulmanyi-informaciok/szakdolgozat-zarovizsga",
    "checked": "2026-12-27",
    "maxSizeMB": null,
    "filenamePattern": null,
    "filenameExample": null,
    "filenameTemplate": null,
    "abstractMaxChars": null,
    "requiresAiDeclaration": true,
    "requiresOriginalityDeclaration": true,
    "requiresSearchable": null,
    "notes": {
      "hu": "Neptunba egyetlen PDF fájlt töltesz fel, amely a szakdolgozatot és a nyilatkozatokat (eredetiség, MI-nyilatkozat) is tartalmazza. Fájlméret- és fájlnév-szabály kari szinten nem szerepelt a 2026/27 őszi tájékoztatóban.",
      "en": "Upload one single PDF to Neptun containing the thesis and the declarations (originality, AI declaration). No faculty-level file-size or filename rule was stated in the 2026/27 autumn notice."
    }
  },
  {
    "id": "pte-mik",
    "name": {
      "hu": "PTE Műszaki és Informatikai Kar (MIK)",
      "en": "University of Pécs, Faculty of Engineering and IT (MIK)"
    },
    "source": "https://info.mik.pte.hu/hu/szakdolgozat",
    "checked": "2026-12-27",
    "maxSizeMB": null,
    "filenamePattern": null,
    "filenameExample": null,
    "filenameTemplate": null,
    "abstractMaxChars": null,
    "requiresAiDeclaration": null,
    "requiresOriginalityDeclaration": true,
    "requiresSearchable": null,
    "notes": {
      "hu": "Elektronikus beadás eredetiségnyilatkozattal (mérnökinformatikus BSc tájékoztató). Kari szintű méret-, fájlnév- és MI-nyilatkozat-szabályt nem találtunk hivatalos oldalon — ellenőrizd a szakod tájékoztatójában.",
      "en": "Electronic submission with originality declaration (computer science engineering BSc guide). No faculty-level size, filename or AI-declaration rule found on official pages — check your programme guide."
    }
  },
  {
    "id": "elte-btk",
    "name": {
      "hu": "ELTE BTK (Bölcsészettudományi Kar) — Neptun",
      "en": "ELTE BTK (Faculty of Humanities) — Neptun"
    },
    "source": "http://btk.elte.hu/hallgatoi_tajekoztato_a_szakdolgozat_feltoltesenek_meneterol",
    "checked": "2026-12-27",
    "maxSizeMB": 200,
    "filenamePattern": "^.+_[A-Za-z0-9]{6}_szd_\\d{4}_\\d{2}_[12]\\.(pdf|zip)$",
    "filenameExample": "Fekete_Tibor_XCVRQ2_szd_2025_26_2.pdf",
    "filenameTemplate": "{name}_{neptun}_szd_{year}_{sem}.{ext}",
    "abstractMaxChars": 500,
    "requiresAiDeclaration": true,
    "requiresOriginalityDeclaration": null,
    "requiresSearchable": null,
    "notes": {
      "hu": "ELTE BTK: 1 fájl (ZIP vagy PDF), max 200 MB, Neptun. Az AI-nyilatkozat a dolgozatban, a belső borító után, a tartalomjegyzék előtt kötelező — nélküle a szakdolgozat elutasításra kerül. Neptun kivonat max 500 karakter, 2–3 kulcsszó ajánlott. A fájlnévben a félév kódját a saját félévedre írd át.",
      "en": "ELTE BTK: 1 file (ZIP or PDF), max 200 MB, Neptun. The AI declaration goes inside the thesis, after the inner cover, before the table of contents — without it the thesis is rejected. Neptun abstract max 500 characters, 2–3 keywords recommended. Put your own semester code in the filename."
    }
  },
  {
    "id": "elte-ik",
    "name": {
      "hu": "ELTE IK (Informatikai Kar) — Neptun",
      "en": "ELTE IK (Faculty of Informatics) — Neptun"
    },
    "source": "https://inf.elte.hu/dstore/document/227252/The%20Thesis.pdf",
    "checked": "2026-12-27",
    "maxSizeMB": 200,
    "filenamePattern": "^.+_[A-Za-z0-9]{6}_THESIS\\.(pdf|zip)$",
    "filenameExample": "KISS_ANNA_ABC123_THESIS.pdf",
    "filenameTemplate": "{name}_{neptun}_THESIS.{ext}",
    "abstractMaxChars": 500,
    "requiresAiDeclaration": true,
    "requiresOriginalityDeclaration": null,
    "requiresSearchable": null,
    "notes": {
      "hu": "ELTE IK: 1 fájl (PDF vagy ZIP), max 200 MB, Neptun. Az aláírt „Declaration on the Use of AI Tools” külön fájlként a ZIP-be kerül — hiánya esetén nincs értékelés. Neptun kivonat max 500 karakter. Határidő: dec. 1. / máj. 1. Jelszó csak engedélyezett titkos dolgozatnál.",
      "en": "ELTE IK: 1 file (PDF or ZIP), max 200 MB, Neptun. The signed “Declaration on the Use of AI Tools” goes into the ZIP as a separate file — missing it means no evaluation. Neptun abstract max 500 characters. Deadlines: 1 Dec / 1 May. Password only for approved confidential theses."
    }
  },
  {
    "id": "bme-vik",
    "name": {
      "hu": "BME VIK — Diplomaterv Portál (nem Neptun)",
      "en": "BME VIK — Diplomaterv Portal (not Neptun)"
    },
    "source": "https://vik.bme.hu/hallgatoknak/altalanos/mi-hasznalat-ajanlasok",
    "checked": "2026-12-27",
    "maxSizeMB": 15,
    "filenamePattern": null,
    "filenameExample": null,
    "filenameTemplate": null,
    "abstractMaxChars": null,
    "requiresAiDeclaration": true,
    "requiresOriginalityDeclaration": true,
    "requiresSearchable": null,
    "notes": {
      "hu": "BME VIK: beadás a Diplomaterv Portálon, nem Neptunban. A dolgozat és a melléklet is max 15 MB. Az AI-nyilatkozat mindig kötelező (függelék), a témavezető nem menthet fel alóla; az önálló munkáról szóló nyilatkozat nélkül a dolgozat nem bírálható. HU+EN összefoglaló és kulcsszavak. Fájlnév-mintát nem találtunk hivatalos oldalon — ellenőrizd a tanszékeden.",
      "en": "BME VIK: submission is on the Diplomaterv Portal, not Neptun. Thesis and attachment are each max 15 MB. The AI declaration is always required (appendix) and the supervisor cannot exempt you; without the own-work declaration the thesis cannot be reviewed. HU+EN summaries and keywords. No official filename pattern found — check with your department."
    }
  },
  {
    "id": "bme-emk",
    "name": {
      "hu": "BME ÉMK (Építőmérnöki Kar) — edu.epito.bme.hu",
      "en": "BME ÉMK (Civil Engineering) — edu.epito.bme.hu"
    },
    "source": "https://edu.epito.bme.hu/local/coursepublicity/mod/resource/view.php?id=106959",
    "checked": "2026-12-27",
    "maxSizeMB": 50,
    "filenamePattern": "^.+_[A-Za-z0-9]{6}_.+_(szakdolgozat|diplomamunka)\\.(pdf|zip)$",
    "filenameExample": "Minta_Hallgato_NEPTUN_2026_27_2_szakdolgozat.pdf",
    "filenameTemplate": "{name}_{neptun}_{year}_{sem}_szakdolgozat.{ext}",
    "abstractMaxChars": null,
    "requiresAiDeclaration": true,
    "requiresOriginalityDeclaration": true,
    "requiresSearchable": true,
    "notes": {
      "hu": "BME ÉMK: beadás az edu.epito.bme.hu oldalon, max 2 PDF, max 50 MB, kereshető (szerkeszthető) PDF kötelező. Oldalszám: BSc min. 50, MSc min. 70, max 110 (mellékletek nélkül). Összevont eredetiségi + AI hallgatói nyilatkozat. A ZIP kontra 2 PDF kérdése tanszékfüggő — ellenőrizd a tanszékeden.",
      "en": "BME ÉMK: submission on edu.epito.bme.hu, max 2 PDFs, max 50 MB, searchable (editable) PDF required. Pages: BSc min 50, MSc min 70, max 110 (excl. appendices). Combined originality + AI student declaration. ZIP vs 2 PDFs is department-dependent — check with your department."
    }
  },
  {
    "id": "corvinus-ir",
    "name": {
      "hu": "Corvinus — Neptun (IR BA 2026/27 szabályokkal)",
      "en": "Corvinus — Neptun (IR BA 2026/27 rules)"
    },
    "source": "https://www.uni-corvinus.hu/downloads/dh8b.10doxfd/ir-ba-thesis-guidelines-2026-2027.pdf",
    "checked": "2026-12-27",
    "maxSizeMB": null,
    "filenamePattern": "^.+_[A-Za-z0-9]{6}_THESIS__?.+_\\d{4}\\.(pdf|zip)$",
    "filenameExample": "SAMPLEMARCELL_KLMN34_THESIS__IEB_2024.pdf",
    "filenameTemplate": "{name}_{neptun}_THESIS__{programme}_{year}.{ext}",
    "abstractMaxChars": null,
    "requiresAiDeclaration": true,
    "requiresOriginalityDeclaration": true,
    "requiresSearchable": null,
    "notes": {
      "hu": "Corvinus: Neptun, a szakdolgozat PDF-ben. Fájlnév: NÉV_NEPTUNKÓD_THESIS__SZAKKÓD_ÉV (a hivatalos példában dupla aláhúzás szerepel). AI- és önálló-munka nyilatkozat a Neptunban feltöltéskor, AI-nyilatkozat a dolgozatban a szak útmutatója szerint. IR BA: feltöltés 2027. máj. 3. 10:01 – máj. 14. 11:59, főszöveg 60 000–80 000 karakter. Méretkorlátot nem találtunk hivatalos oldalon — ellenőrizd a szakodnál.",
      "en": "Corvinus: Neptun, thesis in PDF. Filename: NAME_NEPTUNCODE_THESIS__PROGRAMMECODE_YEAR (the official example has a double underscore). AI-use and own-work declarations in Neptun at upload, AI statement in the thesis per your programme guide. IR BA: upload 3 May 2027 10:01 – 14 May 2027 11:59, main body 60,000–80,000 characters. No official size limit found — check with your programme."
    }
  },
  {
    "id": "bge-moodle-central",
    "name": {
      "hu": "BGE — központi Moodle-feltöltés (2024-ben vagy korábban beiratkozottak)",
      "en": "BGE — central Moodle upload (enrolled 2024 or earlier)"
    },
    "source": "https://webapi.uni-bge.hu/api/v1/files/display/documents/hallgatoi-dokumentumok/alapszakos-hallgatok-tanulmanyi-dokumentumai/menedzsment-kar/magyar-nyelvu-kepzeshez-kapcsolodo-dokumentumok/szakdolgozati-temajelentkezes-es-szakdolgozat/szakdolgozat-feltoltesi-utmutato-hallgatok-reszere.pdf?id=71945",
    "checked": "2026-12-27",
    "maxSizeMB": null,
    "filenamePattern": null,
    "filenameExample": null,
    "filenameTemplate": null,
    "abstractMaxChars": null,
    "requiresAiDeclaration": null,
    "requiresOriginalityDeclaration": true,
    "requiresSearchable": true,
    "notes": {
      "hu": "Egy kereshető szövegű PDF; melléklet PDF/ZIP; eredetiségnyilatkozat a dolgozatban aláírva; absztrakt min. 500 karakter; min. öt tárgyszó; fájlméret- és fájlnévszabály nem található a hivatalos útmutatóban.",
      "en": "One searchable-text PDF; attachments PDF/ZIP; signed originality declaration inside the thesis; abstract min. 500 characters; min. five keywords; no file-size or filename rule found in the official guide."
    }
  },
  {
    "id": "bge-ngk",
    "name": {
      "hu": "BGE NGK — Nemzetközi Gazdálkodás Kar",
      "en": "BGE NGK — Faculty of International Business"
    },
    "source": "https://webapi.uni-bge.hu/api/v1/files/display/documents/hallgatoi-dokumentumok/alapszakos-hallgatok-tanulmanyi-dokumentumai/nemzetkozi-gazdulkodas-kar/szakdolgozat/dolgozat-keszitesi-utmutato_ngk_202604.pdf?id=73852&withLogin=1",
    "checked": "2026-12-27",
    "maxSizeMB": null,
    "filenamePattern": null,
    "filenameExample": null,
    "filenameTemplate": null,
    "abstractMaxChars": null,
    "requiresAiDeclaration": true,
    "requiresOriginalityDeclaration": true,
    "requiresSearchable": true,
    "notes": {
      "hu": "Terjedelem: FOSZK 50–70 ezer, BA 80–120 ezer, MA 120–160 ezer karakter szóközzel, melléklet nélkül, max. +20%. MI-használatot az irodalomjegyzék végén kell feltüntetni. 2026/27/1 végső feltöltési határidő a kari lap szerint később kerül meghatározásra.",
      "en": "Length: vocational 50–70k, BA 80–120k, MA 120–160k characters incl. spaces excl. appendices, max +20%. AI use must be disclosed at the end of the reference list. 2026/27/1 final upload date TBD in faculty sheet."
    }
  },
  {
    "id": "bge-muk",
    "name": {
      "hu": "BGE MÜK — Marketing és Üzleti Kommunikáció Kar",
      "en": "BGE MÜK — Faculty of Marketing and Business Communication"
    },
    "source": "https://webapi.uni-bge.hu/api/v1/files/download/documents/bge-mukk-zarovizsga-szakdolgozat/szakdolgozati-utmutato_2025..pdf?id=72029&q",
    "checked": "2026-12-27",
    "maxSizeMB": null,
    "filenamePattern": null,
    "filenameExample": null,
    "filenameTemplate": null,
    "abstractMaxChars": null,
    "requiresAiDeclaration": null,
    "requiresOriginalityDeclaration": true,
    "requiresSearchable": true,
    "notes": {
      "hu": "Terjedelem: záródolgozat 50–70 ezer, szakdolgozat 80–120 ezer, diplomamunka 120–160 ezer karakter szóközzel (25–35 / 40–60 / 60–80 oldal), melléklet nélkül. Késés max. 5 munkanap mulasztási díjjal. MI-nyilatkozati szabály a kari útmutatóban nem található.",
      "en": "Length: final paper 50–70k, BA thesis 80–120k, MA dissertation 120–160k characters incl. spaces (25–35 / 40–60 / 60–80 pages), excl. appendices. Late upload max 5 working days with fee. No AI-declaration rule found in faculty guide."
    }
  },
  {
    "id": "bge-pszk",
    "name": {
      "hu": "BGE PSZK — Pénzügy és Számvitel Kar (alapképzés)",
      "en": "BGE PSZK — Faculty of Finance and Accountancy (BA)"
    },
    "source": "https://webapi.uni-bge.hu/api/v1/files/display/documents/hallgatoi-dokumentumok/alapszakos-hallgatok-tanulmanyi-dokumentumai/penzugy-es-szamvitel-kar/szakdolgozat-keszites-dokumentumok/szakdolgozatkeszitesi-tajekoztato_pszk_2025_ba-es-sztk_vegleges_uj.pdf?id=72075",
    "checked": "2026-12-27",
    "maxSizeMB": null,
    "filenamePattern": null,
    "filenameExample": null,
    "filenameTemplate": null,
    "abstractMaxChars": null,
    "requiresAiDeclaration": null,
    "requiresOriginalityDeclaration": true,
    "requiresSearchable": true,
    "notes": {
      "hu": "BA/SZTK terjedelem 80–120 ezer karakter szóközzel (40–60 oldal) törzsszövegre, melléklet/irodalomjegyzék nélkül. MA-terjedelem és MI-nyilatkozati szabály nem található a megnyitott útmutatóban.",
      "en": "BA length 80–120k characters incl. spaces (40–60 pages) main text, excl. appendices/bibliography. MA length and AI-declaration rule not found in the guide opened."
    }
  },
  {
    "id": "bge-mk",
    "name": {
      "hu": "BGE MK — Menedzsment Kar",
      "en": "BGE MK — Faculty of Management"
    },
    "source": "https://webapi.uni-bge.hu/api/v1/files/display/documents/hallgatoi-dokumentumok/alapszakos-hallgatok-tanulmanyi-dokumentumai/menedzsment-kar/magyar-nyelvu-kepzeshez-kapcsolodo-dokumentumok/szakdolgozati-temajelentkezes-es-szakdolgozat/szakdolgozat-feltoltesi-utmutato-hallgatok-reszere.pdf?id=71945",
    "checked": "2026-12-27",
    "maxSizeMB": null,
    "filenamePattern": null,
    "filenameExample": null,
    "filenameTemplate": null,
    "abstractMaxChars": null,
    "requiresAiDeclaration": null,
    "requiresOriginalityDeclaration": true,
    "requiresSearchable": true,
    "notes": {
      "hu": "Csak a központi Moodle-szabályok igazoltak; kari BA/MA terjedelem- és MI-szabály nem található megnyitott hivatalos útmutatóban — ne másold át más kar szabályait.",
      "en": "Only central Moodle rules verified; faculty BA/MA length and AI rules not found in an opened official guide — do not copy another faculty's rules."
    }
  },
  {
    "id": "bge-cospace-2025",
    "name": {
      "hu": "BGE — 2025-ös vagy későbbi tanterv (CoSpace)",
      "en": "BGE — 2025 or later curriculum (CoSpace)"
    },
    "source": "https://uni-bge.hu/en/for-students/thesis-2025later",
    "checked": "2026-12-27",
    "maxSizeMB": null,
    "filenamePattern": null,
    "filenameExample": null,
    "filenameTemplate": null,
    "abstractMaxChars": null,
    "requiresAiDeclaration": null,
    "requiresOriginalityDeclaration": null,
    "requiresSearchable": null,
    "notes": {
      "hu": "A végső dolgozat a kijelölt CoSpace-színtérbe kerül, határidő ott; feltöltés előtt nyilatkozni kell a repozitóriumi hozzáférésről. A részletes formai szabályok (fájlnév, méret, nyilatkozatok) ismeretlenek — ellenőrizd a karodon.",
      "en": "Final thesis goes to the designated CoSpace scene, deadline there; repository-access declaration before upload. Detailed format rules (filename, size, declarations) are unknown — check with your faculty."
    }
  },
  {
    "id": "de-ik",
    "name": {
      "hu": "DE Informatikai Kar (IK) — DEA + űrlap feltöltés (nem Neptun)",
      "en": "University of Debrecen, Faculty of Informatics (IK) — DEA + form upload (not Neptun)"
    },
    "source": "https://inf.unideb.hu/informaciok-zarovizsgazoknak",
    "checked": "2026-12-27",
    "maxSizeMB": null,
    "filenamePattern": "^szakdolgozat\\.pdf$",
    "filenameExample": "szakdolgozat.pdf",
    "filenameTemplate": "szakdolgozat.{ext}",
    "abstractMaxChars": null,
    "requiresAiDeclaration": true,
    "requiresOriginalityDeclaration": true,
    "requiresSearchable": null,
    "notes": {
      "hu": "A dolgozatot a DEA-ba kell feltölteni kötelezően szakdolgozat.pdf fájlnévvel, majd az elfogadott változatot külön űrlapon is fel kell tölteni a bizottság számára; papírpéldány nincs. Az MI-nyilatkozat a dolgozat végén kötelező, a plágiumnyilatkozatot viszont csak Neptun-kérvényen kell leadni. Őszi határidő 2026. november 4. 23:59:59 volt, késedelmi díjjal november 18. éjfélig.",
      "en": "Upload the thesis to DEA with the mandatory filename szakdolgozat.pdf, then upload the accepted version again via a separate form for the committee; no paper copy. The AI declaration is mandatory at the end of the thesis, while the plagiarism declaration is submitted only as a Neptun request. The autumn deadline was 4 Nov 2026 23:59:59, with a late fee until 18 Nov midnight."
    }
  },
  {
    "id": "de-mk",
    "name": {
      "hu": "DE Műszaki Kar (MK) — e-learning + DEA + bekötött példány (nem Neptun)",
      "en": "University of Debrecen, Faculty of Engineering (MK) — e-learning + DEA + bound copy (not Neptun)"
    },
    "source": "https://eglt.unideb.hu/sites/default/files/inline-files/Szakdolgozat%2C%20diplomamunka%20elk%C3%A9sz%C3%ADt%C3%A9s%C3%A9nek%20szab%C3%A1lyai.pdf",
    "checked": "2026-12-27",
    "maxSizeMB": null,
    "filenamePattern": null,
    "filenameExample": null,
    "filenameTemplate": null,
    "abstractMaxChars": null,
    "requiresAiDeclaration": true,
    "requiresOriginalityDeclaration": true,
    "requiresSearchable": null,
    "notes": {
      "hu": "A dolgozatot bekötve a tanszékre, elektronikusan a tanszéki e-learning kurzusba és a DEA-ba is be kell adni; a DEA-ba a dolgozat és a terv két külön PDF-ként kerül. Minimum terjedelem BSc 40, MSc 50 oldal mellékletek nélkül. A fájlnév és a határidő tanszékfüggő, ellenőrizd a tanszéki tájékoztatót.",
      "en": "Submit a bound copy to the department, upload electronically to the department e-learning course, and upload to DEA, where thesis and plan go as two separate PDFs. Minimum length is 40 pages BSc and 50 pages MSc excluding appendices. Filename and deadline are department-specific — check your department notice."
    }
  },
  {
    "id": "de-gtk",
    "name": {
      "hu": "DE Gazdaságtudományi Kar (GTK) — DEA feltöltés (nem Neptun)",
      "en": "University of Debrecen, Faculty of Economics and Business (GTK) — DEA upload (not Neptun)"
    },
    "source": "http://econ.unideb.hu/sites/default/files/inline-files/DE_GTK_szakdolgozatve%CC%81de%CC%81s_za%CC%81ro%CC%81vizsga_2026_tavasz.pdf",
    "checked": "2026-12-27",
    "maxSizeMB": null,
    "filenamePattern": null,
    "filenameExample": null,
    "filenameTemplate": null,
    "abstractMaxChars": null,
    "requiresAiDeclaration": null,
    "requiresOriginalityDeclaration": true,
    "requiresSearchable": null,
    "notes": {
      "hu": "A dolgozatot PDF-ben a DEA-ba kell feltölteni, nyomtatott példányt nem kell leadni; az aláírt nyilatkozat külön fájlként kerül fel. A PDF-nek másolás- és nyomtatásvédettnek kell lennie a 2026. tavaszi tájékoztató szerint. Terjedelem szakdolgozatnál 40–60, diplomadolgozatnál 50–70 oldal mellékletek nélkül, de a kar 2026-os új szabályzatát még ellenőrizni kell.",
      "en": "Upload the thesis as a PDF to DEA with no printed copy; the signed declaration goes up as a separate file. Per the spring 2026 briefing the PDF must be copy- and print-protected. Length is 40–60 pages for a bachelor's thesis and 50–70 for a master's thesis excluding appendices, but the faculty's newer 2026 regulation still needs checking."
    }
  },
  {
    "id": "de-btk-oma",
    "name": {
      "hu": "DE Bölcsészettudományi Kar, osztatlan tanárképzés (OMA) — intézeti leadás + DEA (nem Neptun)",
      "en": "University of Debrecen, Faculty of Humanities, undivided teacher training (OMA) — institute submission + DEA (not Neptun)"
    },
    "source": "https://mad-hatter.it.unideb.hu/portal/displayDocument/Szervezeti%20t%C3%A1rak/Kari%20t%C3%A1rak/BTK/Dokumentumt%C3%A1r/Oktat%C3%A1s/Egy%C3%A9b/V%C3%A1ltoz%C3%B3/OMA_zaroszigorlatozoknak_2026-27-1.pdf",
    "checked": "2026-12-27",
    "maxSizeMB": null,
    "filenamePattern": null,
    "filenameExample": null,
    "filenameTemplate": null,
    "abstractMaxChars": null,
    "requiresAiDeclaration": null,
    "requiresOriginalityDeclaration": true,
    "requiresSearchable": null,
    "notes": {
      "hu": "Csak az osztatlan tanárképzésre ellenőrzött szabály: a szakdolgozatot az intézetbe/tanszékre kell benyújtani és ugyanaddig a DEA-ba is fel kell tölteni, feltöltés nélkül a leadás nem teljes. Az eredetiségi nyilatkozatot a DEA elhelyezési megállapodásában kell elfogadni. Őszi határidő 2026. november 30. volt.",
      "en": "Verified only for undivided teacher training: submit the thesis to the institute/department and upload it to DEA by the same deadline; without the upload the submission is incomplete. The originality declaration is accepted inside the DEA deposit agreement. The autumn deadline was 30 Nov 2026."
    }
  },
  {
    "id": "due",
    "name": {
      "hu": "Dunaújvárosi Egyetem",
      "en": "University of Dunaújváros"
    },
    "source": "https://www.uniduna.hu/ervenyes-szabalyzatok-due/960-63_mi_etikus_hasznalatarol/file",
    "checked": "2026-12-27",
    "maxSizeMB": null,
    "filenamePattern": null,
    "filenameExample": null,
    "filenameTemplate": null,
    "abstractMaxChars": null,
    "requiresAiDeclaration": true,
    "requiresOriginalityDeclaration": true,
    "requiresSearchable": null,
    "notes": {
      "hu": "Csak az MI-szabályzat (hatályos 2026.07.01-től) és az őszi határidő (2026. november 16.) ellenőrzött: szakdolgozat/portfólió esetén külön szabályzat szerinti MI-nyilatkozat kitöltése kötelező, a jelöletlen MI-tartalom plágiumnak minősül. A beadás csatornája (Neptun/papír), formátum, fájlnév, fájlméret, kivonat- és terjedelemszabály hivatalos oldalon nem volt ellenőrizhető — a HKR 39. §-a és az intézeti útmutató alapján ellenőrizd.",
      "en": "Only the AI regulation (effective 1 Jul 2026) and the autumn deadline (16 Nov 2026) are verified: an AI-use declaration under a separate regulation is mandatory for thesis/portfolio work, and unmarked AI content counts as plagiarism. Submission channel (Neptun/paper), format, filename, file size, abstract and length rules were not verified on official pages — check HKR 39. § and your institute guide."
    }
  },
  {
    "id": "eke",
    "name": {
      "hu": "Eszterházy Károly Katolikus Egyetem",
      "en": "Eszterházy Károly Catholic University"
    },
    "source": "https://uni-eszterhazy.hu/api/media/file/87b7d650ccaac6fc689cb874ede274e8b2b07cc8",
    "checked": "2026-12-27",
    "maxSizeMB": null,
    "filenamePattern": null,
    "filenameExample": null,
    "filenameTemplate": null,
    "abstractMaxChars": null,
    "requiresAiDeclaration": true,
    "requiresOriginalityDeclaration": true,
    "requiresSearchable": null,
    "notes": {
      "hu": "Központi szabály (HKR, hatályos 2024.11.01-től): feltöltés Neptunba április 15-ig / november 15-ig, minimum 25 oldal / 50 000 karakter szóköz nélkül, ha a dékán másként nem rendelkezik. Az MI- és eredetiségi nyilatkozat az Anglisztika BA útmutatójában (2025) ellenőrzött, központi MI-szabály nem; fájlnév-minta csak 2022-es (régi, ABCDEF_2020.pdf) oldalon található, fájlméret- és kivonatkorlát ismeretlen.",
      "en": "Central rule (Student Requirements, effective 1 Nov 2024): Neptun upload by 15 April / 15 November, minimum 25 pages / 50,000 characters excluding spaces unless the dean orders otherwise. AI and originality declarations are verified in the English Studies BA guide (2025), not as a central rule; a filename pattern exists only on a 2022 page (old, ABCDEF_2020.pdf), and file-size/abstract limits are unknown."
    }
  },
  {
    "id": "kje",
    "name": {
      "hu": "Kodolányi János Egyetem (Újmédia- és Kreatívipari Kar szabályzata alapján)",
      "en": "Kodolányi János University (based on the Faculty of New Media and Creative Industries regulation)"
    },
    "source": "https://www.kodolanyi.hu/_upload/menu/1786619351_kje-ukk-szakdolgozati-szabalyzat-2025.pdf",
    "checked": "2026-12-27",
    "maxSizeMB": null,
    "filenamePattern": null,
    "filenameExample": null,
    "filenameTemplate": null,
    "abstractMaxChars": null,
    "requiresAiDeclaration": null,
    "requiresOriginalityDeclaration": true,
    "requiresSearchable": null,
    "notes": {
      "hu": "A Kodolányi János Egyetemen a szakdolgozatot kizárólag elektronikusan, az egyetemi szakdolgozati repozitóriumba kell feltölteni egyetlen, Wordből készült PDF fájlként, legkésőbb a mintatanterv utolsó félévének 11. hetében. A dolgozat végére aláírt sajátmunka-nyilatkozatot és konzulensi nyilatkozatot kell tűzni; a terjedelem alapszakon 30–50, mesterszakon 30–60 oldal. A fájlnév, a maximális fájlméret, az absztrakt és az MI-nyilatkozat szabálya nem ismert.",
      "en": "At Kodolányi János University the thesis is submitted electronically only, uploaded to the university thesis repository as a single PDF converted from Word, by week 11 of the final semester in the model curriculum. A signed own-work declaration and a supervisor declaration go at the end of the thesis; length is 30–50 pages for BA and 30–60 for MA. Filename, max file size, abstract and AI-declaration rules are unknown."
    }
  },
  {
    "id": "kre-btk",
    "name": {
      "hu": "KRE BTK (Bölcsészettudományi Kar) — Neptun + papír",
      "en": "KRE BTK (Humanities) — Neptun + paper"
    },
    "source": "https://btk.kre.hu/images/TO/2026/letoltheto/A_SZAKDOLGOZAT_FORMAI_KOVETELMENYEI_2026.pdf",
    "checked": "2026-12-27",
    "maxSizeMB": 5,
    "filenamePattern": null,
    "filenameExample": null,
    "filenameTemplate": null,
    "abstractMaxChars": null,
    "requiresAiDeclaration": true,
    "requiresOriginalityDeclaration": true,
    "requiresSearchable": null,
    "notes": {
      "hu": "KRE BTK: Neptunba több fájl kell — szakdolgozat PDF max 5 MB, ugyanaz DOCX-ben max 5 MB, plágium- és konzultációs nyilatkozat külön PDF max 500 KB, plusz papírpéldány az intézetnek. AI- és plágiumnyilatkozat a dolgozat végén. BA min. 52 000, MA min. 80 000 karakter.",
      "en": "KRE BTK: several Neptun files — thesis PDF max 5 MB, same thesis as DOCX max 5 MB, plagiarism and consultation declarations as separate PDFs max 500 KB, plus a paper copy to the institute. AI and plagiarism declarations at the end. BA min 52,000, MA min 80,000 characters."
    }
  },
  {
    "id": "mate",
    "name": {
      "hu": "MATE — Neptun",
      "en": "MATE (Agriculture & Life Sciences) — Neptun"
    },
    "source": "https://oig.uni-mate.hu/documents/d/mate-oktat%C3%A1si-igazgat%C3%B3s%C3%A1g/szakdolgozati_eljarasrend_20261020-pdf",
    "checked": "2026-12-27",
    "maxSizeMB": 50,
    "filenamePattern": "^[^_]+_[^_]+_[A-Za-z0-9]{6}_\\d{4}_.+\\.pdf$",
    "filenameExample": "Gipsz_Jakab_NFZ5L2_2022_MBUD-N-HU-NOVOR.pdf",
    "filenameTemplate": "{name}_{neptun}_{year}_{programme}.{ext}",
    "abstractMaxChars": null,
    "requiresAiDeclaration": true,
    "requiresOriginalityDeclaration": true,
    "requiresSearchable": true,
    "notes": {
      "hu": "MATE: egyetlen kereshető, jelszó nélküli PDF max 50 MB Neptunba, fájlnév Vezeteknev_Keresztnev_Neptunkód_év_képzéskód. Eredetiségi, konzultációs és AI-nyilatkozat a dokumentumban (elhelyezésükről a 2025-ös segédlet és a 2026-os eljárásrend eltér — ellenőrizd). Absztrakt külön fájl, max 1–2 oldal.",
      "en": "MATE: one searchable, password-free PDF max 50 MB to Neptun, filename Surname_Firstname_NeptunCode_year_courseCode. Originality, consultation and AI declarations inside the document (2025 guide and 2026 procedure differ on placement — check). Abstract as separate file, max 1–2 pages."
    }
  },
  {
    "id": "me",
    "name": {
      "hu": "ME — Miskolci Egyetem (szabályok ellenőrzése folyamatban)",
      "en": "University of Miskolc (rules verification pending)"
    },
    "source": "https://uni-miskolc.hu",
    "checked": "2026-12-27",
    "maxSizeMB": null,
    "filenamePattern": null,
    "filenameExample": null,
    "filenameTemplate": null,
    "abstractMaxChars": null,
    "requiresAiDeclaration": null,
    "requiresOriginalityDeclaration": null,
    "requiresSearchable": null,
    "notes": {
      "hu": "A Miskolci Egyetem hivatalos oldalai az ellenőrzéskor nem voltak elérhetők, ezért méret-, fájlnév- és nyilatkozat-szabályt nem tudtunk ellenőrizni — az általános ellenőrzés fut, a pontos szabályokat a karod oldalán nézd meg. Frissítjük, amint elérhető.",
      "en": "University of Miskolc official pages could not be opened during verification, so size, filename and declaration rules are unverified — the general check runs; confirm exact rules on your faculty page. We will update when reachable."
    }
  },
  {
    "id": "metu",
    "name": {
      "hu": "Budapesti Metropolitan Egyetem",
      "en": "Budapest Metropolitan University"
    },
    "source": "https://gephaz.metropolitan.hu/storage/contentblocks/Hallgatói Követelményrendszer_20250901-től hatályos-1756971484.pdf",
    "checked": "2026-12-27",
    "maxSizeMB": null,
    "filenamePattern": null,
    "filenameExample": null,
    "filenameTemplate": null,
    "abstractMaxChars": null,
    "requiresAiDeclaration": true,
    "requiresOriginalityDeclaration": true,
    "requiresSearchable": null,
    "notes": {
      "hu": "A METU-n a szakdolgozatot elektronikusan a Neptunba kell feltölteni, egyetlen alkalommal, a konzulens befogadása után; a kivonatot a dolgozatba illesztve és külön dokumentumként is fel kell tölteni. A kivonat nyelvenként 200–300 szó, 3–5 kulcsszóval; a főszöveg terjedelme képzési szinttől függően 40 000–150 000 karakter. A fájlnév, a maximális fájlméret, a fájlformátum és az önálló MI-nyilatkozat követelménye a 2025-től hatályos HKR-ből nem ismert.",
      "en": "At METU the thesis is uploaded electronically to Neptun, only once, after supervisor acceptance; the abstract must be included in the thesis and also uploaded as a separate document. The abstract is 200–300 words per language with 3–5 keywords; main-text length is 40,000–150,000 characters depending on level. Filename, max file size, file format and any standalone AI-declaration requirement are unknown from the HKR effective from 2025."
    }
  },
  {
    "id": "milton",
    "name": {
      "hu": "Milton Friedman Egyetem",
      "en": "Milton Friedman University"
    },
    "source": "https://uni-milton.hu/wp-content/uploads/2023/04/SZMSZ-3_B-TVSZ-2022_12_15.pdf",
    "checked": "2026-12-27",
    "maxSizeMB": null,
    "filenamePattern": null,
    "filenameExample": null,
    "filenameTemplate": null,
    "abstractMaxChars": null,
    "requiresAiDeclaration": null,
    "requiresOriginalityDeclaration": null,
    "requiresSearchable": null,
    "notes": {
      "hu": "A Milton Friedman Egyetem jelenlegi, hivatalos szakdolgozat-leadási szabályai nem voltak fellelhetők; a legfrissebb hivatalos szöveg a 2022. december 15-től hatályos TVSZ, amely esetleg elavult. Eszerint egy bekötött példányt és két CD-t (Word vagy PDF) kellett leadni az Ügyfélszolgálaton, április 15-i, illetve november 15-i határidővel, a tartalomjegyzék elé kötött sajátmunka-nyilatkozattal. Fájlnév, fájlméret, absztrakt- és MI-nyilatkozati szabály nem ismert — leadás előtt mindenképp ellenőrizd az egyetemnél.",
      "en": "Current official thesis submission rules for Milton Friedman University could not be found; the latest official text is the study regulations effective 15 Dec 2022, which may be outdated. It required one bound copy plus two CDs (Word or PDF) handed in at the student office by 15 April / 15 November, with a signed own-work declaration bound before the table of contents. Filename, file size, abstract and AI-declaration rules are unknown — always confirm with the university before submitting."
    }
  },
  {
    "id": "nje",
    "name": {
      "hu": "Neumann János Egyetem",
      "en": "John von Neumann University"
    },
    "source": "https://gtk.nje.hu/storage/content/3502/files/GTK_dekani utasitas_Szakdolgozat_keszitesi_tajekoztato_2025_MBA.pdf?r=78f9d67ba26d588457d35d0cb9973819",
    "checked": "2026-12-27",
    "maxSizeMB": null,
    "filenamePattern": null,
    "filenameExample": null,
    "filenameTemplate": null,
    "abstractMaxChars": null,
    "requiresAiDeclaration": true,
    "requiresOriginalityDeclaration": true,
    "requiresSearchable": null,
    "notes": {
      "hu": "Az ellenőrzött szabályok a GTK-ra (BSc/MSc) és a KVK Neptun-határidőire vonatkoznak; a GTK-nál a bekötött dolgozatnak tartalmaznia kell a szerzői egyediségi és az MI-használati hallgatói nyilatkozatot, BSc-n 1 bekötött példány plusz elektronikus feltöltés kell. Fájlnév-minta, maximális fájlméret, formátum és kivonat-karakterkorlát a hivatalos oldalakon nem volt található — ezeket a karod/tantárgyi tematikád alapján ellenőrizd.",
      "en": "Verified rules cover GTK (BSc/MSc) and KVK Neptun deadlines; at GTK the bound thesis must contain both the authorship-uniqueness and the AI-use student declarations, and BSc submission is 1 bound copy plus electronic upload. No filename pattern, max file size, format or abstract character limit was found on official pages — check your faculty/course syllabus for those."
    }
  },
  {
    "id": "nye",
    "name": {
      "hu": "Nyíregyházi Egyetem",
      "en": "University of Nyíregyháza"
    },
    "source": "https://gti.nye.hu/sites/gti.nye.hu/files/2025/szakdolgozat/Szakdolgozati_%C3%BAtmutat%C3%B3_2026_09_01-t%C5%91l.pdf",
    "checked": "2026-12-27",
    "maxSizeMB": null,
    "filenamePattern": null,
    "filenameExample": null,
    "filenameTemplate": null,
    "abstractMaxChars": null,
    "requiresAiDeclaration": true,
    "requiresOriginalityDeclaration": true,
    "requiresSearchable": null,
    "notes": {
      "hu": "Az ellenőrzött szabályok a Gazdálkodástudományi Intézetre vonatkoznak (érvényes 2026.09.01-től): PDF feltöltése Neptunba plusz 1 bekötött példány, 45–60 oldal mellékletek nélkül, határidő április 30. vagy november 30. Az egyetemi MI-szabályzat (2025.09.01-től) kötelezővé teszi a generált tartalom jelölését (eszköz, verzió, dátum, prompt, hely), a sajátmunka-nyilatkozat bekötve kötelező; fájlnév-minta, fájlméret-korlát és kivonat-karakterkorlát nem volt található.",
      "en": "Verified rules cover the Institute of Business Studies (valid from 1 Sep 2026): PDF upload to Neptun plus 1 bound copy, 45–60 pages excluding appendices, deadline 30 April or 30 November. The university AI regulation (from 1 Sep 2025) requires marking generated content (tool, version, date, prompt, place) and the own-work declaration is bound in; no filename pattern, file-size limit or abstract character limit was found."
    }
  },
  {
    "id": "oe-diplomamunka-portal",
    "name": {
      "hu": "Óbudai Egyetem — Diplomamunka Portál (egyetemi szabályok)",
      "en": "Óbuda University — Diplomamunka Portál (university-wide rules)"
    },
    "source": "https://neptun.uni-obuda.hu/system/files/felevzarasi-felevkezdesi-szabalyzat-2026-27-1-v1.pdf",
    "checked": "2026-12-27",
    "maxSizeMB": null,
    "filenamePattern": null,
    "filenameExample": null,
    "filenameTemplate": null,
    "abstractMaxChars": 2500,
    "requiresAiDeclaration": true,
    "requiresOriginalityDeclaration": true,
    "requiresSearchable": null,
    "notes": {
      "hu": "Feltöltés csak a Diplomamunka Portálon (diploma.uni-obuda.hu), egyszer, 1 PDF-ben, a teljes dolgozattal (címlap, feladatlap, hallgatói nyilatkozat elöl). 2026/27 ősz: határidő 2026.12.15. 16:00 (FOSZK záródolgozat és építő/építész diplomaterv 2026.12.29-ig); ismétlődően dec. 15. / máj. 15. Terjedelem min.: záródolgozat 15 oldal/20 000 karakter, szakdolgozat 40/60 000, diplomamunka 60/80 000. Rövid összefoglaló 1500–2500 karakter + idegen nyelvű összefoglaló. 2026.10.06-tól kötelező az MI-résszel kiegészített hallgatói nyilatkozat; MI-használat esetén „Használt Mesterséges Intelligencia Eszközök” fejezet az irodalomjegyzék után, generált szöveg dőlt betűvel + [AI1] hivatkozással. A portál fájlméret- és fájlnév-szabálya nem található a hivatalos oldalakon — a 100 MB és a kar-Neptun-félév fájlnév egy 2025-ös Neptun-útmutatóból származik, aktuális státusza ismeretlen.",
      "en": "Upload only via the Diplomamunka Portál (diploma.uni-obuda.hu), once, as 1 PDF containing the complete thesis (cover, task sheet, student declaration at the front). Autumn 2026/27 deadline 2026-12-15 16:00 (FOSZK final papers and civil/architecture diploma projects until 2026-12-29); recurring 15 Dec / 15 May. Minimum length: final paper 15 pp/20,000 chars, bachelor's thesis 40/60,000, master's thesis 60/80,000. Short summary 1500–2500 chars + foreign-language summary. From 2026-10-06 the student declaration with AI section is mandatory; if AI was used, a “Használt Mesterséges Intelligencia Eszközök” chapter after the bibliography, generated text in italics + [AI1] reference. No portal file-size or filename rule found on official pages — the 100 MB and faculty-Neptun-semester filename come from a 2025 Neptun guide whose current status is unknown."
    }
  },
  {
    "id": "oe-bgk",
    "name": {
      "hu": "ÓE BGK — Bánki Donát Gépész és Biztonságtechnikai Mérnöki Kar",
      "en": "ÓE BGK — Donát Bánki Faculty of Mechanical and Safety Engineering"
    },
    "source": "https://bgk.uni-obuda.hu/szakdolgozat-diplomamunka/",
    "checked": "2026-12-27",
    "maxSizeMB": null,
    "filenamePattern": null,
    "filenameExample": null,
    "filenameTemplate": null,
    "abstractMaxChars": 2500,
    "requiresAiDeclaration": true,
    "requiresOriginalityDeclaration": true,
    "requiresSearchable": null,
    "notes": {
      "hu": "Feltöltés az ÓE DiplomaPortálon + bekötött példány az intézetnek (záróvizsga-időszak előtt 10 munkanappal). Határidő: dec. 15. (előrehozott záróvizsga: nov. 30.) / máj. 15. MI-nyilatkozat és MI-eszközfejezet a 18/2026. rektori utasítás szerint kötelező. A kar felnőttképzési útmutatója (szakirányú továbbképzés) szerint a PDF törzsszövegének a plágiumellenőrző szoftver által olvashatónak kell lennie — ez a fő kari oldalon nincs kimondva, ezért a kereshetőség mező ismeretlen. Fájlméret/fájlnév a kari oldalon nincs megadva.",
      "en": "Upload via the ÓE DiplomaPortál plus a bound copy to the institute (10 working days before the final-exam period). Deadlines 15 Dec (early final exam 30 Nov) / 15 May. AI declaration and AI-tools chapter mandatory per Rector's instruction 18/2026. The faculty adult-education guide (postgraduate specialist programmes) requires the PDF body text to be readable by the plagiarism-check software — not stated on the main faculty page, so searchable is left unknown. No file-size/filename rule on the faculty page."
    }
  },
  {
    "id": "oe-kgk",
    "name": {
      "hu": "ÓE KGK — Keleti Károly Gazdasági Kar",
      "en": "ÓE KGK — Károly Keleti Faculty of Business and Management"
    },
    "source": "https://kgk.uni-obuda.hu/szakdolgozat-diplomamunka/",
    "checked": "2026-12-27",
    "maxSizeMB": null,
    "filenamePattern": null,
    "filenameExample": null,
    "filenameTemplate": null,
    "abstractMaxChars": 2500,
    "requiresAiDeclaration": true,
    "requiresOriginalityDeclaration": true,
    "requiresSearchable": null,
    "notes": {
      "hu": "2026/27 ősz: feltöltés a Diplomamunka Portálra 2026.12.15. 16:00-ig + egy bekötött példány az intézetnek 2026.12.15. 12:00-ig; FOSZK záródolgozat 2026.12.29. PDF-ben, a bekötött változat minden oldalával. Terjedelem: szakdolgozat min. 40 oldal/60 000 karakter, diplomamunka min. 60/80 000, mellékletek nélkül, bevezetéstől irodalomjegyzékig számolva. MI-részes hallgatói nyilatkozat kötelező; MI esetén eszközfejezet az irodalomjegyzék után, dőlt betű + [AI1]. Figyelem: a kari oldal ugyanazt a határidőt Neptun-feltöltésnek is nevezi — a csatorna neve a központi szabályzat szerint Diplomamunka Portál. Fájlméret/fájlnév/kereshetőség nincs megadva.",
      "en": "Autumn 2026/27: upload to the Diplomamunka Portál by 2026-12-15 16:00 plus one bound copy to the institute by 2026-12-15 12:00; FOSZK final paper 2026-12-29. PDF containing every page of the bound version. Length: bachelor's thesis min. 40 pp/60,000 chars, master's min. 60/80,000, excluding appendices, counted introduction to bibliography. Student declaration with AI section mandatory; AI-tools chapter after the bibliography if AI used, italics + [AI1]. Note: the faculty page also calls the same deadline a Neptun upload — per the central regulation the channel is the Diplomamunka Portál. File size/filename/searchable not stated."
    }
  },
  {
    "id": "oe-kvk",
    "name": {
      "hu": "ÓE KVK — Kandó Kálmán Villamosmérnöki Kar",
      "en": "ÓE KVK — Kálmán Kandó Faculty of Electrical Engineering"
    },
    "source": "https://kvk.uni-obuda.hu/szakdolgozat-diplomamunka/",
    "checked": "2026-12-27",
    "maxSizeMB": null,
    "filenamePattern": null,
    "filenameExample": null,
    "filenameTemplate": null,
    "abstractMaxChars": 2500,
    "requiresAiDeclaration": true,
    "requiresOriginalityDeclaration": true,
    "requiresSearchable": null,
    "notes": {
      "hu": "Beadás kizárólag a Diplomamunka Portálon; határidő dec. 15. / máj. 15. Terjedelem min.: záródolgozat 15 oldal/20 000 karakter, szakdolgozat/diplomaterv 40/60 000, diplomamunka 60/80 000. Az MI-eszközök használatát a dolgozatban jelölni kell; az egyetemi 18/2026. utasítás MI-nyilatkozata és eszközfejezete itt is érvényes (a kari oldal nem ismétli meg részletesen). Bekötött példány, fájlméret, fájlnév, kereshetőség a kari oldalon nincs megadva.",
      "en": "Submission exclusively via the Diplomamunka Portál; deadlines 15 Dec / 15 May. Minimum length: final paper 15 pp/20,000 chars, bachelor's thesis/diploma project 40/60,000, master's thesis 60/80,000. AI tool use must be marked in the thesis; the university-wide 18/2026 AI declaration and tools chapter apply here too (not restated in detail on the faculty page). Bound copy, file size, filename and searchable rules not stated on the faculty page."
    }
  },
  {
    "id": "oe-nik",
    "name": {
      "hu": "ÓE NIK — Neumann János Informatikai Kar",
      "en": "ÓE NIK — John von Neumann Faculty of Informatics"
    },
    "source": "https://nik.uni-obuda.hu/wp-content/uploads/2025/12/NIK_SZD_DM_TAJ_20252601_2025.pdf",
    "checked": "2026-12-27",
    "maxSizeMB": null,
    "filenamePattern": null,
    "filenameExample": null,
    "filenameTemplate": null,
    "abstractMaxChars": 2500,
    "requiresAiDeclaration": true,
    "requiresOriginalityDeclaration": true,
    "requiresSearchable": true,
    "notes": {
      "hu": "Beadás a Diplomamunka Portálon, egyszer, 1 db szövegesen kezelhető PDF-ben (teljes dolgozat: belső borító, aláírt feladatlap, hallgatói nyilatkozat, konzultációs napló, absztrakt magyarul és angolul, tartalomjegyzék, szöveg, irodalomjegyzék, mellékletek); forrásállomány/tesztadat/prezentáció 1 ZIP-ben. Határidő dec. 15. / máj. 15. Terjedelem: szakdolgozat 40–60 oldal (min. 60 000 karakter), diplomamunka 60–80 oldal (min. 80 000), mellékletekkel együtt max. Záró összefoglaló magyarul 1500–2500 karakter + angolul. A kari útmutató 2025/26-tól érvényes és megelőzi a 2026. októberi MI-utasítást — az MI-részes nyilatkozat és eszközfejezet egyetemi szinten kötelező. Fájlméret/fájlnév nincs megadva.",
      "en": "Submission via the Diplomamunka Portál, once, as 1 text-manageable PDF (complete thesis: inner cover, signed task sheet, student declaration, consultation log, abstract in Hungarian and English, table of contents, text, bibliography, appendices); source files/test data/presentation in 1 ZIP. Deadlines 15 Dec / 15 May. Length: bachelor's thesis 40–60 pages (min. 60,000 chars), master's 60–80 pages (min. 80,000), maximum including appendices. Closing summary in Hungarian 1500–2500 chars + English version. The faculty guide is from 2025/26 and predates the Oct 2026 AI instruction — the AI-section declaration and tools chapter are mandatory university-wide. File size/filename not stated."
    }
  },
  {
    "id": "pe-mk",
    "name": {
      "hu": "PE Mérnöki Kar",
      "en": "University of Pannonia, Faculty of Engineering"
    },
    "source": "https://mkdolgozat.mk.uni-pannon.hu/dokumentumtar-2/szakdolgozat-diplomadolgozat-eljarasrend/2206-szakdolgozat-diplomadolgozat-eljarasrend-1/file",
    "checked": "2026-12-27",
    "maxSizeMB": null,
    "filenamePattern": "^[A-Za-z]+_[A-Za-z]+_dolgozat\\.pdf$",
    "filenameExample": "X_Y_dolgozat",
    "filenameTemplate": "{name}_dolgozat.{ext}",
    "abstractMaxChars": null,
    "requiresAiDeclaration": null,
    "requiresOriginalityDeclaration": true,
    "requiresSearchable": null,
    "notes": {
      "hu": "Feltöltés nem Neptunba, hanem az MK DOLGOZAT nyilvántartó rendszerbe (mkdolgozat.mk.uni-pannon.hu), PDF/A formátumban, KCA belépéssel. A dolgozat elején témakiírás, aláírt és dátumozott hallgatói és témavezetői nyilatkozat. Fájlnév: Vezeteknev_Keresztnev_dolgozat, ékezet nélkül. Méretkorlát és 2026/27-es határidő a nyilvános eljárásrendben nincs megadva (szakonként a rendszerben).",
      "en": "Upload is not to Neptun but to the MK DOLGOZAT registry (mkdolgozat.mk.uni-pannon.hu), in PDF/A, with KCA login. Thesis starts with the topic assignment and signed, dated student and supervisor declarations. Filename: Surname_Firstname_dolgozat, accents removed. No size limit or 2026/27 deadline stated in the public procedure (programme-specific inside the registry)."
    }
  },
  {
    "id": "pe-mik",
    "name": {
      "hu": "PE Műszaki Informatikai Kar",
      "en": "University of Pannonia, Faculty of Information Technology"
    },
    "source": "https://mik.uni-pannon.hu/en/for-our-students/final-exam",
    "checked": "2026-12-27",
    "maxSizeMB": null,
    "filenamePattern": null,
    "filenameExample": null,
    "filenameTemplate": null,
    "abstractMaxChars": null,
    "requiresAiDeclaration": null,
    "requiresOriginalityDeclaration": null,
    "requiresSearchable": null,
    "notes": {
      "hu": "A MIK beadásának részletes szabályai (csatorna, fájlnév, méret, nyilatkozatok) hivatalos oldalon nem voltak ellenőrizhetők — ismeretlenek, ellenőrizd a karodon. Ellenőrzött: kétszemeszteres folyamat, tárgyfelvétel Neptunban; mérnökinformatikus MSc min. 40 oldal (2021-es dokumentum).",
      "en": "Detailed MIK submission rules (channel, filename, size, declarations) could not be verified on official pages — unknown, check with your faculty. Verified: two-semester process, subjects taken in Neptun; CS Engineering MSc min. 40 pages (2021 document)."
    }
  },
  {
    "id": "pe-htk",
    "name": {
      "hu": "PE Humántudományi Kar",
      "en": "University of Pannonia, Faculty of Humanities and Social Sciences"
    },
    "source": "https://aai.htk.uni-pannon.hu/oktatas/szakdolgozat",
    "checked": "2026-12-27",
    "maxSizeMB": null,
    "filenamePattern": null,
    "filenameExample": null,
    "filenameTemplate": null,
    "abstractMaxChars": null,
    "requiresAiDeclaration": true,
    "requiresOriginalityDeclaration": true,
    "requiresSearchable": null,
    "notes": {
      "hu": "Elektronikus benyújtás az intézethez; a részletes kari eljárásrend bejelentkezéses Moodle-ban van, nyilvánosan nem ellenőrizhető. Hallgatói (eredetiség + MI-használat) és témavezetői nyilatkozat kötelező. Intézeti határidők: november 30. és április 30. (Angol-Amerikai Intézet, Neveléstudományi Intézet); formátum, fájlnév, méretkorlát nyilvánosan ismeretlen. Angol-Amerikai: min. 30/50 oldal törzsszöveg, angolul.",
      "en": "Electronic submission to the institute; the detailed faculty procedure is in login-only Moodle and not publicly verifiable. Student (originality + AI use) and supervisor declarations are required. Institute deadlines: 30 November and 30 April (English-American, Education Studies); format, filename and size limit publicly unknown. English-American: min. 30/50 pages main text, in English."
    }
  },
  {
    "id": "pe-gtk",
    "name": {
      "hu": "PE Gazdaságtudományi Kar",
      "en": "University of Pannonia, Faculty of Business and Economics"
    },
    "source": "https://tudastar.uni-pannon.hu/books/oktatasi-ugyek/chapter/kepzes-befejezesehez-hasznos-informaciok/export/pdf",
    "checked": "2026-12-27",
    "maxSizeMB": null,
    "filenamePattern": null,
    "filenameExample": null,
    "filenameTemplate": null,
    "abstractMaxChars": null,
    "requiresAiDeclaration": null,
    "requiresOriginalityDeclaration": null,
    "requiresSearchable": null,
    "notes": {
      "hu": "A GTK szakdolgozati szabályai nyilvánosan nem ellenőrizhetők: az eljárási utasítások és sablonok bejelentkezéses Moodle Dokumentumtárban / tanszéki Moodle-oldalakon vannak. Fájlnév, méret és nyilatkozati szabályok ismeretlenek — kérdezd a szakfelelős tanszéket.",
      "en": "GTK thesis rules are not publicly verifiable: procedural instructions and templates sit in login-only Moodle (Dokumentumtár / department pages). Filename, size and declaration rules are unknown — ask the responsible department."
    }
  },
  {
    "id": "ppke-btk",
    "name": {
      "hu": "PPKE Bölcsészet- és Társadalomtudományi Kar (BTK) — Neptun",
      "en": "PPKE Faculty of Humanities and Social Sciences (BTK) — Neptun"
    },
    "source": "https://btk.ppke.hu/szakdolgozat-zarovizsga",
    "checked": "2026-12-27",
    "maxSizeMB": null,
    "filenamePattern": "^.+_BTK_.+\\.(pdf|zip)$",
    "filenameExample": "Kiss_Gizella_BTK_Dr_Kovacs_Janos.pdf",
    "filenameTemplate": null,
    "abstractMaxChars": null,
    "requiresAiDeclaration": true,
    "requiresOriginalityDeclaration": true,
    "requiresSearchable": null,
    "notes": {
      "hu": "Feltöltés Neptunba az eredetiségnyilatkozattal együtt. Fájlnév: Név_BTK_TémavezetőNeve.pdf (pl. Kiss_Gizella_BTK_Dr_Kovacs_Janos.pdf). Az MI-használatot nyilatkozat-táblázatban kell dokumentálni; MI által generált tartalom nem tüntethető fel saját munkaként. Méretkorlátot nem találtunk hivatalos oldalon.",
      "en": "Upload to Neptun together with the originality declaration. Filename: Name_BTK_SupervisorName.pdf (e.g. Kiss_Gizella_BTK_Dr_Kovacs_Janos.pdf). AI use must be documented in a declaration table; AI-generated content must not be presented as your own work. No size limit found on official pages."
    }
  },
  {
    "id": "se-ekk",
    "name": {
      "hu": "Semmelweis EKK (Egészségügyi Közszolgálati Kar) — Neptun",
      "en": "Semmelweis EKK (Health Public Services) — Neptun"
    },
    "source": "https://semmelweis.hu/ekk/files/2026/11/EKK-Kari-Szakdolgozat-Szabalyzat_20261028.pdf",
    "checked": "2026-12-27",
    "maxSizeMB": 100,
    "filenamePattern": null,
    "filenameExample": null,
    "filenameTemplate": null,
    "abstractMaxChars": null,
    "requiresAiDeclaration": true,
    "requiresOriginalityDeclaration": null,
    "requiresSearchable": null,
    "notes": {
      "hu": "Semmelweis EKK: PDF max 100 MB Neptunba; aláírt AI-nyilatkozat külön PDF-ként Neptunba. Angol absztrakt kötelező. Terjedelem 30 000–100 000 karakter szóközök nélkül, intézetenként szűkítve.",
      "en": "Semmelweis EKK: PDF max 100 MB to Neptun; signed AI declaration as separate PDF in Neptun. English abstract mandatory. Length 30,000–100,000 characters excl. spaces, narrowed by institute."
    }
  },
  {
    "id": "se-pak",
    "name": {
      "hu": "Semmelweis PAK (Pető András Kar) — papír + e-mail PDF",
      "en": "Semmelweis PAK (Pető András) — paper + e-mail PDF"
    },
    "source": "https://semmelweis.hu/pak/files/2025/11/Szakdolgozatiutmutato2025.pdf",
    "checked": "2026-12-27",
    "maxSizeMB": null,
    "filenamePattern": null,
    "filenameExample": null,
    "filenameTemplate": null,
    "abstractMaxChars": null,
    "requiresAiDeclaration": true,
    "requiresOriginalityDeclaration": true,
    "requiresSearchable": null,
    "notes": {
      "hu": "Semmelweis PAK: nem Neptun-feltöltés — 2 papírpéldány a Karrierirodára + PDF e-mailben. Eredetiségi nyilatkozat a dolgozat elején; AI-használat esetén külön fejezet a dolgozat végén. Terjedelem 50 000–100 000 karakter szóközök nélkül.",
      "en": "Semmelweis PAK: not a Neptun upload — 2 paper copies to the Career Office + PDF by e-mail. Originality declaration near the front; if AI was used, a separate chapter at the end. Length 50,000–100,000 characters excl. spaces."
    }
  },
  {
    "id": "soe",
    "name": {
      "hu": "Soproni Egyetem (BPK/FMK kari útmutatók alapján)",
      "en": "University of Sopron (based on BPK/FMK faculty guides)"
    },
    "source": "https://bpk.uni-sopron.hu/downloadmanager/download/nohtml/1/id/417/",
    "checked": "2026-12-27",
    "maxSizeMB": null,
    "filenamePattern": null,
    "filenameExample": null,
    "filenameTemplate": null,
    "abstractMaxChars": null,
    "requiresAiDeclaration": null,
    "requiresOriginalityDeclaration": null,
    "requiresSearchable": null,
    "notes": {
      "hu": "A Soproni Egyetemen a dolgozatot nem Neptunba, hanem az egyetem Diplomamunka Repozitóriumába (diploma.uni-sopron.hu) kell feltölteni egyetlen PDF fájlban; a BPK-n ezen felül pen-drive-on is le kell adni. A fájlnév karonként eltér (FMK: a dolgozat kódja, pl. FMK-1-2024-SZ.pdf), a maximális fájlméret és a kereshető szöveg követelménye nem ismert. A BPK útmutatója (2025) szerint MI-használat esetén külön nyilatkozatot kell mellékelni, az eredetiségi nyilatkozatot pedig külön, be nem kötött lapon kell leadni; más karokra ez nem igazolt.",
      "en": "At the University of Sopron the thesis is not uploaded to Neptun but to the university thesis repository (diploma.uni-sopron.hu) as a single PDF; BPK students also hand it in on a pen-drive. Filename rules differ by faculty (FMK: the thesis code, e.g. FMK-1-2024-SZ.pdf), and max file size and searchable-text requirements are unknown. Under the BPK guide (2025), AI use requires a separate declaration document and the originality declaration is a separate signed sheet not bound into the thesis; this is not verified for other faculties."
    }
  },
  {
    "id": "sze-central-diplomaleado",
    "name": {
      "hu": "SZE – Egyetemi (Diplomaleadó, lib.sze.hu)",
      "en": "SZE – University-wide (Diplomaleadó thesis submission, lib.sze.hu)"
    },
    "source": "https://lib.sze.hu/images/2026/Diplomalead%C3%B3%20-%20hallgat%C3%B3knak%20HUN.pdf",
    "checked": "2026-12-27",
    "maxSizeMB": null,
    "filenamePattern": "^[A-Z]+_[A-Z0-9]{6}\\.pdf$",
    "filenameExample": "KISSJOZSEF_XT3NG6.pdf",
    "filenameTemplate": "{name}_{neptun}.{ext}",
    "abstractMaxChars": null,
    "requiresAiDeclaration": true,
    "requiresOriginalityDeclaration": true,
    "requiresSearchable": true,
    "notes": {
      "hu": "Nem Neptun: feltöltés az Egyetemi Könyvtár Diplomaleadó felületén (lib.sze.hu), SZE portálos bejelentkezéssel. Fájlnév ékezet nélkül, nagybetűvel, a név egybeírva. Melléklet: NEPTUNKOD_MELLEKLET_1, ZIP: NEPTUNKOD_MELLEKLET; titkosítási nyilatkozat: NEPTUNKOD_NYILATKOZAT. A PDF-nek géppel olvasható szöveget kell tartalmaznia (nem lehet teljesen szkennelt). A felületen pontosan 3 kulcsszó kötelező; absztrakt-karakterkorlát nincs közölve. Feltöltéskor sajátmunka- és nyilvánossági nyilatkozat. 2026/27-től az MI-nyilatkozat kötelező melléklet (kari elhelyezés eltérhet). Max. fájlméret: nincs közölve.",
      "en": "Not Neptun: upload on the University Library Diplomaleadó surface (lib.sze.hu) with SZE portal login. Filename uppercase, no accents, name concatenated. Attachments NEPTUNKOD_MELLEKLET_1, ZIP NEPTUNKOD_MELLEKLET; confidentiality declaration NEPTUNKOD_NYILATKOZAT. PDF must contain machine-readable text (not fully scanned). Exactly 3 portal keywords required; no abstract character limit stated. Own-work and public-access declarations at upload. From 2026/27 the AI declaration is a mandatory attachment (placement may differ by faculty). Max file size not stated."
    }
  },
  {
    "id": "sze-ahjk",
    "name": {
      "hu": "SZE AHJK – Audi Hungaria Járműmérnöki Kar",
      "en": "SZE AHJK – Audi Hungaria Faculty of Automotive Engineering"
    },
    "source": "https://ahjk.sze.hu/downloadmanager/download/nohtml/1/id/51839/m/21471",
    "checked": "2026-12-27",
    "maxSizeMB": null,
    "filenamePattern": "^[A-Z]+_[A-Z0-9]{6}\\.pdf$",
    "filenameExample": "KISSJOZSEF_XT3NG6.pdf",
    "filenameTemplate": "{name}_{neptun}.{ext}",
    "abstractMaxChars": null,
    "requiresAiDeclaration": null,
    "requiresOriginalityDeclaration": true,
    "requiresSearchable": true,
    "notes": {
      "hu": "Formai ellenőrzés szelearning felületen, végleges feltöltés szelearning + könyvtári Diplomaleadó, plusz 1 bekötött példány. Tartalmi terjedelem BSc 40–55, MSc 55–70 oldal. Kötési sorrend: fedőlap, feladatkiíró-lap, titkosítási kérelem, hallgatói nyilatkozat, kivonat, abstract, tartalomjegyzék. A kari szabályzat (2026.02.02.) MI-nyilatkozatot nem említ — ellenőrizd az aktuális kari tájékoztatást. Fájlnév/méret: központi Diplomaleadó szabály.",
      "en": "Formal check on szelearning, final upload to szelearning + library Diplomaleadó, plus 1 bound copy. Content length BSc 40–55, MSc 55–70 pages. Bound order: cover, assignment sheet, confidentiality request, student declaration, kivonat, abstract, table of contents. The faculty regulation (2 Feb 2026) does not mention an AI declaration — check current faculty notice. Filename/size: central Diplomaleadó rules."
    }
  },
  {
    "id": "sze-kgk",
    "name": {
      "hu": "SZE KGK – Kautz Gyula Gazdaságtudományi Kar",
      "en": "SZE KGK – Kautz Gyula Faculty of Economics"
    },
    "source": "https://kgk.sze.hu/szakdolgozat-benyujtasa/",
    "checked": "2026-12-27",
    "maxSizeMB": null,
    "filenamePattern": "^[A-Z]+_[A-Z0-9]{6}\\.pdf$",
    "filenameExample": "KISSJOZSEF_XT3NG6.pdf",
    "filenameTemplate": "{name}_{neptun}.{ext}",
    "abstractMaxChars": null,
    "requiresAiDeclaration": null,
    "requiresOriginalityDeclaration": true,
    "requiresSearchable": true,
    "notes": {
      "hu": "Csak elektronikus benyújtás lib.sze.hu felületen, nyomtatott példányt nem kérnek; előzetes konzulensi jóváhagyás szükséges. 2026/27 ősz határidő: 2026.12.08. (keresztféléves MSc: 2026.11.24.). Terjedelem módszertani ajánlás (2024): BSc 30–50, MSc 40–60 oldal. MI-nyilatkozat kari elhelyezése a megnyitott oldalakon nem szerepel — ellenőrizd a karon. Fájlnév/méret: központi szabály.",
      "en": "Electronic submission only via lib.sze.hu, no printed copy; prior supervisor approval required. Autumn 2026/27 deadline was 8 Dec 2026 (cross-semester MSc 24 Nov 2026). Length per 2024 methodological recommendation: BSc 30–50, MSc 40–60 pages. AI-declaration placement not stated on pages opened — check with the faculty. Filename/size: central rules."
    }
  },
  {
    "id": "sze-ak",
    "name": {
      "hu": "SZE AK – Apáczai Csere János Pedagógiai, Humán- és Társadalomtudományi Kar",
      "en": "SZE AK – Apáczai Csere János Faculty of Pedagogy, Humanities and Social Sciences"
    },
    "source": "https://ak.sze.hu/dolgozatkesziteshez-es-zarovizsgahoz-kotelezo-dokumentumok",
    "checked": "2026-12-27",
    "maxSizeMB": null,
    "filenamePattern": "^[A-Z]+_[A-Z0-9]{6}\\.pdf$",
    "filenameExample": "KISSJOZSEF_XT3NG6.pdf",
    "filenameTemplate": "{name}_{neptun}.{ext}",
    "abstractMaxChars": null,
    "requiresAiDeclaration": true,
    "requiresOriginalityDeclaration": true,
    "requiresSearchable": true,
    "notes": {
      "hu": "Bekötési sorrend: borítólap, belső címlap, feladatkiíró lap, hallgatói nyilatkozat, MI-eszközök nyilatkozata, titkosítási kérelem/nyilatkozat. Feltöltés központi Diplomaleadó felületen; fájlnév/méret/absztrakt: központi szabály, illetve szakonként eltérhet.",
      "en": "Bound order: cover, inner title page, assignment sheet, student declaration, AI-tools declaration, confidentiality request/declaration. Upload via central Diplomaleadó; filename/size/abstract: central rules, may differ by programme."
    }
  },
  {
    "id": "sze-akmk",
    "name": {
      "hu": "SZE AKMK – Albert Kázmér Mosonmagyaróvári Kar",
      "en": "SZE AKMK – Albert Kázmér Faculty (Mosonmagyaróvár)"
    },
    "source": "https://ovarikar.sze.hu/zarovizsga",
    "checked": "2026-12-27",
    "maxSizeMB": null,
    "filenamePattern": "^[A-Z]+_[A-Z0-9]{6}\\.pdf$",
    "filenameExample": "KISSJOZSEF_XT3NG6.pdf",
    "filenameTemplate": "{name}_{neptun}.{ext}",
    "abstractMaxChars": null,
    "requiresAiDeclaration": true,
    "requiresOriginalityDeclaration": true,
    "requiresSearchable": true,
    "notes": {
      "hu": "Kötött példány nem kell; feltöltés lib.sze.hu Diplomaleadó felületen a záróvizsgáztató tanszékre. 2026/27-től MI-nyilatkozat kötelező melléklet. 2026/27 ősz feltöltési határidő: 2026.11.28. 23:59 (előrehozott: 2026.11.14. 23:59). Külön nyomtatott összefoglaló 5 példányban, 3–5 oldal. Fájlnév/méret: központi szabály.",
      "en": "No bound copy; upload via lib.sze.hu Diplomaleadó to the final-exam department. AI declaration is a mandatory attachment from 2026/27. Autumn 2026/27 upload deadline was 28 Nov 2026 23:59 (early: 14 Nov 2026 23:59). Separate printed summary in 5 copies, 3–5 pages. Filename/size: central rules."
    }
  },
  {
    "id": "szte-ttik",
    "name": {
      "hu": "SZTE TTIK – Informatikai Intézet (MODULO + CooSpace melléklet)",
      "en": "SZTE Faculty of Science and Informatics – Institute of Informatics (MODULO + CooSpace annex)"
    },
    "source": "http://sci.u-szeged.hu/hallgatoknak/hirdetmeny-mappa/hirdetmeny-vegzos",
    "checked": "2026-12-27",
    "maxSizeMB": null,
    "filenamePattern": null,
    "filenameExample": null,
    "filenameTemplate": null,
    "abstractMaxChars": null,
    "requiresAiDeclaration": null,
    "requiresOriginalityDeclaration": true,
    "requiresSearchable": null,
    "notes": {
      "hu": "A dolgozatot a MODULO-ba kell feltölteni és az illetékes tanszéken is le kell adni; informatika szakokon második elektronikus példány és a mellékletek (forráskód) a CooSpace záróvizsga-feladathoz kerülnek, 5 MB-os ZIP-korláttal. Terjedelem alapszakon 25–50, mesterszakon 30–60 oldal mellékletek nélkül, a tartalmi összefoglaló legfeljebb egy oldal 4–6 kulcsszóval. Őszi határidő 2026. december 19. 23:59 volt a Moduloban.",
      "en": "Upload the thesis to MODULO and also submit it to your department; informatics students add a second electronic copy plus annexes (source code) to the CooSpace final-exam task, with a 5 MB ZIP limit. Length is 25–50 pages (BSc) or 30–60 pages (MSc) excluding annexes, with a max one-page summary including 4–6 keywords. The autumn Modulo deadline was 19 Dec 2026, 23:59."
    }
  },
  {
    "id": "szte-btk",
    "name": {
      "hu": "SZTE BTK – Bölcsészet- és Társadalomtudományi Kar (MODULO)",
      "en": "SZTE Faculty of Humanities and Social Sciences (MODULO)"
    },
    "source": "https://arts.u-szeged.hu/hirek/tanulmanyi-hirek/teendok-hataridok-2026?objectParentFolderId=24892",
    "checked": "2026-12-27",
    "maxSizeMB": null,
    "filenamePattern": null,
    "filenameExample": null,
    "filenameTemplate": null,
    "abstractMaxChars": null,
    "requiresAiDeclaration": true,
    "requiresOriginalityDeclaration": true,
    "requiresSearchable": null,
    "notes": {
      "hu": "A szakdolgozatot PDF-ben a MODULO-ba kell feltölteni, és/vagy a tanszék által előírt módon a tanszékre is el kell juttatni; határidő-hosszabbítás nincs. A plágiumnyilatkozatot és az MI nyilatkozatot mindenki köteles a dolgozat elejére beilleszteni, kék tollal aláírva, beszkennelve. Fájlméret- és fájlnév-szabály a megnyitott kari oldalon nem szerepelt.",
      "en": "Upload the thesis as a PDF to MODULO and/or deliver it to your department as the department specifies; no deadline extension is possible. Everyone must insert both the plagiarism declaration and the AI declaration at the beginning of the thesis, signed in blue ink and scanned in. No file-size or filename rule was stated on the faculty page opened."
    }
  },
  {
    "id": "szte-ajtk",
    "name": {
      "hu": "SZTE ÁJTK – Állam- és Jogtudományi Kar (MODULO)",
      "en": "SZTE Faculty of Law and Political Sciences (MODULO)"
    },
    "source": "https://www.juris.u-szeged.hu/download.php?docID=147037",
    "checked": "2026-12-27",
    "maxSizeMB": null,
    "filenamePattern": "^SZD-[a-z]+-[A-Z0-9]{6}\\.pdf$",
    "filenameExample": "SZD-jog-XX2YY3.pdf",
    "filenameTemplate": "SZD-{programme}-{neptun}.{ext}",
    "abstractMaxChars": null,
    "requiresAiDeclaration": null,
    "requiresOriginalityDeclaration": null,
    "requiresSearchable": null,
    "notes": {
      "hu": "A szakdolgozat benyújtása kizárólag elektronikusan, PDF-ben történik a MODULO záróvizsga-jelentkezési űrlapra, a fájlnév kötelező mintája SZD-képzés-Neptunkód.pdf (pl. SZD-jog-XX2YY3.pdf), mellé az aláírt nyilatkozatot is PDF-ben kell feltölteni. A terjedelem legalább 80 000 betűhely, ez alatt a dolgozat érdemi vizsgálat nélkül elégtelen. A konzulensnek előzetesen e-mailben nyilatkoznia kell a benyújthatóságról.",
      "en": "Submission is electronic only: a PDF on the MODULO final-exam form named SZD-programme-Neptuncode.pdf (e.g. SZD-jog-XX2YY3.pdf), plus the signed declaration as a separate PDF. Minimum length is 80,000 character spaces; below that the thesis fails without merit review. Your supervisor must first declare by e-mail that the thesis is submittable."
    }
  },
  {
    "id": "szte-mk",
    "name": {
      "hu": "SZTE MK – Mérnöki Kar (MODULO)",
      "en": "SZTE Faculty of Engineering (MODULO)"
    },
    "source": "https://mk.u-szeged.hu/hallgatoknak-mk/zarovizsga/zarovizsga",
    "checked": "2026-12-27",
    "maxSizeMB": null,
    "filenamePattern": null,
    "filenameExample": null,
    "filenameTemplate": null,
    "abstractMaxChars": null,
    "requiresAiDeclaration": true,
    "requiresOriginalityDeclaration": false,
    "requiresSearchable": null,
    "notes": {
      "hu": "A dolgozatot PDF-ben a MODULO-ba kell feltölteni, csak a témavezető előzetes jóváhagyása után, késedelmes beadás nincs; aki most véd, egy spirálozott papírpéldányt és szinopszist is lead a titkárságon. A 2026/27/1 félévtől az MI-használatról szóló, saját kezűleg aláírt nyilatkozat a dolgozat része ugyanabban a PDF-ben, és ez váltja fel a korábbi saját munkáról szóló nyilatkozatot. Őszi feltöltési határidők: élelmiszermérnöki BSc november 5., többi BSc november 19., MSc december 10.",
      "en": "Upload the thesis as a PDF to MODULO only after your supervisor approves the final version; late submission is impossible, and students defending now also hand in a spiral-bound paper copy plus synopsis. From 2026/27 semester 1 the hand-signed AI-use declaration is part of the thesis in the same PDF and replaces the previous own-work declaration. Autumn upload deadlines were 5 Nov (food-engineering BSc), 19 Nov (other BSc) and 10 Dec (MSc)."
    }
  },
  {
    "id": "szte-etszk",
    "name": {
      "hu": "SZTE ETSZK – Egészségtudományi és Szociális Képzési Kar (MODULO)",
      "en": "SZTE Faculty of Health Sciences and Social Studies (MODULO)"
    },
    "source": "https://etszk.u-szeged.hu/hirek/etszk-2026-szeptember/etszk-zarovizsga",
    "checked": "2026-12-27",
    "maxSizeMB": 15,
    "filenamePattern": null,
    "filenameExample": null,
    "filenameTemplate": null,
    "abstractMaxChars": null,
    "requiresAiDeclaration": null,
    "requiresOriginalityDeclaration": null,
    "requiresSearchable": null,
    "notes": {
      "hu": "A dolgozat feltöltése a MODULO „Szakdolgozat leadás ETSZK” űrlapján történik, egy darab PDF fájl tölthető fel, legfeljebb 15 MB méretben. A kapcsolódó űrlapon nyilatkozni kell arról, hogy az elektronikus dolgozat tartalmilag és formailag megegyezik. A dolgozat adatait (magyar és angol cím, nyelv, tanszék, témavezető) a záróvizsga-jelentkezésen kell rögzíteni.",
      "en": "Upload the thesis on the MODULO \"Szakdolgozat leadás ETSZK\" form as a single PDF file of at most 15 MB. On the attached form you must declare that the electronic thesis matches in content and form. Thesis data (Hungarian and English title, language, department, supervisor) are recorded on the final-exam application."
    }
  },
  {
    "id": "generic",
    "name": {
      "hu": "Nemzetközi / bármely egyetem (általános ellenőrzés)",
      "en": "International / any university (general check)"
    },
    "source": null,
    "checked": null,
    "maxSizeMB": null,
    "filenamePattern": null,
    "filenameExample": null,
    "filenameTemplate": null,
    "abstractMaxChars": null,
    "requiresAiDeclaration": null,
    "requiresOriginalityDeclaration": null,
    "requiresSearchable": null,
    "notes": {
      "hu": "Általános csomagellenőrzés: fájlméret, jelszó, szövegréteg, oldalszám, nyilatkozat-keresés. A pontos kari szabályokat mindig ellenőrizd a saját karod oldalán.",
      "en": "General package check: file size, password, text layer, page count, declaration scan. Always confirm the exact faculty rules on your own faculty page."
    }
  }
];
