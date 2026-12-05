import { icons } from "./icons";

// Display name on the site -> icon key. Names with no icon show a colored dot instead.
const alias = {
  react: "react", "next.js": "nextdotjs", "tailwind css": "tailwindcss", "framer motion": "framer",
  typescript: "typescript", javascript: "javascript", "node.js": "nodedotjs", python: "python",
  fastapi: "fastapi", "express.js": "express", "express js": "express", mongodb: "mongodb", postgresql: "postgresql",
  pgvector: "postgresql", prisma: "prisma", "prisma orm": "prisma", graphql: "graphql", langchain: "langchain",
  langgraph: "langchain", huggingface: "huggingface", git: "git", github: "github", docker: "docker",
  vercel: "vercel", linux: "linux", "ci/cd": "githubactions", supabase: "supabase", neo4j: "neo4j",
  gsap: "gsap", babel: "babel", redux: "redux", html5: "html5", mcp: "modelcontextprotocol", redis: "redis",
  sqlite: "sqlite", npm: "npm",
};

const dots = ["#7aa7ff", "#a78bfa", "#34d399", "#fbbf24", "#f472b6", "#22d3ee"];

export function techInfo(name) {
  const key = alias[name.toLowerCase()];
  if (key && icons[key]) return { ...icons[key], key };
  let n = 0;
  for (const c of name) n += c.charCodeAt(0);
  return { title: name, color: dots[n % dots.length], path: null, key: null };
}
