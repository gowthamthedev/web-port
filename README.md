# Gowtham · Developer Portfolio

Personal portfolio site for web development work: a Premiere Pro plugin, a Chrome extension with
its own licence server, an AI video-editing pipeline and a Roblox game.

Built with plain **HTML, CSS and JavaScript**: no framework, no build step, no dependencies.

## Features

- Responsive one-page layout, from phones up to wide desktops
- Accessible: semantic landmarks, a skip link, a keyboard-friendly mobile menu and visible focus styles
- Respects `prefers-reduced-motion`
- SEO and sharing: meta tags, Open Graph / Twitter cards, JSON-LD, `sitemap.xml`, `robots.txt`
- Light JavaScript: a rotating hero word (Web Animations API) and scroll reveals (IntersectionObserver)

## Structure

```
index.html      page content and sections
css/style.css   styles and responsive breakpoints
js/main.js      mobile menu, hero animation, scroll reveals
assets/         images, icons and the social share card
```

## Run locally

Any static file server works, for example:

```bash
python3 -m http.server 4321
```

Then open http://localhost:4321.

## Deploy

It's a static site: deploy the folder as-is to Cloudflare Pages, Vercel, Netlify or GitHub Pages.

## More

Video and design work: [gowthamgfx.works](https://gowthamgfx.works)
