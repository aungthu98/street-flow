# STREET FLOW — GitHub Pages + Supabase

A bilingual (English/Burmese) underground hip-hop and culture magazine with a Supabase-powered admin dashboard.

## What is included
- Responsive underground editorial design
- English / Burmese interface toggle
- Bilingual article headlines, summaries and full article bodies
- Category filters and search
- Admin login, create/edit/delete, draft/publish controls
- Cover image uploads
- Public readers can only see published articles
- Supabase Row Level Security restricts editing to your designated admin email

## Important: one-time setup
GitHub Pages is static hosting. It cannot securely store articles by itself or provide a private database. This project uses Supabase (free tier available) for login, article storage and cover images.

### 1. Create Supabase project
1. Visit https://supabase.com and create a project.
2. In **Project Settings → API**, copy the Project URL and anon/public key.
3. Open `config.js` and replace `YOUR_SUPABASE_PROJECT_URL` and `YOUR_SUPABASE_ANON_KEY`.
4. Never put a `service_role` key in this website.

### 2. Create your admin login
1. In Supabase, open **Authentication → Users**.
2. Add a user with your own email and a strong password.
3. Use that exact email in `supabase-setup.sql`, replacing both occurrences of `YOUR_ADMIN_EMAIL`.
4. Open **SQL Editor**, paste the full contents of `supabase-setup.sql`, and run it.
5. In Authentication settings, turn off public sign-ups so other people cannot register accounts.
6. If you already enabled email confirmation, confirm your admin account before logging in.

### 3. Publish on GitHub Pages
1. Create a GitHub repository, e.g. `street-flow`.
2. Upload all project files and folders to the repository root.
3. Go to **Settings → Pages**.
4. Choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
5. Wait for GitHub Pages to publish. Your live URL appears in that Pages section.

### 4. Use the dashboard
1. Visit `https://YOUR-USERNAME.github.io/street-flow/admin/`.
2. Sign in with the Supabase admin email and password.
3. Click **+ NEW STORY**.
4. Add English and Burmese headline, intro and body. Choose a category.
5. Add a cover image if you like.
6. Leave **Publish this story** unchecked to save a draft, or check it to publish.
7. Click **SAVE STORY**. The story appears on the public homepage after publishing.

## Writing article content
The article body fields accept basic HTML, not Markdown. Examples:

```html
<p>Your opening paragraph...</p>
<h2>A section heading</h2>
<p>More writing with <strong>bold text</strong> and <em>emphasis</em>.</p>
<blockquote>A quote from an interview or source.</blockquote>
<ul><li>First point</li><li>Second point</li></ul>
```

Only add HTML you trust. The admin is the only account allowed to write content. Do not paste untrusted scripts or iframe embeds.

## Updating the site
For visual/design changes, edit `styles.css`. To change the site name, edit the text in `index.html`, `about.html`, and admin header. GitHub Pages automatically redeploys when you commit changes.

## Notes / limitations
- Admin publishing requires the one-time Supabase setup; it is not a built-in WordPress-style server.
- The public anon key in `config.js` is expected to be visible. Security comes from Row Level Security policies, not from hiding this key.
- Keep your admin password private. Disable public account registration.
- Supabase free-tier limits apply. Back up your article content periodically.
- For social sharing, copy the public article URL and post it to Facebook. Per-article Open Graph previews can be added later with server-side rendering or a metadata service; static query-based article pages have limited unique link-preview metadata.
