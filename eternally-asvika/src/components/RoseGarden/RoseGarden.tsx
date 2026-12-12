import type { CSSProperties } from "react";
import type { GardenRose } from "../../content/types";
import { Rose } from "./Rose";
import "./RoseGarden.css";

interface Props {
  roses: GardenRose[];
  activeId: string | null;
  seen: ReadonlySet<string>;
  onSelect: (id: string) => void;
}

/** Six petals fall slowly. Fixed values, no randomness at render time. */
const PETALS = [
  { left: 12, delay: 0, dur: 16, drift: 30 },
  { left: 30, delay: 5, dur: 19, drift: -24 },
  { left: 46, delay: 11, dur: 17, drift: 36 },
  { left: 61, delay: 2, dur: 20, drift: -30 },
  { left: 74, delay: 8, dur: 18, drift: 26 },
  { left: 88, delay: 13, dur: 21, drift: -20 },
];

export function Petals() {
  return (
    <div className="petals" aria-hidden="true">
      {PETALS.map((p, i) => (
        <span
          key={i}
          style={
            {
              left: `${p.left}%`,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.dur}s`,
              "--drift": `${p.drift}px`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

export function RoseGarden({ roses, activeId, seen, onSelect }: Props) {
  return (
    <div className="garden">
      <div className="garden__moon" aria-hidden="true" />
      <div className="garden__ground" aria-hidden="true" />

      <Petals />

      {roses.map((r, i) => {
        const size = 78 * r.size;
        const cls = [
          "grose",
          seen.has(r.id) ? "is-seen" : "",
          activeId === r.id ? "is-active" : "",
        ]
          .join(" ")
          .trim();
        return (
          <div
            key={r.id}
            className={cls}
            style={
              {
                left: `${r.x}%`,
                top: `${r.y}%`,
                "--size": `${size}px`,
                "--bloom": `${600 + i * 900}ms`,
              } as CSSProperties
            }
          >
            <span className="grose__stem" aria-hidden="true" />
            <span className="grose__leaf" aria-hidden="true" />
            <button
              type="button"
              className="grose__btn"
              aria-label={`Rose ${i + 1} of ${roses.length}: ${r.label}`}
              aria-pressed={activeId === r.id}
              onClick={() => onSelect(r.id)}
            >
              <Rose />
            </button>
          </div>
        );
      })}
    </div>
  );
}
