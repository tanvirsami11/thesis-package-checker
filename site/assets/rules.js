// Rule packs for the thesis submission-package checker.
// Issue: every Hungarian university/faculty publishes different upload rules
// (filename, size, declaration placement), and students only learn them from
// scattered PDFs. BME VIK/ÉMK do not even use Neptun for thesis upload.
// Use case: a final-year student picks their faculty pack and checks the exact
// package they are about to upload, in the browser, before the deadline.
// Every enforced rule below was read on an official university page on
// 2026-12-27 (source URL per pack). Anything not verified stays null and is
// shown as "check your faculty" — unknown is never treated as pass/zero.
window.RULE_PACKS = [
  {
    id: "elte-btk",
    name: { hu: "ELTE BTK (Bölcsészettudományi Kar) — Neptun", en: "ELTE BTK (Faculty of Humanities) — Neptun" },
    source: "http://btk.elte.hu/hallgatoi_tajekoztato_a_szakdolgozat_feltoltesenek_meneterol",
    checked: "2026-12-27",
    maxSizeMB: 200,
    filenamePattern: "^.+_[A-Za-z0-9]{6}_szd_\\d{4}_\\d{2}_[12]\\.(pdf|zip)$",
    filenameExample: "Fekete_Tibor_XCVRQ2_szd_2025_26_2.pdf",
    filenameTemplate: "{name}_{neptun}_szd_{year}_{sem}.{ext}",
    abstractMaxChars: 500,
    requiresAiDeclaration: true,
    requiresOriginalityDeclaration: null,
    requiresSearchable: null,
    notes: {
      hu: "ELTE BTK: 1 fájl (ZIP vagy PDF), max 200 MB, Neptun. Az AI-nyilatkozat a dolgozatban, a belső borító után, a tartalomjegyzék előtt kötelező — nélküle a szakdolgozat elutasításra kerül. Neptun kivonat max 500 karakter, 2–3 kulcsszó ajánlott. A fájlnévben a félév kódját a saját félévedre írd át.",
      en: "ELTE BTK: 1 file (ZIP or PDF), max 200 MB, Neptun. The AI declaration goes inside the thesis, after the inner cover, before the table of contents — without it the thesis is rejected. Neptun abstract max 500 characters, 2–3 keywords recommended. Put your own semester code in the filename."
    }
  },
  {
    id: "elte-ik",
    name: { hu: "ELTE IK (Informatikai Kar) — Neptun", en: "ELTE IK (Faculty of Informatics) — Neptun" },
    source: "https://inf.elte.hu/dstore/document/227252/The%20Thesis.pdf",
    checked: "2026-12-27",
    maxSizeMB: 200,
    filenamePattern: "^.+_[A-Za-z0-9]{6}_THESIS\\.(pdf|zip)$",
    filenameExample: "KISS_ANNA_ABC123_THESIS.pdf",
    filenameTemplate: "{name}_{neptun}_THESIS.{ext}",
    abstractMaxChars: 500,
    requiresAiDeclaration: true,
    requiresOriginalityDeclaration: null,
    requiresSearchable: null,
    notes: {
      hu: "ELTE IK: 1 fájl (PDF vagy ZIP), max 200 MB, Neptun. Az aláírt „Declaration on the Use of AI Tools” külön fájlként a ZIP-be kerül — hiánya esetén nincs értékelés. Neptun kivonat max 500 karakter. Határidő: dec. 1. / máj. 1. Jelszó csak engedélyezett titkos dolgozatnál.",
      en: "ELTE IK: 1 file (PDF or ZIP), max 200 MB, Neptun. The signed “Declaration on the Use of AI Tools” goes into the ZIP as a separate file — missing it means no evaluation. Neptun abstract max 500 characters. Deadlines: 1 Dec / 1 May. Password only for approved confidential theses."
    }
  },
  {
    id: "bme-vik",
    name: { hu: "BME VIK — Diplomaterv Portál (nem Neptun)", en: "BME VIK — Diplomaterv Portal (not Neptun)" },
    source: "https://vik.bme.hu/hallgatoknak/altalanos/mi-hasznalat-ajanlasok",
    checked: "2026-12-27",
    maxSizeMB: 15,
    filenamePattern: null,
    filenameExample: null,
    filenameTemplate: null,
    abstractMaxChars: null,
    requiresAiDeclaration: true,
    requiresOriginalityDeclaration: true,
    requiresSearchable: null,
    notes: {
      hu: "BME VIK: beadás a Diplomaterv Portálon, nem Neptunban. A dolgozat és a melléklet is max 15 MB. Az AI-nyilatkozat mindig kötelező (függelék), a témavezető nem menthet fel alóla; az önálló munkáról szóló nyilatkozat nélkül a dolgozat nem bírálható. HU+EN összefoglaló és kulcsszavak. Fájlnév-mintát nem találtunk hivatalos oldalon — ellenőrizd a tanszékeden.",
      en: "BME VIK: submission is on the Diplomaterv Portal, not Neptun. Thesis and attachment are each max 15 MB. The AI declaration is always required (appendix) and the supervisor cannot exempt you; without the own-work declaration the thesis cannot be reviewed. HU+EN summaries and keywords. No official filename pattern found — check with your department."
    }
  },
  {
    id: "bme-emk",
    name: { hu: "BME ÉMK (Építőmérnöki Kar) — edu.epito.bme.hu", en: "BME ÉMK (Civil Engineering) — edu.epito.bme.hu" },
    source: "https://edu.epito.bme.hu/local/coursepublicity/mod/resource/view.php?id=106959",
    checked: "2026-12-27",
    maxSizeMB: 50,
    filenamePattern: "^.+_[A-Za-z0-9]{6}_.+_(szakdolgozat|diplomamunka)\\.(pdf|zip)$",
    filenameExample: "Minta_Hallgato_NEPTUN_2026_27_2_szakdolgozat.pdf",
    filenameTemplate: "{name}_{neptun}_{year}_{sem}_szakdolgozat.{ext}",
    abstractMaxChars: null,
    requiresAiDeclaration: true,
    requiresOriginalityDeclaration: true,
    requiresSearchable: true,
    notes: {
      hu: "BME ÉMK: beadás az edu.epito.bme.hu oldalon, max 2 PDF, max 50 MB, kereshető (szerkeszthető) PDF kötelező. Oldalszám: BSc min. 50, MSc min. 70, max 110 (mellékletek nélkül). Összevont eredetiségi + AI hallgatói nyilatkozat. A ZIP kontra 2 PDF kérdése tanszékfüggő — ellenőrizd a tanszékeden.",
      en: "BME ÉMK: submission on edu.epito.bme.hu, max 2 PDFs, max 50 MB, searchable (editable) PDF required. Pages: BSc min 50, MSc min 70, max 110 (excl. appendices). Combined originality + AI student declaration. ZIP vs 2 PDFs is department-dependent — check with your department."
    }
  },
  {
    id: "corvinus-ir",
    name: { hu: "Corvinus — Neptun (IR BA 2026/27 szabályokkal)", en: "Corvinus — Neptun (IR BA 2026/27 rules)" },
    source: "https://www.uni-corvinus.hu/downloads/dh8b.10doxfd/ir-ba-thesis-guidelines-2026-2027.pdf",
    checked: "2026-12-27",
    maxSizeMB: null,
    filenamePattern: "^.+_[A-Za-z0-9]{6}_THESIS__?.+_\\d{4}\\.(pdf|zip)$",
    filenameExample: "SAMPLEMARCELL_KLMN34_THESIS__IEB_2024.pdf",
    filenameTemplate: "{name}_{neptun}_THESIS__{programme}_{year}.{ext}",
    abstractMaxChars: null,
    requiresAiDeclaration: true,
    requiresOriginalityDeclaration: true,
    requiresSearchable: null,
    notes: {
      hu: "Corvinus: Neptun, a szakdolgozat PDF-ben. Fájlnév: NÉV_NEPTUNKÓD_THESIS__SZAKKÓD_ÉV (a hivatalos példában dupla aláhúzás szerepel). AI- és önálló-munka nyilatkozat a Neptunban feltöltéskor, AI-nyilatkozat a dolgozatban a szak útmutatója szerint. IR BA: feltöltés 2027. máj. 3. 10:01 – máj. 14. 11:59, főszöveg 60 000–80 000 karakter. Méretkorlátot nem találtunk hivatalos oldalon — ellenőrizd a szakodnál.",
      en: "Corvinus: Neptun, thesis in PDF. Filename: NAME_NEPTUNCODE_THESIS__PROGRAMMECODE_YEAR (the official example has a double underscore). AI-use and own-work declarations in Neptun at upload, AI statement in the thesis per your programme guide. IR BA: upload 3 May 2027 10:01 – 14 May 2027 11:59, main body 60,000–80,000 characters. No official size limit found — check with your programme."
    }
  },
  {
    id: "generic",
    name: { hu: "Általános ellenőrzés (bármely egyetem)", en: "General check (any university)" },
    source: null,
    checked: null,
    maxSizeMB: null,
    filenamePattern: null,
    filenameExample: null,
    filenameTemplate: null,
    abstractMaxChars: null,
    requiresAiDeclaration: null,
    requiresOriginalityDeclaration: null,
    requiresSearchable: null,
    notes: {
      hu: "Általános csomagellenőrzés: fájlméret, jelszó, szövegréteg, oldalszám, nyilatkozat-keresés. A pontos kari szabályokat mindig ellenőrizd a saját karod oldalán.",
      en: "General package check: file size, password, text layer, page count, declaration scan. Always confirm the exact faculty rules on your own faculty page."
    }
  }
];
