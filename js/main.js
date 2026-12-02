/* =====================================================================
   Himanshu Singh portfolio: behaviour
   Plain JavaScript, no libraries. Every feature is a small block below and
   fails quietly if its part of the page is missing.
   ===================================================================== */
(function () {
  "use strict";
  var cfg = window.SITE_CONFIG || { images: {} };
  var root = document.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var EMAIL = "himanshupharswan67@gmail.com";
  var WHATSAPP = "91XXXXXXXXXX";
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };

  /* ---------- Google Drive link -> direct image URL ----------
     Accepts: drive.google.com/file/d/ID/view, open?id=ID, uc?id=ID, or a bare ID. */
  function driveId(link) {
    if (!link) return "";
    link = String(link).trim();
    var m = link.match(/\/d\/([\w-]{20,})/) || link.match(/[?&]id=([\w-]{20,})/);
    if (m) return m[1];
    if (/^[\w-]{20,}$/.test(link)) return link;
    return "";
  }
  function imageUrl(link) {
    var id = driveId(link);
    if (id) return "https://lh3.googleusercontent.com/d/" + id + "=w1400";
    return link || "";
  }
  function driveFileUrl(link) {
    var id = driveId(link);
    return id ? "https://drive.google.com/file/d/" + id + "/view" : link;
  }

  /* ---------- images ---------- */
  $$("[data-img]").forEach(function (box) {
    var key = box.getAttribute("data-img");
    var fallback = box.getAttribute("data-fallback") || "";
    if (box.classList.contains("thumb")) {
      box.innerHTML = '<span class="ph"><b></b><span>image coming soon</span></span>';
      box.querySelector("b").textContent = fallback;
    }
    var link = cfg.images && cfg.images[key];
    var src = imageUrl(link);
    if (!src) return;
    var img = new Image();
    img.alt = key === "profile" ? "Himanshu Singh" : fallback + " website screenshot";
    img.loading = key === "profile" ? "eager" : "lazy";
    img.decoding = "async";
    img.referrerPolicy = "no-referrer";
    // Try in order: main URL -> Drive thumbnail URL (Drive links only) -> local backup image.
    var id = driveId(link), queue = [];
    if (id) queue.push("https://drive.google.com/thumbnail?id=" + id + "&sz=w1400");
    if (key !== "profile") queue.push("assets/img/" + key + ".jpg");
    img.style.opacity = "0";
    img.onload = function () { img.style.opacity = ""; box.classList.add("has-img"); };
    img.onerror = function () { if (queue.length) img.src = queue.shift(); else img.remove(); };
    img.src = src;
    box.appendChild(img);
  });

  /* ---------- resume link ---------- */
  var cv = $("#cv-link");
  if (cv && cfg.resume) cv.href = driveFileUrl(cfg.resume);

  /* ---------- split headings into letters (for the hover wobble and intro) ---------- */
  $$(".split").forEach(function (el) {
    var text = el.textContent, i = 0;
    el.setAttribute("aria-label", text);
    el.textContent = "";
    text.split("").forEach(function (c) {
      var s = document.createElement("span");
      s.className = "ch";
      s.setAttribute("aria-hidden", "true");
      s.textContent = c === " " ? " " : c;
      s.style.setProperty("--i", i++);
      el.appendChild(s);
    });
  });

  /* ---------- intro loader ---------- */
  var loadNum = $("#load-num"), loaderBar = $(".loader-bar");
  function finishIntro() {
    if (root.classList.contains("loaded")) return;
    root.classList.add("loaded");
    // after the letters have risen, let them react to hover without the intro delay
    setTimeout(function () { $$(".hero-title .ch").forEach(function (c) { c.classList.add("done"); }); }, 1700);
  }
  (function runLoader() {
    var seen = false;
    try { seen = sessionStorage.getItem("hs-intro") === "1"; sessionStorage.setItem("hs-intro", "1"); } catch (e) {}
    if (reduce || seen) { finishIntro(); return; }
    var start = performance.now(), dur = 950;
    (function step(now) {
      var t = Math.min((now - start) / dur, 1);
      var eased = 1 - Math.pow(1 - t, 3);
      if (loadNum) loadNum.textContent = Math.round(eased * 100);
      if (loaderBar) loaderBar.style.setProperty("--load", eased);
      if (t < 1) requestAnimationFrame(step); else setTimeout(finishIntro, 150);
    })(start);
    setTimeout(finishIntro, 3000); // safety net
  })();

  /* ---------- rotating role ---------- */
  var roles = ["Web Developer", "WordPress Developer", "PHP Developer", "Elementor Expert", "Automation Builder"];
  var roleEl = $("#role");
  if (roleEl && !reduce) {
    var r = 0;
    setInterval(function () {
      roleEl.classList.add("out");
      setTimeout(function () {
        r = (r + 1) % roles.length;
        roleEl.textContent = roles[r];
        roleEl.classList.remove("out");
        roleEl.classList.add("pre");
        void roleEl.offsetWidth;
        roleEl.classList.remove("pre");
      }, 420);
    }, 2600);
  }

  /* ---------- live Dehradun clock ---------- */
  var clocks = $$("[data-clock]");
  function tickClock() {
    var t;
    try { t = new Intl.DateTimeFormat("en-IN", { hour: "2-digit", minute: "2-digit", hour12: true, timeZone: "Asia/Kolkata" }).format(new Date()); }
    catch (e) { t = ""; }
    clocks.forEach(function (c) { c.textContent = t.toUpperCase(); });
  }
  if (clocks.length) { tickClock(); setInterval(tickClock, 15000); }

  /* ---------- hero: interactive dot field ---------- */
  (function dotField() {
    var canvas = $(".hero-canvas");
    if (!canvas || !canvas.getContext) return;
    var ctx = canvas.getContext("2d"), hero = canvas.parentElement;
    var dots = [], w = 0, h = 0, dpr = 1, gap = 30, mouse = { x: -9999, y: -9999 }, visible = true, running = false;
    var colors = {};
    function readColors() {
      var cs = getComputedStyle(root);
      colors.dot = root.getAttribute("data-theme") === "light" ? "rgba(17,17,20,.16)" : "rgba(255,255,255,.13)";
      colors.hot = cs.getPropertyValue("--accent-text").trim() || "#c8ff4d";
    }
    function build() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = hero.clientWidth; h = hero.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      gap = w < 620 ? 24 : 30;
      dots = [];
      for (var y = gap / 2; y < h; y += gap) for (var x = gap / 2; x < w; x += gap) dots.push({ ox: x, oy: y, x: x, y: y });
      draw();
    }
    function draw() {
      ctx.clearRect(0, 0, w, h);
      var R = 150;
      for (var i = 0; i < dots.length; i++) {
        var d = dots[i], dx = d.ox - mouse.x, dy = d.oy - mouse.y, dist = Math.sqrt(dx * dx + dy * dy);
        var tx = d.ox, ty = d.oy, near = 0;
        if (dist < R) {
          near = 1 - dist / R;
          var push = near * 26;
          tx += (dx / (dist || 1)) * push; ty += (dy / (dist || 1)) * push;
        }
        d.x += (tx - d.x) * 0.15; d.y += (ty - d.y) * 0.15;
        ctx.beginPath();
        ctx.fillStyle = near > 0.05 ? colors.hot : colors.dot;
        ctx.globalAlpha = near > 0.05 ? 0.25 + near * 0.75 : 1;
        ctx.arc(d.x, d.y, 1.2 + near * 1.8, 0, 6.283);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }
    function loop() {
      if (!visible) { running = false; return; }
      draw();
      requestAnimationFrame(loop);
    }
    function start() { if (!running && !reduce) { running = true; requestAnimationFrame(loop); } }
    readColors(); build();
    window.addEventListener("resize", build);
    hero.addEventListener("pointermove", function (e) {
      var b = canvas.getBoundingClientRect();
      mouse.x = e.clientX - b.left; mouse.y = e.clientY - b.top;
    });
    hero.addEventListener("pointerleave", function () { mouse.x = mouse.y = -9999; });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (en) { visible = en[0].isIntersecting; if (visible) start(); }).observe(hero);
    }
    start();
    document.addEventListener("themechange", function () { readColors(); draw(); });
  })();

  /* ---------- marquee: repeat the list so it loops seamlessly ---------- */
  var track = $(".marquee-track");
  if (track) {
    var clone = track.innerHTML;
    track.insertAdjacentHTML("beforeend", clone);
    $$("span, b", track).slice(track.children.length / 2).forEach(function (el) { el.setAttribute("aria-hidden", "true"); });
  }

  /* ---------- reveal on scroll + number counters ---------- */
  function countUp(el) {
    var to = +el.getAttribute("data-to"), suffix = el.getAttribute("data-suffix") || "";
    if (reduce) { el.textContent = to + suffix; return; }
    var start = performance.now(), dur = 1400;
    (function step(now) {
      var t = Math.min((now - start) / dur, 1), v = Math.round(to * (1 - Math.pow(1 - t, 4)));
      el.textContent = v + suffix;
      if (t < 1) requestAnimationFrame(step);
    })(start);
  }
  var reveals = $$(".reveal");
  reveals.forEach(function (el) {
    var sibs = $$(":scope > .reveal", el.parentElement);
    var idx = sibs.indexOf(el);
    if (idx > 0) el.style.setProperty("--d", (Math.min(idx, 6) * 0.07) + "s");
  });
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add("in");
        $$(".count", e.target).forEach(countUp);
        io.unobserve(e.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- pointer spotlight on cards ---------- */
  document.addEventListener("pointermove", function (e) {
    var s = e.target.closest && e.target.closest(".spot");
    if (!s) return;
    var b = s.getBoundingClientRect();
    s.style.setProperty("--mx", (e.clientX - b.left) + "px");
    s.style.setProperty("--my", (e.clientY - b.top) + "px");
  }, { passive: true });

  /* ---------- top bar: hide on scroll down, active section, progress ---------- */
  var topbar = $(".topbar"), nav = $(".nav"), progress = $(".progress");
  var navLinks = $$(".nav a");
  var pill = document.createElement("span");
  pill.className = "nav-pill";
  if (nav) nav.appendChild(pill);
  var sectionIds = ["about", "services", "experience", "work", "beyond", "contact"];
  var lastY = window.scrollY;
  function movePill(a) {
    if (!a) { pill.style.opacity = "0"; return; }
    pill.style.opacity = "1";
    pill.style.left = a.offsetLeft + "px";
    pill.style.width = a.offsetWidth + "px";
  }
  function onScroll() {
    var y = window.scrollY, max = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.setProperty("--p", max > 0 ? y / max : 0);
    if (topbar) {
      if (y < 400 || y < lastY - 6) topbar.classList.remove("tucked");
      else if (y > lastY + 6 && !document.body.classList.contains("locked")) topbar.classList.add("tucked");
    }
    if (Math.abs(y - lastY) > 6 || y < 400) lastY = y;
    var current = null;
    sectionIds.forEach(function (id) {
      var s = document.getElementById(id);
      if (s && s.getBoundingClientRect().top < window.innerHeight * 0.4) current = id;
    });
    if (current === "beyond") current = "work";
    if (window.innerHeight + y >= document.documentElement.scrollHeight - 4) current = "contact";
    var activeLink = null;
    navLinks.forEach(function (a) {
      var on = a.getAttribute("href") === "#" + current;
      a.classList.toggle("active", on);
      if (on) { a.setAttribute("aria-current", "location"); activeLink = a; } else a.removeAttribute("aria-current");
    });
    movePill(activeLink);
    updateTimeline();
  }

  /* ---------- timeline: line fills as you scroll ---------- */
  var timeline = $(".timeline");
  function updateTimeline() {
    if (!timeline) return;
    var b = timeline.getBoundingClientRect(), mid = window.innerHeight * 0.6;
    var p = Math.max(0, Math.min(1, (mid - b.top) / b.height));
    timeline.style.setProperty("--tl", p);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);

  /* ---------- timeline accordion ---------- */
  $$(".job-head").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var job = btn.closest(".job"), open = !job.classList.contains("open");
      job.classList.toggle("open", open);
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      setTimeout(updateTimeline, 600);
    });
  });

  /* ---------- mobile menu ---------- */
  var menuBtn = $("#menu-btn"), menu = $("#mobile-menu");
  function setMenu(open) {
    if (!menu || !menuBtn) return;
    menu.hidden = !open;
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.classList.toggle("locked", open);
    if (open) topbar.classList.remove("tucked");
  }
  if (menuBtn) menuBtn.addEventListener("click", function () { setMenu(menu.hidden); });
  $$("#mobile-menu a").forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });
  window.addEventListener("resize", function () { if (window.innerWidth > 1080) setMenu(false); });

  /* ---------- theme toggle ---------- */
  var toggle = $("#theme-toggle"), metaTheme = $('meta[name="theme-color"]');
  function isDark() { return root.getAttribute("data-theme") !== "light"; }
  function syncTheme() {
    var dark = isDark();
    if (toggle) { toggle.setAttribute("aria-pressed", dark ? "true" : "false"); toggle.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode"); }
    if (metaTheme) metaTheme.setAttribute("content", dark ? "#0b0b0d" : "#f4f3ee");
    document.dispatchEvent(new Event("themechange"));
  }
  function flipTheme() {
    var next = isDark() ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("hs-theme", next); } catch (e) {}
    syncTheme();
  }
  if (toggle) toggle.addEventListener("click", flipTheme);
  syncTheme();

  /* ---------- custom cursor + magnetic buttons (mouse only) ---------- */
  if (finePointer && !reduce) {
    var cursor = $(".cursor"), dot = $(".cursor-dot"), ring = $(".cursor-ring");
    var cx = -100, cy = -100, rx = -100, ry = -100;
    document.addEventListener("pointermove", function (e) {
      cx = e.clientX; cy = e.clientY;
      cursor.classList.remove("hidden");
      var hot = e.target.closest && e.target.closest("a, button, label, input, textarea, .proj-shot, [role=option]");
      cursor.classList.toggle("hover", !!hot);
    }, { passive: true });
    document.addEventListener("pointerleave", function () { cursor.classList.add("hidden"); });
    (function follow() {
      rx += (cx - rx) * 0.18; ry += (cy - ry) * 0.18;
      dot.style.transform = "translate(" + cx + "px," + cy + "px)";
      ring.style.transform = "translate(" + rx + "px," + ry + "px)";
      requestAnimationFrame(follow);
    })();

    $$(".magnetic").forEach(function (el) {
      el.addEventListener("pointermove", function (e) {
        var b = el.getBoundingClientRect();
        var x = (e.clientX - b.left - b.width / 2) * 0.25, y = (e.clientY - b.top - b.height / 2) * 0.35;
        el.style.transform = "translate(" + x + "px," + y + "px)";
      });
      el.addEventListener("pointerleave", function () { el.style.transform = ""; });
    });

    /* project screenshots tilt toward the pointer */
    $$(".proj-shot").forEach(function (shot) {
      var win = $(".win", shot);
      shot.addEventListener("pointermove", function (e) {
        var b = shot.getBoundingClientRect();
        var px = (e.clientX - b.left) / b.width - 0.5, py = (e.clientY - b.top) / b.height - 0.5;
        win.style.setProperty("--ry", (px * 10) + "deg");
        win.style.setProperty("--rx", (-py * 8) + "deg");
      });
      shot.addEventListener("pointerleave", function () { win.style.setProperty("--rx", "0deg"); win.style.setProperty("--ry", "0deg"); });
    });
  }

  /* ---------- skills: light up a category ---------- */
  var cloud = $(".skill-cloud"), catBtns = $$(".skill-cats button"), chosen = "all";
  function showSkills(cat) {
    if (!cloud) return;
    cloud.classList.toggle("filtering", cat !== "all");
    $$("li", cloud).forEach(function (li) { li.classList.toggle("hit", li.getAttribute("data-s") === cat); });
  }
  catBtns.forEach(function (b) {
    var cat = b.getAttribute("data-skill");
    b.addEventListener("click", function () {
      chosen = cat;
      catBtns.forEach(function (x) { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      showSkills(cat);
    });
    if (finePointer) {
      b.addEventListener("mouseenter", function () { showSkills(cat); });
      b.addEventListener("mouseleave", function () { showSkills(chosen); });
    }
  });

  /* ---------- project filters (with counts) ---------- */
  var projects = $$(".proj"), filterBtns = $$(".filters button");
  filterBtns.forEach(function (b) {
    var f = b.getAttribute("data-filter");
    var n = f === "all" ? projects.length : projects.filter(function (p) { return p.getAttribute("data-cat").split(" ").indexOf(f) > -1; }).length;
    var sup = $("sup", b);
    if (sup) sup.textContent = n;
    b.addEventListener("click", function () {
      filterBtns.forEach(function (x) { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      var i = 0;
      projects.forEach(function (p) {
        var show = f === "all" || p.getAttribute("data-cat").split(" ").indexOf(f) > -1;
        p.hidden = !show;
        if (show) p.style.animationDelay = (Math.min(i++, 8) * 0.05) + "s";
      });
    });
  });

  /* ---------- project viewer ---------- */
  var viewer = $("#viewer"), current = 0;
  function visibleProjects() { return projects.filter(function (p) { return !p.hidden; }); }
  function fillViewer(p) {
    var list = visibleProjects();
    current = list.indexOf(p);
    var media = $(".viewer-media", viewer);
    media.innerHTML = "";
    var img = $(".thumb img", p);
    if (img && $(".thumb", p).classList.contains("has-img")) {
      var big = new Image();
      big.src = img.currentSrc || img.src; big.alt = img.alt;
      media.appendChild(big);
    } else {
      media.innerHTML = '<span class="ph"><b></b><span>image coming soon</span></span>';
      $("b", media).textContent = $("h3", p).textContent;
    }
    $("#viewer-stack").textContent = $(".stack", p).textContent;
    $("#viewer-title").textContent = $("h3", p).textContent;
    $("#viewer-desc").textContent = $(".desc", p).textContent;
    var links = $("#viewer-links");
    links.innerHTML = "";
    var src = $(".links", p);
    if (src) links.innerHTML = src.innerHTML;
    $("#viewer-count").textContent = (current + 1) + " / " + list.length;
  }
  function openViewer(p) {
    if (!viewer || !viewer.showModal) return;
    fillViewer(p);
    if (!viewer.open) viewer.showModal();
    document.body.classList.add("locked");
  }
  function stepViewer(d) {
    var list = visibleProjects();
    fillViewer(list[(current + d + list.length) % list.length]);
  }
  projects.forEach(function (p) {
    $(".proj-shot", p).addEventListener("click", function () { openViewer(p); });
  });
  if (viewer) {
    viewer.addEventListener("click", function (e) {
      if (e.target === viewer || e.target.closest("[data-close]")) viewer.close();
      var s = e.target.closest("[data-step]");
      if (s) stepViewer(+s.getAttribute("data-step"));
    });
    viewer.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") stepViewer(1);
      if (e.key === "ArrowLeft") stepViewer(-1);
    });
    viewer.addEventListener("close", function () { document.body.classList.remove("locked"); });
  }

  /* ---------- hobbies: flip ---------- */
  $$(".hobby").forEach(function (h) {
    h.setAttribute("aria-pressed", "false");
    h.addEventListener("click", function () {
      var on = h.classList.toggle("flipped");
      h.setAttribute("aria-pressed", on ? "true" : "false");
    });
  });

  /* ---------- toast + copy ---------- */
  var toastEl = $(".toast"), toastTimer;
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("show"); }, 2200);
  }
  function copyText(text) {
    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      var ok = false;
      try { ok = document.execCommand("copy"); } catch (e) {}
      ta.remove();
      toast(ok ? "Copied " + text : text);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { toast("Copied " + text); }, fallback);
    else fallback();
  }
  $$("[data-copy]").forEach(function (b) {
    b.addEventListener("click", function () {
      copyText(b.getAttribute("data-copy"));
      if (b.classList.contains("copy")) { b.textContent = "Copied"; setTimeout(function () { b.textContent = "Copy"; }, 1600); }
    });
  });

  /* ---------- quick message form ---------- */
  var form = $("#quick-form");
  if (form) {
    var via = "email";
    $$("[data-via]", form).forEach(function (b) { b.addEventListener("click", function () { via = b.getAttribute("data-via"); }); });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.elements.name.value.trim(), msg = form.elements.message.value.trim();
      var topic = (form.querySelector("input[name=topic]:checked") || {}).value || "a project";
      var err = $(".form-error", form);
      if (!name || !msg) { err.hidden = false; (name ? form.elements.message : form.elements.name).focus(); return; }
      err.hidden = true;
      var body = "Hi Himanshu,\n\nI'm " + name + " and I'd like to talk about " + topic + ".\n\n" + msg;
      if (via === "whatsapp") {
        window.open("https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(body), "_blank", "noopener");
      } else {
        location.href = "mailto:" + EMAIL + "?subject=" + encodeURIComponent("Project enquiry: " + topic) + "&body=" + encodeURIComponent(body);
      }
      toast("Opening " + (via === "whatsapp" ? "WhatsApp" : "your email app") + "…");
    });
  }

  /* ---------- quick menu (Ctrl/Cmd + K) ---------- */
  var palette = $("#palette"), pInput = $("#palette-input"), pList = $("#palette-list"), pItems = [], pSel = 0;
  function goTo(id) { var el = document.getElementById(id); if (el) el.scrollIntoView({ behavior: reduce ? "auto" : "smooth" }); }
  var commands = [
    { icon: "↗", label: "About", hint: "Section", run: function () { goTo("about"); } },
    { icon: "↗", label: "Services", hint: "Section", run: function () { goTo("services"); } },
    { icon: "↗", label: "Experience & skills", hint: "Section", run: function () { goTo("experience"); } },
    { icon: "↗", label: "Work", hint: "Section", run: function () { goTo("work"); } },
    { icon: "↗", label: "Beyond work", hint: "Section", run: function () { goTo("beyond"); } },
    { icon: "↗", label: "Contact", hint: "Section", run: function () { goTo("contact"); } },
    { icon: "◐", label: "Toggle light / dark theme", hint: "Action", run: flipTheme },
    { icon: "⧉", label: "Copy email address", hint: "Action", run: function () { copyText(EMAIL); } },
    { icon: "↓", label: "Download CV", hint: "Action", run: function () { window.open(cv ? cv.href : "assets/HimanshuSingh_WebDeveloper.pdf", "_blank", "noopener"); } },
    { icon: "in", label: "Open LinkedIn", hint: "Link", run: function () { window.open("https://www.linkedin.com/in/himanshu-singh-web-developer/", "_blank", "noopener"); } },
    { icon: "✆", label: "Chat on WhatsApp", hint: "Link", run: function () { window.open("https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent("Hi Himanshu, I want to discuss a Project with you"), "_blank", "noopener"); } },
    { icon: "@", label: "Send an email", hint: "Link", run: function () { location.href = "mailto:" + EMAIL; } }
  ];
  projects.forEach(function (p) {
    commands.push({ icon: "◼", label: $("h3", p).textContent, hint: "Project", run: function () {
      if (p.hidden) { var all = $('.filters [data-filter="all"]'); if (all) all.click(); }
      goTo("work");
      setTimeout(function () { openViewer(p); }, reduce ? 0 : 450);
    } });
  });
  function renderPalette() {
    var q = pInput.value.trim().toLowerCase();
    pItems = commands.filter(function (c) { return !q || (c.label + " " + c.hint).toLowerCase().indexOf(q) > -1; });
    pSel = Math.min(pSel, Math.max(pItems.length - 1, 0));
    pList.innerHTML = "";
    if (!pItems.length) { pList.innerHTML = '<li class="palette-empty" role="presentation">Nothing found</li>'; return; }
    pItems.forEach(function (c, i) {
      var li = document.createElement("li");
      li.setAttribute("role", "option");
      li.id = "pal-" + i;
      li.setAttribute("aria-selected", i === pSel ? "true" : "false");
      li.innerHTML = "<i></i><span></span><small></small>";
      li.children[0].textContent = c.icon; li.children[1].textContent = c.label; li.children[2].textContent = c.hint;
      li.addEventListener("click", function () { runCommand(c); });
      li.addEventListener("mousemove", function () { if (pSel !== i) { pSel = i; markSel(); } });
      pList.appendChild(li);
    });
    pInput.setAttribute("aria-activedescendant", "pal-" + pSel);
  }
  function markSel() {
    $$("li[role=option]", pList).forEach(function (li, i) { li.setAttribute("aria-selected", i === pSel ? "true" : "false"); });
    var sel = $("#pal-" + pSel);
    if (sel) { sel.scrollIntoView({ block: "nearest" }); pInput.setAttribute("aria-activedescendant", sel.id); }
  }
  function runCommand(c) { palette.close(); setTimeout(c.run, 60); }
  function openPalette() {
    if (!palette || !palette.showModal || palette.open) return;
    if (viewer && viewer.open) viewer.close();
    setMenu(false);
    pInput.value = ""; pSel = 0; renderPalette();
    palette.showModal();
    pInput.focus();
  }
  if (palette) {
    $("#open-palette").addEventListener("click", openPalette);
    pInput.addEventListener("input", function () { pSel = 0; renderPalette(); });
    pInput.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown") { e.preventDefault(); pSel = (pSel + 1) % Math.max(pItems.length, 1); markSel(); }
      else if (e.key === "ArrowUp") { e.preventDefault(); pSel = (pSel - 1 + pItems.length) % Math.max(pItems.length, 1); markSel(); }
      else if (e.key === "Enter" && pItems[pSel]) { e.preventDefault(); runCommand(pItems[pSel]); }
    });
    palette.addEventListener("click", function (e) { if (e.target === palette) palette.close(); });
    document.addEventListener("keydown", function (e) {
      var typing = /input|textarea|select/i.test((document.activeElement || {}).tagName || "");
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); palette.open ? palette.close() : openPalette(); }
      else if (e.key === "/" && !typing && !palette.open) { e.preventDefault(); openPalette(); }
    });
  }
  if (/Mac|iPhone|iPad/.test(navigator.platform || "")) $$(".kbd kbd:first-child, .footer-tip kbd:first-child").forEach(function (k) { k.textContent = "⌘"; });

  /* ---------- floating WhatsApp (phones): hide over the hero and contact section ---------- */
  var fab = $(".fab");
  if (fab && "IntersectionObserver" in window) {
    var covers = new Map();
    fab.classList.add("fab-hide");
    var fo = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { covers.set(e.target, e.isIntersecting); });
      var hide = false;
      covers.forEach(function (v) { if (v) hide = true; });
      fab.classList.toggle("fab-hide", hide);
    });
    [$(".hero"), $("#contact")].forEach(function (el) { if (el) fo.observe(el); });
  }

  /* ---------- direct links like index.html#work: re-jump once fonts are in ---------- */
  var userMoved = false;
  ["wheel", "touchstart", "keydown", "mousedown"].forEach(function (ev) {
    window.addEventListener(ev, function () { userMoved = true; }, { once: true, passive: true });
  });
  function goToHash() {
    var target = null;
    try { target = location.hash.length > 1 ? document.querySelector(location.hash) : null; } catch (e) {}
    if (target && !userMoved) target.scrollIntoView({ block: "start" });
    onScroll();
  }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(goToHash);
  window.addEventListener("load", function () {
    goToHash();
    requestAnimationFrame(function () { root.classList.add("smooth"); });
  });
  onScroll();

  var yr = $("#year");
  if (yr) yr.textContent = new Date().getFullYear();
})();
