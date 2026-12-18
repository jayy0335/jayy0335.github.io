(function () {
  "use strict";
  var doc = document;
  var root = doc.documentElement;
  root.classList.add("js");
  var $ = function (s, c) { return (c || doc).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); };
  var reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var DATA = window.PORTFOLIO;

  /* ---------- tiny DOM helper (no innerHTML => no injection risk) ---------- */
  function el(tag, attrs, children) {
    var n = doc.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === "text") n.textContent = attrs[k];
      else if (k === "class") n.className = attrs[k];
      else n.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) { if (c) n.appendChild(c); });
    return n;
  }

  /* ---------- Theme ---------- */
  var themeBtn = $("#theme-toggle");
  function applyTheme(t) {
    root.setAttribute("data-theme", t);
    themeBtn.setAttribute("aria-label", t === "dark" ? "Switch to light theme" : "Switch to dark theme");
    var m = $('meta[name="theme-color"]'); if (m) m.content = t === "dark" ? "#0a0e1a" : "#f6f8fc";
  }
  applyTheme(root.getAttribute("data-theme") || "dark");
  themeBtn.addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    try { localStorage.setItem("theme", next); } catch (e) {}
  });

  /* ---------- Navigation ---------- */
  var nav = $(".nav"), menu = $("#site-nav"), burger = $("#menu-toggle"), bar = $(".scroll-progress");
  function setMenu(open) {
    menu.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  burger.addEventListener("click", function () { setMenu(!menu.classList.contains("is-open")); });
  $$("a", menu).forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });
  doc.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });
  doc.addEventListener("click", function (e) {
    if (menu.classList.contains("is-open") && !menu.contains(e.target) && !burger.contains(e.target)) setMenu(false);
  });

  var ticking = false;
  function onScroll() {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () {
      var y = window.scrollY, h = root.scrollHeight - innerHeight;
      nav.classList.toggle("is-scrolled", y > 12);
      bar.style.transform = "scaleX(" + (h > 0 ? y / h : 0) + ")";
      ticking = false;
    });
  }
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* scroll-spy */
  var links = $$(".nav__links a");
  var sections = links.map(function (a) { return $(a.getAttribute("href")); });
  if ("IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (a) {
          var on = a.getAttribute("href") === "#" + en.target.id;
          a.classList.toggle("is-active", on);
          if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(function (s) { if (s) spy.observe(s); });
  }

  /* ---------- Reveal on scroll ---------- */
  var reveals = $$(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    reveals.forEach(function (r, i) { r.style.transitionDelay = (i % 3) * 80 + "ms"; io.observe(r); });
  } else { reveals.forEach(function (r) { r.classList.add("is-visible"); }); }

  /* ---------- Hero: rotating words ---------- */
  var words = ["agentic AI systems", "RAG & vector search", "computer vision pipelines", "LLM-powered products"];
  var rw = $("#rotator-word");
  if (rw && !reduceMotion) {
    var wi = 0;
    setInterval(function () {
      wi = (wi + 1) % words.length;
      rw.style.transition = "opacity .25s"; rw.style.opacity = 0;
      setTimeout(function () { rw.textContent = words[wi]; rw.style.opacity = 1; }, 250);
    }, 2800);
  }

  /* ---------- Stat counters ---------- */
  $$("[data-count]").forEach(function (n) {
    var target = +n.getAttribute("data-count"), suffix = n.getAttribute("data-suffix") || "";
    if (reduceMotion || !("IntersectionObserver" in window)) return;
    var seen = new IntersectionObserver(function (es) {
      if (!es[0].isIntersecting) return; seen.disconnect();
      var t0 = performance.now(), d = 1100;
      (function tick(t) {
        var p = Math.min((t - t0) / d, 1);
        n.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))) + (p === 1 ? suffix : "");
        if (p < 1) requestAnimationFrame(tick);
      })(t0);
    }); seen.observe(n);
  });

  /* ---------- Project images: tries cover.webp -> jpg -> png ---------- */
  var EXTS = ["webp", "jpg", "jpeg", "png"];
  function loadImage(base, onFound, onMissing) {
    var i = 0;
    (function next() {
      if (i >= EXTS.length) { if (onMissing) onMissing(); return; }
      var src = base + "." + EXTS[i++], im = new Image();
      im.onload = function () { onFound(src); };
      im.onerror = next;
      im.src = src;
    })();
  }
  function imgBase(p, name) { return "assets/images/projects/" + p.slug + "/" + name; }

  function mediaBlock(p, tag) {
    var media = el("div", { class: "pcard__media" });
    var ph = el("div", { class: "pcard__placeholder", "aria-hidden": "true" }, [el("span", { text: p.title.charAt(0) })]);
    media.appendChild(ph);
    if (tag) media.appendChild(el("span", { class: "pcard__tag", text: tag }));
    loadImage(imgBase(p, "cover"), function (src) {
      var im = el("img", { src: src, alt: p.title + " project screenshot", loading: "lazy", decoding: "async" });
      media.insertBefore(im, ph); ph.remove();
    });
    return media;
  }

  function projectCard(p) {
    var btn = el("button", { type: "button", class: "pcard__link", "aria-haspopup": "dialog", text: p.title });
    btn.addEventListener("click", function () { openProject(p, btn); });
    var tags = el("ul", { class: "tags", "aria-label": "Technologies" });
    p.stack.slice(0, 4).forEach(function (s) { tags.appendChild(el("li", { text: s })); });
    var card = el("article", { class: "card pcard reveal is-visible", "data-category": p.category }, [
      mediaBlock(p, p.category),
      el("div", { class: "pcard__body" }, [
        el("span", { class: "pcard__ctx", text: p.context }),
        el("h3", {}, [btn]),
        el("p", { text: p.summary }),
        tags
      ])
    ]);
    return card;
  }

  /* ---------- Render projects ---------- */
  var featuredGrid = $("#featured-grid"), grid = $("#project-grid"), filterBar = $("#filters");
  DATA.projects.filter(function (p) { return p.featured; }).forEach(function (p) { featuredGrid.appendChild(projectCard(p)); });
  DATA.projects.forEach(function (p) { grid.appendChild(projectCard(p)); });

  function setFilter(cat) {
    $$(".chip", filterBar).forEach(function (c) { c.setAttribute("aria-pressed", String(c.textContent === cat)); });
    $$(".pcard", grid).forEach(function (c) {
      c.classList.toggle("is-hidden", cat !== "All" && c.getAttribute("data-category") !== cat);
    });
  }
  DATA.categories.forEach(function (cat) {
    var count = cat === "All" ? DATA.projects.length : DATA.projects.filter(function (p) { return p.category === cat; }).length;
    if (!count) return;
    var b = el("button", { type: "button", class: "chip", "aria-pressed": "false", text: cat });
    b.addEventListener("click", function () { setFilter(cat); });
    filterBar.appendChild(b);
  });
  setFilter("All");
  $$("[data-filter-jump]").forEach(function (a) {
    a.addEventListener("click", function () { setFilter(a.getAttribute("data-filter-jump")); });
  });

  /* ---------- Project modal ---------- */
  var modal = $("#project-modal"), lastTrigger = null;
  function openProject(p, trigger) {
    lastTrigger = trigger;
    $("#modal-title").textContent = p.title;
    $("#modal-meta").textContent = p.category + " · " + p.context;
    $("#modal-desc").textContent = p.description;
    var pts = $("#modal-points"), st = $("#modal-stack"), gal = $("#modal-gallery");
    pts.textContent = ""; st.textContent = ""; gal.textContent = "";
    p.highlights.forEach(function (h) { pts.appendChild(el("li", { text: h })); });
    p.stack.forEach(function (s) { st.appendChild(el("li", { text: s })); });

    /* gallery: cover + 01..08 (stops at first missing number) */
    var stage = mediaBlock(p, null); gal.appendChild(stage);
    var thumbs = el("div", { class: "modal__thumbs" });
    var shots = [];
    function addShot(src, label) {
      shots.push(src);
      var im = el("img", { src: src, alt: label, loading: "lazy" });
      var b = el("button", { type: "button", "aria-label": "Show " + label }, [im]);
      b.addEventListener("click", function () {
        var main = $("img", stage);
        if (!main) { main = el("img", { alt: "" }); stage.insertBefore(main, stage.firstChild); var ph = $(".pcard__placeholder", stage); if (ph) ph.remove(); }
        main.src = src; main.alt = label;
        $$("button", thumbs).forEach(function (x) { x.removeAttribute("aria-current"); }); b.setAttribute("aria-current", "true");
      });
      thumbs.appendChild(b);
      if (shots.length === 2) gal.appendChild(thumbs); /* show strip only when 2+ images */
    }
    loadImage(imgBase(p, "cover"), function (s) { addShot(s, p.title + " cover"); });
    (function probe(n) {
      if (n > 8) return;
      var name = (n < 10 ? "0" : "") + n;
      loadImage(imgBase(p, name), function (s) { addShot(s, p.title + " screenshot " + n); probe(n + 1); });
    })(1);

    if (typeof modal.showModal === "function") modal.showModal(); else modal.setAttribute("open", "");
    doc.body.classList.add("is-locked");
    $(".modal__panel", modal).scrollTop = 0;
  }
  function closeModal() { if (modal.open) modal.close(); }
  modal.addEventListener("close", function () { doc.body.classList.remove("is-locked"); if (lastTrigger) lastTrigger.focus(); });
  $("#modal-close").addEventListener("click", closeModal);
  modal.addEventListener("click", function (e) { if (e.target === modal) closeModal(); }); /* backdrop click */

  /* ---------- Certificates: each card opens the credential in a new tab ---------- */
  (function certs() {
    var grid = $("#cert-grid"); if (!grid) return;
    var arrow = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>';
    DATA.certificates.forEach(function (c) {
      var go = el("span", { class: "cert__go" }); go.appendChild(el("span", { text: "Open certificate" })); go.insertAdjacentHTML("beforeend", arrow);
      var a = el("a", { class: "card cert", href: c.url, target: "_blank", rel: "noopener noreferrer", "aria-label": c.title + ", " + c.issuer + " (opens in a new tab)" }, [
        el("span", { class: "cert__issuer", text: c.issuer }),
        el("span", { class: "cert__title", text: c.title }),
        go
      ]);
      grid.appendChild(el("li", { class: "reveal is-visible" }, [a]));
    });
    var n = $("#cert-count"); if (n) n.textContent = DATA.certificates.length;
  })();

  /* ---------- GitHub (public API, graceful fallback) ---------- */
  (function github() {
    var user = DATA.github, list = $("#gh-repo-list");
    function fallback() {
      list.textContent = "";
      list.appendChild(el("li", { class: "repo repo--empty", text: "Couldn't load repositories right now, please visit my GitHub profile directly." }));
    }
    fetch("https://api.github.com/users/" + user)
      .then(function (r) { if (!r.ok) throw 0; return r.json(); })
      .then(function (u) {
        $("#gh-name").textContent = u.name || u.login;
        $("#gh-repos").textContent = u.public_repos;
        $("#gh-followers").textContent = u.followers;
        $("#gh-following").textContent = u.following;
        if (u.avatar_url) $("#gh-avatar").src = u.avatar_url + "&s=128";
      }).catch(function () {});
    fetch("https://api.github.com/users/" + user + "/repos?sort=updated&per_page=100")
      .then(function (r) { if (!r.ok) throw 0; return r.json(); })
      .then(function (repos) {
        var hide = (DATA.hideRepos || []).map(function (n) { return n.toLowerCase(); });
        var only = (DATA.onlyRepos || []).map(function (n) { return n.toLowerCase(); });
        repos = repos.filter(function (r) {
          var n = r.name.toLowerCase();
          if (r.fork || hide.indexOf(n) !== -1) return false;
          return !only.length || only.indexOf(n) !== -1;
        }).slice(0, 5);
        list.textContent = "";
        if (!repos.length) { list.appendChild(el("li", { class: "repo repo--empty", text: "No public repositories to show yet." })); return; }
        repos.forEach(function (r) {
          var meta = el("div", { class: "repo__meta" });
          if (r.language) meta.appendChild(el("span", { text: "● " + r.language }));
          meta.appendChild(el("span", { text: "★ " + r.stargazers_count }));
          meta.appendChild(el("span", { text: "Updated " + new Date(r.pushed_at).toLocaleDateString(undefined, { month: "short", year: "numeric" }) }));
          var a = el("a", { class: "repo", href: r.html_url, target: "_blank", rel: "noopener noreferrer" }, [
            el("div", { class: "repo__name", text: r.name }),
            el("p", { class: "repo__desc", text: r.description || "No description provided." }),
            meta
          ]);
          list.appendChild(el("li", {}, [a]));
        });
      }).catch(fallback);
  })();

  /* ---------- Contact form (mailto, works on static hosting) ---------- */
  var form = $("#contact-form"), note = $("#form-note");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var f = form.elements, ok = true;
    ["name", "email", "message"].forEach(function (k) {
      var v = f[k].value.trim(), bad = !v || (k === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v));
      f[k].setAttribute("aria-invalid", String(bad)); if (bad) ok = false;
    });
    if (!ok) { note.textContent = "Please fill in all fields with valid details."; return; }
    var body = f.message.value.trim() + "\n\nFrom " + f.name.value.trim() + " (" + f.email.value.trim() + ")";
    location.href = "mailto:jazibkhan1212@gmail.com?subject=" + encodeURIComponent("Portfolio enquiry from " + f.name.value.trim()) + "&body=" + encodeURIComponent(body);
    note.textContent = "Opening your email app… if nothing happens, write to jazibkhan1212@gmail.com directly.";
  });

  $("#year").textContent = new Date().getFullYear();
})();
