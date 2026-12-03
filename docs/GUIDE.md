# Himanshu Singh Portfolio: Guide

This is a React website built with Vite. There's no WordPress and no database. You edit a few plain data files, run one command, and get a folder of static files (`dist/`) you can put on any web host.

---

## Contents

1. [Folder structure](#1-folder-structure)
2. [Preview the site on your computer](#2-preview-the-site-on-your-computer)
3. [Which file do I edit?](#3-which-file-do-i-edit)
4. [Projects](#4-projects)
5. [Images](#5-images)
6. [Resume](#6-resume)
7. [Text, experience and contact details](#7-text-experience-and-contact-details)
8. [Colours, fonts and animations](#8-colours-fonts-and-animations)
9. [Putting the site online](#9-putting-the-site-online)
10. [Troubleshooting](#10-troubleshooting)

---

## 1. Folder structure

```
index.html                 Page shell: title, share preview (og: tags), fonts
src/
  main.jsx                 Starts the app
  App.jsx                  Puts the sections in order
  styles.css               The whole design: colours, fonts, layout, animations, phone layout
  lib.js                   Shared helpers, plus the EMAIL and LINKEDIN values
  data/
    projects.js            THE PROJECT LIST: every project in "Selected work" and the Archive
    config.js              Image links and the resume link
    content.js             Stats, services, jobs, internships, education, certificates, toolbox, hobbies
  components/
    Chrome.jsx             Loader, cursor, header and menu, toast
    Sections.jsx           Hero, stats, archive, about/services/experience/toolbox, contact, footer
    Work.jsx               The "Selected work" cards
    StackPit.jsx           "Tools of the trade": the box of logo balls
    Hobbies.jsx            The "Off the clock" grid and its icons
    WaveField.jsx          The 3D wave field behind the hero and contact (WebGL)
    ui.jsx                 Small shared pieces: icons, buttons, glass panels, counters
public/assets/
  HimanshuSingh_WebDeveloper.pdf   Resume opened by "Download CV"
  og-image.png                     Picture shown when the link is shared (1200 × 630)
  favicon.svg / favicon.png        Browser tab icon
  img/                             Project screenshots (WebP + JPG backups)
DETAILS.txt, EXPERIENCE.txt, PROJECTS.txt   Plain-text notes the site's wording is based on
```

---

## 2. Preview the site on your computer

Install [Node.js](https://nodejs.org/) 18 or newer once. Then, in a terminal in this folder:

```
npm install      (first time only)
npm run dev
```

Open the address it prints (usually http://localhost:5173). The page reloads by itself every time you save a file.

To check the finished build: `npm run build`, then `npm run preview`.

---

## 3. Which file do I edit?

| I want to… | Edit |
|---|---|
| Add, remove or reorder a project | `src/data/projects.js` |
| Choose which projects appear in "Selected work" | `src/data/projects.js` (`featured: true`) |
| Change a project picture | `src/data/config.js` |
| Change the resume | `src/data/config.js` (`resume`) or replace the PDF in `public/assets/` |
| Change stats, services, jobs, toolbox or hobbies | `src/data/content.js` |
| Change the hero, about text or contact wording | `src/components/Sections.jsx` |
| Change the email or LinkedIn link | `src/lib.js` (`EMAIL`, `LINKEDIN`) |
| Add or remove a logo ball in "Tools of the trade" | `src/components/StackPit.jsx` (`BALLS`) |
| Change colours or fonts | `src/styles.css` (section 1, "Tokens") |

---

## 4. Projects

Every project is one entry in `src/data/projects.js`:

```js
{ name: "Quality Roofs & Exteriors", img: "qualityroofs", cat: "wordpress", stack: "WordPress · Elementor", featured: true,
  desc: "Designed and built the site for a Delaware roofing contractor, then tuned it for speed and performance.",
  links: [["qualityroofsandexteriors.com", "https://qualityroofsandexteriors.com/"]] },
```

| Field | What it does |
|---|---|
| `name` | Title on the site. |
| `img` | The image name from `src/data/config.js` (see below). |
| `cat` | Filter group: `"wordpress"`, `"custom-themes"`, `"integration"` or `"automation"`. |
| `stack` | Tools used, separated by " · ". Each one becomes a chip. |
| `desc` | One or two sentences, shown on the card and in the Archive. |
| `links` | `[["label", "https://..."]]`. The first link is where the screenshot opens. Use `[]` for no public link. |
| `featured` | `true` also gives it a large card in "Selected work". Five to seven works best. |

The order in the file is the order on the site. Filter counts update by themselves, and a filter with no projects is hidden.

To add a project: copy an entry, change the values, add a screenshot (next section), and keep the comma between entries.

---

## 5. Images

All picture links live in `src/data/config.js` under `images`. Each project's `img` value must match a name there.

```js
qualityroofs: "assets/img/qualityroofs.webp",
```

You can use:

- **A file in `public/assets/img/`** (recommended). Write the path without `public/`, as above. Screenshots at **1200 × 750** (a 16:10 shape) fit the frames exactly, so nothing is cropped. Save a WebP and a JPG with the same name; the JPG is the automatic backup.
- **A Google Drive link.** Share the image as "Anyone with the link", copy the link and paste it in. To swap the picture later without editing the site, upload a new version in Drive (File information > Manage versions).
- **Any other image URL.**

If a link fails to load, the site tries `assets/img/<name>.jpg` instead.

---

## 6. Resume

`resume` in `src/data/config.js` controls both "Download CV" and the resume links. Either replace `public/assets/HimanshuSingh_WebDeveloper.pdf` with a new file of the same name, or paste a Google Drive link to the PDF.

---

## 7. Text, experience and contact details

- **Stats, services, jobs, internships, education, certificates, toolbox, hobbies:** lists in `src/data/content.js`. Copy an entry to add one.
  - Stats: `n` is the number the counter runs to and `suffix` goes after it (`sr` is what screen readers say).
  - Jobs: `points` is the bullet list inside "details"; `chips` are the small tags.
  - Hobbies: `icon` picks a line icon from `src/components/Hobbies.jsx` (`trophy`, `bike`, `mountain`, `cube`, `book`, `dumbbell`, `film`, `spark`, `news`). `big: true` makes the large gold tile.
- **Hero, about statement, contact heading:** plain text in `src/components/Sections.jsx`. The big name is the `text` of each `<Scramble>`.
- **Email and LinkedIn:** set once in `src/lib.js`; every button uses them.
- **Share preview:** the `og:` lines at the top of `index.html`. Update the URLs if the site moves.

---

## 8. Colours, fonts and animations

Colours and fonts are variables at the top of `src/styles.css`:

| Variable | Used for |
|---|---|
| `--bg` | Page background |
| `--text`, `--muted` | Main and secondary text |
| `--ice`, `--violet`, `--pink` | Highlights; `--grad` blends them for gradient words |
| `--f-display`, `--f-body`, `--f-mono` | Headline, body and label fonts |

Animations only run when the visitor's device allows motion. Anyone with "reduce motion" turned on gets the same content with no loader, a still wave frame and no scroll effects.

The wave field's colours, wave shapes and dot count are in `src/components/WaveField.jsx` (`near`, `far` and `peak` colours in the `VERT` shader; `COLS` and `ROWS` for the dot grid).

Vite gives every build new file names, so browsers always load the latest version. There's no `?v=` number to raise.

---

## 9. Putting the site online

**GitHub Pages (manual):** the repository includes `.github/workflows/deploy.yml`. It only runs when you start it, never on its own.

1. In the repository go to Settings > Pages and set "Source" to **GitHub Actions**.
2. Go to the Actions tab, pick "Deploy to GitHub Pages" and click **Run workflow**.

The site appears at `https://<username>.github.io/<repository>/` within a minute or two. Run the workflow again whenever you want to publish changes.

**Any other host:** run `npm run build` and upload the contents of `dist/` so `index.html` sits at the top. The build uses relative paths, so it works in a sub-folder too.

---

## 10. Troubleshooting

| Problem | Fix |
|---|---|
| `npm` isn't recognised | Install Node.js 18 or newer, then open a new terminal. |
| A project picture is blank | Check the `img` name matches a name in `src/data/config.js`, and that the file exists in `public/assets/img/`. Drive links must be shared as "Anyone with the link". |
| The page is blank or shows an error | Usually a typo in a data file: a missing comma or quote. The terminal running `npm run dev` and the browser console (F12) name the file and line. |
| A change doesn't show online | Run the deploy workflow again, wait a minute, then hard refresh (`Ctrl` + `F5`). |
| The share preview shows an old picture | Social sites cache previews. Use the platform's link inspector to refresh it. |
