import { TechBadge } from "./tech-badge";

/** Curated highlight reel — full list lives in the Tech Stack section. */
const MARQUEE_TECHS = [
  "Node.js",
  "TypeScript",
  "NestJS",
  "React",
  "Next.js",
  "AWS",
  "PostgreSQL",
  "MongoDB",
  "Kafka",
  "Docker",
  "GraphQL",
  "Lambda",
  "ECS Fargate",
  "MySQL",
  "Angular",
  "GitLab CI/CD",
  "Microservices",
  "Serverless",
  "Fastify",
  "Prisma ORM",
];

/**
 * Infinite CSS-driven tech ticker. Track is duplicated for a seamless loop
 * and hidden from AT (the sr-only sentence is the accessible copy).
 */
export function TechMarquee() {
  return (
    <div className="marquee-wrap overflow-hidden py-6">
      <p className="sr-only">
        Core technologies: {MARQUEE_TECHS.join(", ")}.
      </p>
      <div aria-hidden className="marquee flex w-max">
        {[0, 1].map((half) => (
          <div key={half} className="flex shrink-0 gap-3 pr-3">
            {MARQUEE_TECHS.map((t) => (
              <TechBadge key={t} name={t} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
