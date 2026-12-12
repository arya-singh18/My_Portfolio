# Arya Singh — Legal Portfolio

A frontend-only React + Vite portfolio with a responsive layout, slide-out navigation, a fixed warm blush and dusty rose editorial colour theme, and static PDF/image viewing.

## Run locally

1. Install Node.js 18 or newer (Node.js 20+ recommended).
2. Extract this ZIP.
3. Open a terminal in the extracted `arya-singh-legal-portfolio` folder.
4. Run:

```bash
npm install
npm run dev
```

5. Open the local URL printed by Vite (usually `http://localhost:5173`).

Create a production build with `npm run build`; preview it with `npm run preview`.

## Add or replace your documents

The website reads documents from `public/files/`. Existing filenames are mapped in `src/data/documents.js`. Keep those names when replacing files, or update the matching path in that file.

- Marksheets, research papers, award certificates and completed internship certificates are opened by clicking their document tile.
- PDFs open in a new browser tab using the browser's built-in PDF viewer. They are not embedded or downloaded by a website button.
- The moot photograph opens in a new tab when clicked and is loaded lazily.
- Ongoing and upcoming internships show only their organisation and status. No email/confirmation document area is displayed.
- The only intended download control is **Download CV**, which expects `public/files/cv/Arya_CV.pdf`.

If `Arya_CV.pdf` is not present yet, place it in `public/files/cv/` using that exact name.

## Performance notes

- PDF files are not loaded into hidden iframes on initial page load.
- The page does not issue a separate file-existence request for every document.
- Images use browser lazy loading and asynchronous decoding.
- Off-screen sections use CSS content visibility to reduce initial rendering work.
- Motion is reduced automatically when the visitor has enabled the operating system's reduced-motion preference.

## Design

The site uses one fixed editorial palette inspired by the supplied reference: deep warm blush and dusty rose and near-black surfaces, warm ivory text, muted rose accents, and restrained yellow details. The dark/light theme switch has been removed.

The hero uses typography and abstract shapes rather than an invented profile photograph. The site remains frontend-only and does not upload documents to a server.


### Current visual theme
The portfolio now uses a light, low-glare palette: warm ivory backgrounds, pale blush panels, dusty-rose accents, muted mauve details and deep plum text. The interface is fixed to light mode; there is no dark/light toggle.
