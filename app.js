// Vexlo landing page interactions (no trackers, no external requests)
(function () {
  "use strict";

  // Year
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Mobile nav
  var toggle = document.getElementById("navToggle");
  var nav = document.getElementById("siteNav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // FAQ accordion
  document.querySelectorAll(".faq-item").forEach(function (item) {
    var btn = item.querySelector(".faq-q");
    var panel = item.querySelector(".faq-a");
    btn.addEventListener("click", function () {
      var isOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item.open").forEach(function (other) {
        other.classList.remove("open");
        other.querySelector(".faq-a").style.maxHeight = "0px";
        other.querySelector(".faq-q").setAttribute("aria-expanded", "false");
      });
      if (!isOpen) {
        item.classList.add("open");
        panel.style.maxHeight = panel.scrollHeight + "px";
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });

  // Scroll reveal
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  }
  // Safety: never leave content hidden if observation fails
  setTimeout(function () {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  }, 3000);

  // Illustrative session timer in the phone mockup
  var timer = document.getElementById("sessionTimer");
  if (timer) {
    var secs = 14 * 60 + 32;
    setInterval(function () {
      secs += 1;
      var h = String(Math.floor(secs / 3600)).padStart(2, "0");
      var m = String(Math.floor((secs % 3600) / 60)).padStart(2, "0");
      var s = String(secs % 60).padStart(2, "0");
      timer.textContent = h + ":" + m + ":" + s;
    }, 1000);
  }

  // Illustrative live traffic graph in the phone mockup
  var canvas = document.getElementById("trafficGraph");
  var downEl = document.getElementById("speedDown");
  var upEl = document.getElementById("speedUp");
  if (canvas && canvas.getContext) {
    var ctx = canvas.getContext("2d");
    var W = canvas.width, H = canvas.height;
    var points = [];
    var value = 0.55;
    for (var i = 0; i < 42; i++) {
      value += (Math.random() - 0.5) * 0.16;
      value = Math.max(0.14, Math.min(0.92, value));
      points.push(value);
    }
    function draw() {
      ctx.clearRect(0, 0, W, H);
      // grid lines
      ctx.strokeStyle = "rgba(148,184,255,0.12)";
      ctx.lineWidth = 1;
      [0.25, 0.5, 0.75].forEach(function (f) {
        ctx.beginPath(); ctx.moveTo(0, H * f); ctx.lineTo(W, H * f); ctx.stroke();
      });
      // area fill
      var grad = ctx.createLinearGradient(0, 0, 0, H);
      grad.addColorStop(0, "rgba(34,211,238,0.38)");
      grad.addColorStop(1, "rgba(45,212,191,0.02)");
      ctx.beginPath();
      points.forEach(function (p, idx) {
        var x = (idx / (points.length - 1)) * W;
        var y = H - p * (H - 8) - 4;
        if (idx === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      });
      ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath();
      ctx.fillStyle = grad; ctx.fill();
      // line
      ctx.beginPath();
      points.forEach(function (p, idx) {
        var x = (idx / (points.length - 1)) * W;
        var y = H - p * (H - 8) - 4;
        if (idx === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      });
      ctx.strokeStyle = "#22D3EE"; ctx.lineWidth = 2.2; ctx.lineJoin = "round"; ctx.stroke();
      // last point dot
      var lastY = H - points[points.length - 1] * (H - 8) - 4;
      ctx.beginPath(); ctx.arc(W - 3, lastY, 3.4, 0, Math.PI * 2);
      ctx.fillStyle = "#2DD4BF"; ctx.fill();
    }
    draw();
    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduceMotion) {
      setInterval(function () {
        value += (Math.random() - 0.5) * 0.2;
        value = Math.max(0.14, Math.min(0.92, value));
        points.push(value); points.shift();
        draw();
        if (downEl) downEl.textContent = (value * 42).toFixed(1);
        if (upEl) upEl.textContent = (value * 14 + Math.random() * 2).toFixed(1);
      }, 900);
    }
  }
})();
