/* Muify English site: reveal, menu, copy button, FAQ answers and language preference. */
(function () {
  "use strict";

  var root = document.documentElement;

  /* ---------- reveal (one pattern, once) ---------- */
  var reveals = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  if ("IntersectionObserver" in window && reveals.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* ---------- mobile menu ---------- */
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

  /* ---------- copy install command ---------- */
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
    } catch (err) {
      /* Nothing copied; the command stays selectable in the code block. */
    }
  }

  /* ---------- FAQ answers are filled on first open ---------- */
  var faqData = document.getElementById("faq-data");
  if (faqData) {
    var answers = [];
    try { answers = JSON.parse(faqData.textContent) || []; } catch (err) { answers = []; }
    Array.prototype.forEach.call(document.querySelectorAll("details.faq__item"), function (item) {
      item.addEventListener("toggle", function () {
        if (!item.open) return;
        var a = item.querySelector(".faq__a");
        if (a && !a.innerHTML) a.innerHTML = answers[Number(a.getAttribute("data-faq"))] || "";
      });
    });
  }

  /* ---------- language preference (survives updates in localStorage) ---------- */
  try { window.localStorage.setItem("muify-lang", document.documentElement.lang); } catch (err) { /* storage may be unavailable */ }
  Array.prototype.forEach.call(document.querySelectorAll("a.lang[hreflang]"), function (a) {
    a.addEventListener("click", function () {
      try { window.localStorage.setItem("muify-lang", a.getAttribute("hreflang")); } catch (err) { /* storage may be unavailable */ }
    });
  });
})();
