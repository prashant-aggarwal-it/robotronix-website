# Robotronix™ Website

Production repository for the Robotronix™ Tech Lab website at **https://www.robotronixstemlab.com**.

## Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- CSS Modules + global design system
- `next/image` for image optimization
- Netlify via the current OpenNext adapter

## Requirements

- Node.js **20.9+** (Node 22 recommended and configured for Netlify)
- npm

## Local development

```bash
npm ci
npm run dev
```

Open `http://localhost:3000`.

## Quality checks before every production merge

```bash
npm run verify
npm run build
```

`npm run verify` runs:

1. ESLint
2. TypeScript type checking
3. Internal route and local-asset validation

GitHub Actions repeats these checks and runs a production build on pull requests and pushes to `main`.

## GitHub → Netlify production setup

Recommended names:

- GitHub repository: `robotronix-website`
- Netlify project/site: `robotronix-website`
- Production branch: `main`
- Optional pre-production branch: `staging`

Netlify settings are committed in `netlify.toml`:

- Build command: `npm run netlify:build` (route/production preflight + Next.js build)
- Publish directory: `.next`
- Node.js: 22
- Next.js skew protection: enabled

Modern Next.js support is auto-detected by Netlify. Do **not** add or pin `@netlify/plugin-nextjs` unless a specific future compatibility issue requires it.

## Safe production deployment flow

1. Push this repository to GitHub.
2. Connect the repository to a **new Netlify site first**; do not immediately replace the existing production site.
3. Deploy `staging` or a Deploy Preview and smoke-test the site there.
4. Test desktop, laptop, tablet and mobile layouts.
5. Test the canonical enquiry flow at `/contact#enquiry` for Parent, Student, School, Preschool, CSR/NGO and Educator contexts.
6. Verify WhatsApp opens with the expected source, CTA, name and contact details.
7. Check all primary navigation, footer, program pages, legacy redirects, social links and official external references.
8. Confirm `robots.txt` and `sitemap.xml` load on the preview/production domain.
9. Attach the existing custom domain only after the successful preview has been approved.
10. Keep the previous Netlify deploy available for immediate rollback during the first production verification window.

Netlify deploys are atomic, so the existing published deploy remains live while a new build is created. A failed build should not replace the current production deploy.

## SEO and migration notes

- Canonical metadata, Open Graph metadata, Twitter metadata, `robots.txt`, `sitemap.xml` and Organization structured data are included.
- Individual program pages include Course and Breadcrumb structured data.
- Permanent redirects are configured for important URLs from the previous Robotronix website, including the old student/school pages and legacy course URLs.
- Keep `https://www.robotronixstemlab.com` as the canonical production domain.
- After cutover, submit `/sitemap.xml` in Google Search Console and monitor indexing/404 reports.

## Enquiry architecture

There is intentionally **one visible enquiry form**, located at `/contact#enquiry` and implemented by `components/UniversalEnquiryForm.tsx`.

Contextual CTAs pass `source`, `audience`, `intent` and `cta` parameters to that form. The form prepares a WhatsApp message; it does not persist submitted details in a Robotronix database.

## Curriculum downloads

Scratch and Mobile App Development show a non-clickable **Curriculum PDF coming soon** state in production. This prevents dead download links.

When the approved PDFs are ready, add them under `public/curricula/` and set the corresponding `href` / `available` values in `data/programEnrichment.ts`.

## Repository hygiene

Do not commit:

- `node_modules/`
- `.next/`
- `.netlify/`
- `.env*` files containing secrets
- build logs
- TypeScript build-info files

Historical one-off changelog and audit files were removed from this production repository. Git history should be used for ongoing change tracking instead of accumulating version-specific markdown files in the project root.

## Security notes

- No application secrets are required by the current website.
- Security headers are configured in `next.config.ts`.
- External enquiry data is URL-encoded before opening WhatsApp.
- Keep Netlify/GitHub credentials and future API keys in provider environment variables, never in source control.
- Dependency vulnerability checks should be run regularly (`npm audit`) from a network that can access the npm registry.

## Rollback

If a production issue is discovered after release, use Netlify **Deploys** to republish the last known-good production deploy while the fix is prepared. Do not troubleshoot directly on the live production branch.
