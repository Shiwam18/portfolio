export type SectionId = "top" | "journey" | "projects" | "margins" | "hire";

export interface NavItem {
  id: SectionId;
  label: string;
}

export interface HeroStat {
  value: string;
  label: string;
}

export interface JourneyBullet {
  lead: string;
  rest: string;
}

export interface JourneyLogo {
  src: string;
  alt: string;
  width: number;
  height: number;
  variant: "square" | "wide" | "round";
}

export interface JourneyEntry {
  id: string;
  year: string;
  where: string;
  period: string;
  title: string;
  role: string;
  logo?: JourneyLogo;
  bullets: JourneyBullet[];
  tags: string[];
}

export interface ProjectEntry {
  id: string;
  index: string;
  domain: string;
  href?: string;
  period: string;
  category: string;
  title: string;
  summary: string;
  highlights: string[];
  tags: string[];
  imageSrc: string;
  imageAlt: string;
  metricBadge: string;
  metricSub: string;
}

export interface AiWorkNote {
  id: string;
  index: string;
  title: string;
  description: string;
  metric: string;
  icon: "mic" | "database" | "file-code";
}

export interface SkillItem {
  name: string;
  detail: string;
}

export interface SkillGroup {
  title: string;
  items: SkillItem[];
}

export interface SocialLink {
  label: string;
  href: string;
  note: string;
}

export const PROFILE = {
  name: "Shiwam Yadav",
  subtitle: "Full stack developer, Kolkata",
  availability: "Open to new roles",
  location: "Kolkata",
  currentRole: "Currently senior full stack developer at Klizo Solutions.",
  email: "shiwamyadav264@gmail.com",
  portraitSrc: "/shiwam.jpg",
  portraitAlt: "Shiwam Yadav, looking to the side under warm amber lights",
  heroLede:
    "Three-plus years of shipping React and Next.js products, most recently AI tools: a retrieval pipeline for project docs and a live voice interviewer that answers in under a second.",
  heroStats: [
    { value: "3+ yrs", label: "React, Next.js & full-stack" },
    { value: "60%", label: "Faster loads via RSC & SSR" },
    { value: "700–900ms", label: "Live AI voice latency" },
  ] satisfies HeroStat[],
};

export const NAV_ITEMS: NavItem[] = [
  { id: "top", label: "Hello" },
  { id: "journey", label: "The journey" },
  { id: "projects", label: "Projects" },
  { id: "margins", label: "Margin notes" },
  { id: "hire", label: "Hire me" },
];

export const JOURNEY_ENTRIES: JourneyEntry[] = [
  {
    id: "klizo",
    year: "2026",
    where: "Klizo Solutions",
    period: "Jan 2026 to now",
    title: "Klizo Solutions",
    role: "Senior Full Stack Developer",
    logo: {
      src: "/logos/klizo-k.png",
      alt: "Klizo Solutions logo",
      width: 95,
      height: 95,
      variant: "square",
    },
    bullets: [
      {
        lead: "Built a RAG pipeline",
        rest: " with Node.js, LangChain, vector embeddings and PostgreSQL so project documentation answers with context.",
      },
      {
        lead: "Cut page load time by 60%",
        rest: " (500ms to 200ms) by moving suitable pages from client rendering to React Server Components and SSR in Next.js.",
      },
      {
        lead: "Shipped the React frontend for an AI HR interview assistant",
        rest: " using Deepgram speech-to-text and text-to-speech and Rust voice detection: 700 to 900ms latency, live answer scoring, AI follow-up questions and automated hiring reports.",
      },
      {
        lead: "",
        rest: "Designed the frontend architecture for an AI document generator, with a modular service layer that handles several AI response structures.",
      },
    ],
    tags: [
      "Next.js",
      "React Server Components",
      "LangChain",
      "PostgreSQL",
      "Deepgram",
    ],
  },
  {
    id: "mixnvo",
    year: "2025",
    where: "Mixnvo",
    period: "Jun 2025 to Jan 2026",
    title: "Mixnvo",
    role: "Senior Software Developer",
    logo: {
      src: "/logos/mixnvo.jpg",
      alt: "MixnVo logo",
      width: 117,
      height: 86,
      variant: "square",
    },
    bullets: [
      {
        lead: "Built an AI script analysis module",
        rest: " that pulls voice traits and character profiles out of a script and recommends matching creators from the database.",
      },
      {
        lead: "Created the Creator Profile module",
        rest: " on MongoDB, with uploads to AWS S3 and dynamic retrieval so profiles render smoothly on the frontend.",
      },
    ],
    tags: ["MongoDB", "AWS S3", "NLP", "React"],
  },
  {
    id: "induji",
    year: "2023",
    where: "Induji Technologies",
    period: "Mar 2023 to Jun 2025",
    title: "Induji Technologies",
    role: "Full Stack Developer",
    logo: {
      src: "/logos/induji.png",
      alt: "Induji Technologies logo",
      width: 180,
      height: 180,
      variant: "square",
    },
    bullets: [
      {
        lead: "Moved services to a FastAPI microservices setup:",
        rest: " API responses 25% faster, server load down 30%.",
      },
      {
        lead: "Shipped a feature with Redux",
        rest: " alongside a cross-functional team, lifting performance 20%.",
      },
      {
        lead: "Tuned MySQL queries",
        rest: " to trim page load times by 15%.",
      },
    ],
    tags: ["FastAPI", "Redux", "MySQL", "Next.js"],
  },
  {
    id: "rerf",
    year: "2020",
    where: "Regent Education and Research Foundation",
    period: "Jul 2020 to Jul 2024",
    title: "B.Tech, Computer Science",
    role: "Regent Education and Research Foundation, GPA 8.7 / 10",
    logo: {
      src: "/logos/regent.jpg",
      alt: "Regent Education and Research Foundation logo",
      width: 476,
      height: 420,
      variant: "round",
    },
    bullets: [
      {
        lead: "Led the team that took first place at the college level",
        rest: " in Smart India Hackathon 2022.",
      },
      {
        lead: "Ranked 3771 of 27,558",
        rest: " in LeetCode Weekly Contest 358 (2023).",
      },
    ],
    tags: ["C++", "Python", "Data structures", "System design"],
  },
];

export const PROJECTS: ProjectEntry[] = [
  {
    id: "qwek",
    index: "01",
    domain: "Qwek · AI Workspace",
    period: "2026 · Current",
    category: "Task manager & AI document studio",
    title: "Qwek (Task Manager)",
    summary:
      "A collaborative project and task management workspace built at Klizo, pairing structured rich-text documentation with an embedded AI assistant that clarifies scope and generates project docs in real time.",
    highlights: [
      "Modular frontend service layer handling multi-structured AI responses",
      "Side-by-side rich document editor with live AI assistant workflow",
      "RAG-backed project context powered by Node.js, LangChain & PostgreSQL",
      "Unified views for Summary, All Issues, Board, Documents & Time Logs",
    ],
    tags: ["Next.js", "React", "LangChain", "PostgreSQL", "AI Docs"],
    imageSrc: "/projects/qwek.jpg",
    imageAlt:
      "Qwek task manager interface showing a rich-text project document editor beside a live AI assistant panel",
    metricBadge: "AI Studio",
    metricSub: "Klizo Solutions · RAG & Docs",
  },
  {
    id: "bhimax",
    index: "02",
    domain: "bhimax.com",
    href: "https://bhimax.com",
    period: "Sept 2024 to Jan 2025",
    category: "Crypto exchange",
    title: "Bhimax",
    summary:
      "A microservices crypto exchange: a Next.js frontend talking to FastAPI services, with real-time trading data shared across every module.",
    highlights: [
      "REST APIs that retrieve data 30% faster",
      "OTP login with NextAuth and Prisma",
      "Redux state for live trading and user data",
      "Role-based admin dashboard for users and services",
    ],
    tags: ["Next.js", "FastAPI", "NextAuth", "Redux"],
    imageSrc: "/projects/bhimax.jpg",
    imageAlt:
      "Bhimax crypto exchange landing page showing security shield illustration and live market ticker bar",
    metricBadge: "+30%",
    metricSub: "Faster API retrieval",
  },
  {
    id: "cryptocoinsbazar",
    index: "03",
    domain: "cryptocoinsbazar.com",
    href: "https://cryptocoinsbazar.com/",
    period: "May to Jun 2024",
    category: "Market analytics",
    title: "Crypto Coins Bazar",
    summary:
      "A listing and analytics site for crypto coins, pulling several third-party market APIs into live insight and historical price charts.",
    highlights: [
      "Price trends visualised with Chart.js",
      "Admin panel for users, coin listings and platform data",
      "Built on Next.js, Prisma and MySQL",
    ],
    tags: ["Next.js", "Prisma", "MySQL", "Chart.js"],
    imageSrc: "/projects/cryptocoinsbazar.jpg",
    imageAlt:
      "Crypto Coins Bazar dashboard displaying live prices, market overview sparklines, and Fear & Greed index",
    metricBadge: "Live",
    metricSub: "Multi-API market feeds",
  },
];

export const AI_WORK_NOTES: AiWorkNote[] = [
  {
    id: "hr-assistant",
    index: "01",
    title: "HR interview assistant",
    description:
      "Real-time voice interviews with live scoring and follow-up questions, answering within 700 to 900ms.",
    metric: "Deepgram · Rust VAD",
    icon: "mic",
  },
  {
    id: "rag-docs",
    index: "02",
    title: "Project docs with RAG",
    description:
      "Embeddings in PostgreSQL feed a LangChain pipeline so generated documentation knows the project.",
    metric: "LangChain · pgvector",
    icon: "database",
  },
  {
    id: "doc-gen",
    index: "03",
    title: "Document generation flow",
    description:
      "A frontend service layer that handles multi-structured AI responses without breaking the page.",
    metric: "Modular schema layer",
    icon: "file-code",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Toolbox",
    items: [
      { name: "React.js, Next.js", detail: "App Router, RSC, SSR" },
      { name: "TypeScript, JavaScript", detail: "Daily drivers" },
      { name: "Tailwind, Bootstrap, Redux", detail: "UI and state" },
      {
        name: "Node.js, FastAPI, Python",
        detail: "Backend when the product needs it",
      },
    ],
  },
  {
    title: "Also comfortable with",
    items: [
      { name: "LangChain and vector search", detail: "RAG pipelines" },
      { name: "MySQL, PostgreSQL, MongoDB", detail: "Data layers" },
      { name: "System design and OOP", detail: "C++ and Python from college" },
      { name: "AWS S3", detail: "File storage and delivery" },
    ],
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/shiwam-yadav-532a04225/",
    note: "Career & messages",
  },
  {
    label: "GitHub",
    href: "https://github.com/shiwam18/",
    note: "Code & experiments",
  },
  {
    label: "LeetCode contest rank",
    href: "https://leetcode.com/contest/weekly-contest-358/",
    note: "3,771 / 27,558",
  },
];
