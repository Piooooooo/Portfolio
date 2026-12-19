export type SkillGroup = {
  title:
    | "Languages"
    | "Frontend"
    | "Backend"
    | "Database"
    | "Tools"
    | "CS Fundamentals"
    | "Currently Learning";
  items: string[];
};

export type Project = {
  title: string;
  /** Your role on the project, e.g. "Solo Developer" or "Frontend Developer". */
  role: string;
  description: string;
  stack: string[];
  githubLink: string;
  liveDemoLink: string;
  /** Optional lifecycle label: "In development", "Public Beta", "Live"... */
  status?: string;
  /** Pinned projects get a marker in the list. */
  pinned?: boolean;
  /**
   * Path under /public to a real screenshot, e.g. "/projects/trackify.jpg".
   * When absent the card falls back to generated cover art.
   */
  thumbnail?: string;
};

export type Paper = {
  title: string;
  field: string;
  summary: string;
  /** Where you intend to submit. */
  target: string;
  stage: "Idea" | "Research" | "Writing" | "Review" | "Published";
  tags: string[];
};

export type Activity = {
  title: string;
  year: string;
  /** "Participation", "National selection", "Finalist"... */
  status: string;
  description: string;
  detailsLink: string;
  certificateLink: string;
};

export type PostSection = {
  heading: string;
  body: string[];
};

export type Post = {
  /** URL segment: /blog/<slug> */
  slug: string;
  title: string;
  date: string;
  readingTime: string;
  excerpt: string;
  tags: string[];
  sections: PostSection[];
};

/**
 * Sections below marked SAMPLE are placeholder content so the layout can be
 * previewed. Replace them with real entries - and delete any you don't use,
 * rather than shipping invented ones.
 */

export const profile = {
  name: "Affif Chowdhury",
  title: "CSE Student & Full-Stack Developer",
  role: "Computer Science & Engineering Student",
  intro:
    "Building modern web applications and learning scalable software development.",
  email: "affifchowdhury96@gmail.com",
  github: "https://github.com/Piooooooo",
  linkedin: "https://www.linkedin.com/in/affif-c-5453a9252",
  website: "#",
  location: "Bangladesh",
  university: "United International University",
  resumeLink: "/resume.pdf",
  contactLink: "#contact",
};

/** Shown in the hero. One line, your own voice. */
export const tagline = "Turning ideas into software that actually ships.";

/** EDIT ME - what you want next. Shown in the "Current Focus" section. */
export const openTo = [
  "Software engineering internship (summer 2027)",
  "Frontend or full-stack junior roles",
  "Open-source collaboration on web tooling",
];

/**
 * About copy. Split into parts so the section can set the lead larger and
 * stagger the rest. `body` renders in order - add paragraphs freely. Anything
 * left empty simply doesn't render, so nothing placeholder ever ships.
 */
export const about = {
  /** The hook. One or two sentences, set at a larger size. */
  lead:
    "I'm a Computer Science and Engineering undergraduate focused on software engineering, full-stack development and practical problem solving.",

  /**
   * Supporting paragraphs. This is the part worth expanding: what got you
   * building things, a problem you got stuck on, what you're curious about
   * now. Specifics beat adjectives.
   */
  body: [
    "I enjoy turning ideas into working products, collaborating in teams, and writing maintainable code that delivers clear user value.",
  ],

  /** Pull quote. Set to "" to hide it. */
  quote: "Turning ideas into software that actually ships.",
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Languages",
    items: ["C", "C++", "Java", "Python", "JavaScript", "TypeScript"],
  },
  {
    title: "Frontend",
    items: ["React", "Next.js", "Tailwind CSS", "HTML", "CSS"],
  },
  {
    title: "Backend",
    items: ["Node.js", "Express.js", "REST API", "API Design"],
  },
  {
    title: "Database",
    items: ["MySQL", "MongoDB", "PostgreSQL"],
  },
  {
    title: "Tools",
    items: ["Git", "GitHub", "VS Code", "Vercel", "Linux"],
  },
  {
    title: "CS Fundamentals",
    items: [
      "Data Structures",
      "Algorithms",
      "OOP",
      "DBMS",
      "Operating Systems",
      "Computer Networks",
    ],
  },
  {
    title: "Currently Learning",
    items: ["GraphQL", "Docker", "System Design"],
  },
];

export const projects: Project[] = [
  {
    title: "Trackify",
    role: "Solo Developer",
    status: "In development",
    pinned: true,
    description:
      "A personal daily dashboard that pulls todos, expenses, workouts, water intake, habits, mood and sleep into one view, with daily goals, progress bars and streaks.",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "Recharts",
    ],
    githubLink: "https://github.com/Piooooooo/Trackify",
    liveDemoLink: "https://trackify-sepia.vercel.app/",
    thumbnail: "/projects/trackify.jpg",
  },
  {
    title: "Portfolio Website",
    role: "Solo Developer",
    status: "Live",
    pinned: true,
    description:
      "This site. A light/dark theme system, a static blog with tag filtering, generated OG images and a downloadable CV, deployed on Vercel.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    githubLink: "https://github.com/Piooooooo/Portfolio",
    liveDemoLink: "https://portfolio-flame-delta-61.vercel.app/",
  },
  {
    title: "Student Management System",
    role: "Full-Stack Developer",
    status: "In development",
    pinned: true,
    description:
      "A full-stack academic platform for managing student records, attendance, and dashboards for students and faculty.",
    stack: ["React", "Node.js", "Express", "MongoDB"],
    githubLink: "#",
    liveDemoLink: "#",
  },
  {
    title: "AI Study Assistant",
    role: "Solo Developer",
    status: "In development",
    description:
      "An AI-driven study tool that summarizes notes, generates quizzes, and supports adaptive learning workflows.",
    stack: ["Next.js", "OpenAI API", "Tailwind CSS"],
    githubLink: "#",
    liveDemoLink: "#",
  },
  {
    title: "GitHub Activity Dashboard",
    role: "Frontend Developer",
    status: "Prototype",
    description:
      "A dashboard that visualizes coding activity, repository insights, and contribution trends across GitHub.",
    stack: ["React", "GitHub API", "Chart.js"],
    githubLink: "#",
    liveDemoLink: "#",
  },
];

export const education = {
  degree: "B.Sc. in Computer Science & Engineering",
  institution: "United International University",
  duration: "2022 - 2026",
  details:
    "Focused on software engineering, algorithms, databases, and modern web development, with active participation in project-based learning and technical communities.",
};

export const experiences = [
  {
    title: "Web Development Lead, CSE Club",
    duration: "2024 - Present",
    points: [
      "Mentored junior students on React fundamentals and collaborative Git workflows through hands-on sessions.",
      "Coordinated a student development team to deliver event websites for university technical programs.",
      "Introduced reusable UI patterns that improved consistency and reduced delivery time across projects.",
    ],
  },
  {
    title: "Junior Project Contributor, Hackathon Team",
    duration: "2023 - 2024",
    points: [
      "Collaborated on full-stack prototypes in fast-paced hackathon environments under tight deadlines.",
      "Implemented authentication flows, API integrations, and responsive UI modules.",
      "Presented technical demos and documented architecture decisions for team handover.",
    ],
  },
];

/** SAMPLE - replace with your real papers, or delete this array. */
export const research: Paper[] = [
  {
    title: "Patterns of Hallucination in Large Language Models",
    field: "NLP · Model Evaluation",
    summary:
      "A study categorising where language models produce confident but unsupported output, and which prompt conditions make it more likely.",
    target: "Undergraduate thesis",
    stage: "Research",
    tags: ["LLMs", "Evaluation", "Hallucination"],
  },
  {
    title: "Energy Cost of AI-Generated Code",
    field: "Green Computing · Software Engineering",
    summary:
      "Measuring whether better prompts or human edits produce code that consumes measurably less energy at runtime.",
    target: "Course research project",
    stage: "Writing",
    tags: ["Green Computing", "Benchmarking"],
  },
  {
    title: "Less Intrusive Interfaces for AI Assistants",
    field: "Human-Computer Interaction",
    summary:
      "Exploring when an assistant should stay silent, and how restraint changes whether people trust and keep using it.",
    target: "In preparation",
    stage: "Idea",
    tags: ["HCI", "Design"],
  },
];

/** SAMPLE - replace with hackathons and communities you actually joined. */
export const extracurriculars: Activity[] = [
  {
    title: "Intra-University Hackathon",
    year: "2026",
    status: "Participation",
    description:
      "Built a full-stack prototype with a four-person team over a weekend sprint, handling the frontend and API integration.",
    detailsLink: "#",
    certificateLink: "#",
  },
  {
    title: "CSE Club Web Development Workshop",
    year: "2025",
    status: "Organiser",
    description:
      "Ran hands-on sessions introducing junior students to React fundamentals and collaborative Git workflows.",
    detailsLink: "#",
    certificateLink: "#",
  },
  {
    title: "National Collegiate Programming Contest",
    year: "2025",
    status: "Participation",
    description:
      "Competed in a timed algorithmic contest focused on data structures, graph problems and dynamic programming.",
    detailsLink: "#",
    certificateLink: "#",
  },
  {
    title: "Open Source Contribution Drive",
    year: "2024",
    status: "Contributor",
    description:
      "Submitted documentation and small bug-fix pull requests to community web tooling projects.",
    detailsLink: "#",
    certificateLink: "#",
  },
];

/** SAMPLE - replace with real posts, or empty the array to hide the blog. */
export const posts: Post[] = [
  {
    slug: "first-nextjs-app",
    title: "What I Learned Building My First Next.js App",
    date: "Nov 12, 2026",
    readingTime: "6 min read",
    excerpt:
      "Server components, the App Router, and the handful of mistakes that cost me the most time.",
    tags: ["Next.js", "React", "Web"],
    sections: [
      {
        heading: "Starting from the wrong mental model",
        body: [
          "This is placeholder text so the article layout can be previewed. Replace it with your own writing in src/data/portfolio.ts.",
          "Write the way you would explain something to a classmate: what you were trying to do, what went wrong, and what you understood afterwards.",
        ],
      },
      {
        heading: "Server components changed how I split the work",
        body: [
          "Placeholder section. A good technical post usually names one concrete problem and follows it to a resolution rather than summarising a whole technology.",
        ],
      },
      {
        heading: "What I would do differently",
        body: [
          "Placeholder section. Closing on what you would change next time gives a reader something to take away.",
        ],
      },
    ],
  },
  {
    slug: "database-normalisation",
    title: "Making Sense of Database Normalisation",
    date: "Sep 28, 2026",
    readingTime: "8 min read",
    excerpt:
      "A practical walkthrough of first through third normal form, using a schema that actually goes wrong.",
    tags: ["Databases", "SQL"],
    sections: [
      {
        heading: "A table that looks fine until it isn't",
        body: [
          "Placeholder text. Replace with your own explanation and a worked example.",
        ],
      },
      {
        heading: "Working through the normal forms",
        body: [
          "Placeholder text. Showing the broken schema before the fixed one tends to teach more than stating the rules first.",
        ],
      },
    ],
  },
  {
    slug: "git-workflows-group-projects",
    title: "Git Workflows That Survive a Group Project",
    date: "Jul 03, 2026",
    readingTime: "5 min read",
    excerpt:
      "Branching rules, review habits and merge conventions that keep four people from overwriting each other.",
    tags: ["Git", "Collaboration"],
    sections: [
      {
        heading: "The failure mode every group hits",
        body: [
          "Placeholder text. Replace with what actually happened on one of your university group projects.",
        ],
      },
      {
        heading: "Rules that fixed it",
        body: [
          "Placeholder text. Concrete conventions are more useful to a reader than general advice.",
        ],
      },
    ],
  },
  {
    slug: "slow-api-investigation",
    title: "Why My API Was Slow and How I Found Out",
    date: "May 19, 2026",
    readingTime: "7 min read",
    excerpt:
      "Reading query plans, spotting the N+1 problem, and the indexes that fixed it.",
    tags: ["Performance", "Backend", "SQL"],
    sections: [
      {
        heading: "Measuring before guessing",
        body: [
          "Placeholder text. Replace with the real investigation, including the numbers you measured.",
        ],
      },
      {
        heading: "The N+1 query hiding in the ORM",
        body: [
          "Placeholder text. Naming the specific query and showing the fix makes the post worth bookmarking.",
        ],
      },
    ],
  },
];

export const blogIntro =
  "Notes on what I am learning: web development, databases, and the engineering behind the projects I build.";
