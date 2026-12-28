/* Aadesh Banode portfolio: small, dependency-free enhancements.
   The page is fully readable without this file. */
(function () {
  "use strict";

  var root = document.documentElement;
  var body = document.body;
  body.classList.remove("no-js");

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

  /* ---------- Toast ---------- */
  var toastEl = $("[data-toast]");
  var toastTimer;
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("is-on"); }, 2200);
  }

  /* ---------- Theme (key shared with the case study pages) ---------- */
  var THEME_KEY = "portfolio-theme";
  var themeBtn = $("[data-theme-toggle]");
  function currentTheme() { return root.getAttribute("data-theme") === "dark" ? "dark" : "light"; }
  function paintThemeButton() {
    if (!themeBtn) return;
    var dark = currentTheme() === "dark";
    themeBtn.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
    themeBtn.querySelector("use").setAttribute("href", dark ? "#i-sun" : "#i-moon");
  }
  function setTheme(t) {
    root.setAttribute("data-theme", t);
    try { localStorage.setItem(THEME_KEY, t); } catch (e) { /* storage blocked */ }
    paintThemeButton();
  }
  function toggleTheme() { setTheme(currentTheme() === "dark" ? "light" : "dark"); }
  if (themeBtn) themeBtn.addEventListener("click", toggleTheme);
  paintThemeButton();

  /* ---------- Copy buttons ---------- */
  function copy(text, done) {
    var ok = function () { toast(done || "Copied"); };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(ok, function () { toast("Copy failed. Select the text and copy it manually."); });
    } else {
      var ta = document.createElement("textarea");
      ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "absolute"; ta.style.left = "-9999px";
      body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); ok(); } catch (e) { toast("Copy failed. Select the text and copy it manually."); }
      body.removeChild(ta);
    }
  }
  $$("[data-copy]").forEach(function (btn) {
    btn.addEventListener("click", function () { copy(btn.getAttribute("data-copy"), btn.getAttribute("data-copied")); });
  });

  /* ---------- Hero flow: "Test run" ---------- */
  var flow = $("[data-flow]");
  var running = false;
  function runFlow() {
    if (!flow || running) return;
    running = true;
    var steps = $$(".step", flow);
    var status = $("[data-flow-status]", flow);
    var runBtn = $("[data-flow-run]", flow);
    var output = $("[data-flow-output]", flow);
    steps.forEach(function (s) { s.classList.remove("is-running", "is-done"); $("[data-time]", s).textContent = ""; });
    if (output) output.hidden = true;
    if (runBtn) runBtn.disabled = true;
    status.setAttribute("data-state", "running");
    status.textContent = "Running";

    var durations = [380, 620, 700, 540, 600];
    var total = 0;
    var i = 0;
    var speed = reduceMotion ? 0 : 1;
    (function next() {
      if (i >= steps.length) {
        status.setAttribute("data-state", "done");
        status.textContent = "Succeeded in " + (total / 1000).toFixed(1) + " s";
        if (output) output.hidden = false;
        if (runBtn) { runBtn.disabled = false; runBtn.lastChild.textContent = "Run again"; }
        running = false;
        return;
      }
      var step = steps[i];
      var d = durations[i % durations.length];
      step.classList.add("is-running");
      setTimeout(function () {
        step.classList.remove("is-running");
        step.classList.add("is-done");
        $("[data-time]", step).textContent = (d / 1000).toFixed(1) + "s";
        total += d;
        i += 1;
        next();
      }, d * speed);
    })();
  }
  if (flow) {
    var runBtn = $("[data-flow-run]", flow);
    if (runBtn) runBtn.addEventListener("click", runFlow);
    // One orchestrated moment on load; the reader can replay it.
    if (!reduceMotion) setTimeout(runFlow, 700); else runFlow();
  }

  /* ---------- Experience: expand all ---------- */
  var expandBtn = $("[data-expand-all]");
  if (expandBtn) {
    expandBtn.addEventListener("click", function () {
      var runs = $$(".run");
      var anyClosed = runs.some(function (r) { return !r.open; });
      runs.forEach(function (r) { r.open = anyClosed; });
      expandBtn.textContent = anyClosed ? "Collapse all" : "Expand all";
    });
  }

  /* ---------- Skills as connectors ---------- */
  var sources = $$("[data-skills]").map(function (el) {
    return {
      el: el,
      id: el.id,
      title: el.getAttribute("data-title"),
      kind: el.getAttribute("data-kind"),
      skills: (el.getAttribute("data-skills") || "").split("|").filter(Boolean)
    };
  });
  var usageName = $("[data-usage-name]");
  var usageEmpty = $("[data-usage-empty]");
  var usageList = $("[data-usage-list]");
  var skillButtons = [];

  $$("[data-skill-groups] .connector-group").forEach(function (group) {
    var familiar = group.getAttribute("data-level") === "familiar";
    $$(".connectors li", group).forEach(function (li) {
      var name = li.textContent.trim();
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "skill";
      btn.textContent = name;
      btn.setAttribute("aria-pressed", "false");
      if (familiar) btn.setAttribute("data-level", "familiar");
      btn.addEventListener("click", function () { selectSkill(name, btn); });
      li.textContent = "";
      li.appendChild(btn);
      skillButtons.push(btn);
    });
  });

  function clearMatches() { $$(".is-match").forEach(function (el) { el.classList.remove("is-match"); }); }

  function selectSkill(name, btn) {
    var wasOn = btn.getAttribute("aria-pressed") === "true";
    skillButtons.forEach(function (b) { b.setAttribute("aria-pressed", "false"); });
    clearMatches();
    usageList.innerHTML = "";
    if (wasOn) {
      usageName.textContent = "Pick a connector";
      usageEmpty.hidden = false;
      usageEmpty.textContent = "Select any skill on the left to list the case studies, projects and work areas that use it.";
      return;
    }
    btn.setAttribute("aria-pressed", "true");
    usageName.textContent = name;
    var hits = sources.filter(function (s) { return s.skills.indexOf(name) !== -1; });
    if (!hits.length) {
      usageEmpty.hidden = false;
      usageEmpty.textContent = "Not tied to a specific project on this page. It is part of day-to-day work.";
      return;
    }
    usageEmpty.hidden = true;
    hits.forEach(function (s) {
      s.el.classList.add("is-match");
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.href = "#" + s.id;
      a.textContent = s.title;
      var small = document.createElement("small");
      small.textContent = s.kind;
      a.appendChild(small);
      a.addEventListener("click", function () {
        if (s.el.tagName === "DETAILS") s.el.open = true;
      });
      li.appendChild(a);
      usageList.appendChild(li);
    });
  }

  /* ---------- Active section in nav ---------- */
  var navLinks = $$(".site-nav a");
  if ("IntersectionObserver" in window && navLinks.length) {
    var byId = {};
    navLinks.forEach(function (a) { byId[a.getAttribute("href").slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting && byId[e.target.id]) {
          navLinks.forEach(function (a) { a.removeAttribute("aria-current"); });
          byId[e.target.id].setAttribute("aria-current", "true");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(byId).forEach(function (id) { var s = document.getElementById(id); if (s) io.observe(s); });
  }

  /* ---------- Command palette (Ctrl/Cmd + K) ---------- */
  var palette = $("[data-palette]");
  var pInput = $("[data-palette-input]");
  var pList = $("[data-palette-list]");
  function go(hash) {
    return function () {
      var el = document.querySelector(hash);
      if (!el) return;
      if (el.tagName === "DETAILS") el.open = true;
      el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
      history.replaceState(null, "", hash);
      if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
      el.focus({ preventScroll: true });
    };
  }
  function open(url) { return function () { window.location.href = url; }; }
  var actions = [
    { label: "Run the flow", hint: "Hero", run: function () { go("#top")(); runFlow(); } },
    { label: "Case studies", hint: "Section", run: go("#projects") },
    { label: "Operating LOS Power BI case study", hint: "Case study", run: open("./operating-los-case-study.html") },
    { label: "Bin Count & Warehouse Inventory case study", hint: "Case study", run: open("./bin-count-case-study.html") },
    { label: "Enterprise Copilot Integration case study", hint: "Case study", run: open("./copilot-integration-case-study.html") },
    { label: "Experience", hint: "Section", run: go("#experience") },
    { label: "Skills", hint: "Section", run: go("#skills") },
    { label: "More projects", hint: "Section", run: go("#more-projects") },
    { label: "Certifications and education", hint: "Section", run: go("#credentials") },
    { label: "Contact", hint: "Section", run: go("#contact") },
    { label: "Copy email address", hint: "Action", run: function () { copy("aadeshbanode18@gmail.com", "Email copied"); } },
    { label: "Copy phone number", hint: "Action", run: function () { copy("+918530070442", "Number copied"); } },
    { label: "Download resume", hint: "Action", run: open("./Aadesh_Banode_Resume.pdf") },
    { label: "Switch theme", hint: "Action", run: toggleTheme },
    { label: "Open LinkedIn", hint: "Link", run: open("https://www.linkedin.com/in/aadesh-banode-665348247") },
    { label: "Open GitHub", hint: "Link", run: open("https://github.com/aadeshbanode18") }
  ];
  skillButtons.forEach(function (b) {
    actions.push({ label: "Where was " + b.textContent + " used?", hint: "Skill", run: function () { go("#skills")(); if (b.getAttribute("aria-pressed") !== "true") b.click(); } });
  });

  var filtered = [];
  var sel = 0;
  function render() {
    var q = pInput.value.trim().toLowerCase();
    filtered = actions.filter(function (a) { return !q || a.label.toLowerCase().indexOf(q) !== -1 || a.hint.toLowerCase().indexOf(q) !== -1; });
    if (!q) filtered = filtered.filter(function (a) { return a.hint !== "Skill"; });
    sel = Math.min(sel, Math.max(filtered.length - 1, 0));
    pList.innerHTML = "";
    if (!filtered.length) {
      var empty = document.createElement("li");
      empty.className = "palette-empty";
      empty.textContent = "No matching action. Try a section name, a skill or \"copy\".";
      pList.appendChild(empty);
      return;
    }
    filtered.forEach(function (a, idx) {
      var li = document.createElement("li");
      li.setAttribute("role", "option");
      li.id = "pal-opt-" + idx;
      li.setAttribute("aria-selected", idx === sel ? "true" : "false");
      li.textContent = a.label;
      var small = document.createElement("small");
      small.textContent = a.hint;
      li.appendChild(small);
      li.addEventListener("mousemove", function () { if (sel !== idx) { sel = idx; render(); } });
      li.addEventListener("click", function () { choose(idx); });
      pList.appendChild(li);
    });
    pInput.setAttribute("aria-activedescendant", "pal-opt-" + sel);
    var cur = $("#pal-opt-" + sel, pList);
    if (cur) cur.scrollIntoView({ block: "nearest" });
  }
  function openPalette() {
    if (!palette || palette.open) return;
    pInput.value = ""; sel = 0; render();
    palette.showModal();
    pInput.focus();
  }
  function closePalette() { if (palette && palette.open) palette.close(); }
  function choose(idx) {
    var a = filtered[idx];
    if (!a) return;
    closePalette();
    a.run();
  }
  if (palette && typeof palette.showModal === "function") {
    $$("[data-open-palette]").forEach(function (b) { b.addEventListener("click", openPalette); });
    pInput.addEventListener("input", function () { sel = 0; render(); });
    pInput.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown") { e.preventDefault(); sel = (sel + 1) % Math.max(filtered.length, 1); render(); }
      else if (e.key === "ArrowUp") { e.preventDefault(); sel = (sel - 1 + filtered.length) % Math.max(filtered.length, 1); render(); }
      else if (e.key === "Enter") { e.preventDefault(); choose(sel); }
    });
    palette.addEventListener("click", function (e) { if (e.target === palette) closePalette(); });
    document.addEventListener("keydown", function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); palette.open ? closePalette() : openPalette(); }
      else if (e.key === "/" && !palette.open && !/input|textarea|select/i.test((document.activeElement || {}).tagName || "")) { e.preventDefault(); openPalette(); }
    });
    var isMac = /Mac|iPhone|iPad/.test(navigator.platform || "");
    if (isMac) $$(".search-trigger kbd").forEach(function (k) { k.textContent = "⌘ K"; });
  } else {
    $$("[data-open-palette]").forEach(function (b) { b.hidden = true; });
  }
})();
