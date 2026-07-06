/** All projects. `featured` ones render as large cards; the rest as compact cards. */

export type Project = {
  name: string;
  blurb: string;
  role: string;
  teamSize?: string;
  /** Accent hue for the cover gradient & monogram */
  color: string;
  tech: string[];
  featured?: boolean;
  /** Optional cover image path (in /public). Falls back to gradient monogram placeholder. */
  image?: string;
  /** Case-study bullets shown in the project modal. */
  details?: string[];
  /** External links (live site, repo, …) shown in the project modal. */
  links?: { label: string; url: string }[];
};

export const projects: Project[] = [
  {
    name: "Repeat.gg",
    image: "/repeat.webp",
    details: [
      "Esports tournaments run on tight schedules with real prize money — registration, matchmaking, and reward payouts have to stay correct under heavy concurrent load.",
      "Owned features end-to-end: from Next.js UI through NestJS microservices communicating over Kafka.",
      "Worked on the PHP/Symfony → NestJS migration path, modernizing game-integration services without downtime for live tournaments.",
      "Collaborated in a ~30-person product team across engagement, retention, and platform-reliability initiatives.",
    ],
    links: [{ label: "repeat.gg", url: "https://www.repeat.gg" }],
    color: "#8b5cf6",
    blurb:
      "Large-scale esports tournament platform serving millions of users — tournament registration, matchmaking, rewards, and player engagement.",
    role: "Senior Full-stack Developer",
    teamSize: "30",
    tech: ["NestJS", "Next.js", "React", "MySQL", "MongoDB", "Kafka"],
    featured: true,
  },
  {
    name: "Nuro",
    details: [
      "Logistics operations juggle dispatch, tracking, and exceptions in real time — Nuro layers AI over these workflows to reduce manual coordination.",
      "Built full-stack features on a fully type-safe chain: React → ORPC → Fastify → Drizzle → PostgreSQL, so API contract drift is caught at compile time.",
      "Worked directly with product and design in a 7-person team, shaping features from concept to shipped UI.",
      "Contributed to system architecture and query-level performance work as data volume grew.",
    ],
    color: "#0ea5e9",
    blurb:
      "AI-powered logistics platform with type-safe APIs and data models for operational workflows, built end-to-end with the team.",
    role: "Senior Full-stack Developer",
    teamSize: "7",
    tech: ["Fastify", "ORPC", "Drizzle", "React", "PostgreSQL", "Better-auth"],
    featured: true,
  },
  {
    name: "Acconto",
    image: "/acconto.webp",
    details: [
      "Accounting teams lose hours to manual document entry — Acconto extracts, validates, and routes financial documents automatically.",
      "Built the extraction pipeline combining AWS Textract (OCR) with OpenAI models for field-level validation and classification.",
      "Designed the human-in-the-loop review flow in React so accountants approve edge cases instead of retyping documents.",
      "In a 4-person team, owned backend architecture decisions across the document workflow services.",
    ],
    links: [{ label: "acconto.ai", url: "https://acconto.ai" }],
    color: "#10a37f",
    blurb:
      "Intelligent document processing platform — AI-powered extraction, validation, and workflow automation with OpenAI and AWS Textract.",
    role: "Senior Full-stack Developer",
    teamSize: "4",
    tech: ["NestJS", "React", "MongoDB", "OpenAI", "AWS Textract"],
    featured: true,
  },
  {
    name: "DOE CPT",
    details: [
      "Government platforms demand strict compliance, audit trails, and zero-surprise releases — while coordinating engineers across two continents and time zones.",
      "Led 16 developers (offshore + US-based) as Technical Lead: owned architecture reviews, delivery quality, and stakeholder communication.",
      "Established the team's engineering practices — code review standards, branching strategy, and release process — that outlived the project phase.",
      "Stayed hands-on: built cloud-native services with NestJS, PostgreSQL, and AWS alongside the team.",
    ],
    color: "#6366f1",
    blurb:
      "Enterprise-scale government application. Led 16 developers (offshore + US), owned system architecture and engineering best practices.",
    role: "Technical Lead",
    teamSize: "16",
    tech: ["NestJS", "Angular", "AWS", "PostgreSQL"],
    featured: true,
  },
  {
    name: "VizPlatform",
    image: "/vizplatform.webp",
    details: [
      "Every new enterprise product was rebuilding auth, audit logging, and user management from scratch — VizPlatform turned those into shared, versioned platform modules.",
      "Designed the module versioning strategy with automated git tagging and release-note generation, so products could upgrade platform modules safely and independently.",
      "Built the microservice architecture on AWS that multiple enterprise products now deploy on.",
      "The shared components measurably accelerated new product spin-up across the organization.",
    ],
    color: "#0d9488",
    blurb:
      "PaaS on AWS — reusable enterprise modules (auth, audit logging, multi-language, user management) with plugin architecture, module versioning, and automated releases accelerating multiple products.",
    role: "Senior Software Engineer",
    teamSize: "10",
    tech: ["Microservices", "NestJS", "React", "AWS", "PostgreSQL", "GitLab CI/CD"],
    featured: true,
  },
  {
    name: "VizBPP",
    details: [
      "First product built on the shared Viz platform — proving the platform's module reuse model in production.",
      "Led the 10-developer team: owned architecture reviews, delivery quality, and coordination with the platform team.",
      "Fed real-world integration feedback back into the platform modules, improving them for every later product.",
    ],
    color: "#f59e0b",
    blurb:
      "Scalable microservice product built on the shared Viz platform, deployed on AWS with reusable enterprise modules.",
    role: "Technical Lead",
    teamSize: "10",
    tech: ["Microservices", "NestJS", "React", "AWS", "PostgreSQL", "SendGrid"],
    featured: true,
  },
  {
    name: "AWS Marketplace SaaS Integration",
    details: [
      "Implemented the SaaS customer registration and onboarding flow through AWS Marketplace.",
      "Customized request handling at the edge with Lambda@Edge and CloudFront Functions.",
      "Automated subscription handling and customer provisioning with Cognito and NestJS.",
    ],
    color: "#ec7211",
    blurb:
      "SaaS customer onboarding through AWS Marketplace — automated registration, subscription handling, and edge-level CloudFront customization.",
    role: "Senior Software Engineer",
    tech: ["AWS Marketplace", "Lambda@Edge", "CloudFront Functions", "Cognito", "NestJS"],
  },
  {
    name: "FDB Healthcare Integrations",
    details: [
      "Integrated FDB Cloud API and FDB Navigo API healthcare data services.",
      "Managed authentication and enterprise system connectivity.",
    ],
    color: "#0891b2",
    blurb:
      "Enterprise healthcare data connectivity with First Databank — FDB Cloud & Navigo API integrations and authentication management.",
    role: "Senior Software Engineer",
    tech: ["FDB Cloud API", "FDB Navigo API", "NestJS", "AWS"],
  },
  {
    name: "Gaming & Lobby Platform",
    details: [
      "Built lobby management with transaction processing and status workflow management.",
      "Implemented real-time functionality with NestJS, MongoDB, and Mongoose.",
    ],
    color: "#e11d48",
    blurb:
      "Real-time lobby management with transaction processing and status workflow management for live gaming experiences.",
    role: "Senior Software Engineer",
    tech: ["NestJS", "MongoDB", "Mongoose", "TypeScript", "WebSocket"],
  },
  {
    name: "Riot Games API Integration",
    details: [
      "Migrated a legacy PHP implementation, converting Symfony services to NestJS.",
      "Integrated with the Riot Games API and refactored the architecture for maintainability.",
    ],
    color: "#d32936",
    blurb:
      "Migrated a legacy PHP/Symfony integration to NestJS — refactored the architecture for maintainability and modern Riot API connectivity.",
    role: "Senior Software Engineer",
    tech: ["PHP", "Symfony", "Doctrine", "NestJS", "TypeScript"],
  },
];
