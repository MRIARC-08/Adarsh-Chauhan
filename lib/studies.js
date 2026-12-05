// Case-study text for the project pages. Plain words. Each field is optional:
// a section only shows on the page when its field exists.
import { nerraHome } from "./shots";

export const studies = {
  nerra: {
    role: "Personal project",
    status: "In development. Waitlist open.",
    whatItDoes: [
      "NERRA reads a novel chapter by chapter and keeps a record of its characters, places, objects and events, and of who knows what at each point in the story.",
      "It then points out where the story disagrees with itself. For example, a character's eye color changes, an object shows up before anyone finds it, or someone acts on a secret they never learned.",
      "The writer looks at each finding and decides what to change. NERRA never writes any of the story.",
    ],
    whoFor: "Novelists and editors working on long manuscripts who want to catch continuity mistakes before readers do.",
    myPart: "I am building NERRA: the part that reads the chapters and builds the story record, the checks that compare that record with the text, and the screens where writers review what was found.",
    howItWorks: [
      "A language model reads each chapter and lists the facts it finds.",
      "Every fact has to point to a quote in the manuscript, and the quote is checked against the text itself, so each finding can be traced back to the page.",
      "The facts are stored in a database, along with a map of how characters, places and objects connect.",
      "Chapters that have not changed are reused, so checking a new draft is quick.",
      "The writer can accept a finding, reject it, or mark it as intentional. The author always has the final say.",
    ],
    shots: [{ src: nerraHome, alt: "The NERRA home page with the headline 'Spot character secrets before your readers do'", caption: "The NERRA home page at nerra.mriarc.me." }],
  },
  "tch-tools": {
    role: "Personal project",
    status: "Early alpha, published on npm (0.1.0-alpha.2).",
    whatItDoes: [
      "AI applications often need to read files, run commands or use Git. tch-tools gives them these abilities in one ready-made package, with clear rules about what each action may do.",
      "Every action is checked before it runs, and a record is kept of what the AI did, so it can be reviewed later.",
    ],
    whoFor: "Developers who build AI applications and want the AI's actions to be controlled and easy to review.",
    myPart: "I build and maintain tch-tools, and I published its first early release on npm.",
    howItWorks: [
      "Actions are blocked unless a rule allows them.",
      "When an action needs approval, the approval is tied to that exact action, not to the tool in general.",
      "Output has size limits, and each action returns a structured result with an activity record.",
      "It works with MCP and popular agent frameworks such as LangGraph and the OpenAI Agents SDK.",
      "Test helpers let developers try tool behavior without a live AI model.",
      "It is open source under the MIT license and is tested automatically on Linux, macOS and Windows.",
    ],
    shots: [],
  },
  biscuit: {
    role: "Team project (2)",
    status: "Team project of two.",
    whatItDoes: [
      "In many open-source projects, the reasons behind past decisions are buried in old discussions and pull requests. When a maintainer leaves, those reasons are often lost.",
      "Biscuit finds those decisions and records each one next to the original quote. When someone later proposes a change that goes against an idea the project already rejected, Biscuit can point it out.",
    ],
    whoFor: "Open-source maintainers, and new contributors who want to know why a project works the way it does.",
    myPart: "Biscuit is a team project of two people. I build it together with my teammate.",
    howItWorks: [
      "It reads years of project discussions and pull requests and records each decision with a source quote.",
      "Each quote is checked against the stored discussion, so the record can be trusted and traced.",
      "It links each decision to the code it affects.",
      "New changes are compared with approaches the project already rejected. A warning needs a verified human ruling.",
      "By default it only reports. It does not block anything.",
    ],
    shots: [],
  },
};
