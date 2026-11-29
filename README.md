# Jazib Ali Khan — AI Engineer Portfolio

Static website (HTML + CSS + JS). Koi build step ya npm nahi chahiye — `index.html` double-click karke local me khul jata hai.

## Folder structure

```
portfolio/
├─ index.html                 # saare sections
├─ robots.txt, sitemap.xml    # SEO
├─ .nojekyll                  # GitHub Pages ke liye
└─ assets/
   ├─ css/styles.css          # design system (colors/spacing top par :root me)
   ├─ js/data.js              # ⭐ projects ka data — yahan edit karein
   ├─ js/main.js              # nav, animations, filters, modal, GitHub API
   ├─ docs/…Resume.pdf        # Download CV button
   └─ images/
      ├─ profile.jpg
      └─ projects/
         └─ <project-slug>/   # har project ka apna folder (pehle se bane hue hain)
            ├─ cover.webp     # card + modal ki main image (16:10)
            ├─ 01.webp        # gallery screenshots
            ├─ 02.webp
            └─ … 08.webp
```

## Project images — naming & format

| Cheez | Rule |
|---|---|
| Folder | `assets/images/projects/<slug>/` — slug wahi jo `data.js` me hai (e.g. `smartcrop-ai`) |
| Cover | `cover.webp` — **1600×1000 px (16:10)**, < 250 KB |
| Gallery | `01.webp`, `02.webp`, … (two-digit numbering, **bina gap ke**, max 08) — < 300 KB each |
| Format | **WebP** best hai. `.jpg` / `.png` bhi chalte hain (same naam, sirf extension alag) |
| Naam | sirf lowercase, numbers, `-` — spaces/capital letters nahi |

Agar image nahi hogi to card par khubsurat gradient placeholder dikhega, kuch toot'ta nahi.
Gallery strip tab dikhti hai jab 2 ya zyada images hon.
Screenshots me client data / API keys / private info blur kar dein.

Naya project add karna: `assets/js/data.js` me ek object copy karein, naya `slug` dein, aur `assets/images/projects/<slug>/` folder banayein.

## GitHub Pages par live karna

1. GitHub par repository banayein, naam **exactly `jayy0335.github.io`** (Public). Isse URL milega `https://jayy0335.github.io/`.
2. Is folder me terminal kholein:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/jayy0335/jayy0335.github.io.git
   git push -u origin main
   ```
3. GitHub par repo → **Settings → Pages** → *Build and deployment* → Source: **Deploy from a branch** → Branch: **main** / **(root)** → Save.
4. 1–3 minute baad site live: `https://jayy0335.github.io/`.
5. Update karne ke liye: `git add . && git commit -m "Update" && git push`.

Dusra repo naam (e.g. `portfolio`) rakhein to URL `https://jayy0335.github.io/portfolio/` hoga — tab `index.html`, `robots.txt`, `sitemap.xml` me URLs badal dein.
Custom domain: Settings → Pages → Custom domain.
