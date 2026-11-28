# TODO — mab-modules (Magento 2 Extensions Suite)

**Project:** mab-modules — Magento 2 extension suite for enterprise integrations
**Status:** 🟡 Active
**Last updated:** 2026-10-25
**Progress:** 0/8 done

## Tasks
- [ ] **Audit extension inventory** — list all extensions in `app/code/`, document purpose and compatibility (Magento 2.4.x)
- [ ] **Add README.md** — document suite architecture, installation, and per-extension config
- [ ] **CI/CD pipeline** — GitHub Actions for static analysis (PHPStan, PHP_CodeSniffer), unit tests, and package build
- [ ] **Composer package** — ensure `composer.json` exposes proper autoload and version constraints
- [ ] **Changelog** — consolidate per-extension changelogs into root `CHANGELOG.md`

### SEO & PageSpeed (NEW 2026-10-10 — crawlseo integration)
- [ ] **Deploy crawlseo locally** (Priority: Medium) — self-host for agentic auditing of any Magento storefronts using these extensions.
  - Commands: `git clone https://github.com/crawlseo/crawlseo.git && cd crawlseo && cp .env.example .env && docker compose up -d`
  - Configure: `DATABASE_URL`, `NEXTAUTH_SECRET`, `GOOGLE_CLIENT_ID/SECRET`, `NEXTAUTH_URL=http://localhost:3000`
- [ ] **Audit Magento storefronts using extensions** (Priority: Medium) — crawlseo can audit LCP/CLS/INP on category/product/checkout pages where extensions render.
- [ ] **Validate structured data** (Priority: Low) — ensure extensions output proper Product/Offer/Breadcrumb schema for rich results.

## Notes
- This is the canonical copy (not a duplicate like `Mab Project\Nexus-ERP` was)
- Extensions target Magento 2.4.x with PHP 8.1+