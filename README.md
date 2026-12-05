# Ruta Savani — Portfolio

Static portfolio (plain HTML/CSS/JS), ready for Vercel with zero config.

## Edit content
All text lives in `data.js` — the page renders from it.

- **Project screenshots:** set a project's `image` (e.g. `"images/bingo.jpg"`, 16:10 works best). Until then each card shows a typographic cover.
- **Resume download:** the hero button downloads `Ruta-Savani-Resume.pdf`. It is printed from `resume.html`, which uses the site's design and reads the same `data.js` — so after editing content, regenerate it (with the local server running on port 3000):

  ```powershell
  & "C:\Program Files\Google\Chrome\Application\chrome.exe" --headless=new --no-pdf-header-footer --virtual-time-budget=15000 --print-to-pdf="$PWD\Ruta-Savani-Resume.pdf" http://localhost:3000/resume.html
  ```

## Preview locally
```bash
npx serve .
```

## Deploy
Push to GitHub, then import the repo at vercel.com → Add New → Project (no build settings needed).
