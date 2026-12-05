// Every claim here comes from PEOPLE/Simphiwe_Kubeka_CV.html or was confirmed by Sims.
// Update the CV first, then this file.

export const CV_URL = "/Simphiwe_Kubeka_CV.pdf";
export const CV_META = "PDF, 240 KB"; // update if the CV file changes

export const PERSON = {
  name: "Sims Kubeka",
  fullName: 'Simphiwe "Sims" Kubeka',
  title: "Senior AI Engineer | Forward Deployed Engineer",
  location: "Johannesburg, South Africa",
  availability: "One month notice · open to remote",
  positioning:
    "I treat AI as production engineering: evals to measure quality, observability to see what happened, and retries with idempotency so failures stay safe.",
  summary:
    "8+ years building software end to end in TypeScript and Node.js, working close to stakeholders from discovery to release and deploying to AWS and Azure.",
};

// Confirmed by Sims in chat (Dec 2026). Keep family details to "dad of two".
export const ABOUT = {
  lede: "Engineer by trade. Dad, chef and brewer the rest of the time.",
  body: [
    "I'm a dad of two.",
    "I hold a diploma in culinary arts and was a contestant on MasterChef South Africa, Season 4. Being in the kitchen is still where a lot of my free time goes.",
    "I also brew my own beer, mead and wine.",
  ],
  facts: [
    { title: "Dad of two", tone: "oxblood" },
    { title: "MasterChef South Africa", detail: "Contestant, Season 4", tone: "amber" },
    { title: "Diploma in Culinary Arts", tone: "cobalt" },
    { title: "Home brewer", detail: "Beer, mead and wine", tone: "bottle" },
  ],
};

export const CONTACT = {
  email: "sims.kubeka96@gmail.com",
  phone: "+27 79 933 2336",
  phoneHref: "tel:+27799332336",
  linkedin: "https://www.linkedin.com/in/simphiwe-kubeka-9238b0178/",
  github: "https://github.com/SimzKubeka",
  instagram: "https://www.instagram.com/its.the.sims/",
};

// status tone: "verified" (cobalt), "now" (amber), "plain", "next" (ghosted)
export const PROOF = [
  {
    item: "Claims agent with code-enforced sign-off",
    note: "UnderCover",
    status: "Course project",
    tone: "plain",
    href: "#undercover",
  },
  {
    item: "AI evals, observability, retries and idempotency",
    note: "MultiChoice",
    status: "2025–now",
    tone: "now",
    href: "#multichoice",
  },
  {
    item: "Claude Certified Developer: Foundations",
    note: "CCDV-F",
    status: "Passed",
    tone: "verified",
    href: "#certifications",
  },
  {
    item: "AWS Certified Cloud Practitioner",
    note: "AWS",
    status: "2025–2028",
    tone: "verified",
    href: "#certifications",
  },
  {
    item: "CCA-F",
    status: "Next",
    tone: "next",
    href: "#certifications",
  },
];

export const UNDERCOVER = {
  id: "undercover",
  name: "UnderCover claims agent",
  label: "Course project · fictional insurer · in progress",
  summary:
    "An agent that works an insurer's claims queue, where the money rules live in code rather than in the prompt.",
  points: [
    "A queue agent hands each waiting claim to a fresh claim agent, built with LangChain.",
    "The claim agent looks up policy wording and manual sections through tools before it decides.",
    "The backend holds any payout over the approval limit for a handler's sign-off, and refuses to pay a claim twice.",
    "A claim that fails twice is left for a handler instead of being retried forever.",
    "A React dashboard shows each run's to-do list, what the agent read and every step it took.",
  ],
  stack: ["Python", "LangChain", "FastAPI", "SQLite", "React", "TypeScript"],
};

export const PROJECTS = [
  {
    id: "job-snipper",
    name: "Job Snipper",
    label: "Personal project",
    summary: "A job-application workflow app that turns a CV and a job ad into application material.",
    points: [
      "Reads an uploaded CV PDF into a structured profile.",
      "Finds roles through the Adzuna jobs API and has an LLM score each one against the profile.",
      "Generates tailored application material as PDFs.",
      "Researches a company by browsing its site with Stagehand, then writes an interview-prep brief validated against a Zod schema.",
    ],
    stack: ["Next.js", "TypeScript", "OpenAI SDK via OpenRouter", "Stagehand", "Zod", "PostHog"],
    links: [{ label: "Code on GitHub", href: "https://github.com/SimzKubeka/job_snipper" }],
  },
  {
    id: "randsight",
    name: "RandSight",
    label: "Personal project · no AI, here for the engineering",
    summary:
      "A monthly money review for a fictional bank customer: what changed between months, down to the payments behind it.",
    points: [
      "Lighthouse accessibility 100 on the landing page and the dashboard.",
      "Six-month totals in 1.1 ms over 50,000 payments.",
      "116 requests per second at a 188 ms p95 under 20 concurrent sessions, with no errors.",
      "CI runs typecheck, lint, unit and browser tests on every pull request.",
    ],
    stack: ["Next.js", "React", "TypeScript", "SQLite", "Playwright", "Docker"],
    links: [
      { label: "Code on GitHub", href: "https://github.com/SimzKubeka/randsight" },
      { label: "Live preview", href: "https://randsight.vercel.app" },
    ],
  },
];

export const EARLIER_WORK = [
  {
    name: "Sim2Serve",
    note: "Responsive bookstore with listings, cart and genre filters",
    href: "https://sim2serve.vercel.app",
    code: "https://github.com/SimzKubeka/sim2serve",
  },
  {
    name: "Interview Assessment",
    note: "Dashboard with validated forms and charts",
    href: "https://bluegrass-assessment.vercel.app",
    code: "https://github.com/SimzKubeka/interview_ass",
  },
];

export const EXPERIENCE = [
  {
    id: "multichoice",
    role: "Senior AI Full-Stack Engineer",
    company: "MultiChoice",
    dates: "Feb 2025 – Present",
    current: true,
    summary:
      "Lead design and delivery of customer-facing enterprise applications with Next.js, React, TypeScript, APIs and Azure-aligned tooling, with AI built into how the team engineers.",
    points: [
      "Drove AI-assisted development in the team, keeping human review and engineering standards in the loop.",
      "Worked on AI evals to measure output quality and catch regressions.",
      "Applied observability to AI workflows to trace behaviour and diagnose failures.",
      "Built for reliability with retries and idempotency, so repeated or failed calls stay safe.",
      "Lead frontend architecture, design secure API integrations, run code reviews and mentor developers.",
    ],
  },
  {
    id: "rentoza",
    role: "Senior Front-End Engineer",
    company: "Rentoza",
    dates: "Oct 2023 – Feb 2025",
    summary:
      "Led frontend delivery for e-commerce experiences, combining hands-on engineering with product collaboration, platform integration and automation.",
    points: [
      "Architected and helped launch a new storefront end to end under tight delivery timelines.",
      "Built customer-facing experiences with React, TypeScript, Next.js and Shopify Liquid.",
      "Automated product-data pipelines and supported AWS and BigQuery integrations.",
      "Introduced Storybook for component governance; set up cross-platform testing and mentored junior developers.",
    ],
  },
  {
    id: "fuelltech",
    role: "Full-Stack Developer",
    company: "FuellTech Systems",
    dates: "Mar 2019 – Oct 2023",
    summary:
      "Delivered full-stack solutions for client and enterprise use cases across legacy constraints, backend services, portals and integrations.",
    points: [
      "Built and modernised enterprise web applications with Java, Spring Boot, JSP, JavaScript and APIs.",
      "Delivered portals and workflow systems from client requirements and existing business processes.",
      "Built demos and proofs of concept ahead of full implementation; refactored legacy code while preserving critical behaviour.",
    ],
  },
  {
    id: "zevoli",
    role: "Technical Consultant",
    company: "Zevoli Consulting",
    dates: "Nov 2018 – Apr 2019",
    summary: "Fixed-term contract on the OneLinkage project.",
    points: [
      "Contributed to scalable .NET MVC solution development.",
      "Explained complex system concepts clearly to non-technical stakeholders.",
    ],
  },
];

export const SKILLS = [
  {
    group: "AI engineering",
    items: ["LLM apps", "AI evals", "Observability", "Retries / idempotency", "Claude Code", "MCP", "Structured outputs", "Prompt and context engineering", "Human-in-the-loop", "OpenAI SDK"],
  },
  {
    group: "Agents and tooling",
    note: "Personal and course projects",
    items: ["Claude Agent SDK", "LangChain", "LangGraph", "LangSmith", "Langfuse"],
  },
  { group: "Frontend", items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "Storybook"] },
  { group: "Backend", items: ["Node.js", "Express", "REST APIs", "Java", "Spring Boot"] },
  { group: "Cloud and delivery", items: ["Azure", "AWS", "Google Cloud", "Vercel", "CI/CD", "Git / GitHub"] },
  { group: "Data and more", items: ["MongoDB", "SQL Server", "MySQL", "BigQuery", "React Native"] },
];

export const CERTIFICATIONS = [
  {
    name: "Claude Certified Developer: Foundations",
    code: "CCDV-F",
    status: "Passed",
    tone: "verified",
  },
  {
    name: "AWS Certified Cloud Practitioner",
    code: "AWS CCP",
    issuer: "Amazon Web Services",
    status: "Issued 20 Jun 2025 · expires 20 Jun 2028",
    tone: "verified",
  },
  {
    name: "CCA-F",
    code: "CCA-F",
    status: "Next",
    tone: "next",
  },
];

export const EDUCATION = [
  { name: "Software Engineering Certificate", place: "HyperionDev", dates: "2019" },
  { name: "BSc Mathematical Statistics (first two years completed)", place: "University of Pretoria", dates: "2015 – 2018" },
  { name: "National Senior Certificate", place: "Randpark High School", dates: "2014" },
];
