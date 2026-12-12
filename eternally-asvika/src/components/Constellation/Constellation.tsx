import { useRef } from "react";
import type { Star } from "../../content/types";
import { useElementSize } from "../../hooks/useElementSize";
import "./Constellation.css";

interface Props {
  stars: Star[];
  activeId: string | null;
  seen: ReadonlySet<string>;
  onSelect: (id: string) => void;
}

/**
 * Star positions are percentages of the sky box. The line layer is measured
 * in real pixels, so strokes stay a true hairline at any aspect ratio and
 * the draw-in animation (stroke-dashoffset) lines up exactly with the stars.
 */
export function Constellation({ stars, activeId, seen, onSelect }: Props) {
  const box = useRef<HTMLDivElement | null>(null);
  const { w, h } = useElementSize(box);
  return (
    <div className="constellation" ref={box}>
      <svg
        className="constellation__lines"
        viewBox={`0 0 ${Math.max(w, 1)} ${Math.max(h, 1)}`}
        aria-hidden="true"
      >
        {w > 0 && stars.slice(1).map((s, i) => {
          const a = stars[i];
          return (
            <line
              key={s.id}
              x1={(a.x / 100) * w}
              y1={(a.y / 100) * h}
              x2={(s.x / 100) * w}
              y2={(s.y / 100) * h}
              pathLength={1}
              style={{ animationDelay: `${700 + i * 650}ms` }}
            />
          );
        })}
      </svg>

      {stars.map((s, i) => {
        const cls = [
          "cstar",
          seen.has(s.id) ? "is-seen" : "",
          activeId === s.id ? "is-active" : "",
        ]
          .join(" ")
          .trim();
        return (
          <button
            key={s.id}
            type="button"
            className={cls}
            style={{
              left: `${s.x}%`,
              top: `${s.y}%`,
              animationDelay: `${300 + i * 650}ms`,
            }}
            aria-label={`Star ${i + 1} of ${stars.length}: ${s.label}`}
            aria-pressed={activeId === s.id}
            onClick={() => onSelect(s.id)}
          >
            <span className="cstar__core" />
          </button>
        );
      })}
    </div>
  );
}
