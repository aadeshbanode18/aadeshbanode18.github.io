import { PORTFOLIO, MISSION_BEACONS, RADIO_STATIONS, CHEAT_CODES } from "./data.js";
import { ViceCity3DGame } from "./game3d.js";
import { audio } from "./audio.js";

const el = (id) => document.getElementById(id);

const state = {
  selectedSkill: null,
  gameOpen: false,
  gameStarted: false,
  menuOpen: false,
  activeTab: "brief",
  cheatBuffer: "",
  toastTimer: null,
  passedTimer: null,
  flowTimer: null,
};

function esc(s) {
  return String(s ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function showToast(msg, ms = 2500) {
  const t = el("toast");
  t.textContent = msg;
  t.classList.remove("hidden");
  clearTimeout(state.toastTimer);
  state.toastTimer = setTimeout(() => t.classList.add("hidden"), ms);
}

/* ==================== THEME TOGGLE ==================== */
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  try { localStorage.setItem("ab-theme", theme); } catch {}
  el("themeIconSun").classList.toggle("hidden", theme === "light");
  el("themeIconMoon").classList.toggle("hidden", theme !== "light");
}
const savedTheme = (() => { try { return localStorage.getItem("ab-theme"); } catch { return null; } })();
applyTheme(savedTheme || "dark");
el("btnThemeToggle").addEventListener("click", () => {
  const cur = document.documentElement.getAttribute("data-theme") || "dark";
  applyTheme(cur === "dark" ? "light" : "dark");
});

/* ==================== RENDER MAIN PORTFOLIO ==================== */
function renderMainPortfolio() {
  const p = PORTFOLIO.profile;

  // Stats
  el("aboutStats").innerHTML = p.stats
    .map(
      (s) => `
      <div class="stat-tile">
        <strong>${esc(s.value)}</strong>
        <span>${esc(s.label)}</span>
      </div>`
    )
    .join("");

  // 4 Pillars
  el("aboutPillars").innerHTML = p.pillars
    .map(
      (pl) => `
      <article class="pillar-card">
        <span class="pillar-code">${esc(pl.code)}</span>
        <h3>${esc(pl.title)}</h3>
        <p>${esc(pl.text)}</p>
      </article>`
    )
    .join("");

  // Interactive Approval Workflow
  el("workflowCard").innerHTML = `
    <div class="wf-head">
      <div>
        <div class="wf-file">${esc(p.workflowDemo.filename)}</div>
        <small style="color:var(--text-muted)">${esc(p.workflowDemo.caption)}</small>
      </div>
      <button id="btnRunMainFlow" class="mini-btn accent" type="button">▶ Run flow</button>
    </div>
    <div class="wf-steps">
      ${p.workflowDemo.steps
        .map(
          (st, i) => `
        <div class="wf-step" data-wf="${i}">
          <strong>${i + 1}. ${esc(st.name)}</strong>
          <span>${esc(st.detail)}</span>
        </div>`
        )
        .join("")}
    </div>
  `;
  el("btnRunMainFlow").addEventListener("click", () => {
    clearInterval(state.flowTimer);
    const nodes = document.querySelectorAll("[data-wf]");
    nodes.forEach((n) => n.classList.remove("active"));
    let idx = 0;
    const step = () => {
      if (idx < nodes.length) {
        nodes[idx].classList.add("active");
        audio.playSfx("blip");
        idx++;
      } else {
        clearInterval(state.flowTimer);
        showToast("Workflow completed — request tracked & monitored ✓");
        audio.playSfx("package");
      }
    };
    step();
    state.flowTimer = setInterval(step, 580);
  });

  // Flagship Projects (Aman-style Workspace Mockups + Problem / What I built / Result)
  const flagship = PORTFOLIO.projects.filter((pr) => pr.featured);
  el("flagshipProjects").innerHTML = flagship.map((pr, idx) => renderFlagshipCard(pr, idx)).join("");

  // Additional Side Projects
  const others = PORTFOLIO.projects.filter((pr) => !pr.featured);
  el("sideProjects").innerHTML = others
    .map(
      (pr) => `
      <article class="side-card">
        <div>
          <span class="section-kicker">${esc(pr.codeName)}</span>
          <h4>${esc(pr.title)}</h4>
          <p>${esc(pr.description)}</p>
        </div>
        <div style="display:flex;flex-direction:column;gap:10px">
          <div class="chip-row">${pr.tags.map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</div>
          ${pr.url ? `<a class="mini-btn accent" style="align-self:flex-start" href="${esc(pr.url)}" target="_blank" rel="noopener">${esc(pr.cta || "View")} ↗</a>` : ""}
        </div>
      </article>`
    )
    .join("");

  // Experience
  const exp = PORTFOLIO.experience[0];
  el("experienceMount").innerHTML = `
    <div class="exp-banner">
      <div>
        <h3>${esc(exp.role)}</h3>
        <div class="exp-co">${esc(exp.company)} · ${esc(exp.location)}</div>
      </div>
      <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
        <span class="exp-period-pill">${esc(exp.period)}</span>
        <button id="btnExpandExp" class="mini-btn" type="button">Expand all</button>
      </div>
    </div>
    ${exp.areas
      .map(
        (a, i) => `
      <details class="exp-card" ${i < 2 ? "open" : ""}>
        <summary>${esc(a.title)}</summary>
        <div class="exp-card-body">
          <p>${esc(a.summary)}</p>
          <ul>${a.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>
          ${a.related ? `<div style="font-size:0.8rem;color:var(--accent);margin-bottom:8px;font-weight:600">Related: ${esc(a.related)}</div>` : ""}
          <div class="chip-row">${a.tags.map((t) => `<span class="chip cyan">${esc(t)}</span>`).join("")}</div>
        </div>
      </details>`
      )
      .join("")}
  `;
  let expExpanded = false;
  el("btnExpandExp").addEventListener("click", (e) => {
    expExpanded = !expExpanded;
    document.querySelectorAll(".exp-card").forEach((d) => (d.open = expExpanded));
    e.currentTarget.textContent = expExpanded ? "Collapse all" : "Expand all";
  });

  // Skills
  renderSkillsSection();

  // Certifications
  el("certsMount").innerHTML = PORTFOLIO.certifications
    .map(
      (c) => `
      <article class="cert-box">
        <div>
          <strong class="cert-code">${esc(c.code)}</strong>
          <div style="font-size:0.74rem;color:var(--text-muted);margin-top:4px">${esc(c.issuer)}</div>
          <h4>${esc(c.title)}</h4>
        </div>
        <a class="mini-btn accent" style="align-self:flex-start" href="${esc(c.url)}" target="_blank" rel="noopener">View credential ↗</a>
      </article>`
    )
    .join("");

  el("extraCredsMount").innerHTML = `
    <article class="info-box">
      <span class="section-kicker">APPLIED SKILLS</span>
      <h4>Microsoft Applied Credential</h4>
      <div class="chip-row" style="margin-top:8px">
        ${PORTFOLIO.appliedSkills.map((s) => `<span class="chip cyan">${esc(s)}</span>`).join("")}
      </div>
    </article>
    <article class="info-box">
      <span class="section-kicker">SECURITY &amp; VIRTUAL INTERNSHIPS</span>
      <h4>Additional Credentials</h4>
      <div class="chip-row" style="margin-top:8px">
        ${PORTFOLIO.securityAndInternships.map((s) => `<span class="chip gold">${esc(s)}</span>`).join("")}
      </div>
    </article>
  `;

  el("eduMount").innerHTML = PORTFOLIO.education
    .map(
      (ed) => `
      <article class="info-box">
        <div style="display:flex;justify-content:space-between;gap:8px;margin-bottom:6px;flex-wrap:wrap">
          <span class="section-kicker" style="margin:0">${esc(ed.period)}</span>
          <span class="chip accent">${esc(ed.meta)}</span>
        </div>
        <h4>${esc(ed.degree)}</h4>
        <p>${esc(ed.institution)}</p>
      </article>`
    )
    .join("");

  // Contact
  el("contactMount").innerHTML = `
    <div class="contact-grid">
      <article class="contact-tile">
        <span class="section-kicker">EMAIL</span>
        <div class="contact-val">${esc(p.email)}</div>
        <div class="chip-row">
          <a class="mini-btn accent" href="mailto:${esc(p.email)}">Send Email</a>
          <a class="mini-btn" href="${esc(p.gmailUrl)}" target="_blank" rel="noopener">Gmail ↗</a>
          <button class="mini-btn" type="button" data-copy="${esc(p.email)}">Copy</button>
        </div>
      </article>
      <article class="contact-tile">
        <span class="section-kicker">PHONE</span>
        <div class="contact-val">${esc(p.phone)}</div>
        <div class="chip-row">
          <a class="mini-btn accent" href="${esc(p.phoneHref)}">Call Now</a>
          <button class="mini-btn" type="button" data-copy="${esc(p.phone)}">Copy</button>
        </div>
      </article>
      <article class="contact-tile">
        <span class="section-kicker">CONNECT</span>
        <div class="contact-val">${esc(p.location)}</div>
        <div class="chip-row">
          <a class="mini-btn accent" href="${esc(p.linkedin)}" target="_blank" rel="noopener">LinkedIn ↗</a>
          <a class="mini-btn" href="${esc(p.github)}" target="_blank" rel="noopener">GitHub ↗</a>
          <a class="mini-btn" href="${esc(p.resumeUrl)}" target="_blank" rel="noopener">Resume ↗</a>
        </div>
      </article>
    </div>
  `;

  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const v = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(v);
        showToast(`Copied: ${v}`);
      } catch {
        showToast(`Select & copy: ${v}`);
      }
    });
  });
}

function renderFlagshipCard(pr, idx) {
  const badgeClasses = ["", "orange", "pink"];
  const mockTitles = ["LOS Reporting Workspace", "Warehouse Bin Count", "Embedded Copilot PCF"];
  const mockBadges = ["Power BI · Oil & Gas", "Power Apps · MN/TX/NC", "React + Entra ID"];
  const mockPairs = [
    [
      { t: "Data Sources", s: "SQL, SharePoint & Excel" },
      { t: "DAX Outputs", s: "Revenue, Expense & CAPEX" },
    ],
    [
      { t: "Scheduled Sync", s: "SQL → REST API → SharePoint" },
      { t: "Findings Flow", s: "Counts, Actions & Power BI" },
    ],
    [
      { t: "Auth Layer", s: "MSAL Browser + SSO Popup" },
      { t: "Agent Chat", s: "SDK + Multi-File Uploads" },
    ],
  ];

  return `
    <article class="project-showcase">
      <div class="workspace-mock" aria-hidden="true">
        <div class="wm-top">
          <span>${esc(mockTitles[idx] || pr.title)}</span>
          <span class="wm-badge ${badgeClasses[idx] || ""}">${esc(mockBadges[idx] || "Enterprise")}</span>
        </div>
        <div class="wm-cards">
          ${(mockPairs[idx] || [])
            .map(
              (m) => `
            <div class="wm-mini">
              <strong>${esc(m.t)}</strong>
              <span>${esc(m.s)}</span>
            </div>`
            )
            .join("")}
        </div>
        <div class="wm-pipeline">
          ${pr.pipeline.map((st, i) => `${i > 0 ? "<span>→</span>" : ""}<span class="wm-step">${esc(st)}</span>`).join("")}
        </div>
      </div>

      <div class="ps-body">
        <div>
          <div class="ps-meta">${esc(pr.industry || "Enterprise Case Study")}</div>
          <h3>${esc(pr.title)}</h3>
          <div class="ps-role">${esc(pr.role)}</div>
        </div>
        <p class="ps-desc">${esc(pr.description)}</p>

        <details class="ps-details" ${idx === 0 ? "open" : ""}>
          <summary>Explore project: Problem, What I built &amp; Result</summary>
          <div class="ps-pbr">
            <div class="pbr-row"><strong>Problem</strong><p>${esc(pr.problem)}</p></div>
            <div class="pbr-row"><strong>What I built</strong><p>${esc(pr.built)}</p></div>
            <div class="pbr-row"><strong>Result</strong><p>${esc(pr.result)}</p></div>
          </div>
        </details>

        <div class="ps-foot">
          <div class="chip-row">${pr.tags.map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</div>
          ${pr.url ? `<a class="mini-btn accent" href="${esc(pr.url)}" target="_blank" rel="noopener">View Case Study ↗</a>` : ""}
        </div>
      </div>
    </article>
  `;
}

function renderSkillsSection() {
  el("skillsMount").innerHTML = PORTFOLIO.skills
    .map(
      (g) => `
      <article class="skill-box">
        <div class="skill-box-head">
          <h4>${esc(g.group)}</h4>
          <span class="chip ${g.tier === "Core" ? "accent" : g.tier === "Applied" ? "cyan" : "gold"}">${esc(g.tier)}</span>
        </div>
        <div class="chip-row">
          ${g.items
            .map(
              (it) =>
                `<button type="button" class="chip-btn ${state.selectedSkill === it ? "selected" : ""}" data-skill="${esc(it)}">${esc(it)}</button>`
            )
            .join("")}
        </div>
      </article>`
    )
    .join("");

  document.querySelectorAll("[data-skill]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const sk = btn.dataset.skill;
      state.selectedSkill = state.selectedSkill === sk ? null : sk;
      renderSkillsSection();
      const banner = el("skillsFilterBanner");
      const clearBtn = el("btnClearSkillFilter");
      if (state.selectedSkill) {
        const expHits = PORTFOLIO.experience[0].areas.filter((a) =>
          a.tags.some((t) => t.toLowerCase().includes(sk.toLowerCase()) || sk.toLowerCase().includes(t.toLowerCase()))
        );
        const projHits = PORTFOLIO.projects.filter(
          (p) =>
            p.tags.some((t) => t.toLowerCase().includes(sk.toLowerCase()) || sk.toLowerCase().includes(t.toLowerCase())) ||
            p.description.toLowerCase().includes(sk.toLowerCase())
        );
        const summary = projHits.length
          ? `${sk} powers ${projHits.map((x) => x.title).join(", ")}${expHits.length ? ` (${expHits.length} Masycoda area(s)).` : "."}`
          : `${sk} appears in ${expHits.length || "familiarity"} experience area(s) at Masycoda.`;
        banner.firstElementChild.textContent = summary;
        clearBtn.classList.remove("hidden");
        openBotWithMessage(summary);
      } else {
        banner.firstElementChild.textContent = "Interactive stack — click any skill chip to inspect matching projects & role areas.";
        clearBtn.classList.add("hidden");
      }
    });
  });
}
el("btnClearSkillFilter").addEventListener("click", () => {
  state.selectedSkill = null;
  renderSkillsSection();
  el("skillsFilterBanner").firstElementChild.textContent =
    "Interactive stack — click any skill chip to inspect matching projects & role areas.";
  el("btnClearSkillFilter").classList.add("hidden");
});

/* ==================== FLOATING NAV SCROLL SPY ==================== */
const navLinks = [...document.querySelectorAll(".nav-item")];
const observer = new IntersectionObserver(
  (entries) => {
    for (const ent of entries) {
      if (ent.isIntersecting) {
        navLinks.forEach((a) => a.classList.toggle("active", a.dataset.section === ent.target.id));
      }
    }
  },
  { rootMargin: "-30% 0px -55% 0px", threshold: 0.05 }
);
["about", "projects", "experience", "skills", "contact"].forEach((id) => {
  const sec = el(id);
  if (sec) observer.observe(sec);
});

/* ==================== PROFILE DRAWER ==================== */
function openDrawer() {
  el("profileDrawer").classList.remove("hidden");
  el("profileDrawerBackdrop").classList.remove("hidden");
}
function closeDrawer() {
  el("profileDrawer").classList.add("hidden");
  el("profileDrawerBackdrop").classList.add("hidden");
}
el("btnProfileDrawer").addEventListener("click", openDrawer);
el("btnCloseDrawer").addEventListener("click", closeDrawer);
el("profileDrawerBackdrop").addEventListener("click", closeDrawer);

/* ==================== VICE-BOT MASCOT ==================== */
function openBotWithMessage(msg) {
  el("botMessage").textContent = msg;
  el("botDock").classList.remove("hidden");
}
el("btnBotToggle").addEventListener("click", () => {
  el("botDock").classList.toggle("hidden");
});
el("btnCloseBot").addEventListener("click", () => {
  el("botDock").classList.add("hidden");
});
document.querySelectorAll("[data-bot]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const q = btn.dataset.bot;
    if (q === "play") {
      el("botDock").classList.add("hidden");
      openViceCityGame();
    } else if (q === "project") {
      openBotWithMessage(
        "Aadesh's top 3 enterprise case studies: Operating LOS Power BI (Oil & Gas), Bin Count & Warehouse Inventory (MN/TX/NC), and a reusable React/TS Copilot Studio PCF control with Entra ID SSO!"
      );
      el("projects").scrollIntoView({ behavior: "smooth" });
    } else if (q === "certs") {
      openBotWithMessage("4 Microsoft role-based certifications: PL-400 (Power Platform Dev), PL-300 (Power BI Analyst), AB-100 (Agentic AI Architect), and DP-600 (Fabric Analytics Engineer)!");
      el("certsMount").scrollIntoView({ behavior: "smooth", block: "center" });
    } else if (q === "stack") {
      openBotWithMessage("Core stack: Power Apps, Power Automate, Dataverse, SharePoint, PCF, React, TypeScript, Power BI, DAX, SQL Server, Entra ID, MSAL & Copilot Studio.");
      el("skills").scrollIntoView({ behavior: "smooth" });
    } else if (q === "contact") {
      openBotWithMessage("Email: aadeshbanode18@gmail.com · Phone: +91 85300 70442 · Nagpur, India. Ready to connect!");
      el("contact").scrollIntoView({ behavior: "smooth" });
    }
  });
});

/* ==================== FULLSCREEN VICE CITY GAME ==================== */
let game = null;

function ensureGame() {
  if (game) return game;
  game = new ViceCity3DGame(el("gameCanvas"), el("radarCanvas"), {
    onHudUpdate: updateHud,
    onDistrictChange: (d) => {
      el("districtBanner").textContent = d;
    },
    onBeaconSelect: (b) => openVcMenu(b.id),
    onPackageFound: (pkg) => {
      showToast(`HIDDEN PACKAGE: ${pkg.label.toUpperCase()} (+$${pkg.value.toLocaleString()})`, 3000);
    },
    onAllCleared: () => {
      showMissionPassed("ALL 6 PORTFOLIO ZONES EXPLORED!", "+$50,000 BONUS");
    },
  });
  game.start();
  return game;
}

function updateHud(h) {
  el("hudCash").textContent = "$" + String(Math.max(0, Math.floor(h.cash))).padStart(8, "0");
  el("hudHealth").textContent = h.health;
  el("hudArmor").textContent = h.armor;
  el("hudWeaponSlot").textContent = h.weaponSlot;
  el("hudSpeed").textContent = `${h.speedKmh} KM/H`;
  el("hudProgress").textContent = `${h.visitedCount}/${h.totalBeacons} ZONES`;
  el("hudPackages").textContent = `${h.packagesFound}/${h.totalPackages}`;
  el("hudWanted").querySelectorAll("span").forEach((s, i) => s.classList.toggle("lit", i < h.wanted));

  const prompt = el("missionPrompt");
  if (h.activeBeacon) {
    prompt.classList.remove("hidden");
    el("promptBadge").textContent = h.activeBeacon.letter;
    el("promptBadge").style.background = h.activeBeacon.color;
    el("promptTitle").textContent = h.activeBeacon.name;
    el("promptSub").innerHTML = `${esc(h.activeBeacon.label)} · Press <kbd>E</kbd> or Enter`;
  } else {
    prompt.classList.add("hidden");
  }
}

function updateClock() {
  const now = new Date();
  el("hudClock").textContent = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
}
updateClock();
setInterval(updateClock, 20000);

function openViceCityGame() {
  closeDrawer();
  state.gameOpen = true;
  document.body.classList.add("no-scroll");
  el("gameOverlay").classList.remove("hidden");
  el("titleScreen").classList.remove("hidden");
  el("hud").classList.add("hidden");
  el("menuModal").classList.add("hidden");
  const g = ensureGame();
  g.handleResize();
  g.setMode("title");
  updateHud(g.getHudState());
  audio.ensure();
}

function exitViceCityGame() {
  state.gameOpen = false;
  state.gameStarted = false;
  state.menuOpen = false;
  document.body.classList.remove("no-scroll");
  el("gameOverlay").classList.add("hidden");
  el("toast").classList.add("hidden");
  clearTimeout(state.toastTimer);
  if (game) game.setMode("title");
  audio.stopRadioLoop();
  audio.updateEngine(0, false);
}

function startDriving() {
  state.gameStarted = true;
  state.menuOpen = false;
  el("titleScreen").classList.add("hidden");
  el("hud").classList.remove("hidden");
  el("menuModal").classList.add("hidden");
  audio.startRadio(0);
  el("hudRadioName").textContent = RADIO_STATIONS[0].name;
  game.setMode("play");
  audio.playSfx("open");
  showToast("PRESS [F] TO DRIVE · [C] FACE CLOSE-UP · [G] SHADES · [E] ENTER ZONE", 3600);
}

function showMissionPassed(sub, reward) {
  el("mpSub").textContent = sub;
  el("mpReward").textContent = reward;
  const mp = el("missionPassed");
  mp.classList.remove("hidden");
  mp.style.animation = "none";
  void mp.offsetWidth;
  mp.style.animation = "";
  audio.playSfx("passed");
  clearTimeout(state.passedTimer);
  state.passedTimer = setTimeout(() => mp.classList.add("hidden"), 2900);
}

const VC_TABS = [
  { id: "brief", label: "BRIEF" },
  { id: "empire", label: "EMPIRE" },
  { id: "missions", label: "MISSIONS" },
  { id: "arsenal", label: "ARSENAL" },
  { id: "stats", label: "STATS" },
  { id: "payphone", label: "PAYPHONE" },
  { id: "map", label: "MAP" },
];

function openVcMenu(tabId = state.activeTab) {
  state.gameStarted = true;
  state.menuOpen = true;
  state.activeTab = tabId;
  el("titleScreen").classList.add("hidden");
  el("hud").classList.remove("hidden");
  el("menuModal").classList.remove("hidden");
  game.setMode("paused");
  const isNew = game.markBeaconVisited(tabId);
  if (isNew) {
    const b = MISSION_BEACONS.find((m) => m.id === tabId);
    if (b) showToast(`ZONE DISCOVERED: ${b.name.toUpperCase()} (+$${b.reward.toLocaleString()})`);
  }
  audio.playSfx("open");
  renderVcMenuTabs();
  renderVcMenuBody();
  updateHud(game.getHudState());
}

function closeVcMenu() {
  state.menuOpen = false;
  el("menuModal").classList.add("hidden");
  game.setMode("play");
  audio.playSfx("blip");
}

function renderVcMenuTabs() {
  el("menuTabs").innerHTML = VC_TABS.map(
    (t) => `<button class="vc-tab-btn ${t.id === state.activeTab ? "active" : ""}" data-vctab="${t.id}" type="button"><span>${t.label}</span></button>`
  ).join("");
  el("menuTabs").querySelectorAll("[data-vctab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeTab = btn.dataset.vctab;
      game.markBeaconVisited(state.activeTab);
      audio.playSfx("blip");
      renderVcMenuTabs();
      renderVcMenuBody();
      updateHud(game.getHudState());
    });
  });
}

function renderVcMenuBody() {
  const c = el("menuContent");
  const p = PORTFOLIO.profile;
  if (state.activeTab === "brief") {
    c.innerHTML = `
      <h4 style="font-family:var(--font-display);font-size:2rem;letter-spacing:0.05em">${esc(p.name)} — ${esc(p.role)}</h4>
      <p style="color:#d5c9ee;max-width:72ch;margin:8px 0 14px">${esc(p.summary)}</p>
      <div class="vc-dossier-grid">
        ${p.pillars.map((pl) => `<div class="vc-dossier-card"><h4>${esc(pl.title)}</h4><p>${esc(pl.text)}</p></div>`).join("")}
      </div>`;
  } else if (state.activeTab === "empire") {
    const exp = PORTFOLIO.experience[0];
    c.innerHTML = `
      <h4 style="font-family:var(--font-display);font-size:2rem">${esc(exp.role)} · ${esc(exp.company)}</h4>
      <p style="color:#22e5ff;margin-bottom:12px">${esc(exp.period)} · ${esc(exp.location)}</p>
      <div class="vc-dossier-grid">
        ${exp.areas.map((a) => `<div class="vc-dossier-card"><h4>${esc(a.title)}</h4><p>${esc(a.summary)}</p></div>`).join("")}
      </div>`;
  } else if (state.activeTab === "missions") {
    c.innerHTML = `
      <h4 style="font-family:var(--font-display);font-size:2rem">MISSION BOARD · PROJECTS</h4>
      <div class="vc-dossier-grid">
        ${PORTFOLIO.projects
          .map(
            (pr) => `
          <div class="vc-dossier-card">
            <div style="color:#ffd166;font-family:var(--font-hud);font-size:0.72rem;margin-bottom:4px">${esc(pr.codeName)} · ${esc(pr.reward)}</div>
            <h4>${esc(pr.title)}</h4>
            <p>${esc(pr.description)}</p>
            ${pr.url ? `<a class="mini-btn accent" style="margin-top:10px" href="${esc(pr.url)}" target="_blank" rel="noopener">${esc(pr.cta || "Open")} ↗</a>` : ""}
          </div>`
          )
          .join("")}
      </div>`;
  } else if (state.activeTab === "arsenal") {
    c.innerHTML = `
      <h4 style="font-family:var(--font-display);font-size:2rem">ARSENAL · TECH LOADOUT</h4>
      <div class="vc-dossier-grid">
        ${PORTFOLIO.skills
          .map(
            (g) => `
          <div class="vc-dossier-card">
            <h4>${esc(g.group)} <small style="color:#22e5ff">(${esc(g.tier)})</small></h4>
            <div class="chip-row" style="margin-top:8px">${g.items.map((it) => `<span class="chip">${esc(it)}</span>`).join("")}</div>
          </div>`
          )
          .join("")}
      </div>`;
  } else if (state.activeTab === "stats") {
    c.innerHTML = `
      <h4 style="font-family:var(--font-display);font-size:2rem">CERTIFICATIONS &amp; EDUCATION</h4>
      <div class="vc-dossier-grid">
        ${PORTFOLIO.certifications
          .map(
            (ct) => `
          <div class="vc-dossier-card">
            <strong style="color:#22e5ff;font-family:var(--font-display);font-size:1.8rem">${esc(ct.code)}</strong>
            <h4>${esc(ct.title)}</h4>
            <a class="mini-btn accent" style="margin-top:8px" href="${esc(ct.url)}" target="_blank" rel="noopener">Verify ↗</a>
          </div>`
          )
          .join("")}
        ${PORTFOLIO.education.map((ed) => `<div class="vc-dossier-card"><h4>${esc(ed.degree)}</h4><p>${esc(ed.institution)} (${esc(ed.period)} · ${esc(ed.meta)})</p></div>`).join("")}
      </div>`;
  } else if (state.activeTab === "payphone") {
    c.innerHTML = `
      <h4 style="font-family:var(--font-display);font-size:2rem">MALIBU PAYPHONE · CONTACT</h4>
      <div class="vc-dossier-grid">
        <div class="vc-dossier-card"><h4>Email</h4><p>${esc(p.email)}</p><a class="mini-btn accent" style="margin-top:10px" href="mailto:${esc(p.email)}">Send Email</a></div>
        <div class="vc-dossier-card"><h4>Phone</h4><p>${esc(p.phone)}</p><a class="mini-btn accent" style="margin-top:10px" href="${esc(p.phoneHref)}">Call Now</a></div>
        <div class="vc-dossier-card"><h4>Links</h4><div class="chip-row" style="margin-top:8px"><a class="mini-btn" href="${esc(p.linkedin)}" target="_blank" rel="noopener">LinkedIn ↗</a><a class="mini-btn" href="${esc(p.github)}" target="_blank" rel="noopener">GitHub ↗</a><a class="mini-btn" href="${esc(p.resumeUrl)}" target="_blank" rel="noopener">Resume ↗</a></div></div>
      </div>`;
  } else {
    c.innerHTML = `
      <h4 style="font-family:var(--font-display);font-size:2rem">GPS FAST TRAVEL</h4>
      <div class="vc-dossier-grid">
        ${MISSION_BEACONS.map(
          (b) => `
          <div class="vc-dossier-card">
            <h4 style="color:${b.color}">[${esc(b.letter)}] ${esc(b.name)}</h4>
            <p>${esc(b.summary)}</p>
            <button class="mini-btn accent" style="margin-top:10px" type="button" data-tp="${esc(b.id)}">Fast Travel</button>
          </div>`
        ).join("")}
      </div>`;
    c.querySelectorAll("[data-tp]").forEach((btn) => {
      btn.addEventListener("click", () => {
        game.teleportToBeacon(btn.dataset.tp);
        closeVcMenu();
        showToast("FAST-TRAVELED!");
      });
    });
  }
}

// Launch / Exit Buttons
el("btnLaunchViceCity").addEventListener("click", openViceCityGame);
el("btnDrawerPlay").addEventListener("click", openViceCityGame);
el("btnFooterPlay").addEventListener("click", openViceCityGame);
el("btnTitleExit").addEventListener("click", exitViceCityGame);
el("btnExitGame").addEventListener("click", exitViceCityGame);
el("btnMenuExitToSite").addEventListener("click", exitViceCityGame);

el("btnStartGame").addEventListener("click", startDriving);
el("btnOpenClassic").addEventListener("click", () => {
  audio.ensure();
  openVcMenu("brief");
});
el("btnHudMenu").addEventListener("click", () => openVcMenu(state.activeTab));
el("btnCloseMenu").addEventListener("click", closeVcMenu);
el("btnEnterPrompt").addEventListener("click", () => {
  if (game && game.activeBeacon) openVcMenu(game.activeBeacon.id);
});
el("btnHudVehicle").addEventListener("click", () => {
  if (!game) return;
  const label = game.toggleVehicle();
  el("btnHudVehicle").innerHTML = game.inCar ? 'WALK <kbd>F</kbd>' : 'CAR <kbd>F</kbd>';
  showToast(label, 1800);
  audio.playSfx("blip");
});
el("btnHudCam").addEventListener("click", () => {
  if (!game) return;
  const label = game.cycleCameraMode();
  el("hudCamLabel").textContent = label === "3RD PERSON" ? "3RD CAM" : label === "FACE CLOSE-UP" ? "FACE CAM" : "TOP CAM";
  showToast(`CAMERA: ${label}`, 1600);
  audio.playSfx("blip");
});
el("btnHudShades").addEventListener("click", () => {
  if (!game) return;
  const on = game.toggleShades();
  el("hudShadesLabel").textContent = on ? "SHADES ON" : "SHADES OFF";
  showToast(on ? "RETRO AVIATOR SHADES ON" : "SHADES OFF", 1400);
  audio.playSfx("blip");
});
el("btnHudRadio").addEventListener("click", () => {
  const idx = audio.cycleStation();
  const st = RADIO_STATIONS[idx];
  el("hudRadioName").textContent = st.name;
  showToast(`${st.name} — ${st.tag}`);
});
el("btnHudTime").addEventListener("click", () => {
  const label = game.cycleTimeOfDay();
  el("hudTimeLabel").textContent = label.split(" ").pop();
  showToast(`ATMOSPHERE: ${label}`);
  audio.playSfx("blip");
});
el("btnHudReset").addEventListener("click", () => {
  game.resetCar();
  showToast("VEHICLE RETURNED TO OCEAN DRIVE");
});
el("btnHudMute").addEventListener("click", () => {
  const m = audio.toggleMute();
  el("hudMuteLabel").textContent = m ? "MUTED" : "SFX ON";
});

// Touch Controls
document.querySelectorAll("[data-touch]").forEach((btn) => {
  const key = btn.dataset.touch;
  const set = (v, e) => {
    e.preventDefault();
    if (game) game.touchInput[key] = v;
  };
  btn.addEventListener("pointerdown", (e) => set(true, e));
  btn.addEventListener("pointerup", (e) => set(false, e));
  btn.addEventListener("pointerleave", (e) => set(false, e));
  btn.addEventListener("pointercancel", (e) => set(false, e));
});

// Global Keyboard Handler (only routes driving/cheats when game overlay is open!)
window.addEventListener("keydown", (e) => {
  if (!state.gameOpen) return;
  const k = e.key.toLowerCase();
  if (k === "escape") {
    e.preventDefault();
    if (state.menuOpen) closeVcMenu();
    else if (state.gameStarted) openVcMenu(game.activeBeacon ? game.activeBeacon.id : state.activeTab);
    else exitViceCityGame();
    return;
  }
  if (!state.gameStarted) {
    if (k === "enter") startDriving();
    return;
  }
  if (state.menuOpen) return;

  if ((k === "e" || k === "enter") && game.activeBeacon) {
    e.preventDefault();
    openVcMenu(game.activeBeacon.id);
    return;
  }
  if (k === "f") { el("btnHudVehicle").click(); return; }
  if (k === "c") { el("btnHudCam").click(); return; }
  if (k === "g") { el("btnHudShades").click(); return; }
  if (k === "r") { el("btnHudRadio").click(); return; }
  if (k === "v") { el("btnHudTime").click(); return; }
  if (k === "m") { el("btnHudMute").click(); return; }

  if (/^[a-z]$/.test(k)) {
    state.cheatBuffer = (state.cheatBuffer + k.toUpperCase()).slice(-10);
    for (const [code, msg] of Object.entries(CHEAT_CODES)) {
      if (state.cheatBuffer.endsWith(code)) {
        state.cheatBuffer = "";
        game.applyCheat(code);
        showToast(`CHEAT ACTIVATED · ${code}: ${msg}`, 3200);
        break;
      }
    }
  }
});

// Init
renderMainPortfolio();
