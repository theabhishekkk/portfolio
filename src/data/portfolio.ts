import type { StaticImageData } from "next/image";
import codejudgeShot from "@/assets/codejudge-shot.webp";
import sentinelShot from "@/assets/sentinel-shot.webp";

/* Everything on the professional side comes from this file. Edit here; the UI follows. */

export interface ArchitectureNode {
  id: string;
  label: string;
  detail: string;
}

/** One step of the flow. Nodes in the same stage run side by side. */
export interface ArchitectureStage {
  nodes: ArchitectureNode[];
}

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  period: string;
  context?: string;
  summary: string;
  problem: string;
  built: string[];
  metrics: { value: string; label: string }[];
  stack: string[];
  architecture: ArchitectureStage[];
  github?: string;
  live?: string;
  image?: { src: StaticImageData; alt: string };
}

export interface SecondaryProject {
  name: string;
  summary: string;
  stack: string[];
  github?: string;
  live?: string;
}

export interface Experience {
  role: string;
  organisation: string;
  period: string;
  points: string[];
  stack: string[];
}

export interface Certificate {
  title: string;
  issuer: string;
  year?: string;
  /** File name in public/certificates, without the extension. */
  image?: string;
}

export const profile = {
  name: "Abhishek Ranjan",
  headline: "Software Engineer & AI Systems Builder",
  subheadline:
    "Architecting distributed backend engines, production computer vision & LLM pipelines, and data-driven platforms.",
  location: "Noida, India",
  roles: ["Software Development Engineer (SDE)", "AI/ML Backend Engineer", "Data Analyst"],
  preferredLocations: ["Bengaluru", "Noida", "Delhi", "Pune"],
  email: "abhirajabhishekranjan@gmail.com",
  githubUser: "theabhishekkk",
  links: {
    github: "https://github.com/theabhishekkk",
    linkedin: "https://www.linkedin.com/in/abhishek-ranjan-2ab9971a9/",
    codolio: "https://codolio.com/profile/the.abhishekranjan",
    instagram: "https://www.instagram.com/the.abhishekranjan/",
    resume: "https://docs.google.com/document/d/1CkZFWP-zlx0DOSy-F3Ryt3wYPOWmMmHF/edit",
  },
} as const;

export const research = {
  title: "AI-Based Distributed Execution Engine for Evaluating Code LLMs",
  period: "Dec 2026 – May 2027",
  context: "NTCC Major Project, AIIT, Amity University Noida",
  summary: "Designing scalable sandboxed execution and automated benchmarking pipelines for Code LLMs.",
};

export const problemsSolved = { count: 150, platforms: ["LeetCode", "GeeksforGeeks", "HackerRank", "DataLemur"] };

export const projects: Project[] = [
  {
    slug: "codejudge",
    name: "CodeJudge",
    tagline: "Distributed online code evaluation platform",
    period: "Nov 2026 – Present",
    summary:
      "Runs untrusted submissions in six languages inside isolated Docker sandboxes, with asynchronous queuing and batch evaluation for AI-generated code.",
    problem:
      "Code written by strangers, or by a language model, can't be trusted on the machine that grades it. CodeJudge keeps execution away from the API and still returns a verdict and resource usage for every test.",
    built: [
      "A FastAPI service that accepts submissions and never executes them. RabbitMQ and Celery hand each one to a worker.",
      "A fresh Docker sandbox per test, with networking off and limits on CPU, memory, processes and filesystem.",
      "Batch evaluation with live progress, exportable results, and pass@k ranking for comparing models.",
      "A React and TypeScript frontend, PostgreSQL storage, and CI tests.",
    ],
    metrics: [
      { value: "6", label: "languages judged" },
      { value: "6", label: "verdict types" },
      { value: "1", label: "fresh sandbox per test" },
    ],
    stack: ["FastAPI", "Celery", "RabbitMQ", "Docker", "PostgreSQL", "Redis", "React.js", "Vite", "TypeScript", "Python", "SQL", "GitHub Actions"],
    architecture: [
      { nodes: [{ id: "client", label: "React / Vite client", detail: "Write a solution or upload a batch, then watch verdicts and per-test metrics arrive." }] },
      { nodes: [{ id: "api", label: "FastAPI gateway", detail: "Handles authentication, problems, submissions and statistics. It never runs submitted code." }] },
      { nodes: [{ id: "mq", label: "RabbitMQ broker", detail: "Holds grading jobs on a priority queue, so the API can answer straight away." }] },
      { nodes: [{ id: "celery", label: "Celery worker pool", detail: "Picks up jobs, compiles once per submission, then grades test by test. Celery Beat recovers work lost to a crashed worker." }] },
      { nodes: [{ id: "docker", label: "Isolated Docker sandboxes", detail: "One short-lived container per test, with no network and hard resource limits. Expected output is compared outside the sandbox." }] },
      {
        nodes: [
          { id: "redis", label: "Redis", detail: "Stores Celery results, worker heartbeats and leases that cap how many sandboxes each host runs." },
          { id: "pg", label: "PostgreSQL", detail: "Stores users, problems, tests, batches, submissions and per-test metrics." },
        ],
      },
    ],
    github: "https://github.com/theabhishekkk/CodeJudge",
    image: { src: codejudgeShot, alt: "CodeJudge batch results screen showing verdicts for a set of submissions" },
  },
  {
    slug: "sentinel-vision",
    name: "Sentinel Vision",
    tagline: "Offline AI photo-evidence screening",
    period: "Oct 2026 – Dec 2026",
    context: "Surakshit Bharat Innovation Challenge, BPR&D, Ministry of Home Affairs",
    summary:
      "Helps cyber-cell investigators screen photos for AI generation, face swaps and edits, on one computer and without sending evidence anywhere.",
    problem:
      "Photos that reach a cyber cell have often been forwarded and compressed. A tool that only answers real or fake can mislead, and a false alarm can discredit a genuine complainant. Sentinel Vision can say “Inconclusive”, and it shows its reasons.",
    built: [
      "Built with a five-member team during a 36-hour national hackathon.",
      "Four pretrained detectors, each with its own cutoffs. Checks are never averaged, so one quiet check can't hide another's signal.",
      "SHA-256 hashing, read-only originals and an append-only case history, with PDF and JSON case reports.",
      "83 automated tests, run by GitHub Actions on every push.",
    ],
    metrics: [
      { value: "33 / 36", label: "fully AI-made test photos flagged" },
      { value: "63 / 90", label: "of all fake test photos flagged" },
      { value: "5 / 86", label: "real test photos wrongly flagged" },
    ],
    stack: ["Python", "Flask", "PyTorch", "ONNX Runtime", "Transformers", "OpenCV", "SQLite", "SQL", "pytest", "GitHub Actions"],
    architecture: [
      { nodes: [{ id: "browser", label: "Investigator's browser", detail: "Create a case, upload photos, review findings and record a decision. The app only listens on the local machine." }] },
      { nodes: [{ id: "flask", label: "Flask case app", detail: "Gives each photo an evidence ID and hash, and queues it for screening." }] },
      {
        nodes: [
          { id: "sqlite", label: "SQLite", detail: "Cases, decisions and a history the database refuses to change." },
          { id: "files", label: "Read-only originals", detail: "Models work on a copy. The original is hashed again before screening ends." },
        ],
      },
      { nodes: [{ id: "queue", label: "Screening queue", detail: "One photo at a time, with pause, resume and retry. It survives a restart." }] },
      {
        nodes: [
          { id: "ai", label: "AI-made check", detail: "Smaug and Community Forensics look at the whole photo. The higher value counts." },
          { id: "face", label: "Face-swap check", detail: "GenD examines each face that is large enough to judge." },
          { id: "edit", label: "Edited-area check", detail: "TruFor looks for areas that were added, removed or repainted." },
        ],
      },
      { nodes: [{ id: "outcome", label: "Outcome and reasons", detail: "No Strong Signal, Inconclusive or Flag for Review. The investigator makes the decision." }] },
    ],
    github: "https://github.com/theabhishekkk/SENTINAL-AI-HACKATHON-PROJECT",
    image: { src: sentinelShot, alt: "Sentinel Vision review screen with an outcome, three checks and a decision panel" },
  },
  {
    slug: "burn-in-intelligence",
    name: "Burn-in Intelligence",
    tagline: "Anomaly detection for space electronics",
    period: "Sept 2026 – Oct 2026",
    context: "Smart India Hackathon, ISRO PS 26170",
    summary:
      "Flags spacecraft components that drift away from their lot during burn-in, and forecasts the final reading from the first day of data.",
    problem:
      "A component can pass every fixed limit in burn-in testing and still be drifting towards failure. Static thresholds miss that, and in space hardware nobody can swap the part later.",
    built: [
      "Robust z-scores (median and MAD) that compare each device with its own reference lot instead of a datasheet limit.",
      "A directional quantile model that forecasts the 168-hour reading from only the 0-hour and 24-hour readings.",
      "Shapley-value contributions for each flag, with a plain-language briefing from a local LLM through Ollama.",
    ],
    metrics: [
      { value: "0h + 24h", label: "readings needed" },
      { value: "168h", label: "forecast horizon" },
      { value: "Per flag", label: "feature-level explanation" },
    ],
    stack: ["Python", "PyTorch", "Scikit-learn", "FastAPI", "Next.js", "PostgreSQL", "Supabase", "LLMs", "Time-Series Forecasting", "SQL"],
    architecture: [
      { nodes: [{ id: "lots", label: "Reference and production lots", detail: "CSV readings from known-good devices, then from the lot being screened." }] },
      { nodes: [{ id: "next", label: "Next.js dashboard", detail: "Upload lots, work through the priority queue, and approve or override each flag." }] },
      { nodes: [{ id: "fast", label: "FastAPI service", detail: "Runs calibration, scoring and forecasting." }] },
      {
        nodes: [
          { id: "z", label: "Robust z-score", detail: "Median and MAD give a baseline that a few bad parts can't distort." },
          { id: "q", label: "Drift forecast", detail: "Under-predicting drift is penalised more heavily than over-predicting it." },
        ],
      },
      { nodes: [{ id: "shap", label: "SHAP and local LLM", detail: "Shows which readings drove a flag, then explains it in plain language." }] },
      { nodes: [{ id: "db", label: "PostgreSQL / Supabase", detail: "Keeps a traceable record of every engineer decision." }] },
    ],
    github: "https://github.com/theabhishekkk/sih-anomaly-detection",
    live: "https://sih-anomaly-detection.onrender.com",
  },
  {
    slug: "netsage-ai",
    name: "NetSage AI",
    tagline: "Hybrid LLM network troubleshooting assistant",
    period: "Aug 2026 – Sept 2026",
    summary:
      "Finds likely root causes in Cisco-style networks by pairing a deterministic rule engine with LLM reasoning.",
    problem:
      "Network faults show up as symptoms scattered across devices. Rules alone miss unusual cases, and an LLM alone can sound sure of a wrong answer. NetSage uses each to check the other.",
    built: [
      "Co-developed an advisor that reads symptoms, device output and configurations.",
      "A rule engine for the checks that have definite answers, with LLM reasoning for the rest.",
      "A confidence gate and human review on every diagnosis.",
    ],
    metrics: [
      { value: "2", label: "reasoning layers: rules and LLM" },
      { value: "Every", label: "diagnosis passes a confidence gate" },
    ],
    stack: ["Python", "LLMs", "Streamlit"],
    architecture: [
      { nodes: [{ id: "in", label: "Symptoms and configs", detail: "Device output and configurations from Cisco Packet Tracer topologies." }] },
      { nodes: [{ id: "ui", label: "Streamlit app", detail: "Collects the evidence and presents the diagnosis." }] },
      {
        nodes: [
          { id: "rules", label: "Rule engine", detail: "Deterministic checks for known faults." },
          { id: "llm", label: "LLM reasoning", detail: "Connects symptoms that no single rule explains." },
        ],
      },
      { nodes: [{ id: "gate", label: "Confidence gate", detail: "Holds back a diagnosis that isn't well supported." }] },
      { nodes: [{ id: "human", label: "Human review", detail: "A person checks the likely root cause before acting on it." }] },
    ],
  },
  {
    slug: "nuclid",
    name: "NUCLID",
    tagline: "Automated radioisotope identifier",
    period: "May 2026 – July 2026",
    context: "Built at AINST, Amity University",
    summary:
      "A browser-based gamma-ray spectroscopy app that walks a raw detector spectrum all the way to an identified radionuclide.",
    problem:
      "Identifying an isotope from a gamma spectrum takes several careful steps, and a reviewer needs to see each one. NUCLID shows every stage and keeps all data on the user's machine.",
    built: [
      "Savitzky-Golay smoothing and SNIP background subtraction to separate real peaks from the continuum.",
      "Peak detection, fitting and calibration through to radionuclide identification.",
      "Everything runs in the browser, with nothing to install and no data uploaded.",
    ],
    metrics: [
      { value: "35%", label: "faster classification throughput" },
      { value: "9", label: "visible pipeline stages" },
      { value: "0", label: "data sent off the machine" },
    ],
    stack: ["TypeScript", "Vite", "Python", "Signal Processing", "Machine Learning", "Vercel"],
    architecture: [
      { nodes: [{ id: "load", label: "Load spectrum", detail: "Reads the raw counts from a scintillation detector." }] },
      { nodes: [{ id: "cond", label: "Condition", detail: "SNIP estimates the background and Savitzky-Golay smooths the signal for detection only." }] },
      {
        nodes: [
          { id: "detect", label: "Detect peaks", detail: "Finds candidate peaks by prominence and width." },
          { id: "fit", label: "Fit and validate", detail: "Fits each peak on the raw net counts, never the smoothed ones." },
        ],
      },
      { nodes: [{ id: "cal", label: "Calibrate", detail: "Maps detector channels to energy." }] },
      { nodes: [{ id: "ident", label: "Identify and quantify", detail: "Matches peak energies against a gamma-line library." }] },
      { nodes: [{ id: "report", label: "Report", detail: "Shows every step so a reviewer can check the result." }] },
    ],
    github: "https://github.com/theabhishekkk/nuclidAINST",
    live: "https://nuclid-ainst.vercel.app",
  },
];

export const secondaryProjects: SecondaryProject[] = [
  {
    name: "Store Interactive Performance Dashboard",
    summary: "Cleaned retail sales data and found the main customer drivers: women (64%), ages 30–49 (50%), and three marketplaces (80%).",
    stack: ["Power BI", "Tableau", "SQL", "Advanced Excel"],
    github: "https://github.com/theabhishekkk/Store-Interactive-Dashboard",
    live: "https://theabhishekkk.github.io/Store-Interactive-Dashboard/",
  },
  {
    name: "Diwali Sales Analysis",
    summary: "Exploratory analysis of festival sales by age, state, occupation and product category.",
    stack: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn"],
    github: "https://github.com/theabhishekkk/Diwali-Sales-Analysis",
    live: "https://theabhishekkk.github.io/Diwali-Sales-Analysis/",
  },
  {
    name: "Stock Price Prediction",
    summary: "Forecasts 30 trading days ahead, then tests the model against a simple baseline. Exports for Power BI or Tableau.",
    stack: ["Python", "Pandas", "NumPy", "Matplotlib", "Scikit-learn", "Feature Engineering"],
    github: "https://github.com/theabhishekkk/Stock-Price-Prediction",
    live: "https://theabhishekkk.github.io/Stock-Price-Prediction/",
  },
  {
    name: "Online Banking System with MFA",
    summary: "Banking web app with multi-factor authentication.",
    stack: ["Java", "Tailwind CSS"],
  },
];

export const experience: Experience[] = [
  {
    role: "Research & Intelligent Systems Intern",
    organisation: "Amity Institute of Nuclear Science and Technology (AINST)",
    period: "May 2026 – July 2026",
    points: [
      "Engineered NUCLID, an automated gamma-ray spectroscopy and AI radioisotope identification pipeline.",
      "Implemented Savitzky-Golay smoothing and SNIP background subtraction, achieving 35% faster classification throughput.",
    ],
    stack: ["Python", "TypeScript", "Vite", "Signal Processing", "Machine Learning"],
  },
  {
    role: "AI Virtual Intern",
    organisation: "Cisco Networking Academy & AICTE",
    period: "June 2026 – August 2026",
    points: ["Completed the Cisco AICTE Virtual Internship Program in Artificial Intelligence."],
    stack: ["Machine Learning"],
  },
  {
    role: "AI + Sustainability Virtual Intern",
    organisation: "1M1B & IBM SkillsBuild",
    period: "Completed May 2026",
    points: ["Completed the AI + Sustainability virtual internship programme."],
    stack: ["Machine Learning"],
  },
  {
    role: "IoT Developer Intern",
    organisation: "Cranes Varsity",
    period: "March 2024 – April 2024",
    points: [
      "Programmed embedded IoT microcontrollers, optimizing signal processing for 20% lower latency.",
      "Built a live cardiac telemetry Heart Monitoring System for real-time biometric tracking.",
    ],
    stack: ["C", "Signal Processing"],
  },
];

export const education = [
  {
    degree: "Master of Computer Applications (MCA)",
    school: "Amity Institute of Information Technology (AIIT), Amity University Noida",
    period: "2025 – 2027",
    score: "CGPA 7.34 / 10",
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    school: "Acharya Institute of Graduate Studies, Bengaluru",
    period: "2021 – 2024",
    score: "CGPA 8.37 / 10",
  },
];

export const achievements: (Certificate & { detail: string })[] = [
  {
    title: "1st place, Cirrhosis Outcomes ML Challenge",
    issuer: "GDG on Campus, Amity University Noida",
    year: "2025",
    detail: "Won with an ensemble of XGBoost, LightGBM and CatBoost predicting clinical outcomes.",
    image: "gdg-ml-first",
  },
  {
    title: "Winner, SIH Internal Hackathon",
    issuer: "Amity School of Engineering and Technology",
    year: "2026",
    detail: "Qualified for the next round of Smart India Hackathon 2026.",
    image: "sih-internal",
  },
  {
    title: "Surakshit Bharat Innovation Challenge",
    issuer: "BPR&D, Ministry of Home Affairs",
    year: "Dec 2026",
    detail: "Built Sentinel Vision with a five-member team in a 36-hour hackathon.",
  },
  {
    title: "CaseCrux Case Study Challenge",
    issuer: "IIT Patna E-Summit '26",
    year: "2026",
    detail: "Participant. Worked on data-driven strategy models.",
    image: "casecrux",
  },
  {
    title: "EurekaHacks Hackathon",
    issuer: "GDG on Campus, Amity University Noida",
    detail: "Participant.",
    image: "eurekahacks",
  },
  {
    title: "Azure AI Day",
    issuer: "Microsoft Learn Student Ambassadors",
    year: "2025",
    detail: "Attended hands-on generative AI labs.",
    image: "azure-ai-day",
  },
  {
    title: "FOUND'D Builder Gathering",
    issuer: "GDG Cloud Noida",
    detail: "Attended.",
  },
];

export const certificates: Certificate[] = [
  { title: "Career Essentials in Generative AI", issuer: "Microsoft & LinkedIn Learning", year: "2024", image: "genai" },
  { title: "Intro to AI Agents with Azure OpenAI", issuer: "Microsoft", image: "ai-agents" },
  { title: "AWS Cloud Practitioner Essentials", issuer: "AWS Training & Certification", year: "2026", image: "aws-cloud" },
  { title: "Career Essentials in Data Analysis", issuer: "Microsoft & LinkedIn Learning", year: "2024", image: "data-analysis" },
  { title: "Data Analytics Essentials", issuer: "Cisco Networking Academy", year: "2025", image: "cisco-data" },
  { title: "Data Visualisation Practical Modules", issuer: "Tata & Forage", year: "2025", image: "tata-dataviz" },
  { title: "Cyber Threat Management", issuer: "Cisco Networking Academy" },
  { title: "Career Essentials in Business Analysis", issuer: "Microsoft & LinkedIn Learning", year: "2024", image: "business-analysis" },
  { title: "McKinsey Forward Program", issuer: "McKinsey & Company" },
  { title: "Introduction to Cybersecurity", issuer: "Cisco Networking Academy", year: "2024", image: "cisco-cyber" },
  { title: "Decode, Design, Develop", issuer: "Google Student Ambassador Program", year: "2025", image: "google-ambassador" },
  { title: "Introduction to Data Analytics", issuer: "Simplilearn SkillUp", year: "2024", image: "intro-analytics" },
  { title: "Excel Formulas & Functions", issuer: "Simplilearn SkillUp", year: "2024", image: "excel" },
  { title: "Blockchain Developer Training", issuer: "Simplilearn SkillUp", year: "2023", image: "blockchain" },
  { title: "ReactJS for Beginners", issuer: "Simplilearn SkillUp", year: "2023", image: "reactjs-begin" },
  { title: "Python for Beginners", issuer: "Simplilearn SkillUp", year: "2022", image: "python-begin" },
  { title: "SQL Essentials", issuer: "LetsUpgrade", year: "2023", image: "lu-sql" },
  { title: "Python Programming Essentials", issuer: "LetsUpgrade", year: "2023", image: "lu-python" },
  { title: "Java Programming Essentials", issuer: "LetsUpgrade", year: "2023", image: "lu-java" },
  { title: "JavaScript Programming Essentials", issuer: "LetsUpgrade", year: "2023", image: "lu-js" },
  { title: "React.js Essentials", issuer: "LetsUpgrade", year: "2023", image: "lu-react" },
  { title: "Git & GitHub Essentials", issuer: "LetsUpgrade", year: "2023", image: "lu-git" },
  { title: "C Programming Essentials", issuer: "LetsUpgrade", year: "2023", image: "lu-c" },
  { title: "PHP Essentials", issuer: "LetsUpgrade", year: "2023", image: "lu-php" },
  { title: "Building Portfolio with HTML CSS", issuer: "LetsUpgrade", year: "2023", image: "lu-html" },
  { title: "Graphic Designing Bootcamp", issuer: "LetsUpgrade", year: "2024", image: "graphic-design" },
  { title: "Build a Full Website using WordPress", issuer: "Coursera Project Network", year: "2024", image: "wordpress" },
  { title: "SEO with Squarespace", issuer: "Coursera Project Network", year: "2024", image: "seo" },
  { title: "Develop a Company Website with Wix", issuer: "Coursera Project Network", year: "2023", image: "wix" },
  { title: "Professional Soft Skills", issuer: "LinkedIn Learning", year: "2024", image: "soft-skills" },
  { title: "Career Edge: Young Professional", issuer: "TCS iON", year: "2023", image: "tcs-career" },
];

export const skillGroups: { name: string; skills: string[] }[] = [
  { name: "Languages", skills: ["Python", "SQL", "Java", "C", "JavaScript", "TypeScript", "PHP"] },
  {
    name: "Backend & Distributed Systems",
    skills: ["FastAPI", "Flask", "Celery", "RabbitMQ", "Docker", "Redis", "PostgreSQL", "MySQL", "OracleDB", "SQLite", "Supabase"],
  },
  { name: "Frontend", skills: ["React.js", "Next.js", "Tailwind CSS", "Vite", "Streamlit", "Gradio", "HTML5/CSS3"] },
  {
    name: "AI/ML & Vision",
    skills: [
      "PyTorch", "OpenCV", "ONNX Runtime", "Transformers", "SwinV2", "Vision Transformers (ViT)", "SigLIP2", "LLMs", "Azure AI Agents",
      "Scikit-learn", "TensorFlow", "Machine Learning", "Signal Processing", "Time-Series Forecasting", "Feature Engineering",
    ],
  },
  { name: "Data & BI", skills: ["Power BI", "Tableau", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Advanced Excel"] },
  { name: "Cloud & DevOps", skills: ["Vercel", "Render", "Netlify", "Microsoft Azure", "Git", "GitHub", "GitHub Actions", "pytest"] },
];

/** How many projects and roles use a skill. */
export function skillUsage(skill: string): number {
  return [...projects, ...secondaryProjects, ...experience].filter((item) => item.stack.includes(skill)).length;
}
