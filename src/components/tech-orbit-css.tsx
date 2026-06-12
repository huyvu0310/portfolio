import { getTechIcon } from "@/data/tech-icon-map";

/** 12 core techs evenly spaced on the 3D ring. */
const ORBIT_TECHS = [
  "Node.js",
  "TypeScript",
  "NestJS",
  "React",
  "AWS",
  "PostgreSQL",
  "MongoDB",
  "Docker",
  "Kafka",
  "GraphQL",
  "Next.js",
  "MySQL",
];

/**
 * CSS-only 3D orbit of brand icons (no WebGL): a perspective ring that spins
 * while each chip counter-rotates to face the viewer. Decorative — hidden on
 * mobile, static under reduced motion (see globals.css).
 */
export function TechOrbitCss() {
  return (
    <div aria-hidden className="orbit-stage mx-auto mb-16 hidden md:block">
      <div className="orbit-tilt">
        <div className="orbit-ring">
          {ORBIT_TECHS.map((name, i) => {
            const { icon, color } = getTechIcon(name);
            const angle = `${(360 / ORBIT_TECHS.length) * i}deg`;
            return (
              <span
                key={name}
                className="orbit-item"
                style={{ "--angle": angle } as React.CSSProperties}
              >
                <span className="orbit-chip grid h-12 w-12 place-items-center rounded-xl border border-border bg-card text-2xl shadow-md">
                  <i className={icon} style={color ? { color } : undefined} />
                </span>
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}
