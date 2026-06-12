/**
 * Tech name → icon mapping for colorful badges.
 * - Real products use Devicon brand logos (`colored` class = official brand color).
 * - Concepts/AWS services use RemixIcon glyphs with an explicit brand-ish hex.
 * Components fall back to a neutral code icon when a tech isn't mapped.
 */

export type TechIcon = {
  /** Full icon class, e.g. "devicon-react-original colored" or "ri-plug-line" */
  icon: string;
  /** Inline color for RemixIcon glyphs (devicon `colored` styles itself) */
  color?: string;
};

const AWS_ORANGE = "#ec7211";

export const techIconMap: Record<string, TechIcon> = {
  // --- Languages & backend frameworks (Devicon brand logos) ---
  "Node.js": { icon: "devicon-nodejs-plain colored" },
  TypeScript: { icon: "devicon-typescript-plain colored" },
  "JavaScript (ES6+)": { icon: "devicon-javascript-plain colored" },
  NestJS: { icon: "devicon-nestjs-original colored" },
  "Express.js": { icon: "devicon-express-original colored" },
  Fastify: { icon: "devicon-fastify-plain colored" },
  GraphQL: { icon: "devicon-graphql-plain colored" },
  Kafka: { icon: "devicon-apachekafka-original colored" },
  PHP: { icon: "devicon-php-plain colored" },
  Symfony: { icon: "devicon-symfony-original colored" },

  // --- Frontend ---
  React: { icon: "devicon-react-original colored" },
  "Next.js": { icon: "devicon-nextjs-plain colored" },
  // devicon's `colored` for the new Angular logo is white — force brand red
  Angular: { icon: "devicon-angular-plain", color: "#dd0031" },
  Vite: { icon: "devicon-vitejs-plain colored" },
  PWA: { icon: "ri-smartphone-line", color: "#5a0fc8" },
  "HTML / CSS": { icon: "devicon-html5-plain colored" },

  // --- Databases & ORMs ---
  PostgreSQL: { icon: "devicon-postgresql-plain colored" },
  MySQL: { icon: "devicon-mysql-original colored" },
  MongoDB: { icon: "devicon-mongodb-plain colored" },
  Mongoose: { icon: "devicon-mongodb-plain colored" },
  "Prisma ORM": { icon: "devicon-prisma-original colored" },
  Drizzle: { icon: "ri-drizzle-line", color: "#84cc16" },
  "Doctrine ORM": { icon: "devicon-doctrine-plain colored" },
  Doctrine: { icon: "devicon-doctrine-plain colored" },
  "SQL Query Optimization": { icon: "ri-speed-up-line", color: "#336791" },

  // --- API & realtime concepts ---
  "REST APIs": { icon: "ri-plug-line", color: "#0ea5e9" },
  "WebSocket / SSE": { icon: "ri-exchange-2-line", color: "#0d9488" },
  WebSocket: { icon: "ri-exchange-2-line", color: "#0d9488" },
  "JWT / OAuth": { icon: "ri-key-2-line", color: "#d63aff" },
  ORPC: { icon: "ri-link-m", color: "#0ea5e9" },
  "Better-auth": { icon: "ri-shield-check-line", color: "#16a34a" },

  // --- AWS services (varied glyphs, AWS orange) ---
  AWS: { icon: "devicon-amazonwebservices-plain colored" },
  "Multi-account AWS": { icon: "devicon-amazonwebservices-plain colored" },
  Lambda: { icon: "ri-flashlight-line", color: AWS_ORANGE },
  "Lambda@Edge": { icon: "ri-flashlight-line", color: AWS_ORANGE },
  "ECS Fargate": { icon: "ri-ship-line", color: AWS_ORANGE },
  "API Gateway": { icon: "ri-door-open-line", color: AWS_ORANGE },
  S3: { icon: "ri-archive-line", color: AWS_ORANGE },
  CloudFront: { icon: "ri-global-line", color: AWS_ORANGE },
  "CloudFront Functions": { icon: "ri-earth-line", color: AWS_ORANGE },
  Cognito: { icon: "ri-shield-user-line", color: AWS_ORANGE },
  "AWS Cognito": { icon: "ri-shield-user-line", color: AWS_ORANGE },
  "VPC / IAM / STS": { icon: "ri-shield-keyhole-line", color: AWS_ORANGE },
  ALB: { icon: "ri-scales-3-line", color: AWS_ORANGE },
  "AWS Marketplace": { icon: "ri-store-2-line", color: AWS_ORANGE },
  "AWS Organizations": { icon: "ri-organization-chart", color: AWS_ORANGE },
  "AWS Textract": { icon: "ri-file-search-line", color: AWS_ORANGE },
  "AWS CodeBuild": { icon: "ri-hammer-line", color: AWS_ORANGE },
  "AWS CodePipeline": { icon: "ri-route-line", color: AWS_ORANGE },

  // --- DevOps ---
  Docker: { icon: "devicon-docker-plain colored" },
  Git: { icon: "devicon-git-plain colored" },
  "GitLab CI/CD": { icon: "devicon-gitlab-plain colored" },
  "Infrastructure Automation": { icon: "ri-robot-2-line", color: "#6366f1" },

  // --- Architecture & practices ---
  Microservices: { icon: "ri-apps-2-line", color: "#8b5cf6" },
  "Event-driven Architecture": { icon: "ri-flow-chart", color: "#f59e0b" },
  Serverless: { icon: "ri-flashlight-line", color: "#fd5750" },
  "Multi-tenant SaaS": { icon: "ri-community-line", color: "#0891b2" },
  "API Design": { icon: "ri-braces-line", color: "#0ea5e9" },
  "TDD / Jest": { icon: "ri-test-tube-line", color: "#c21325" },
  "Code Reviews": { icon: "ri-git-pull-request-line", color: "#8250df" },
  "Release Management": { icon: "ri-price-tag-3-line", color: "#16a34a" },
  "Performance Optimization": { icon: "ri-dashboard-3-line", color: "#ea580c" },

  // --- Integrations & services ---
  OpenAI: { icon: "ri-openai-fill", color: "#10a37f" },
  SendGrid: { icon: "ri-mail-send-line", color: "#1a82e2" },
  "FDB Cloud API": { icon: "ri-capsule-line", color: "#0891b2" },
  "FDB Navigo API": { icon: "ri-health-book-line", color: "#0891b2" },
};

/** Lookup with neutral fallback so unmapped techs still get an icon. */
export function getTechIcon(name: string): TechIcon {
  return techIconMap[name] ?? { icon: "ri-code-s-slash-line" };
}
