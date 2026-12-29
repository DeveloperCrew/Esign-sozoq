# Zendocs Sign PDF

This standalone Next.js App Router project opens Sign PDF at `/` and `/sign-pdf`. The logo opens the captured homepage at `/home`. The menu, toolkit, help center and footer use local routes.

## Run locally

Use Node.js 24 and npm. In this directory, run `npm ci` on a fresh checkout and then `npm run dev`. Open [localhost:3000](http://localhost:3000).

Run `npm run typecheck` to check TypeScript, or `npm run build` followed by `npm start` to run a production build. The dev and build commands copy the installed PDF.js worker, character maps and fonts to `public/pdfjs`.

## Project structure

| Directory | Responsibility |
| --- | --- |
| `app/` | Next.js routes, metadata and the shared layout. Both sign routes render the same page. |
| `components/layout/` | Header, footer, menus, languages and navigation links. |
| `components/ui/` | Reusable logo, disclosure control and modal behavior. |
| `features/sign-pdf/` | Landing page sections, reviews, toolkit links and the upload picker. |
| `features/editor/` | PDF loading, page view, toolbar, annotations, history, signatures and export. |
| `features/offline/` | Server-side page lookup, captured page interactions, catalog search and local workspace. |
| `styles/` | Shared design and interaction styles. Editor and offline styles live with their features. |
| `offline/` | Required page snapshots, route manifest and form catalog. Include this directory in Git. |
| `public/` | Local fonts, offline tool engine, preview placeholder and generated PDF.js assets. |
| `scripts/` | PDF.js asset setup and local route checks. |

Use `@/` for imports across directories and relative imports for files in the same feature.

## Features and limitations

- The upload area accepts PDF, PNG and JPEG files up to 100 MB. The editor supports drawing, typing or importing a signature, adding text, dates, checkmarks and highlights, and moving or resizing marks. Use the thumbnails to change pages, or use Undo and Redo to retrace edits. Marks are embedded as images without a digital certificate.
- The additional site capture provided menu behavior, editor styling, and local fonts. The editor uses PDF.js and pdf-lib, with scoped theme rules in `features/editor/editor-theme.css`. The tablet and phone layout places the toolbar below the page. Fonts are loaded on demand from `public/fonts/editor`.
- Processing stays in the browser. Done offers PDF download, system sharing where supported, and printing. The trial button on Sign PDF opens the picker. There is no account storage, billing, email delivery or analytics. Sign-in, external links and unavailable languages show local notices.
- `app/[...slug]/page.tsx` serves the other 77 captured pages using the sanitized main content in `offline/pages` and the route manifest in `offline/index.json`. The searchable catalog in `offline/catalog.json` contains 403 entries. Entries without a captured detail page are labeled and offer the local workspace when supported. Previews missing from the source use a placeholder.
- `public/offline-tools.html` contains the supplied offline QA tool engine and its bundled licenses. The app loads it into a sandboxed iframe when a tool is used. Some features are simulations or require an online service, including automated transcription and translation. Use sample data for QA.
- The landing page describes the original service. Its prices, ratings and service claims are static reference content.

After a production build, run `npm run check:links` to check all local routes and flag external or missing link destinations.
