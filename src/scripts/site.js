/* Pure Signal motion & interaction engine — zero dependencies, reduced-motion safe. */
(function () {
  "use strict";

  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia && window.matchMedia("(pointer: fine)").matches;

  /* ---------- 1. scroll reveal & count-up ---------- */
  var reveals = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  var revealEl = function (el) {
    el.classList.add("is-in");
    if (io) io.unobserve(el);
  };
  var io = null;
  if ("IntersectionObserver" in window && reveals.length && !reduced) {
    io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) revealEl(entry.target);
        });
      },
      { rootMargin: "0px 0px -2% 0px", threshold: 0.01 }
    );
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-in"); });
  }

  var counters = Array.prototype.slice.call(document.querySelectorAll("[data-count]"));
  if ("IntersectionObserver" in window && counters.length && !reduced) {
    var countIO = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          countIO.unobserve(el);
          var target = parseInt(el.getAttribute("data-count"), 10) || 0;
          var suffix = el.getAttribute("data-suffix") || "";
          if (target <= 0) {
            el.textContent = "0" + suffix;
            return;
          }
          var start = performance.now();
          var dur = 900;
          (function step(now) {
            var p = Math.min(1, (now - start) / dur);
            var eased = 1 - Math.pow(1 - p, 3);
            el.textContent = Math.round(target * eased) + suffix;
            if (p < 1) requestAnimationFrame(step);
          })(start);
        });
      },
      { threshold: 0.4 }
    );
    counters.forEach(function (el) { countIO.observe(el); });
  }

  /* ---------- 2. acoustic hero canvas wave ---------- */
  var canvas = document.getElementById("hero-wave");
  if (canvas && canvas.getContext) {
    var ctx = canvas.getContext("2d");
    var width = 0;
    var height = 0;
    var pointerX = 0.5;
    var pointerY = 0.5;
    var waveVisible = true;
    var rafId = 0;
    var t = 0;

    var resize = function () {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth || window.innerWidth;
      height = canvas.clientHeight || 360;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    var drawWave = function (phase) {
      ctx.clearRect(0, 0, width, height);
      var mid = height * 0.52 + (pointerY - 0.5) * 18;
      var lines = 5;
      for (var i = 0; i < lines; i++) {
        ctx.beginPath();
        var amp = (22 + i * 11) * (0.85 + Math.sin(phase * 0.7 + i) * 0.15);
        var freq = 0.0036 + i * 0.00075;
        var speed = 1 + i * 0.22;
        var alpha = 0.26 - i * 0.04;
        for (var x = 0; x <= width; x += 8) {
          var norm = x / width;
          var env = Math.sin(norm * Math.PI);
          var y =
            mid +
            Math.sin(x * freq + phase * speed + pointerX * 2.2) * amp * env +
            Math.cos(x * freq * 1.9 - phase * 0.65) * (amp * 0.35) * env;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = "rgba(30, 215, 96, " + alpha.toFixed(3) + ")";
        ctx.lineWidth = i === 0 ? 1.8 : 1.1;
        ctx.stroke();
      }
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });
    drawWave(0.8);

    if (!reduced) {
      if ("IntersectionObserver" in window) {
        new IntersectionObserver(function (entries) {
          waveVisible = entries[0].isIntersecting;
          if (waveVisible && !rafId) loop();
        }).observe(canvas);
      }
      var loop = function () {
        if (!waveVisible) {
          rafId = 0;
          return;
        }
        t += 0.016;
        drawWave(t);
        rafId = requestAnimationFrame(loop);
      };
      loop();
    }
  }

  /* ---------- 3. scroll progress, sticky header, parallax & scroll-spy ---------- */
  var header = document.getElementById("site-header");
  var scrollBar = document.getElementById("scroll-bar");
  var heroPhone = document.querySelector(".hero__phone");
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav__link[href^="#"]'));
  var sections = Array.prototype.slice.call(document.querySelectorAll("main section[id]"));
  var scrollTick = false;

  var updateScroll = function () {
    scrollTick = false;
    var y = window.scrollY || 0;
    var maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    if (scrollBar) {
      scrollBar.style.setProperty("--scroll-progress", String(Math.min(1, Math.max(0, y / maxScroll))));
    }
    if (header) header.classList.toggle("is-scrolled", y > 24);
    if (heroPhone && !reduced && window.innerWidth > 864) {
      var shift = Math.min(44, y * 0.08);
      heroPhone.style.setProperty("--hero-parallax", (-shift).toFixed(1) + "px");
    }
    if (reveals.length) {
      var viewBottom = window.innerHeight * 1.06;
      reveals.forEach(function (el) {
        if (!el.classList.contains("is-in") && el.getBoundingClientRect().top <= viewBottom) {
          revealEl(el);
        }
      });
    }
    if (sections.length) {
      var activeId = "";
      var probe = y + 220;
      sections.forEach(function (sec) {
        if (sec.offsetTop <= probe) activeId = "#" + sec.id;
      });
      navLinks.forEach(function (a) {
        a.classList.toggle("is-active", a.getAttribute("href") === activeId);
      });
    }
  };
  window.addEventListener("scroll", function () {
    if (!scrollTick) {
      scrollTick = true;
      requestAnimationFrame(updateScroll);
    }
  }, { passive: true });
  updateScroll();

  /* ---------- 4. fine-pointer 3D tilt & spotlight cards ---------- */
  if (finePointer && !reduced) {
    var stage = document.getElementById("hero-stage");
    var tilt = document.getElementById("hero-tilt");
    if (stage && tilt) {
      stage.addEventListener("pointermove", function (e) {
        var r = stage.getBoundingClientRect();
        var nx = (e.clientX - r.left) / r.width - 0.5;
        var ny = (e.clientY - r.top) / r.height - 0.5;
        pointerX = nx + 0.5;
        pointerY = ny + 0.5;
        tilt.style.setProperty("--tilt-y", (nx * 4.5).toFixed(2) + "deg");
        tilt.style.setProperty("--tilt-x", (-ny * 3.5).toFixed(2) + "deg");
      });
      stage.addEventListener("pointerleave", function () {
        tilt.style.setProperty("--tilt-y", "0deg");
        tilt.style.setProperty("--tilt-x", "0deg");
      });
    }

    document.addEventListener("pointermove", function (e) {
      var card = e.target.closest && e.target.closest("[data-spotlight]");
      if (!card) return;
      var r = card.getBoundingClientRect();
      card.style.setProperty("--mx", (e.clientX - r.left).toFixed(0) + "px");
      card.style.setProperty("--my", (e.clientY - r.top).toFixed(0) + "px");
    }, { passive: true });
  }

  /* ---------- 5. interactive 3-tab experience deck ---------- */
  var expTabs = Array.prototype.slice.call(document.querySelectorAll("[data-exp-tab]"));
  var expPanels = Array.prototype.slice.call(document.querySelectorAll("[data-exp-panel]"));
  if (expTabs.length && expPanels.length) {
    var selectTab = function (idx) {
      expTabs.forEach(function (btn, i) {
        var active = i === idx;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", active ? "true" : "false");
      });
      expPanels.forEach(function (panel, i) {
        var active = i === idx;
        panel.hidden = !active;
        panel.classList.toggle("is-active", active);
      });
    };
    expTabs.forEach(function (btn, i) {
      btn.addEventListener("click", function () { selectTab(i); });
      btn.addEventListener("keydown", function (e) {
        var dir = document.documentElement.dir === "rtl" ? -1 : 1;
        if (e.key === "ArrowRight") {
          e.preventDefault();
          var next = (i + dir + expTabs.length) % expTabs.length;
          selectTab(next);
          expTabs[next].focus();
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          var prev = (i - dir + expTabs.length) % expTabs.length;
          selectTab(prev);
          expTabs[prev].focus();
        }
      });
    });
  }

  /* ---------- 6. interactive source switcher ---------- */
  var sourceItems = Array.prototype.slice.call(document.querySelectorAll("[data-source-idx]"));
  var toastText = document.getElementById("source-toast-text");
  if (sourceItems.length) {
    sourceItems.forEach(function (item) {
      var activate = function () {
        sourceItems.forEach(function (other) {
          var on = other === item;
          other.classList.toggle("is-active", on);
          other.setAttribute("aria-pressed", on ? "true" : "false");
        });
        if (toastText) toastText.textContent = item.getAttribute("data-source-status") || "";
      };
      item.addEventListener("click", activate);
      item.addEventListener("focus", activate);
    });
  }

  /* ---------- 7. mobile menu ---------- */
  var menu = document.querySelector(".menu");
  if (menu) {
    document.addEventListener("click", function (e) {
      if (menu.open && !menu.contains(e.target)) menu.open = false;
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.open) {
        menu.open = false;
        var summary = menu.querySelector("summary");
        if (summary) summary.focus();
      }
    });
    menu.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { menu.open = false; });
    });
  }

  /* ---------- 8. copy install command ---------- */
  var copyBtn = document.getElementById("copy-install");
  if (copyBtn) {
    var copyLabel = copyBtn.querySelector(".copy__label");
    var copyTimer = 0;
    var cmd = document.getElementById("install-cmd");
    copyBtn.addEventListener("click", function () {
      var text = cmd ? cmd.textContent.trim() : "";
      var done = function () {
        copyBtn.classList.add("is-copied");
        if (copyLabel) copyLabel.textContent = copyBtn.dataset.copied;
        window.clearTimeout(copyTimer);
        copyTimer = window.setTimeout(function () {
          copyBtn.classList.remove("is-copied");
          if (copyLabel) copyLabel.textContent = copyBtn.dataset.copy;
        }, 1600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text, done); });
      } else {
        fallbackCopy(text, done);
      }
    });
  }

  function fallbackCopy(text, done) {
    try {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      done();
    } catch (err) { /* ignore */ }
  }

  /* ---------- 9. FAQ progressive hydration ---------- */
  var faqData = document.getElementById("faq-data");
  if (faqData) {
    var answers = [];
    try { answers = JSON.parse(faqData.textContent) || []; } catch (err) { answers = []; }
    Array.prototype.forEach.call(document.querySelectorAll("details.faq__item"), function (item) {
      var hydrate = function () {
        var a = item.querySelector(".faq__a");
        if (a && !a.innerHTML) a.innerHTML = answers[Number(a.getAttribute("data-faq"))] || "";
      };
      item.addEventListener("toggle", function () { if (item.open) hydrate(); });
      if (item.hasAttribute("data-faq-first")) {
        hydrate();
        item.open = true;
      }
    });
  }

  /* ---------- 10. language preference ---------- */
  try { window.localStorage.setItem("muify-lang", document.documentElement.lang); } catch (err) { /* ignore */ }
  Array.prototype.forEach.call(document.querySelectorAll("a.lang[hreflang]"), function (a) {
    a.addEventListener("click", function () {
      try { window.localStorage.setItem("muify-lang", a.getAttribute("hreflang")); } catch (err) { /* ignore */ }
    });
  });
})();
