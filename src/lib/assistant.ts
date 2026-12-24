import { achievements, codingPlatforms, education, experience, profile, projects, research, skillGroups } from "@/data/portfolio";

/* Local question matcher: scores each topic by its keywords and returns the best answer. No network. */

interface Topic {
  keywords: string[];
  answer: string;
}

const list = (items: readonly string[]) =>
  items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;

export const presetQuestions = [
  "Why hire Abhishek for Backend/AI?",
  "Explain CodeJudge architecture",
  "Availability & target locations",
  "Tech stack summary",
];

/** Swapped for the live count when a question is answered. */
const SOLVED = "{solved}";

const topics: Topic[] = [
  {
    keywords: ["why", "hire", "strength", "strengths", "fit", "backend", "good"],
    answer:
      "Abhishek builds complete systems and tests them. CodeJudge runs untrusted code in six languages inside isolated Docker sandboxes, behind FastAPI, RabbitMQ and Celery. Sentinel Vision combines four detection models in an offline app backed by 83 automated tests. Abhishek also won Amity's Smart India Hackathon 2026 internal round and a GDG on Campus machine learning challenge.",
  },
  {
    keywords: ["available", "availability", "location", "locations", "relocate", "where", "based", "open", "role", "roles", "join", "job"],
    answer: `Open to ${list(profile.roles)} roles in ${list(profile.preferredLocations)}. Based in ${profile.location} and open to relocating, while studying for an MCA (2025 – 2027).`,
  },
  {
    keywords: ["stack", "tech", "technology", "technologies", "skill", "skills", "languages", "tools", "framework"],
    answer: skillGroups.map((group) => `${group.name}: ${group.skills.slice(0, 6).join(", ")}`).join("\n"),
  },
  {
    keywords: ["education", "degree", "college", "university", "cgpa", "study", "studying", "mca", "bca", "amity", "acharya"],
    answer: education.map((item) => `${item.degree}, ${item.school} (${item.period}). ${item.score}.`).join("\n"),
  },
  {
    keywords: ["experience", "internship", "internships", "intern", "worked", "work", "cisco", "cranes", "ainst"],
    answer: experience.map((item) => `${item.role}, ${item.organisation} (${item.period})`).join("\n"),
  },
  {
    keywords: ["achievement", "achievements", "award", "awards", "won", "win", "hackathon", "hackathons", "prize", "gdg", "sih"],
    answer: achievements.slice(0, 4).map((item) => `${item.title} (${item.issuer}). ${item.detail}`).join("\n"),
  },
  {
    keywords: ["contact", "email", "reach", "linkedin", "github", "resume", "cv", "message", "instagram"],
    answer: `Email ${profile.email}, or use the contact form on this page. LinkedIn, GitHub, Codolio and the resume are linked beside it.`,
  },
  {
    keywords: ["research", "thesis", "ntcc", "major", "current", "currently", "now"],
    answer: `${research.title} (${research.period}), the ${research.context}. ${research.summary}`,
  },
  {
    keywords: ["dsa", "leetcode", "problems", "competitive", "codolio", "algorithms", "coding"],
    answer: `${SOLVED}+ DSA and SQL problems solved across ${list(codingPlatforms)}. The Codolio profile has the breakdown.`,
  },
  {
    keywords: ["project", "projects", "built", "portfolio", "best"],
    answer: projects.map((project) => `${project.name}: ${project.tagline}`).join("\n"),
  },
  {
    keywords: ["hobby", "hobbies", "personal", "life", "outside", "fun", "travel", "cooking", "cook", "food", "volunteer", "volunteering"],
    answer: "Outside work: travel in the hills, volunteering with YSS Foundation, blood donation, MTC training, cooking, fitness and gaming. Switch to Personal at the top of the page for the photos.",
  },
  ...projects.map((project) => ({
    keywords: [project.slug, ...project.name.toLowerCase().split(/[^a-z]+/).filter((word) => word.length > 3 && word !== "intelligence")],
    answer: `${project.name}: ${project.summary}\nFlow: ${project.architecture
      .map((stage) => stage.nodes.map((node) => node.label).join(" + "))
      .join(" → ")}`,
  })),
];

const FALLBACK = `I don't have an answer for that. I can cover projects, skills, experience, education and availability. For anything else, email ${profile.email}.`;

export function answerLocally(question: string, solved: number): string {
  const words = new Set(question.toLowerCase().split(/[^a-z0-9-]+/));
  const projectNames = new Set(projects.map((project) => project.slug));
  let best = { score: 0, answer: FALLBACK };
  for (const topic of topics) {
    // A project named in the question outranks general words such as "stack" or "built".
    const weight = projectNames.has(topic.keywords[0] ?? "") ? 5 : 1;
    const score = topic.keywords.filter((keyword) => words.has(keyword)).length * weight;
    if (score > best.score) best = { score, answer: topic.answer };
  }
  return best.answer.replace(SOLVED, String(solved));
}

/** Uses your own LLM endpoint when one is configured, and the local matcher otherwise. */
export async function ask(question: string, solved: number): Promise<string> {
  const endpoint = process.env.NEXT_PUBLIC_ASSISTANT_ENDPOINT;
  if (endpoint) {
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question }),
        signal: AbortSignal.timeout(15000),
      });
      const data = (await response.json()) as { answer?: unknown };
      if (response.ok && typeof data.answer === "string") return data.answer;
    } catch {
      // Fall through to the local answer.
    }
  }
  return answerLocally(question, solved);
}
