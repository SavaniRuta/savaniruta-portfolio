(function () {
  const d = window.PORTFOLIO;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const initials = d.name.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();

  document.title = `${d.name} — Portfolio`;
  $("logo").textContent = initials;
  $("name").textContent = d.name;
  $("title").textContent = d.title;
  $("tagline").textContent = d.tagline;
  $("location").textContent = d.location;
  $("footer-name").textContent = d.name;
  $("year").textContent = new Date().getFullYear();

  $("avatar").innerHTML = d.photo
    ? `<img src="${esc(d.photo)}" alt="${esc(d.name)}">`
    : `<span>${esc(initials)}</span>`;

  const resume = $("resume-btn");
  if (d.resumePdf) resume.href = d.resumePdf; else resume.remove();

  $("about-body").innerHTML = d.about.map((p) => `<p>${esc(p)}</p>`).join("");

  $("skills-body").innerHTML = d.skills.map((g) => `
    <div class="skill-group">
      <h3>${esc(g.group)}</h3>
      <ul class="chips">${g.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>
    </div>`).join("");

  $("experience-body").innerHTML = d.experience.map((e) => `
    <article class="item">
      <div class="item-head">
        <h3>${esc(e.role)} <span class="muted">· ${esc(e.company)}</span></h3>
        <span class="period">${esc(e.period)}</span>
      </div>
      <ul>${e.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
    </article>`).join("");

  $("projects-body").innerHTML = d.projects.map((p) => `
    <article class="card">
      <h3>${esc(p.name)}</h3>
      <p>${esc(p.description)}</p>
      <ul class="chips small">${p.tags.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
      <div class="links">
        ${p.live ? `<a href="${esc(p.live)}" target="_blank" rel="noopener">Live ↗</a>` : ""}
        ${p.code ? `<a href="${esc(p.code)}" target="_blank" rel="noopener">Code ↗</a>` : ""}
      </div>
    </article>`).join("");

  $("education-body").innerHTML = d.education.map((e) => `
    <article class="item">
      <div class="item-head">
        <h3>${esc(e.degree)} <span class="muted">· ${esc(e.school)}</span></h3>
        <span class="period">${esc(e.period)}</span>
      </div>
      ${e.note ? `<p>${esc(e.note)}</p>` : ""}
    </article>`).join("");

  const email = $("email-btn");
  email.href = `mailto:${d.email}`;
  email.textContent = d.email;

  $("socials").innerHTML = d.socials.map((s) =>
    `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}</a>`).join("");
})();
