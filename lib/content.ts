// Single source of truth for all site content.

/** Production URL, used for metadataBase, Open Graph and canonical URLs. */
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://aaeyron.vercel.app";

/** Résumé PDF in /public: every "View résumé" link uses this. Replace that file to update it. Opens in a new tab. */
export const resumeUrl = "/Aaron-Seth-Nagtalon-Resume.pdf";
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

/** About text in Aaron's own wording, shown on /about (the intro beside the photo). */
export const aboutMe = {
  heading: "Hi, I’m Aaron.",
  paragraphs: [
    "I’m a 4th-year Information Technology student at Holy Cross of Davao College in Davao City, Philippines. I like building websites and apps that solve real problems.",
    "I work on web apps, mobile apps, backends, and databases. I care about making software that is simple and easy to use.",
    "I’m also pursuing my own startup idea, where I currently work as the lead developer and lead marketing. Building it has pushed me to handle both the technical side and how to share a product with the people who need it.",
    "Right now, I’m looking for internships, collaborations and other opportunities where I can contribute and keep learning.",
    "I also want to connect with fellow students who love building things. Whether you want to share ideas, talk about careers and ways to improve, or just be part of a small online group where we can learn and grow together, I’d be happy to connect.",
  ],
};

export type FocusItem = { title: string; text: string; source?: { label: string; href: string } };

/**
 * /about "01 Focus": what I'm focused on. Facts come from the AI Career Copilot case study
 * (Gemini API, prompt structure, versioned prompts) and from aaronIntelligence / aiWorkflow below (agents and skills).
 */
export const aboutFocus: FocusItem[] = [
  {
    title: "Generative AI",
    text: "Building apps on top of large language models. My latest is AI Career Copilot, an LLM resume analyzer that runs on the Gemini API.",
    source: { label: "IBM Think", href: "https://www.ibm.com/think/topics/generative-ai" },
  },
  {
    title: "Prompt engineering",
    text: "Treating a prompt like a spec: a role, the task, a scoring rubric, an output format and rules. I version my prompts and measure them, and I reverted a v3 that did no better than v2.",
    source: {
      label: "OpenAI API Docs",
      href: "https://developers.openai.com/api/docs/guides/prompt-engineering?api-mode=responses",
    },
  },
  {
    title: "Agentic workflow",
    text: "Working with AI agents that plan, build and test in steps, not just answer a single prompt. I use Claude Code and Antigravity with agent skills I made myself, and I make the key decisions and check the work before it ships.",
    source: { label: "IBM Think", href: "https://www.ibm.com/think/topics/agentic-workflows" },
  },
];

/** /about "Also exploring": areas Aaron is still learning, so the copy claims interest, not experience. */
export const aboutExploring = [
  {
    title: "Cloud engineering",
    text: "How apps are hosted, scaled and kept secure in the cloud, so I understand what happens to my code after I deploy it.",
  },
  {
    title: "Networking",
    text: "How devices and servers connect and talk to each other: IP addressing, routing, switching and finding out why a connection fails.",
  },
  {
    title: "Hands-on IT",
    text: "The physical side of the job: assembling and repairing computers, cabling, setting up network equipment and supporting the people who use it.",
  },
];

/**
 * /about intro "What I can do": one paragraph on my capabilities (system planning, execution,
 * prompting and testing) and the main tools I use.
 */
export const aboutCapabilities =
  "I start by planning the system: what it needs to do, how the pieces fit together, and what could go wrong, before any code is written. Then I execute in small, clear steps, making the decisions along the way and keeping the work easy to check and change. I treat prompts like specs, with a clear role, a defined task, examples and a strict output format, and I refine them until the results are consistent. And I test everything, prompts included: I set expected results first, try the edge cases, and only keep a change when it measurably does better. The tools I mainly use are Codex, Antigravity, and Claude Code, along with scite.ai for research and checking papers.";

/** Aaron's own published workflow, shown under "How I work with AI" on /about. */
export const aaronIntelligence = {
  name: "Aaron Intelligence (AI)",
  text: "A set of agent skills I made that takes a one-line idea to a ship-ready web, mobile or AI app: it picks the simplest stack, uses the least AI that works, blocks over-engineering and checks the work before launch. It can also write an entire capstone research paper as a Word document. I use it in Claude Code and Antigravity, and it works with any agentic AI tool that supports agent skills.",
  href: "https://github.com/Aaeyron/Aaron-Intelligence",
};

/**
 * /about "02 How I work with AI": the tools I use, grouped by the stage of the work, with what
 * I use each one for (Aaron's roles; Grok, GitHub Copilot and GitHub descriptions added).
 */
export type AiTool = { name: string; use: string; href: string };
export const aiWorkflow: { stage: string; tools: AiTool[] }[] = [
  {
    stage: "Think",
    tools: [
      { name: "ChatGPT", use: "Brainstorming ideas and working out how to implement them.", href: "https://chatgpt.com" },
      { name: "Grok", use: "Research on current topics, since it searches the web and X in real time, and step-by-step reasoning.", href: "https://grok.com" },
    ],
  },
  {
    stage: "Design",
    tools: [{ name: "Codex", use: "Designing, and gathering references before I build.", href: "https://openai.com/index/codex" }],
  },
  {
    stage: "Build",
    tools: [
      { name: "Claude Code", use: "Execution: carrying out the work in the codebase and helping me make the decisions along the way.", href: "https://claude.com/code" },
      { name: "GitHub Copilot", use: "Inline code suggestions and quick help while I type in the editor.", href: "https://github.com/features/copilot" },
      { name: "Antigravity", use: "Extra automated workflows: agents that carry out multi-step tasks across the editor, terminal and browser.", href: "https://antigravity.google" },
    ],
  },
  {
    stage: "Research",
    tools: [
      { name: "Gemini", use: "Deep research: long, sourced write-ups on a topic.", href: "https://gemini.google.com" },
      { name: "scite.ai", use: "Deep research on papers: how a study has been cited, and whether later work supports or contrasts it.", href: "https://scite.ai" },
    ],
  },
  {
    stage: "Ship",
    tools: [{ name: "GitHub", use: "Where my code lives: version history, branches and pull requests, and the projects I share.", href: "https://github.com" }],
  },
];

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
    href: "https://www.linkedin.com/in/aaeyron/",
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
export type SocialLink = { id: "facebook" | "instagram" | "tiktok" | "x" | "discord" | "youtube"; label: string; href: string };

export const socialLinks: SocialLink[] = [
  { id: "facebook", label: "Facebook", href: "https://www.facebook.com/Aaeyronn" },
  { id: "instagram", label: "Instagram", href: "https://www.instagram.com/aaeyron/" },
  { id: "tiktok", label: "TikTok", href: "https://www.tiktok.com/@aaeyron_" },
  { id: "x", label: "X (Twitter)", href: "https://x.com/aaron_seth14842" },
  { id: "discord", label: "Discord", href: "https://discordapp.com/users/492283894402514952" },
  { id: "youtube", label: "YouTube", href: "https://www.youtube.com/@aaronsethnagtalon" },
];

export const githubUser = "Aaeyron";

/** This year's highlights, shown first. Only the details Aaron provided. */
export type SelectedProject = {
  slug: string;
  title: string;
  label?: string;
  category: string;
  description: string;
  badges: string[];
  /** Only set when a real public repo exists. */
  repo?: string;
  /** Public website link, only when Aaron supplies one. */
  live?: string;
  /** Optional screenshot. Put it in /public/images and set { src, alt }; leave unset for the text-only card. */
  image?: { src: string; alt: string };
  /** Set when the project has its own page at /projects/<slug> (adds a "View details" link). */
  hasDetails?: boolean;
};

export const selectedProjects: SelectedProject[] = [
  {
    slug: "tactilelens",
    title: "TactileLens",
    label: "Capstone project",
    category: "AI-assisted Android app / Accessibility",
    description:
      "An Android app that helps Braille teachers turn printed lessons into Braille. It reads English text with Unified English Braille (UEB) and general-algebra math with the Nemeth Code, online with a large vision-language model or fully offline with fine-tuned models on the phone.",
    badges: ["Completed"],
    repo: "https://github.com/Aaeyron/TactileLens",
    live: "https://tactile-lens-website.vercel.app/",
    image: {
      src: "/images/projects/tactilelens-cover.png",
      alt: "TactileLens preview: the headline “From printed algebra to Braille, in one photo” next to two phones showing a scan result with recognized text and its Braille",
    },
    hasDetails: true,
  },
];

/** A numbered section on a project page: optional intro sentence, then bullets. */
export type ProjectSection = { id: string; title: string; intro?: string; items: ProductBullet[] };

/** Full write-up for a project page (/projects/<slug>). */
export type ProjectCaseStudy = {
  slug: string;
  tagline: string;
  overview: string;
  /** Short callout under the overview. */
  goal: string;
  stats: { value: string; label: string }[];
  /** Languages and the main tools, shown as labels. */
  stack: string[];
  sections: ProjectSection[];
  footnotes: string[];
};

/** TactileLens (capstone). Source: the TactileLens team's PORTFOLIO_CONTENT.md. */
export const tactileLens: ProjectCaseStudy = {
  slug: "tactilelens",
  tagline: "Capstone project · 2026 · AI · Accessibility · Math Braille",
  overview:
    "TactileLens is an Android app that helps Braille teachers (teachers of visually impaired students) turn printed lessons into Braille. The teacher takes a photo of a worksheet. The app reads the English text, the math and the tables, then gives back Unified English Braille (UEB) for words and the Nemeth Code for math, focused on general algebra.",
  goal:
    "Save teachers the slow, specialized work of transcribing math into Braille by hand, and stay safe: anything the app is unsure of is held for the teacher to check, never guessed.",
  stats: [
    { value: "~94%", label: "of formulas read correctly offline on held-back camera photos, with none wrong (the rest held for review)" },
    { value: "5", label: "AI models running fully offline on the phone" },
    { value: "8", label: "general-algebra topics the data, training and tests are built around" },
  ],
  stack: ["Flutter", "Kotlin", "Python", "FastAPI", "Node.js", "PostgreSQL", "Supabase", "ONNX Runtime", "PaddleOCR", "Liblouis", "Docker"],
  sections: [
    {
      id: "braille",
      title: "Braille coverage and scope",
      items: [
        { lead: "UEB Grade 1:", text: "uncontracted text, every letter spelled out." },
        { lead: "UEB Grade 2:", text: "contracted text." },
        { lead: "Nemeth Code:", text: "math, focused on general algebra." },
        {
          lead: "8 algebra topics:",
          text: "linear equations, inequalities, polynomials, exponents, radicals, fractions, functions and quadratic equations.",
        },
      ],
    },
    {
      id: "architecture",
      title: "How it works",
      items: [
        { lead: "Mobile app (Flutter + Kotlin):", text: "the teacher’s app, with an offline engine that runs five AI models on the phone (ONNX Runtime) and makes Braille with Liblouis." },
        { lead: "Backend API (Node.js + Express):", text: "accounts, History, Materials and fair-use limits, with PostgreSQL on Supabase." },
        { lead: "AI service (Python + FastAPI):", text: "reads page photos with PaddleOCR-VL-1.6 and turns them into UEB and Nemeth with Liblouis." },
        { lead: "Online or offline:", text: "signed-in users scan online for the best accuracy; guests scan fully offline, and their scans never leave the phone." },
      ],
    },
    {
      id: "features",
      title: "Features",
      items: [
        { lead: "Scan:", text: "in-app camera with a guide frame, or a gallery photo, then crop." },
        { lead: "Braille result:", text: "Braille next to the recognized text and formulas, with a Braille 1 / Braille 2 switch for text and export to PDF." },
        { lead: "Review holds:", text: "unsure formulas appear as readable text with a short reason instead of possibly wrong Braille." },
        { lead: "History, Materials and accounts:", text: "past scans and lesson folders, synced for accounts and kept on the phone for guests." },
      ],
    },
    {
      id: "machine-learning",
      title: "Machine learning",
      items: [
        { lead: "On the phone:", text: "PP-DocLayoutV3 finds the page layout, PP-OCRv6 reads the text, and PP-FormulaNet_plus-S, fine-tuned on the project’s own data, turns formulas into LaTeX." },
        { lead: "Online:", text: "PaddleOCR-VL-1.6, a large vision-language model, reads whole pages and also labels the training data." },
        { lead: "Training data:", text: "real algebra worksheet photos for all 8 topics, labels from the large model (knowledge distillation), and tens of thousands of generated formula images." },
        { lead: "Safety by agreement:", text: "two fine-tuned models read every formula, and it becomes Braille only when both agree. Otherwise the app re-reads it, then holds it for the teacher." },
      ],
    },
    {
      id: "results",
      title: "What the research showed",
      items: [
        "Fine-tuning on the project’s own photos made the small offline model far better at reading camera photos of algebra than the stock model.",
        "The two-model check greatly cut wrong formulas reaching Braille, while correct results went up.",
        "On held-back camera photos, the offline setup reads about 94% of formulas correctly with no wrong ones; the rest are held for review.",
      ],
    },
    {
      id: "limitations",
      title: "Limitations and next steps",
      items: [
        "The Braille output has not yet been reviewed by a certified Braille expert, so square roots and some Nemeth spacing rules are held and teachers should check results.",
        "Offline reading is weaker than online, especially for harder and multi-line formulas.",
        "Android only for now. Next: expert review, more classroom photos, Braille embossers and displays, and iPhone support.",
      ],
    },
  ],
  footnotes: [
    "Accuracy figures were measured on a PC with the app’s models; confirmation on a phone is pending.",
    "TactileLens is a capstone project. The Braille output has not yet been reviewed by a certified Braille expert.",
  ],
};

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
    image: "/images/certificates/hackathon-champion.png",
    credentialUrl:
      "https://www.facebook.com/dice.dvo/posts/pfbid0HyD3XXWBrFy1wdcjAfbk3CYLxqN5wrh3jsynQyuLZPpTfSoPB7BQTx43LwQ3Vyxjl",
    credentialLabel: "DICE announcement",
    links: [
      { label: "Live site", href: "https://plan-trace-gov.vercel.app/" },
      { label: "GitHub", href: "https://github.com/Hanseooo/PlanTrace" },
    ],
    alt: "Overall Champion certificate from DICE for the Davao Student Startup Summit 4: Hackathon Edition, 2026 Davao Startup Week",
    description:
      "Our team of three fourth-year BSIT students from Holy Cross of Davao College won Overall Champion at DS4 with PlanTrace, an AI-assisted plan consistency checker that helps local government units find inconsistencies, spot potential project conflicts, and improve coordination across development plans. My teammates were Hans Amoguis (Developer) and Catherine Arnado (Pitching), and I handled video demonstration and documentation.",
    role: "Documentation · Video demo presentation",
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
          title: "The team",
          items: [
            { lead: "Hans Amoguis:", text: "Developer." },
            { lead: "Catherine Arnado:", text: "Pitching." },
            { lead: "Aaron Seth Nagtalon:", text: "Video demonstration and documentation." },
          ],
        },
        {
          title: "My role",
          items: [
            { lead: "Documentation:", text: "prepared the written documentation for PlanTrace." },
            { lead: "Video demo presentation:", text: "created and presented the video demonstration of PlanTrace." },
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
    image: "/images/certificates/certificate-1.png",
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
    image: "/images/certificates/certificate-2.png",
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
    image: "/images/certificates/certificate-3.png",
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
  also: [] as string[],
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
  /** Short points for the Experience page. */
  points: string[];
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
  points: [
    "Scores a resume against a job description and suggests specific rewrites",
    "API key kept on the server, with defenses against prompt injection and XSS",
    "Covered by 26 automated API checks and 77 UI checks",
  ],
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

/**
 * Hackathons on Experience, in Aaron's order. The 20,000 participants figure is Aaron's; the Alchemia
 * details come from its README.
 */
export type Hackathon = {
  id: string;
  title: string;
  /** For the jump list on Experience. */
  shortTitle: string;
  result: string;
  date: string;
  summary: string;
  project: { name: string; points: string[]; stack: string[] };
  /** Internal links open in place; external ones in a new tab. */
  link: { label: string; href: string; external: boolean };
};

export const hackathons: Hackathon[] = [
  {
    id: "dice",
    title: "Davao Student Startup Summit 4: Hackathon Edition",
    shortTitle: "DICE hackathon",
    result: "Overall Champion",
    date: "November 15, 2026",
    summary:
      "Organized by DICE (Davao Interschool Computer Enthusiasts). I competed in a team of three with Hans Amoguis (Developer) and Catherine Arnado (Pitching).",
    project: {
      name: "PlanTrace",
      points: [
        "Helps local governments find duplicate and conflicting projects across their plans",
        "Team: Hans Amoguis (Developer), Catherine Arnado (Pitching), and Aaron Seth Nagtalon (Video demonstration and documentation)",
        "My role: documentation and video demo presentation",
      ],
      stack: ["Next.js", "FastAPI", "PostgreSQL", "Gemini"],
    },
    link: { label: "View hackathon details", href: "/certificates/ds4-hackathon", external: false },
  },
  {
    id: "meta",
    title: "Meta AI Global Hackathon 2026",
    shortTitle: "Meta AI Global Hackathon",
    result: "Participant",
    date: "Oct – Nov 2026",
    summary: "A global hackathon with 20,000 participants from around the world. I joined with a solo entry.",
    project: {
      name: "Alchemia",
      points: [
        "Turns photos of things you already have into projects you can make",
        "Checks every idea against your items, budget and time",
        "Uses Meta’s AI models to recognize objects, write ideas and paint a concept picture",
      ],
      stack: ["Next.js", "React", "TypeScript", "Meta Model API"],
    },
    link: { label: "View on GitHub", href: "https://github.com/Aaeyron/alchemia", external: true },
  },
];

/** Trainings shown under the internship on Experience. Only details Aaron provided (no date given yet). */
export type Training = {
  id: string;
  title: string;
  org: string;
  type: string;
  duration: string;
  summary: string;
  /** What was made during the training. */
  work: { lead: string; text: string }[];
};

export const trainings: Training[] = [
  {
    id: "jairosoft",
    title: "Full-Stack Web Development Training",
    org: "Jairosoft",
    type: "TESDA",
    duration: "4 days · On-site",
    summary:
      "A hands-on training where I designed and built web projects, finishing with a full-stack build that I presented to Jairosoft.",
    work: [
      { lead: "E-commerce platform:", text: "engineered an online store" },
      { lead: "Quiz game:", text: "built a simple game inspired by Kahoot" },
      { lead: "UI/UX design:", text: "designed the interface and user experience for the online store" },
      { lead: "Day 4, full-stack development:", text: "built the frontend and backend, then presented it to Jairosoft" },
    ],
  },
];

/** Tech events and community meetups (plain text — no certificates shown). Not shown anywhere right now. */
export const techEvents = [
  { title: "AWS Community Day", org: "AWS User Group Davao" },
  { title: "DurianPy", org: "Davao Python User Group" },
  { title: "DevFest Davao", org: "GDG Davao" },
  { title: "Build With AI: Davao", org: "GDG Davao" },
  { title: "DEVCON", org: "Developers Connect Philippines" },
  { title: "Cyber Hygiene Training", org: "Holy Cross of Davao College · IAES" },
];

/**
 * /services: what I can help with. The first six come from work shown on this site (the case
 * studies, the DS4 certificate, the stack). The rest (capstone support, video demos, graphic design,
 * Excel, IT support) are ones Aaron listed, so they only say what's offered: no clients, rates or results.
 */
export type Service = {
  title: string;
  text: string;
  includes: string[];
};

export const services: Service[] = [
  {
    title: "AI and LLM features",
    text: "Adding a language model to a web app so it does something useful and does it reliably.",
    includes: [
      "Prompts written like specs, with structured JSON output",
      "API keys kept on the server, user text treated as data",
      "A fallback model and caching for when the main one fails or hits limits",
    ],
  },
  {
    title: "Full-stack web apps",
    text: "From the screens to the database: a frontend, an API behind it and the data model under it.",
    includes: [
      "Next.js and React frontends",
      "APIs in FastAPI or Node.js",
      "PostgreSQL data models and real database writes",
    ],
  },
  {
    title: "Frontend development",
    text: "Responsive, easy-to-use web interfaces built to work across desktop and mobile.",
    includes: [
      "Pages and reusable components in React, Next.js and Tailwind CSS",
      "Responsive layouts with HTML, CSS, JavaScript and TypeScript",
      "Connecting screens to APIs with clear loading and error states",
    ],
  },
  {
    title: "Backend development",
    text: "APIs, server logic and databases that keep an app reliable behind the scenes.",
    includes: [
      "REST APIs built with FastAPI, Node.js or Django",
      "Database design and queries with PostgreSQL, MySQL or Supabase",
      "Input validation, error handling and keeping API keys on the server",
    ],
  },
  {
    title: "UI/UX design",
    text: "Clear layouts and user flows designed before any code is written.",
    includes: [
      "Wireframes, screen designs and layouts in Figma",
      "Simple, consistent navigation and user flows",
      "Mobile-friendly layouts designed for readability and ease of use",
    ],
  },
  {
    title: "PDF and document processing",
    text: "Getting clean text out of the files people actually upload.",
    includes: [
      "PDF text extraction, including two-column layouts",
      "OCR for screenshots and images",
      "Friendly errors for scanned, locked or oversized files, and retry when extraction fails",
    ],
  },
  {
    title: "Mobile apps with AI",
    text: "Android apps in Flutter, including AI that runs on the phone without a connection.",
    includes: [
      "Flutter apps with native Kotlin where needed",
      "On-device models that work offline",
      "Holding unsure results for a person to check instead of guessing",
    ],
  },
  {
    title: "Prompt and AI testing",
    text: "Checking that an AI feature gives the right answers before anyone relies on it.",
    includes: [
      "Test plans with expected score ranges",
      "Versioned prompts, kept only when they measure better",
      "Edge cases such as prompt injection and off-topic input",
    ],
  },
  {
    title: "Specs, documentation and planning",
    text: "Turning a problem into a plan a team can build from.",
    includes: [
      "Written specs and a roadmap, kept up to date as the work closes",
      "System design, data model and API contract",
      "Presenting the result",
    ],
  },
  {
    title: "Capstone and thesis support",
    text: "Guidance for students and teams, from choosing a title to defending the finished project.",
    includes: [
      "Title and topic ideas, with the problem, scope and objectives defined",
      "System or product planning, development and testing",
      "Research paper support: structure, related literature, documentation, editing and formatting",
      "Presentation slides and defense preparation",
    ],
  },
  {
    title: "Demo and presentation videos",
    text: "Product demos that show what an app or website does in a short, clear video.",
    includes: [
      "Screen-recorded walkthroughs of an app or website",
      "A simple script, so the demo follows a clear order",
      "Editing with captions, titles and callouts",
    ],
  },
  {
    title: "Graphic design",
    text: "Clean visuals that match the product or event they’re for.",
    includes: [
      "Posters, banners and social media graphics in Canva",
      "Presentation slides",
      "Screen designs and layouts in Figma",
    ],
  },
  {
    title: "Excel and spreadsheets",
    text: "Turning messy data into a sheet that’s easy to read and update.",
    includes: [
      "Data entry, cleanup and formatting",
      "Formulas, sorting and filtering",
      "Charts and summary tables",
    ],
  },
  {
    title: "IT and tech support",
    text: "Helping people get their devices and software working again.",
    includes: [
      "Software installation, setup and updates",
      "Basic troubleshooting for computers, accounts and connections",
      "Step-by-step help in plain language",
    ],
  },
];

export type BlogPost = {
  slug: string;
  tag: string;
  date: string;
  dateIso: string;
  readTime: string;
  title: string;
  /** Short label for the "On this page" jump list. */
  shortTitle: string;
  summary: string;
  paragraphs: string[];
  takeaway: string;
  relatedLink?: { label: string; href: string };
};

/** /blog: Aaron's journal entries, in order from his first line of code in 2023 to his AI focus in 2026. */
export const blogPosts: BlogPost[] = [
  {
    slug: "first-hello-world",
    tag: "Milestone",
    date: "August 11, 2023",
    dateIso: "2023-08-11",
    readTime: "3 min read",
    title: "My first “Hello, World!”",
    shortTitle: "First “Hello, World!”",
    summary: "Writing my first line of code in Java and realizing it was only the beginning.",
    paragraphs: [
      "I wrote my first “Hello, World!” on August 11, 2023, using Java. When it finally showed up on the screen, I did not feel a huge rush of excitement. I also did not know where coding would take me in the years ahead. What stayed with me was a simple thought: this is only the beginning of my journey.",
      "My instructor reminded us that we would not be stopping at that single line. We had to keep learning, one lesson at a time, and stay patient with ourselves whenever something felt confusing. Hearing that made the moment feel bigger than a normal class activity.",
      "It was just a few words printed on a screen, yet I still feel grateful for taking that first step. Before that day, programming sounded hard and far away. After running it, I realized I could actually learn how software works if I kept showing up.",
      "Looking back now, every web app, mobile project, and AI tool I have built started from that one class. You do not need to know everything on day one. Being grateful for the small start and continuing to learn makes all the difference.",
    ],
    takeaway: "Be grateful for the first step, and remember that “Hello, World!” is the start of the habit, not the end goal.",
    relatedLink: { label: "Read more on About", href: "/about" },
  },
  {
    slug: "being-an-it-student",
    tag: "Student life",
    date: "August 2023 – Present",
    dateIso: "2023-08-11",
    readTime: "5 min read",
    title: "Being an IT Student",
    shortTitle: "Being an IT Student",
    summary: "Going through 1st to 3rd year without a laptop, feeling lost and behind, getting my first laptop in 3rd year, 2nd semester, and finding my own way to keep learning.",
    paragraphs: [
      "I enrolled at Holy Cross of Davao College on August 11, 2023. From my 1st year up to my 3rd year, I studied Information Technology without a laptop of my own. Because of that, even simple assignments felt hard to finish on time.",
      "To submit my work, I had to write code on my phone whenever I could. When a task needed a bigger screen or a proper setup, I went to an internet shop just to get it done. During group projects, I often hoped to be paired with classmates who had a laptop, just so I could survive the semester and keep up with the class.",
      "During those years from 1st to 3rd year, I felt so behind. Sometimes I felt lazy, and other times I felt completely lost. There were nights when I started asking myself if this program was really for me. Watching lessons move forward while I struggled with basic tools made me doubt my own path and my ability to keep up.",
      "There was even a time when I just paid my classmate to help me get through a project. Since he was the one who did the coding for the entire project, paying him became my only contribution. Looking back, I am honest about that part of my story because it shows how stuck and unprepared I felt back then, and how hard it was to carry the work without the tools I needed.",
      "I also felt jealous of my classmates who could freely work on their activities and finish tasks on time because they already had laptops and proper setups, unlike me. It was hard not to compare myself to them. Even through those moments, I still thanked God for being with me all the time. Whenever I felt tired or unsure about what to do next, my prayers and His presence kept guiding me forward and gave me the strength to keep going.",
      "Things finally changed when I got my first laptop in my 3rd year, 2nd semester. I am truly grateful to have achieved that. Having my own device meant I could finally explore on my own, test ideas, practice coding whenever I wanted, and build my own projects without always worrying about where to borrow a computer or which shop to go to.",
      "At the same time, getting my first laptop that late still made me feel very behind. Most people around me already had years of practice on their own machines, while I felt like I was just starting over with real tools in my hands. It was a mix of being grateful and feeling like I had a lot of catching up to do.",
      "Still, that feeling did not stop me from dreaming. I started building my own skills and finding my own workflow. I watched YouTube videos, followed tutorials, used AI to understand hard topics, and watched guides shared by other developers on social media. I also made sure I did not limit myself to classroom lessons alone. I went out and learned outside school too, attending tech events where I could hear new ideas, meet other people in tech, and see what else was possible.",
      "Today, I am a graduating 4th-year BSIT student. Looking back at everything, from coding on a phone and paying to get through a project, to getting my first laptop in 3rd year, 2nd semester and pushing myself to learn every day, I am truly grateful for every lesson. I still have a lot to learn, and now I know that feeling behind does not mean you cannot catch up and grow.",
    ],
    takeaway: "Feeling lost or behind does not mean you are in the wrong place. Keep praying, keep showing up, and keep learning in whatever way you can. Even starting late can still take you somewhere meaningful.",
  },
  {
    slug: "first-hackathon-dice",
    tag: "Hackathon",
    date: "November 15, 2026",
    dateIso: "2026-11-15",
    readTime: "4 min read",
    title: "My first hackathon ever: DICE DS4",
    shortTitle: "First hackathon (DICE)",
    summary: "Joining unsure and unprepared while working on our capstone thesis, and leaving as Overall Champion.",
    paragraphs: [
      "The Davao Student Startup Summit 4: Hackathon Edition, organized by DICE, was my first hackathon ever. At the start, I was not confident at all. I had no past experience in hackathons, and I honestly felt unprepared for what was ahead.",
      "On top of that, our team was also working on our capstone thesis as a final requirement before we could graduate. Balancing both at the same time added a lot of pressure, and it was easy to worry about whether we could handle everything well.",
      "Instead of trying to do every task at once, our team of three from Holy Cross of Davao College focused on clear roles. Hans Amoguis worked as the Developer, Catherine Arnado handled the pitching, and I took care of the documentation and the video demo presentation for PlanTrace.",
      "PlanTrace helps local government units find duplicate and conflicting projects across their development plans. Working on the documentation and demo video helped me see how important it is to explain a project clearly so other people can understand what it solves.",
      "Walking away as Overall Champion meant a lot to me. Joining even when I felt unsure taught me that you do not need to feel fully ready before you try. Teamwork, clear roles, and doing your part well can take you much further than you expect.",
    ],
    takeaway: "You do not need to feel fully ready before you join something new. Doing your part well with a good team makes the leap worth it.",
    relatedLink: { label: "View hackathon details", href: "/certificates/ds4-hackathon" },
  },
  {
    slug: "ai-focus-2026",
    tag: "Focus",
    date: "2026",
    dateIso: "2026-01-01",
    readTime: "4 min read",
    title: "Focusing on GenAI, prompt engineering, and agentic workflows",
    shortTitle: "My 2026 AI focus",
    summary: "Building with AI tools, writing clear prompts like specs, and working step by step with AI agents.",
    paragraphs: [
      "This year, most of my learning and building has focused on three connected topics: Generative AI, prompt engineering, and agentic workflows. All three changed how I think about planning, building, and checking software.",
      "In Generative AI, I focused on building real apps on top of large language models. One of my main projects was AI Career Copilot, a resume analyzer powered by the Gemini API that I worked on during my internship at Apno AI. It taught me that an AI feature only becomes useful when it is safe, clear, and helpful for the person using it.",
      "In prompt engineering, I learned to stop guessing and start treating prompts like simple plans. I give each prompt a clear role, a clear task, rules, a scoring guide, and a strict output format. I also keep versions of my prompts and test them carefully. When my v3 prompt did not do better than v2, I went back to v2.",
      "In agentic workflows, I work with AI agents that plan, build, and test work in small steps instead of answering only one question at a time. The main tools I use are Codex, Antigravity, and Claude Code, along with scite.ai for research and checking papers. I also put together my own set of agent skills called Aaron Intelligence (AI).",
      "Even with all these tools, I still make the main decisions and check the results before anything ships. For me, AI works best when it helps me think clearly, move step by step, and learn more from every project I build.",
    ],
    takeaway: "Treat AI as a helpful tool, not a shortcut. Write clear instructions, test the results, and stay responsible for your work.",
    relatedLink: { label: "See my AI workflow on About", href: "/about#workflow-title" },
  },
  {
    slug: "claude-vs-codex-vs-antigravity",
    tag: "AI Tools",
    date: "December 2026",
    dateIso: "2026-12-28",
    readTime: "5 min read",
    title: "Claude vs. Codex vs. Antigravity: My Top 3 AI Coding Tools",
    shortTitle: "Claude vs. Codex vs. Antigravity",
    summary: "My honest ranking of Claude, Codex, and Antigravity after using all three on my projects, capstone work, and complete app builds.",
    paragraphs: [
      "A lot of developers and students today talk about which AI coding tool is the best. After using Antigravity, Codex, and Claude on my own projects, capstone work, and daily tasks, I have my own clear ranking. Each tool is good at different things, and knowing where each one helps most is better than expecting one tool to do everything.",
      "My number 3 pick is Antigravity. Antigravity works best for me when I want to build the first working version of a system or software quickly. It is also very useful when planning the system structure from the start and checking every layer of the code before moving forward. Even though it is third on my list, it is still a great tool whenever I want to plan how everything connects and make sure each part of the app is solid.",
      "My number 2 pick is Codex, which is my second best AI agent tool overall. Codex helped me a lot across general daily tasks, especially during our capstone project and even when working on our papers. What I like most about Codex is that it gives great results for its price. It is much more affordable than Claude, and even though it still costs a bit, the price feels very friendly for students and builders.",
      "For design and coding skills, I would rate Codex a 9.5 out of 10. It handles page layouts, clean design, and code updates very well. Still, there are times when you really need to review its output carefully before agreeing with it. No matter how smart an AI tool is, checking its work first helps stop small mistakes from becoming bigger problems later.",
      "My number 1 pick is Claude, and honestly, it does not need much explanation. For coding, I rate Claude a straight 10 out of 10. From frontend screens to backend logic, databases, and getting an entire app ready to go live, Claude feels ahead of the rest across the whole build.",
      "What makes Claude stand out the most compared to the other two tools is how well it fixes bugs and errors. Whenever something breaks in a confusing way or a problem affects several parts of the project, Claude understands what is going on faster and gives cleaner fixes than both Codex and Antigravity. It is the tool I trust most when the work gets hard and everything needs to run smoothly.",
      "Using all three showed me that you do not need to stick to only one tool. I use Antigravity to get a first working version ready, plan the system structure, and check each layer of code. I use Codex as a strong and affordable tool for design, coding, and capstone work. And when I need 10 out of 10 coding and better bug fixing from start to finish, Claude is still number one for me.",
    ],
    takeaway: "Every AI tool has its own strength. Pick the right one for the task, always check the output before you agree with it, and stay in charge of your final work.",
    relatedLink: { label: "See my AI workflow on About", href: "/about#workflow-title" },
  },
];

/** Navbar, phone menu and footer links. No "Home": the logo and the "← Home" links cover it. */
export const navLinks = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/stack", label: "Stack" },
  { href: "/certificates", label: "Certifications" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export const isActivePath = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
