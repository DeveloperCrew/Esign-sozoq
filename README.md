# SOZOQesign

A single-page Next.js and TypeScript app for signing documents in the browser.

Run `npm ci` with Node.js 24 and then `npm run dev`. Open [localhost:3000](http://localhost:3000). Use `npm run typecheck` for TypeScript checks and `npm run build` followed by `npm start` for production.

## How it works

Choose or drop a PDF, PNG or JPEG up to 100 MB. Use Sign, Text, Date or Image to place annotations. You can move, resize, duplicate, undo and redo changes. Done offers download, printing and system sharing where available. Signatures are embedded as images without a digital certificate.

Files stay in the browser. There is no backend or account storage. The usage figures on the homepage are static reference content.

## Project structure

- `app/` contains the homepage, document layout and global styles.
- `components/ui/` contains the logo and modal behavior.
- `features/sign-pdf/` handles uploads and opens the editor on demand.
- `features/editor/` handles viewing, signing and exporting with PDF.js and pdf-lib.
- `lib/brand.ts` defines the display name.
- `public/fonts/` contains the local interface and signature fonts.
- `scripts/pdf-assets.mjs` copies the required PDF.js files into `public/pdfjs/` before development and production builds.
