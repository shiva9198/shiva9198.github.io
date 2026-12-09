export const portfolioData = {
  personal: {
    name: "Shiva Santosh Reddy Aenugu",
    shortName: "Shiva",
    tagline: "Forward Deployed Engineer at BuildWithRV · Building PlaceMe · AI & Full-Stack Engineer",
    employment: "Full-time since July 2026",
    availability: "Available for select freelance work",
    email: "shiva24.santosh@gmail.com",
    linkedin: "https://www.linkedin.com/in/shiva-santosh-reddy-aenugu/",
    github: "https://github.com/shiva9198",
    topmate: "https://topmate.io/shiv_santosh/",
    fiverr: "https://www.fiverr.com/shiv_santosh/consult-on-your-ai-agents-rag-llm-and-full-stack-web-architecture",
    resumeUrl: "/resume/Shiva_Santosh_Reddy_Aenugu.pdf",
    about: "I take AI products from idea to production. I use Claude Code and Codex daily, write agent rules and hooks, and check generated code with tests, type checks and review. My work spans realtime voice pipelines, retrieval quality, backend reliability and the product interfaces around them.",
    profile: "I build AI agents, realtime voice systems and full-stack products. At BuildWithRV, I turn operational problems into working software. Independently, I am building PlaceMe, a placement-practice platform with live group discussions and AI feedback."
  },

  skills: [
    {
      title: "AI Systems",
      color: "bg-purple-500",
      items: [
        { name: "RAG & GraphRAG", icon: "brain", evidence: "Production experience" },
        { name: "LangChain & LangGraph", icon: "workflow", evidence: "Production experience" },
        { name: "FAISS & Neo4j", icon: "network", evidence: "Production experience" },
        { name: "LiveKit & AssemblyAI", icon: "microphone", evidence: "PlaceMe voice pipeline" },
        { name: "Gemini, Claude & OpenAI", icon: "bot", evidence: "LLM integrations and evaluation" }
      ]
    },
    {
      title: "Coding Agents & Quality",
      color: "bg-cyan-500",
      items: [
        { name: "Claude Code & Codex", icon: "code", evidence: "Daily development" },
        { name: "MCP, Agent Rules & Hooks", icon: "workflow", evidence: "DevPulse and current work" },
        { name: "Vitest, Playwright & pytest", icon: "test", evidence: "Testing and code review" }
      ]
    },
    {
      title: "Frontend & Mobile",
      color: "bg-blue-500",
      items: [
        { name: "React & Next.js", icon: "monitor", evidence: "Current work" },
        { name: "React Native & Expo", icon: "smartphone", evidence: "Current work" },
        { name: "TypeScript & JavaScript", icon: "code", evidence: "Current work" },
        { name: "Vite & Tailwind CSS", icon: "palette", evidence: "Public contributions" }
      ]
    },
    {
      title: "Backend & APIs",
      color: "bg-green-500",
      items: [
        { name: "Python & FastAPI", icon: "server", evidence: "Current work" },
        { name: "Node.js & Express", icon: "boxes", evidence: "Public projects" },
        { name: "REST APIs & Pydantic", icon: "cable", evidence: "Current work" },
        { name: "JWT & Realtime Systems", icon: "shield", evidence: "Current work" }
      ]
    },
    {
      title: "Data, Delivery & Quality",
      color: "bg-orange-500",
      items: [
        { name: "PostgreSQL & Supabase", icon: "database", evidence: "Current work" },
        { name: "Redis & SQLAlchemy", icon: "database-zap", evidence: "Current work" },
        { name: "Appwrite & Firebase", icon: "cloud", evidence: "Public contributions" },
        { name: "Docker & GitHub Workflows", icon: "container", evidence: "Production experience" },
        { name: "Vitest, Playwright & OpenAPI", icon: "test", evidence: "Public contributions" }
      ]
    }
  ],

  education: [
    {
      degree: "Bachelor of Technology in Computer Science",
      major: "Artificial Intelligence and Machine Learning",
      institution: "Sreyas Institute of Engineering and Technology",
      period: "October 2022 - April 2026",
      type: "completed"
    },
    {
      degree: "Intermediate",
      institution: "Candor Shrine i Senior Secondary School (CBSE)",
      period: "2020 - 2022",
      type: "completed"
    },
    {
      degree: "High School",
      institution: "St Gabriel High School",
      period: "2019 - 2020",
      type: "completed"
    }
  ],

  certificates: [
    { name: "Introduction to Model Context Protocol", issuer: "Anthropic", date: "March 2026", icon: "code" },
    { name: "Python", issuer: "Kaggle", date: "2024", icon: "code" },
    { name: "SQL", issuer: "HackerRank", date: "2024", icon: "database" },
    { name: "Machine Learning", issuer: "Kaggle", date: "2024", icon: "brain" },
    { name: "Agile Scrum", issuer: "Scrum Learning Society", date: "2024", icon: "refresh" }
  ],

  experience: [
    {
        "company": "BuildWithRV",
        "position": "Forward Deployed Engineer",
        "period": "July 2026 - Present",
        "type": "Full-time",
        "description": [
            "Reduced order fulfillment time from about one day to one hour for a quick-commerce client with dispatch and routing optimization.",
            "Built a Claude-powered assistant, status search and analytics for a dispatcher console supporting about 50 drivers and 300 tasks per day.",
            "Built a FastAPI commodity-price application that extracts prices from WhatsApp messages and PDF reports and presents them in a dashboard with role-based access."
        ],
        "technologies": [
            "Python",
            "FastAPI",
            "Claude API",
            "Dispatch & Routing",
            "Full-Stack Development"
        ]
    },
    {
        "company": "Ekthaa",
        "position": "Head of Artificial Intelligence",
        "period": "December 2025 - August 2026",
        "type": "Part-time",
        "description": [
            "Improved retrieval speed by 70% across 500+ businesses using semantic search on free-tier infrastructure.",
            "Expanded search across 5 km, 10 km, district and state tiers, with automatic radius expansion when results were sparse."
        ],
        "technologies": [
            "OpenAI Embeddings",
            "FAISS",
            "LangChain",
            "Llama 3.1",
            "FastAPI"
        ]
    },
    {
        "company": "Regality AI",
        "position": "AI/ML Engineer Intern",
        "period": "May 2025 - August 2025",
        "type": "Internship",
        "description": [
            "Improved multi-hop question-answering accuracy by 35% on a 200-query benchmark using GraphRAG with LangChain, LangGraph and Neo4j.",
            "Reduced hallucinations by 40%, measured with RAGAS, using hybrid vector-graph retrieval and structured-output validation.",
            "Cut AI-service deployment time by 60% with Docker containers and automated initialization."
        ],
        "technologies": [
            "LangChain",
            "LangGraph",
            "Neo4j",
            "RAGAS",
            "Python",
            "Docker"
        ]
    }
],

  projects: [
    {
        "title": "PlaceMe",
        "subtitle": "Independent Project \u00b7 Backend & AI Engineering",
        "description": "A live placement-practice platform combining realtime group discussions, per-speaker transcripts, AI scoring, aptitude tests and placement-office workflows. I own the backend and AI systems, from voice ingestion to reliable evaluation under campus load.",
        "technologies": [
            "LiveKit Agents",
            "Python",
            "Gemini",
            "AssemblyAI",
            "Redis",
            "React",
            "TypeScript",
            "Supabase"
        ],
        "githubUrl": null,
        "liveUrl": "https://gdarena.placeme.study",
        "featured": true,
        "playgroundDemo": null,
        "caseStudy": {
            "role": "Founding engineer, Backend & AI \u00b7 July 2026 - Present \u00b7 Independent project",
            "flow": ["Students join a LiveKit voice room", "LiveKit agent streams speakers to AssemblyAI", "Per-speaker transcripts feed Gemini rubric evaluation", "Quota controls, retries and Redis limits support concurrent rooms"],
            "decisions": [
                "Built a LiveKit server agent that joins each voice room, streams speakers to AssemblyAI and stores per-speaker transcripts; added detection for missing transcription streams.",
                "Designed Gemini evaluation across a five-part rubric, with per-model concurrency/RPM quotas, retries and backoff. Treated student speech as untrusted prompt input.",
                "Built a validated, difficulty-calibrated 300-question aptitude bank and prepared campus sessions with Redis-shared rate limits, indexed room reads, room caps and a multi-room load simulator.",
                "Shipped the TPO portal and admin analytics, supervised campus tests and contributed 160+ merged PRs and about 600 commits."
            ]
        }
    },
    {
        "title": "DevPulse",
        "subtitle": "Coding-Agent Monitor \u00b7 FastAPI & Flutter",
        "description": "An Android dashboard for monitoring Claude Code and Codex sessions without watching terminals. Hooks capture session, prompt, permission and stop events; a FastAPI backend combines them with GitHub and YouTrack activity.",
        "technologies": [
            "Python",
            "FastAPI",
            "Flutter",
            "Claude Code",
            "Codex Hooks",
            "GitHub",
            "YouTrack"
        ],
        "githubUrl": null,
        "liveUrl": null,
        "featured": true,
        "playgroundDemo": null,
        "caseStudy": {
            "role": "Project developer \u00b7 Coding-agent workflow tooling",
            "flow": ["Claude Code and Codex lifecycle hooks", "FastAPI receives and combines agent events", "GitHub and YouTrack add project context", "Flutter Android dashboard displays session activity"],
            "decisions": [
                "Built hooks that send Claude Code and Codex lifecycle events to a FastAPI backend.",
                "Combined agent events with GitHub and YouTrack data to provide context alongside session activity.",
                "Built an always-on Flutter Android dashboard for following parallel agent sessions from one place."
            ]
        }
    },
    {
        "title": "Voice Business Onboarding System",
        "subtitle": "Voice-to-Structured Business Data",
        "description": "Turns spoken business and product details into structured, reviewable data through transcription, field extraction, and a responsive interface.",
        "technologies": [
            "Whisper",
            "Groq",
            "Llama",
            "Flask",
            "React",
            "TypeScript"
        ],
        "githubUrl": "https://github.com/shiva9198/voce-to-description-v1",
        "liveUrl": null,
        "featured": false,
        "playgroundDemo": null
    },
    {
        "title": "Campus Eats",
        "subtitle": "Realtime Campus Ordering Platform",
        "description": "Full-stack campus ordering system with student and admin workflows, realtime order tracking, authentication, QR-based pickup, and menu management.",
        "technologies": [
            "React",
            "Node.js",
            "Express",
            "MongoDB",
            "Convex",
            "JWT"
        ],
        "githubUrl": "https://github.com/shiva9198/campus-eats",
        "liveUrl": null,
        "featured": false,
        "playgroundDemo": null
    },
    {
        "title": "SHL Assessment Recommendation System",
        "subtitle": "Evaluated Vector-Search Recommender",
        "description": "Achieved Mean Recall@10 of 0.51 on labeled queries by matching natural-language hiring requirements to assessment products with embeddings and vector similarity. Built structured API responses and a reproducible evaluation workflow.",
        "technologies": [
            "FastAPI",
            "ChromaDB",
            "LangChain",
            "OpenRouter",
            "Python"
        ],
        "githubUrl": "https://github.com/shiva9198/shl-assessment-recommendation",
        "liveUrl": null,
        "featured": false,
        "playgroundDemo": null
    },
    {
        "title": "Multilingual Speech-to-Text Engine",
        "subtitle": "Offline Multilingual Transcription",
        "description": "Runs multilingual transcription locally, detects more than 100 languages, and can translate detected speech into English.",
        "technologies": [
            "Python",
            "Faster-Whisper",
            "Whisper large-v3",
            "VAD"
        ],
        "githubUrl": "https://github.com/shiva9198/multilingual-speech-to-text-engine",
        "liveUrl": null,
        "featured": false,
        "playgroundDemo": null
    }
],

  contributions: [
    {
      repository: "aden-hive/hive",
      title: "Frontend routing fallback",
      summary: "Added a safe 404 fallback for unknown frontend routes.",
      status: "Merged",
      date: "March 2026",
      url: "https://github.com/aden-hive/hive/pull/6373",
      technologies: ["Frontend", "Routing"]
    },
    {
      repository: "sidhartha522/ehes-26",
      title: "Five merged product contributions",
      summary: "Delivered responsive layout, deployment configuration, interface redesign, navigation fixes, and a stall-booking flow.",
      status: "Merged",
      date: "March - April 2026",
      url: "https://github.com/sidhartha522/ehes-26/pulls?q=is%3Apr+author%3Ashiva9198",
      technologies: ["HTML", "Tailwind CSS", "Responsive UI", "Render"]
    },
    {
      repository: "placemestudy1/placeme-UI",
      title: "Live session and feedback workflows",
      summary: "Contributing raise-hand signalling, live feedback polling, session help, routing, configuration, and related UI integration.",
      status: "Open",
      date: "August 2026",
      url: "https://github.com/placemestudy1/placeme-UI/pull/3",
      technologies: ["React", "TypeScript", "TanStack", "Vitest", "Playwright"]
    },
    {
      repository: "MadhavDGS/ebc-app-backend",
      title: "Backend API collaboration",
      summary: "Authored public commits covering API routes, Appwrite schema compatibility, and Pydantic updates.",
      status: "Collaborator",
      date: "June 2026",
      url: "https://github.com/MadhavDGS/ebc-app-backend",
      technologies: ["FastAPI", "Appwrite", "Pydantic", "Python"]
    },
    {
      repository: "sanjanahh-1901/perenti",
      title: "Cloud data and authentication migration",
      summary: "Authored the migration to Firebase/Firestore storage and integrated authentication and environment-based secrets.",
      status: "Collaborator",
      date: "June 2026",
      url: "https://github.com/sanjanahh-1901/perenti/commit/9f493d67bee7154e67b1886a8fb222a5320d01f0",
      technologies: ["Firebase", "Firestore", "Authentication"]
    }
  ],

  currentWork: {
    lastUpdated: "2026-12-08",
    focus: [
      {
        title: "Full-time product engineering",
        description: "Building and shipping production software as a Forward Deployed Engineer at BuildWithRV.",
        status: "Current",
        tech: ["Web", "Mobile", "Backend", "Applied AI"],
        url: null
      },
      {
        title: "Building PlaceMe",
        description: "Building realtime group discussions, AI evaluation, aptitude testing and placement-office workflows as an independent project.",
        status: "Building",
        tech: ["React", "TypeScript", "Realtime", "Testing"],
        url: "https://gdarena.placeme.study"
      },
      {
        title: "Selected freelance work",
        description: "AI agent and RAG architecture reviews, with clear next steps and written plans available through Fiverr.",
        status: "Available",
        tech: ["AI Agents", "RAG", "Architecture", "FastAPI"],
        url: "https://www.fiverr.com/shiv_santosh/consult-on-your-ai-agents-rag-llm-and-full-stack-web-architecture"
      }
    ],
    learning: [
      { topic: "Production AI systems", focus: "Retrieval quality, model routing, evaluation, and observability" },
      { topic: "Reliable mobile systems", focus: "Offline behavior, realtime state, performance, and release quality" },
      { topic: "Full-stack quality", focus: "Typed contracts, browser testing, API correctness, and maintainable delivery" }
    ],
    goals: [
      "Build PlaceMe into a reliable group discussion preparation platform",
      "Ship dependable production software in the full-time Forward Deployed Engineer role",
      "Deliver a small number of high-quality freelance engagements",
      "Continue making verifiable public contributions"
    ]
  }
};

export type PortfolioData = typeof portfolioData;
