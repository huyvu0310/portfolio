export type ParsedStat = {
  value: number;
  /** Trailing text after the number, e.g. "+" or "%" */
  suffix: string;
  /** Decimal places to preserve while animating */
  decimals: number;
};

/**
 * Split a display stat like "6+", "99.9%" into an animatable number + suffix.
 * Returns null for non-numeric stats (e.g. "AWS") — callers render raw.
 */
export function parseStat(raw: string): ParsedStat | null {
  const match = /^(\d+(?:\.\d+)?)(.*)$/.exec(raw.trim());
  if (!match) return null;
  return {
    value: parseFloat(match[1]),
    suffix: match[2],
    decimals: match[1].split(".")[1]?.length ?? 0,
  };
}
