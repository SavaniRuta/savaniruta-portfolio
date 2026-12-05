// ─────────────────────────────────────────────────────────────
// All portfolio content lives here — the page renders from it.
// Images: set a project's `image` to a file placed next to
// index.html, e.g. "images/bingo.jpg".
// ─────────────────────────────────────────────────────────────
window.PORTFOLIO = {
  name: "Ruta Savani",
  title: "Senior Software Developer",
  tagline:
    "I build and maintain websites and web applications with WordPress, Shopify, Astro and Next.js — from custom themes and plugins to modern, migration-ready front ends.",
  currentCompany: "Flex Solutions",
  email: "savaniruta123@gmail.com",
  website: "https://savaniruta-portfolio.vercel.app/",
  resumePdf: "Ruta-Savani-Resume.pdf", // PDF next to index.html; leave empty to hide the download button
  socials: [],

  stack: ["WordPress", "Shopify", "Payload CMS", "Astro", "Next.js", "React", "PHP", "JavaScript"],

  about: [
    "I'm a senior software developer with hands-on experience across WordPress, Shopify, PHP, JavaScript, React, Next.js and Astro. My work spans website development, custom plugins and themes, APIs, migrations, admin panels, UI implementation and security-focused applications.",
    "I came to development from a business background, and grew from entry-level work into WordPress, Shopify, APIs, modern front-end frameworks and website migrations. Today I'm focused on modern web development with React, Next.js and Astro, design workflows, and AI-assisted development with Claude, Cursor and Codex."
  ],

  skills: [
    { group: "Frontend", items: ["JavaScript", "React", "Next.js", "Astro", "HTML", "CSS"] },
    { group: "CMS & E-commerce", items: ["WordPress", "Payload CMS", "Shopify", "Shopify Liquid"] },
    {
      group: "WordPress",
      items: ["PHP", "ACF", "Gutenberg", "Custom Plugins", "Custom Themes", "Elementor", "WPBakery", "Divi", "Beaver Builder", "Breakdance"]
    },
    { group: "APIs & Backend", items: ["REST API", "GraphQL", "Authentication", "Data Migration", "Admin Panels"] },
    { group: "Modern Web", items: ["WordPress → Astro Migration", "Responsive Web Development"] },
    { group: "Design", items: ["UI/UX", "Web Design", "Design Systems", "Paper Design"] },
    {
      group: "AI-assisted Development",
      note:
        "I use Claude, Cursor and Codex across multiple projects and tasks at the same time — running them in parallel and managing each one through coding, debugging, research and delivery.",
      items: ["Claude", "Cursor", "Codex", "Parallel Workflows", "Multi-project Management"]
    },
    { group: "Security", items: ["Web Security", "Cybersecurity Integrations", "Secure Authentication"] }
  ],

  experience: [
    {
      role: "Senior Software Developer",
      company: "Flex Solutions",
      url: "https://flexsolutions.co.in/",
      period: "2022 — Present",
      points: [
        "Develop and maintain websites and web applications using WordPress, Shopify, PHP, JavaScript, Astro and Next.js.",
        "Build custom WordPress plugins, themes, ACF structures, Gutenberg blocks and admin functionality.",
        "Develop and customize Shopify themes, Liquid templates and custom sections.",
        "Work with REST API and GraphQL integrations, authentication flows and data migrations.",
        "Develop Astro websites and migrate existing WordPress websites to modern Astro-based architectures.",
        "Implement responsive web interfaces and reusable UI components from design requirements.",
        "Work on security-focused applications and cybersecurity integrations.",
        "Use Claude, Cursor, Codex and other AI tools for coding, debugging, research and development workflows."
      ],
      tags: ["WordPress", "Shopify", "Payload CMS", "PHP", "JavaScript", "Astro", "Next.js", "React"]
    }
  ],

  projects: [
    {
      name: "Bingo Card Creator",
      kind: "Web app",
      description:
        "An online bingo card generator for designing, printing and playing custom bingo games. Users start from a blank card or one of 1,600+ templates, customise grids, fonts, colours and images, then print at home or host games online through a shareable link.",
      tags: ["Next.js", "React", "WordPress"],
      live: "https://www.bingocardcreator.com/",
      image: ""
    },
    {
      name: "Swift Resume",
      kind: "AI product",
      description:
        "An AI-enhanced resume builder that takes people from a blank page to a finished resume in minutes — ATS-friendly templates, deep design customisation, LinkedIn import, AI suggestions and PDF export, with a live preview as you type.",
      tags: ["Next.js", "Payload CMS"],
      live: "https://swiftresume.com/",
      image: ""
    },
    {
      name: "Flex Solutions",
      kind: "Company website",
      description:
        "The website of Flex Solutions, a product engineering studio for SaaS, Electron and AI-native software — presenting its services, engagement process and case studies in a fast, content-driven site.",
      tags: ["Astro"],
      live: "https://flexsolutions.co.in/",
      image: ""
    }
  ],

  moreExperience: [
    {
      icon: "wordpress",
      title: "WordPress websites",
      text: "Multiple WordPress websites — custom themes and plugins, ACF, Gutenberg blocks, admin panels, APIs and migrations."
    },
    {
      icon: "shopify",
      title: "Shopify & e-commerce",
      text: "Shopify stores and e-commerce implementations — custom themes, Liquid templates, custom sections and responsive layouts."
    },
    {
      icon: "builders",
      title: "Page & website builders",
      text: "Sites built and customised with Elementor, WPBakery, Divi, Beaver Builder and Breakdance."
    },
    {
      icon: "crm",
      title: "CRM systems",
      text: "Development and customisation of CRM systems to fit business workflows."
    }
  ],

  education: [{ degree: "Bachelor of Business Administration (BBA)", school: "S.V. Patel" }]
};
