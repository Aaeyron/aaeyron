// Single source of truth for all site content.

/** Production URL, used for metadataBase, Open Graph and canonical URLs. */
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://aaeyron.vercel.app";

/** Résumé on Google Drive — every "View résumé" link uses this. Opens in a new tab. */
export const resumeUrl = "https://drive.google.com/file/d/1C_EQw1ex8rhdYWN659CmFdgUbX9H-Qrs/view?usp=sharing";
export const resumeAriaLabel = "View my résumé (opens in a new tab)";

export const profile = {
  name: "Aaron Seth Nagtalon",
  shortName: "Aaron Seth",
  role: "Aspiring Software & AI/ML Engineer",
  location: "Davao City, Philippines",  /** For very tight spots (e.g. photo captions). */
  locationShort: "Davao City, PH",
  email: "aaronseth041@gmail.com",
  phone: { display: "+63 915 660 4726", href: "tel:+639156604726" },
  /** Same number; wa.me needs the international format without "+" or the leading 0. */
  whatsapp: { display: "09156604726", href: "https://wa.me/639156604726" },
  status: "Open to opportunities & collaborations",
  availability: "Open to opportunities & collaborations. Feel free to reach out.",
};

/** About text in Aaron's own wording. Not shown anywhere right now (the About page was removed). */
export const aboutMe = {
  heading: "Hi, I’m Aaron.",
  paragraphs: [
    "I’m a 4th-year Information Technology student at Holy Cross of Davao College in Davao City, Philippines. I like building websites and apps that solve real problems.",
    "I work on web apps, mobile apps, backends, and databases. I care about making software that is simple and easy to use.",
    "I learn best by building. Every project teaches me something new, and I try to do better on the next one.",
  ],
};

/** "Profile" box: two capability areas side by side. Not shown anywhere right now (the About page was removed). */
export const profileCapabilities = [
  {
    id: "architecture",
    title: "Application Architecture",
    detail: "Web and mobile development. Frontend to database. Building systems that scale.",
  },
  {
    id: "genai",
    title: "Generative AI Systems",
    detail: "LLMs, computer vision, agentic workflows. Integrating intelligence into applications.",
  },
] as const;

export const focus = [
  "Building stronger full-stack projects with clearer structure and real-world use cases.",
  "Improving how I turn product ideas into responsive, accessible interfaces.",
  "Exploring AI-assisted development as a tool for learning, research, and iteration.",
];

/** Main contact links: contact buttons, footer and mobile menu all read from here. */
export type ContactLink = {
  id: "github" | "linkedin" | "email";
  label: string;
  handle: string;
  href: string;
  external: boolean;
  ariaLabel: string;
};

export const contactLinks: ContactLink[] = [
  {
    id: "github",
    label: "GitHub",
    handle: "@Aaeyron",
    href: "https://github.com/Aaeyron",
    external: true,
    ariaLabel: "Open my GitHub profile (opens in a new tab)",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "Aaron Seth Nagtalon",
    href: "https://www.linkedin.com/in/aaron-seth-nagtalon-289769437/",
    external: true,
    ariaLabel: "Open my LinkedIn profile (opens in a new tab)",
  },
  {
    id: "email",
    label: "Email",
    handle: profile.email,
    href: `mailto:${profile.email}`,
    external: false,
    ariaLabel: `Send me an email at ${profile.email}`,
  },
];

/** Social media (footer icons). Separate from the GitHub / LinkedIn / Email contact links. */
export type SocialLink = { id: "facebook" | "instagram" | "tiktok" | "x"; label: string; href: string };

export const socialLinks: SocialLink[] = [
  { id: "facebook", label: "Facebook", href: "https://www.facebook.com/Aaeyronn" },
  { id: "instagram", label: "Instagram", href: "https://www.instagram.com/aaeyron/" },
  { id: "tiktok", label: "TikTok", href: "https://www.tiktok.com/@aaeyron_" },
  { id: "x", label: "X (Twitter)", href: "https://x.com/aaron_seth14842" },
];

export const githubUser = "Aaeyron";

/** This year's highlights, shown first. Only the details Aaron provided — nothing is deployed. */
export type SelectedProject = {
  slug: string;
  title: string;
  label?: string;
  category: string;
  description: string;
  badges: string[];
  /** Only set when a real public repo exists. */
  repo?: string;
  /** Optional screenshot. Put it in /public/images and set { src, alt }; leave unset for the text-only card. */
  image?: { src: string; alt: string };
};

export const selectedProjects: SelectedProject[] = [
  {
    slug: "mg-sakura-learning-platform",
    title: "MG Sakura Learning Platform",
    category: "Centralized learning & student management platform",
    description:
      "A centralized learning and student management platform for MG Sakura Technical Institute, built for Filipinos who want to learn the Japanese language.",
    badges: ["In progress"],
    repo: "https://github.com/Aaeyron/mg-sakura-learning-platform",
  },
  {
    slug: "tactilelens",
    title: "TactileLens",
    label: "Capstone project",
    category: "AI-assisted mobile app / Accessibility",
    description:
      "A capstone project developing an AI-assisted mobile app that recognizes printed English text and General Algebra expressions, then converts them into digital text, UEB, and Nemeth Braille, built for teachers who handle visually impaired students.",
    badges: ["Capstone", "In progress"],
    repo: "https://github.com/Aaeyron/TactileLens",
  },
  {
    slug: "jm-learning-hub",
    title: "JM Learning Hub",
    category: "Full-Stack Educational Web Platform / Tutoring Booking & E-Commerce System",
    description:
      "A tutoring services and learning materials platform that combines service booking, e-commerce, an admin dashboard, and a learning platform.",
    badges: ["In development"],
  },
];

/**
 * Home page "Tech Stack". Add items or groups here.
 * `icon` is a react-icons/si name (mapped in app/components/home/TechStack.tsx);
 * leave it out for items without a logo and only the name is shown.
 */
export type TechItem = { name: string; icon?: string };
export type TechGroup = { group: string; items: TechItem[] };

export const techStack: TechGroup[] = [
  {
    group: "Languages",
    items: [
      { name: "Python", icon: "SiPython" },
      { name: "TypeScript", icon: "SiTypescript" },
      { name: "JavaScript", icon: "SiJavascript" },
      { name: "Dart", icon: "SiDart" },
      { name: "Kotlin", icon: "SiKotlin" },
      { name: "C++", icon: "SiCplusplus" },
      { name: "PHP", icon: "SiPhp" },
      { name: "HTML", icon: "SiHtml5" },
      { name: "CSS", icon: "SiCss3" },
    ],
  },
  {
    group: "Frontend & Mobile",
    items: [
      { name: "React", icon: "SiReact" },
      { name: "Next.js", icon: "SiNextdotjs" },
      { name: "Tailwind CSS", icon: "SiTailwindcss" },
      { name: "Flutter", icon: "SiFlutter" },
    ],
  },
  {
    group: "Backend",
    items: [
      { name: "Django", icon: "SiDjango" },
      { name: "FastAPI", icon: "SiFastapi" },
      { name: "Node.js", icon: "SiNodedotjs" },
      { name: "Vercel Serverless", icon: "SiVercel" },
      { name: "REST APIs" },
    ],
  },
  {
    group: "Databases",
    items: [
      { name: "PostgreSQL", icon: "SiPostgresql" },
      { name: "MySQL", icon: "SiMysql" },
      { name: "Supabase", icon: "SiSupabase" },
      { name: "PL/pgSQL" },
    ],
  },
  {
    group: "AI & Machine Learning",
    items: [
      { name: "Gemini API", icon: "SiGooglegemini" },
      { name: "LangChain", icon: "SiLangchain" },
      { name: "OpenRouter" },
      { name: "Prompt Engineering" },
      { name: "TensorFlow", icon: "SiTensorflow" },
      { name: "scikit-learn", icon: "SiScikitlearn" },
      { name: "Hugging Face Transformers", icon: "SiHuggingface" },
      { name: "NLTK" },
    ],
  },
  {
    group: "Data & Documents",
    items: [
      { name: "Pandas", icon: "SiPandas" },
      { name: "PyMuPDF" },
      { name: "pdf.js" },
      { name: "Tesseract.js" },
    ],
  },
  {
    group: "Tools & Deployment",
    items: [
      { name: "Git", icon: "SiGit" },
      { name: "GitHub", icon: "SiGithub" },
      { name: "pytest", icon: "SiPytest" },
      { name: "Postman", icon: "SiPostman" },
      { name: "Vercel", icon: "SiVercel" },
      { name: "CMake", icon: "SiCmake" },
    ],
  },
  {
    group: "Design",
    items: [
      { name: "UI/UX Design" },
      { name: "Figma", icon: "SiFigma" },
      { name: "Canva", icon: "SiCanva" },
    ],
  },
];

// Certifications shown on the site (home + /certificates), in display order.
// Event certificates (GDG Certificate.png, Cyber Hygiene Cert.png)
// stay in /public/images but are intentionally not displayed.
/**
 * Certificates: one list used by the home "Skills, certified" section, the Experience page and
 * /certificates. Images are shown on the cards (no click-to-enlarge). Add more entries here.
 */
export type Certificate = {
  id: string;
  title: string;
  issuer: string;
  /** Human-readable issue date, e.g. "October 7, 2026". */
  date: string;
  /** Machine-readable issue date, used for <time> and newest-first sorting. */
  dateIso: string;
  image: string;
  alt: string;
  description?: string;
  /** Public verification link. Leave unset until there is a real one. */
  credentialUrl?: string;
  /** Shows a "Final project" note on the card. */
  finalProject?: boolean;
  /** Tag above the title. Defaults to "Completed" (courses); awards set their own. */
  tag?: string;
  /** Text of the credentialUrl link. Defaults to "Verify credential". */
  credentialLabel?: string;
  /** Your role, shown as a mono line under the description. */
  role?: string;
  /** Extra links next to the credential link (e.g. the project's live site and code). */
  links?: { label: string; href: string }[];
  /** Shown only on /certificates, not in the home "Skills, certified" section. */
  certificatesPageOnly?: boolean;
  /** Extra content for the details page (/certificates/<id>), below the certificate card. */
  details?: CertificateDetails;
};

export type CertificateDetails = {
  /** Key numbers, shown in one card (2–4 work best). */
  stats?: { value: string; label: string }[];
  /** Tools and topics, shown as labels. */
  skills?: string[];
  /** Numbered sections, each a title and a bullet list. */
  sections?: { title: string; items: ProductBullet[] }[];
};

export const certifications: Certificate[] = [
  {
    id: "ds4-hackathon",
    title: "Overall Champion, Davao Student Startup Summit 4: Hackathon Edition",
    issuer: "DICE · Davao Interschool Computer Enthusiasts",
    date: "November 15, 2026",
    dateIso: "2026-11-15",
    tag: "Overall champion",
    certificatesPageOnly: true,
    image: "/images/hackathon-champion.png",
    credentialUrl:
      "https://www.facebook.com/dice.dvo/posts/pfbid0HyD3XXWBrFy1wdcjAfbk3CYLxqN5wrh3jsynQyuLZPpTfSoPB7BQTx43LwQ3Vyxjl",
    credentialLabel: "DICE announcement",
    links: [
      { label: "Live site", href: "https://plan-trace-gov.vercel.app/" },
      { label: "GitHub", href: "https://github.com/Hanseooo/PlanTrace" },
    ],
    alt: "Overall Champion certificate from DICE for the Davao Student Startup Summit 4: Hackathon Edition, 2026 Davao Startup Week",
    description:
      "Our team of three fourth-year BSIT students from Holy Cross of Davao College won Overall Champion at DS4 with PlanTrace, an AI-assisted plan consistency checker that helps local government units find inconsistencies, spot potential project conflicts, and improve coordination across development plans. On the build, I worked on the LLM layer (Gemini with an OpenRouter fallback and caching), PDF upload and extraction with retry, the editable PPA review table with a source panel that highlights each PPA in the page text, and the seed data and planted-findings answer key we tested against.",
    role: "Co-developer · Documentation · Project pitching · Research and architecture",
    details: {
      stats: [
        { value: "Overall", label: "Champion of DS4: Hackathon Edition" },
        { value: "3", label: "Fourth-year BSIT students on the team" },
        { value: "4", label: "Consistency checks PlanTrace runs across plans" },
      ],
      skills: ["Next.js", "TypeScript", "FastAPI", "Python", "PostgreSQL", "PyMuPDF", "LangChain", "Gemini", "OpenRouter"],
      sections: [
        {
          title: "The problem",
          items: [
            "A city’s plans (CLUP, CDP, LDIP, AIP, LDRRMP, LCCAP) should connect, but offices often write them separately, so the same project can appear twice, lose its parent plan, or land in a zone that forbids it.",
            "PlanTrace reads the uploaded plans, extracts every program, project and activity (PPA) into one table for a planner to confirm, then checks the plans against each other.",
          ],
        },
        {
          title: "What PlanTrace checks",
          items: [
            { lead: "Duplicate:", text: "the same project in two plans, often with different costs or years." },
            { lead: "Orphan:", text: "an AIP or LDIP project with no parent in the CDP." },
            { lead: "CCC pair:", text: "the Conflict-Compatibility-Complementarity test, pre-filled as a matrix with Excel export." },
            { lead: "Zone conflict:", text: "a project in a land use or hazard zone that forbids it." },
            "Each finding shows a reason and the source page, and a person confirms or rejects it.",
          ],
        },
        {
          title: "What I built",
          items: [
            { lead: "Seed data:", text: "a fictional city source, its plan PDFs and a seed command, plus planted findings and an answer key to test the checks against." },
            { lead: "LLM layer:", text: "Gemini with an OpenRouter fallback and a response cache." },
            { lead: "Upload and extraction:", text: "the upload form, plan status page, and a retry endpoint with its Retry UI, with the endpoint tests written first." },
            { lead: "API:", text: "GET /plans from the database with CI and smoke-test wiring, and the GET /barangays and GET /pages/{id} contract." },
            { lead: "PPA review:", text: "editable cells, add row, delete with confirmation, and confirm plan, backed by real database writes." },
            { lead: "Source panel:", text: "shows the plan page next to the table and highlights the selected PPA in the page text." },
            { lead: "UI polish:", text: "readability fixes and clearer guidance for first-time users." },
          ],
        },
        {
          title: "My role",
          items: [
            { lead: "Co-developer:", text: "built features alongside my teammates across the API and the web app, listed under What I built." },
            { lead: "Documentation:", text: "the written specs and roadmap the team built from, kept up to date as each build slice closed." },
            { lead: "Research and architecture:", text: "shaping the problem research into the system design, the data model and the API contract." },
            { lead: "Project pitching:", text: "presenting PlanTrace to the judges." },
          ],
        },
      ],
    },
  },
  {
    id: "codechum",
    title: "CodeChum Certificate",
    issuer: "CodeChum Academy",
    date: "May 18, 2025",
    dateIso: "2025-05-18",
    image: "/images/Certificate1.png",
    credentialUrl: "https://hcdc.codechum.com/certificates/11063",
    alt: "CodeChum Academy certificate",
    description:
      "Completed Information Management through CodeChum, earning a total score of 1069/1130. This certificate recognizes my completion of the course’s MySQL-based learning activities and assessments.",
    details: {
      stats: [
        { value: "1069", label: "Total score, out of 1130" },
        { value: "94.6%", label: "Of all available points" },
      ],
      skills: ["MySQL", "SQL", "Information Management"],
      sections: [
        {
          title: "What it covered",
          items: [
            "Information Management at Holy Cross of Davao College, taken through CodeChum’s graded platform.",
            "MySQL-based learning activities and assessments, each checked automatically for correct results.",
          ],
        },
      ],
    },
  },
  {
    id: "cs50-ai",
    title: "CS50’s Introduction to Artificial Intelligence with Python",
    issuer: "Harvard University · CS50",
    date: "October 3, 2026",
    dateIso: "2026-10-03",
    finalProject: true,
    image: "/images/Certificate 2.png",
    credentialUrl: "https://certificates.cs50.io/f6099366-f074-40a8-9d1b-13bc8e4a362d.pdf?size=letter",
    alt: "CS50 certificate awarded to Aaron Seth Nagtalon for completing Introduction to Artificial Intelligence with Python, including twelve projects, in 2026",
    description:
      "Completed all 12 hands-on projects covering search, knowledge representation, probability, optimization, machine learning, neural networks, computer vision, and natural language processing. Built AI systems in Python, from Bayesian inference and game AI to traffic sign classification, sentence parsing, and BERT attention visualization. This journey strengthened my problem-solving, testing, and debugging skills, and my understanding of how AI systems work beyond using existing tools or APIs.",
    details: {
      stats: [
        { value: "12", label: "Projects completed" },
        { value: "7", label: "Topics, from search to language" },
      ],
      skills: ["Python", "TensorFlow", "scikit-learn", "NLTK", "Transformers"],
      sections: [
        {
          title: "Search and knowledge",
          items: [
            { lead: "Degrees:", text: "finds the shortest chain of shared movies between two actors with breadth-first search." },
            { lead: "Tic-Tac-Toe:", text: "an AI that plays optimally with minimax." },
            { lead: "Knights:", text: "solves logic puzzles with propositional logic and model checking." },
            { lead: "Minesweeper:", text: "an AI that infers which cells are safe from what it knows so far." },
          ],
        },
        {
          title: "Uncertainty and optimization",
          items: [
            { lead: "PageRank:", text: "ranks web pages by sampling and by iterating the PageRank formula." },
            { lead: "Heredity:", text: "infers who carries a gene with a Bayesian network." },
            { lead: "Crossword:", text: "fills a crossword as a constraint satisfaction problem with backtracking and arc consistency." },
          ],
        },
        {
          title: "Learning and neural networks",
          items: [
            { lead: "Shopping:", text: "predicts whether a visitor will buy, using k-nearest neighbors." },
            { lead: "Nim:", text: "an AI that teaches itself the game with Q-learning." },
            { lead: "Traffic:", text: "a convolutional neural network in TensorFlow that classifies traffic signs." },
          ],
        },
        {
          title: "Language",
          items: [
            { lead: "Parser:", text: "parses sentences with a context-free grammar and pulls out noun phrases." },
            { lead: "Attention:", text: "predicts masked words with BERT and draws its attention patterns." },
          ],
        },
      ],
    },
  },
  {
    id: "cs50-python",
    title: "CS50’s Introduction to Programming with Python",
    issuer: "Harvard University · CS50P",
    date: "October 7, 2026",
    dateIso: "2026-10-07",
    finalProject: true,
    image: "/images/Certificate3.png",
    credentialUrl: "https://certificates.cs50.io/d68a6b9c-467a-496d-8ea1-4c2be6a093fc.pdf?size=letter",
    alt: "CS50 certificate awarded to Aaron Seth Nagtalon for completing Introduction to Programming with Python, including nine problem sets and one final project, in 2026",
    description:
      "Completed all nine problem sets and a final project covering functions, conditionals, loops, exceptions, libraries, unit testing, file I/O, regular expressions, and object-oriented programming. Built Python command-line programs working with APIs and files, then developed DataLens, a CSV dataset analyzer using Pandas with pytest tests for dataset summaries, column statistics, validation, and error handling. This journey strengthened my problem-solving, modular programming, testing, and debugging skills, and my ability to turn raw data into useful insights.",
    details: {
      stats: [
        { value: "9", label: "Problem sets completed" },
        { value: "1", label: "Final project: DataLens" },
      ],
      skills: ["Python", "Pandas", "pytest", "Regular expressions", "OOP"],
      sections: [
        {
          title: "Problem sets",
          items: [
            "Functions and variables, conditionals, and loops.",
            "Exceptions, libraries and working with APIs.",
            "Unit tests with pytest.",
            "File I/O, regular expressions, and object-oriented programming.",
          ],
        },
        {
          title: "Final project: DataLens",
          items: [
            "A command-line CSV dataset analyzer built with Pandas.",
            { lead: "Features:", text: "dataset summaries, column statistics, validation, and clear error handling for bad input." },
            { lead: "Tests:", text: "pytest tests covering the summaries, statistics, validation and error cases." },
          ],
        },
        {
          title: "What I took from it",
          items: [
            "Breaking programs into small, testable functions.",
            "Testing and debugging habits I now use in every project.",
            "Turning raw data into useful insights.",
          ],
        },
      ],
    },
  },
];

/** "Currently working on" copy (Aaron's wording). Not shown anywhere right now. */
export const currentWork = {
  featured: {
    slug: "tactilelens",
    lead: "TactileLens, my capstone project.",
    description:
      "An AI-assisted mobile app that recognizes printed English text and General Algebra expressions and converts them into digital text, UEB, and Nemeth Braille, for teachers who handle visually impaired students.",
  },
  also: ["mg-sakura-learning-platform", "jm-learning-hub"],
};

/** A bullet in a product detail group: plain text, or a bold lead-in followed by text. */
export type ProductBullet = string | { lead: string; text: string };

/**
 * A product built during an internship: a short summary in its internship card on Experience,
 * and the full write-up on its own page at /experience/<slug>.
 */
export type InternshipProduct = {
  slug: string;
  title: string;
  /** Page heading: `titleHighlight` (accent colour) followed by `titleTail`. */
  titleHighlight: string;
  titleTail: string;
  tagline: string;
  /** `title` split into the two lines shown on the Experience card (joined, they equal `title`). */
  titleLines: [string, string];
  /** Short version for the Experience card: two-line overview and four chips. */
  summary: string;
  summaryStack: string[];
  links: { live: string; code: string };
  overview: string;
  startingPoint: string;
  stats: { value: string; label: string }[];
  stack: string[];
  /** Numbered detail sections (01–07) on the product page; `id` is the section anchor. */
  groups: { id: string; title: string; items: ProductBullet[] }[];
  footnotes: string[];
  /** Optional screenshots (files in /public). Not rendered yet; add entries when images exist. */
  screenshots: { src: string; alt: string; caption?: string }[];
};

/** First product from the Apno AI internship. Only facts Aaron provided. */
export const aiCareerCopilot: InternshipProduct = {
  slug: "ai-career-copilot",
  title: "AI Career Copilot: LLM Resume Analyzer",
  titleHighlight: "AI Career Copilot",
  titleTail: ": LLM Resume Analyzer",
  titleLines: ["AI Career", "Copilot: LLM Resume Analyzer"],
  tagline: "Built during my AI/ML internship at Apno AI (Oct 2026)",
  summary:
    "A web app that compares a resume against a job description and returns an ATS-style match score, matched and missing keywords, strengths, specific rewrite suggestions, and projects to close skill gaps.",
  summaryStack: ["Gemini API", "Vercel Serverless", "Prompt Engineering", "pdf.js"],
  links: {
    live: "https://ai-career-copilot-aaeyron.vercel.app",
    code: "https://github.com/Aaeyron/AI-Career-Copilot",
  },
  overview:
    "A web app that compares a resume against a job description and returns an ATS-style match score, matched and missing keywords, strengths, specific rewrite suggestions, and projects to close skill gaps. It’s aimed at students and fresh graduates applying to software, data, and AI/ML roles.",
  startingPoint:
    "The internship starter was a single HTML file with the API key exposed in the browser and one basic prompt. I turned it into a secured, tested, deployed product.",
  stats: [
    { value: "7 / 7", label: "scored test pairings landed in their expected range" },
    { value: "26", label: "automated API checks" },
    { value: "77", label: "automated UI checks" },
  ],
  stack: [
    "HTML, CSS, JavaScript",
    "Node.js serverless on Vercel",
    "Google Gemini API (gemini-3.5-flash)",
    "pdf.js",
    "Tesseract.js",
    "localStorage",
    "Git and GitHub",
    "PowerShell",
  ],
  groups: [
    {
      id: "security",
      title: "Security and architecture",
      items: [
        "Moved the Gemini API key out of the browser into a Vercel serverless function (Node.js), so it exists only as an environment variable.",
        "Sent the key in a request header (not the URL) and kept it out of logs.",
        "Escaped all AI and user text before rendering, to prevent XSS.",
        "Added input limits and prompt-injection defenses: user text is wrapped in tags and treated as data.",
        { lead: "Handled secrets properly:", text: ".gitignore, a placeholder .env.example, and a pre-commit scan." },
      ],
    },
    {
      id: "llm",
      title: "LLM and prompt engineering",
      items: [
        { lead: "Prompt structure:", text: "role, task, scoring rubric with calibration bands, format, rules, and one few-shot example." },
        "Structured output with Gemini’s responseSchema and JSON mode, which removed malformed-JSON failures.",
        "A server-side check that moves any “missing” keyword actually present in the resume back to “matched”.",
        "Versioned prompts (v1, v2, and a v3 I tested and reverted when it measured no better), all logged in PROMPT_LOG.md.",
      ],
    },
    {
      id: "reliability",
      title: "Reliability",
      items: [
        "Diagnosed a production failure (a retired model returning 404) by testing candidate models with the real key.",
        "Moved to gemini-3.5-flash with an automatic fallback to gemini-3.1-flash-lite on 503, 429, or 404.",
        "Added a 45-second timeout, correct Gemini 3 thinking settings, and logging of status and error messages.",
      ],
    },
    {
      id: "evaluation",
      title: "Evaluation",
      items: [
        "Wrote a test plan with 5 fictional resumes, 2 job descriptions, and 7 scored pairings with expected ranges.",
        "Every v2 score landed in its expected range, and the ordering held (strong candidate > fresh grad > weak and non-tech resumes).",
        { lead: "Edge tests:", text: "a prompt-injection resume was ignored, an XSS payload was not executed, and a recipe pasted as a resume scored 0." },
        { lead: "Automated tests:", text: "26 API checks and 77 UI checks, plus a real end-to-end script." },
      ],
    },
    {
      id: "features",
      title: "Features",
      items: [
        {
          lead: "PDF resume upload:",
          text: "client-side with pdf.js. It joins wrapped lines, normalizes bullets, reads two-column layouts, and gives friendly errors for scanned, password-protected, renamed, and oversized files.",
        },
        {
          lead: "Job description screenshot upload:",
          text: "in-browser OCR with Tesseract.js, with drag-and-drop and paste. Large images are scaled down, dark-mode screenshots are inverted, and low-confidence text gets a warning. Nothing is sent to a server.",
        },
        {
          lead: "Saved history:",
          text: "the last 10 results in localStorage, reopened with no API call. It stores results and a label, not the resume text.",
        },
        {
          lead: "UI:",
          text: "aligned layout, 44px mobile tap targets, and an accessible inline SVG icon set in place of emoji, with a test that fails if an emoji comes back.",
        },
      ],
    },
    {
      id: "learned",
      title: "What I learned",
      items: [
        { lead: "Prompt changes need measurement.", text: "My v3 prompt looked reasonable but did no better than v2, so I reverted it." },
        { lead: "Model names go stale.", text: "Production broke because a model was retired, which is why I added a fallback and logging." },
        { lead: "Secrets belong on the server.", text: "Anything in browser code is public." },
        { lead: "Free-tier limits are a design constraint.", text: "The main model allows about 20 requests a day, which shaped the fallback design." },
      ],
    },
    {
      id: "limitations",
      title: "Known limitations",
      items: [
        "Some rewrite suggestions can add details not in the resume. I measured this, and a stricter prompt did not fix it. A server-side check would be the next step.",
        "“Or” requirements (AWS or GCP or Azure) are counted as missing.",
        "OCR accuracy depends on image quality, and PDFs with 3+ columns aren’t perfectly cleaned.",
      ],
    },
  ],
  footnotes: [
    "The live demo runs on the free Gemini tier, so a response may be slow or use the fallback model.",
    "Built with AI-assisted development; I designed the prompts, ran the evaluation, and made the deployment decisions.",
  ],
  screenshots: [],
};

/** Experience entries. Only details Aaron provided. */
export const experience = [
  {
    role: "AI/ML Engineer Intern",
    company: "Apno AI",
    companyNote: "A Government of India registered MSME enterprise.",
    type: "Internship",
    start: { label: "October 1, 2026", iso: "2026-10-01" },
    /** Products built during this internship (featured under the card on Experience). */
    builtDuring: [aiCareerCopilot],
  },
];

/** Tech events and community meetups (plain text — no certificates shown). */
export const techEvents = [
  { title: "Build With AI: Davao", org: "GDG Davao" },
  { title: "AWS Community Day", org: "AWS User Group Davao" },
  { title: "Cyber Hygiene Training", org: "Holy Cross of Davao College · IAES" },
  { title: "DurianPy", org: "Davao Python User Group" },
];

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/stack", label: "Stack" },
  { href: "/certificates", label: "Certificates" },
  { href: "/contact", label: "Contact" },
];

export const isActivePath = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
