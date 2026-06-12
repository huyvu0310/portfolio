/** Tech stack grouped by domain (icon = RemixIcon class). */

export type SkillGroup = {
  title: string;
  icon: string;
  /** Accent hue for the group header icon chip */
  color: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Backend",
    color: "#539e43",
    icon: "ri-server-line",
    skills: [
      "Node.js",
      "TypeScript",
      "NestJS",
      "Express.js",
      "Fastify",
      "REST APIs",
      "GraphQL",
      "WebSocket / SSE",
      "Kafka",
      "JWT / OAuth",
      "AWS Cognito",
    ],
  },
  {
    title: "Frontend",
    color: "#0ea5e9",
    icon: "ri-layout-4-line",
    skills: [
      "React",
      "Next.js",
      "Angular",
      "Vite",
      "PWA",
      "JavaScript (ES6+)",
      "HTML / CSS",
    ],
  },
  {
    title: "Databases",
    color: "#336791",
    icon: "ri-database-2-line",
    skills: [
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Prisma ORM",
      "Drizzle",
      "Doctrine ORM",
      "SQL Query Optimization",
    ],
  },
  {
    title: "AWS Cloud",
    color: "#ec7211",
    icon: "ri-cloud-line",
    skills: [
      "Lambda",
      "ECS Fargate",
      "API Gateway",
      "S3",
      "CloudFront",
      "Lambda@Edge",
      "CloudFront Functions",
      "Cognito",
      "VPC / IAM / STS",
      "ALB",
      "AWS Marketplace",
      "AWS Organizations",
    ],
  },
  {
    title: "DevOps & CI/CD",
    color: "#fc6d26",
    icon: "ri-git-merge-line",
    skills: [
      "GitLab CI/CD",
      "AWS CodeBuild",
      "AWS CodePipeline",
      "Docker",
      "Git",
      "Infrastructure Automation",
      "Multi-account AWS",
    ],
  },
  {
    title: "Architecture & Practices",
    color: "#8b5cf6",
    icon: "ri-node-tree",
    skills: [
      "Microservices",
      "Event-driven Architecture",
      "Serverless",
      "Multi-tenant SaaS",
      "API Design",
      "TDD / Jest",
      "Code Reviews",
      "Release Management",
      "Performance Optimization",
    ],
  },
];
