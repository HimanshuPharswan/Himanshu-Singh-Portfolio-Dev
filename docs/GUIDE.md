# Himanshu Singh Portfolio: Guide

This is a plain HTML, CSS and JavaScript website. There's no WordPress, no database, no build step and nothing to install. Open `index.html` in a browser and it works. Upload the folder to any web host and it's live.

Use this guide whenever you want to change something or something isn't working.

---

## Contents

1. [Folder structure](#1-folder-structure)
2. [Preview the site on your computer](#2-preview-the-site-on-your-computer)
3. [Which file do I edit?](#3-which-file-do-i-edit)
4. [Images (Google Drive, Unsplash, local)](#4-images)
5. [Your profile photo](#5-your-profile-photo)
6. [Resume / Download CV button](#6-resume--download-cv-button)
7. [Editing text](#7-editing-text)
8. [Projects: add, remove, filter](#8-projects)
9. [Contact details and the quick message form](#9-contact-details-and-the-quick-message-form)
10. [Colours, fonts, themes and animations](#10-colours-fonts-themes-and-animations)
11. [Putting the site online](#11-putting-the-site-online)
12. [Troubleshooting](#12-troubleshooting)
13. [Quick checklist after every change](#13-quick-checklist-after-every-change)
14. [Credits and licences](#14-credits-and-licences)

---

## 1. Folder structure

```
index.html                        All page text: hero, About, Services, Experience, Work, Beyond work, Contact
README.md                         Short overview shown on GitHub
docs/
  GUIDE.md                        This guide
css/
  style.css                       Design: colours, fonts, spacing, animations, mobile layout
js/
  config.js                       IMAGES and RESUME link: the file you'll edit most
  main.js                         Behaviour (intro, dot field, filters, project viewer, quick menu, form, themes)
assets/
  HimanshuSingh_WebDeveloper.pdf  Resume opened by "Download CV"
  og-image.png                    Picture shown when the link is shared (1200 × 630)
  favicon.svg / favicon.png       Browser tab icon
  img/                            Project screenshots (WebP + JPG backups)
```

---

## 2. Preview the site on your computer

Double-click `index.html`. It opens in your browser and everything works, including images, filters and the quick menu.

If you prefer a local server (closer to how the live site behaves), open a terminal in the folder and run `python -m http.server 8000`, then visit http://localhost:8000.

---

## 3. Which file do I edit?

| I want to… | Edit |
|---|---|
| Change an image or the resume link | `js/config.js` |
| Change any text, job, skill, project or contact detail | `index.html` |
| Change colours, fonts, spacing | `css/style.css` (the variables at the very top) |
| Change the cycling roles in the hero, the quick menu, or the email/WhatsApp number used by the form | `js/main.js` |

---

## 4. Images

Every image is set in **`js/config.js`**:

```js
images: {
  profile:        "",                                     // your photo
  bullstreetedge: "assets/img/bullstreetedge-site.webp",  // a file inside the site folder
  wpthemes:       "https://images.unsplash.com/...",      // an online image
  // ...one line for each project
}
```

Section [4e](#4e-current-project-images) lists every project and the image it uses.

Each value can be any one of these:

| Type | Example |
|---|---|
| Google Drive share link | `"https://drive.google.com/file/d/1AbC.../view?usp=sharing"` |
| Just the Drive file ID | `"1AbCdEfGhIjKlMnOpQrStUvWxYz123456"` |
| Any normal image URL (Unsplash etc.) | `"https://images.unsplash.com/photo-...?w=1200"` |
| A file inside the site folder | `"assets/img/myproject.webp"` |
| Empty | `""` shows the built-in placeholder |

### 4a. Using Google Drive (recommended)

1. Upload the image to Google Drive.
2. Right-click the image → **Share** → under *General access* choose **Anyone with the link** (role: Viewer) → **Done**.
   *Sharing a folder is not always enough. Check that each image file is set to "Anyone with the link".*
3. Right-click the image → **Share** → **Copy link**.
4. Paste it into `js/config.js` between the quotes for the right project, e.g.
   `xaca: "https://drive.google.com/file/d/1AbC.../view?usp=sharing",`
5. Save, then refresh the page (Ctrl + F5 for a hard refresh).

**Change an image later without touching any code:** in Drive, right-click the image → **File information** → **Manage versions** → **Upload new version**. The link stays the same, so the site shows the new picture automatically. It can take a few minutes because of caching.

### 4b. Using Unsplash (or Pexels / Pixabay)

1. Open the photo page on unsplash.com.
2. Right-click the large photo → **Copy image address**.
3. Paste it into `js/config.js`. Adding `?w=1200` (or `&w=1200` if there's already a `?`) keeps the file size small.

Unsplash photos are free to use, and no credit is required.

### 4c. Using a local file

Put the image in `assets/img/`, then set the value to `"assets/img/yourfile.webp"` (JPG and PNG work too). Filenames are case-sensitive on most web hosts, so `Photo.JPG` and `photo.jpg` are different files.

### 4d. What happens if an image fails to load

The site tries these in order and uses the first one that works:

1. The link in `config.js`
2. For Drive links: a second Drive address (`drive.google.com/thumbnail?id=...`)
3. The backup image `assets/img/<name>.jpg` (for example `assets/img/n8n.jpg`)
4. The built-in placeholder (title text on a plain tile)

So a broken link never shows a broken-image icon. You'll just see the backup instead.

### 4e. Current project images

This list shows which image each project card uses. The **Image** column is the value set in `js/config.js`. Once the site is online, the full address of a local image is your site's address followed by its path, for example `https://your-site.com/assets/img/clearway.webp`.

**Website screenshots** (homepages captured on 5 Nov 2026, on 19 Nov 2026 for Air Terminals Guide through TerminalCounter, and on 3 Dec 2026 for the last two rows, so they won't update if a site changes):

| Project | Name in `config.js` | Image | Screenshot of |
|---|---|---|---|
| BullStreetEdge | `bullstreetedge` | `assets/img/bullstreetedge-site.webp` | https://bullstreetedge.com/ |
| Quality Roofs & Exteriors | `qualityroofs` | `assets/img/qualityroofs.webp` | https://qualityroofsandexteriors.com/ |
| Super Duper Heating & Cooling | `superduper` | `assets/img/superduper.webp` | https://www.superduperservices.com/ |
| CSRA Site Work and Septic | `csrasitework` | `assets/img/csrasitework.webp` | https://csrasiteworkandseptic.com/ |
| Kings Queens Roofing | `kingsqueens` | `assets/img/kingsqueens.webp` | https://kingsqueensroofingny.com/ |
| Clearway Exteriors | `clearway` | `assets/img/clearway.webp` | https://clrwy.com/ |
| Monk Technologies | `monktech` | `assets/img/monktech.webp` | https://monktechnologies.net/ |
| XDC Towing | `xdctowing` | `assets/img/xdctowing.webp` | https://xdctowingnyc.com/ |
| Pripsh | `pripsh` | `assets/img/pripsh.webp` | https://www.pripsh.com/ |
| LegalBlow Pro | `legalblow` | `assets/img/legalblow.webp` | https://spiraclethemes.com/legalblow-pro-addons/ |
| Air Terminals Guide | `airterminalsguide` | `assets/img/airterminalsguide.webp` | https://www.airterminalsguide.com/ |
| Air Terminals Counter | `airterminalscounter` | `assets/img/airterminalscounter.webp` | https://www.airterminalscounter.com/ |
| Airports Insights | `airportsinsights` | `assets/img/airportsinsights.webp` | https://www.airportsinsights.com/ (offline since Nov 2026, so the card has no link) |
| USA Airport | `usaairport` | `assets/img/usaairport.webp` | https://www.usa-airport.com/ |
| Webook Destinations | `webookdestinations` | `assets/img/webookdestinations.webp` | https://webookdestinations.com/ |
| GlobalAirHQ | `globalairhq` | `assets/img/globalairhq.webp` | https://www.globalairhq.com/ |
| FlyAirlineAirports | `flyairlineairports` | `assets/img/flyairlineairports.webp` | https://www.flyairlineairports.com/ |
| Terminals Counter | `terminalscounter` | `assets/img/terminalscounter.webp` | https://www.terminalscounter.com/ |
| TerminalCounter | `terminalcounter` | `assets/img/terminalcounter.webp` | https://terminalcounter.com/ |
| Airline Airport | `airlineairport` | `assets/img/airlineairport.webp` | https://airline-airport.com/ |
| Online Reservation Services | `onlinereservation` | `assets/img/onlinereservation.webp` | https://onlinereservationservices.com/ |

**Xaca Technologies:** uses its logo, `assets/img/xaca-logo.webp`.

**Unsplash photos:**

| Project | Name in `config.js` | Image | Backup |
|---|---|---|---|
| Custom WordPress themes | `wpthemes` | https://images.unsplash.com/photo-1555066931-4365d14bab8c | `assets/img/wpthemes.jpg` |
| Social post automation | `n8n` | https://images.unsplash.com/photo-1745848413078-f85af10e5bf2 | `assets/img/n8n.jpg` |
| GoHighLevel templates & workflows | `ghl` | https://images.unsplash.com/photo-1686061593213-98dad7c599b9 | `assets/img/ghl.jpg` |

`config.js` adds size settings to the end of each Unsplash link (`?auto=format&fit=crop&w=1200&q=75`).

**Backups for the screenshots:**

Screenshots are WebP files, which are about 40% smaller than JPG. Each one also has a JPG copy with the project's name, for example `assets/img/clearway.jpg`, which the site uses if the WebP fails to load (see 4d).

- **BullStreetEdge:** its backup is `assets/img/bullstreetedge.jpg`, which shows if `bullstreetedge-site.webp` fails to load.
- **If both files go missing,** the card shows the built-in placeholder.

**To replace a screenshot:** save the new image in `assets/img/` at 1200 × 750 px, as `<name>.webp` (and ideally `<name>.jpg` as the backup), using the project's name from the table. Free tools such as https://squoosh.app convert a JPG or PNG to WebP. If you use a new filename, also update its line in `js/config.js`.

### Recommended image sizes

| Image | Shape | Size |
|---|---|---|
| Project images | landscape 16:10 | 1200 × 750 px, WebP (with a JPG backup), under 150 KB |
| Profile photo | square | 600 × 600 px or larger |

The site crops images to fit, so keep the important part near the centre.

---

## 5. Your profile photo

Until you add one, the About section shows an **"HS"** monogram in a lime-to-violet circle, with your titles spinning around it.

1. Upload a square photo to Google Drive and share it (see 4a).
2. Paste the link into `profile: ""` in `js/config.js`.

The photo is cropped to a circle, so keep your face near the centre.

---

## 6. Resume / Download CV button

By default the button (in the hero and in the quick menu) opens `assets/HimanshuSingh_WebDeveloper.pdf`.

- **Replace the file:** overwrite that PDF with your new one, keeping **exactly the same filename**.
- **Or use Drive:** upload the PDF to Drive, share it as "Anyone with the link", and paste the link into `resume:` in `js/config.js`. Visitors then see the newest version whenever you update the file in Drive (use *Manage versions* to keep the same link).

---

## 7. Editing text

All text lives in `index.html`. Each section starts with a comment like `<!-- ============ ABOUT ============ -->`, so search for the section name.

### Hero (top of the page)
- The status pill ("Available for freelance · Dehradun, India") is the `<p class="status">` line. The time next to it fills in automatically in Indian Standard Time.
- The intro sentence is `<p class="hero-lede">`.
- The cycling roles ("Web Developer", "WordPress Developer"…) are in `js/main.js`: search for `var roles`.

### About (the tiles)
- The two intro paragraphs are in `<article class="tile tile-intro">`.
- The four numbers count up when they scroll into view. To change one, edit **both** `data-to` (the number) and the text inside, for example `<b class="count" data-to="60" data-suffix="+">60+</b>`.
- "Right now" and "Based in" are the `tile-now` and `tile-place` tiles.

### Services
Each service is one `<li class="svc">` with a number, a title, a sentence and a short code tag. Copy a whole `<li>…</li>` to add one.

### Experience
Each job is one `<li class="job">`. The job that starts open has `class="job reveal open"` and `aria-expanded="true"` on its button; the others start closed. To add a job, copy a whole `<li class="job reveal">…</li>` block and change the date, title, company and bullet points.

Internships, Education and Certifications are the three cards in `<aside class="side-col">`. Each entry is one `<li>` with `<b>` (title), `<span>` (place) and `<time>` (dates).

### Skills
Each tool is an `<li data-s="…">` in `<ul class="skill-cloud">`. The `data-s` value says which category button lights it up:

`lang` Languages & web · `back` Frameworks & backend · `cms` CMS & builders · `seo` SEO & performance · `int` Integrations · `auto` Automation & AI · `test` Testing · `design` Design & tools

### Beyond work (flip cards)
Each hobby is one `<button class="hobby">`. The front shows the icon and the `<b>` title; `<span class="hobby-back">` is the text on the back. Update the `aria-label` too, so screen readers read the right thing.

### Special characters
Write `&amp;` for `&`, `&lt;` for `<` and `&gt;` for `>` in the HTML.

---

## 8. Projects

Each project in the Work section is one block:

```html
<article class="proj" data-cat="wordpress">
  <button class="proj-shot" type="button" aria-label="Open Pripsh details">
    <span class="win"><span class="win-bar"><i></i><i></i><i></i><span>pripsh.com</span></span>
    <span class="thumb" data-img="pripsh" data-fallback="Pripsh"></span></span>
  </button>
  <div class="proj-body">
    <p class="stack">WordPress</p>
    <h3>Pripsh</h3>
    <p class="desc">Designed and built this WordPress site…</p>
    <p class="links"><a href="https://www.pripsh.com/" target="_blank" rel="noopener">pripsh.com ↗</a></p>
  </div>
</article>
```

- `data-cat`: which filter shows it (`wordpress`, `custom-themes`, `integration`, `automation`). Use two with a space, e.g. `data-cat="wordpress integration"`.
- `data-img`: the image name in `js/config.js`. `data-fallback`: text on the placeholder.
- The text in the `win-bar` `<span>` is the address shown in the little browser bar.
- Remove the `<p class="links">` line if there is no public link.

Clicking a screenshot opens the **project viewer** (bigger image, description, links, Previous/Next, arrow keys). It reads everything from the card, so there's nothing else to update. Projects also appear in the **quick menu** automatically.

### Add a project
1. Copy a whole `<article class="proj" …>…</article>` block and paste it where you want it.
2. Change the text, `data-cat`, `data-img`, and the window-bar address.
3. Add a line for the new `data-img` name in `js/config.js`.

### Remove a project
Delete its whole `<article>` block. The filter counts update by themselves.

### The big first card
The first project has `class="proj proj-feature"`, which makes it twice as wide on large screens. Move `proj-feature` to another project to feature that one instead.

### Filter buttons
They are in `<div class="filters">`. The number next to each one is counted automatically. To add a filter, add a button with a new `data-filter="name"` and use the same name in some projects' `data-cat`.

---

## 9. Contact details and the quick message form

Contact details are in the Contact section of `index.html` (plus the LinkedIn, WhatsApp and email icons in the hero). The big email line copies the address when clicked; its `data-copy` attribute holds the text it copies.

**WhatsApp** links use `https://wa.me/91XXXXXXXXXX?text=…`. To change the number, search `index.html` and `js/main.js` for `91XXXXXXXXXX` and replace every one (country code first, no `+` or spaces).

**Quick message form:** nothing is sent to a server. When a visitor presses *Send by email* or *Send on WhatsApp*, their email app or WhatsApp opens with the message filled in, ready to send. The address and number it uses are at the top of `js/main.js` (`EMAIL` and `WHATSAPP`).

**Floating WhatsApp button (phones only):** the green round button. It hides while the hero or the Contact section is on screen.

---

## 10. Colours, fonts, themes and animations

All colours are variables at the top of `css/style.css`:

| Variable | Used for |
|---|---|
| `--accent` | Lime fills: buttons, highlights, the "Right now" tile |
| `--accent-text` | Accent used as text (darker green in light mode, so it stays readable) |
| `--violet` | The violet glow and gradients |
| `--bg`, `--card`, `--text`, `--muted`, `--line` | Background, cards, text, grey text, borders |

The first block is the **dark theme** (the default). The `:root[data-theme="light"]` block below it is the **light theme**. Change both when you change a colour. Visitors switch with the moon/sun button, and their choice is remembered.

**Fonts** are Syne (headings), Manrope (text) and DM Mono (labels), loaded from Google Fonts in `index.html`. To change them, replace that `<link>` and the three `--f-…` variables.

**Animations** (intro counter, letter reveal, dot field, scroll reveals, counters, custom cursor) switch off automatically for visitors who have "reduce motion" turned on in their system settings. The intro counter plays once per visit.

**Quick menu:** press **Ctrl + K** (⌘ K on Mac) or **/** to open it. Its entries are built in `js/main.js` (search for `var commands`); projects are added to it automatically.

---

## 11. Putting the site online

Upload **the contents of this folder**, with `index.html` at the top level and not inside another folder.

### Option A: GitHub Pages (current setup)
This repository is published with GitHub Pages at https://himanshupharswan.github.io/Portfolio-Himanshu-Singh/. Every push to the `main` branch updates the live site within a minute or two.

To set it up in another repository: **Settings** → **Pages** → *Source*: **Deploy from a branch** → branch `main`, folder `/ (root)` → **Save**.

### Option B: Netlify (free)
1. Go to https://app.netlify.com/drop
2. Drag the whole site folder onto the page.
3. You get a live link in a few seconds. Add your own domain later under *Domain management*.

### Option C: Hostinger / cPanel / any shared hosting
1. Open **File Manager** and go to `public_html` (or your domain's folder).
2. Upload a zip of this folder and **Extract** it there.
3. Check that `index.html` sits directly inside `public_html`, not in a subfolder.

### Link preview and moving to your own domain
When someone shares your link on LinkedIn, WhatsApp or X, they show `assets/og-image.png`. These tags need the full address. If the site moves to another domain, open `index.html`, find the comment that starts with `Share preview`, and replace `https://himanshupharswan.github.io/Portfolio-Himanshu-Singh/` in the four lines below it. Check the result with LinkedIn's Post Inspector (https://www.linkedin.com/post-inspector/).

---

## 12. Troubleshooting

### A Google Drive image doesn't show (you see the backup image or a placeholder)
- **Sharing:** the *file itself* must be **Anyone with the link → Viewer**. Test by opening the link in a private/incognito window. If Drive asks you to sign in, it isn't shared publicly.
- **Wrong link type:** use the link of the **image file**, not the folder. A folder link looks like `.../drive/folders/...` and won't work.
- **Typo:** check that the quotes and the comma at the end of the line in `config.js` are still there.
- **Just uploaded:** Drive can take a few minutes to serve a new file. Wait, then hard-refresh (Ctrl + F5).
- **HEIC / iPhone photos:** convert to JPG or PNG first. Not every browser shows HEIC.
- **Very large files (10 MB+):** resize to about 1600 px wide before uploading.
- **Still failing?** Download the image and use the local-file method (section 4c). That always works.

### An Unsplash image doesn't show
The link may have been removed. Pick another photo and copy its image address (section 4b), or use a Drive or local image instead.

### The whole page looks unstyled (plain text, no colours)
`css/style.css` isn't being found. Check that the `css` folder was uploaded next to `index.html` and that the name is lowercase.

### Nothing moves: no intro, filters don't work, no images
`js/main.js` or `js/config.js` has an error or wasn't uploaded.
- Press **F12** → **Console** tab. A red error shows the file and line number.
- The usual cause is a **missing comma or quote** in `config.js` after editing. Every image line except the last needs a comma at the end.

### "Download CV" shows a 404 / not found page
The PDF filename in `assets/` doesn't exactly match `resume:` in `config.js`. Letters must match exactly, including capitals.

### Changes don't appear after uploading
Your browser is showing a cached copy. Press **Ctrl + F5** (Windows) or **Cmd + Shift + R** (Mac), or check in a private window. On Netlify, check that the new deploy finished.

### Something looks broken on mobile
- Test with Chrome DevTools (**F12** → phone icon) at 375 px wide.
- Long words without spaces (a long URL as text) can push the layout. Put them inside a link or shorten the visible text.
- Avoid fixed widths (like `width: 500px`) in any CSS you add. Use `max-width` instead.

### The email or phone icon does nothing when clicked
`mailto:` and `tel:` links open the visitor's email or phone app. On a computer with no email app set up, nothing happens. That's normal, which is why the Contact section shows the details as text with **Copy** buttons.

### Fonts look different
Google Fonts didn't load (offline, or blocked on a network). The site falls back to the system font automatically. Nothing is broken.

### The quick menu doesn't open with Ctrl + K
Some browsers or extensions use Ctrl + K themselves. Use the search button in the top bar, or press **/** instead.

### The project viewer or quick menu looks unstyled
They use the `<dialog>` element, which all current browsers support. Update the browser if it's several years old.

---

## 13. Quick checklist after every change

- [ ] Saved the file
- [ ] Hard-refreshed the page (Ctrl + F5)
- [ ] Checked on a phone-size screen (F12 → phone icon)
- [ ] Checked both themes (moon/sun button)
- [ ] No red errors in F12 → Console
- [ ] Links open the right pages
- [ ] Pushed or re-uploaded **all** changed files

---

## 14. Credits and licences

- **Code and design:** written for this portfolio. It's yours to edit and reuse.
- **Fonts:** Syne, Manrope and DM Mono, via Google Fonts (SIL Open Font Licence).
- **Project photos (Unsplash Licence, free, no credit required):**
  | Key | Photographer | Source |
  |---|---|---|
  | n8n | dlxmedia.hu | https://unsplash.com/photos/Jrz9YXN1Vwc |
  | ghl | 1981 Digital | https://unsplash.com/photos/bf9sZBcGQl4 |
  | wpthemes | Unsplash | https://images.unsplash.com/photo-1555066931-4365d14bab8c |
- **Website screenshots** in `assets/img/` show the live project sites listed in section 4e. Those sites' content belongs to their owners.
- **Other backup images** in `assets/img/` were made for this site and are free to use.
