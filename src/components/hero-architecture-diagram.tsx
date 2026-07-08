/**
 * Night Ops hero signature: a schematic of the systems Vu actually builds.
 * Pure CSS — packet dots travel the wires (`.wire` / `.wire-packet` in
 * globals.css); reduced-motion users get a static diagram. Decorative only.
 */

type NodeSpec = { label: string; hot?: boolean };

function DiagramNode({ label, hot }: NodeSpec) {
  return (
    <span
      className={
        hot
          ? "whitespace-nowrap rounded-md border border-accent/60 bg-card px-2.5 py-1.5 text-accent shadow-[0_0_14px_var(--glow)]"
          : "whitespace-nowrap rounded-md border border-border bg-card px-2.5 py-1.5 text-muted"
      }
    >
      {label}
    </span>
  );
}

function Wire({ delay }: { delay?: string }) {
  return (
    <span className="wire" aria-hidden>
      <span className="wire-packet" style={delay ? { animationDelay: delay } : undefined} />
    </span>
  );
}

function Lane({ nodes, className = "" }: { nodes: NodeSpec[]; className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {nodes.map((n, i) => (
        <span key={n.label} className="contents">
          {i > 0 && <Wire delay={`${i * 0.9}s`} />}
          <DiagramNode {...n} />
        </span>
      ))}
    </div>
  );
}

export function HeroArchitectureDiagram() {
  return (
    <div aria-hidden className="select-none font-mono text-[11px] leading-none">
      <Lane
        nodes={[
          { label: "client" },
          { label: "api gateway" },
          { label: "nestjs · λ", hot: true },
        ]}
      />
      <Lane
        className="mt-5 pl-10 sm:pl-20"
        nodes={[
          { label: "kafka", hot: true },
          { label: "consumers" },
          { label: "mysql / mongo" },
        ]}
      />
      <p className="mt-5 text-xs leading-relaxed text-muted">
        event-driven · serverless · multi-tenant —{" "}
        <span className="text-accent-2">the systems I design &amp; run on AWS</span>
      </p>
    </div>
  );
}
