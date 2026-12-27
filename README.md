# Thesis Package Checker — Szakdolgozat-csomag ellenőrző

In-browser checker for Hungarian university thesis submission packages
(HU+EN), live at https://thesis.danubeledger.com/ (Danube Ledger).

**Issue:** every faculty publishes different upload rules — filename pattern,
size limit, where the AI-use declaration goes — in scattered PDFs, and
students discover mistakes at the deadline. BME VIK/ÉMK do not even use
Neptun for thesis upload.

**Use case:** a final-year student picks their faculty rule pack, drops the
exact PDF/ZIP they are about to upload, and gets pass/warn/fail per rule
before submitting. Files never leave the browser; only an anonymous counter
ping (`/ping/check-done`, no file data) measures completed checks.

## Rule packs (verified on official pages, 2026-12-27)

- ELTE BTK — 1 file ZIP/PDF, 200 MB, AI declaration inside thesis, abstract ≤500 chars
- ELTE IK — 1 file PDF/ZIP, 200 MB, signed AI declaration separate file in ZIP
- BME VIK — Diplomaterv Portál (not Neptun), thesis+attachment each ≤15 MB
- BME ÉMK — edu.epito.bme.hu, max 2 PDFs, 50 MB, searchable PDF required
- Corvinus (IR BA 2026/27) — Neptun PDF, filename pattern, declarations in Neptun
- Generic — size/password/text-layer/declaration scan for any university

Unverified rules stay `null` in `site/assets/rules.js` and are shown as
"check your faculty" — unknown is never treated as pass. Each pack carries
its official source URL and checked date.

## Test frame

$0 test started 27 Dec 2026. Price shown: 1,490 Ft one-time full package
fix (interest via hello@danubeledger.com; checkout not yet enabled).
Stop-active-work line: <300 impressions in 30 days, or 100 checks with 0 payers
— that means stop active work/spend only; the site stays live as-is at $0,
indexed, never deleted/unpublished (Tanvir, 27 Dec 2026: time now buys a
chance to grow; money only where growth is proven by numbers first).
Scale/take-care line: 2,000+ impressions, 100+ checks, 5+ payers.
Checkpoint 26 Jan 2027;
main deadline season Apr–May 2027.

## Deploy

Static `site/`, Cloudflare Pages Direct Upload (project
`thesis-package-checker`), custom domain thesis.danubeledger.com.
Redeploy = upload a fresh zip of `site/` contents to the same project.
