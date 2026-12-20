# NihongoMate 日本語メイト

A Japanese language learning platform: JLPT-based lessons, vocabulary with spoken pronunciation,
a placement test, student onboarding and a teacher application.
₹
## What works today
- Japan-themed website (washi paper, indigo, vermilion seal, sakura petals), responsive for phone, tablet and desktop
- Student sign-up in 5 stages (personal, contact, security, display language, legal) with live validation
- Real login: passwords are hashed with bcrypt on the server, sessions use a protected (httpOnly) cookie
- Onboarding: level, goals, interests, placement test or skip. Saved in the database and kept after refresh/login
- Placement test: timed, scored per JLPT level, recommends a level, can be retaken
- Dashboard with progress, word of the day and next lesson
- Lessons (6 starter lessons) with audio, vocabulary library (24 words) with search and level filter
- Settings: change display language (English / 日本語), applied to menus, dashboard and settings
- Teacher application (JLPT N1 or N2 only; Japanese and/or English only)

## Not built yet (planned)
- Email sending / verification (the verification link is printed in the server window)
- Administrator screens to approve or reject teacher applications
- Teacher classes, video lessons, secure certificate upload, payments
- AI learning assistant (needs a secure backend and an AI provider; decide cost first)
- Automated tests
- A production database (the starter database is a JSON file)

## Run it on your Mac
Install Node.js 18 or newer from nodejs.org, then in Terminal:

    cd ~/Desktop/NIHONGOMATE
    npm install
    npm run dev

Open http://localhost:5173. `npm run dev` starts the website (port 5173) and the server (port 4000) together.
Other commands: `npm run build` (check types and build), `npm run typecheck`, `npm run preview`.

## Folder map
    public/            nihongomate-logo.png, nihongomate-hero.png (your images)
    server/            backend (Express): index.js (routes), db.js (storage), validate.js (rules)
    server/data/       created automatically: db.json (accounts). Never commit this.
    src/main.tsx       starts the app
    src/App.tsx        list of pages (routes)
    src/pages/         one file per screen
    src/components/    Header, Footer, Logo, CountrySelect, PasswordField, ProtectedRoute...
    src/context/       AuthContext: who is logged in
    src/data/          lessons, vocabulary, placement questions, countries, option lists
    src/i18n/          English / Japanese menu text
    src/styles/        theme.css (colours, fonts), components.css, pages.css
    src/types/         TypeScript types (index.ts)
    src/utils/         api calls, validation, speech (text-to-speech)

## Security notes
- Passwords: bcrypt hash, never stored as text. Login is rate-limited (5 wrong tries per 15 minutes).
- The server decides roles; the browser cannot choose to be a teacher or admin.
- localStorage is no longer used for accounts.
- Before going live: use HTTPS, set NODE_ENV=production and a long JWT_SECRET, move to PostgreSQL/MySQL,
  add email verification and CSRF protection, and have the Terms and Privacy text reviewed by a lawyer.

## Pronunciation
Uses your browser's built-in Japanese voice (speechSynthesis). It speaks words; it does not check your pronunciation.
