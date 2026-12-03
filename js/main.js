/* =====================================================================
   Himanshu Singh — portfolio behaviour.
   Content lives in js/projects.js and js/config.js; the WebGL scene is
   in js/gl.js. This file renders the projects and adds the motion.
   ===================================================================== */
(function () {
  "use strict";

  var root = document.documentElement;
  var cfg = window.SITE_CONFIG || { images: {} };
  var projects = window.PROJECTS || [];
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };
  var lerp = function (a, b, t) { return a + (b - a) * t; };

  var MOTION = root.classList.contains("motion");
  var FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ---------- Google Drive links -> direct URLs ---------- */
  function driveId(link) {
    if (!link) return "";
    link = String(link).trim();
    var m = link.match(/\/d\/([\w-]{20,})/) || link.match(/[?&]id=([\w-]{20,})/);
    if (m) return m[1];
    return /^[\w-]{20,}$/.test(link) ? link : "";
  }
  function driveFileUrl(link) {
    var id = driveId(link);
    return id ? "https://drive.google.com/file/d/" + id + "/view" : link;
  }
  // Ordered list of URLs to try for an image key; the last is the local backup.
  function imageSources(key) {
    var link = (cfg.images || {})[key], id = driveId(link), list = [];
    if (id) list.push("https://lh3.googleusercontent.com/d/" + id + "=w1400", "https://drive.google.com/thumbnail?id=" + id + "&sz=w1400");
    else if (link) list.push(link);
    list.push("assets/img/" + key + ".jpg");
    return list;
  }
  function makeImg(key, alt, lazy) {
    var img = new Image(), queue = imageSources(key);
    img.alt = alt || "";
    img.width = 1200; img.height = 750;
    img.decoding = "async";
    if (lazy) img.loading = "lazy";
    img.onerror = function () { if (queue.length) img.src = queue.shift(); else img.onerror = null; };
    img.src = queue.shift();
    return img;
  }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  var pad2 = function (n) { return (n < 10 ? "0" : "") + n; };
  var ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>';
  var CAT = { "wordpress": "WordPress", "custom-themes": "Custom theme", "integration": "Integration", "automation": "Automation" };

  if (cfg.resume) $$("#cv-link, .cv-link").forEach(function (a) { a.href = driveFileUrl(cfg.resume); });

  /* =====================================================================
     1. Boot loader -> .ready
     ===================================================================== */
  var boot = $(".boot");
  function setReady() {
    if (root.classList.contains("ready")) return;
    root.classList.remove("loading");
    root.classList.add("ready");
    scrambleAll();
    onScroll();
  }
  if (MOTION && boot) {
    root.classList.add("loading");
    var pct = $(".boot-pct", boot), bar = $(".boot-bar", boot);
    var seen = false;
    try { seen = sessionStorage.getItem("hs-seen") === "1"; sessionStorage.setItem("hs-seen", "1"); } catch (e) {}
    // time-based count; waits for the page load, but never longer than 3.5s
    var minTime = seen ? 450 : 1600, t0 = performance.now(), loaded = document.readyState === "complete", finished = false;
    window.addEventListener("load", function () { loaded = true; });
    var finish = function () {
      if (finished) return;
      finished = true;
      pct.textContent = "100";
      bar.style.setProperty("--p", 1);
      setTimeout(setReady, 150);
    };
    setTimeout(finish, 3500);
    (function count() {
      if (finished) return;
      var t = clamp((performance.now() - t0) / minTime, 0, 1);
      var shown = (1 - Math.pow(1 - t, 3)) * (loaded ? 1 : 0.9);
      var v = Math.round(shown * 100);
      pct.textContent = (v < 10 ? "00" : v < 100 ? "0" : "") + v;
      bar.style.setProperty("--p", shown.toFixed(3));
      if (t >= 1 && loaded) finish();
      else setTimeout(count, 30);
    })();
  } else {
    setReady();
  }

  /* =====================================================================
     2. Clock (Dehradun time)
     ===================================================================== */
  var clock = $(".clock");
  if (clock) {
    var fmt;
    try { fmt = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }); } catch (e) { fmt = null; }
    var tickClock = function () { if (fmt) clock.textContent = fmt.format(new Date()); };
    tickClock();
    setInterval(tickClock, 1000);
  }

  /* =====================================================================
     3. Scrambled headline
     ===================================================================== */
  var GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ#%&*+=<>/";
  function scramble(node) {
    var final = node.getAttribute("data-text") || node.textContent;
    if (!MOTION) { node.textContent = final; return; }
    // time-based, so it ends on time even when frames are throttled
    var start = performance.now(), dur = 900, done = false;
    function finish() { done = true; node.textContent = final; }
    setTimeout(finish, dur + 50);
    (function step(now) {
      if (done) return;
      var t = ((now || performance.now()) - start) / dur, out = "";
      for (var i = 0; i < final.length; i++) {
        var settle = 0.25 + (i / final.length) * 0.7;
        out += t >= settle ? final[i] : GLYPHS[(Math.random() * GLYPHS.length) | 0];
      }
      node.textContent = out;
      if (t < 1) requestAnimationFrame(step); else finish();
    })();
  }
  function scrambleAll() { $$(".scramble").forEach(function (n, i) { setTimeout(function () { scramble(n); }, 150 + i * 160); }); }

  /* =====================================================================
     4. Featured stack + archive
     ===================================================================== */
  var stack = $(".stack");
  var featured = projects.filter(function (p) { return p.featured; });
  var cards = [];
  if (stack) {
    featured.forEach(function (p, i) {
      var link = p.links && p.links[0];
      var card = el(link ? "a" : "div", "card");
      card.style.setProperty("--i", i);
      if (link) {
        card.href = link[1]; card.target = "_blank"; card.rel = "noopener";
        card.setAttribute("aria-label", p.name + ", " + (CAT[p.cat] || "") + ". Opens " + link[0] + " in a new tab");
      }
      var media = el("div", "card-media");
      media.appendChild(makeImg(p.img, "", i > 0));
      var info = el("div", "card-info");
      info.appendChild(el("span", "card-n", pad2(i + 1)));
      info.appendChild(el("p", "card-cat", CAT[p.cat] || p.cat));
      info.appendChild(el("h3", null, p.name));
      info.appendChild(el("p", "card-desc", p.desc));
      var foot = el("div", "card-foot");
      foot.appendChild(el("span", "card-stack", p.stack));
      if (link) {
        var go = el("span", "card-go", link[0]);
        go.insertAdjacentHTML("beforeend", ARROW);
        foot.appendChild(go);
      }
      info.appendChild(foot);
      info.appendChild(el("span", "card-glow"));
      card.appendChild(media);
      card.appendChild(info);
      card.appendChild(el("span", "card-shade"));
      stack.appendChild(card);
      cards.push(card);
    });
  }

  var tbody = $(".t-body");
  var rows = [];
  if (tbody) {
    projects.forEach(function (p, i) {
      var r = el("div", "t-row");
      r.setAttribute("role", "row");
      r.setAttribute("data-cat", p.cat);
      r.setAttribute("data-img", p.img);
      var n = el("span", "t-n", pad2(i + 1)); n.setAttribute("role", "cell");
      var name = el("span", "t-name", p.name); name.setAttribute("role", "cell");
      if (p.desc) name.appendChild(el("small", null, p.desc));
      var cat = el("span", "t-cat", CAT[p.cat] || p.cat); cat.setAttribute("role", "cell");
      var st = el("span", "t-stack", p.stack); st.setAttribute("role", "cell");
      var lk = el("span", "t-link"); lk.setAttribute("role", "cell");
      if (p.links && p.links.length) {
        p.links.forEach(function (l) {
          var a = el("a", null, l[0]);
          a.href = l[1]; a.target = "_blank"; a.rel = "noopener";
          a.insertAdjacentHTML("beforeend", ARROW);
          a.appendChild(el("span", "sr", " (opens in a new tab)"));
          lk.appendChild(a);
        });
      } else {
        lk.appendChild(el("span", "none", "Private / internal"));
      }
      [n, name, cat, st, lk].forEach(function (c) { r.appendChild(c); });
      tbody.appendChild(r);
      rows.push(r);
    });
  }

  // filters
  var filterBtns = $$(".filters button");
  filterBtns.forEach(function (b) {
    var f = b.getAttribute("data-filter");
    var c = f === "all" ? projects.length : projects.filter(function (p) { return p.cat === f; }).length;
    var sup = $("sup", b); if (sup) sup.textContent = c;
    if (!c) b.hidden = true;
    b.addEventListener("click", function () {
      filterBtns.forEach(function (x) { var on = x === b; x.classList.toggle("on", on); x.setAttribute("aria-pressed", on); });
      var k = 0, shown = 0;
      rows.forEach(function (r) {
        var show = f === "all" || r.getAttribute("data-cat") === f;
        r.hidden = !show;
        if (show) {
          shown++;
          if (MOTION && r.animate) r.animate([{ opacity: 0, transform: "translateY(14px)" }, { opacity: 1, transform: "none" }], { duration: 500, delay: Math.min(k++, 10) * 35, easing: "cubic-bezier(.22,1,.36,1)", fill: "backwards" });
        }
      });
      var status = $("#filter-status");
      if (status) status.textContent = shown + (shown === 1 ? " project" : " projects") + " shown";
    });
  });

  /* =====================================================================
     5. Reveals, counters, lit words
     ===================================================================== */
  function countUp(node) {
    var end = parseFloat(node.getAttribute("data-count")) || 0;
    if (!MOTION) { node.textContent = end; return; }
    var s = performance.now(), d = 1600;
    (function f(now) {
      var t = clamp((now - s) / d, 0, 1), e = 1 - Math.pow(1 - t, 4);
      node.textContent = Math.round(end * e);
      if (t < 1) requestAnimationFrame(f);
    })(s);
  }
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var t = e.target;
        t.classList.add("in");
        $$("[data-count]", t).forEach(countUp);
        io.unobserve(t);
      });
    }, { rootMargin: "0px 0px -10% 0px", threshold: 0.12 });
    $$(".reveal, .contact-title").forEach(function (n) {
      // stagger siblings that reveal together
      var sib = n.parentElement ? $$(":scope > .reveal", n.parentElement) : [];
      var idx = sib.indexOf(n);
      if (idx > 0) n.style.setProperty("--d", Math.min(idx, 6) * 0.07 + "s");
      io.observe(n);
    });
  } else {
    $$(".reveal, .contact-title").forEach(function (n) { n.classList.add("in"); });
    $$("[data-count]").forEach(countUp);
  }

  // word-by-word lede
  var lede = $(".reveal-words"), words = [];
  if (lede && MOTION) {
    var txt = lede.textContent.trim().split(/\s+/);
    lede.setAttribute("aria-label", lede.textContent.trim());
    lede.textContent = "";
    txt.forEach(function (w, i) {
      var s = el("span", "w", w);
      s.setAttribute("aria-hidden", "true");
      lede.appendChild(s);
      if (i < txt.length - 1) lede.appendChild(document.createTextNode(" "));
      words.push(s);
    });
  }

  /* =====================================================================
     6. Header, menu, active section
     ===================================================================== */
  var hud = $(".hud"), menuBtn = $(".menu-btn"), menu = $("#menu"), menuOpen = false;
  function setMenu(open) {
    menuOpen = open;
    menu.hidden = !open;
    menuBtn.setAttribute("aria-expanded", open);
    root.classList.toggle("menu-open", open);
    ["main", ".foot", ".logo"].forEach(function (s) { var n = $(s); if (n) n.inert = open; });
    document.body.style.overflow = open ? "hidden" : "";
    if (open) { var a = $("a", menu); if (a) a.focus(); } else menuBtn.focus();
  }
  if (menuBtn && menu) {
    menuBtn.addEventListener("click", function () { setMenu(!menuOpen); });
    $$("a", menu).forEach(function (a) { a.addEventListener("click", function () { if (menuOpen) setMenu(false); }); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && menuOpen) setMenu(false); });
  }
  if (hud) hud.addEventListener("focusin", function () { hud.classList.remove("hide"); });

  var navLinks = $$(".hud-nav a, .side-nav a");
  if ("IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var id = "#" + e.target.id;
        navLinks.forEach(function (a) {
          var href = a.getAttribute("href");
          var side = a.parentElement.classList.contains("side-nav");
          // the top nav keeps "Work" lit through the archive and "Experience" through the toolbox
          var map = { "#archive": "#work", "#about": "#about", "#services": "#about", "#toolbox": "#experience" };
          var match = side ? href === id : href === (map[id] || id);
          a.classList.toggle("on", match);
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    ["top", "work", "archive", "about", "services", "experience", "toolbox", "play", "contact"].forEach(function (id) { var s = document.getElementById(id); if (s) spy.observe(s); });
  }

  /* =====================================================================
     7. Scroll-driven bits (one rAF per scroll)
     ===================================================================== */
  var lastY = window.scrollY, scheduled = false, lastLit = -1;
  function layout() {
    scheduled = false;
    var y = window.scrollY, vh = window.innerHeight;
    var cardRects = cards.map(function (c) { return c.getBoundingClientRect(); });
    var lr = words.length ? lede.getBoundingClientRect() : null;

    if (hud) {
      hud.classList.toggle("scrolled", y > 30);
      if (!menuOpen) {
        if (y > lastY + 4 && y > 600 && !hud.contains(document.activeElement)) hud.classList.add("hide");
        else if (y < lastY - 4 || y < 600) hud.classList.remove("hide");
      }
    }
    lastY = y;

    // stacking cards: a card shrinks and darkens as the next one slides over it
    if (MOTION) {
      for (var i = 0; i < cards.length - 1; i++) {
        var top = cardRects[i].top, next = cardRects[i + 1].top;
        var p = clamp(1 - (next - top) / (cardRects[i].height || 1), 0, 1);
        cards[i].style.transform = p > 0 ? "scale(" + (1 - p * 0.08).toFixed(4) + ")" : "";
        cards[i].style.setProperty("--shade", (p * 0.6).toFixed(3));
      }
    }

    if (lr) {
      var sp = clamp((vh * 0.85 - lr.top) / (lr.height + vh * 0.35), 0, 1);
      var lit = Math.round(sp * words.length);
      if (lit !== lastLit) {
        for (var w = 0; w < words.length; w++) words[w].classList.toggle("on", w < lit);
        lastLit = lit;
      }
    }
  }
  function onScroll() { if (!scheduled) { scheduled = true; requestAnimationFrame(layout); } }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);

  /* =====================================================================
     8. Pointer: spotlight, glass glow, cursor, peek, magnetic
     ===================================================================== */
  var mouse = { x: innerWidth / 2, y: innerHeight / 2 };
  var glassEls = $$(".glass");
  window.addEventListener("pointermove", function (e) {
    if (e.pointerType !== "mouse") return;
    mouse.x = e.clientX; mouse.y = e.clientY;
    root.style.setProperty("--sx", e.clientX + "px");
    root.style.setProperty("--sy", e.clientY + "px");
    for (var i = 0; i < glassEls.length; i++) {
      var r = glassEls[i].getBoundingClientRect();
      if (r.bottom < -200 || r.top > innerHeight + 200) continue;
      glassEls[i].style.setProperty("--mx", (e.clientX - r.left).toFixed(0) + "px");
      glassEls[i].style.setProperty("--my", (e.clientY - r.top).toFixed(0) + "px");
    }
  }, { passive: true });

  var cur = $(".cur"), curLabel = $(".cur-label"), peek = $(".peek"), peekIn = $(".peek-in");
  if (FINE && MOTION && cur) {
    root.classList.add("cursor-on");
    var c = { x: mouse.x, y: mouse.y }, pk = { x: mouse.x, y: mouse.y }, peekKey = "";
    document.addEventListener("mouseover", function (e) {
      var t = e.target;
      var card = t.closest(".card"), row = t.closest(".t-row"), pit = t.closest(".pit-canvas");
      var link = t.closest("a, button, summary, .filters button");
      cur.classList.toggle("big", !!card || !!pit);
      curLabel.textContent = card ? "Visit" : pit ? "Drag" : "";
      cur.classList.toggle("link", !card && !pit && !!link);
      if (row && !row.hidden && peek) {
        var key = row.getAttribute("data-img");
        if (key !== peekKey) {
          peekKey = key;
          peekIn.textContent = "";
          peekIn.appendChild(makeImg(key, "", false));
        }
        peek.classList.add("show");
      } else if (peek) peek.classList.remove("show");
    });
    document.addEventListener("mouseleave", function () { cur.classList.add("hide"); });
    document.addEventListener("mouseenter", function () { cur.classList.remove("hide"); });
    (function tick() {
      c.x = lerp(c.x, mouse.x, 0.22); c.y = lerp(c.y, mouse.y, 0.22);
      cur.style.transform = "translate3d(" + c.x.toFixed(1) + "px," + c.y.toFixed(1) + "px,0)";
      if (peek && peek.classList.contains("show")) {
        var px = pk.x;
        pk.x = lerp(pk.x, mouse.x, 0.12); pk.y = lerp(pk.y, mouse.y, 0.12);
        peek.style.marginLeft = pk.x > innerWidth - 420 ? "-380px" : "";
        peek.style.transform = "translate3d(" + pk.x.toFixed(1) + "px," + pk.y.toFixed(1) + "px,0)";
        peekIn.style.setProperty("--tilt", clamp((pk.x - px) * 0.5, -8, 8).toFixed(2) + "deg");
      } else { pk.x = mouse.x; pk.y = mouse.y; }
      requestAnimationFrame(tick);
    })();
  }

  if (FINE && MOTION) {
    $$(".magnetic").forEach(function (m) {
      m.addEventListener("pointermove", function (e) {
        var r = m.getBoundingClientRect();
        var x = (e.clientX - r.left - r.width / 2) * 0.3, y = (e.clientY - r.top - r.height / 2) * 0.4;
        m.style.transform = "translate(" + x.toFixed(1) + "px," + y.toFixed(1) + "px)";
      });
      m.addEventListener("pointerleave", function () { m.style.transform = ""; });
    });
  }

  /* =====================================================================
     9. Copy email
     ===================================================================== */
  var toast = $(".toast"), toastT;
  function say(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastT);
    toastT = setTimeout(function () { toast.classList.remove("show"); }, 2200);
  }
  $$(".copy").forEach(function (b) {
    b.addEventListener("click", function () {
      var v = b.getAttribute("data-copy");
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(v).then(function () { say("Email copied"); }, function () { say(v); });
      } else say(v);
    });
  });

  /* =====================================================================
     10. Playground: bubbles with simple physics
     ===================================================================== */
  var pit = $(".pit"), pc = $(".pit-canvas");
  if (pit && pc && pc.getContext && MOTION) {
    var ctx = pc.getContext("2d");
    var COLORS = { ice: ["#bff8ff", "#5fd8ea"], violet: ["#cfc4ff", "#8a74f0"], pink: ["#ffc2df", "#f064a6"], mint: ["#c6ffe4", "#55e3a3"], gold: ["#ffe7b3", "#f0b443"] };
    var W = 0, H = 0, DPR = 1, bodies = [], running = false, started = false;
    var items = $$(".pit-list li").map(function (li) {
      var parts = li.textContent.split(" · ");
      return { main: parts[0], sub: parts[1] || "", c: COLORS[li.getAttribute("data-c")] || COLORS.ice };
    });

    function wrap(text, maxW) {
      var ws = text.split(" "), lines = [], line = "";
      ws.forEach(function (w) {
        var test = line ? line + " " + w : w;
        if (ctx.measureText(test).width > maxW && line) { lines.push(line); line = w; } else line = test;
      });
      if (line) lines.push(line);
      return lines;
    }
    function size() {
      var r = pit.getBoundingClientRect();
      DPR = Math.min(window.devicePixelRatio || 1, 2);
      W = r.width; H = r.height;
      pc.width = Math.round(W * DPR); pc.height = Math.round(H * DPR);
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    }
    function build() {
      var small = W < 600;
      var fs = small ? 14 : 17;
      bodies = items.map(function (it, i) {
        ctx.font = "600 " + fs + "px Geist, system-ui, sans-serif";
        var lines = wrap(it.main, small ? 100 : 130);
        var wMax = Math.max.apply(null, lines.map(function (l) { return ctx.measureText(l).width; }));
        var r = Math.max(small ? 46 : 58, wMax / 2 + (small ? 18 : 24));
        if (it.sub) r += small ? 10 : 16;
        return { x: 60 + Math.random() * (W - 120), y: -r - i * 45 - Math.random() * 40, vx: (Math.random() - 0.5) * 4, vy: 0, r: r, m: r * r, lines: lines, sub: it.sub, c: it.c, fs: fs, a: (Math.random() - 0.5) * 0.4, va: 0 };
      });
    }
    var drag = null, ptr = { x: 0, y: 0, px: 0, py: 0 };
    function step() {
      var g = 0.42, sub = 2;
      for (var s = 0; s < sub; s++) {
        bodies.forEach(function (b) {
          if (b === (drag && drag.b)) return;
          b.vy += g / sub;
          b.vx *= 0.998; b.vy *= 0.998;
          b.x += b.vx / sub; b.y += b.vy / sub;
          b.a += b.va / sub; b.va *= 0.98;
          if (b.x - b.r < 0) { b.x = b.r; b.vx = Math.abs(b.vx) * 0.6; }
          if (b.x + b.r > W) { b.x = W - b.r; b.vx = -Math.abs(b.vx) * 0.6; }
          if (b.y + b.r > H) { b.y = H - b.r; b.vy = -Math.abs(b.vy) * 0.45; b.vx *= 0.96; b.va = b.vx / b.r; }
          if (b.y - b.r < -400) { b.y = -400 + b.r; b.vy = Math.abs(b.vy) * 0.5; }
        });
        for (var i = 0; i < bodies.length; i++) {
          for (var j = i + 1; j < bodies.length; j++) {
            var A = bodies[i], B = bodies[j];
            var dx = B.x - A.x, dy = B.y - A.y, dist = Math.sqrt(dx * dx + dy * dy), min = A.r + B.r;
            if (dist >= min || dist === 0) continue;
            var nx = dx / dist, ny = dy / dist, over = min - dist;
            var aFixed = drag && drag.b === A, bFixed = drag && drag.b === B;
            var ia = aFixed ? 0 : 1 / A.m, ib = bFixed ? 0 : 1 / B.m, sum = ia + ib || 1;
            A.x -= nx * over * (ia / sum); A.y -= ny * over * (ia / sum);
            B.x += nx * over * (ib / sum); B.y += ny * over * (ib / sum);
            var rv = (B.vx - A.vx) * nx + (B.vy - A.vy) * ny;
            if (rv < 0) {
              var j2 = -(1 + 0.4) * rv / sum;
              A.vx -= j2 * ia * nx; A.vy -= j2 * ia * ny;
              B.vx += j2 * ib * nx; B.vy += j2 * ib * ny;
            }
          }
        }
      }
      if (drag) {
        var b = drag.b;
        b.vx = (ptr.x - drag.ox - b.x); b.vy = (ptr.y - drag.oy - b.y);
        b.x = ptr.x - drag.ox; b.y = ptr.y - drag.oy;
        b.va = b.vx * 0.004;
      }
    }
    function draw() {
      ctx.clearRect(0, 0, W, H);
      bodies.forEach(function (b) {
        ctx.save();
        ctx.translate(b.x, b.y);
        ctx.rotate(b.a);
        var gr = ctx.createRadialGradient(-b.r * 0.35, -b.r * 0.4, b.r * 0.1, 0, 0, b.r);
        gr.addColorStop(0, b.c[0]); gr.addColorStop(1, b.c[1]);
        ctx.beginPath(); ctx.arc(0, 0, b.r, 0, Math.PI * 2);
        ctx.fillStyle = gr; ctx.fill();
        ctx.lineWidth = 1; ctx.strokeStyle = "rgba(255,255,255,.35)"; ctx.stroke();
        ctx.fillStyle = "#06101a"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.font = "600 " + b.fs + "px Geist, system-ui, sans-serif";
        var lh = b.fs * 1.2, total = b.lines.length * lh + (b.sub ? lh : 0), y0 = -total / 2 + lh / 2;
        b.lines.forEach(function (l, k) { ctx.fillText(l, 0, y0 + k * lh); });
        if (b.sub) {
          ctx.font = "500 " + (b.fs - 4) + "px 'Geist Mono', monospace";
          var subLines = wrap(b.sub, b.r * 1.5);
          subLines.forEach(function (l, k) { ctx.fillText(l, 0, y0 + b.lines.length * lh + k * (b.fs - 1)); });
        }
        ctx.restore();
      });
    }
    // fixed 60 Hz physics steps, so speed is the same on any frame rate
    var acc = 0, lastT = 0;
    function loop(now) {
      if (!running) { lastT = 0; return; }
      acc += lastT ? Math.min(now - lastT, 100) : 16.667;
      lastT = now;
      var n = 0;
      while (acc >= 16.667 && n < 6) { step(); acc -= 16.667; n++; }
      if (n === 6) acc = 0;
      draw();
      requestAnimationFrame(loop);
    }
    function local(e) { var r = pc.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
    function hitBody(p) {
      for (var i = bodies.length - 1; i >= 0; i--) { var b = bodies[i]; if ((p.x - b.x) * (p.x - b.x) + (p.y - b.y) * (p.y - b.y) < b.r * b.r) return b; }
      return null;
    }
    pc.addEventListener("pointerdown", function (e) {
      var p = local(e);
      if (e.pointerType === "touch") {
        // touch: a tap kicks the nearby bubbles up instead of trapping the page scroll
        bodies.forEach(function (b) {
          var dx = b.x - p.x, dy = b.y - p.y, d = Math.sqrt(dx * dx + dy * dy) || 1;
          if (d < 260) { var f = (1 - d / 260) * 16; b.vx += dx / d * f; b.vy += dy / d * f - 6; b.va += (Math.random() - 0.5) * 0.2; }
        });
        return;
      }
      var b = hitBody(p);
      if (!b) return;
      drag = { b: b, ox: p.x - b.x, oy: p.y - b.y, id: e.pointerId };
      ptr.x = p.x; ptr.y = p.y;
      pc.setPointerCapture(e.pointerId);
      pc.classList.add("grabbing");
    });
    pc.addEventListener("pointermove", function (e) { if (drag && e.pointerId === drag.id) { var p = local(e); ptr.x = p.x; ptr.y = p.y; } });
    function release(e) {
      if (!drag || e.pointerId !== drag.id) return;
      drag.b.vx = clamp(drag.b.vx, -40, 40); drag.b.vy = clamp(drag.b.vy, -40, 40);
      drag = null; pc.classList.remove("grabbing");
    }
    pc.addEventListener("pointerup", release);
    pc.addEventListener("pointercancel", release);

    pit.classList.add("pit-on");
    size();
    var pio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          if (!started) { started = true; build(); }
          if (!running) { running = true; requestAnimationFrame(loop); }
        } else running = false;
      });
    }, { threshold: 0.15 });
    pio.observe(pit);
    var rw;
    window.addEventListener("resize", function () {
      clearTimeout(rw);
      rw = setTimeout(function () {
        var oldW = W;
        size();
        bodies.forEach(function (b) { b.x = clamp(b.x * (W / (oldW || W)), b.r, W - b.r); });
      }, 150);
    });
  }

  onScroll();
})();
