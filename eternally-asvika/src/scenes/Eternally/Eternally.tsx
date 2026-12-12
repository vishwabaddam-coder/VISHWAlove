import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Close } from "../../components/Icons";
import { Petals } from "../../components/RoseGarden/RoseGarden";
import { Rose } from "../../components/RoseGarden/Rose";
import "../../components/RoseGarden/RoseGarden.css";
import { content } from "../../content/personalContent";
import { useElementSize } from "../../hooks/useElementSize";
import { cleanText, daysSince, isPlaceholder } from "../../utils";
import type { SceneProps } from "../types";
import "./Eternally.css";

interface Props extends SceneProps {
  onReplay: () => void;
}

/**
 * Chapter 07 — the sky, the constellation, the planet and one rose return
 * together. Her message, an optional surprise, and a way to begin again.
 */
export function Eternally({ onReplay }: Props) {
  const { finale, stars, chapters } = content;
  const [surprise, setSurprise] = useState(false);
  const skyRef = useRef<SVGSVGElement | null>(null);
  const { w, h } = useElementSize(skyRef);
  const days = daysSince(finale.since.date);
  const placeholder = isPlaceholder(finale.message);

  useEffect(() => {
    if (!surprise) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSurprise(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [surprise]);

  return (
    <section className="scene finale" aria-labelledby="f-title">
      {/* The constellation from chapter 2, now complete and quiet. */}
      <svg
        ref={skyRef}
        className="finale__sky"
        viewBox={`0 0 ${Math.max(w, 1)} ${Math.max(h, 1)}`}
        aria-hidden="true"
      >
        {w > 0 && stars.slice(1).map((s, i) => (
          <line
            key={s.id}
            x1={(stars[i].x / 100) * w}
            y1={(stars[i].y / 100) * h}
            x2={(s.x / 100) * w}
            y2={(s.y / 100) * h}
            pathLength={1}
            style={{ animationDelay: `${i * 450}ms` }}
          />
        ))}
      </svg>

      <Petals />

      <header className="scene__head finale__head">
        <p className="eyebrow">Chapter 07</p>
        <h2 id="f-title" className="finale__title">
          {chapters.finale.title}
        </h2>
        <span className="finale__planet" aria-hidden="true" />
      </header>

      <div className="scene__body finale__body">
        <blockquote className="finale__message">
          <p>
            {cleanText(finale.message)}
            {placeholder && <span className="tag">placeholder</span>}
          </p>
          <footer>{cleanText(finale.signature)}</footer>
        </blockquote>

        {days !== null && (
          <p className="finale__days">
            <strong>{days.toLocaleString()}</strong>
            <span>{finale.since.label}</span>
          </p>
        )}

        <div className="finale__rose grose" style={{ "--size": "124px", "--bloom": "1400ms" } as CSSProperties}>
          <span className="grose__stem" aria-hidden="true" />
          <span className="finale__rose-art" aria-hidden="true">
            <Rose />
          </span>
        </div>
      </div>

      <footer className="scene__foot finale__foot">
        {finale.surprise.enabled ? (
          <button type="button" className="btn" onClick={() => setSurprise(true)}>
            {finale.surprise.buttonLabel}
          </button>
        ) : (
          <span />
        )}
        <button type="button" className="link link--plain" onClick={onReplay}>
          {finale.replayLabel}
        </button>
      </footer>

      {surprise && (
        <div
          className="surprise"
          role="dialog"
          aria-modal="true"
          aria-labelledby="sp-title"
        >
          <Petals />
          <button
            type="button"
            className="surprise__close"
            aria-label="Close"
            autoFocus
            onClick={() => setSurprise(false)}
          >
            <Close />
          </button>
          <div className="surprise__inner">
            <p className="eyebrow">
              {isPlaceholder(finale.surprise.title) && <span className="tag tag--lead">placeholder</span>}
            </p>
            <h3 id="sp-title" className="surprise__title">
              {cleanText(finale.surprise.title)}
            </h3>
            <p className="surprise__text">{cleanText(finale.surprise.message)}</p>
          </div>
        </div>
      )}
    </section>
  );
}
