/* =====================================================================
   SITE CONFIG — images and the resume link.

   HOW TO ADD / CHANGE AN IMAGE FROM GOOGLE DRIVE
   1. Upload the image to Google Drive.
   2. Right-click the image > Share > General access: "Anyone with the link" (Viewer).
   3. Right-click > Share > Copy link.
   4. Paste that link between the quotes below (any Drive link format works).

   TO SWAP AN IMAGE LATER WITHOUT TOUCHING THIS FILE
   Right-click the image in Drive > File information > Manage versions >
   Upload new version. The link stays the same, so the site picks up the new image.

   Project images are screenshots and files in public/assets/img/, plus a few free
   Unsplash photos (Unsplash License). Replace any of them whenever you like.
   If a link ever fails to load, the site falls back to the matching
   starter image in public/assets/img/ (e.g. public/assets/img/n8n.jpg).
   ===================================================================== */

const SITE_CONFIG = {
  // Resume shown by the "Download CV" button.
  // Keep the local file, or paste a Drive link to your resume PDF instead.
  resume: "assets/HimanshuSingh_WebDeveloper.pdf",

  images: {
    profile:        "",   // your photo (square works best, at least 600x600)
    bullstreetedge: "assets/img/bullstreetedge-site.webp",   // BullStreetEdge website screenshot
    wpthemes:       "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=75",   // custom WordPress theme screenshot
    n8n:            "https://images.unsplash.com/photo-1745848413078-f85af10e5bf2?auto=format&fit=crop&w=1200&q=75",   // n8n workflow screenshot
    ghl:            "https://images.unsplash.com/photo-1686061593213-98dad7c599b9?auto=format&fit=crop&w=1200&q=75",   // GoHighLevel workflow / template screenshot
    xaca:           "assets/img/xaca-logo.webp",   // Xaca Technologies logo
    qualityroofs:   "assets/img/qualityroofs.webp",   // Quality Roofs & Exteriors website screenshot
    superduper:     "assets/img/superduper.webp",   // Super Duper Heating & Cooling website screenshot
    csrasitework:   "assets/img/csrasitework.webp",   // CSRA Site Work and Septic website screenshot
    kingsqueens:    "assets/img/kingsqueens.webp",   // Kings Queens Roofing website screenshot
    clearway:       "assets/img/clearway.webp",   // Clearway Exteriors website screenshot
    monktech:       "assets/img/monktech.webp",   // Monk Technologies website screenshot
    xdctowing:      "assets/img/xdctowing.webp",   // XDC Towing website screenshot
    pripsh:         "assets/img/pripsh.webp",   // Pripsh website screenshot
    legalblow:      "assets/img/legalblow.webp",   // LegalBlow Pro page screenshot
    airterminalsguide:   "assets/img/airterminalsguide.webp",   // Air Terminals Guide website screenshot
    airterminalscounter: "assets/img/airterminalscounter.webp",   // Air Terminals Counter website screenshot
    airportsinsights:    "assets/img/airportsinsights.webp",   // Airports Insights website screenshot
    usaairport:          "assets/img/usaairport.webp",   // USA Airport website screenshot
    webookdestinations:  "assets/img/webookdestinations.webp",   // Webook Destinations website screenshot
    globalairhq:         "assets/img/globalairhq.webp",   // GlobalAirHQ website screenshot
    flyairlineairports:  "assets/img/flyairlineairports.webp",   // FlyAirlineAirports website screenshot
    terminalscounter:    "assets/img/terminalscounter.webp",   // Terminals Counter website screenshot
    terminalcounter:     "assets/img/terminalcounter.webp",   // TerminalCounter website screenshot
    airlineairport:      "assets/img/airlineairport.webp",   // Airline Airport website screenshot
    onlinereservation:   "assets/img/onlinereservation.webp",   // Online Reservation Services website screenshot
    techvibzacademy:     "assets/img/techvibzacademy.webp"  // TechVibz Academy website screenshot
  }
};

export default SITE_CONFIG;
