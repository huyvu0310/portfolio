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
};

export const projects: Project[] = [
  {
    name: "Repeat.gg",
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
    color: "#ec7211",
    blurb:
      "SaaS customer onboarding through AWS Marketplace — automated registration, subscription handling, and edge-level CloudFront customization.",
    role: "Senior Software Engineer",
    tech: ["AWS Marketplace", "Lambda@Edge", "CloudFront Functions", "Cognito", "NestJS"],
  },
  {
    name: "FDB Healthcare Integrations",
    color: "#0891b2",
    blurb:
      "Enterprise healthcare data connectivity with First Databank — FDB Cloud & Navigo API integrations and authentication management.",
    role: "Senior Software Engineer",
    tech: ["FDB Cloud API", "FDB Navigo API", "NestJS", "AWS"],
  },
  {
    name: "Gaming & Lobby Platform",
    color: "#e11d48",
    blurb:
      "Real-time lobby management with transaction processing and status workflow management for live gaming experiences.",
    role: "Senior Software Engineer",
    tech: ["NestJS", "MongoDB", "Mongoose", "TypeScript", "WebSocket"],
  },
  {
    name: "Riot Games API Integration",
    color: "#d32936",
    blurb:
      "Migrated a legacy PHP/Symfony integration to NestJS — refactored the architecture for maintainability and modern Riot API connectivity.",
    role: "Senior Software Engineer",
    tech: ["PHP", "Symfony", "Doctrine", "NestJS", "TypeScript"],
  },
];
