# Roadmap

## Phase 0: Foundation ✅
- [x] Pick the landing page design (direction A3, Sea mist palette)
- [x] Astro scaffold with content-as-data collections
- [x] Landing page, case-study pages, dashboard and content hub shells
- [x] GitHub repo: dikshakishoremba/DikshaProductLab

## Phase 1: Real content (make it publishable)
- [x] Profile photo and cover photo in `public/` and `profile.json`
- [ ] `public/resume.pdf`
- [ ] Replace every `[PLACEHOLDER]` (metrics on the three case studies first)
- [ ] Final headline wording
- [ ] LinkedIn and email links in `profile.json`
- [ ] Write the three case-study pages properly

## Phase 2: Go live
- [x] Live on Firebase Hosting: https://dikshaproductlab.web.app
- [x] Automatic deploys from GitHub on every push to `main` (`.github/workflows/firebase-hosting-merge.yml` + `FIREBASE_SERVICE_ACCOUNT_DIKSHAPRODUCTLAB` secret)
- [x] Site address: https://dikshaproductlab.web.app (no custom domain)
- [ ] Analytics (Google Analytics for Firebase, optional)
- [ ] Decide repo visibility (currently public)

## Phase 3: Unfold the sections
- [ ] Problem-solving dashboard: first 3 real entries
- [ ] Content hub: first YouTube video / LinkedIn posts
- [ ] Resume section fed from the Neo4j work repository (pulled at build time, never queried from the browser)

## Phase 4: Polish
- [ ] Social share image (Open Graph)
- [ ] Self-host fonts
- [ ] Accessibility and Lighthouse pass
