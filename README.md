# Gowtham · Developer portfolio

A one-page portfolio for web developer roles, in the same look as gowthamgfx.works
(near-black, Helvetica, one blue #0080FF). Plain HTML, CSS and JavaScript: no build step,
nothing to install, works on any static host.

```
index.html      all the text and sections
css/style.css   the look
js/main.js      menu, rotating hero word, scroll reveals
assets/         images (from BeamCut, DriveDrop and Pongal), icons, og.png share card
robots.txt, sitemap.xml   for Google
```

## See it on your Mac

```bash
cd /Volumes/SSD/Portfolio_WebDev && python3 -m http.server 4321
```
Then open http://127.0.0.1:4321 in a browser. Stop it with Ctrl+C.

## Fill these in before you publish

Search the files for `PLACEHOLDER` and `YOUR_`:

| What | Where | Now |
|---|---|---|
| Your email | `index.html`, contact section | `YOUR_EMAIL@example.com` |
| GitHub profile | `index.html`, contact | `YOUR_GITHUB` (your repos use `gowthamthedev`, if that's the one you want to show) |
| LinkedIn | `index.html`, contact | `YOUR_LINKEDIN` |
| Résumé | put `resume.pdf` in this folder | link is already there |
| Domain | `index.html` (5 spots), `robots.txt`, `sitemap.xml` | `https://YOUR-DOMAIN.com` |
| Code links | DriveDrop / BeamCut cards | add `Code ↗` links if you make repos public |
| Education | About section (optional) | comment marks the spot |

## Publish it (free), when you're ready

Any of these works; Cloudflare Pages fits because gowthamgfx.works already uses Cloudflare.

- **Cloudflare Pages**: dashboard → Workers & Pages → Create → Pages → *Upload assets* → drag this folder in. Then *Custom domains* → add e.g. `dev.gowthamgfx.works` (free, no new domain needed).
- **Vercel / Netlify**: drag-and-drop this folder on their "deploy" page, or connect a GitHub repo.
- **GitHub Pages**: push this repo to GitHub → Settings → Pages → deploy from `main`.

Don't upload the hidden `._*` files the SSD creates (they're in `.gitignore`).
