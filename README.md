# Himanshu Singh: Portfolio

![Himanshu Singh, Web Developer: websites that load fast, rank well and keep working](assets/og-image.png)

My personal portfolio. I'm a web developer in Dehradun, India, working mainly with WordPress and custom PHP, plus React integrations, SEO and automation with n8n and GoHighLevel.

This version is dark and immersive: a live liquid-glass 3D scene, glass panels, an ice-to-violet gradient and small HUD details, set in Unbounded, Geist and Geist Mono.

## What's on the site

- **Boot screen:** a short terminal-style loader with a big gradient counter
- **Hero:** a live WebGL scene of iridescent liquid blobs that follow the cursor (or finger), ripple when clicked and pull apart as you scroll; a scrambled-letter name reveal; Dehradun coordinates and a live local clock
- **Stats:** four glass cards with count-up numbers and a glow that follows the pointer
- **Selected work:** six featured projects as large cards that stack on top of each other as you scroll
- **Archive:** all 25 projects in one table with filters, and a floating screenshot that follows the cursor
- **About, services, experience, toolbox:** a two-column layout with a sticky profile panel and section nav on the left; the about statement lights up word by word, service cards glow under the pointer, and job details expand
- **Playground:** hobby bubbles with real physics; grab and throw them with a mouse, or tap to shake them on a phone
- **Contact:** the liquid scene returns behind a big closing line, with email, one-click copy, LinkedIn and the resume

## Built with

Plain HTML, CSS and JavaScript, with no framework, no libraries and no build step. The 3D scene is a single ray-marched WebGL shader (`js/gl.js`).

- The 3D scene only renders while the hero or contact section is on screen, and lowers its own resolution on slower devices
- Without WebGL, a CSS gradient shows instead
- Respects the "reduce motion" setting: the scene draws one still frame and the other animations turn off
- WebP screenshots with JPG fallbacks

## Run it locally

Clone the repository and open `index.html` in a browser. There's nothing to install.

To add projects, change images or swap the resume, see [docs/GUIDE.md](docs/GUIDE.md).

## Contact

[LinkedIn](https://www.linkedin.com/in/himanshu-singh-web-developer/) · [Email](mailto:himanshupharswan67@gmail.com)
