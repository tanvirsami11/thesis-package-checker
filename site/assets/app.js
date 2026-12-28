// Thesis submission-package checker — all checks run locally in the browser.
// Issue: Neptun rejects packages for filename/size/declaration mistakes that
// students discover too late; uploading a thesis to a random server is a
// privacy problem, so files must never leave the device.
// Use case: drop the exact PDF/ZIP you will upload, get pass/warn/fail per
// rule for your university, fix the filename, download the renamed copy.
(function () {
  "use strict";

  var STR = {
    hu: {
      title: "Szakdolgozat-csomag ellenőrző",
      sub: "Ellenőrizd a Neptunba feltöltendő csomagot feltöltés előtt — fájlnév, méret, jelszó, szövegréteg, nyilatkozat. A fájlod nem hagyja el a böngésződet.",
      uni: "Egyetem / szabálycsomag",
      searchPh: "Keress egyetemre vagy karra — pl. PTE, SZTE, informatika…",
      packsWord: "szabálycsomag", allUnis: "Összes egyetem (53 csomag)", anyOther: "Más egyetem", noMatch: "Nincs találat — próbáld rövidebb kereséssel, vagy válaszd az általános ellenőrzést.",
      drop: "Húzd ide a szakdolgozat PDF-et vagy ZIP csomagot",
      dropOr: "vagy kattints a fájl kiválasztásához",
      privacy: "100% böngészőben fut. A fájlodat nem töltjük fel és nem tároljuk — csak egy névtelen számláló-jelzést küldünk, hogy mérjük, hány ellenőrzés történt.",
      builder: "Fájlnév-készítő",
      neptun: "Neptun-kód", name: "Név (ékezet nélkül)", year: "Tanév / év (pl. 2025_26 vagy 2027)", sem: "Félév (1 vagy 2)", programme: "Szak kódja (Corvinus, pl. IEB)",
      builtName: "Javasolt fájlnév",
      downloadRenamed: "Letöltés javított fájlnévvel",
      abstract: "Absztrakt / kulcsszavak hossza",
      abstractPh: "Illeszd be ide az absztraktot vagy a kulcsszavakat…",
      chars: "karakter",
      report: "Ellenőrzési eredmény",
      noFile: "Még nincs fájl kiválasztva.",
      pass: "Rendben", warn: "Figyelj", fail: "Hiba", unknown: "Ismeretlen — ellenőrizd a karodon",
      priceTitle: "Teljes csomag-javítás: 1 490 Ft (~$4.50) egyszeri",
      priceText: "A teljes jelentés + kész, helyes nevű csomag egyben. Induláskor e-mailben értesítünk — írj nekünk, ha kéred.",
      priceBtn: "Fizetek és kérem a javítást",
      disclaimer: "Ez egy független segédeszköz, nem az egyetem hivatalos oldala. A szabályok karonként eltérhetnek és változhatnak — a végső ellenőrzés mindig a saját karod hivatalos tájékoztatója. A forrásokat és az ellenőrzés dátumát minden szabálycsomagnál feltüntetjük.",
      source: "Forrás", checked: "ellenőrizve",
      f_format: "Fájlformátum", f_size: "Fájlméret", f_filename: "Fájlnév", f_password: "Jelszó / titkosítás",
      f_text: "Szövegréteg (kereshető PDF)", f_pages: "Oldalszám", f_ai: "AI-használati nyilatkozat",
      f_orig: "Eredetiségi / plágiumnyilatkozat", f_zip: "ZIP tartalma", f_abstract: "Absztrakt hossza",
      d_pdf: "PDF fájl", d_zip: "ZIP csomag", d_other: "Nem PDF vagy ZIP — a legtöbb kar csak ezeket fogadja el.",
      d_sizeOk: "A kari méretkorlát alatt van.", d_sizeBig: "Meghaladja a kari méretkorlátot",
      d_sizeUnknown: "Ehhez a csomaghoz nincs ellenőrzött méretkorlát — vesd össze a kari tájékoztatóval.",
      d_nameOk: "Illeszkedik a kari fájlnév-mintához.", d_nameBad: "Nem illeszkedik a várt mintához",
      d_nameSpaces: "Szóköz vagy ékezet van a fájlnévben — sok rendszer ezt elutasítja vagy átírja.",
      d_nameClean: "Nincs szóköz/ékezet a fájlnévben.",
      d_pwYes: "A PDF titkosított/jelszavas — a Neptun és a bírálók nem tudják megnyitni.",
      d_pwNo: "Nincs jelszó/titkosítás.",
      d_textYes: "Van beágyazott szövegréteg (kereshető, másolható).",
      d_textNo: "Nem találtunk szövegréteget — szkennelt képnek tűnik; sok kar kereshető PDF-et kér.",
      d_pages: "oldal (becslés a PDF szerkezetéből)",
      d_declFound: "Találtunk nyilatkozatra utaló szöveget a dokumentumban.",
      d_declMissing: "Nem találtunk nyilatkozatra utaló szöveget. Ha a karod kötelezővé teszi, a hiány elutasítást okozhat.",
      d_declInfo: "Keresés eredménye tájékoztató jellegű — a kötelezőséget a kari szabály dönti el.",
      d_zipList: "fájl a csomagban", d_zipNoPdf: "Nincs PDF a ZIP-ben — a szakdolgozatnak általában PDF-ként kell benne lennie.",
      d_zipNested: "ZIP van a ZIP-ben — bontsd ki, a belső csomagot sok rendszer nem nyitja meg.",
      d_absOk: "A korlát alatt van.", d_absBig: "Meghaladja a korlátot — a Neptun mező levághatja vagy hibát adhat.",
      summaryOk: "A csomag átment az ellenőrzött szabályokon. Feltöltés előtt még vesd össze a kari tájékoztatóval.",
      summaryBad: "Van javítanivaló feltöltés előtt — nézd át a piros/sárga sorokat.",
      free: "Ingyenes ellenőrzés · regisztráció nélkül"
    },
    en: {
      title: "Thesis Package Checker",
      sub: "Check your thesis upload package before you submit to Neptun or your faculty portal — filename, size, password, text layer, declarations. Your file never leaves your browser.",
      uni: "University / rule pack",
      searchPh: "Search university or faculty — e.g. PTE, SZTE, informatics…",
      packsWord: "rule packs", allUnis: "All universities (53 packs)", anyOther: "Any other university", noMatch: "No match — try a shorter search, or pick the general check.",
      drop: "Drop your thesis PDF or ZIP package here",
      dropOr: "or click to choose a file",
      privacy: "Runs 100% in your browser. Your file is never uploaded or stored — we only send an anonymous counter ping so we can measure how many checks happen.",
      builder: "Filename builder",
      neptun: "Neptun code", name: "Name (no accents)", year: "Academic year / year (e.g. 2025_26 or 2027)", sem: "Semester (1 or 2)", programme: "Programme code (Corvinus, e.g. IEB)",
      builtName: "Suggested filename",
      downloadRenamed: "Download with fixed filename",
      abstract: "Abstract / keywords length",
      abstractPh: "Paste your abstract or keywords here…",
      chars: "characters",
      report: "Check result",
      noFile: "No file selected yet.",
      pass: "OK", warn: "Check", fail: "Problem", unknown: "Unknown — check your faculty",
      priceTitle: "Full package fix: 1,490 Ft (~$4.50) one-time",
      priceText: "Full report + ready-to-upload package with correct names. Pay securely on Gumroad, then email your package to hello@danubeledger.com — fixed package back within 2 business days.",
      priceBtn: "Pay and get my package fixed",
      disclaimer: "This is an independent helper tool, not an official university page. Rules differ by faculty and can change — your own faculty's official guide is always the final word. Every rule pack shows its source and checked date.",
      source: "Source", checked: "checked",
      f_format: "File format", f_size: "File size", f_filename: "Filename", f_password: "Password / encryption",
      f_text: "Text layer (searchable PDF)", f_pages: "Page count", f_ai: "AI-use declaration",
      f_orig: "Originality / plagiarism declaration", f_zip: "ZIP contents", f_abstract: "Abstract length",
      d_pdf: "PDF file", d_zip: "ZIP package", d_other: "Not PDF or ZIP — most faculties only accept those.",
      d_sizeOk: "Under the faculty size limit.", d_sizeBig: "Over the faculty size limit",
      d_sizeUnknown: "No verified size limit for this pack — compare with your faculty guide.",
      d_nameOk: "Matches the faculty filename pattern.", d_nameBad: "Does not match the expected pattern",
      d_nameSpaces: "Filename contains spaces or accents — many systems reject or rewrite those.",
      d_nameClean: "No spaces/accents in the filename.",
      d_pwYes: "The PDF is encrypted/password-protected — Neptun and reviewers cannot open it.",
      d_pwNo: "No password/encryption.",
      d_textYes: "Embedded text layer found (searchable, copyable).",
      d_textNo: "No text layer found — looks like scanned images; many faculties require searchable PDF.",
      d_pages: "pages (estimated from PDF structure)",
      d_declFound: "Declaration-like text found in the document.",
      d_declMissing: "No declaration-like text found. If your faculty requires it, missing it can mean rejection.",
      d_declInfo: "Scan result is indicative — your faculty rule decides whether it is required.",
      d_zipList: "files in the package", d_zipNoPdf: "No PDF inside the ZIP — the thesis usually must be a PDF inside.",
      d_zipNested: "ZIP inside ZIP — unpack it; many systems will not open the inner package.",
      d_absOk: "Under the limit.", d_absBig: "Over the limit — the Neptun field may truncate it or error.",
      summaryOk: "Package passed the verified rules. Still compare with your faculty guide before uploading.",
      summaryBad: "Fix the red/yellow rows before uploading.",
      free: "Free check · no sign-up"
    }
  };

  var lang = (new URLSearchParams(location.search).get("lang") ||
    localStorage.getItem("tpc-lang") || (navigator.language || "hu").slice(0, 2));
  if (lang !== "hu" && lang !== "en") lang = "hu";
  var t = STR[lang];
  var packs = window.RULE_PACKS || [];
  var currentFile = null, lastResults = [];

  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function fmtMB(bytes) { return (bytes / 1048576).toFixed(2) + " MB"; }

  function applyLang() {
    document.documentElement.lang = lang;
    document.title = t.title + " — Danube Ledger";
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n"); if (t[k]) el.textContent = t[k];
    });
    document.querySelectorAll("[data-i18n-ph]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-ph"); if (t[k]) el.placeholder = t[k];
    });
    $("langHu").classList.toggle("active", lang === "hu");
    $("langEn").classList.toggle("active", lang === "en");
    fillPacks(); updateBuilder(); updateAbstract();
    if (currentFile) runChecks(currentFile);
  }

  // Search filter: 53 packs are too many for a plain dropdown, so typing
  // narrows the visible list (name in both languages + pack id, accent-free).
  function norm(s) { return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); }
  function fillPacks() {
    var sel = $("pack"), keep = sel.value || new URLSearchParams(location.search).get("pack");
    var q = norm($("packSearch") ? $("packSearch").value : "");
    sel.innerHTML = "";
    var shown = 0;
    packs.forEach(function (p) {
      var hay = norm(p.id + " " + (p.name.hu || "") + " " + (p.name.en || ""));
      if (q && hay.indexOf(q) === -1) return;
      var o = document.createElement("option");
      o.value = p.id; o.textContent = p.name[lang] || p.name.hu;
      sel.appendChild(o); shown++;
    });
    if (!shown) {
      var o2 = document.createElement("option");
      o2.value = "generic"; o2.textContent = t.noMatch;
      sel.appendChild(o2);
    }
    if (keep && sel.querySelector('option[value="' + keep + '"]')) sel.value = keep;
    else if (sel.options.length) sel.selectedIndex = 0;
    if ($("packCount")) $("packCount").textContent = shown + " / " + packs.length + " " + t.packsWord;
    packNote();
  }
  function pack() {
    var id = $("pack").value;
    for (var i = 0; i < packs.length; i++) if (packs[i].id === id) return packs[i];
    return packs[0];
  }
  function packNote() {
    var p = pack(); if (!p) return;
    var html = esc((p.notes && (p.notes[lang] || p.notes.hu)) || "");
    if (p.source) html += ' <a href="' + esc(p.source) + '" rel="noopener" target="_blank">' +
      esc(t.source) + "</a>" + (p.checked ? " · " + esc(t.checked) + " " + esc(p.checked) : "");
    $("packNote").innerHTML = html;
    $("builderBox").style.display = p.filenameTemplate ? "" : "none";
  }

  // ---- filename builder -------------------------------------------------
  function cleanName(s) {
    return (s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/[^A-Za-z0-9]+/g, "_").replace(/^_+|_+$/g, "");
  }
  function builtFilename() {
    var p = pack(); if (!p || !p.filenameTemplate || !currentFile) return null;
    var ext = (currentFile.name.split(".").pop() || "pdf").toLowerCase();
    return p.filenameTemplate
      .replace("{neptun}", cleanName($("inNeptun").value).toUpperCase() || "NEPTUNKOD")
      .replace("{name}", cleanName($("inName").value) || "Nev")
      .replace("{year}", cleanName($("inYear").value) || "2025_26")
      .replace("{sem}", cleanName($("inSem").value) || "2")
      .replace("{programme}", cleanName($("inProgramme").value).toUpperCase() || "SZAK")
      .replace("{ext}", ext);
  }
  function updateBuilder() {
    var n = builtFilename();
    $("builtName").textContent = n || "—";
    $("dlRenamed").disabled = !n;
  }

  // ---- PDF inspection (no library, bytes only) --------------------------
  function bytesToLatin1(buf) {
    var out = "", chunk = 0x8000, u8 = new Uint8Array(buf);
    for (var i = 0; i < u8.length; i += chunk)
      out += String.fromCharCode.apply(null, u8.subarray(i, i + chunk));
    return out;
  }
  function inflate(data) {
    // PDF FlateDecode is zlib; DecompressionStream('deflate') handles it.
    if (typeof DecompressionStream === "undefined") return Promise.resolve(null);
    try {
      var ds = new DecompressionStream("deflate");
      var stream = new Blob([data]).stream().pipeThrough(ds);
      return new Response(stream).arrayBuffer().catch(function () { return null; });
    } catch (e) { return Promise.resolve(null); }
  }
  function extractPdfText(raw, buf) {
    // Pull text-showing strings from (possibly compressed) content streams.
    var jobs = [], idx = 0;
    while (true) {
      var s = raw.indexOf("stream", idx); if (s < 0) break;
      var start = s + 6;
      if (raw[start] === "\r") start++;
      if (raw[start] === "\n") start++;
      var e = raw.indexOf("endstream", start); if (e < 0) break;
      var dict = raw.slice(Math.max(0, s - 400), s);
      var data = buf.slice(start, e);
      if (/FlateDecode/.test(dict)) jobs.push(inflate(data));
      else jobs.push(Promise.resolve(data));
      idx = e + 9;
      if (jobs.length > 400) break;
    }
    return Promise.all(jobs).then(function (parts) {
      var text = "";
      parts.forEach(function (part) {
        if (!part) return;
        var s = bytesToLatin1(part);
        var m, re = /\((?:\\.|[^()\\])*\)\s*(?:Tj|TJ|'|")/g;
        while ((m = re.exec(s))) text += m[0] + " ";
        var re2 = /<([0-9A-Fa-f\s]{4,})>\s*Tj/g;
        while ((m = re2.exec(s))) {
          var hex = m[1].replace(/\s/g, ""), str = "";
          for (var i = 0; i + 3 < hex.length; i += 4) {
            var code = parseInt(hex.substr(i, 4), 16);
            if (code > 31 && code < 0xD800) str += String.fromCharCode(code);
          }
          text += str + " ";
        }
        if (text.length > 400000) return;
      });
      return text;
    });
  }
  var AI_WORDS = ["mesterséges intelligencia", "mesterse\u0301ges intelligencia", "artificial intelligence",
    "ai-használat", "ai hasznalat", "ai-use", "ai use declaration", "generatív", "generativ",
    "chatgpt", "nyilatkozat az ai", "ai nyilatkozat", "mesterseges intelligencia",
    "ai-eszkoz", "ai eszkoz", "generativ mesterseges"];
  var ORIG_WORDS = ["eredetiségi nyilatkozat", "eredetisegi nyilatkozat", "originality declaration",
    "plágium", "plagium", "saját munkám", "sajat munkam", "önálló munkám", "onallo munkam",
    "declaration of originality", "i declare that"];
  function containsAny(hay, needles) {
    var low = hay.toLowerCase();
    return needles.some(function (n) { return low.indexOf(n) >= 0; });
  }

  // ---- ZIP listing (central directory only) ------------------------------
  function listZip(buf) {
    var u8 = new Uint8Array(buf), dv = new DataView(buf);
    for (var i = u8.length - 22; i >= 0 && i > u8.length - 66000; i--) {
      if (dv.getUint32(i, true) === 0x06054b50) {
        var count = dv.getUint16(i + 10, true), off = dv.getUint32(i + 16, true), names = [];
        for (var n = 0; n < count && off + 46 <= u8.length; n++) {
          if (dv.getUint32(off, true) !== 0x02014b50) break;
          var nameLen = dv.getUint16(off + 28, true),
              extraLen = dv.getUint16(off + 30, true),
              commentLen = dv.getUint16(off + 32, true),
              size = dv.getUint32(off + 24, true);
          names.push({ name: bytesToLatin1(buf.slice(off + 46, off + 46 + nameLen)), size: size });
          off += 46 + nameLen + extraLen + commentLen;
        }
        return names;
      }
    }
    return null;
  }

  // ---- checks -------------------------------------------------------------
  function row(status, label, detail) {
    return { status: status, label: label, detail: detail };
  }
  function runChecks(file) {
    currentFile = file;
    var p = pack(), ext = (file.name.split(".").pop() || "").toLowerCase();
    var results = [];
    results.push(row(
      (ext === "pdf" || ext === "zip") ? "pass" : "fail",
      t.f_format, ext === "pdf" ? t.d_pdf : ext === "zip" ? t.d_zip : t.d_other));

    if (p.maxSizeMB) {
      var over = file.size > p.maxSizeMB * 1048576;
      results.push(row(over ? "fail" : "pass", t.f_size,
        fmtMB(file.size) + " / " + p.maxSizeMB + " MB — " + (over ? t.d_sizeBig + "." : t.d_sizeOk)));
    } else {
      results.push(row("unknown", t.f_size, fmtMB(file.size) + " — " + t.d_sizeUnknown));
    }

    if (p.filenamePattern) {
      var okName = new RegExp(p.filenamePattern, "i").test(file.name);
      results.push(row(okName ? "pass" : "fail", t.f_filename,
        file.name + " — " + (okName ? t.d_nameOk :
          t.d_nameBad + (p.filenameExample ? " (" + p.filenameExample + ")" : "") + ".")));
    } else {
      var messy = /[\s\u00C0-\u024F]/.test(file.name);
      results.push(row(messy ? "warn" : "pass", t.f_filename,
        file.name + " — " + (messy ? t.d_nameSpaces : t.d_nameClean)));
    }

    file.arrayBuffer().then(function (buf) {
      if (ext === "zip") {
        var entries = listZip(buf) || [];
        var names = entries.map(function (e) { return e.name; });
        var hasPdf = names.some(function (n) { return /\.pdf$/i.test(n); });
        var nested = names.some(function (n) { return /\.zip$/i.test(n); });
        results.push(row(hasPdf ? "pass" : "fail", t.f_zip,
          entries.length + " " + t.d_zipList + ": " + names.slice(0, 12).join(", ") +
          (hasPdf ? "" : " — " + t.d_zipNoPdf)));
        if (nested) results.push(row("warn", t.f_zip, t.d_zipNested));
        render(results); updateBuilder();
        return;
      }
      if (ext !== "pdf") { render(results); updateBuilder(); return; }

      var raw = bytesToLatin1(buf);
      var encrypted = /\/Encrypt\b/.test(raw);
      results.push(row(encrypted ? "fail" : "pass", t.f_password,
        encrypted ? t.d_pwYes : t.d_pwNo));
      var pageCount = (raw.match(/\/Type\s*\/Page(?![s\w])/g) || []).length;
      if (pageCount) results.push(row("pass", t.f_pages, pageCount + " " + t.d_pages));

      extractPdfText(raw, buf).then(function (text) {
        var hasText = text.replace(/[^A-Za-zÀ-ž]/g, "").length > 200;
        results.push(row(hasText ? "pass" : (p.requiresSearchable ? "fail" : "warn"), t.f_text,
          hasText ? t.d_textYes : t.d_textNo));
        [["f_ai", AI_WORDS, p.requiresAiDeclaration],
         ["f_orig", ORIG_WORDS, p.requiresOriginalityDeclaration]].forEach(function (cfg) {
          var found = containsAny(text, cfg[1]);
          var required = cfg[2];
          var status = found ? "pass" : required ? "fail" : required === false ? "pass" : "unknown";
          results.push(row(status, t[cfg[0]],
            (found ? t.d_declFound : t.d_declMissing) +
            (required === null || required === undefined ? " " + t.d_declInfo : "")));
        });
        render(results); updateBuilder();
      });
    });
  }

  function render(results) {
    lastResults = results;
    var bad = results.some(function (r) { return r.status === "fail" || r.status === "warn"; });
    var html = '<p class="summary ' + (bad ? "bad" : "ok") + '">' +
      esc(bad ? t.summaryBad : t.summaryOk) + "</p>";
    results.forEach(function (r) {
      html += '<div class="row"><span class="badge ' + r.status + '">' + esc(t[r.status]) +
        '</span><div><strong>' + esc(r.label) + '</strong><div class="detail">' +
        esc(r.detail) + "</div></div></div>";
    });
    $("results").innerHTML = html;
    $("reportBox").style.display = "";
    // Measurement: count a completed check without sending any file data.
    try { navigator.sendBeacon && navigator.sendBeacon("/ping/check-done", "1"); } catch (e) {}
  }

  function updateAbstract() {
    var v = $("abstract").value, p = pack();
    var max = p && p.abstractMaxChars;
    var over = max ? v.length > max : false;
    $("abstractCount").textContent = max
      ? v.length + " / " + max + " " + t.chars + (v.length ? " — " + (over ? t.d_absBig : t.d_absOk) : "")
      : v.length + " " + t.chars;
    $("abstractCount").className = "detail" + (over ? " over" : "");
  }

  // ---- wiring -------------------------------------------------------------
  $("langHu").onclick = function () { lang = "hu"; t = STR.hu; localStorage.setItem("tpc-lang", lang); applyLang(); };
  $("langEn").onclick = function () { lang = "en"; t = STR.en; localStorage.setItem("tpc-lang", lang); applyLang(); };
  $("packSearch").oninput = function () { fillPacks(); };
  $("pack").onchange = function () { packNote(); updateBuilder(); updateAbstract(); if (currentFile) runChecks(currentFile); };
  ["inNeptun", "inName", "inYear", "inSem", "inProgramme"].forEach(function (id) { $(id).oninput = updateBuilder; });
  $("abstract").oninput = updateAbstract;
  var drop = $("drop"), input = $("file");
  drop.onclick = function () { input.click(); };
  input.onchange = function () { if (input.files[0]) runChecks(input.files[0]); };
  ["dragover", "dragenter"].forEach(function (ev) {
    drop.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.add("over"); });
  });
  ["dragleave", "drop"].forEach(function (ev) {
    drop.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.remove("over"); });
  });
  drop.addEventListener("drop", function (e) {
    var f = e.dataTransfer.files[0]; if (f) runChecks(f);
  });
  $("dlRenamed").onclick = function () {
    var n = builtFilename(); if (!n || !currentFile) return;
    var a = document.createElement("a");
    a.href = URL.createObjectURL(currentFile); a.download = n; a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
  };

  applyLang();
})();
