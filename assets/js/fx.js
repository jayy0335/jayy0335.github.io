/* Advanced visual effects: neural-network canvas, cursor glow, tilt, magnetic buttons, parallax */
(function () {
  "use strict";
  var doc = document, root = doc.documentElement;
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ---------- Neural network background ---------- */
  var canvas = doc.getElementById("bg-canvas");
  if (canvas && canvas.getContext) {
    var ctx = canvas.getContext("2d");
    var W = 0, H = 0, dpr = Math.min(devicePixelRatio || 1, 2);
    var pts = [], mouse = { x: -9999, y: -9999 }, raf = 0, scrollY = 0;
    var cols = { a: "110,231,249", b: "139,156,255" };

    function readColors() {
      var light = root.getAttribute("data-theme") === "light";
      cols = light ? { a: "67,56,202", b: "14,116,144" } : { a: "110,231,249", b: "139,156,255" };
    }
    function resize() {
      W = innerWidth; H = innerHeight;
      canvas.width = W * dpr; canvas.height = H * dpr;
      canvas.style.width = W + "px"; canvas.style.height = H + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.min(Math.floor((W * H) / 16000), 95);
      if (W < 700) n = Math.min(n, 38);
      pts = [];
      for (var i = 0; i < n; i++) {
        pts.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35, r: Math.random() * 1.6 + .8, c: Math.random() < .5 ? "a" : "b" });
      }
    }
    var LINK = 140, MOUSE_R = 170;
    function frame() {
      ctx.clearRect(0, 0, W, H);
      var i, j, p, q, dx, dy, d;
      for (i = 0; i < pts.length; i++) {
        p = pts[i];
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
        dx = p.x - mouse.x; dy = p.y - mouse.y; d = Math.sqrt(dx * dx + dy * dy);
        if (d < MOUSE_R && d > 0) { p.x += (dx / d) * 0.9; p.y += (dy / d) * 0.9; }
      }
      for (i = 0; i < pts.length; i++) {
        p = pts[i];
        for (j = i + 1; j < pts.length; j++) {
          q = pts[j]; dx = p.x - q.x; dy = p.y - q.y; d = dx * dx + dy * dy;
          if (d < LINK * LINK) {
            ctx.strokeStyle = "rgba(" + cols[p.c] + "," + (1 - Math.sqrt(d) / LINK) * .28 + ")";
            ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
          }
        }
        /* connect to cursor */
        dx = p.x - mouse.x; dy = p.y - mouse.y; d = Math.sqrt(dx * dx + dy * dy);
        if (d < MOUSE_R * 1.4) {
          ctx.strokeStyle = "rgba(" + cols.a + "," + (1 - d / (MOUSE_R * 1.4)) * .55 + ")";
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
        }
        ctx.fillStyle = "rgba(" + cols[p.c] + ",.85)";
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
      }
      raf = requestAnimationFrame(frame);
    }
    function start() { if (!raf && !reduce) raf = requestAnimationFrame(frame); }
    function stop() { cancelAnimationFrame(raf); raf = 0; }
    readColors(); resize();
    if (reduce) { frame(); cancelAnimationFrame(raf); raf = 0; } else start();
    var rt; addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(function () { resize(); if (reduce) { frame(); cancelAnimationFrame(raf); raf = 0; } }, 150); });
    addEventListener("pointermove", function (e) { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
    addEventListener("pointerleave", function () { mouse.x = mouse.y = -9999; });
    doc.addEventListener("visibilitychange", function () { doc.hidden ? stop() : start(); });
    new MutationObserver(readColors).observe(root, { attributes: true, attributeFilter: ["data-theme"] });
  }

  /* ---------- Cursor glow (follows pointer, desktop only) ---------- */
  var glow = doc.getElementById("cursor-glow");
  if (glow && finePointer && !reduce) {
    var gx = 0, gy = 0, tx = 0, ty = 0, on = false;
    addEventListener("pointermove", function (e) { tx = e.clientX; ty = e.clientY; if (!on) { on = true; glow.style.opacity = 1; gx = tx; gy = ty; } }, { passive: true });
    (function loop() { gx += (tx - gx) * .12; gy += (ty - gy) * .12; glow.style.transform = "translate(" + (gx - 200) + "px," + (gy - 200) + "px)"; requestAnimationFrame(loop); })();
  }

  /* ---------- Card spotlight + 3D tilt (event-delegated, works for dynamic cards) ---------- */
  if (finePointer && !reduce) {
    doc.addEventListener("pointermove", function (e) {
      var card = e.target.closest && e.target.closest(".card");
      if (!card) return;
      var r = card.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      card.style.setProperty("--mx", x + "px"); card.style.setProperty("--my", y + "px");
      if (card.classList.contains("pcard") || card.classList.contains("skill") || card.classList.contains("service")) {
        var rx = ((y / r.height) - .5) * -6, ry = ((x / r.width) - .5) * 6;
        card.style.transform = "perspective(900px) rotateX(" + rx + "deg) rotateY(" + ry + "deg) translateY(-4px)";
      }
    }, { passive: true });
    doc.addEventListener("pointerout", function (e) {
      var card = e.target.closest && e.target.closest(".card");
      if (card && !card.contains(e.relatedTarget)) card.style.transform = "";
    });

    /* magnetic primary buttons */
    doc.querySelectorAll(".btn--primary, .hero__social a").forEach(function (b) {
      b.addEventListener("pointermove", function (e) {
        var r = b.getBoundingClientRect();
        b.style.transform = "translate(" + ((e.clientX - r.left - r.width / 2) * .2) + "px," + ((e.clientY - r.top - r.height / 2) * .25) + "px)";
      });
      b.addEventListener("pointerleave", function () { b.style.transform = ""; });
    });

    /* portrait parallax by cursor */
    var vis = doc.querySelector(".hero__visual"), portrait = doc.querySelector(".portrait");
    if (vis && portrait) {
      doc.querySelector(".hero").addEventListener("pointermove", function (e) {
        var x = (e.clientX / innerWidth - .5), y = (e.clientY / innerHeight - .5);
        portrait.style.transform = "rotate(" + (2 - x * 3) + "deg) translate(" + x * -14 + "px," + y * -14 + "px)";
        vis.querySelectorAll(".float-chip").forEach(function (c, i) { var k = (i + 1) * 10; c.style.translate = x * k + "px " + y * k + "px"; });
      });
    }
  }

  /* ---------- Scroll parallax for hero orbs ---------- */
  var orbs = doc.querySelectorAll(".orb");
  if (orbs.length && !reduce) {
    addEventListener("scroll", function () {
      var y = scrollY; if (y > innerHeight * 1.5) return;
      orbs[0].style.transform = "translateY(" + y * .25 + "px)";
      if (orbs[1]) orbs[1].style.transform = "translateY(" + y * -.15 + "px)";
    }, { passive: true });
  }

  /* ---------- Text scramble on section titles when revealed ---------- */
  if (!reduce && "IntersectionObserver" in window) {
    var chars = "01<>/{}[]#*+=", seen = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (!en.isIntersecting) return; seen.unobserve(en.target);
        var el = en.target, final = el.textContent, n = 0, total = 14;
        var t = setInterval(function () {
          n++;
          el.textContent = final.split("").map(function (c, i) { return c === " " || i < (n / total) * final.length ? c : chars[Math.floor(Math.random() * chars.length)]; }).join("");
          if (n >= total) { clearInterval(t); el.textContent = final; }
        }, 35);
      });
    }, { threshold: .6 });
    doc.querySelectorAll(".kicker").forEach(function (k) { seen.observe(k); });
  }
})();
