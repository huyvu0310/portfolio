/** Work history, notable achievements, education, and certificates. */

export type Experience = {
  company: string;
  role: string;
  period: string;
  /** Optional context line rendered under the role (e.g. concurrent roles). */
  note?: string;
  points: string[];
  /** Core stack per engagement — rendered as the service-history mono stack line. */
  tech?: string[];
};

export const experiences: Experience[] = [
  {
    company: "fram^",
    role: "Senior Software Engineer",
    period: "Jan 2025 – Present",
    points: [
      "Own end-to-end delivery of product features across a React/Next.js frontend and NestJS backend microservices.",
      "Design event-driven microservices on AWS Lambda (Node.js) and NestJS, using Kafka as the messaging backbone.",
      "Lead the migration of legacy PHP/Symfony services to NestJS, retiring legacy infrastructure while keeping the platform live for its users.",
      "Model and tune MySQL/MongoDB schemas for large-scale tournament data; guard regressions with Jest test coverage.",
    ],
    tech: ["nestjs", "next.js", "lambda", "kafka", "mysql", "mongodb"],
  },
  {
    company: "Original Ventures",
    role: "Senior Software Engineer",
    period: "Aug 2025 – Mar 2026",
    note: "Concurrent engagement alongside fram^",
    points: [
      "Built backend services in a microservices architecture on AWS (Lambda, ECS) for pharmacy and rental-marketplace products.",
      "Led the migration of legacy services to Node.js/NestJS, cutting technical debt across the core domain modules.",
      "Redesigned MySQL schemas and queries behind the highest-traffic API endpoints to keep response times flat as data grew.",
      "Shipped complex domain features (pharmacy workflows, rental systems) without breaking existing API consumers.",
      "Hardened observability and CI/CD workflows, shortening debugging cycles and making releases predictable.",
    ],
    tech: ["nestjs", "lambda", "ecs fargate", "mysql"],
  },
  {
    company: "DataHouse Asia",
    role: "Senior Software Engineer · Technical Lead",
    period: "Jul 2020 – Jan 2025",
    points: [
      "Grew from engineer to Technical Lead of a 16-person offshore + US team delivering an enterprise government platform.",
      "Designed RESTful APIs with Node.js/NestJS and built React and Angular frontends integrated with third-party services.",
      "Took web applications from inception to production; owned the AWS infrastructure and CI/CD pipelines behind them.",
      "Delivered onsite knowledge transfer to client teams in the US; mentored junior developers and ran regular code reviews.",
    ],
    tech: ["nestjs", "react", "angular", "aws", "gitlab ci/cd"],
  },
  {
    company: "Technocom",
    role: "Software Engineer",
    period: "Jan 2020 – Jun 2020",
    points: [
      "Designed and implemented APIs handling requests between applications and databases.",
      "Built responsive frontend components with HTML, CSS, modern JavaScript (ES6+), and React.",
      "Collaborated with designers and product managers to ship high-quality web apps.",
    ],
    tech: ["react", "javascript"],
  },
];

/** Notable technical achievements — rendered as the Highlights section. */
export const achievements = [
  {
    icon: "ri-cloud-line",
    color: "#ec7211",
    title: "Large-scale AWS architecture",
    desc: "Designed and maintained systems on ECS Fargate with Application Load Balancers, microservices, and cross-account AWS access via STS credential management.",
  },
  {
    icon: "ri-git-merge-line",
    color: "#fc6d26",
    title: "CI/CD automation",
    desc: "Implemented GitLab CI/CD pipelines, Docker build automation, deployment automation, and release versioning workflows.",
  },
  {
    icon: "ri-puzzle-2-line",
    color: "#8b5cf6",
    title: "Platform engineering",
    desc: "Created strategies for module versioning, automated git tagging, release-note generation, and shared platform components.",
  },
  {
    icon: "ri-restart-line",
    color: "#0d9488",
    title: "Legacy modernization",
    desc: "Migrated PHP/Symfony monoliths to NestJS, TypeScript, and cloud-native services — improving scalability and maintainability.",
  },
] as const;

export const education = {
  school: "Da Nang University of Science & Technology",
  degree: "Engineer's Degree, Information Technology",
  period: "2016 – 2020",
  /** Extra credentials shown inside the Education card. */
  extras: ["TOEIC 850 — English proficiency"],
} as const;
