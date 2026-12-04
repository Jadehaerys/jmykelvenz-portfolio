/**
 * ─────────────────────────────────────────────
 *  PORTFOLIO CONTENT + CONFIG
 *  Edit this file to update all site content.
 * ─────────────────────────────────────────────
 */

export const SITE = {
  // ── Identity ──────────────────────────────
  fullName:  "Jade Mykel R. Ventic",
  shortName: "Jade Ventic",
  handle:    "jade",
  title:     "AI Engineer",
  headline:  "Building LLM products for clients.",
  tagline:   "LLM applications, RAG, agents, voice AI, mobile, integrations",
  subheadline:
    "AI engineer building LLM products for clients: a human-approved AI support desk in production, a cited-answer RAG assistant, voice agents and an iPhone app in TestFlight. Delivered five client products and founded an IT services business.",

  location: "Cebu, Philippines",
  businessEntity: "Armonia Information Technology Services",

  // ── Contact & Socials ─────────────────────
  // Replace placeholder hrefs with your real URLs before deploying.
  contact: {
    email:        "jmykelvenz@gmail.com",
    phone:        "+63 991 569 6218",
    phoneHref:    "tel:+639915696218",
    portfolio:    "https://jmykelvenz-portfolio.vercel.app",
    github:       "https://github.com/Jadehaerys",
    linkedin:     "https://linkedin.com/in/jade-mykel-r-ventic-71bb582a2",
    facebook:     "https://www.facebook.com/jade.mykel",
    businessSite: "https://www.armoniait.com",
  },

  // ── SEO / OG defaults ─────────────────────
  siteUrl:     "https://jmykelvenz-portfolio.vercel.app",
  ogImage:     "/og-image.png",              // ← replace with your OG image path

  // ── Navigation ────────────────────────────
  navLinks: [
    { label: "About",        href: "#about"        },
    { label: "Experience",   href: "#experience"   },
    { label: "Projects",     href: "#other-projects" },
    { label: "Capabilities", href: "#capabilities"  },
    { label: "Contact",      href: "#contact"      },
  ],
};

// ── Flagship product ──────────────────────────
export const TUON = {
  name:    "Tuon",
  tagline: "Study smarter. Learn faster.",
  url:     "https://tuon.net",
  status:  "Live",                           // e.g. "Launching", "Live", "Beta"

  problem:
    "Most students don't have trouble accessing information. They have trouble retaining it. Passive reading and one-size-fits-all notes aren't enough. Studying needs to be active, targeted, and efficient.",

  solution:
    "Tuon automatically generates flashcards and quizzes from whatever you give it. Type a topic, upload a PDF, or paste a YouTube link. Tuon turns it into a focused study session in seconds.",

  description:
    "An AI-powered study platform that transforms any learning material into active practice. Built for students who need to learn more with less time.",

  inputs: ["Typed topic", "PDF upload", "YouTube link"],

  features: [
    {
      label: "AI Flashcard Generation",
      description:
        "Generate targeted flashcards from any topic or uploaded content. Powered by Groq's inference API for fast, accurate output.",
    },
    {
      label: "AI Quiz Builder",
      description:
        "Turn study materials into multiple-choice and short-answer quizzes, automatically structured for effective recall practice.",
    },
    {
      label: "Study Decks",
      description:
        "Organize generated content into reusable decks. Review them anytime, share with classmates, or build on existing material.",
    },
    {
      label: "AI Tutor Chat",
      description:
        "Ask follow-up questions about any topic within your study session. Like office hours, but available anytime.",
    },
    {
      label: "Subscriptions & Credits",
      description:
        "Flexible pricing with a subscription tier and credit top-ups. Payment processing handled through PayMongo.",
    },
    {
      label: "Privacy-First Architecture",
      description:
        "User data is handled responsibly. Legal pages, clear data practices, and compliance-aware design from day one.",
    },
  ],

  stack: [
    "React",
    "Vite",
    "TypeScript",
    "Supabase",
    "Vercel",
    "Groq",
    "Supadata",
    "Resend",
    "PayMongo",
  ],

  credibility: [
    "Real payment flow with PayMongo integration",
    "Legal pages, terms, and privacy policy",
    "Auth, sessions, and account lifecycle management",
    "Deployed on production infrastructure (Vercel + Supabase)",
    "Privacy-conscious design and responsible data handling",
    "1,000+ users in the first 3 months",
    "Structured for real launch, not just demonstration",
  ],
};

// ── Capabilities ────────────────────────────
export const CAPABILITIES = [
  {
    icon: "layers",
    title: "Frontend Product Development",
    description:
      "Building React interfaces with real users in mind. Accessibility, responsiveness, and interaction quality are part of the spec, not afterthoughts.",
  },
  {
    icon: "compass",
    title: "Interface Design Thinking",
    description:
      "Information architecture, user flows, and visual hierarchy. Design decisions are made in service of the product goal, not aesthetic preference.",
  },
  {
    icon: "shield",
    title: "Auth & Account Flows",
    description:
      "Supabase-powered authentication, session management, and user lifecycle. Built to be secure, reliable, and frictionless.",
  },
  {
    icon: "cpu",
    title: "AI-Powered Workflows",
    description:
      "Integrating large language models and external APIs to generate genuine educational value from raw, unstructured input.",
  },
  {
    icon: "database",
    title: "AI Brains for Businesses",
    description:
      "Turning a company's own documents, records, and knowledge into a queryable AI system: ingestion pipelines, vector embeddings, and retrieval-augmented generation, connected to real tools through MCP servers rather than a chatbot that only knows what it was trained on.",
  },
  {
    icon: "creditcard",
    title: "Subscription & Payment Integration",
    description:
      "End-to-end payment flows via PayMongo: pricing pages, plan upgrades, credit top-ups, and real transaction handling.",
  },
  {
    icon: "globe",
    title: "Deployment & Product Operations",
    description:
      "Shipping on Vercel, managing environments with Railway and Cloudflare, handling secrets responsibly, and maintaining production uptime discipline.",
  },
  {
    icon: "file",
    title: "Privacy & Compliance-Aware Execution",
    description:
      "Legal pages, privacy-first data handling, and responsible product design built in from the start, not bolted on later.",
  },
  {
    icon: "anchor",
    title: "Product Thinking & Execution",
    description:
      "Defining what to build and why. Scoping features, making tradeoffs, and moving from idea to shipped with real structure.",
  },
];

// ── Philosophy / Principles ─────────────────
export const PHILOSOPHY = [
  {
    number: "01",
    title: "Build things that are actually useful.",
    body:
      "The measure of a product is whether people use it because it helps them, not because it's impressive in a demo.",
  },
  {
    number: "02",
    title: "Reduce friction at every step.",
    body:
      "Every extra tap, every confusing label, every slow response costs someone's attention. Simplicity is an act of respect.",
  },
  {
    number: "03",
    title: "Ship with intention, not just speed.",
    body:
      "Responsible shipping means understanding the implications before launch: legally, technically, and for the people using it.",
  },
  {
    number: "04",
    title: "Design for the person using it.",
    body:
      "Not for the portfolio reviewer. Not for the investor deck. For the student at midnight trying to pass an exam tomorrow.",
  },
  {
    number: "05",
    title: "Own the full stack.",
    body:
      "Product thinking, code, integrations, payments, legal groundwork. Doing the unglamorous parts is what separates real products from demos.",
  },
];

// ── Experience ──────────────────────────────
// Source of truth: the Nov 2026 resume. Each bullet is a bold lead phrase plus the detail.
export interface ExperienceBullet {
  lead?: string;
  text: string;
}

export interface ExperienceItem {
  role:       string;
  company:    string;
  descriptor?: string;
  location?:  string;
  url?:       string;
  type?:      string;
  period:     string;
  summary?:   string;
  bullets:    ExperienceBullet[];
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    role:       "Software AI Developer",
    company:    "Prime AI LLC",
    descriptor: "US AI development agency",
    location:   "Remote, United States",
    type:       "Contract",
    period:     "August 2026 to Present",
    summary:
      "Four client engagements, two live in production; Claude Code builder agents gated by separate reviewer agents.",
    bullets: [
      {
        lead: "AI customer-support desk, live (US direct-response e-commerce group).",
        text: "Reads Microsoft 365 mailboxes, pulls order and subscription context from Shopify, Recharge, Loop and Klaviyo, and drafts Claude replies that a human approves. Auto-send ships off behind two flags and a default-paused kill switch.",
      },
      {
        lead: "Production reliability.",
        text: "Cut a query from 16.9 s to 7 ms after it passed every test, then added a read-only SQL preflight on the real database and EXPLAIN ANALYZE on every query shape to the release process. Brought a regex over hostile email text from 34 s to about 360 ms on a 10 million character input, with timing tests.",
      },
      {
        lead: "Sales ledger, live (same group).",
        text: "Shopify and ClickBank ledger on a 15-minute pull, with refunds and chargebacks, reconciled against raw rows; the reconciliation caught three wrong founder-visible numbers.",
      },
      {
        lead: "Voice agent, demoed.",
        text: "Consent-gated checkout-recovery calls on Retell AI, shown to the founders on sample data.",
      },
      {
        lead: "Cited-answer RAG assistant (physician-coaching company, client demo).",
        text: "Hybrid retrieval (BM25 plus OpenAI embeddings) over calls, transcripts, emails and course material. Every answer cites its source line and is checked against what was retrieved. A 15-tool agent calls CRM and knowledge tools in parallel; Deepgram and ElevenLabs add voice.",
      },
      {
        lead: "iPhone app in TestFlight (automotive finance coaching platform).",
        text: "Led an Expo and React Native app that records deal conversations with the screen locked and feeds AI grading. Names and amounts are redacted before any model sees a transcript. 11+ TestFlight builds, plus Android (emulator, 12 of 17 flows pass) and Apple Watch (simulator) builds.",
      },
      {
        lead: "Backend, email and push.",
        text: "Run the inherited Node, Express and Postgres backend on Railway (28 migrations): staging first, production on explicit sign-off with a recorded rollback target. Resend for invites and password resets; an Expo push outbox with bounded retries, built and deployed behind a feature switch.",
      },
      {
        lead: "Sales command centre (coaching company, inherited codebase, demo).",
        text: "Built a call-grading engine that validates model output (unknown criteria rejected), extended the GoHighLevel and Stripe sold-versus-collected reconciliation with email and product-code matching, and fixed a sync that reported success while reading nothing.",
      },
      {
        lead: "AI engineering practice.",
        text: "Built a multi-agent build and review pipeline where a fixer never confirms its own fix, plus local-LLM tooling: verified quote extraction and an 8-task eval cut from real git history with deterministic graders.",
      },
    ],
  },
  {
    role:       "Full Stack Developer",
    company:    "Digital Benefits Pte. Ltd. (trading as WiBiz)",
    descriptor: "Singapore software company building client platforms",
    location:   "Remote, Singapore",
    period:     "May 2026 to October 2026",
    bullets: [
      {
        lead: "Five production products.",
        text: "Built and shipped five multi-tenant client products on Node.js, Express, React, Next.js and PostgreSQL: live-music booking, bank and card-issuer golf concierge, golf club membership, referral-reseller sales and event ticketing. The booking platform served an ops team and about 100 musicians in four server-enforced roles.",
      },
      {
        lead: "Security.",
        text: "Found and fixed a critical cross-tenant data leak, closed stored XSS and OTP brute-force gaps, moved password hashing from SHA-256 to bcrypt, and closed a login timing oracle.",
      },
      {
        lead: "Data integrity.",
        text: "Made money and booking paths safe against double submits and retries: atomic update guards on invoice and contract signing and token redemption, idempotent cron jobs and commission calculation, and double-booking prevention on every write path.",
      },
      {
        lead: "Integrations and AI.",
        text: "Built Twilio WhatsApp reminders and a conversational bot whose confirm-back gate stops the LLM from acting on its own reading of free text. Added Claude and Groq assistants with tool calls and provider fallback, ElevenLabs voice mode, two-way CRM sync with workflow automation, and Stripe Checkout with signed webhooks.",
      },
      {
        lead: "Delivery.",
        text: "Rewrote a legacy native-http and MySQL app onto Express, Postgres and React in 2 days. Took a referral-reseller portal from MVP to production-ready in 3 days, then through a 30-case QA sprint with all cases passing.",
      },
    ],
  },
  {
    role:       "Founder and Developer",
    company:    "Armonia Information Technology Services",
    descriptor: "Self-employed, Liloan, Cebu",
    url:        "www.armoniait.com",
    period:     "April 2026 to Present",
    bullets: [
      {
        text: "Registered IT and SaaS business. Developer of its AI study platform, Tuon (see Projects).",
      },
    ],
  },
  {
    role:       "Freelance Web Developer",
    company:    "Self-employed, Cebu, Philippines",
    period:     "2024 to Present",
    bullets: [
      {
        text: "Built responsive websites for local Cebu businesses, including e-commerce shops, restaurant sites and service platforms with custom checkout flows and SEO.",
      },
    ],
  },
];

// ── Technical skills (resume) ────────────────
export const SKILLS = [
  { label: "AI and LLM",              items: "Claude API, OpenAI API, Groq, embeddings, hybrid RAG, pgvector, tool-calling agents, evals, MCP, local LLMs" },
  { label: "Voice and messaging",     items: "Deepgram, ElevenLabs, Retell AI (pilot), Twilio WhatsApp, Resend, Expo push" },
  { label: "Languages and web",       items: "TypeScript, JavaScript (Node.js), SQL, Swift, Python, React, Next.js, Vite, Express, Tailwind CSS" },
  { label: "Data and cloud",          items: "PostgreSQL, Supabase, SQL migrations, row-level security, Railway, Vercel, Cloudflare R2, Docker" },
  { label: "Mobile and integrations", items: "Expo, React Native, SwiftUI, watchOS, EAS, TestFlight, GoHighLevel, Stripe, Shopify" },
  { label: "Testing and quality",     items: "Playwright, Vitest, Jest, PGlite, EXPLAIN ANALYZE, secret scanning" },
];

// ── Education, certifications and awards (resume) ──
export const EDUCATION = {
  degree:     "BS Information Technology",
  school:     "University of Cebu Lapu-Lapu and Mandaue",
  period:     "2023 to Expected 2027",
  details:    "GWA: 1.3 (1.0 highest) | Dean's Lister | Student Leader / SBO",
  highSchool: "Senior High: Graduated with Honors",
};

export const CERTIFICATIONS = [
  "Anthropic Academy (May 2026): 7 courses including AI Fluency: Framework and Foundations (10/10), Building with the Claude API, Claude Code 101, Introduction to Agent Skills",
  "Cisco Cybersecurity: Introduction to Cybersecurity",
  "1st Place Champions, Paytaca Cash 3.0 Bitcoin Cash Hackathon (ReStart, blockchain rehabilitation credential platform)",
  "4th Place, 12th UC Hackathon, ICT Congress, University of Cebu",
  "3rd Place, Hackathon Challenge, CCS Innovation Days, UCLM",
];

// ── About section ────────────────────────────
export const ABOUT = {
  short:
    "I'm an AI engineer based in Cebu, Philippines. At Prime AI LLC I build LLM products for clients: a human-approved AI support desk in production, a cited-answer RAG assistant, voice agents and an iPhone app in TestFlight. From May to October 2026 I was also a Full Stack Developer at Digital Benefits Pte. Ltd., where I built and shipped five multi-tenant client products. I also founded Armonia Information Technology Services, a registered IT and SaaS business.",
  extended: [
    "My team and I won Champions at the Paytaca CASH 3.0 Bitcoin Cash Hackathon 2026 with ReStart, a blockchain-powered rehabilitation credential platform we built in 48 hours. It is one of the projects I am most proud of, built under real pressure with real stakes.",
    "What I've found is that building software seriously is its own education. Every product decision forces clarity. Every integration teaches you something new. Every user interaction shows you where you made the wrong assumption.",
    "I work across the full product surface: frontend code, database design, API integrations, AI and automation pipelines, payment flows, deployment, and the operational discipline that any real system requires. Not because I can do everything perfectly, but because understanding the whole system makes every part of it better.",
  ],
  tags: [
    "AI Engineer",
    "RAG & Agents",
    "Voice AI",
    "Mobile",
    "Founder",
    "Hackathon Champion",
    "Cebu, Philippines",
  ],
  // Profile photo placed in public/ProfilePic.jpg
  photo: "/ProfilePic.jpg" as string | null,
};

// ── Other Projects ──────────────────────────
export const OTHER_PROJECTS = [
  {
    title: "Tuon",
    slug: "tuon",
    description:
      "An AI-powered study platform that generates flashcards and quizzes from typed topics, PDFs, or YouTube links, with an AI tutor chat, study decks, subscription billing, and production deployment end to end. 1,000+ users in the first 3 months.",
    url: TUON.url,
    role: "Founder & Developer",
    tags: ["React", "TypeScript", "Supabase", "Groq", "PayMongo", "Vercel"],
    status: TUON.status,
  },
  {
    title: "ReStart",
    slug: "restart",
    description:
      "1st Place — Paytaca Cash 3.0 Bitcoin Cash Hackathon. A counselor-facing rehabilitation credential platform that writes verified program milestones permanently to the Bitcoin Cash blockchain via CashScript smart contracts. Case workers register patients, sign and record real-world milestones on-chain as they happen, and issue tamper-proof completion credentials when a program finishes. Anyone — an employer, parole board, or partner agency — can verify the credential directly against the blockchain with no login and no middleman. Sensitive counseling data stays off-chain in Supabase; only the milestone and completion events are locked on-chain, exactly the part that needs to be tamper-proof.",
    url: "https://restart-bch.vercel.app",
    role: "Developer",
    tags: ["Next.js", "React", "Supabase", "Bitcoin Cash", "CashScript", "CashTokens", "Blockchain"],
    status: "Live",
  },
  {
    title: "VAMP Productions Platform",
    slug: "vamp",
    description:
      "A bespoke operations platform for VAMP Productions, a Singapore-based live music agency, replacing a manual Excel-and-phone-call workflow. The ops team manages gigs end to end — creating events, slotting ~100 roster musicians through a lineup auto-fill engine, sending WhatsApp invitations via GoHighLevel, and tracking confirmations, declines, and two-cycle payment runs. Musicians get a self-service portal to view bookings, set availability, and message the team. Built around five role-scoped surfaces — Command Centre, Monthly Schedule, Gig Chats, Musician Portal, and Lineup Engine — with magic-link onboarding and role-based access (MASTER, OPS, DESIGNER, MUSICIAN).",
    url: "https://vamp.wibiz.ai",
    role: "Full Stack Developer",
    tags: ["Next.js 15", "TypeScript", "PostgreSQL", "Railway", "GoHighLevel"],
    status: "Live",
  },
  {
    title: "AutoSales AI Portal",
    slug: "autosalesai",
    description:
      "A two-sided partner portal for an AI sales reseller program. Agents onboard and track leads, referral links, commissions, and their upline/downline team. Admins review and approve agents, attribute leads by referral code, and manage commission payouts. Webhook-driven sales events feed a payout state machine, with contacts, tags, and pipeline data synced to GoHighLevel.",
    url: "https://agents.autosales.wibiz.ai",
    role: "Full Stack Developer",
    tags: ["React", "TypeScript", "Express", "PostgreSQL", "GoHighLevel"],
    status: "Live",
  },
  {
    title: "BorderlessClub",
    slug: "borderlessclub",
    description:
      "A premium golf club tee-time booking and membership management platform with three role-scoped surfaces: a passwordless member portal (magic-link) for requesting and tracking tee times, a passwordless course-staff portal for confirming or declining bookings, and an ops admin dashboard for managing bookings, members, courses, and approvals — with CRM automation running silently in the background.",
    url: "https://borderlessclub.wibiz.ai",
    role: "Full Stack Developer",
    tags: ["React", "TypeScript", "Express", "PostgreSQL", "Railway", "GoHighLevel"],
    status: "Live",
  },
  {
    title: "ApexLynx",
    slug: "apexlynx",
    description:
      "A legacy native-http and MySQL app rewritten onto Express, PostgreSQL and React in 2 days: a multi-portal operations platform for a leisure and membership-card program, with role-scoped access across super-admin, admin, command-centre, club, and cardmember surfaces. The Command Centre dashboard drives daily operations with real-time polling, SLA auto-flagging, and webhook integrations. Staff access is token- and credential-based with HMAC-signed session management.",
    url: "https://apexlynx.com",
    role: "Full Stack Developer",
    tags: ["Node.js", "Express", "PostgreSQL", "React", "Webhooks", "RBAC", "Railway"],
    status: "Live",
  },
  {
    title: "PSITS Voting System",
    description:
      "An online voting platform built for the Philippine Society of Information Technology Students at my university. Used by the department to elect new officers each year. Built as a collaborative project with fellow developers.",
    url: "https://psits-voting.vercel.app",
    role: "Co-developer",
    tags: ["React", "Vercel", "Collaborative"],
    status: "Live",
  },
  {
    title: "Freesoul Cyber Gadgets",
    description:
      "Website for a gadget and electronics repair shop based in Cebu, Philippines. Covers phone, laptop, camera, and gaming console repairs. Freesoul holds TESDA NC2 Electronics Repair certification and an NTC Mobile Phone Service Center Permit, and is the only camera shop inside a mall in Cebu offering DSLR and mirrorless camera repairs.",
    url: "https://freesoul-ph.vercel.app",
    role: "Web Designer & Developer",
    tags: ["React", "Vite", "Tailwind CSS", "Framer Motion"],
    status: "Live",
  },
  {
    title: "S&R Pastry Shop",
    description:
      "A high-performance e-commerce web app for a Cebu-based bakery with a 'Premium & Bubbly' aesthetic. Features a custom checkout flow that formats and copies order details to the clipboard before redirecting to Facebook Messenger — bridging the gap between a polished web store and the shop's GCash/Messenger workflow. Includes real-time store status (PST), persistent cart via LocalStorage, staggered Framer Motion animations, Quick View modals, category filtering, and minimum order logic.",
    url: "https://s-and-r-pastry-shop.vercel.app",
    role: "Web Designer & Developer",
    tags: ["Next.js 14", "TypeScript", "Tailwind CSS", "Framer Motion"],
    status: "Live",
  },
  {
    title: "BST Sweetbakes",
    description:
      "A premium digital experience for a custom cake and dessert studio. Built around a 'conversational commerce' model that bypasses cold checkout forms in favor of a direct Facebook Messenger integration — letting customers discuss bespoke cake designs with the baker directly. Features a custom OrderModalProvider, dynamic flavor showcase, animated storytelling with Framer Motion, and full SEO/Open Graph optimization.",
    url: "https://bst-sweetbakes.vercel.app",
    role: "Web Designer & Developer",
    tags: ["Next.js 15", "TypeScript", "Tailwind CSS 4", "Framer Motion"],
    status: "Live",
  },
  {
    title: "OurDeliBread",
    description:
      "A modern digital storefront for a boutique Filipino bakery featuring a 3-phase ordering engine (Selection → Logistics → Fulfillment) with real-time subtotal calculations, category filtering, and complex state management. Omnichannel checkout routes structured order manifests via Facebook Messenger or Email, matching the bakery's existing workflow. Implements branch-specific fulfillment (pickup or delivery) and a premium 'Jadehaerys' design system with glassmorphism and amber-toned gradients.",
    url: "https://our-deli-bread.vercel.app",
    role: "Web Designer & Developer",
    tags: ["Next.js", "TypeScript", "Tailwind CSS 4", "Framer Motion"],
    status: "Live",
  },
  {
    title: "Maribago Grill",
    description:
      "Restaurant website for a seafood & grill oasis established in 2003 on Mactan Island, Cebu. Built around the venue's sea-and-open-flame identity with a full menu showcase, reservations flow, private dining section, and brand story. The design captures the laid-back, eclectic atmosphere of a destination where locals and foreign tourists converge.",
    url: "https://maribago-grill.vercel.app",
    role: "Web Designer & Developer",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    status: "Live",
  },
  {
    title: "J'J Flower Shop",
    description:
      "Website for a premium flower shop in Cordova, Cebu, anchored in a 'Nature's Elegance' brand identity. Features a product catalog, seasonal offers, testimonials, and a direct ordering flow. Designed to showcase the organic beauty of floral arrangements while driving online discoverability for a local shop.",
    url: "https://jj-flower.vercel.app",
    role: "Web Designer & Developer",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    status: "Live",
  },
  {
    title: "Armonia",
    description:
      "Company website for Armonia Information Technology Services — a DTI-registered IT services firm based in Liloan, Cebu. Showcases the company's services, project portfolio, compliance credentials, and contact information. Built to communicate professionalism and reliability for a technology-driven business serving local and national clients.",
    url: "https://www.armoniait.com",
    role: "Founder & Developer",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    status: "Live",
  },
];
