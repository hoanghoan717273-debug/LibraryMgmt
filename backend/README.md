# LibraryMgmt Backend

Node.js/Express REST API for the 8-table MySQL schema.

## Quick start (Windows PowerShell)
1. Create the MySQL schema by running `../database/schelma.sql`, `../database/constraints.sql`, then `../database/seed.sql`.
2. `Copy-Item .env.example .env` and edit the database credentials and JWT secret.
3. `npm install`
4. `npm run dev`
5. Test `http://localhost:3000/health`.

Use Node.js 20+. Never commit `.env`.
