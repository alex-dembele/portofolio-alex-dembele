import type { CSSProperties } from "react";
import { credentials } from "@/data/certifications";

/**
 * Every credential is a star, and every issuer a constellation.
 * Coordinates are percentages of the chart, in the order of src/data/certifications.ts.
 */
const chart: { issuer: string; match: string; label: [number, number]; stars: [number, number][] }[] = [
  { issuer: "Google Cloud", match: "Google", label: [14, 0], stars: [[22, 10], [14, 23], [23, 33], [15, 44], [24, 54]] },
  { issuer: "Cisco Networking Academy", match: "Cisco", label: [49, 0], stars: [[56, 10], [49, 22], [57, 32], [50, 43], [58, 53]] },
  { issuer: "Fortinet", match: "Fortinet", label: [82, 0], stars: [[86, 10], [81, 23]] },
  { issuer: "The Linux Foundation", match: "Linux", label: [82, 37], stars: [[86, 47], [81, 59]] },
  { issuer: "SkillFront", match: "SkillFront", label: [14, 68], stars: [[22, 78], [14, 91]] },
  { issuer: "CrowdSec", match: "CrowdSec", label: [42, 68], stars: [[50, 78], [42, 91]] },
  { issuer: "arcX", match: "arcX", label: [67, 71], stars: [[67, 81]] },
  { issuer: "IBM", match: "IBM", label: [86, 76], stars: [[86, 86]] },
];

export function Stars() {
  return (
    <div className="stars" data-enter>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
        {chart.map((c) => (
          <polyline key={c.issuer} points={c.stars.map((s) => s.join(",")).join(" ")} pathLength={1} />
        ))}
      </svg>
      {chart.map((c) => {
        const own = credentials.filter((x) => x.issuer.includes(c.match));
        return (
          <section key={c.issuer}>
            <h3 style={{ "--x": c.label[0], "--y": c.label[1] } as CSSProperties}>{c.issuer}</h3>
            <ul>
              {own.map((x, i) => (
                <li key={x.url} data-left={i % 2 === 1 || undefined} style={{ "--x": c.stars[i][0], "--y": c.stars[i][1], "--i": i } as CSSProperties}>
                  <a href={x.url} target="_blank" rel="noreferrer" data-major={x.kind === "Certification" || undefined}>{x.name}</a>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
