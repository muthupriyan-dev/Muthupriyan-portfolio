# Muthupriyan — Developer Portfolio

Personal portfolio of **Muthupriyan** — Full Stack Developer | AI Builder | Android Developer. The hero features an interactive character whose gaze follows your cursor (64 pre-rendered frames drawn on an HTML canvas).

🔗 **Live:** https://muthupriyan-portfolio.vercel.app

## Structure

The site lives in the `Muthupriyan-portfolio/` folder of the repo (no build step).

```
Muthupriyan-portfolio/
├── index.html      # Markup, SEO / Open Graph / JSON-LD
├── style.css       # All styles
├── data.js         # ALL CONTENT: projects, skills, education, experience, contact config
├── script.js       # Rendering + canvas character + cursor + nav + case studies + contact form
├── og-image.jpg    # 1200x630 share image (temporary design — replace with your own)
├── assets/projects/<id>.webp   # Project preview images (TEMPORARY placeholders)
├── center*.webp, frames/, frames-m/   # Character frames (unchanged)
└── vercel.json
```

## Things to configure

1. **Project images:** upload your real images to `assets/projects/` using the **same file names** (`disciplinex.webp`, `cvastra-ai.webp`, `telegram-ai-bot.webp`, `cinepick-ai.webp`, `moi-note.webp`, `auto-answer.webp`). 1200x750 works best.
2. **Resume:** upload your PDF as `Muthupriyan-Resume.pdf` in the site folder. Until it exists, the Download Resume buttons stay disabled automatically.
3. **Contact form:** create a free form endpoint (e.g. Formspree) and paste it into `formEndpoint` in `data.js`. Until then the form opens the visitor's email app instead.
4. **Analytics (optional):** set `SITE_CONFIG.analytics = { plausibleDomain: 'your-domain' }` in `data.js` to enable cookie-free Plausible analytics. Off by default.
5. **Education / Experience:** edit `EDUCATION` and `EXPERIENCE` in `data.js`. Add only verified details (graduation year, CGPA, certificates).

## Run locally

```bash
python -m http.server 5500
```

Open `http://localhost:5500` (opening `index.html` with `file://` may block the character frames).

## Deploy (Vercel)

Root Directory = `Muthupriyan-portfolio`, Framework Preset = Other, no build command.

&copy; 2026 Muthupriyan
