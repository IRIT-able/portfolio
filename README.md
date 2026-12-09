# portfolio.ianrussellit.com

Ian Russell's portfolio. A static Astro site that uses the bento-grid widget-tile design (Cobalt palette by default, with five palettes and light and dark mode). It has no server code and no database, and it loads nothing from third parties. Fonts (Satoshi) and anime.js are bundled locally. The Satoshi font files are kept out of git for licensing reasons; `npm run build` and `npm run dev` download them from Fontshare once (into `public/fonts/`) if they're missing.

## Preview locally

```bash
npm install
npm run dev        # live-reloading dev server at http://localhost:4321
npm run build      # writes the static site to dist/
npm run preview    # serves dist/ at http://localhost:4321
```

## Deploy

```bash
./deploy.sh
```

This builds the site and rsyncs `dist/` to the Apache VM as the `deploy` user. The target is read from the git-ignored `.env.deploy` (`DEPLOY_TARGET=deploy@<vm-address>`). If you change `src/scripts/engine.js`, the CSP hash that the script prints changes too; update it in the VM's `/etc/apache2/sites-available/portfolio.conf`.

## Where to edit

| What | Where |
| --- | --- |
| All text, numbers, projects, timeline and skills | `src/data/site.js` (the single source of truth) |
| Photos | Put `<key>.jpg` (or .png or .webp) in `src/assets/photos/` and rebuild. Keys: `cyberlab`, `car`, `drones`, `flight-controller`, `pcb`. Each placeholder tile turns into the photo automatically. |
| Resume | Put `resume.pdf` in `public/` and rebuild. The "Resume · TODO" button on the home page becomes a download link. |
| Colors, type, layout | `src/styles/global.css`, `src/scripts/engine.js` (palettes) |
| Animation | `src/scripts/motion.js` (anime.js v4; turned off when the visitor prefers reduced motion) |

## TODO

- [ ] `public/resume.pdf`. Drive has a `Resume.docx` (last edited Aug 2026) that could be exported to PDF once it's up to date.
- [ ] Photos: `cyberlab`, `car`, `drones`, `flight-controller`, `pcb`
- [ ] FPV drones: the years those builds happened. The project page shows "TODO: years", and the drones aren't on the timeline yet.
- [ ] Optional: years for the openpilot retrofit start and the homelab build, so they can go on the timeline

## Checks run (Dec 9, 2026)

- **Lighthouse**, all pages, mobile and desktop: performance 94–100; accessibility, best practices and SEO 100.
- **Link checker:** every internal and external link resolves. Canonical and OG URLs point to portfolio.ianrussellit.com, which only resolves once the site is live.
- **Text contrast:** at least 4.5:1 in every palette and mode (checked numerically).
