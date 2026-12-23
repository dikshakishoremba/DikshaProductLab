# Decision log

Short records of why the site is built the way it is. Add new decisions at the bottom.

## 001: Content lives in data files, not in the HTML
**Date:** 2026-12-12
**Decision:** Every fact on the site (profile, proof stats, projects, dashboard entries, media) lives in `src/data/` or `src/content/` and is validated by a schema. Pages only render it.
**Why:** The site should stay up to date with minimal effort. Updating means editing one file, and the build catches mistakes.
**Trade-off:** A little more setup than a single HTML page.

## 002: Astro static site
**Date:** 2026-12-12
**Decision:** Build with Astro and output a fully static site.
**Why:** It's built around content collections, ships almost no JavaScript (fast first impression), and can later pull data from an API at build time.
**Alternatives considered:** Plain HTML (no content model), Next.js (more than a portfolio needs).

## 003: Host on Cloudflare Pages
**Date:** 2026-12-12
**Decision:** GitHub repo connected to Cloudflare Pages on the free plan.
**Why:** $0 hosting with unlimited bandwidth, automatic deploys on every push (no GitHub Actions to learn yet), free analytics, and Workers available later as a secure proxy for the Neo4j data.
**Alternatives considered:** GitHub Pages, Netlify, Vercel (all viable free tiers).

## 004: Landing page design A3 (Sea mist)
**Date:** 2026-12-12
**Decision:** Editorial layout (direction A) in the Sea mist palette.
**Why:** Calm, approachable and readable for hiring managers, with the proof stats visible within the first screen.
**Note:** The palette's teal is deepened to `#3F6E6B` for buttons so white text passes contrast.

## 005: Host on Firebase Hosting instead of Cloudflare Pages
**Date:** 2026-12-19
**Decision:** Host on Firebase Hosting (Google Cloud), free Spark plan, project `dikshaproductlab`. Supersedes 003.
**Why:** Keeps hosting in the Google Cloud account Dee chose; static hosting with free SSL and custom domains at $0.
**Trade-off:** Automatic deploys need a GitHub Action with a service-account secret (Cloudflare did this without setup), and free data transfer is capped (plenty for a portfolio).

## 006: No custom domain; the site lives at dikshaproductlab.web.app
**Date:** 2026-12-22
**Decision:** Use the free Firebase address https://dikshaproductlab.web.app as the site's only address. No productwithdiksha.com domain.
**Why:** Dee's choice; keeps hosting at $0 with nothing to renew.
