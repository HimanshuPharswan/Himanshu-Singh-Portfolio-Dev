# Himanshu Singh: Portfolio

![Himanshu Singh, Web Developer: websites that load fast, rank well and keep working](public/assets/og-image.png)

My personal portfolio. I'm a web developer in Dehradun, India, working mainly with WordPress and custom PHP, plus React integrations, SEO and automation with n8n and GoHighLevel.

This version is dark and immersive: a live 3D wave field of glowing dots, glass panels, an ice-to-violet gradient and small HUD details, set in Unbounded, Geist and Geist Mono.

## What's on the site

- **Boot screen:** a short terminal-style loader with a big gradient counter
- **Hero:** a WebGL field of dots that rolls like a slow sea; the cursor lifts the dots under it and a click (or tap) sends a ripple ring across; a scrambled-letter name reveal, Dehradun coordinates and a live local clock
- **Stats:** four glass cards with count-up numbers
- **Selected work:** six featured projects, each in a browser-style frame that shows the whole screenshot
- **Archive:** all 25 projects in one table with filters, and a floating screenshot that follows the cursor
- **About, services, experience, toolbox:** a sticky profile panel and section nav on the left; the about statement lights up word by word and job details expand
- **Tools of the trade:** a glass box full of logo balls, one per language, framework or tool; drag and throw them, or click to bounce them
- **Off the clock:** a grid of hobby tiles, led by football
- **Contact:** the wave field returns behind a big closing line, with email, one-click copy, LinkedIn and the resume

## Built with

React 18 and Vite. The wave field is a single WebGL draw call (`src/components/WaveField.jsx`); there are no other runtime libraries.

- The wave field only draws while the hero or contact section is on screen, and uses fewer dots on phones
- Without WebGL, a soft gradient shows instead
- Respects the "reduce motion" setting: the field draws one still frame and the other animations turn off
- WebP screenshots with JPG fallbacks

## Run it locally

You need [Node.js](https://nodejs.org/) 18 or newer.

```
npm install
npm run dev
```

Then open the address it prints (usually http://localhost:5173). `npm run build` makes the finished site in `dist/`.

To add projects, change images, edit text or swap the resume, see [docs/GUIDE.md](docs/GUIDE.md).

## Contact

[LinkedIn](https://www.linkedin.com/in/himanshu-singh-web-developer/) · [Email](mailto:himanshupharswan67@gmail.com)
