# Kaflad Nigeria Limited — website

React (Vite) front end + Node/Express back end. Contact-form inquiries are emailed to you with Nodemailer.

## First-time setup
1. `npm install`
2. Copy `.env.example` to `.env` and fill it in (Gmail address + a Gmail **App Password**, not your normal password).

## Everyday use
- `npm run dev` — development: site at http://localhost:5173 with live reload (the API runs alongside on :3000)
- `npm run build` then `npm start` — production: everything served at http://localhost:3000

## Where things are
- `src/data.js` — all the text content (services, sectors, values, contact details). Edit wording here.
- `src/pages/` — Home, About, Services, ServiceDetail, Industries, Contact, NotFound
- `src/components/` — Layout (header + footer) and Logo
- `src/ui.jsx` — shared pieces (scroll reveal, hero, call-to-action, section heading)
- `src/styles.css` — all styling
- `public/images/` — photos (replace a file, keep the same name)
- `server.js` — Express server and the `/api/inquiry` email endpoint

## Deploying (Render / Railway)
- Build command: `npm install && npm run build`
- Start command: `npm start`
- Add the same variables as your `.env` in the host's Environment settings.
- Never upload your real `.env` file anywhere public.
