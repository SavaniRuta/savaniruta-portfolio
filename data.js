// ─────────────────────────────────────────────────────────────
// All portfolio content lives here. Replace the placeholder
// values with your real resume data — the page re-renders from it.
// ─────────────────────────────────────────────────────────────
window.PORTFOLIO = {
  name: "Ruta Savani",
  title: "Your Job Title",
  tagline: "One or two sentences about what you do and what you're looking for next.",
  location: "City, Country",
  email: "you@example.com",
  resumePdf: "resume.pdf", // put your PDF next to index.html with this name
  photo: "", // e.g. "photo.jpg" — leave empty to show initials
  socials: [
    { label: "GitHub", url: "https://github.com/SavaniRuta" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/your-profile" }
  ],

  about: [
    "Placeholder paragraph about your background, strengths and the kind of work you enjoy.",
    "A second short paragraph — interests, values, or what makes you different."
  ],

  skills: [
    { group: "Core", items: ["Skill one", "Skill two", "Skill three", "Skill four"] },
    { group: "Tools", items: ["Tool one", "Tool two", "Tool three"] },
    { group: "Soft skills", items: ["Communication", "Teamwork", "Problem solving"] }
  ],

  experience: [
    {
      role: "Job Title",
      company: "Company Name",
      period: "2024 — Present",
      points: [
        "Key achievement with a measurable result.",
        "Another responsibility or win."
      ]
    },
    {
      role: "Previous Job Title",
      company: "Previous Company",
      period: "2022 — 2024",
      points: ["What you did and the impact it had."]
    }
  ],

  projects: [
    {
      name: "Project One",
      description: "Short description of the project and your role in it.",
      tags: ["Tag", "Tag"],
      live: "",
      code: ""
    },
    {
      name: "Project Two",
      description: "Short description of the project and your role in it.",
      tags: ["Tag", "Tag"],
      live: "",
      code: ""
    },
    {
      name: "Project Three",
      description: "Short description of the project and your role in it.",
      tags: ["Tag"],
      live: "",
      code: ""
    }
  ],

  education: [
    { degree: "Degree Name", school: "University / College", period: "2018 — 2022", note: "" }
  ]
};
