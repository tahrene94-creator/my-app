# BioCoder MD Learning Studio

A standalone React and Node.js demo for a medical-learning platform.

## Run locally

```sh
npm install
npm run dev
```

Open the URL printed by the server (usually `http://localhost:3000`). For a production build, run `npm run build` and then `npm start`.

## Demo data flow

- The React app fetches the sample learning paths from `GET /api/programs`.
- The audience tabs, course preview dialogs, mobile navigation, and theme toggle are client-side interactions. The selected theme is saved in browser local storage.
- The enquiry form posts to `POST /api/consultations`. The server validates the fields and holds accepted submissions in memory for the lifetime of that server process. It does not send email or connect to a database.
- `GET /api/health` reports whether the local demo server is running.

Course content is placeholder material for demonstration, not accredited training or medical advice. The page uses BioCoder MD branding and original styling; it does not reuse DrVibe.ai assets.
