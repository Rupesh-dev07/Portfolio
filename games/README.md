# Uploading a game

1. In your game project, make sure assets load from relative paths.
   For Vite: set `base: './'` in `vite.config.js`, then run `npm run build`.
2. Copy everything inside the build's `dist/` folder into the matching folder here,
   e.g. `games/elephant-kingdom/` (it must contain `index.html`).
3. Add a logo image as `thumb.webp` (portrait, 676x952 like the existing ones) in the same folder.
4. In `../config.js`, fill in the game's `url` and `thumbnail`:

       url: "games/elephant-kingdom/index.html",
       thumbnail: "games/elephant-kingdom/thumb.webp",

The card switches from "Coming soon" to a Play button automatically.

Note: browsers block most games when the page is opened straight from disk (file://).
Test with a local server, e.g. `npx serve .` inside the portfolio folder,
or deploy the folder to GitHub Pages / Netlify / Vercel.
