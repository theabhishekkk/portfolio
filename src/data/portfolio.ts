import type { StaticImageData } from "next/image";
import clockDemo from "@/assets/demos/clock.webp";
import diwaliDemo from "@/assets/demos/diwali.webp";
import stockDemo from "@/assets/demos/stock.webp";
import storeDemo from "@/assets/demos/store.webp";
import youtubeDemo from "@/assets/demos/youtube.webp";
import codejudgeShot from "@/assets/codejudge-shot.webp";
import sentinelShot from "@/assets/sentinel-shot.webp";
import surplusflowShot from "@/assets/surplusflow-shot.webp";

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
  /** Shown beside the live link, for example when a free host is slow to wake. */
  liveNote?: string;
  image?: { src: StaticImageData; alt: string };
}

export interface SecondaryProject {
  name: string;
  summary: string;
  stack: string[];
  github?: string;
  live?: string;
  /** Full-page capture of the live demo. It scrolls when the card is hovered. */
  image?: StaticImageData;
  /** Key of an illustration in ProjectScene, for projects without a screenshot. */
  scene?: string;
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
    "Architecting distributed backend engines, computer vision & LLM pipelines, and data-driven platforms.",
  location: "Noida, India",
  relocation: "Open to relocate",
  building: [
    "sandboxed code judges",
    "photo-evidence screening",
    "drift forecasts for space hardware",
    "network troubleshooting advisors",
    "dashboards that answer questions",
  ],
  roles: ["Software Development Engineer (SDE)", "AI/ML Backend Engineer", "Data Analyst"],
  preferredLocations: ["Bengaluru", "Noida", "Delhi", "Pune"],
  email: "abhirajabhishekranjan@gmail.com",
  /** Web3Forms key. It is public by design: it can only deliver contact form messages to the inbox it was made for. */
  contactKey: "1e62d2df-9a6c-418d-9e29-085c87045e90",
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

/** Shown only when Codolio can't be reached. The live numbers come from lib/coding.ts. */
export const codingSnapshot = {
  user: "the.abhishekranjan",
  syncedAt: "2026-12-24T11:06:00Z",
  solved: 154,
  activeDays: 65,
  longestStreak: 8,
  topics: [
    { name: "Arrays", solved: 49 },
    { name: "Algorithms", solved: 24 },
    { name: "Sorting", solved: 22 },
    { name: "Database", solved: 20 },
    { name: "Hash maps and sets", solved: 12 },
    { name: "Two pointers", solved: 11 },
  ],
};

export const codingPlatforms = ["LeetCode", "GeeksforGeeks", "HackerRank", "DataLemur"];

export const projects: Project[] = [
  {
    slug: "codejudge",
    name: "CodeJudge",
    tagline: "Distributed online code evaluation platform",
    period: "Nov 2026 – Present",
    summary:
      "Runs untrusted submissions in six languages inside isolated Docker sandboxes, and compares code-writing AI models on standard benchmarks.",
    problem:
      "Code written by strangers, or by a language model, can't be trusted on the machine that grades it. CodeJudge keeps execution away from the API and still returns a verdict and resource usage for every test.",
    built: [
      "A FastAPI service that accepts submissions and never executes them. RabbitMQ and Celery hand each one to a worker.",
      "A fresh Docker sandbox per test, with networking off and limits on CPU, memory, processes and filesystem.",
      "Batch evaluation with live progress and pass@k ranking. HumanEval and MBPP are graded with their own assertions.",
      "Automatic recovery of work lost in a worker crash, and repeat runs that confirm a timeout before it counts.",
      "A React and TypeScript frontend with a code editor, 110 problems, and one-command setup for a laptop or a server.",
      "A co-written research paper on how the grading system itself can distort model scores, with its raw data and scripts in the repository.",
    ],
    metrics: [
      { value: "6", label: "languages judged" },
      { value: "110", label: "problems in the catalogue" },
      { value: "0 / 820", label: "submissions lost when workers were killed mid-run" },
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
    context: "Smart India Hackathon 2026, ISRO PS 26170",
    summary:
      "Finds components that drift towards failure while still passing every fixed limit, and forecasts the final burn-in reading from the first day of data.",
    problem:
      "Spacecraft parts are stressed for 168 hours before use. A part can pass every datasheet limit and still move steadily away from its neighbours. Fixed limits miss it, and nobody can replace the part in orbit.",
    built: [
      "Robust z-scores (median and MAD) that compare each device with known-good parts from its own lot.",
      "A directional quantile model that forecasts the 168-hour reading from only the 0-hour and 24-hour readings.",
      "An exact Shapley-value breakdown for each flag, with plain-language briefings from a local LLM through Ollama.",
      "A review queue where every engineer decision is saved with a name, reason and evidence.",
    ],
    metrics: [
      { value: "0h + 24h", label: "readings needed" },
      { value: "168h", label: "forecast horizon" },
      { value: "9×", label: "heavier penalty for predicting too little drift" },
    ],
    stack: ["Python", "FastAPI", "PostgreSQL", "Supabase", "Docker", "Ollama", "LLMs", "JavaScript", "SQLite", "SQL", "Time-Series Forecasting", "GitHub Actions", "pytest"],
    architecture: [
      { nodes: [{ id: "lots", label: "Reference and production lots", detail: "CSV readings from known-good devices, then from the lot being screened." }] },
      { nodes: [{ id: "cal", label: "Calibration", detail: "Learns the median and MAD of the known-good devices. A few odd parts can't distort them." }] },
      {
        nodes: [
          { id: "z", label: "Robust score", detail: "Combines a robust z-score for each reading into one distance. Devices at 3.5 or more are flagged." },
          { id: "q", label: "Drift forecast", detail: "Quantile regression at the 90th percentile. Drift faster than the lot's safe rate is also flagged." },
        ],
      },
      { nodes: [{ id: "shap", label: "Evidence for each flag", detail: "Exact Shapley values show which reading caused the flag. A local LLM explains it in plain language." }] },
      { nodes: [{ id: "queue", label: "Review queue", detail: "The riskiest devices come first. An engineer approves the rejection or overrides it." }] },
      { nodes: [{ id: "db", label: "PostgreSQL / Supabase", detail: "Keeps a traceable record of every decision." }] },
    ],
    github: "https://github.com/theabhishekkk/sih-anomaly-detection",
    live: "https://sih-anomaly-detection.onrender.com",
    liveNote: "Free hosting: the first load can take a minute.",
  },
  {
    slug: "resource-surplus",
    name: "Resource Surplus",
    tagline: "SurplusFlow: surplus donations tracked from donor to NGO",
    period: "Jan 2026 – Dec 2026",
    context: "SurplusFlow, a two-person project",
    summary:
      "Connects donors, NGOs and delivery agents, so surplus food, clothes and essentials can be followed from listing to distribution, with photo proof along the way.",
    problem:
      "Once a donation is handed over, donors rarely learn where it went. SurplusFlow records each handover, while keeping donors' identities private and only counting the people helped, never recording them individually.",
    built: [
      "Built with a teammate: separate dashboards for donors, NGOs and delivery agents, and money donations through Stripe.",
      "Contributed a security and privacy pass: closed an endpoint that let anyone mark a donation as paid, and hid donor and NGO identities until consent.",
      "Made status changes atomic, so two NGOs can't accept the same item and a volunteer can't leave while carrying one.",
      "Added the unit and API tests, cleared all 13 known package vulnerabilities and rewrote the documentation.",
    ],
    metrics: [
      { value: "3", label: "roles, each with its own dashboard" },
      { value: "38", label: "automated unit and API tests" },
      { value: "13 → 0", label: "known package vulnerabilities" },
    ],
    stack: ["TypeScript", "React.js", "Express.js", "PostgreSQL", "Drizzle ORM", "Tailwind CSS", "Vite", "Stripe", "Firebase Auth", "Google Cloud Storage", "SQL"],
    architecture: [
      { nodes: [{ id: "client", label: "React client", detail: "Donors list items, NGOs accept and distribute them, and delivery agents upload photo proof." }] },
      { nodes: [{ id: "api", label: "Express API", detail: "Checks the role and input of each request, and makes status changes atomic." }] },
      {
        nodes: [
          { id: "pg", label: "PostgreSQL", detail: "Stores profiles, items, delivery tasks, events, consent requests and payments." },
          { id: "gcs", label: "Cloud Storage", detail: "Holds the photos. The browser uploads straight to it through short-lived signed links." },
          { id: "stripe", label: "Stripe", detail: "Takes money donations. Only a signed webhook or a direct check with Stripe marks one as paid." },
        ],
      },
      { nodes: [{ id: "timeline", label: "Donation timeline", detail: "Shows the donor where an item is, when it moved and the photos from each step." }] },
    ],
    github: "https://github.com/Sarbananda2/resource_surplus",
    image: { src: surplusflowShot, alt: "SurplusFlow NGO dashboard with item counts and two donations ready to accept" },
  },
  {
    slug: "netsage-ai",
    name: "NetSage AI",
    tagline: "Network troubleshooting with rules and an LLM",
    period: "Aug 2026 – Sept 2026",
    summary:
      "Finds likely root causes in Cisco-style networks by pairing a deterministic rule engine with LLM reasoning.",
    problem:
      "Network faults show up as symptoms scattered across devices. Rules alone miss unusual cases, and an LLM alone can sound sure of a wrong answer. NetSage uses each to check the other.",
    built: [
      "Co-developed with a team: an advisor that reads symptoms, device output and configurations.",
      "Contributed the first rule engine: deterministic fault checks, and parsers that pull network facts out of device output.",
      "Contributed the Streamlit operations dashboard and the first case store, with tests for both.",
      "A confidence gate and human review on every diagnosis.",
    ],
    metrics: [
      { value: "2", label: "reasoning layers: rules and LLM" },
      { value: "Every", label: "diagnosis passes a confidence gate" },
    ],
    stack: ["Python", "LLMs", "Streamlit", "Supabase", "pytest"],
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
      "Built in a team, and still in development: the results are not validated yet.",
    ],
    metrics: [
      { value: "Every step", label: "shown for a reviewer to check" },
      { value: "0", label: "installs needed" },
      { value: "0", label: "data sent off the machine" },
    ],
    stack: ["TypeScript", "Vite", "Signal Processing", "Vercel"],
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
      { nodes: [{ id: "ident", label: "Identify", detail: "Matches peak energies against a gamma-line library." }] },
      { nodes: [{ id: "report", label: "Report", detail: "Shows every step so a reviewer can check the result." }] },
    ],
    github: "https://github.com/theabhishekkk/nuclidAINST",
    live: "https://nuclid-ainst.vercel.app",
  },
];

export const secondaryProjects: SecondaryProject[] = [
  {
    name: "Drive Cleaner for Fenn",
    summary: "A plugin that cleans C: or D: in one click. It removes only old temp files and caches that apps rebuild, and its safety rules are tested.",
    stack: ["Python", "Win32 API", "PowerShell", "pytest"],
    github: "https://github.com/theabhishekkk/fenn-drive-cleaner",
    scene: "drive-cleaner",
  },
  {
    name: "Store Sales Dashboard",
    summary: "31,047 retail order lines, cleaned and explored. By sales value, women account for 64%, ages 30–49 for 50%, and three marketplaces for 80%.",
    stack: ["Advanced Excel", "Python", "Pandas", "JavaScript"],
    github: "https://github.com/theabhishekkk/Store-Interactive-Dashboard",
    live: "https://theabhishekkk.github.io/Store-Interactive-Dashboard/",
    image: storeDemo,
  },
  {
    name: "Diwali Sales Analysis",
    summary: "Who buys what at Diwali: 11,231 festival purchases by age, state, occupation and category, in a notebook and a dashboard.",
    stack: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn", "JavaScript"],
    github: "https://github.com/theabhishekkk/Diwali-Sales-Analysis",
    live: "https://theabhishekkk.github.io/Diwali-Sales-Analysis/",
    image: diwaliDemo,
  },
  {
    name: "Stock Price Prediction",
    summary: "A 30-day forecast that tests itself. It doesn't beat the simple “no change” guess, and the report says so.",
    stack: ["Python", "Pandas", "NumPy", "Matplotlib", "Scikit-learn", "Time-Series Forecasting"],
    github: "https://github.com/theabhishekkk/Stock-Price-Prediction",
    live: "https://theabhishekkk.github.io/Stock-Price-Prediction/",
    image: stockDemo,
  },
  {
    name: "YouTube View Forecaster",
    summary: "Load your own daily views in the browser and compare four forecasting methods on your own history.",
    stack: ["Python", "JavaScript", "Advanced Excel", "Time-Series Forecasting"],
    github: "https://github.com/theabhishekkk/Youtube-View-Count-Prediction",
    live: "https://theabhishekkk.github.io/Youtube-View-Count-Prediction/",
    image: youtubeDemo,
  },
  {
    name: "Digital Clock",
    summary: "A clock for the desktop and the web, with themes, full screen and world times.",
    stack: ["Python", "JavaScript", "HTML5/CSS3"],
    github: "https://github.com/theabhishekkk/Digital-Clock",
    live: "https://theabhishekkk.github.io/Digital-Clock/",
    image: clockDemo,
  },
  {
    name: "Online Banking System with MFA",
    summary: "Banking web app with multi-factor authentication.",
    stack: ["Java", "Tailwind CSS"],
    scene: "online-banking",
  },
];

export const experience: Experience[] = [
  {
    role: "Research & Intelligent Systems Intern",
    organisation: "Amity Institute of Nuclear Science and Technology (AINST)",
    period: "May 2026 – July 2026",
    points: [
      "Worked in a team to develop NUCLID, a browser-based gamma-spectroscopy app in TypeScript.",
      "Took raw detector spectra through smoothing, background subtraction, peak fitting and calibration to radionuclide identification, with all data kept on the user's machine.",
    ],
    stack: ["TypeScript", "Vite", "Signal Processing"],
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
      "Programmed embedded IoT microcontrollers and optimized firmware communication protocols to reduce latency.",
      "Engineered a real-time heart monitoring system that streams encrypted biometric data to the cloud.",
    ],
    stack: ["C"],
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
    title: "Winner, SIH Internal Hackathon",
    issuer: "Amity School of Engineering and Technology",
    year: "2026",
    detail: "Qualified for the next round of Smart India Hackathon 2026.",
    image: "sih-internal",
  },
  {
    title: "1st place, Cirrhosis Outcomes ML Challenge",
    issuer: "GDG on Campus, Amity University Noida",
    year: "2025",
    detail: "Won with an ensemble of XGBoost, LightGBM and CatBoost predicting clinical outcomes.",
    image: "gdg-ml-first",
  },
  {
    title: "Surakshit Bharat Innovation Challenge",
    issuer: "BPR&D, Ministry of Home Affairs",
    year: "Dec 2026",
    detail: "Built Sentinel Vision with a five-member team in a 36-hour hackathon, 22–23 December.",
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
    skills: ["FastAPI", "Flask", "Express.js", "Celery", "RabbitMQ", "Docker", "Redis", "PostgreSQL", "MySQL", "OracleDB", "SQLite", "Supabase"],
  },
  { name: "Frontend", skills: ["React.js", "Next.js", "Tailwind CSS", "Vite", "Streamlit", "Gradio", "HTML5/CSS3"] },
  {
    name: "AI/ML & Vision",
    skills: [
      "PyTorch", "OpenCV", "ONNX Runtime", "Transformers", "SwinV2", "Vision Transformers (ViT)", "SigLIP2", "LLMs", "Azure AI Agents",
      "Scikit-learn", "XGBoost", "LightGBM", "CatBoost", "Ollama", "TensorFlow", "Machine Learning", "Signal Processing", "Time-Series Forecasting", "Feature Engineering",
    ],
  },
  { name: "Data & BI", skills: ["Power BI", "Tableau", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Advanced Excel"] },
  { name: "Cloud & DevOps", skills: ["Vercel", "Render", "Netlify", "Microsoft Azure", "Git", "GitHub", "GitHub Actions", "pytest"] },
];

/** How many projects and roles use a skill. */
export function skillUsage(skill: string): number {
  return [...projects, ...secondaryProjects, ...experience].filter((item) => item.stack.includes(skill)).length;
}
