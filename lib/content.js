import { studies } from "./studies";

// Content for the site. Facts and wording come from the existing portfolio; the shape is new.
const baseProjects = [
  {
    "slug": "nerra",
    "title": "NERRA",
    "subtitle": "A writing companion for novelists",
    "label": "Story Continuity Engine",
    "description": "Helps novelists track characters, events, objects and who knows what across chapters, so they can spot continuity mistakes without AI writing their prose.",
    "story": [
      "Long manuscripts are hard to keep consistent: a character's eye color changes, an object shows up before it is found, someone acts on information they never learned. NERRA reads a manuscript chapter by chapter and builds a structured record of the story world, so authors can check it instead of relying on memory.",
      "A Python/FastAPI pipeline uses a language model to extract facts from each chapter, checks every extracted quote against the manuscript itself, and stores the verified records in PostgreSQL with a Neo4j graph of how characters, places and objects connect. Unchanged chapters are cached, so re-checking a draft stays cheap.",
      "Authors review every finding in a Next.js interface and can mark a contradiction as intentional, keeping the author as the final authority. NERRA never generates prose: it tracks the story so the writer can focus on writing it."
    ],
    "role": "Personal project · In development",
    "year": "2026",
    "tech": [
      "Python",
      "FastAPI",
      "Next.js",
      "PostgreSQL",
      "Neo4j"
    ],
    "repo": "https://github.com/MRiARC/NERRA",
    "live": "https://nerra.mriarc.me",
    "image": null,
    "kind": "AI",
    "featured": true
  },
  {
    "slug": "tch-tools",
    "title": "tch-tools",
    "subtitle": "Reusable tools for AI applications",
    "label": "Agent Tooling SDK",
    "description": "A TypeScript toolkit that gives AI applications reusable file, Git and shell actions, so developers don't rebuild tool execution for every framework. Published as an early alpha on npm.",
    "story": [
      "AI applications all need the same basic abilities: read files, run commands, use Git. Most frameworks make developers rebuild these from scratch. tch-tools packages them once, with a shared way to describe what a tool does and what it is allowed to do.",
      "Every tool call is checked before it runs: inputs are validated, workspace and permission rules are applied, and approval requests are tied to the exact action being taken. Tools run with output limits and return structured results with activity records, so what the AI did can be reviewed later.",
      "The toolkit ships adapters for MCP and popular agent frameworks, plus mock, record and replay helpers that test tool behavior without a live model."
    ],
    "role": "Personal project · Alpha",
    "year": "2026",
    "tech": [
      "TypeScript",
      "Node.js",
      "MCP",
      "LangGraph"
    ],
    "repo": "https://www.npmjs.com/package/@mriarc/tch-tools",
    "code": "https://github.com/MRIARC-08/tch-tools",
    "live": null,
    "image": null,
    "kind": "Tooling",
    "featured": false
  },
  {
    "slug": "biscuit",
    "title": "Biscuit",
    "subtitle": "Recovering why technical choices were made",
    "label": "Open-Source Decision History",
    "description": "A team-built Python tool that helps open-source maintainers recover why technical choices were made, from old discussions and pull requests.",
    "story": [
      "Important decisions in open-source projects get buried in old issues, mailing lists and pull requests. When a maintainer leaves, the reasoning behind a rejected idea is lost and the next contributor reopens the same debate. Biscuit recovers that reasoning and presents it with the original quotes.",
      "It extracts decision records from years of project archives, verifies every quote against the stored discussion, and links each decision to the code it governs, so the record can be found and checked later.",
      "When new changes are proposed, Biscuit checks them against approaches the project has already rejected. A warning needs a verified human ruling and matching code evidence, and the tool runs in audit-only mode by default: it reports, it does not block."
    ],
    "role": "Team project (2)",
    "year": "2026",
    "tech": [
      "Python",
      "PostgreSQL",
      "pgvector",
      "tree-sitter"
    ],
    "repo": "https://github.com/MRiARC/biscuit",
    "live": null,
    "image": null,
    "kind": "AI",
    "featured": false
  },
  {
    "slug": "vidyasetu",
    "title": "VidyaSetu",
    "subtitle": "Full-stack AI assessment & analytics",
    "label": "AI-powered NCERT Study Platform",
    "description": "An adaptive study platform generating quizzes from NCERT content, evaluating subjective answers via AI, and providing a robust student dashboard with analytics.",
    "story": [
      "VidyaSetu was built to democratize high-quality education by transforming standard NCERT textbooks into highly interactive, AI-driven study sessions.",
      "The platform relies on a Next.js (React Server Components) frontend powered by Supabase (PostgreSQL + pgvector) for database and authentication.",
      "The heavy lifting for subjective evaluation and document querying is offloaded to a standalone Python FastAPI AI backend that orchestrates Sentence Transformers and Langchain (with Groq models)."
    ],
    "role": "Full-Stack Developer",
    "year": "2026",
    "tech": [
      "Next.js",
      "Supabase",
      "FastAPI",
      "Langchain",
      "Groq"
    ],
    "repo": "https://github.com/MRIARC-08/VidyaSetu",
    "live": "https://vidya-setu-pi.vercel.app/",
    "image": "/projects/vidyasetu.png",
    "kind": "AI",
    "featured": true
  },
  {
    "slug": "lakshya-ias",
    "title": "Lakshya IAS",
    "subtitle": "AI-Powered Mentorship Booking System",
    "label": "EdTech Mentorship Platform",
    "description": "An AI-powered, multi-agent mentorship booking system for civil service aspirants handling complex session management and Google Workspace integrations.",
    "story": [
      "Lakshya Scheduling required a robust architecture to handle high concurrency and reasoning capabilities for session triage.",
      "The platform is divided into three distinct services working in perfect synchronization. The Frontend is a stunning, high-performance UI built with Next.js App Router, TailwindCSS, and GSAP.",
      "The cognitive core ('Arjun') utilizes a LangGraph multi-agent state machine hosted on FastAPI. Finally, the 'Corsair Bridge' serves as a secure Express.js microservice executing Google Workspace integrations (Calendar, Gmail) using a custom SDK."
    ],
    "role": "Full-Stack & AI Systems",
    "year": "2026",
    "tech": [
      "Next.js",
      "GSAP",
      "LangGraph",
      "FastAPI",
      "Express.js"
    ],
    "repo": "https://github.com/MRIARC-08/lakshya-scheduling",
    "live": "https://lakshya-scheduling.vercel.app",
    "image": "/projects/lakshya.png",
    "kind": "AI",
    "featured": true
  },
  {
    "slug": "where-is-my-bus",
    "title": "Where is My Bus",
    "subtitle": "Real-time Bus Tracking Navigator",
    "label": "Smart Public Transport",
    "description": "A smart transport navigator focused on the SMART principles (Security, Maintenance, Accountability, Reliability, Tracking) providing real-time geolocation mapping of city buses.",
    "story": [
      "Public transportation in rapidly growing cities suffers from unpredictability. 'Where is My Bus' was engineered to solve this through real-time mapping and route recommendations.",
      "The architecture consists of a Next.js full-stack application (React + Tailwind for the frontend, API Routes for the backend).",
      "Behind the scenes, a custom Route Recommendation and Simulation Engine interfaces with a Prisma ORM (SQLite/Postgres) and Mock JSON datasets to simulate and display live fleet telemetry."
    ],
    "role": "Lead Engineer",
    "year": "2026",
    "tech": [
      "Next.js",
      "Prisma",
      "Tailwind CSS",
      "React"
    ],
    "repo": "https://github.com/MRIARC-08/busss",
    "live": "https://busss-five.vercel.app",
    "image": "/projects/bus.png",
    "kind": "Web",
    "featured": false
  },
  {
    "slug": "devlens",
    "title": "DevLens",
    "subtitle": "AI-powered codebase explorer",
    "label": "AI Code Intelligence",
    "description": "A sophisticated, AI-first code intelligence platform designed to transform abstract file trees into an interactive dependency map using static analysis.",
    "story": [
      "DevLens aims to solve the onboarding crisis in large engineering teams. It parses codebases and creates dynamic node layouts powered by dagre and React Flow.",
      "The architecture uses a custom Babel pipeline to traverse source code and map dependencies. These relationships are stored via Prisma in a Neon Postgres database.",
      "When a user clicks on an edge, the context is sent to an LLM via the Groq SDK (Llama 3), instantly providing an architectural explanation of how the microservices or files interact."
    ],
    "role": "Frontend & AI Systems",
    "year": "2025",
    "tech": [
      "Next.js",
      "React Flow",
      "Groq SDK",
      "Babel",
      "Prisma"
    ],
    "repo": "https://github.com/MRIARC-08/DevLens",
    "live": "https://hong-meng.vercel.app",
    "image": "/projects/devlens.png",
    "kind": "AI",
    "featured": false
  },
  {
    "slug": "league-of-legends",
    "title": "League of Legends",
    "subtitle": "High-fidelity promotional landing page",
    "label": "Game Marketing Platform",
    "description": "A visually stunning, high-performance web experience designed to showcase game features, champion rosters, and patch updates.",
    "story": [
      "This project pushed the boundaries of standard DOM rendering by integrating heavy multimedia assets and complex CSS animations while maintaining a 60fps frame rate.",
      "Rather than relying on heavy JavaScript frameworks, the architecture intentionally leverages pure Vanilla HTML5, CSS3, and native JavaScript.",
      "This approach ensured maximum performance and SEO capabilities while executing highly complex, scroll-linked animations directly in the browser's native rendering engine."
    ],
    "role": "Frontend Developer",
    "year": "2025",
    "tech": [
      "HTML5",
      "CSS3",
      "JavaScript"
    ],
    "repo": "https://github.com/MRIARC-08/League-of-Legends-Cap",
    "live": "https://league-of-legends-cap.vercel.app",
    "image": "/projects/league.png",
    "kind": "Web",
    "featured": false
  }
];

// Merge in the case-study text, and pick a cover image for each project.
export const projects = baseProjects.map((p) => {
  const s = studies[p.slug] || {};
  const shots = s.shots?.length ? s.shots : p.image ? [{ src: p.image, alt: `${p.title} screenshot`, caption: "" }] : [];
  return { ...p, ...s, shots, image: shots[0]?.src ?? null };
});

export const impact = [
  {
    "value": "136",
    "label": "Pull Requests",
    "note": "Reviewed for VidyaSetu · GSSoC 2026"
  },
  {
    "value": "87",
    "label": "Merged Contributions",
    "note": "Across active open-source repositories"
  },
  {
    "value": "29",
    "label": "Contributors",
    "note": "Guided across frontend, backend & AI"
  },
  {
    "value": "7.68",
    "label": "CGPA",
    "note": "Newton School Of Technology · 2029"
  }
];

export const experience = [
  {
    "company": "Modelsuite AI",
    "role": "Software Engineering Intern",
    "period": "July 2026 – August 2026",
    "summary": "Built the Prompt Template Library and Guided Modes for FrameX Image Studio, so people could save and reuse prompts across image-generation sessions. Fixed security and data-integrity issues found during code audits. In the Talent Portal, cut unnecessary database queries in user tagging, added an admin-controlled video resolution system, and shipped cross-app keyboard shortcuts and comment tagging.",
    "stack": [
      "React",
      "Express.js",
      "MongoDB",
      "Performance Tuning",
      "Security"
    ]
  },
  {
    "company": "GirlScript Summer of Code 2026",
    "role": "Project Admin",
    "period": "May 2026 – August 2026",
    "summary": "Maintained VidyaSetu, an AI-powered education platform, during GSSoC 2026. Reviewed pull requests, created beginner-friendly issues and improved documentation while guiding 29 contributors to 87 merged contributions across frontend, backend and AI features.",
    "stack": [
      "Open Source",
      "CI/CD",
      "GitHub",
      "Code Review",
      "Team Leadership"
    ]
  }
];

export const education = [
  {
    "school": "Newton School Of Technology, Rishihood University",
    "degree": "Bachelor of Technology (Artificial Intelligence)",
    "period": "2025 - 2029",
    "grade": "7.68 / 10.0"
  },
  {
    "school": "Gyanti devi Inter College",
    "degree": "Intermediate (Class XII)",
    "period": "2024 - 2025",
    "grade": "67.0%"
  },
  {
    "school": "Sunbeam School, Ballia",
    "degree": "Matriculation (Class X)",
    "period": "2021 - 2022",
    "grade": "84.0%"
  }
];

export const skills = [
  {
    "group": "Frontend",
    "items": [
      "React",
      "Next.js",
      "Tailwind CSS",
      "Framer Motion",
      "TypeScript"
    ]
  },
  {
    "group": "Backend",
    "items": [
      "Node.js",
      "Python",
      "FastAPI",
      "Express.js",
      "MongoDB",
      "PostgreSQL",
      "Prisma ORM",
      "REST APIs",
      "GraphQL"
    ]
  },
  {
    "group": "AI and ML",
    "items": [
      "LangChain",
      "LangGraph",
      "OpenAI API",
      "HuggingFace",
      "Vector databases",
      "Prompt engineering"
    ]
  },
  {
    "group": "Tools",
    "items": [
      "Git",
      "GitHub",
      "Docker",
      "Vercel",
      "AWS",
      "Linux",
      "CI/CD"
    ]
  }
];

export const resume = {
  "experience": [
    {
      "role": "Software Engineering Intern",
      "company": "Modelsuite AI",
      "period": "July 2026 - August 2026",
      "tech": "React, Express.js, MongoDB, Performance Tuning",
      "bullets": [
        "Built the Prompt Template Library and Guided Modes for FrameX Image Studio (saved, reusable image prompts).",
        "Fixed security and data-integrity issues found in FrameX code audits.",
        "Added an admin-controlled video-resolution limit in the Talent Portal.",
        "Fixed N+1 query slowdowns in the Talent Portal backend (user mentions and tagging).",
        "Added keyboard-shortcut navigation and comment tagging across the app."
      ]
    }
  ],
  "projects": [
    {
      "name": "NERRA",
      "github": "https://github.com/MRiARC/NERRA",
      "demo": "#",
      "period": "In development",
      "description": "Continuity checker for novelists. Never writes prose.",
      "bullets": [
        "Tracks characters, events, objects and who knows what, chapter by chapter.",
        "Python/FastAPI backend: AI extracts facts per chapter, every quote is checked against the manuscript, results go to PostgreSQL (Neo4j graph, pgvector search).",
        "Authors have the final say: they accept, reject or mark each finding intentional, in a Next.js review interface.",
        "Reuses results for unchanged chapters, so re-importing a manuscript is fast.",
        "Building a benchmark of stories with planted contradictions to measure missed errors and false alarms. Scene and storyline redesign in progress."
      ],
      "techStack": "Python, FastAPI, PostgreSQL, Neo4j, pgvector, Next.js"
    },
    {
      "name": "tch-tools",
      "github": "https://github.com/MRIARC-08/tch-tools",
      "demo": "https://www.npmjs.com/package/@mriarc/tch-tools",
      "period": "Alpha release",
      "description": "TypeScript toolkit for safe tool use in AI apps.",
      "bullets": [
        "Lets AI apps run file, Git, shell, HTTP and database actions under rules, instead of rebuilding tool execution per framework.",
        "Deny-by-default permissions; approvals tied to the exact action; audit logs and output limits.",
        "MCP client and server, LangGraph and OpenAI Agents adapters, mock/record/replay testing without a live model.",
        "Published as @mriarc/tch-tools (MIT). CI on Linux, macOS and Windows, plus Docker tests."
      ],
      "techStack": "TypeScript, Node.js, MCP"
    },
    {
      "name": "Biscuit",
      "github": "https://github.com/MRiARC/biscuit",
      "demo": "#",
      "period": "Team project",
      "description": "Recovers why past technical decisions were made.",
      "bullets": [
        "Python tool that helps open-source maintainers recover why technical choices were made, from old discussions and pull requests.",
        "Records each decision with a source quote and checks the quote against stored discussions.",
        "Checks proposed code changes against rejected approaches; warnings need a verified human ruling. Audit-only by default."
      ],
      "techStack": "Python, PostgreSQL"
    }
  ],
  "skills": {
    "languages": "Python, TypeScript, JavaScript",
    "frameworks": "FastAPI, LangGraph, Next.js, React, Node.js, Express.js, Tailwind CSS, Prisma ORM, PostgreSQL, pgvector, Neo4j, MCP, REST APIs, Git, GitHub"
  },
  "extra": [
    {
      "title": "Project Admin, GirlScript Summer of Code 2026",
      "project": "VidyaSetu",
      "period": "May 2026 - August 2026",
      "bullets": [
        "Reviewed contributions, wrote beginner-friendly issues, guided contributors, improved docs.",
        "Stack: TypeScript, Next.js, Node.js, React."
      ]
    }
  ]
};
