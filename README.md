# RENRIVAL — Digital Art Archive & Journal

A fast, multi-page static website built with pure **HTML, CSS, and JavaScript** for GitHub Pages.

## Pages & Files

- `index.html` — Concise homepage featuring the interactive optical Hero showcase, Selected Works, Selected Writing, and compact footer
- `gallery.html` — Full exhibition gallery with category filters and full-screen Lightbox (displaying only Category & Description)
- `writing.html` — Full journal with topic filters and a distraction-free essay reader
- `about.html` — Dedicated studio statement, disciplines, and archive index
- `contact.html` — Direct email (with one-click copy) and social links
- `style.css` — Dark obsidian museum styling and digital-elegant typography
- `data.js` — Single content file for all artworks, essays, bio, and links
- `script.js` — Shared interactive engine across all pages
- `favicon.svg` — Custom RENRIVAL monolith-slit browser icon
- `assets/` — Curated high-resolution progressive JPEG artworks

## Updating Content

Edit `data.js` to add new artworks, essays, or change your email and social handles. Upload new images into `assets/` and reference them as `assets/your-file.jpg`.

## Deploying on GitHub Pages

1. Upload all files (including `index.html`, `gallery.html`, `writing.html`, `about.html`, `contact.html`, `style.css`, `data.js`, `script.js`, `favicon.svg`, and the `assets/` folder) to the root of your repository's `main` branch.
2. Open **Settings → Pages** and select **Deploy from a branch** → `main` → `/ (root)` → **Save**.
3. Connect your custom domain under **Custom domain** and enable **Enforce HTTPS**.
