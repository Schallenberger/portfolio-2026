import type { SiteContent } from "../lib/types";

export const en: SiteContent = {
  headline: "Software Engineer\n& Full‑Stack Developer",
  location: "Novo Hamburgo, RS\nBrazil",
  navHint: "Use your keyboard to navigate .",
  nav: {
    home: "Home\nBiography",
    exp: "Experience\nSkills",
    pages: "Page Up\nPage Down",
    contact: "Contact\nInvert",
  },
  sections: {
    biography: {
      title: "Biography",
      grid: [
        ["Aesthetics", "Focused", "Creative"],
        ["Developer", "Based in", "Novo Hamburgo"],
        ["Calm", "Over", "Chaos"],
        ["Experimental", "Over", "Predictable"],
        ["Learning", "Over", "Consuming"],
        ["", "", ""],
        ["Pairs", "With", "Design"],
        ["To", "Build", "Reliable"],
        ["Across", "Established", "Systems"],
      ],
    },
    experience: {
      title: "Experience",
      items: [
        {
          company: "Saipos",
          role: "Software Engineer",
          period: "11/2025 - Current",
          bullets: [
            "Worked on the Backoffice team responsible for financial transactions, including payment flows, reconciliation, and operational reliability.",
            "Developed and maintained integrations with external delivery platforms such as iFood, 99Food, and Anota AI, handling high-volume transactional data.",
            "Designed, consumed, and maintained REST APIs to synchronize orders, payments, and status updates between internal systems and third-party platforms.",
            "Improved robustness of financial workflows by handling edge cases, implementing validations, retries, and monitoring for external API failures.",
            "Leveraged Claude MCP Server to create local AI tools for debugging, refactoring, API analysis, and accelerating development workflows.",
          ],
        },
        {
          company: "Deskfy",
          role: "Software Engineer",
          period: "07/2022 - 11/2025",
          bullets: [
            "Collaborated with a team of 7 engineers to create and optimize core features, improving system performance and reducing load times by ~15%.",
            "Conducted over 448 pull request reviews, maintaining system integrity across AngularJS, ReactJS, NextJS, NodeJS, and NestJS.",
            "Enhanced deployment processes by integrating CI/CD pipelines, reducing deployment time by 30%.",
            "Partnered with the CTO to launch a high-impact exhibition site, driving a 25% increase in site traffic.",
            "Reduced bugs in production by ~37% through regular code reviews and testing cycles.",
          ],
        },
        {
          company: "GVdasa",
          role: "Software Engineer",
          period: "09/2021 - 07/2022",
          bullets: [
            "Designed and maintained an accounting module within the GVdasa Intelligent Educational ERP, improving user efficiency by 20%.",
            "Utilized .NET Framework, SQL Server, Docker, Git, React.js, AngularJS, ExtJS, and Microsoft Azure.",
            "Collaborated with analysts, QAs, engineers, and managers for seamless module integration.",
            "Reduced module-related bugs by 15%, enhancing reliability and user satisfaction.",
          ],
        },
        {
          company: "Trinto",
          role: "Front-End Engineer",
          period: "05/2021 - 08/2021",
          bullets: [
            "Developed and maintained websites for multiple Brazilian universities and the UOL technology group using Vue.js, SCSS, Node.js, Git.",
            "Improved front-end workflows and reducing development time by 20%.",
            "Increased website engagement by 15% and improved user satisfaction scores by 25%.",
          ],
        },
        {
          company: "Digital Business",
          role: "Front-End Engineer",
          period: "12/2019 - 05/2021",
          bullets: [
            "Created various landing pages, website skins, and animations using Docker, Git, React.js, AngularJS, HTML5, CSS, and JavaScript.",
            "Participated in marketing campaigns, delivering engaging and impactful online experiences.",
          ],
        },
      ],
    },
    skills: {
      title: "Skills",
      prefix: "[/> :]",
      items: [
        { label: "Frontend Development", indent: 0 },
        { label: "API Integration", indent: 1 },
        { label: "Backend Development", indent: 2 },
        { label: "Full-Stack Engineering", indent: 3 },
      ],
      techLine:
        "JavaScript | TypeScript | Node | React | Vue | AngularJs | NextJs | NestJs | jQuery | Git | PostgreSql | Docker | Sequelize | GraphQL",
      practiceLine: "CI/CD | Jest | Jasmine | OOP | Agile methodology",
      aiLine:
        "Claude MCP Server | AI-assisted development | Prompt engineering | AI-driven refactoring & debugging",
    },
    education: {
      title: "Education",
      items: [
        {
          title: "Bachelor of Computer Science",
          meta: "Unisinos University",
          detail: "Novo Hamburgo, RS, BR • 03/2022 - Current",
        },
        {
          title: "Technical course in Information Technology",
          meta: "",
          detail: "",
        },
      ],
    },
    contact: {
      title: "Contact",
      items: [
        { label: "Bruno Schallenberger", href: "" },
        {
          label: "schallenbergerbruno@gmail.com",
          href: "mailto:schallenbergerbruno@gmail.com",
        },
        { label: "@LinkedIn", href: "https://www.linkedin.com" },
        { label: "@GitHub", href: "https://github.com" },
      ],
      copy: "© 2025",
    },
  },
} as const;
