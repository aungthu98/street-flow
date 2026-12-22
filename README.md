# STREET FLOW — Royal Blue Underground Edition

A bilingual (English/Burmese) hip-hop and culture magazine. This version uses your supplied graffiti logo and Facebook cover artwork, with a royal-blue visual system. The Supabase article database and admin dashboard are retained.

## What's updated
- Royal-blue / white visual identity based on the supplied Facebook assets.
- Your graffiti logo appears in the site header, footer, article/about pages and admin dashboard.
- Your wide Facebook cover is used as a low-opacity homepage hero background.
- Responsive layout for desktop and mobile.
- English/Burmese interface and bilingual article fields remain supported.
- Existing Supabase login, article CRUD, draft/publish workflow and cover uploads remain in place.

## Files
- `index.html`, `about.html`, `article.html` — public pages
- `styles.css` — public-site theme
- `app.js`, `article.js` — bilingual feed and article loading
- `admin/` — publishing dashboard (admin.js and admin.css)
- `assets/street-flow-logo.webp` — supplied square logo
- `assets/street-flow-cover.webp` — supplied wide cover artwork
- `assets/street-flow-icon.png` — browser icon made from the logo
- `config.js` — Supabase project URL and anon/public key (keep your existing live values)
- `supabase-setup.sql` — one-time database and access policies

## Safely update an existing GitHub repository

1. Download and unzip this package on your computer.
2. Open your existing repository: `https://github.com/aungthu98/street-flow`.
3. Upload the updated files from the extracted `street-flow-royal-blue-v2` folder to the repository root. Upload the `assets` and `admin` folders too.
4. **Important: do not overwrite your existing `config.js` if you have already entered your Supabase Project URL and anon/public key.** Keep the current `config.js` in GitHub. This design update does not require changing it.
5. Replace the existing `index.html`, `about.html`, `article.html`, `styles.css`, `admin/index.html`, and `admin/admin.css`. The JavaScript and SQL files are included unchanged to preserve the existing article/admin behaviour; you do not need to replace them unless you intentionally want the package's copies.
6. Commit the upload to the `main` branch. GitHub Pages will redeploy automatically.
7. Open `https://aungthu98.github.io/street-flow/` and hard-refresh with `Command + Shift + R`.

### Easiest GitHub upload method
- In the repository, choose **Add file → Upload files**.
- Drag in the updated files and folders from the extracted package.
- If GitHub asks about files with the same names, uploading the new version replaces those files in the repository when you commit.
- To protect your database connection, leave `config.js` out of the upload if it already contains your real credentials.

## Supabase reminder
The dashboard requires Supabase to be configured once. `config.js` contains a public project URL and anon/public key; never put a `service_role` key in the browser. Database security is enforced by the Row Level Security policies in `supabase-setup.sql`. The SQL file contains a placeholder admin email and must be customized before running if setup has not yet been completed.

## Admin URL
`https://aungthu98.github.io/street-flow/admin/`

## Editing the theme yourself
Most visual changes are in `styles.css`. Main variables at the top:

```css
:root {
  --bg: #03346f;
  --bg-deep: #022650;
  --paper: #f7f5f1;
  --blue: #a9ceff;
  --panel: #082e5d;
}
```

Change these values to adjust the palette. Keep the asset filenames unchanged unless you also update their references in HTML/CSS.
