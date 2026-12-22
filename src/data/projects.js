/* =====================================================================
   PROJECTS — every project on the site comes from this one list.

   Each project:
     name      Title shown on the site
     img       Image name from src/data/config.js (images: { ... })
     cat       Filter: "wordpress", "custom-themes", "integration" or "automation"
     stack     Tools used
     desc      One or two sentences
     links     [["label", "https://..."], ...]   ([] = no public link)
     featured  true = also shown as a large card in "Selected work"

   Order here = order on the site. Add, remove or reorder freely.
   ===================================================================== */
const PROJECTS = [
  { name: "BullStreetEdge", img: "bullstreetedge", cat: "integration", stack: "WordPress · React · PHP", featured: true,
    desc: "Built the bullstreetedge.com website and connected it to the React web app, working alongside the React development team.",
    links: [["bullstreetedge.com", "https://bullstreetedge.com"], ["app.bullstreetedge.com", "https://app.bullstreetedge.com"]] },

  { name: "Online Reservation Services", img: "onlinereservation", cat: "custom-themes", stack: "WordPress · Custom theme", featured: true,
    desc: "Travel information hub on a custom theme: one search across airlines, airports, hotels, Amtrak stations and car rental brands, plus airline office and terminal guides.",
    links: [["onlinereservationservices.com", "https://onlinereservationservices.com/"]] },

  { name: "Quality Roofs & Exteriors", img: "qualityroofs", cat: "wordpress", stack: "WordPress · Elementor", featured: true,
    desc: "Designed and built the site for a Delaware roofing contractor, then tuned it for speed and performance.",
    links: [["qualityroofsandexteriors.com", "https://qualityroofsandexteriors.com/"]] },

  { name: "Airline Airport", img: "airlineairport", cat: "custom-themes", stack: "WordPress · Custom theme", featured: true,
    desc: "Aviation news and guide site on a custom theme, with airline, airport, route and terminal pages, a featured story layout and a live feed of the latest posts.",
    links: [["airline-airport.com", "https://airline-airport.com/"]] },

  { name: "Super Duper Heating & Cooling", img: "superduper", cat: "wordpress", stack: "WordPress · Elementor", featured: true,
    desc: "A fast WordPress site that presents AC, furnace, HVAC and plumbing services clearly.",
    links: [["superduperservices.com", "https://www.superduperservices.com/"]] },

  { name: "Webook Destinations", img: "webookdestinations", cat: "custom-themes", stack: "WordPress · PHP", featured: true,
    desc: "Airline information site with airline search, booking and office details, airport terminal pages and an interactive globe.",
    links: [["webookdestinations.com", "https://webookdestinations.com/"]] },

  { name: "Kings Queens Roofing", img: "kingsqueens", cat: "wordpress", stack: "WordPress · Elementor",
    desc: "Designed and built the site for a Brooklyn roofing contractor, then tuned it for speed and performance.",
    links: [["kingsqueensroofingny.com", "https://kingsqueensroofingny.com/"]] },

  { name: "Clearway Exteriors", img: "clearway", cat: "wordpress", stack: "WordPress · Elementor",
    desc: "A fast WordPress site that presents roofing, siding, window and storm damage services clearly.",
    links: [["clrwy.com", "https://clrwy.com/"]] },

  { name: "CSRA Site Work and Septic", img: "csrasitework", cat: "wordpress", stack: "WordPress · Elementor",
    desc: "A fast WordPress site that presents septic pumping, inspections, repair and drain cleaning clearly.",
    links: [["csrasiteworkandseptic.com", "https://csrasiteworkandseptic.com/"]] },

  { name: "Monk Technologies", img: "monktech", cat: "wordpress", stack: "WordPress · Elementor",
    desc: "Designed and built the site for a Noida technology company, then tuned it for speed and performance.",
    links: [["monktechnologies.net", "https://monktechnologies.net/"]] },

  { name: "XDC Towing", img: "xdctowing", cat: "wordpress", stack: "WordPress · Elementor",
    desc: "Designed and built the site for a New York towing company, then tuned it for speed and performance.",
    links: [["xdctowingnyc.com", "https://xdctowingnyc.com/"]] },

  { name: "Pripsh", img: "pripsh", cat: "wordpress", stack: "WordPress",
    desc: "Designed and built the site for a digital agency, then tuned it for speed and performance.",
    links: [["pripsh.com", "https://www.pripsh.com/"]] },

  { name: "Xaca company site & client builds", img: "xaca", cat: "wordpress", stack: "Elementor · Webflow · Node.js",
    desc: "Redesigned the company website in Elementor and built three client sites from scratch, responsive and cross-browser.",
    links: [] },

  { name: "Custom WordPress themes", img: "wpthemes", cat: "custom-themes", stack: "PHP · HTML · CSS · JavaScript",
    desc: "Several themes written from scratch in core PHP, front end and back end, versioned on GitHub.",
    links: [] },

  { name: "LegalBlow Pro", img: "legalblow", cat: "custom-themes", stack: "WordPress · Custom theme",
    desc: "Pro add-on for the LegalBlow theme for law firm websites: typography controls, a homepage slider, WooCommerce readiness and premium demos.",
    links: [["spiraclethemes.com", "https://spiraclethemes.com/legalblow-pro-addons/"]] },

  { name: "FlyAirlineAirports", img: "flyairlineairports", cat: "custom-themes", stack: "WordPress · Custom theme",
    desc: "Airport and airline guide with search, popular airports, terminals, check-in, baggage, parking and lounge details.",
    links: [["flyairlineairports.com", "https://www.flyairlineairports.com/"]] },

  { name: "Air Terminals Guide", img: "airterminalsguide", cat: "custom-themes", stack: "WordPress · PHP",
    desc: "Airport and terminal guide with search, terminal maps, check-in directions, security wait times and airline counter locations.",
    links: [["airterminalsguide.com", "https://www.airterminalsguide.com/"]] },

  { name: "Air Terminals Counter", img: "airterminalscounter", cat: "custom-themes", stack: "WordPress · PHP",
    desc: "Travel information site with search, airline terminal pages, airport navigation guides and a blog.",
    links: [["airterminalscounter.com", "https://www.airterminalscounter.com/"]] },

  { name: "Airports Insights", img: "airportsinsights", cat: "custom-themes", stack: "WordPress · PHP",
    desc: "Global airport guide with search, airport and airline terminal pages, plus quick links for wait times, check-in, maps and hotels.",
    links: [] },

  { name: "USA Airport", img: "usaairport", cat: "custom-themes", stack: "WordPress · PHP",
    desc: "Directory of US airports and terminals with search, plus check-in, baggage, parking, transit, dining and airport map guides.",
    links: [["usa-airport.com", "https://www.usa-airport.com/"]] },

  { name: "GlobalAirHQ", img: "globalairhq", cat: "custom-themes", stack: "WordPress · PHP",
    desc: "Worldwide directory of airline offices and headquarters, with airline and city search, contact details and airport terminal pages.",
    links: [["globalairhq.com", "https://www.globalairhq.com/"]] },

  { name: "Terminals Counter", img: "terminalscounter", cat: "custom-themes", stack: "WordPress · PHP",
    desc: "Airport terminal information with search, airline terminal pages, gates, facilities, parking, lounges and transport details.",
    links: [["terminalscounter.com", "https://www.terminalscounter.com/"]] },

  { name: "TerminalCounter", img: "terminalcounter", cat: "custom-themes", stack: "WordPress · PHP",
    desc: "All-in-one airport guide with airport search, airports grouped by country, airline terminal pages, arrivals, departures and travel tips.",
    links: [["terminalcounter.com", "https://terminalcounter.com/"]] },

  { name: "TechVibz Academy", img: "techvibzacademy", cat: "custom-themes", stack: "WordPress · PHP",
    desc: "Online IT training site with SAP, Microsoft and AI course pages, a course menu, callback and sign-up forms, learner reviews and a blog.",
    links: [["techvibzacademy.com", "https://techvibzacademy.com/en-in/"]] },

  { name: "Social post automation", img: "n8n", cat: "automation", stack: "n8n · AI",
    desc: "An n8n workflow that writes social media posts and schedules them, replacing a manual weekly task.",
    links: [] },

  { name: "GoHighLevel templates & workflows", img: "ghl", cat: "automation", stack: "GoHighLevel",
    desc: "Templates, campaigns and workflows built so the team can follow and manage them without help.",
    links: [] }
];

export default PROJECTS;
