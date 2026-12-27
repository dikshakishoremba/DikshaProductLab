# DikshaProductLab

Diksha Kishore's portfolio site. The landing page introduces me, and the portfolio, problem-solving dashboard and content hub branch off from it.

**Stack:** [Astro](https://astro.build) (static site) → GitHub → Firebase Hosting on Google Cloud (free Spark plan). The only running cost is the domain.

## How it works: content is data

Pages never hold hard-coded facts. They render whatever is in these files, so **updating the site means editing content, not HTML**.

| What you want to change | Edit this | Shows up on |
|---|---|---|
| Name, headline, tagline, About text, the 4 proof stats, links | `src/data/profile.json` | Landing page, header, footer |
| Add or edit a case study | one `.md` file per project in `src/content/projects/` | Landing cards (`featured: true`), `/work`, `/work/<file-name>` |
| Thumbnail or demo video on a project | put files in `public/projects/<name>/`, then add `thumbnail: /projects/<name>/thumbnail.jpg` (16:9) and optionally `video: /projects/<name>/promo.mp4` to the project's front matter | Card image + ▶ badge; video player on the case-study page |
| Add a project to the All projects page | add an entry to `src/data/apps.json`: `name`, `summary` and `status` (`live`, `building` or `coming soon`), plus `openUrl`, `codeUrl`, `caseStudy` and `image` when you have them | `/projects` |
| Add a problem to the dashboard | copy `src/content/problems/example-problem.md`, set `draft: false` | `/dashboard` |
| Add a video or post | add an entry to `src/data/media.json` with `draft: false` | `/content` |
| Colors and fonts | the variables at the top of `src/styles/global.css` | Everywhere |
| Profile photo | put the image in `public/` and set `"photo"` in `profile.json` | Hero |
| Cover photo | put the image in `public/` and set `"cover"` (and `"coverAlt"`) in `profile.json`; set `"cover": ""` to hide it | Wide band above About |
| Social share image | `"shareImage"` in `profile.json` (1200×630) | Link previews on LinkedIn etc. |
| Resume | put the PDF at `public/resume.pdf` | Resume buttons |

Every file is checked against a schema (`src/content.config.ts`, `src/lib/profile.ts`). If a field is missing or misspelled, the build fails with a clear message instead of publishing a broken page.

Placeholders in `[SQUARE BRACKETS]` still need real content.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:4321, updates live as you edit
npm run build      # production build into dist/
npm run preview    # serve the production build
```

## Deploy (Firebase Hosting, Google Cloud)

Live at **https://dikshaproductlab.web.app** (Firebase project `dikshaproductlab`, free Spark plan).

- **Manual deploy (fallback)** from Cloud Shell, inside the repo: `gcloud config set project dikshaproductlab && git pull && npm run build && firebase deploy`
- **Automatic deploy (default):** commit to `main` and the GitHub Action `Deploy to Firebase Hosting` builds and publishes the site in ~2 minutes. Watch it in the repo's **Actions** tab (✅ live, ❌ failed). It can also be run by hand there with **Run workflow**. It uses the repo secret `FIREBASE_SERVICE_ACCOUNT_DIKSHAPRODUCTLAB` (deploy-only service account `github-deployer`).

## Repo map

```
src/
  data/profile.json        ← who I am (landing page content)
  data/media.json          ← content hub entries
  data/apps.json           ← every project and its links
  content/projects/*.md    ← case studies
  content/problems/*.md    ← problem-solving dashboard entries
  content.config.ts        ← schemas for the collections
  lib/profile.ts           ← schema for profile.json
  styles/global.css        ← Sea mist theme tokens + styles
  layouts/Base.astro       ← header, footer, fonts
  pages/                   ← index, /projects, /work, /work/[id], /dashboard, /content
docs/
  ROADMAP.md               ← what's next, phase by phase
  DECISIONS.md             ← why things are built this way
```
