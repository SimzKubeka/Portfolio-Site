import project1 from "../assets/projects/project-1.jpg";
import project2 from "../assets/projects/project-2.jpg";
import project3 from "../assets/projects/project-3.jpg";
import project4 from "../assets/projects/project-4.jpg";

export const HERO_CONTENT = `Based in Johannesburg, South Africa, I build modern web products with React, Next.js, TypeScript, and practical full-stack thinking. My work sits between frontend architecture, product-minded engineering, maintainable systems, and user-focused delivery. I enjoy turning rough ideas into working software, improving engineering standards, and using AI-assisted workflows to move faster without losing ownership of the craft.`;

export const ABOUT_TEXT = [
  `I am a Senior Web Engineer with over six years of experience across enterprise web platforms, e-commerce systems, dashboards, and full-stack delivery. I care about clear architecture, reusable components, strong delivery habits, and interfaces that feel good to use.`,
  `My strongest work happens where engineering meets product thinking. I enjoy taking a rough problem, breaking it into a practical system, and turning it into software that people can actually use. That means thinking about user experience, maintainability, performance, team standards, and the boring details that keep a product healthy after launch.`,
  `I have worked across React, Next.js, TypeScript, Node.js, Java, Spring Boot, Shopify Liquid, cloud tooling, API integrations, and component systems. Recently, I have also been building more intentionally with AI-assisted development workflows, using AI as a thinking partner for planning, prototyping, documentation, and faster product iteration.`,
  `Outside the code, I bring the same builder mindset into family systems, cooking, leadership, and long-term product ideas. I am drawn to useful systems: tools that reduce friction, create clarity, and help people move from intention to action.`
];

export const AI_FOCUS = [
  {
    title: "AI-Assisted Development",
    description:
      "Using AI tools to accelerate planning, implementation, debugging, documentation, and code review while keeping technical judgment and ownership in the loop.",
  },
  {
    title: "Workflow Automation",
    description:
      "Building small systems that reduce repetitive work, organise information, and turn scattered inputs into clear next actions.",
  },
  {
    title: "Product Prototyping",
    description:
      "Moving from rough ideas to testable interfaces quickly with Next.js, TypeScript, structured prompts, and practical product thinking.",
  },
  {
    title: "AI-Enabled Projects",
    description:
      "Exploring tools like Job Snipper, second-brain workflows, document generation, and personal operating systems powered by AI-assisted patterns.",
  },
];

export const CERTIFICATIONS = [
  {
    title: "AWS Certified Cloud Practitioner",
    status: "Badge",
    detail: "Foundational cloud fluency across AWS services, architecture concepts, security, pricing, and support.",
  },
  {
    title: "CCA-F",
    status: "Coming Soon",
    detail: "Cloud certification in progress.",
  },
];

export const categories = [
  {
    title: "Front-End",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS"]
  },
  {
    title: "Back-End",
    skills: ["Node.js", "Express", "Java", "Spring Boot"]
  },
  {
    title: "Databases",
    skills: ["MongoDB", "MySQL", "MSSQL", "BigQuery"]
  },
  {
    title: "Other",
    skills: ["Azure", "AWS", "Storybook", "AI Workflows"]
  }
];

export const EXPERIENCES = [
  {
    year: "February 2025 - Present",
    role: "Senior Web Engineer",
    company: "MultiChoice",
    description: `Driving enterprise-grade web application development across a large digital ecosystem using Next.js, React, TypeScript, Azure, and modern frontend tooling. Leading frontend architecture decisions, establishing engineering standards, improving scalability and maintainability, and partnering with backend, DevOps, product, and design teams to deliver secure, reliable customer-facing platforms.`,
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Azure",
      "Frontend Architecture"
    ],
  },
  {
    year: "July 2026 - Incoming",
    role: "Senior Engineer",
    company: "Sun International",
    description: `Starting Monday, 13 July 2026 as a Senior Engineer, bringing enterprise frontend, full-stack delivery, technical leadership, and modern web engineering experience into Sun International's digital environment.`,
    technologies: [
      "Senior Engineering",
      "React",
      "TypeScript",
      "Cloud",
      "Product Delivery"
    ],
  },
  {
    year: "October 2023 - February 2025",
    role: "Senior Frontend Engineer",
    company: "Rentoza",
    description: `Led frontend development for advanced e-commerce platforms using React, TypeScript, Next.js, and Shopify Liquid. Improved delivery processes, mentored junior developers, introduced Storybook for component governance, supported AWS and BigQuery integrations, and helped launch a new storefront under tight timelines.`,
    technologies: [
      "React",
      "TypeScript",
      "Next.js",
      "Shopify",
      "AWS",
      "BigQuery"
    ],
  },
  {
    year: "March 2019 - October 2023",
    role: "Full-stack Developer",
    company: "FuellTech Systems",
    description: `Developed and modernised web applications for diverse clients using Java, Spring Boot, JSP, APIs, and reusable component libraries. Built portals, interfaces, demo solutions, and large-scale web systems while supporting legacy transformation, API integrations, cloud initiatives, automation work, and quality assurance.`,
    technologies: [
      "JavaScript",
      "Java",
      "Spring Boot",
      "Node.js",
      "APIs",
      "Cloud"
    ],
  },
  {
    year: "November 2018 - April 2019",
    role: "Technical Consultant",
    company: "Zevoli Consulting",
    description: `Provided technical input on the OneLinkage project, supported .NET MVC solution delivery, managed tasks through Jira, and helped translate complex system concepts for non-technical stakeholders.`,
    technologies: [
      "Technical Consulting",
      "Jira",
      ".NET MVC",
      "Stakeholder Communication"
    ],
  }
];


export const PROJECTS = [
 {
  title: "Job Snipper",
  image: project1,
  description:
   "AI-assisted job application workflow tool built with Next.js and TypeScript, including OpenAI integration and PDF generation.",
  technologies: [
   "Next.js",
   "TypeScript",
   "OpenAI",
   "PDF",
   "Tailwind",
  ],
  github: "https://github.com/SimzKubeka/job_snipper",
 },
 {
  title: "Sim2Serve",
  image: project2,
  description:
   "Mobile-responsive digital bookstore with product listings, detail views, shopping-cart behaviour, and genre filtering.",
  technologies: [
   "Next.js",
   "React",
   "TypeScript",
   "Tailwind",
  ],
  github: "https://github.com/SimzKubeka/sim2serve",
  live: "https://sim2serve.vercel.app",
 },
 {
  title: "Interview Assessment Dashboard",
  image: project3,
  description:
   "Assessment dashboard application using modern forms, validation, charting, and clean product UI patterns.",
  technologies: [
   "Next.js",
   "TypeScript",
   "Chart.js",
   "Zod",
  ],
  github: "https://github.com/SimzKubeka/interview_ass",
  live: "https://bluegrass-assessment.vercel.app",
 },
 {
  title: "Portfolio Site",
  image: project4,
  description:
   "Personal portfolio site showcasing projects, experience, motion UI, and responsive frontend implementation.",
  technologies: [
   "React",
   "Vite",
   "Tailwind",
   "Framer Motion",
  ],
  github: "https://github.com/SimzKubeka/Portfolio-Site",
  live: "https://sims-kubeka-site.vercel.app",
 },
];

export const CONTACT = {
 location: "Johannesburg, South Africa",
 phoneNo: "(+27)79 933 2336 ",
 email: "sims.kubeka96@gmail.com",
};
