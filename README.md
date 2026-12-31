# Hitesh Suthar — Engineering portfolio

A restrained, responsive portfolio for software engineering, agentic AI and full-stack projects. The public pages are lightweight server-rendered Next.js pages. They deliberately avoid the previous 3D hero, animated cursor, skill percentages and simulated contact form.

## Run locally

```sh
npm ci
npm run build
npm start
```

Use `npm run dev` for development. The public site works without a database, credentials or external APIs. Routes: home (`/`), project archive (`/projects`), and print-friendly résumé (`/resume`). Contact links open the visitor's email client or LinkedIn.

### Updating content and media

Edit `lib/portfolio-content.ts` for profile details, recent experience, skills and projects. Set `featured: true` on a small number of strong projects for the home page; all curated projects appear in the archive. Each project can include a local MP4 and poster under `public/media/`, with a descriptive label. A verified LinkedIn post URL and official embed URL can also be used. Recordings are not autoplayed; video controls and labels identify what is shown.

The featured Novarch video is the creator’s verified original public LinkedIn post, replaying a real run. The optional second clip shows the calculator example in its public repository (a silent capture of the genuine local example UI, not a live agent run).

### Legacy database CMS (optional)

Existing Prisma schema, admin pages and APIs are retained, but the public portfolio uses the reviewed source-controlled content by default so an old database cannot silently bring back outdated CV details. To deliberately enable CMS mode, configure `DATABASE_URL`, a fresh high-entropy `JWT_SECRET` (32+ characters), and `ADMIN_PASSWORD` (12+ characters, first setup only). Back up and review existing rows first; use `npm run db:push` and `npm run db:seed` against your intended database, then set `PORTFOLIO_CONTENT_SOURCE=database`. Review the public page and any old CMS rows after migration. Curated media and engineering evidence remain in Git. The seed uses upserts for reviewed data and does not delete unrelated old rows or reset an existing admin password.

No production DB migration is necessary for the default source-controlled site.

### Security

Use unique credentials and never commit actual database URLs, passwords or signing keys. Rotate any credentials previously committed or shared; deleting them does not remove them from Git history. The admin authentication now requires an explicitly configured JWT signing secret and fails closed without one.

### Verification

With the server running at `http://127.0.0.1:3100`, the optional `scripts/smoke-portfolio.py` checks the home, archive, résumé, embed source, media file, protected CMS endpoint and narrow/mobile/desktop layouts. Install Python Playwright and its Chromium browser first, then run `python scripts/smoke-portfolio.py`. Set `PORTFOLIO_URL` or `CHROMIUM_PATH` when needed. The smoke test stubs external LinkedIn playback; open the real embed separately to validate playback.
