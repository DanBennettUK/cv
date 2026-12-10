# Dan Bennett CV

A static web CV built with Next.js 15, React, TypeScript, and Tailwind CSS. The home page is the full CV. `/resume/` is a shorter view of the same facts. GitHub Pages, served from the `master` branch, is the live site at `cv.danbennett.me`.

## Quick start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

## Project structure

```
.
├── .github/workflows/deploy.yml   # Build, copy check, PDF verify, Pages deploy
├── app/
│   ├── globals.css                # Design tokens, web and print styles
│   ├── layout.tsx                 # Fonts, metadata, dark-mode script
│   ├── not-found.tsx
│   ├── page.tsx                   # Full CV
│   ├── pdf/[variant]/page.tsx     # Print pages behind each PDF variant
│   ├── resume/page.tsx            # Shorter recruiter view
│   ├── robots.ts
│   └── sitemap.ts
├── components/
│   ├── Header.tsx                 # Name, title, contact links
│   ├── About.tsx                  # Profile image and bio
│   ├── Experience.tsx             # Work history
│   ├── ImpactHighlights.tsx       # Selected impact statements
│   ├── AIAndSystems.tsx           # Skills, AI practice, public projects
│   ├── Footer.tsx                 # Contact footer
│   ├── ContactList.tsx            # Email, site and profile links
│   ├── PdfDocument.tsx            # Shared layout for the three PDF variants
│   ├── ThemeToggle.tsx            # Dark mode toggle
│   └── ui/                        # Card, section, hero and timeline primitives
├── lib/
│   ├── data.ts                    # All CV content lives here
│   ├── types.ts
│   ├── cn.ts
│   ├── pdf-variants.ts            # PDF variant registry
│   └── pdf-variants.json
├── public/
│   ├── CNAME                      # Custom domain for GitHub Pages
│   ├── assets/dan.jpg
│   ├── favicon.svg
│   ├── apple-touch-icon.png
│   ├── og.png
│   ├── Dan-Bennett-Creator-Partnerships.pdf
│   ├── Dan-Bennett-AI-and-Ops.pdf
│   ├── Dan-Bennett-CV-US.pdf
│   └── Dan-Bennett-CV.pdf         # Alias of the creator PDF, kept for old links
├── scripts/
│   ├── check-copy.py              # Copy rules for sources and visible text
│   ├── check-pdf.py               # PDF page count and content checks
│   ├── generate-pdf.mjs           # Serve dist/ and print the PDF variants
│   ├── generate-og.py             # Regenerate og.png from lib/data.ts
│   └── python.mjs                 # Cross-platform Python runner
├── next.config.js
├── tailwind.config.js
├── vercel.json
└── package.json

```

## Editing content

All resume content lives in `lib/data.ts`:

- Personal info: name, title, email, social links
- Profile and current-role content
- Selected impact statements and capability map
- Public project descriptions

The three PDFs are printed from the same content, so a copy change in `lib/data.ts` flows into every variant. Regenerate the PDFs after any content edit (see PDF generation below).

## Styling

- Colors: semantic tokens in `app/globals.css` (`--background`, `--foreground`, `--card`, `--accent`)
- Typography: Fraunces for the name and section headings, Source Sans 3 for reading text, both loaded in `app/layout.tsx`. The PDF pages keep Source Sans 3.
- Dark mode: CSS variables plus localStorage. The saved preference wins, then the system preference (`prefers-color-scheme`). Toggle with the button in the top-right corner. The theme is applied before first paint, so there is no flash of the wrong theme.

## PDF generation

Three shorter PDFs print from the same content: creator partnerships (2 pages), AI and ops (2 pages), and a US one-page CV. `/resume/` stays a shorter web view. After a content change, run:

```bash
npm run pdf
```

This runs a production build, checks the copy, serves the static output locally, and prints each `/pdf/` page with Chromium. Set `CHROMIUM_BIN` if Chromium is not installed at a standard path. Python is found automatically (`python3`, `python`, then `py`, each probed with `--version`); `PYTHON_BIN` overrides that. The files land in `public/` and are copied into `dist/`. `Dan-Bennett-CV.pdf` is the same file as the creator PDF, kept so the previous public link still resolves.

Verify page counts and content after generation:

```bash
python3 -m pip install pypdf==6.0.0
python3 scripts/check-pdf.py
```

`scripts/check-copy.py` scans the CV sources. `scripts/check-pdf.py` checks each PDF against the page that produced it, including the page count. GitHub Pages runs both checks before uploading the deployment. Pull requests run the same checks and do not publish the site.

## Deployment

The custom domain is deployed from the `master` branch through `.github/workflows/deploy.yml`. GitHub Pages is the authoritative production deployment; local builds and any unrelated preview-provider status do not represent the live site. `cv.danbennett.me` stays on `master` only.

1. Push to `master`, or run the workflow manually.
2. The workflow installs dependencies, builds the static export, checks the copy, regenerates and verifies the CV PDFs, and deploys `dist/`.
3. Verify the live URL and a distinctive content marker after deployment.

Pull requests run the build and upload the Pages artifact, but the deploy job is skipped, so a pull request gets no hosted URL. This repository has one Pages site. Publishing a branch with `actions/deploy-pages` would replace `cv.danbennett.me`. The action's `preview` input is an internal alpha that is not available to the public, so the workflow does not set it. A `/pr-preview/` folder is only served when Pages is set to deploy from a branch; this site deploys by GitHub Actions.

The artifact on a pull request's Actions run is the built site for that commit. It is a download, not a public URL. To read a branch before merge, use the pull request or run `npm install && npm run dev`.

## Tech stack

| Feature | Technology |
|---------|------------|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Icons | Lucide React |
| Markdown | react-markdown |
| PDF generation | Chromium via `scripts/generate-pdf.mjs` |

## History

This site is a rewrite of the original Jekyll-based `modern-resume-theme`, now pure TypeScript. The content moved into `lib/data.ts` (old `_config.yml` and `_data/experience.yml`), the layout into `app/layout.tsx` and `components/`, and the Sass into `app/globals.css`. The rewrite kept the original content, dark mode, print-friendly styles, and responsive layout.

## License

MIT