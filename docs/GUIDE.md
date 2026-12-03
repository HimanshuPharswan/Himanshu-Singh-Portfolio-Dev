# Himanshu Singh Portfolio: Guide

This is a plain HTML, CSS and JavaScript website. There's no WordPress, no database, no build step and nothing to install. Open `index.html` in a browser and it works. Upload the folder to any web host and it's live.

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
index.html            All page text: hero, stats, About, Services, Experience, Toolbox, Playground, Contact
css/style.css         The whole design: colours, fonts, layout, animations, phone layout
js/projects.js        THE PROJECT LIST: every project in "Selected work" and the Archive
js/config.js          Image links and the resume link
js/main.js            Behaviour: loader, cursor, scrolling effects, project cards, archive, filters, menu, playground physics
js/gl.js              The 3D liquid scene behind the hero and contact (WebGL shader)
assets/
  HimanshuSingh_WebDeveloper.pdf   Resume opened by "Download CV"
  og-image.png                     Picture shown when the link is shared (1200 × 630)
  favicon.svg / favicon.png        Browser tab icon
  img/                             Project screenshots (WebP + JPG backups)
DETAILS.txt, EXPERIENCE.txt, PROJECTS.txt   Plain-text notes the site's wording is based on
```

---

## 2. Preview the site on your computer

Double-click `index.html`. Everything works straight from the file.

For a setup closer to the live site, open a terminal in the folder, run `python -m http.server 8000`, and visit http://localhost:8000.

---

## 3. Which file do I edit?

| I want to… | Edit |
|---|---|
| Add, remove or reorder a project | `js/projects.js` |
| Choose which projects appear in "Selected work" | `js/projects.js` (`featured: true`) |
| Change a project picture | `js/config.js` |
| Change the resume | `js/config.js` (`resume`) or replace the PDF in `assets/` |
| Change headings, about text, services, jobs, hobbies, contact | `index.html` |
| Change colours or fonts | `css/style.css` (section 1, "Tokens") |

---

## 4. Projects

Every project is one entry in `js/projects.js`:

```js
{ name: "Quality Roofs & Exteriors", img: "qualityroofs", cat: "wordpress", stack: "WordPress · Elementor", featured: true,
  desc: "Designed and built the site for a Delaware roofing contractor, then tuned it for speed and performance.",
  links: [["qualityroofsandexteriors.com", "https://qualityroofsandexteriors.com/"]] },
```

| Field | What it does |
|---|---|
| `name` | Title on the site. |
| `img` | The image name from `js/config.js` (see below). |
| `cat` | Filter group: `"wordpress"`, `"custom-themes"`, `"integration"` or `"automation"`. |
| `stack` | Tools used, shown in a monospace font. |
| `desc` | One or two sentences, shown on the card and in the Archive. |
| `links` | `[["label", "https://..."]]`. The first link is where the project opens. Use `[]` for no public link. |
| `featured` | `true` also gives it a big stacking card in "Selected work". Five to seven works best. |

The order in the file is the order on the site. Filter counts update by themselves, and a filter with no projects is hidden.

To add a project: copy an entry, change the values, add a screenshot (next section), and keep the comma between entries.

---

## 5. Images

All picture links live in `js/config.js` under `images`. Each project's `img` value must match a name there.

```js
qualityroofs: "assets/img/qualityroofs.webp",
```

You can use:

- **A file in `assets/img/`** (recommended). Screenshots at 1200 × 750 look best. Save a WebP and a JPG with the same name; the JPG is the automatic backup.
- **A Google Drive link.** Share the image as "Anyone with the link", copy the link and paste it in. To swap the picture later without editing the site, upload a new version in Drive (File information > Manage versions).
- **Any other image URL.**

If a link fails to load, the site tries `assets/img/<name>.jpg` instead.

---

## 6. Resume

`resume` in `js/config.js` controls both "Download CV" and the resume link in Contact. Either replace `assets/HimanshuSingh_WebDeveloper.pdf` with a new file of the same name, or paste a Google Drive link to the PDF.

---

## 7. Text, experience and contact details

Everything else is plain text in `index.html`, in clearly commented blocks (`HERO`, `STATS`, `ABOUT`, `SERVICES`, `EXPERIENCE`, `TOOLBOX`, `PLAYGROUND`, `CONTACT`).

- **Name in the hero:** change both the text and the `data-text` value of each `<span class="scramble">`.
- **Stats:** the number in `data-count="50"` is what the counter runs to; keep the number inside the tag the same.
- **Jobs:** copy an `<li class="job reveal">` block. The full bullet list sits inside `<details>`; the chips are the `<i>` tags.
- **Playground bubbles:** each `<li>` in `.pit-list` becomes one bubble. `data-c` sets its colour (`ice`, `violet`, `pink`, `mint` or `gold`); text after " · " shows as a small second line.
- **Email:** it appears in the menu, the side panel, the big contact link and the Copy button's `data-copy`. Search and replace them all.
- **Share preview:** the `og:` lines at the top of `index.html`. Update the URLs if the site moves.

---

## 8. Colours, fonts and animations

Colours and fonts are variables at the top of `css/style.css`:

| Variable | Used for |
|---|---|
| `--bg` | Page background |
| `--text`, `--muted` | Main and secondary text |
| `--ice`, `--violet`, `--pink` | Highlights; `--grad` blends them for gradient words |
| `--f-display`, `--f-body`, `--f-mono` | Headline, body and label fonts |

Animations only run when the visitor's device allows motion. Anyone with "reduce motion" turned on gets the same content with no loader, a still 3D frame and no scroll effects. The loader plays in full once per visit, and briefly after that.

The liquid scene's colours and shapes are in `js/gl.js` (the `FRAG` shader). After changing any CSS or JS file, raise the `?v=` number on the `<link>` and `<script>` tags in `index.html` so browsers fetch the new version.

---

## 9. Putting the site online

**GitHub Pages:** in the repository go to Settings > Pages, choose "Deploy from a branch", pick `main` and `/ (root)`, and save. The site appears at `https://<username>.github.io/<repository>/` within a minute or two.

**Any other host:** upload the whole folder so `index.html` sits at the top.

---

## 10. Troubleshooting

| Problem | Fix |
|---|---|
| A project picture is blank | Check the `img` name matches a name in `js/config.js`, and that the file exists in `assets/img/`. Drive links must be shared as "Anyone with the link". |
| The project list is empty | A typo in `js/projects.js`, usually a missing comma or quote. Open the browser console (F12) to see the line. |
| A change doesn't show online | Wait a minute, then hard refresh (`Ctrl` + `F5`). |
| The share preview shows an old picture | Social sites cache previews. Use the platform's link inspector to refresh it. |
