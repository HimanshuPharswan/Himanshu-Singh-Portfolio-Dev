/* =====================================================================
   Himanshu Singh — portfolio behaviour.
   Content lives in js/projects.js and js/config.js; this file only
   renders it and adds the motion. Everything still works without it.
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
  var mqDesktop = matchMedia("(min-width: 761px)");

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

  /* ---------- resume links ---------- */
  if (cfg.resume) $$("#cv-link, .cv-link").forEach(function (a) { a.href = driveFileUrl(cfg.resume); });

  /* =====================================================================
     1. Intro loader -> .ready
     ===================================================================== */
  var loader = $(".loader");
  function setReady() {
    if (root.classList.contains("ready")) return;
    root.classList.remove("loading");
    root.classList.add("ready");
    requestAnimationFrame(layout);
  }
  if (MOTION && loader) {
    root.classList.add("loading");
    var num = $(".loader-num", loader), bar = $(".loader-bar i", loader);
    var seen = false;
    try { seen = sessionStorage.getItem("hs-seen") === "1"; sessionStorage.setItem("hs-seen", "1"); } catch (e) {}
    var minTime = seen ? 500 : 1500, start = performance.now(), loaded = document.readyState === "complete";
    window.addEventListener("load", function () { loaded = true; });
    var finish = function () {
      loader.classList.add("done");
      setTimeout(setReady, 350);
      setTimeout(function () { loader.style.display = "none"; }, 1300);
    };
    (function tick(now) {
      var t = clamp((now - start) / minTime, 0, 1);
      // creep toward 90% until the page has loaded, then run to 100
      var target = loaded || now - start > 3500 ? t : Math.min(t, 0.9);
      var eased = 1 - Math.pow(1 - target, 3);
      num.textContent = Math.round(eased * 100);
      bar.style.setProperty("--lp", eased.toFixed(3));
      if (target >= 1) finish(); else requestAnimationFrame(tick);
    })(start);
  } else {
    setReady();
  }

  /* =====================================================================
     2. Render projects: showcase (featured) + index (all)
     ===================================================================== */
  var track = $(".showcase-track");
  var featured = projects.filter(function (p) { return p.featured; });
  if (track) {
    featured.forEach(function (p, i) {
      var link = p.links && p.links[0];
      var a = el(link ? "a" : "div", "shot");
      if (link) { a.href = link[1]; a.target = "_blank"; a.rel = "noopener"; a.setAttribute("data-cursor", "Visit"); }
      var frame = el("div", "shot-frame");
      frame.style.setProperty("--r", (i % 2 ? 1.6 : -1.8) + "deg");
      frame.appendChild(makeImg(p.img, "Screenshot of the " + p.name + " website", i > 1));
      var meta = el("div", "shot-meta");
      meta.appendChild(el("span", "shot-n", pad2(i + 1)));
      var h = el("h3"), words = p.name.split(" "), last = words.pop();
      h.appendChild(document.createTextNode(words.length ? words.join(" ") + " " : ""));
      h.appendChild(el("em", null, last));
      meta.appendChild(h);
      meta.appendChild(el("span", "shot-stack", p.stack));
      meta.appendChild(el("p", "shot-desc", p.desc));
      if (link) meta.appendChild(el("span", "shot-url", link[0] + " \u2197"));
      a.appendChild(frame); a.appendChild(meta);
      track.appendChild(a);
    });
    var end = el("a", "shot-end");
    end.href = "#index";
    end.innerHTML = "<span>All " + projects.length + " projects<em>in one list ↓</em></span>";
    track.appendChild(end);
  }
  var countEl = $(".showcase-count");
  var lastCount = 0;
  function setCount(i) {
    if (!countEl || i === lastCount) return;
    lastCount = i;
    countEl.textContent = pad2(i) + " / " + pad2(featured.length);
  }
  setCount(1);

  var rowsEl = $(".rows"), rows = [];
  if (rowsEl) {
    projects.forEach(function (p, i) {
      var li = el("li", "row");
      li.setAttribute("data-cat", p.cat);
      var link = p.links && p.links[0];
      var a = el(link ? "a" : "span", "row-link");
      if (link) { a.href = link[1]; a.target = "_blank"; a.rel = "noopener"; a.setAttribute("data-cursor", "Open"); }
      var thumb = el("span", "row-thumb");
      thumb.appendChild(makeImg(p.img, "", true));
      a.appendChild(thumb);
      a.appendChild(el("span", "row-n", pad2(i + 1)));
      a.appendChild(el("span", "row-name", p.name));
      a.appendChild(el("span", "row-cat", CAT[p.cat] || p.cat));
      a.appendChild(el("span", "row-stack", p.stack));
      a.insertAdjacentHTML("beforeend", ARROW.replace("<svg ", '<svg class="row-go" '));
      if (p.desc) a.appendChild(el("span", "row-desc", p.desc));
      if (link) a.appendChild(el("span", "sr", " (opens " + link[0] + " in a new tab)"));
      li.appendChild(a);
      li._img = p.img;
      rowsEl.appendChild(li);
      rows.push(li);
    });
  }

  /* filters with counts */
  var filterBtns = $$(".filters button");
  filterBtns.forEach(function (b) {
    var f = b.getAttribute("data-filter");
    var n = f === "all" ? projects.length : projects.filter(function (p) { return p.cat === f; }).length;
    var sup = $("sup", b);
    if (sup) sup.textContent = n;
    if (!n) b.hidden = true;
    b.addEventListener("click", function () {
      filterBtns.forEach(function (o) { var on = o === b; o.classList.toggle("on", on); o.setAttribute("aria-pressed", on); });
      var k = 0, shown = 0;
      rows.forEach(function (li) {
        var show = f === "all" || li.getAttribute("data-cat") === f;
        li.hidden = !show;
        if (show) shown++;
        if (show && MOTION && li.animate) {
          li.animate([{ opacity: 0, transform: "translateY(18px)" }, { opacity: 1, transform: "none" }],
            { duration: 600, delay: Math.min(k++, 12) * 35, easing: "cubic-bezier(.22,1,.36,1)", fill: "backwards" });
        }
      });
      var status = $("#filter-status");
      if (status) status.textContent = shown + (shown === 1 ? " project" : " projects") + " shown";
      requestAnimationFrame(layout);
    });
  });

  /* =====================================================================
     3. Text splitting: nav roll, split headings, scrub statement
     ===================================================================== */
  $$("[data-roll]").forEach(function (a) {
    var t = a.getAttribute("data-roll");
    a.textContent = "";
    a.appendChild(el("span", null, t));
    var b = el("span", null, t); b.setAttribute("aria-hidden", "true");
    a.appendChild(b);
  });

  // Wrap every word in a mask so it can rise into view; keeps <em> etc. intact.
  function splitWords(node, state) {
    Array.prototype.slice.call(node.childNodes).forEach(function (child) {
      if (child.nodeType === 3) {
        var frag = document.createDocumentFragment();
        child.textContent.split(/(\s+)/).forEach(function (part) {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
          var wm = el("span", "wm"), wi = el("span", "wi", part);
          wi.style.setProperty("--i", state.i++);
          wm.appendChild(wi);
          frag.appendChild(wm);
        });
        node.replaceChild(frag, child);
      } else if (child.nodeType === 1) {
        splitWords(child, state);
      }
    });
  }
  $$(".split").forEach(function (h) { try { splitWords(h, { i: 0 }); } catch (e) {} });

  var statement = $(".statement[data-scrub]"), words = [];
  if (statement) {
    var frag = document.createDocumentFragment();
    statement.textContent.trim().split(/\s+/).forEach(function (w, i) {
      if (i) frag.appendChild(document.createTextNode(" "));
      var s = el("span", "w", w);
      frag.appendChild(s);
      words.push(s);
    });
    statement.textContent = "";
    statement.appendChild(frag);
    if (!MOTION) words.forEach(function (w) { w.classList.add("on"); });
  }

  /* =====================================================================
     4. Reveal on scroll + counters
     ===================================================================== */
  // stagger siblings that reveal together
  [".svc-row", ".stats li", ".kit-group", ".extra-col"].forEach(function (sel) {
    $$(sel).forEach(function (n, i) { if (!n.style.getPropertyValue("--d")) n.style.setProperty("--d", ((i % 4) * 0.08) + "s"); });
  });

  function countUp(b) {
    var to = parseInt(b.getAttribute("data-count"), 10) || 0;
    if (!MOTION) { b.textContent = to; return; }
    var t0 = performance.now(), dur = 1800;
    (function step(now) {
      var t = clamp((now - t0) / dur, 0, 1);
      b.textContent = Math.round(to * (1 - Math.pow(2, -10 * t)));
      if (t < 1) requestAnimationFrame(step); else b.textContent = to;
    })(t0);
  }
  var counters = $$("[data-count]");
  if (MOTION) counters.forEach(function (b) { b.textContent = "0"; });

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var t = e.target;
        t.classList.add("in");
        $$("[data-count]", t).forEach(countUp);
        if (t.hasAttribute("data-count")) countUp(t);
        io.unobserve(t);
      });
    }, { rootMargin: "0px 0px -10% 0px", threshold: 0.12 });
    $$(".reveal, .split, .contact-title").forEach(function (n) { io.observe(n); });
  } else {
    $$(".reveal, .split, .contact-title").forEach(function (n) { n.classList.add("in"); });
    counters.forEach(countUp);
  }

  /* details: animate the list open */
  $$("details").forEach(function (d) {
    d.addEventListener("toggle", function () {
      if (!d.open || !MOTION) return;
      $$("li", d).forEach(function (li, i) {
        if (li.animate) li.animate([{ opacity: 0, transform: "translateY(-10px)" }, { opacity: 1, transform: "none" }],
          { duration: 500, delay: i * 45, easing: "cubic-bezier(.22,1,.36,1)", fill: "backwards" });
      });
      var status = $("#filter-status");
      if (status) status.textContent = shown + (shown === 1 ? " project" : " projects") + " shown";
      requestAnimationFrame(layout);
    });
  });

  /* =====================================================================
     5. Header, menu, active section
     ===================================================================== */
  var header = $(".top"), menu = $("#menu"), menuBtn = $(".menu-btn");
  var menuOpen = false, menuTimer;
  function setMenu(open) {
    if (!menu || !menuBtn || open === menuOpen) return;
    menuOpen = open;
    clearTimeout(menuTimer);
    menuBtn.setAttribute("aria-expanded", open);
    root.classList.toggle("menu-open", open);
    ["main", ".foot", ".nav", ".top .pill", ".brand"].forEach(function (sel) { var n = $(sel); if (n) n.inert = open; });
    document.body.style.overflow = open ? "hidden" : "";
    if (open) {
      menu.hidden = false;
      header.classList.remove("hide");
      requestAnimationFrame(function () { requestAnimationFrame(function () { menu.classList.add("open"); }); });
      var first = $("a", menu); if (first) setTimeout(function () { first.focus({ preventScroll: true }); }, 50);
    } else {
      menu.classList.remove("open");
      menuTimer = setTimeout(function () { menu.hidden = true; }, MOTION ? 800 : 0);
    }
  }
  if (menuBtn) menuBtn.addEventListener("click", function () { setMenu(!menuOpen); });
  if (menu) $$("a", menu).forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && menuOpen) { setMenu(false); menuBtn.focus(); }
  });
  matchMedia("(min-width: 1101px)").addEventListener("change", function (m) { if (m.matches) setMenu(false); });

  var navLinks = $$(".nav a");
  if ("IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        navLinks.forEach(function (a) {
          var on = a.getAttribute("href") === "#" + e.target.id;
          a.classList.toggle("active", on);
          if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    ["top", "about", "services", "work", "experience", "contact"].forEach(function (id) { var s = document.getElementById(id); if (s) spy.observe(s); });
  }

  /* =====================================================================
     6. Scroll-driven layout: progress, header, showcase, statement, timeline
     ===================================================================== */
  var progress = $(".progress i");
  var showcase = $(".showcase"), barI = $(".showcase-bar i"), pin = $(".showcase-pin");
  var timeline = $(".timeline"), tlLine = $(".timeline-line i"), jobs = $$(".job");
  var lastY = window.scrollY, scDist = 0, scTop = 0;

  function measure() {
    if (!showcase || !track) return;
    if (mqDesktop.matches) {
      scDist = Math.max(0, track.scrollWidth - pin.clientWidth);
      showcase.style.height = (pin.offsetHeight + scDist) + "px";
      scTop = showcase.getBoundingClientRect().top + window.scrollY;
    } else {
      scDist = 0;
      showcase.style.height = "";
      track.style.transform = "";
    }
  }

  var lastLit = -1, jobLit = [];
  function layout() {
    // reads
    var y = window.scrollY, vh = window.innerHeight;
    var max = document.documentElement.scrollHeight - vh;
    var sr = statement && MOTION ? statement.getBoundingClientRect() : null;
    var tr = timeline ? timeline.getBoundingClientRect() : null;
    var jt = tr ? jobs.map(function (j) { return j.getBoundingClientRect().top; }) : [];

    // writes
    if (progress) progress.style.setProperty("--p", max > 0 ? (y / max).toFixed(4) : 0);

    if (header) {
      header.classList.toggle("scrolled", y > 24);
      if (!menuOpen) {
        if (y > lastY + 4 && y > 500 && !header.contains(document.activeElement)) header.classList.add("hide");
        else if (y < lastY - 4 || y < 500) header.classList.remove("hide");
      }
    }
    lastY = y;

    if (scDist > 0) {
      var p = clamp((y - scTop) / scDist, 0, 1);
      track.style.transform = "translate3d(" + (-p * scDist).toFixed(1) + "px,0,0)";
      if (barI) barI.style.setProperty("--sp", p.toFixed(4));
      setCount(Math.min(featured.length, Math.floor(p * featured.length * 1.08) + 1));
    }

    if (sr) {
      var sp = clamp((vh * 0.85 - sr.top) / (sr.height + vh * 0.3), 0, 1);
      var lit = Math.round(sp * words.length);
      if (lit !== lastLit) {
        for (var i = 0; i < words.length; i++) words[i].classList.toggle("on", i < lit);
        lastLit = lit;
      }
    }

    if (tr) {
      if (tlLine) tlLine.style.setProperty("--tl", clamp((vh * 0.6 - tr.top) / tr.height, 0, 1).toFixed(4));
      jobs.forEach(function (j, k) {
        var on = jt[k] + 14 < vh * 0.6;
        if (on !== jobLit[k]) { j.classList.toggle("lit", on); jobLit[k] = on; }
      });
    }
  }

  if (header) header.addEventListener("focusin", function () { header.classList.remove("hide"); });
  if (track && pin) {
    track.addEventListener("focusin", function (e) {
      if (!mqDesktop.matches || scDist <= 0) return;
      var card = e.target.closest(".shot, .shot-end");
      if (!card) return;
      pin.scrollLeft = 0;
      var off = clamp(card.offsetLeft + card.offsetWidth / 2 - pin.clientWidth / 2, 0, scDist);
      window.scrollTo({ top: scTop + off, behavior: "auto" });
    });
  }

  var scheduled = false;
  function onScroll() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(function () { scheduled = false; layout(); });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  var resizeT;
  window.addEventListener("resize", function () {
    clearTimeout(resizeT);
    resizeT = setTimeout(function () { measure(); layout(); }, 120);
  });
  mqDesktop.addEventListener("change", function () { measure(); layout(); });
  measure(); layout();
  window.addEventListener("load", function () { measure(); layout(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { measure(); layout(); });

  // phones: count follows the swipe position
  if (track) track.addEventListener("scroll", function () {
    if (mqDesktop.matches) return;
    var shots = $$(".shot", track), mid = track.scrollLeft + track.clientWidth / 2, best = 0;
    shots.forEach(function (s, i) { if (s.offsetLeft < mid) best = i; });
    setCount(best + 1);
  }, { passive: true });

  /* =====================================================================
     7. Copy email + toast
     ===================================================================== */
  var toast = $(".toast"), toastT;
  function say(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastT);
    toastT = setTimeout(function () { toast.classList.remove("show"); }, 2400);
  }
  $$("[data-copy]").forEach(function (b) {
    b.addEventListener("click", function () {
      var text = b.getAttribute("data-copy");
      var done = function () { say("Email copied to clipboard"); b.textContent = "Copied"; setTimeout(function () { b.textContent = "Copy"; }, 2000); };
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, fallback);
      else fallback();
      function fallback() {
        var ta = el("textarea"); ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
        document.body.appendChild(ta); ta.select();
        try { document.execCommand("copy"); done(); } catch (e) { say("Couldn't copy, the address is " + text); }
        ta.remove();
      }
    });
  });

  /* =====================================================================
     8. Draggable stickers (desktop)
     ===================================================================== */
  var board = $(".board"), zTop = 20;
  if (board) {
    $$(".sticker", board).forEach(function (s) {
      s.setAttribute("data-cursor", "Drag");
      var sx, sy, ox, oy, bw, bh, id = null, moved = false;
      s.addEventListener("pointerdown", function (e) {
        if (!mqDesktop.matches || e.pointerType === "touch" || e.button !== 0) return;
        moved = false;
        id = e.pointerId;
        s.setPointerCapture(id);
        var br = board.getBoundingClientRect();
        bw = br.width; bh = br.height;
        ox = s.offsetLeft; oy = s.offsetTop; sx = e.clientX; sy = e.clientY;
        s.style.zIndex = ++zTop;
        s.classList.add("dragging");
        if (cursor) cursor.classList.add("is-down");
        e.preventDefault();
      });
      s.addEventListener("pointermove", function (e) {
        if (e.pointerId !== id) return;
        if (Math.abs(e.clientX - sx) + Math.abs(e.clientY - sy) > 3) moved = true;
        var x = clamp(ox + e.clientX - sx, -s.offsetWidth * 0.3, bw - s.offsetWidth * 0.7);
        var y = clamp(oy + e.clientY - sy, -s.offsetHeight * 0.3, bh - s.offsetHeight * 0.7);
        s.style.left = x + "px"; s.style.top = y + "px";
      });
      function drop(e) {
        if (e.pointerId !== id) return;
        id = null;
        s.classList.remove("dragging");
        if (cursor) cursor.classList.remove("is-down");
        if (!moved) return;
        // store as % so the layout survives a resize
        s.style.left = (s.offsetLeft / bw * 100).toFixed(2) + "%";
        s.style.top = (s.offsetTop / bh * 100).toFixed(2) + "%";
        s.style.setProperty("--rot", (Math.random() * 14 - 7).toFixed(1) + "deg");
      }
      s.addEventListener("pointerup", drop);
      s.addEventListener("pointercancel", drop);
    });
  }

  /* =====================================================================
     9. Pointer effects (fine pointer + motion only):
        cursor, magnetic buttons, hero tilt, index peek
     ===================================================================== */
  var cursor = $(".cursor"), dot = $(".cursor-dot"), label = $(".cursor-label");
  var peek = $(".peek"), peekInner = $(".peek-inner");
  var mouse = { x: innerWidth / 2, y: innerHeight / 2 }, ring = { x: mouse.x, y: mouse.y }, pk = { x: mouse.x, y: mouse.y };
  var peekOn = false;

  if (MOTION && FINE) {
    window.addEventListener("pointermove", function (e) {
      if (e.pointerType !== "mouse") return;
      mouse.x = e.clientX; mouse.y = e.clientY;
      if (!root.classList.contains("cursor-on")) { root.classList.add("cursor-on"); ring.x = pk.x = mouse.x; ring.y = pk.y = mouse.y; }
      if (dot) dot.style.transform = "translate3d(" + mouse.x + "px," + mouse.y + "px,0)";
    }, { passive: true });
    document.addEventListener("mouseleave", function () { root.classList.remove("cursor-on"); });
    window.addEventListener("pointerdown", function () { cursor && cursor.classList.add("is-down"); });
    window.addEventListener("pointerup", function () { cursor && cursor.classList.remove("is-down"); });

    document.addEventListener("mouseover", function (e) {
      if (!cursor) return;
      var t = e.target.closest ? e.target : e.target.parentElement;
      var lab = t.closest("[data-cursor]");
      var link = t.closest("a, button, summary, label, .filters button");
      cursor.classList.toggle("has-label", !!lab);
      cursor.classList.toggle("is-link", !lab && !!link);
      if (label) label.textContent = lab ? lab.getAttribute("data-cursor") : "";
      cursor.classList.toggle("on-dark", !!t.closest(".showcase, .foot, .band, .menu, .loader"));
    });

    // magnetic pull
    $$(".magnetic").forEach(function (m) {
      var strength = m.classList.contains("hello") ? 0.4 : 0.28;
      m.style.transition = "transform .6s cubic-bezier(.22,1,.36,1), color .45s, border-color .45s";
      m.addEventListener("pointermove", function (e) {
        var r = m.getBoundingClientRect();
        var dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
        m.style.transform = "translate(" + (dx * strength).toFixed(1) + "px," + (dy * strength).toFixed(1) + "px)";
      });
      m.addEventListener("pointerleave", function () { m.style.transform = ""; });
    });

    // hero card stack follows the mouse
    var hero = $(".hero"), cards = $$(".hero-stack .card");
    if (hero && cards.length) {
      hero.addEventListener("pointermove", function (e) {
        var nx = e.clientX / innerWidth - 0.5, ny = e.clientY / innerHeight - 0.5;
        cards.forEach(function (c) {
          var d = parseFloat(c.getAttribute("data-depth")) || 1;
          c.style.setProperty("--mx", (nx * d * 26).toFixed(1) + "px");
          c.style.setProperty("--my", (ny * d * 20).toFixed(1) + "px");
        });
      });
      hero.addEventListener("pointerleave", function () {
        cards.forEach(function (c) { c.style.setProperty("--mx", "0px"); c.style.setProperty("--my", "0px"); });
      });
    }

    // floating preview over the project index
    if (peek && peekInner) {
      var peekImgs = {};
      rows.forEach(function (li) {
        li.addEventListener("pointerenter", function () {
          if (!mqDesktop.matches) return;
          var key = li._img;
          if (!peekImgs[key]) peekImgs[key] = makeImg(key, "", false);
          peekInner.textContent = "";
          peekInner.appendChild(peekImgs[key]);
          peekOn = true;
          peek.classList.add("show");
        });
        li.addEventListener("pointerleave", function () { peekOn = false; peek.classList.remove("show"); });
      });
    }
  }

  /* =====================================================================
     10. Ticker: cursor lerp, peek lerp, scroll-velocity marquee
     ===================================================================== */
  var band = $(".band"), bandTrack = $(".band-track");
  var bandX = 0, bandW = 0, bandDir = -1, bandVisible = true, lastTickY = window.scrollY;
  if (bandTrack) {
    // duplicate the content so the loop is seamless
    var original = bandTrack.innerHTML;
    bandTrack.innerHTML = original + original;
    bandW = bandTrack.scrollWidth / 2;
    window.addEventListener("resize", function () { bandW = bandTrack.scrollWidth / 2; });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { bandW = bandTrack.scrollWidth / 2; });
    if ("IntersectionObserver" in window) new IntersectionObserver(function (e) { bandVisible = e[0].isIntersecting; }).observe(band);
  }

  if (MOTION) {
    var lastT = 0, bandV = 0;
    (function tick(now) {
      var dt = lastT ? Math.min(50, now - lastT) / 16.667 : 1;
      lastT = now;
      var y = window.scrollY, v = (y - lastTickY) / dt;
      lastTickY = y;

      if (bandTrack && bandVisible && bandW) {
        if (v > 0.5) bandDir = -1; else if (v < -0.5) bandDir = 1;
        // the band only runs while the page scrolls, then coasts to a stop
        bandV = Math.max(Math.min(Math.abs(v) * 0.35, 18), bandV * Math.pow(0.94, dt));
        if (bandV > 0.02) {
          bandX += bandDir * bandV * dt;
          if (bandX <= -bandW) bandX += bandW;
          if (bandX > 0) bandX -= bandW;
          bandTrack.style.transform = "translate3d(" + bandX.toFixed(2) + "px,0,0)";
        }
      }

      if (FINE && root.classList.contains("cursor-on")) {
        var k1 = 1 - Math.pow(0.82, dt), k2 = 1 - Math.pow(0.88, dt);
        if (Math.abs(ring.x - mouse.x) + Math.abs(ring.y - mouse.y) > 0.1 || cursor.classList.contains("is-down") !== ring.down) {
          ring.x = lerp(ring.x, mouse.x, k1); ring.y = lerp(ring.y, mouse.y, k1);
          ring.down = cursor.classList.contains("is-down");
          if (cursor) cursor.style.transform = "translate3d(" + ring.x.toFixed(1) + "px," + ring.y.toFixed(1) + "px,0)" + (ring.down ? " scale(.85)" : "");
        }
        if (peekOn || (peek && peek.classList.contains("show"))) {
          var px = pk.x;
          pk.x = lerp(pk.x, mouse.x, k2); pk.y = lerp(pk.y, mouse.y, k2);
          // flip to the left of the pointer near the right edge
          peek.style.marginLeft = pk.x > innerWidth - 420 ? "-376px" : "";
          peek.style.left = pk.x.toFixed(1) + "px";
          peek.style.top = pk.y.toFixed(1) + "px";
          peekInner.style.setProperty("--tilt", clamp((pk.x - px) / dt * 0.6, -10, 10).toFixed(2) + "deg");
        } else { pk.x = mouse.x; pk.y = mouse.y; }
      }
      requestAnimationFrame(tick);
    })();
  }
})();
