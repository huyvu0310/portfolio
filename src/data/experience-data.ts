/** Work history, notable achievements, education, and certificates. */

export type Experience = {
  company: string;
  role: string;
  period: string;
  points: string[];
};

export const experiences: Experience[] = [
  {
    company: "fram^",
    role: "Senior Software Engineer",
    period: "Jan 2025 – Present",
    points: [
      "Deliver end-to-end features across frontend and backend with scalable, high-quality implementations.",
      "Design microservices with AWS Lambda (Node.js) and NestJS in an event-driven architecture with Kafka.",
      "Migrate legacy PHP services to NestJS, improving scalability, maintainability, and performance.",
      "Design and optimize MySQL/MongoDB databases for large-scale data; maintain test coverage with Jest.",
    ],
  },
  {
    company: "Original Ventures",
    role: "Senior Software Engineer",
    period: "Aug 2025 – Mar 2026",
    points: [
      "Built scalable backend services with a microservices architecture on AWS (Lambda, ECS).",
      "Led migration of legacy services to Node.js/NestJS, reducing technical debt across core modules.",
      "Designed and optimized MySQL schemas and queries, improving API performance at scale.",
      "Delivered complex domain features (pharmacy workflows, rental systems) with backward compatibility.",
      "Improved observability and CI/CD workflows, reducing debugging time and increasing release stability.",
    ],
  },
  {
    company: "DataHouse Asia",
    role: "Senior Software Engineer · Technical Lead",
    period: "Jul 2020 – Jan 2025",
    points: [
      "Designed RESTful APIs with Node.js and NestJS and built React/Angular frontends integrated with third-party services.",
      "Led web applications from inception to deployment; established and maintained CI/CD pipelines on AWS.",
      "Configured highly available, scalable AWS infrastructure across multiple projects.",
      "Conducted onsite knowledge transfer in the US, mentored junior developers, and ran regular code reviews.",
    ],
  },
  {
    company: "Technocom",
    role: "Software Engineer",
    period: "Jan 2020 – Jun 2020",
    points: [
      "Designed and implemented APIs handling requests between applications and databases.",
      "Built responsive frontend components with HTML, CSS, modern JavaScript (ES6+), and React.",
      "Collaborated with frontend developers, designers, and product managers to ship high-quality web apps.",
    ],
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
} as const;

export const certificates = ["TOEIC 850"] as const;
