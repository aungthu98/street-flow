# STREET FLOW V11 — Magazine Edition (Supabase Connected)

V11 packages the V10 Magazine Edition with the Supabase project URL and browser-safe publishable key supplied by the site owner. The visual design, bilingual article fields, article pages, and admin files are retained.

## Included
- Royal-blue and white editorial magazine design.
- Graffiti logo and homepage street-sign hero artwork.
- Burmese and English language switching.
- Supabase-powered published article feed and individual article pages.
- Admin login and article editor files.
- `config.js` configured for the supplied Supabase project.
- `supabase-setup.sql` for database and storage policies.

## Update GitHub Pages
1. Extract this ZIP.
2. Open the `STREET-FLOW-V11-MAGAZINE-EDITION-SUPABASE-CONNECTED` folder.
3. Open https://github.com/aungthu98/street-flow and choose **Add file → Upload files**.
4. Upload everything INSIDE this folder to the repository root (not the folder itself).
5. Replace matching files and ensure `config.js` is uploaded.
6. Commit directly to `main`.
7. Wait for GitHub Pages deployment, then hard-refresh with **Cmd + Shift + R**.

## Supabase notes
- `config.js` contains a browser-safe publishable key. Never put a `service_role` or secret key in a browser file.
- Uploading website files does not overwrite existing Supabase article records.
- If your database is already configured, no SQL migration is needed just to add this config.
- For first-time setup, replace `YOUR_ADMIN_EMAIL` in `supabase-setup.sql` with the exact admin sign-in email, create that user in Supabase Authentication, then run the SQL in Supabase SQL Editor.
- The site expects the `articles` table and columns defined in `supabase-setup.sql`; only `published = true` rows appear publicly.

## Troubleshooting
- If the feed still reports a connection issue, confirm `config.js` is at the repository root and that the deployed HTML loads it.
- If stories do not appear, confirm the `articles` table exists, the public published-read RLS policy is active, and stories are marked `published = true`.
- If admin login fails, check that the admin user exists and the SQL policy email exactly matches that account.
