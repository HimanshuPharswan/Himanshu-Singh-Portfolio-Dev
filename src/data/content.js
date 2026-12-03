/* =====================================================================
   PAGE TEXT — stats, services, experience, education, skills, hobbies.
   Projects are in projects.js, images and the resume in config.js.
   ===================================================================== */

export const STATS = [
  { n: 3, suffix: "yrs", label: "Building for the web", sr: "3 years" },
  { n: 50, suffix: "+", label: "Live websites maintained", sr: "50+" },
  { n: 45, suffix: "+", label: "Custom PHP sites built", sr: "45+" },
  { n: 60, suffix: "%", label: "Traffic growth on SEO pages", sr: "60%" },
];

export const SERVICES = [
  { title: "WordPress & Elementor", text: "Full site builds and redesigns in Elementor, tuned for page speed and usability.", tags: "WordPress · Elementor · Webflow" },
  { title: "Custom PHP & themes", text: "Core-PHP WordPress themes and plugins from scratch, and careful changes to existing sites.", tags: "PHP · MySQL · Git" },
  { title: "React & integrations", text: "React apps connected to WordPress, Stripe and Razorpay payments, REST APIs and login flows.", tags: "React · Node.js · REST" },
  { title: "SEO & performance", text: "On-page and technical SEO, clean site structure, Search Console, GA4 and Core Web Vitals.", tags: "Search Console · GA4 · CWV" },
  { title: "Automation", text: "n8n workflows and GoHighLevel templates, campaigns and workflows that save manual work.", tags: "n8n · GoHighLevel · AI" },
  { title: "Testing & fixes", text: "Cross-browser and cross-device testing, clear bug reports, and the fixes that follow.", tags: "Responsive · Debugging" },
];

// link: company website ("" = none). points: shown under "All responsibilities".
export const JOBS = [
  {
    when: "Now", role: "Part-time developer & freelance", company: "Independent", link: "",
    summary: "Working as a part-time developer and taking on freelance projects: WordPress builds, custom PHP, speed and SEO work, integrations and automation.",
    points: [],
    chips: ["WordPress", "PHP", "SEO", "n8n"],
  },
  {
    when: "Feb — Apr 2026", role: "Senior Designer & Developer", company: "Abbot Technologies", link: "https://abbottechnologies.com/",
    summary: "Led two live Elementor builds, connected a React app to WordPress with Stripe payments and login, and built GoHighLevel and n8n automation.",
    points: [
      "Led development of 2 live websites in Elementor, tuning page speed and usability.",
      "Connected a React app to WordPress, set up the Stripe payment gateway and API integrations, and built login/logout.",
      "Created website designs and layouts in Figma.",
      "Built GoHighLevel templates, campaigns and workflows that are simple to follow and manage.",
      "Built an n8n automation that generates and schedules social media posts.",
      "Tested the websites and React app on multiple devices, reported bugs and fixed them.",
    ],
    chips: ["Elementor", "React", "Stripe", "Figma", "GoHighLevel", "n8n"],
  },
  {
    when: "Mar 2025 — Feb 2026", role: "Web Developer", company: "Xaca Technologies", link: "",
    summary: "Built 45+ custom PHP websites from scratch, redesigned the company site and kept 50+ live sites updated, fast and secure.",
    points: [
      "Built 45+ websites from scratch in custom PHP, focused on speed and functionality.",
      "Redesigned the company website in Elementor to improve engagement and visual design.",
      "Developed custom WordPress plugins and integrated the Razorpay payment gateway.",
      "Built 3 client websites from scratch with Elementor, Webflow and Node.js.",
      "Maintained 50+ live websites: updates, custom PHP changes, performance and security.",
      "Applied on-page and technical SEO, and used Google Search Console to find and resolve site errors.",
      "Managed hosting and deployment, improved Core Web Vitals, and tracked traffic with GA4.",
      "Checked sites across browsers and devices, reported bugs, and fixed them.",
    ],
    chips: ["PHP", "WordPress", "Razorpay", "Webflow", "Node.js", "GA4"],
  },
  {
    when: "Jan 2024 — Jan 2025", role: "Junior Web Developer", company: "Spiracle Themes", link: "https://spiraclethemes.com/",
    summary: "Built custom core-PHP WordPress themes, designed 450+ visual assets and shipped SEO-friendly pages behind a 60% traffic increase.",
    points: [
      "Built 2+ live projects with custom core-PHP WordPress themes, using Git and GitHub.",
      "Designed 450+ visual assets in Canva, Microsoft Designer and Photoshop, lifting engagement by 30%.",
      "Built responsive, SEO-friendly pages that contributed to a 60% increase in traffic.",
      "Collaborated with the team on Shopify projects and Figma designs.",
    ],
    chips: ["PHP", "WordPress", "Git", "Shopify", "Photoshop"],
  },
];

export const INTERNSHIPS = [
  ["UI/UX Intern", "CyberClipper InfoTech LLP · Remote", "Sep — Dec 2025"],
  ["Digital Marketing, SEO & Web Dev", "AI With Ashok, UK · Remote", "Dec 2024 — Jan 2025"],
  ["Python Development Intern", "Future Interns · Remote", "Aug — Sep 2024"],
  ["WordPress Developer Intern", "Investors Forum India · Onsite", "Aug — Nov 2023"],
  ["Web Development Intern", "Teachnook · Remote", "Sep — Nov 2022"],
];

export const EDUCATION = [
  ["B.Tech, Computer Science & Engineering", "Graphic Era Hill University · CGPA 7.48", "2020 — 2024"],
  ["Senior Secondary (10+2)", "Kendriya Vidyalaya, IMA Dehradun · 79%", "2020"],
];

export const CERTIFICATES = [
  ["Python Basics", "Geekster & Coursera", "2023"],
  ["Advanced Cyber Security: Threats and Governance", "Great Learning", "2023"],
  ["UI/UX Design", "Investors Forum India", "2023"],
];

export const TOOLBOX = [
  ["Languages & web", ["HTML5", "CSS3", "JavaScript", "PHP", "SQL"]],
  ["Frameworks & backend", ["React.js", "Node.js", "REST APIs", "MySQL", "Oracle", "Hosting & deployment"]],
  ["CMS & builders", ["WordPress", "Custom plugins", "Elementor", "Webflow", "Shopify"]],
  ["SEO & performance", ["Technical SEO", "On-page SEO", "Search Console", "Core Web Vitals", "GA4", "Speed optimisation"]],
  ["Integrations", ["Razorpay", "Stripe", "WordPress + React", "API integration"]],
  ["Automation & AI", ["n8n", "GoHighLevel", "Claude", "ChatGPT", "Gemini"]],
  ["Testing", ["Cross-browser", "Cross-device", "Responsive", "Debugging"]],
  ["Design & tools", ["Figma", "Canva", "Photoshop", "Git / GitHub", "VS Code"]],
];

// icon: one of the names in components/Hobbies.jsx (ICONS)
export const HOBBIES = [
  { icon: "trophy", title: "Football", text: "1st place, Graphic Era University, 2024", big: true },
  { icon: "bike", title: "Motorcycle riding", text: "Open roads on two wheels" },
  { icon: "mountain", title: "Mountain treks", text: "Long trails, high views" },
  { icon: "cube", title: "Rubik's Cube", text: "Puzzles, solved" },
  { icon: "book", title: "Itihasa epics", text: "Mahabharata & Ramayana" },
  { icon: "dumbbell", title: "Workouts", text: "Staying strong and active" },
  { icon: "film", title: "Movies & anime", text: "Great stories on screen" },
  { icon: "spark", title: "Learning new tech", text: "New skills through online courses" },
  { icon: "news", title: "Tech & auto news", text: "Gadgets, bikes and cars" },
];
