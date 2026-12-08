# École Le Plaisir d’enfant — public website

React + Vite + Tailwind CSS, with React Router for the pages.

## Run

```
npm install
npm run dev        # http://localhost:3001
npm run build      # production files in dist/
npm run preview    # serve the built files locally
```

## Where things are

- `src/pages/` — one file per page (Home, About, Academics, Admissions, Staff, News, Gallery, Contact).
- `src/components/` — header, footer, banner, application form and other shared pieces.
- `src/content/en.ts`, `fr.ts`, `rw.ts` — all the text, per language. Kinyarwanda falls back to English where no translation exists.
- `src/content/site.ts` — contact details and photo paths. Put photos in `public/images/` and write their paths there.

## Admission form and the MIS backend

The form posts to `/api/applications` on the MIS backend.

- Development: Vite forwards `/api` to `BACKEND_URL` (default `http://localhost:4000`).
- Production: set `VITE_API_URL` to the backend's public address before building, and allow this website's address in the backend's CORS settings.

See `.env.example`.

## Hosting

This is a single-page app: the host must serve `index.html` for every path (`/about`, `/news`, …) so that links and page refreshes work.
