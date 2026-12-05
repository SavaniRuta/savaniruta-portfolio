(function () {
  const d = window.PORTFOLIO;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const host = (url) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
  const initials = d.name.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();
  const chips = (items, cls = "") => `<ul class="chips ${cls}">${items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const icons = {
    wordpress: '<circle cx="12" cy="12" r="9"/><path d="M4.5 8.5 9 20M9.5 7.5l4.5 12 3-9M7.5 7.5h4M14.5 7.5h4"/>',
    shopify: '<path d="M5 8h14l-1.2 11.2a1 1 0 0 1-1 .8H7.2a1 1 0 0 1-1-.8Z"/><path d="M9 10V7a3 3 0 0 1 6 0v3"/>',
    builders: '<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><path d="M17 14v6M14 17h6"/>',
    crm: '<circle cx="9" cy="8" r="3.5"/><path d="M3 20a6 6 0 0 1 12 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3 6"/>'
  };
  const svg = (paths) => `<svg viewBox="0 0 24 24" aria-hidden="true">${paths}</svg>`;

  // ── Content ────────────────────────────────────────────────
  $("logo").textContent = initials;
  $("name").textContent = d.name;
  $("title").textContent = d.title;
  $("tagline").textContent = d.tagline;
  $("current-company").textContent = d.currentCompany;
  $("footer-name").textContent = d.name;
  $("stack").innerHTML = d.stack.map((s) => `<li>${esc(s)}</li>`).join("");

  const resume = $("resume-btn");
  if (d.resumePdf) resume.href = d.resumePdf; else resume.remove();

  $("about-body").innerHTML = d.about.map((p) => `<p>${esc(p)}</p>`).join("");

  $("skills-body").innerHTML = d.skills.map((g) => `
    <article class="skill-group reveal">
      <h3>${esc(g.group)}</h3>
      ${g.note ? `<p class="skill-note">${esc(g.note)}</p>` : ""}
      ${chips(g.items)}
    </article>`).join("");

  $("experience-body").innerHTML = d.experience.map((e) => `
    <article class="job reveal">
      <div class="job-aside">
        <span class="period">${esc(e.period)}</span>
      </div>
      <div class="job-body">
        <div class="job-head">
          <h3>${esc(e.role)}</h3>
          ${e.url
            ? `<a class="company" href="${esc(e.url)}" target="_blank" rel="noopener">${esc(e.company)} <span aria-hidden="true">↗</span></a>`
            : `<span class="company">${esc(e.company)}</span>`}
        </div>
        <ul class="points">${e.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
        ${e.tags ? chips(e.tags, "small") : ""}
      </div>
    </article>`).join("");

  $("projects-body").innerHTML = d.projects.map((p, i) => `
    <article class="project reveal">
      <a class="project-link" href="${esc(p.live)}" target="_blank" rel="noopener" aria-label="${esc(p.name)} — visit ${esc(host(p.live))} (opens in a new tab)">
        <div class="frame">
          <div class="frame-bar" aria-hidden="true"><i></i><i></i><i></i><span>${esc(host(p.live))}</span></div>
          <div class="frame-view">
            ${p.image
              ? `<img src="${esc(p.image)}" alt="" loading="lazy" decoding="async">`
              : `<div class="frame-cover" aria-hidden="true"><span class="cover-num">0${i + 1}</span><span class="cover-name">${esc(p.name)}</span></div>`}
          </div>
        </div>
        <div class="project-body">
          <div class="project-meta">
            <span class="project-kind">${esc(p.kind)}</span>
            <span class="live"><span class="dot" aria-hidden="true"></span>Live</span>
          </div>
          <h3>${esc(p.name)} <span class="arrow" aria-hidden="true">↗</span></h3>
          <p>${esc(p.description)}</p>
          ${chips(p.tags, "small")}
        </div>
      </a>
    </article>`).join("");

  $("more-body").innerHTML = d.moreExperience.map((m) => `
    <article class="more-item reveal">
      <span class="more-icon">${svg(icons[m.icon] || "")}</span>
      <h4>${esc(m.title)}</h4>
      <p>${esc(m.text)}</p>
    </article>`).join("");

  $("education-body").innerHTML = d.education.map((e) => `
    <article class="edu reveal">
      <h3>${esc(e.degree)}</h3>
      <p>${esc(e.school)}</p>
    </article>`).join("");

  const mailto = `mailto:${d.email}`;
  $("hero-email").href = mailto;
  $("email-link").href = mailto;
  $("email-text").textContent = d.email;

  const socials = $("socials");
  if (d.socials && d.socials.length) {
    socials.innerHTML = d.socials.map((s) => `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}</a>`).join("");
  } else socials.remove();

  // ── Copy email ─────────────────────────────────────────────
  const copyBtn = $("copy-btn");
  if (navigator.clipboard) {
    copyBtn.addEventListener("click", () => {
      navigator.clipboard.writeText(d.email).then(() => {
        copyBtn.textContent = "Copied!";
        copyBtn.classList.add("is-done");
        setTimeout(() => { copyBtn.textContent = "Copy email"; copyBtn.classList.remove("is-done"); }, 1800);
      }, () => {});
    });
  } else copyBtn.remove();

  // ── Theme toggle ───────────────────────────────────────────
  const root = document.documentElement;
  $("theme-toggle").addEventListener("click", () => {
    const current = root.dataset.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    const next = current === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) {}
  });

  // ── Mobile menu ────────────────────────────────────────────
  const nav = $("nav");
  const menuBtn = $("menu-btn");
  const setMenu = (open) => {
    nav.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };
  menuBtn.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
  $("nav-links").addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

  // ── Scroll: header state, progress bar, active section ────
  const bar = $("progress-bar");
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    nav.classList.toggle("scrolled", scrollY > 8);
  };
  let ticking = false;
  addEventListener("scroll", () => {
    if (!ticking) { requestAnimationFrame(() => { onScroll(); ticking = false; }); ticking = true; }
  }, { passive: true });
  onScroll();

  const links = [...document.querySelectorAll(".nav-links a")];
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      links.forEach((a) => {
        const on = a.getAttribute("href") === `#${en.target.id}`;
        a.classList.toggle("active", on);
        if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
      });
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  links.forEach((a) => { const s = document.querySelector(a.getAttribute("href")); if (s) spy.observe(s); });
  ["top", "education"].forEach((id) => spy.observe($(id))); // sections without a nav link clear the highlight

  // ── Reveal on scroll (staggered within each group) ────────
  const reveals = document.querySelectorAll(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    reveals.forEach((el) => el.classList.add("in"));
  } else {
    document.querySelectorAll(".skills, .projects, .more-grid, .hero-copy").forEach((group) => {
      [...group.querySelectorAll(":scope > .reveal")].forEach((el, i) => el.style.setProperty("--delay", `${i * 70}ms`));
    });
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    reveals.forEach((el) => io.observe(el));
  }

  // ── Pointer spotlight on cards (fine pointers only) ───────
  if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
    document.querySelectorAll(".project-link, .skill-group, .more-item").forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - r.left}px`);
        el.style.setProperty("--my", `${e.clientY - r.top}px`);
      });
    });
  }
})();
