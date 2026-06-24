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
      "Developed features for a large-scale esports tournament platform serving millions of users.",
      "Built tournament registration, matchmaking, rewards, and player engagement features.",
      "Designed and implemented scalable backend services using NestJS and Kafka.",
      "Developed end-to-end features across React/Next.js frontend and backend microservices.",
      "Contributed to platform performance, reliability, and user retention initiatives.",
    ],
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
      "Built full-stack features using React, Fastify, ORPC, and PostgreSQL.",
      "Designed type-safe APIs and data models for operational workflows.",
      "Collaborated closely with product and design teams on user-facing functionality.",
      "Contributed to system architecture and performance optimization.",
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
      "Built AI-powered document processing workflows using OpenAI and AWS Textract.",
      "Developed backend services for document extraction, validation, and workflow automation.",
      "Implemented React-based interfaces for document review and approval processes.",
      "Integrated cloud-native AWS services for scalable document processing.",
    ],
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
      "Led a team of 16 developers, including offshore and US-based engineers.",
      "Designed and reviewed system architecture for enterprise-scale government applications.",
      "Coordinated technical delivery across multiple teams and stakeholders.",
      "Mentored engineers and established engineering best practices.",
      "Built cloud-native services using NestJS, PostgreSQL, and AWS.",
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
      "Developed reusable platform modules: authentication, audit logging, multi-language support, and user management.",
      "Built scalable microservice architecture deployed on AWS.",
      "Enabled multiple enterprise products to accelerate development by reusing shared platform components.",
      "Designed module versioning strategy with automated git tagging and release processes.",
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
      "Led a 10-developer team building a microservice product on the shared Viz platform.",
      "Owned architecture reviews and delivery quality across the product.",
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
