# Jazib Ali Khan — AI Engineer Portfolio

A static website (HTML + CSS + JS). No build step or npm required — just double-click `index.html` to open it locally.

## Folder structure

```
portfolio/
├─ index.html                 # all sections
├─ robots.txt, sitemap.xml    # SEO
├─ .nojekyll                  # for GitHub Pages
└─ assets/
   ├─ css/styles.css          # design system (colors/spacing at the top in :root)
   ├─ js/data.js              # ⭐ project data — edit here
   ├─ js/main.js              # nav, animations, filters, modal, GitHub API
   ├─ docs/…Resume.pdf        # "Download CV" button
   └─ images/
      ├─ profile.jpg
      └─ projects/
         └─ <project-slug>/   # one folder per project (already created)
            ├─ cover.webp     # main image for the card + modal (16:10)
            ├─ 01.webp        # gallery screenshots
            ├─ 02.webp
            └─ … 08.webp
```

## Project images — naming & format

| Item | Rule |
|---|---|
| Folder | `assets/images/projects/<slug>/` — the slug must match the one in `data.js` (e.g. `smartcrop-ai`) |
| Cover | `cover.webp` — **1600×1000 px (16:10)**, < 250 KB |
| Gallery | `01.webp`, `02.webp`, … (two-digit numbering, **no gaps**, max 08) — < 300 KB each |
| Format | **WebP** is best. `.jpg` / `.png` also work (same name, only the extension differs) |
| Naming | lowercase letters, numbers and `-` only — no spaces or capital letters |

If an image is missing, the card shows a nice gradient placeholder and nothing breaks.
The gallery strip appears only when there are 2 or more images.
Blur any client data, API keys or private info in screenshots.

To add a new project: copy an object in `assets/js/data.js`, give it a new `slug`, and create the `assets/images/projects/<slug>/` folder.

## Deploying to GitHub Pages

1. Create a GitHub repository named **exactly `jayy0335.github.io`** (Public). This gives you the URL `https://jayy0335.github.io/`.
2. Open a terminal in this folder:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/jayy0335/jayy0335.github.io.git
   git push -u origin main
   ```
3. On GitHub, go to the repo → **Settings → Pages** → *Build and deployment* → Source: **Deploy from a branch** → Branch: **main** / **(root)** → Save.
4. After 1–3 minutes the site is live at `https://jayy0335.github.io/`.
5. To update: `git add . && git commit -m "Update" && git push`.

If you use a different repo name (e.g. `portfolio`), the URL becomes `https://jayy0335.github.io/portfolio/` — in that case, update the URLs in `index.html`, `robots.txt` and `sitemap.xml`.
Custom domain: Settings → Pages → Custom domain.
