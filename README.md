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

53 packs covering all Hungarian universities, PTE first (Tanvir's institute):
PTE TTK/KTK/BTK/MIK, ELTE BTK/IK, BME VIK/ÉMK, Corvinus IR, BGE, DE, DUE,
EKE, KJE, KRE BTK, MATE, ME (verification pending — official pages
unreachable), METU, Milton Friedman, NJE, NYE, ÓE, PE, PPKE BTK, SE, SOE,
SZE, SZTE, plus an international/any-university general check. Many
faculties do not use Neptun (SZTE Modulo, DE DEA, SZE library portal, ÓE
Diplomamunka Portál, BGE Moodle/CoSpace, BME portals) — packs are labelled
by their real portal. Full list: https://thesis.danubeledger.com/universities/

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
